import { getStageByTopicId } from '../../data/roadmapData';

type TopicIdCardSize = 'lg' | 'md' | 'sm';

const stageStyles: Record<string, string> = {
    'stage-1': 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-100 dark:border-blue-800',
    'stage-2': 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-100 dark:border-emerald-800',
    'stage-3': 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:border-amber-800',
    'stage-4': 'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/40 dark:text-violet-100 dark:border-violet-800',
    'stage-5': 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-100 dark:border-rose-800',
    'stage-applied': 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-100 dark:border-indigo-800',
};

const fallbackStyle = 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-700';

// チャプターページの元のカード（高さ 3rem、左右の余白は文字幅程度）と同じ比率。
const sizeStyles: Record<TopicIdCardSize, string> = {
    lg: 'h-14 px-4 text-2xl',
    md: 'h-12 px-4 text-xl',
    sm: 'h-8 px-3 text-sm',
};

export default function TopicIdCard({ id, size = 'md' }: { id: string; size?: TopicIdCardSize }) {
    const stageId = getStageByTopicId(id)?.id;
    const style = (stageId && stageStyles[stageId]) || fallbackStyle;

    return (
        <span
            className={`inline-flex items-center justify-center rounded-lg border font-mono font-bold tabular-nums leading-none shadow-sm shrink-0 ${style} ${sizeStyles[size]}`}
        >
            {id}
        </span>
    );
}
