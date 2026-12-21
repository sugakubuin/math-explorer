import { getStageByTopicId } from '../../data/roadmapData';

type TopicIdCardSize = 'lg' | 'md' | 'sm';

type StageTheme = {
    surface: string;
    border: string;
    text: string;
    separator: string;
    shadow: string;
};

const stageStyles: Record<string, StageTheme> = {
    'stage-1': {
        surface: 'from-white via-blue-50/95 to-blue-100/80 dark:from-slate-900 dark:via-blue-950/90 dark:to-indigo-950/85',
        border: 'border-blue-300/90 dark:border-blue-700/80',
        text: 'text-blue-900 dark:text-blue-100',
        separator: 'text-blue-400 dark:text-blue-400/80',
        shadow: 'drop-shadow-[0_2px_6px_rgba(37,99,235,0.14)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]',
    },
    'stage-2': {
        surface: 'from-white via-emerald-50/95 to-teal-100/75 dark:from-slate-900 dark:via-emerald-950/90 dark:to-teal-950/85',
        border: 'border-emerald-300/90 dark:border-emerald-700/80',
        text: 'text-emerald-900 dark:text-emerald-100',
        separator: 'text-emerald-400 dark:text-emerald-400/80',
        shadow: 'drop-shadow-[0_2px_6px_rgba(5,150,105,0.14)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]',
    },
    'stage-3': {
        surface: 'from-white via-amber-50/95 to-orange-100/75 dark:from-slate-900 dark:via-amber-950/90 dark:to-orange-950/85',
        border: 'border-amber-300/90 dark:border-amber-700/80',
        text: 'text-amber-950 dark:text-amber-100',
        separator: 'text-amber-400 dark:text-amber-400/80',
        shadow: 'drop-shadow-[0_2px_6px_rgba(217,119,6,0.14)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]',
    },
    'stage-4': {
        surface: 'from-white via-violet-50/95 to-purple-100/75 dark:from-slate-900 dark:via-violet-950/90 dark:to-purple-950/85',
        border: 'border-violet-300/90 dark:border-violet-700/80',
        text: 'text-violet-900 dark:text-violet-100',
        separator: 'text-violet-400 dark:text-violet-400/80',
        shadow: 'drop-shadow-[0_2px_6px_rgba(124,58,237,0.14)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]',
    },
    'stage-5': {
        surface: 'from-white via-rose-50/95 to-pink-100/75 dark:from-slate-900 dark:via-rose-950/90 dark:to-pink-950/85',
        border: 'border-rose-300/90 dark:border-rose-700/80',
        text: 'text-rose-900 dark:text-rose-100',
        separator: 'text-rose-400 dark:text-rose-400/80',
        shadow: 'drop-shadow-[0_2px_6px_rgba(225,29,72,0.14)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]',
    },
    'stage-applied': {
        surface: 'from-white via-indigo-50/95 to-indigo-100/80 dark:from-slate-900 dark:via-indigo-950/90 dark:to-slate-900/90',
        border: 'border-indigo-300/90 dark:border-indigo-700/80',
        text: 'text-indigo-950 dark:text-indigo-100',
        separator: 'text-indigo-400 dark:text-indigo-400/80',
        shadow: 'drop-shadow-[0_2px_6px_rgba(79,70,229,0.14)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]',
    },
};

const fallbackTheme: StageTheme = {
    surface: 'from-white via-slate-50 to-slate-100/85 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800',
    border: 'border-slate-300/90 dark:border-slate-700/80',
    text: 'text-slate-800 dark:text-slate-100',
    separator: 'text-slate-400 dark:text-slate-500',
    shadow: 'drop-shadow-[0_2px_6px_rgba(15,23,42,0.1)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]',
};

const sizeStyles: Record<TopicIdCardSize, { wrapper: string; box: string }> = {
    lg: {
        wrapper: 'px-[5px]',
        box: 'h-12 md:h-14 min-w-[4.75rem] md:min-w-[5.25rem] px-5 rounded-[4px] text-[1.65rem] md:text-[1.85rem]',
    },
    md: {
        wrapper: 'px-[4px]',
        box: 'h-10 md:h-11 min-w-[3.75rem] md:min-w-[4rem] px-4 rounded-[3px] text-[1.25rem] md:text-[1.35rem]',
    },
    sm: {
        wrapper: 'px-[3px]',
        box: 'h-7.5 min-w-[2.9rem] px-3 rounded-[3px] text-[0.95rem] sm:text-[1rem]',
    },
};

export default function TopicIdCard({ id, size = 'md' }: { id: string; size?: TopicIdCardSize }) {
    const stageId = getStageByTopicId(id)?.id;
    const theme = (stageId && stageStyles[stageId]) || fallbackTheme;
    const sizeStyle = sizeStyles[size];
    const separatorIndex = id.indexOf('-');
    const hasSeparator = separatorIndex > 0 && separatorIndex < id.length - 1;

    return (
        <span className={`inline-flex shrink-0 select-none ${sizeStyle.wrapper} ${theme.shadow}`}>
            <span
                className={`relative isolate inline-flex items-center justify-center overflow-hidden -skew-x-12 border bg-gradient-to-br ${theme.surface} ${theme.border} ${theme.text} ${sizeStyle.box}`}
            >
                {/* 左上からの淡いハイライト */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/75 via-transparent to-transparent dark:from-white/10"
                />
                {/* 上辺の繊細な光沢ライン */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-white/25"
                />
                <span
                    className="relative z-10 inline-flex items-baseline skew-x-12 font-extrabold tabular-nums tracking-[0.04em] leading-none"
                    style={{ fontFamily: "'Barlow Condensed', 'Inter', system-ui, -apple-system, sans-serif" }}
                >
                    {hasSeparator ? (
                        <>
                            <span>{id.slice(0, separatorIndex)}</span>
                            <span className={`mx-[0.08em] ${theme.separator}`}>-</span>
                            <span>{id.slice(separatorIndex + 1)}</span>
                        </>
                    ) : (
                        id
                    )}
                </span>
            </span>
        </span>
    );
}
