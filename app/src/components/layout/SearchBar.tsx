import { useState, useRef, useEffect, useMemo, useCallback, type ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, X, ChevronRight, ChevronsRight, Filter } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { roadmapData, getStageByTopicId } from '../../data/roadmapData';
import { searchIndex } from '../../data/searchIndex';
import MathText from '../math/MathText';
import { stashFindTarget } from './searchTarget';
import { topicSlug, topicIdFromSlug } from '../../site';
import {
    findNormalizedMatchRanges,
    matchesNormalizedTokens,
    prepareSearchTokens,
    splitSearchTokens,
} from '../../utils/searchMatch';

const getStageBadgeColor = (stageId: string): string => {
    switch (stageId) {
        case 'stage-1': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
        case 'stage-2': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300';
        case 'stage-3': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300';
        case 'stage-4': return 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300';
        case 'stage-5': return 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300';
        case 'stage-applied': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300';
        default: return 'bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300';
    }
};

const getTopicBadgeColor = (topicId: string): string => {
    return getStageBadgeColor(getStageByTopicId(topicId)?.id ?? '');
};

const getStageDotColor = (stageId: string): string => {
    switch (stageId) {
        case 'stage-1': return 'bg-blue-500';
        case 'stage-2': return 'bg-emerald-500';
        case 'stage-3': return 'bg-amber-500';
        case 'stage-4': return 'bg-violet-500';
        case 'stage-5': return 'bg-rose-500';
        case 'stage-applied': return 'bg-indigo-500';
        default: return 'bg-slate-400';
    }
};

interface SearchResult {
    stageId: string;
    topicId: string;
    topicTitle: string;
    chapterId: string;
    chapterTitle: string;
    sectionId: string;
    sectionTitle: string;
    sectionDescription: string;
    matchField: 'title' | 'description' | 'tag';
    matchTags?: string[];
}

const STAGE_IDS = new Set(roadmapData.map((stage) => stage.id));

/** roadmapData を平坦化して全セクション一覧を作る（初回のみ） */
function buildIndex(): Omit<SearchResult, 'matchField'>[] {
    const entries: Omit<SearchResult, 'matchField'>[] = [];
    for (const stage of roadmapData) {
        for (const topic of stage.topics) {
            for (const chapter of topic.chapters) {
                for (const section of chapter.sections) {
                    const key = `${topic.id}|${chapter.id}|${section.id}`;
                    entries.push({
                        stageId: stage.id,
                        topicId: topic.id,
                        topicTitle: topic.title,
                        chapterId: chapter.id,
                        chapterTitle: chapter.title,
                        sectionId: section.id,
                        sectionTitle: section.title,
                        sectionDescription: section.description ?? '',
                        tags: searchIndex[key] || [],
                    } as any);
                }
            }
        }
    }
    return entries;
}

const MAX_RESULTS = 20;

export default function SearchBar({
    isMobile = false,
    query,
    onQueryChange,
    onResultSelect,
}: {
    isMobile?: boolean;
    query: string;
    onQueryChange: (value: string) => void;
    onResultSelect?: () => void;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState<string>('all');
    const [expandedStageId, setExpandedStageId] = useState<string | null>(null);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

    const index = useMemo(() => buildIndex(), []);

    const results = useMemo<SearchResult[]>(() => {
        const tokens = prepareSearchTokens(query);
        if (tokens.length === 0) return [];

        const matched: SearchResult[] = [];
        for (const entry of index) {
            if (matched.length >= MAX_RESULTS) break;

            // 分野フィルター (Stage / Topic)
            if (selectedFilter !== 'all') {
                if (STAGE_IDS.has(selectedFilter)) {
                    if (entry.stageId !== selectedFilter) continue;
                } else if (entry.topicId !== selectedFilter) {
                    continue;
                }
            }

            const tags = (entry as any).tags as string[] || [];
            const matchedTags = tags.filter(t => matchesNormalizedTokens(t, tokens));

            if (matchesNormalizedTokens(entry.sectionTitle, tokens)) {
                matched.push({ ...entry, matchField: 'title' });
            } else if (matchedTags.length > 0) {
                matched.push({ ...entry, matchField: 'tag', matchTags: matchedTags });
            } else if (matchesNormalizedTokens(entry.sectionDescription, tokens)) {
                matched.push({ ...entry, matchField: 'description' });
            } else if (matchesNormalizedTokens(entry.chapterTitle, tokens)) {
                matched.push({ ...entry, matchField: 'title' });
            } else if (matchesNormalizedTokens(entry.topicTitle, tokens)) {
                matched.push({ ...entry, matchField: 'title' });
            }
        }
        return matched;
    }, [query, index, selectedFilter]);

    const currentTopicId = useMemo(() => {
        const match = location.pathname.match(/\/roadmap\/([^/]+)/);
        return match ? topicIdFromSlug(match[1]) ?? null : null;
    }, [location.pathname]);

    const currentStageId = useMemo(() => {
        return currentTopicId ? getStageByTopicId(currentTopicId)?.id ?? null : null;
    }, [currentTopicId]);

    const stages = useMemo(() => {
        const grouped = roadmapData.map((stage) => {
            const topics = stage.topics.map((topic) => ({ id: topic.id, title: topic.title }));
            if (!currentTopicId) return { id: stage.id, title: stage.title, topics };

            const current = topics.filter((topic) => topic.id === currentTopicId);
            const others = topics.filter((topic) => topic.id !== currentTopicId);
            return { id: stage.id, title: stage.title, topics: [...current, ...others] };
        });

        if (!currentStageId) return grouped;
        const current = grouped.filter((stage) => stage.id === currentStageId);
        const others = grouped.filter((stage) => stage.id !== currentStageId);
        return [...current, ...others];
    }, [currentTopicId, currentStageId]);

    const selectedStageId = STAGE_IDS.has(selectedFilter)
        ? selectedFilter
        : selectedFilter !== 'all'
            ? getStageByTopicId(selectedFilter)?.id ?? null
            : null;

    const openFilter = useCallback(() => {
        setIsFilterOpen((open) => {
            const next = !open;
            if (next) {
                setExpandedStageId(selectedStageId ?? currentStageId);
            }
            return next;
        });
    }, [selectedStageId, currentStageId]);

    const placeholder = useMemo(() => {
        if (selectedFilter === 'all') return 'セクションを検索…';
        const stage = roadmapData.find((item) => item.id === selectedFilter);
        if (stage) return `${stage.title} から検索…`;
        const topic = roadmapData.flatMap((item) => item.topics).find((item) => item.id === selectedFilter);
        return topic ? `${topic.id} ${topic.title} から検索…` : 'セクションを検索…';
    }, [selectedFilter]);

    const open = useCallback(() => {
        setIsOpen(true);
        // フォーカスを少し遅らせてアニメーション後にフォーカス
        setTimeout(() => {
            const el = inputRef.current;
            if (!el) return;
            el.focus();
            const end = el.value.length;
            el.setSelectionRange(end, end);
        }, 100);
    }, []);

    const close = useCallback(() => {
        setIsOpen(false);
        setIsFilterOpen(false);
    }, []);

    const clearQuery = useCallback(() => {
        onQueryChange('');
        inputRef.current?.focus();
    }, [onQueryChange]);

    const handleSelect = useCallback(
        (r: SearchResult) => {
            const term = query.trim();
            const path = `/roadmap/${topicSlug(r.topicId)}/${r.chapterId}/${r.sectionId}`;
            const findAt = term ? stashFindTarget(path, term) : 0;
            if (document.activeElement instanceof HTMLElement) {
                document.activeElement.blur();
            }
            close();
            onResultSelect?.();
            navigate(path, {
                state: term ? { findTerm: term, findAt } : undefined,
            });
        },
        [close, navigate, onResultSelect, query],
    );

    // Escape キーで閉じる
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
        };
        if (isOpen) {
            document.addEventListener('keydown', onKeyDown);
            return () => document.removeEventListener('keydown', onKeyDown);
        }
    }, [isOpen, close]);

    // 外側クリックで閉じる
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                close();
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', onClick);
            return () => document.removeEventListener('mousedown', onClick);
        }
    }, [isOpen, close]);

    /** クエリ文字列にマッチした箇所をハイライト */
    const highlight = (text: string) => {
        const tokens = splitSearchTokens(query);
        if (tokens.length === 0) return text;
        const ranges = findNormalizedMatchRanges(text, tokens);
        if (ranges.length === 0) return text;

        const parts: ReactNode[] = [];
        let cursor = 0;
        ranges.forEach((range, i) => {
            if (range.start > cursor) {
                parts.push(text.slice(cursor, range.start));
            }
            parts.push(
                <span key={i} className="text-primary font-semibold">
                    {text.slice(range.start, range.end)}
                </span>,
            );
            cursor = range.end;
        });
        if (cursor < text.length) {
            parts.push(text.slice(cursor));
        }
        return <>{parts}</>;
    };

    /* ── モバイル版 ── */
    if (isMobile) {
        return (
            <div className="px-1 py-2 whitespace-normal" ref={containerRef}>
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 px-2">
                    <Search className="h-4 w-4 shrink-0 text-slate-400" />
                    <input
                        ref={inputRef}
                        type="text"
                        enterKeyHint="search"
                        value={query}
                        onChange={(e) => onQueryChange(e.target.value)}
                        placeholder={placeholder}
                        className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none"
                    />
                    {query.length > 0 && (
                        <button
                            type="button"
                            onClick={clearQuery}
                            className="shrink-0 rounded-full p-2 text-slate-400 hover:bg-slate-200/80 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                            aria-label="入力をクリア"
                            title="クリア"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={openFilter}
                        className={`shrink-0 rounded-md p-2 transition-all ${isFilterOpen
                                ? 'bg-primary/10 text-primary'
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        aria-label="フィルター"
                    >
                        <Filter className="h-4 w-4" />
                    </button>
                </div>

                {/* Stage / Topic Filters (Mobile) */}
                <AnimatePresence>
                    {isFilterOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="mt-2 flex flex-col gap-1 max-h-[280px] overflow-y-auto no-scrollbar border-t border-slate-100 dark:border-slate-800 pt-2"
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedFilter('all');
                                    setExpandedStageId(null);
                                    setIsFilterOpen(false);
                                }}
                                className={`block w-full px-4 py-2 text-left text-[11px] font-bold transition-all ${selectedFilter === 'all'
                                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                                    }`}
                            >
                                すべての分野
                            </button>
                            {stages.map((stage) => {
                                const topicsVisible = expandedStageId === stage.id;
                                return (
                                <div key={stage.id} className="flex flex-col gap-0.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedFilter(stage.id);
                                            setExpandedStageId(stage.id);
                                        }}
                                        className={`block w-full px-4 py-2 text-left text-[11px] font-bold transition-all flex items-center justify-between ${selectedFilter === stage.id
                                                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                            }`}
                                    >
                                        <span className="truncate flex items-center gap-1.5">
                                            <span className={`inline-block w-1.5 h-1.5 rounded-full flex-shrink-0 ${getStageDotColor(stage.id)}`} />
                                            <MathText text={stage.title} />
                                        </span>
                                        {stage.id === currentStageId && (
                                            <span className="ml-2 text-[9px] bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 px-1 py-0.5 rounded leading-none">現在地</span>
                                        )}
                                    </button>
                                    {topicsVisible && stage.topics.map((topic) => (
                                        <button
                                            type="button"
                                            key={topic.id}
                                            onClick={() => {
                                                setSelectedFilter(topic.id);
                                                setExpandedStageId(stage.id);
                                                setIsFilterOpen(false);
                                            }}
                                            className={`block w-full pl-7 pr-4 py-2 text-left text-[11px] font-medium transition-all flex items-center justify-between ${selectedFilter === topic.id
                                                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                                }`}
                                        >
                                            <span className="truncate flex items-center gap-1.5">
                                                <span className={`font-mono font-bold px-1 py-0.5 rounded text-[9px] flex-shrink-0 ${getTopicBadgeColor(topic.id)}`}>{topic.id}</span>
                                                <MathText text={topic.title} />
                                            </span>
                                            {topic.id === currentTopicId && (
                                                <span className="ml-2 text-[9px] bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 px-1 py-0.5 rounded leading-none">現在地</span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                                );
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>

                {results.length > 0 && (
                    <div className="mt-2 flex max-h-64 flex-col overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
                        {results.map((r, i) => (
                            <button
                                key={`${r.topicId}-${r.chapterId}-${r.sectionId}-${i}`}
                                onClick={() => handleSelect(r)}
                                className="block w-full shrink-0 text-left px-4 py-3 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors border-b last:border-b-0 border-slate-100 dark:border-slate-700"
                            >
                                <div className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1 mb-0.5">
                                    <span><MathText text={r.topicTitle} /></span>
                                    <ChevronRight className="h-3 w-3" />
                                    <span>Ch.{r.chapterId} <MathText text={r.chapterTitle} /></span>
                                </div>
                                <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                    §{r.sectionId}　<MathText text={r.sectionTitle} />
                                </div>
                                {r.matchField === 'description' && r.sectionDescription && (
                                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                                        <MathText text={r.sectionDescription} />
                                    </div>
                                )}
                                {r.matchField === 'tag' && r.matchTags && (
                                    <div className="flex flex-wrap gap-1 mt-1.5">
                                        {r.matchTags.slice(0, 3).map((tag, idx) => (
                                            <span key={idx} className="text-[10px] bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 px-1.5 py-0.5 rounded border border-blue-100 dark:border-blue-800">
                                                {highlight(tag)}
                                            </span>
                                        ))}
                                        {r.matchTags.length > 3 && <span className="text-[10px] text-slate-400">...</span>}
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                )}

                {query.trim().length > 0 && results.length === 0 && (
                    <div className="mt-2 text-center text-sm text-slate-400 py-4">
                        「{query}」に一致するセクションはありません
                    </div>
                )}
            </div>
        );
    }

    /* ── デスクトップ版 ── */
    return (
        <div className="relative whitespace-normal" ref={containerRef}>
            {/* トリガーボタン */}
            <AnimatePresence mode="wait">
                {!isOpen ? (
                    <motion.button
                        key="search-icon"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        onClick={open}
                        className="p-2 rounded-lg text-slate-500 hover:text-primary hover:bg-blue-50 dark:text-slate-400 dark:hover:text-blue-300 dark:hover:bg-slate-800 transition-colors"
                        aria-label="検索"
                    >
                        <Search className="h-5 w-5" />
                    </motion.button>
                ) : (
                    <motion.div
                        key="search-input"
                        initial={{ width: 40, opacity: 0 }}
                        animate={{ width: 280, opacity: 1 }}
                        exit={{ width: 40, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="flex items-center"
                    >
                        <div className="relative w-full">
                            <div className="relative flex items-center">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={query}
                                    onChange={(e) => onQueryChange(e.target.value)}
                                    placeholder={placeholder}
                                    className={`w-full pl-9 py-1.5 rounded-lg
                                        bg-slate-100 dark:bg-slate-800
                                        text-slate-700 dark:text-slate-200
                                        placeholder:text-slate-400
                                        focus:outline-none focus:ring-2 focus:ring-primary/40
                                    text-base transition-colors ${query ? 'pr-24' : 'pr-16'}`}
                                />
                                {query.length > 0 && (
                                    <button
                                        type="button"
                                        onMouseDown={(e) => e.preventDefault()}
                                        onClick={clearQuery}
                                        className="absolute right-16 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200/80 dark:hover:text-slate-200 dark:hover:bg-slate-700"
                                        aria-label="入力をクリア"
                                        title="クリア"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={openFilter}
                                    className={`absolute right-8 top-1/2 -translate-y-1/2 p-1 rounded-md transition-all ${selectedFilter !== 'all' || isFilterOpen
                                            ? 'text-primary'
                                            : 'text-slate-400 hover:text-slate-600'
                                        }`}
                                    title="フィルター"
                                    aria-label="フィルター"
                                >
                                    <Filter className="h-4 w-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={close}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                                    aria-label="検索を閉じる"
                                    title="閉じる"
                                >
                                    <ChevronsRight className="h-4 w-4" />
                                </button>
                            </div>

                            {/* Topics & Results Dropdown (Desktop) */}
                            <AnimatePresence>
                                {(query.trim().length > 0 || isFilterOpen) && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -4 }}
                                        className="absolute right-0 top-full mt-2 w-[440px] bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl z-[110] overflow-hidden flex flex-col whitespace-normal"
                                    >
                                        <div className="flex border-b border-slate-100 dark:border-slate-800">
                                            {isFilterOpen && (
                                                <div className="w-[200px] flex-shrink-0 border-r border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 max-h-[300px] overflow-y-auto no-scrollbar">
                                                    <div className="p-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">分野</div>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setSelectedFilter('all');
                                                            setExpandedStageId(null);
                                                        }}
                                                        className={`block w-full text-left px-3 py-2 text-[11px] font-bold transition-all ${selectedFilter === 'all'
                                                                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600'
                                                                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                                                            }`}
                                                    >
                                                        すべて
                                                    </button>
                                                    {stages.map((stage) => {
                                                        const topicsVisible = expandedStageId === stage.id;
                                                        return (
                                                        <div key={stage.id}>
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedFilter(stage.id);
                                                                    setExpandedStageId(stage.id);
                                                                }}
                                                                className={`block w-full text-left px-3 py-2 text-[11px] font-bold transition-all ${selectedFilter === stage.id
                                                                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600'
                                                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                                                                    }`}
                                                            >
                                                                <div className="truncate flex items-center gap-1.5">
                                                                    <span className={`font-bold px-1 py-0.5 rounded text-[9px] flex-shrink-0 ${getStageBadgeColor(stage.id)}`}>
                                                                        {stage.id === 'stage-applied' ? '応用' : stage.id.replace('stage-', 'S')}
                                                                    </span>
                                                                    <span className="truncate"><MathText text={stage.title} /></span>
                                                                </div>
                                                                {stage.id === currentStageId && (
                                                                    <div className="text-[9px] text-amber-600 dark:text-amber-400 mt-0.5 font-bold">現在地</div>
                                                                )}
                                                            </button>
                                                            {topicsVisible && stage.topics.map((topic) => (
                                                                <button
                                                                    type="button"
                                                                    key={topic.id}
                                                                    onClick={() => {
                                                                        setSelectedFilter(topic.id);
                                                                        setExpandedStageId(stage.id);
                                                                    }}
                                                                    className={`block w-full text-left pl-5 pr-3 py-1.5 text-[11px] font-medium transition-all group ${selectedFilter === topic.id
                                                                            ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600'
                                                                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                                                                        }`}
                                                                >
                                                                    <div className="truncate flex items-center gap-1.5">
                                                                        <span className={`font-mono font-bold px-1 py-0.5 rounded text-[9px] flex-shrink-0 ${getTopicBadgeColor(topic.id)}`}>{topic.id}</span>
                                                                        <span className="truncate"><MathText text={topic.title} /></span>
                                                                    </div>
                                                                    {topic.id === currentTopicId && (
                                                                        <div className="text-[9px] text-amber-600 dark:text-amber-400 mt-0.5 font-bold">現在地</div>
                                                                    )}
                                                                </button>
                                                            ))}
                                                        </div>
                                                        );
                                                    })}
                                                </div>
                                            )}

                                            <div className="flex min-h-0 flex-1 max-h-[300px] flex-col overflow-y-auto bg-white dark:bg-slate-900">
                                                {query.trim().length > 0 ? (
                                                    results.length > 0 ? (
                                                        results.map((r, i) => (
                                                            <button
                                                                key={`${r.topicId}-${r.chapterId}-${r.sectionId}-${i}`}
                                                                onClick={() => handleSelect(r)}
                                                                className="block w-full shrink-0 text-left px-4 py-3 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors
                                                                    border-b last:border-b-0 border-slate-100 dark:border-slate-800
                                                                    group cursor-pointer"
                                                            >
                                                                <div className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center gap-1 mb-0.5">
                                                                    <span className="truncate"><MathText text={r.topicTitle} /></span>
                                                                    <ChevronRight className="h-3 w-3 flex-shrink-0" />
                                                                    <span className="truncate">Ch.{r.chapterId} <MathText text={r.chapterTitle} /></span>
                                                                </div>
                                                                <div className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-primary transition-colors leading-tight">
                                                                    §{r.sectionId}　<MathText text={r.sectionTitle} />
                                                                </div>
                                                                {r.matchField === 'description' && r.sectionDescription && (
                                                                    <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                                                                        <MathText text={r.sectionDescription} />
                                                                    </div>
                                                                )}
                                                                {r.matchField === 'tag' && r.matchTags && (
                                                                    <div className="flex flex-wrap gap-1 mt-1 text-[9px]">
                                                                        {r.matchTags.slice(0, 3).map((tag, idx) => (
                                                                            <span key={idx} className="bg-blue-50/50 dark:bg-blue-900/20 text-blue-500 dark:text-blue-400 px-1 rounded border border-blue-100/50 dark:border-blue-800/50">
                                                                                #{highlight(tag)}
                                                                            </span>
                                                                        ))}
                                                                    </div>
                                                                )}
                                                            </button>
                                                        ))
                                                    ) : (
                                                        <div className="p-8 text-center text-slate-400 text-[11px]">
                                                            一致なし
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="p-8 text-center text-slate-400 text-[11px]">
                                                        {isFilterOpen
                                                            ? 'Stage またはトピックを選択してください'
                                                            : 'キーワードを入力してください'}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
