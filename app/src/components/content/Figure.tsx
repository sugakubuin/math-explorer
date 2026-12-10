import type { ReactNode } from 'react';

interface FigureProps {
    label: string;
    caption: ReactNode;
    children: ReactNode;
}

// 図とキャプションをまとめる共通コンポーネント。図は、ダークモードに対応したインラインSVGを渡す。
export default function Figure({ label, caption, children }: FigureProps) {
    return (
        <div className="flex flex-col items-center my-8">
            {children}
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 italic">
                {label} &nbsp; {caption}
            </p>
        </div>
    );
}
