import React from 'react';
import { useParams, Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Construction } from 'lucide-react';
import { getTopicById } from '../data/roadmapData';
import { hasTopicContent } from '../data/contentAvailability';
import AmazonAffiliate from '../components/ads/AmazonAffiliate';
import AdSense from '../components/ads/AdSense';
import SEO from '../components/seo/SEO';
import MathText from '../components/math/MathText';
import TopicIdCard from '../components/topic/TopicIdCard';
import { clearFindTarget, peekFindTarget } from '../components/layout/searchTarget';
import allContentBoxData from 'virtual:content-box-data';
import { topicSlug, topicIdFromSlug } from '../site';
import {
    findNormalizedIndex,
    matchesNormalizedTokens,
    prepareSearchTokens,
    splitSearchTokens,
} from '../utils/searchMatch';
// Dynamic Import Loading Strategy will handle routing components based on IDs.

/** h2 の表示内容を、$...$ 付きの文字列に戻す。KaTeX の HTML を目次へコピーすると MathML 側の TeX がそのまま出ることがある。 */
function headingToMathText(header: HTMLElement): string {
    const parts: string[] = [];

    const walk = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            parts.push(node.textContent ?? '');
            return;
        }
        if (!(node instanceof HTMLElement)) return;

        if (node.classList.contains('katex')) {
            const tex = node.querySelector('annotation')?.textContent?.trim();
            if (tex) {
                parts.push(`$${tex}$`);
                return;
            }
        }

        node.childNodes.forEach(walk);
    };

    walk(header);
    return parts.join('').replace(/[ \t\n\r]+/g, ' ').trim();
}

const LABEL_KINDS = 'Definition|Theorem|Proposition|Lemma|Corollary|Example|Axiom';
const LABEL_PATTERN = `(${LABEL_KINDS})\\s+(\\d+\\.\\d+-\\d+)`;
/** ラベル直前の「2-1」「2-1 の」「2-1 線形代数学II」「2-1 線形代数学IIの」。名前は空白を含まない一塊。直前の「.」は「1.1-1」の一部なのでトピック番号にしない。 */
const TOPIC_CITE_BEFORE_LABEL = /(?:^|[^\d.A])((?:\d+|A)-\d+)(?:\s+[^\sの]+)?\s*の?\s*$/;
const SCROLL_OFFSET = 160;
const TERM_SKIP = '.katex, script, style, [data-search-ignore]';

type TermHit = {
    element: HTMLElement;
    textNode: Text | null;
    index: number;
    length: number;
};

type HighlightRegistryLike = {
    set: (name: string, value: unknown) => void;
    delete: (name: string) => void;
};

function highlightRegistry(): { registry: HighlightRegistryLike; HighlightCtor: new (range: Range) => unknown } | null {
    const registry = (CSS as unknown as { highlights?: HighlightRegistryLike }).highlights;
    const HighlightCtor = (globalThis as unknown as { Highlight?: new (range: Range) => unknown }).Highlight;
    if (!registry || !HighlightCtor) return null;
    return { registry, HighlightCtor };
}

function clearTermHighlight() {
    highlightRegistry()?.registry.delete('search-term');
    document.querySelectorAll('.search-term-hit').forEach((el) => {
        el.classList.remove('search-term-hit');
    });
}

function applyTermHighlight(hit: TermHit) {
    clearTermHighlight();
    const api = highlightRegistry();
    if (hit.textNode && hit.index >= 0 && api) {
        try {
            const end = Math.min(hit.textNode.length, hit.index + Math.max(hit.length, 1));
            if (end > hit.index) {
                const range = document.createRange();
                range.setStart(hit.textNode, hit.index);
                range.setEnd(hit.textNode, end);
                api.registry.set('search-term', new api.HighlightCtor(range));
                return;
            }
        } catch {
            // 未対応の場合は要素への印に落とす
        }
    }
    hit.element.classList.add('search-term-hit');
}

function visibleText(el: HTMLElement): string {
    let out = '';
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let current = walker.nextNode();
    while (current) {
        const parent = (current as Text).parentElement;
        if (parent && !parent.closest(TERM_SKIP)) {
            out += current.textContent ?? '';
        }
        current = walker.nextNode();
    }
    return out;
}

function earliestTokenMatch(text: string, tokens: string[]): { index: number; length: number } | null {
    let best: { index: number; length: number } | null = null;
    for (const token of tokens) {
        const index = findNormalizedIndex(text, token);
        if (index === -1) continue;
        if (!best || index < best.index) {
            best = { index, length: token.length };
        }
    }
    return best;
}

/** 本文中で用語が最初に現れる位置。数式（KaTeX）の中は対象にしない。 */
function findTermHit(root: HTMLElement, term: string): TermHit | null {
    const tokens = splitSearchTokens(term);
    const normalizedTokens = prepareSearchTokens(term);
    if (tokens.length === 0 || normalizedTokens.length === 0) return null;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let current = walker.nextNode();
    while (current) {
        const textNode = current as Text;
        const parent = textNode.parentElement;
        if (parent && !parent.closest(TERM_SKIP)) {
            const text = textNode.textContent ?? '';
            const match = earliestTokenMatch(text, tokens);
            if (match) {
                const element = (parent.closest('b, strong, h1, h2, h3, h4, p, li, td, th') as HTMLElement | null) ?? parent;
                if (matchesNormalizedTokens(visibleText(element), normalizedTokens)) {
                    return { element, textNode, index: match.index, length: match.length };
                }
            }
        }
        current = walker.nextNode();
    }

    const candidates = Array.from(root.querySelectorAll<HTMLElement>('b, strong, h1, h2, h3, h4, p, li'));
    const matched = candidates.filter((el) => !el.closest(TERM_SKIP) && matchesNormalizedTokens(visibleText(el), normalizedTokens));
    const innermost = matched.find((el) => !matched.some((other) => other !== el && el.contains(other)));
    if (!innermost) return null;
    return { element: innermost, textNode: null, index: -1, length: tokens[0].length };
}

function termScrollTop(hit: TermHit): number | null {
    if (hit.textNode && hit.index >= 0) {
        const end = Math.min(hit.textNode.length, hit.index + Math.max(hit.length, 1));
        if (end > hit.index) {
            const range = document.createRange();
            range.setStart(hit.textNode, hit.index);
            range.setEnd(hit.textNode, end);
            const rect = range.getBoundingClientRect();
            if (rect.width > 0 || rect.height > 0) {
                return rect.top + window.scrollY;
            }
        }
    }
    const rect = hit.element.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return null;
    return rect.top + window.scrollY;
}

type ParsedLabel = { key: string; anchorId: string };
type LabelTarget = { chapterId: string; sectionId: string; anchorId: string };

function parseLabel(text: string): ParsedLabel | null {
    const match = text.replace(/\s+/g, ' ').trim().match(new RegExp(`^${LABEL_PATTERN}\\b`));
    if (!match) return null;
    return {
        key: `${match[1]} ${match[2]}`,
        anchorId: `box-${match[1].toLowerCase()}-${match[2]}`,
    };
}

let labelsByTopic: Map<string, Map<string, LabelTarget>> | null = null;

function labelsForTopic(topicId: string): Map<string, LabelTarget> {
    if (!labelsByTopic) {
        labelsByTopic = new Map();
        for (const item of allContentBoxData) {
            const parsed = parseLabel(item.title);
            if (!parsed) continue;
            let topicMap = labelsByTopic.get(item.topicId);
            if (!topicMap) {
                topicMap = new Map();
                labelsByTopic.set(item.topicId, topicMap);
            }
            if (!topicMap.has(parsed.key)) {
                topicMap.set(parsed.key, {
                    chapterId: item.chapterId,
                    sectionId: item.sectionId,
                    anchorId: parsed.anchorId,
                });
            }
        }
    }
    return labelsByTopic.get(topicId) ?? new Map();
}

function scrollToElement(element: HTMLElement) {
    const y = element.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({ top: y, behavior: 'smooth' });
}

/** 同じテキスト内で、ラベルの直前に書かれた他トピック番号。無ければ null。 */
function citedTopicId(textBeforeLabel: string): string | null {
    return textBeforeLabel.match(TOPIC_CITE_BEFORE_LABEL)?.[1] ?? null;
}

/**
 * 本文中の "Definition 1.1-1" などを、同じページのボックス、またはそのボックスがある節へのリンクにする。
 * 直前が "2-1 線形代数学IIの" のようなトピック指定なら、そのトピックの一覧を使う。
 * コンテンツ側の文言は書き換えず、描画後のテキストノードだけを包む。
 */
export function linkContentLabels(
    root: HTMLElement,
    topicId: string,
    navigate: (to: string) => void,
    currentSectionId?: string,
) {
    const catalog = labelsForTopic(topicId);
    const local = new Map<string, { element: HTMLElement; anchorId: string }>();

    root.querySelectorAll<HTMLElement>('div.border-l-4').forEach((box) => {
        const title = box.querySelector('h4');
        if (!title) return;
        const parsed = parseLabel(title.textContent ?? '');
        if (!parsed) return;

        let anchor = box.querySelector<HTMLElement>(':scope > .label-anchor');
        if (!anchor) {
            if (document.getElementById(parsed.anchorId)) return;
            anchor = document.createElement('span');
            anchor.id = parsed.anchorId;
            anchor.className = 'label-anchor scroll-mt-40';
            box.prepend(anchor);
        }
        local.set(parsed.key, { element: box, anchorId: anchor.id });
    });

    const textNodes: Text[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let current = walker.nextNode();
    while (current) {
        const textNode = current as Text;
        const parent = textNode.parentElement;
        if (
            parent
            && !parent.closest('a, button, h4, .katex, .label-anchor')
            && new RegExp(LABEL_PATTERN).test(textNode.textContent ?? '')
        ) {
            textNodes.push(textNode);
        }
        current = walker.nextNode();
    }

    for (const textNode of textNodes) {
        const text = textNode.textContent ?? '';
        const matches = [...text.matchAll(new RegExp(LABEL_PATTERN, 'g'))];
        if (matches.length === 0) continue;

        const fragment = document.createDocumentFragment();
        let cursor = 0;
        let linked = false;

        for (const match of matches) {
            const start = match.index ?? 0;
            const key = `${match[1]} ${match[2]}`;
            const cited = citedTopicId(text.slice(0, start));
            const targetTopic = cited ?? topicId;
            const targetCatalog = cited && cited !== topicId ? labelsForTopic(cited) : catalog;
            const onPage = targetTopic === topicId ? local.get(key) : undefined;
            const elsewhere = targetCatalog.get(key);
            const sameSection = targetTopic === topicId && elsewhere?.sectionId === currentSectionId;
            if (!onPage && (!elsewhere || sameSection)) continue;

            fragment.append(text.slice(cursor, start));
            const link = document.createElement('a');
            link.className = 'content-label-link text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary visited:text-primary';
            link.textContent = match[0];

            if (onPage) {
                link.href = `#${onPage.anchorId}`;
                link.addEventListener('click', (event) => {
                    event.preventDefault();
                    scrollToElement(onPage.element);
                });
            } else if (elsewhere) {
                const href = `/roadmap/${topicSlug(targetTopic)}/${elsewhere.chapterId}/${elsewhere.sectionId}#${elsewhere.anchorId}`;
                link.href = href;
                link.addEventListener('click', (event) => {
                    event.preventDefault();
                    navigate(href);
                });
            }

            fragment.append(link);
            cursor = start + match[0].length;
            linked = true;
        }

        if (!linked) continue;
        fragment.append(text.slice(cursor));
        textNode.replaceWith(fragment);
    }
}

export function useContentLabelLinks(
    containerRef: React.RefObject<HTMLElement | null>,
    topicId: string | undefined,
    sectionId?: string,
) {
    const navigate = useNavigate();

    React.useEffect(() => {
        if (!topicId) return;

        const run = () => {
            const root = containerRef.current;
            if (!root) return;
            linkContentLabels(root, topicId, navigate, sectionId);
        };

        run();
        const root = containerRef.current;
        if (!root) return;

        const observer = new MutationObserver(run);
        observer.observe(root, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, [containerRef, topicId, sectionId, navigate]);
}

export default function SectionPage() {
    const { topicId: slug, chapterId, sectionId } = useParams();
    const topicId = topicIdFromSlug(slug);
    const navigate = useNavigate();
    const location = useLocation();
    const findRequest = location.state as { findTerm?: string; findAt?: number } | null;
    const storedFind = findRequest?.findTerm ? null : peekFindTarget(location.pathname);
    const findTerm = findRequest?.findTerm?.trim() || storedFind?.term || '';
    const findAt = findRequest?.findAt || storedFind?.at || 0;

    const topic = getTopicById(topicId || "");
    const chapter = topic?.chapters.find(c => c.id === chapterId);
    const section = chapter?.sections.find(s => s.id === sectionId);

    // Navigation Logic
    const { prev, next } = React.useMemo(() => {
        if (!topic || !chapter || !section) return { prev: null, next: null };

        let prev: { chapterId: string; section: { id: string; title: string } } | null = null;
        let next: { chapterId: string; section: { id: string; title: string } } | null = null;

        // Flatten sections with chapter info for easier traversal within the topic
        const allSections: { chapterId: string; section: typeof section }[] = [];
        topic.chapters.forEach(c => {
            c.sections.forEach(s => {
                allSections.push({ chapterId: c.id, section: s });
            });
        });

        const currentIndex = allSections.findIndex(
            item => item.chapterId === chapter.id && item.section.id === section.id
        );

        if (currentIndex > 0) {
            prev = allSections[currentIndex - 1];
        }
        if (currentIndex !== -1 && currentIndex < allSections.length - 1) {
            next = allSections[currentIndex + 1];
        }

        return { prev, next };
    }, [topic, chapter, section]);

    // Table of Contents Logic
    const [toc, setToc] = React.useState<{ id: string; text: string }[]>([]);
    const contentRef = React.useRef<HTMLDivElement>(null);
    const hasScrolledToHash = React.useRef(false);

    React.useEffect(() => {
        hasScrolledToHash.current = false;
    }, [topicId, chapterId, sectionId]);

    React.useEffect(() => {
        const updateToc = () => {
            if (!contentRef.current) return;
            const headers = Array.from(contentRef.current.querySelectorAll('h2'));
            const tocData = headers.map((header, index) => {
                if (!header.id) {
                    header.id = `section-header-${index}`;
                }
                return {
                    id: header.id,
                    text: headingToMathText(header),
                };
            });

            setToc(prev => {
                if (prev.length === tocData.length && prev.every((item, i) => item.id === tocData[i].id && item.text === tocData[i].text)) {
                    return prev;
                }
                return tocData;
            });

            // ContentBox に ID を付与 (一覧ページなどからのハッシュリンク用)
            const boxes = Array.from(contentRef.current.querySelectorAll('div.border-l-4'));
            boxes.forEach((box, index) => {
                if (!box.id) {
                    box.id = `content-box-${index}`;
                }
            });

            if (topicId) {
                linkContentLabels(contentRef.current, topicId, navigate, sectionId);
            }

            // URLにハッシュがあり、かつまだスクロールしていない場合はスクロールする
            if (window.location.hash && !hasScrolledToHash.current) {
                const targetId = window.location.hash.substring(1);
                const element = document.getElementById(targetId);
                if (element) {
                    hasScrolledToHash.current = true;
                    // レイアウト崩れ防止と、上部ナビゲーション（100px以上）に被らないようオフセットを大きく取る
                    setTimeout(() => {
                        const y = element.getBoundingClientRect().top + window.scrollY - 160;
                        window.scrollTo({ top: y, behavior: 'smooth' });
                    }, 100);
                }
            }
        };

        // Initial update
        updateToc();

        // Setup observer to watch for React.lazy content loading
        if (contentRef.current) {
            const observer = new MutationObserver(() => {
                updateToc();
            });

            observer.observe(contentRef.current, {
                childList: true,
                subtree: true,
                characterData: true
            });

            return () => observer.disconnect();
        }
    }, [topicId, chapterId, sectionId, navigate]); // Re-run when page changes

    React.useEffect(() => {
        if (!findTerm) return;
        const root = contentRef.current;
        if (!root) return;

        let userMoved = false;
        let debounce = 0;
        const started = Date.now();
        const mobileLayout = window.matchMedia('(max-width: 767px)').matches;
        // メニューを閉じるアニメーションと、ソフトウェアキーボードがしまうのを待つ
        const readyAt = started + (mobileLayout ? 450 : 0);
        const behavior: ScrollBehavior = mobileLayout ? 'auto' : 'smooth';

        const stop = () => {
            if (Date.now() - started < (mobileLayout ? 900 : 400)) return;
            userMoved = true;
        };
        window.addEventListener('wheel', stop, { passive: true });
        window.addEventListener('touchstart', stop, { passive: true });
        window.addEventListener('mousedown', stop);

        const locate = (): TermHit | null => {
            if (root.querySelector('.animate-spin')) return null;
            const article = (root.querySelector('section.prose') as HTMLElement | null) ?? root;
            const description = document.getElementById('section-description');
            const title = document.getElementById('section-title');
            const heading = document.getElementById('section-heading');
            return findTermHit(article, findTerm)
                ?? (description ? findTermHit(description, findTerm) : null)
                ?? (title ? findTermHit(title, findTerm) : null)
                ?? (heading ? findTermHit(heading, findTerm) : null);
        };

        const run = () => {
            if (userMoved || Date.now() < readyAt) return;
            if (root.querySelector('.animate-spin')) return;
            const hit = locate();
            if (!hit) return;
            applyTermHighlight(hit);
            const y = termScrollTop(hit);
            if (y === null) return;
            const target = Math.max(0, y - SCROLL_OFFSET);
            if (Math.abs(window.scrollY - target) > 24) {
                window.scrollTo({ top: target, behavior });
            }
            clearFindTarget();
        };

        const schedule = () => {
            window.clearTimeout(debounce);
            debounce = window.setTimeout(run, 60);
        };

        schedule();

        const observer = new MutationObserver(schedule);
        observer.observe(root, { childList: true, subtree: true, characterData: true });

        const retryDelays = mobileLayout ? [500, 900, 1400] : [400];
        const retries = retryDelays.map((delay) => window.setTimeout(run, delay));
        const viewport = mobileLayout ? window.visualViewport : null;
        const onViewport = () => {
            if (Date.now() - started < 2000) schedule();
        };
        viewport?.addEventListener('resize', onViewport);
        viewport?.addEventListener('scroll', onViewport);

        const giveUp = window.setTimeout(() => {
            observer.disconnect();
            viewport?.removeEventListener('resize', onViewport);
            viewport?.removeEventListener('scroll', onViewport);
            if (!userMoved && Date.now() >= readyAt && !locate()) {
                const title = document.getElementById('section-title');
                if (title) {
                    const y = title.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
                    window.scrollTo({ top: Math.max(0, y), behavior });
                }
            }
        }, 4000);

        return () => {
            userMoved = true;
            observer.disconnect();
            window.clearTimeout(debounce);
            retries.forEach((id) => window.clearTimeout(id));
            window.clearTimeout(giveUp);
            viewport?.removeEventListener('resize', onViewport);
            viewport?.removeEventListener('scroll', onViewport);
            window.removeEventListener('wheel', stop);
            window.removeEventListener('touchstart', stop);
            window.removeEventListener('mousedown', stop);
            clearTermHighlight();
        };
    }, [findTerm, findAt, topicId, chapterId, sectionId]);

    const scrollToHeader = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 160;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    if (!topic || !chapter || !section) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <SEO title="セクションが見つかりません | Math Explorer" noindex />
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Section not found</h1>
                    <Link to={`/roadmap/${topicSlug(topicId)}/${chapterId}`} className="text-primary hover:underline mt-4 inline-block">
                        Return to <MathText text={chapter?.title || "Chapter"} />
                    </Link>
                </div>
            </div>
        );
    }

    // コンテンツが存在しないトピックはロードマップにリダイレクト
    if (!hasTopicContent(topic.id)) {
        return <Navigate to="/roadmap" replace />;
    }

    const ContentComponent = React.useMemo(() => {
        if (!topicId || !chapterId || !sectionId) return null;

        const topicFormatted = topicId.replace('-', '_');
        return React.lazy(() =>
            import(`../contents/topic${topicFormatted}/chapter${chapterId}/section${topicFormatted}_${sectionId}.tsx`)
                .catch(err => {
                    console.error("Failed to load component:", err);
                    return {
                        default: () => (
                            <div className="flex flex-col items-center justify-center text-slate-400 text-center py-12">
                                <Construction className="h-16 w-16 mb-4 opacity-50" />
                                <h3 className="text-xl font-bold mb-2">Content Under Construction</h3>
                                <p>このセクションは準備中です。<br />{sectionId} のコンテンツは未作成です。</p>
                            </div>
                        )
                    };
                })
        );
    }, [topicId, chapterId, sectionId]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            <SEO 
                title={`${section.title} | ${topic.title} | Math Explorer`} 
                description={section.description || `${topic.title}の「${section.title}」に関する内容です。`} 
                url={`/roadmap/${topicSlug(topic.id)}/${chapter.id}/${section.id}`} 
                type="article"
                jsonLd={{
                    '@type': 'LearningResource',
                    name: `§${section.id} ${section.title}`,
                    description: section.description || `${topic.title}の「${section.title}」に関する内容です。`,
                    learningResourceType: 'Textbook Section',
                    isPartOf: {
                        '@type': 'Course',
                        name: topic.title,
                        url: `https://mathematics-explorer.netlify.app/roadmap/${topicSlug(topic.id)}`,
                    },
                    provider: {
                        '@type': 'Organization',
                        name: 'Math Explorer',
                        url: 'https://mathematics-explorer.netlify.app/',
                    },
                }}
            />
            {/* Header / Breadcrumb */}
            <div className="bg-white border-b border-blue-100 shadow-sm sticky top-16 z-30 dark:bg-slate-900 dark:border-slate-800">
                <div className="container mx-auto px-6 md:px-8 py-4">
                    <div className="flex flex-wrap items-center gap-y-2 text-sm text-slate-500 dark:text-slate-400">
                        <Link to="/roadmap" className="hover:text-primary transition-colors whitespace-nowrap">ロードマップ</Link>
                        <ChevronRight className="h-4 w-4 mx-1 md:mx-2 shrink-0" />
                        <Link to={`/roadmap/${topicSlug(topicId)}`} className="hover:text-primary transition-colors whitespace-nowrap">{topic.id} <MathText text={topic.title} /></Link>
                        <ChevronRight className="h-4 w-4 mx-1 md:mx-2 shrink-0" />
                        <Link to={`/roadmap/${topicSlug(topicId)}/${chapterId}`} className="hover:text-primary transition-colors whitespace-nowrap">{chapter.id}. <MathText text={chapter.title} /></Link>
                        <ChevronRight className="h-4 w-4 mx-1 md:mx-2 shrink-0" />
                        <span className="font-semibold text-slate-800 dark:text-slate-200">§{section.id} <MathText text={section.title} /></span>
                    </div>
                </div>
            </div>

            <main className="container mx-auto px-6 md:px-8 py-12">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div id="section-heading" className="mb-8">
                            <div className="flex items-center gap-3 mb-2">
                                <TopicIdCard id={topic.id} size="sm" />
                                <div className="font-bold text-slate-600 dark:text-slate-400">
                                    <MathText text={topic.title} />
                                </div>
                            </div>
                            <div className="text-xl font-bold text-slate-700 dark:text-slate-300">
                                <span className="text-slate-400 dark:text-slate-500 mr-2">Chapter {chapter.id}.</span>
                                <MathText text={chapter.title} />
                            </div>
                        </div>

                        <h1 id="section-title" className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 dark:text-white">
                            §{section.id} <MathText text={section.title} />
                        </h1>
                        {section.description && (
                            <p id="section-description" className="text-lg text-slate-600 mb-8 dark:text-slate-400">
                                <MathText text={section.description} />
                            </p>
                        )}

                        {/* Top Navigation & TOC Area */}
                        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-6 mb-12 border border-slate-100 dark:border-slate-800">
                            {/* Navigation Buttons (Top) */}
                            <div className="flex flex-row gap-2 sm:gap-4 justify-between mb-8">
                                {prev ? (
                                    <Link
                                        to={`/roadmap/${topicSlug(topicId)}/${prev.chapterId}/${prev.section.id}`}
                                        className="flex-1 flex items-center p-3 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 shadow-sm hover:shadow-md transition-all group min-w-0"
                                    >
                                        <div className="h-8 w-8 flex-shrink-0 sm:h-10 sm:w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mr-3 sm:mr-4">
                                            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 rotate-180" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Previous</div>
                                            <div className="font-semibold text-xs sm:text-base text-slate-700 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                                                §{prev.section.id} <MathText text={prev.section.title} />
                                            </div>
                                        </div>
                                    </Link>
                                ) : (
                                    <div className="flex-1" />
                                )}

                                {next ? (
                                    <Link
                                        to={`/roadmap/${topicSlug(topicId)}/${next.chapterId}/${next.section.id}`}
                                        className="flex-1 flex items-center justify-end p-3 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 shadow-sm hover:shadow-md transition-all group text-right min-w-0"
                                    >
                                        <div className="min-w-0">
                                            <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Next</div>
                                            <div className="font-semibold text-xs sm:text-base text-slate-700 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                                                §{next.section.id} <MathText text={next.section.title} />
                                            </div>
                                        </div>
                                        <div className="h-8 w-8 flex-shrink-0 sm:h-10 sm:w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ml-3 sm:ml-4">
                                            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                    </Link>
                                ) : (
                                    <div className="flex-1" />
                                )}
                            </div>

                            {/* Table of Contents */}
                            {toc.length > 0 && (
                                <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-4">
                                        Contents
                                    </h3>
                                    <nav className="flex flex-col gap-2">
                                        {toc.map((item) => (
                                            <button
                                                key={item.id}
                                                onClick={() => scrollToHeader(item.id)}
                                                className="text-left text-sm text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors py-1 pl-3 border-l-2 border-transparent hover:border-primary [&_.katex]:text-[1.05em]"
                                            >
                                                <MathText text={item.text} />
                                            </button>
                                        ))}
                                    </nav>
                                </div>
                            )}
                        </div>

                        {/* Top AdSense slot */}
                        <div className="mb-12 mt-4 text-center relative z-0">
                            <div className="text-[10px] text-slate-400 uppercase tracking-widest mb-2">Advertisement</div>
                            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 p-2 sm:p-4 overflow-hidden min-h-[100px] flex items-center justify-center">
                                <AdSense slot="" format="auto" responsive={true} />
                            </div>
                        </div>

                        <div ref={contentRef} className="content-container bg-white rounded-2xl border border-blue-100 p-5 sm:p-8 md:p-12 shadow-sm dark:bg-slate-900 dark:border-slate-800">
                            {/* Inline style specifically injected for mobile font scaling without overriding tailwind constraints fully */}
                            <style>{`
                                @media (max-width: 639px) {
                                    .content-container .prose { font-size: 0.9rem; line-height: 1.6; }
                                    .content-container .prose p, .content-container .prose li { font-size: 0.9rem; line-height: 1.6; }
                                    .content-container .prose h1 { font-size: 1.5rem; margin-top: 1.25em; margin-bottom: 0.5em; }
                                    .content-container .prose h2 { font-size: 1.25rem; margin-top: 1.25em; margin-bottom: 0.5em; line-height: 1.4; }
                                    .content-container .prose h3 { font-size: 1.1rem; margin-top: 1em; margin-bottom: 0.5em; line-height: 1.5; }
                                    .content-container .prose .katex { font-size: 1.05em; }
                                    .content-container .content-box-title { font-size: 0.9rem; }
                                    .content-container .prose hr { margin-top: 2em; margin-bottom: 2em; }
                                }
                            `}</style>
                            {ContentComponent ? (
                                <React.Suspense fallback={
                                    <div className="flex justify-center items-center py-24">
                                        <div className="animate-spin w-10 h-10 rounded-full border-4 border-blue-100 border-t-primary dark:border-blue-900 dark:border-t-blue-400" />
                                    </div>
                                }>
                                    <ContentComponent />

                                    <div className="mt-16 pt-8 border-t border-slate-100 dark:border-slate-800" data-search-ignore>
                                        <AmazonAffiliate keyword={topic.title} />
                                    </div>
                                </React.Suspense>
                            ) : (
                                <div className="flex flex-col items-center justify-center text-slate-400 text-center py-12">
                                    <Construction className="h-16 w-16 mb-4 opacity-50" />
                                    <h3 className="text-xl font-bold mb-2">Content Not Found</h3>
                                    <p>指定されたセクションが見つかりません。</p>
                                </div>
                            )}
                        </div>

                        {/* Navigation Buttons (Bottom) */}
                        <div className="flex flex-row gap-2 sm:gap-4 justify-between mt-12">
                            {prev ? (
                                <Link
                                    to={`/roadmap/${topicSlug(topicId)}/${prev.chapterId}/${prev.section.id}`}
                                    className="flex-1 flex items-center p-3 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 shadow-sm hover:shadow-md transition-all group min-w-0"
                                >
                                    <div className="h-8 w-8 flex-shrink-0 sm:h-10 sm:w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mr-3 sm:mr-4">
                                        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 rotate-180" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Previous</div>
                                        <div className="font-semibold text-xs sm:text-base text-slate-700 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                                            §{prev.section.id} <MathText text={prev.section.title} />
                                        </div>
                                    </div>
                                </Link>
                            ) : (
                                <div className="flex-1" />
                            )}

                            {next ? (
                                <Link
                                    to={`/roadmap/${topicSlug(topicId)}/${next.chapterId}/${next.section.id}`}
                                    className="flex-1 flex items-center justify-end p-3 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 shadow-sm hover:shadow-md transition-all group text-right min-w-0"
                                >
                                    <div className="min-w-0">
                                        <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Next</div>
                                        <div className="font-semibold text-xs sm:text-base text-slate-700 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                                            §{next.section.id} <MathText text={next.section.title} />
                                        </div>
                                    </div>
                                    <div className="h-8 w-8 flex-shrink-0 sm:h-10 sm:w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ml-3 sm:ml-4">
                                        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                                    </div>
                                </Link>
                            ) : (
                                <div className="flex-1" />
                            )}
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
