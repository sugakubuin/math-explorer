// マルコフ連鎖論の図
// scratchpad の生成スクリプトから出力したもの。

export function Fig4171() {
    return (
        <svg viewBox="0 0 380 160" className="w-full max-w-[380px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="天気の連鎖の遷移図">
            <defs>
                <marker id="f417a-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f417a-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <path d="M 143.9 72 L 147 69.3 L 150 66.7 L 153.1 64.3 L 156.2 62.1 L 159.3 60.1 L 162.3 58.3 L 165.4 56.6 L 168.5 55.2 L 171.6 54 L 174.6 52.9 L 177.7 52 L 180.8 51.4 L 183.9 50.9 L 186.9 50.6 L 190 50.5 L 193.1 50.6 L 196.1 50.9 L 199.2 51.4 L 202.3 52 L 205.4 52.9 L 208.4 54 L 211.5 55.2 L 214.6 56.6 L 217.7 58.3 L 220.7 60.1 L 223.8 62.1 L 226.9 64.3 L 230 66.7" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="230" y1="66.7" x2="236.1" y2="72" strokeWidth="1.4" markerEnd="url(#f417a-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="44.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.2</text>
            <path d="M 236.1 98 L 233 100.7 L 230 103.3 L 226.9 105.7 L 223.8 107.9 L 220.7 109.9 L 217.7 111.7 L 214.6 113.4 L 211.5 114.8 L 208.4 116 L 205.4 117.1 L 202.3 118 L 199.2 118.6 L 196.1 119.1 L 193.1 119.4 L 190 119.5 L 186.9 119.4 L 183.9 119.1 L 180.8 118.6 L 177.7 118 L 174.6 117.1 L 171.6 116 L 168.5 114.8 L 165.4 113.4 L 162.3 111.7 L 159.3 109.9 L 156.2 107.9 L 153.1 105.7 L 150 103.3" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="150" y1="103.3" x2="143.9" y2="98" strokeWidth="1.4" markerEnd="url(#f417a-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="137.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.4</text>
            <path d="M 111.8 93.2 L 110.7 94.3 L 109.5 95.3 L 108.2 96.2 L 106.8 96.8 L 105.3 97.3 L 103.8 97.6 L 102.2 97.7 L 100.7 97.7 L 99.1 97.4 L 97.6 97 L 96.2 96.4 L 94.9 95.6 L 93.6 94.6 L 92.5 93.5 L 91.6 92.3 L 90.7 91 L 90.1 89.6 L 89.6 88.1 L 89.3 86.6 L 89.2 85 L 89.3 83.4 L 89.6 81.9 L 90.1 80.4 L 90.7 79 L 91.6 77.7 L 92.5 76.5 L 93.6 75.4 L 94.9 74.4 L 96.2 73.6 L 97.6 73 L 99.1 72.6 L 100.7 72.3 L 102.2 72.3 L 103.8 72.4 L 105.3 72.7 L 106.8 73.2 L 108.2 73.8 L 109.5 74.7" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="109.5" y1="74.7" x2="111.8" y2="76.8" strokeWidth="1.4" markerEnd="url(#f417a-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="78" y="93" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.8</text>
            <path d="M 268.2 76.8 L 269.3 75.7 L 270.5 74.7 L 271.8 73.8 L 273.2 73.2 L 274.7 72.7 L 276.2 72.4 L 277.8 72.3 L 279.3 72.3 L 280.9 72.6 L 282.4 73 L 283.8 73.6 L 285.1 74.4 L 286.4 75.4 L 287.5 76.5 L 288.4 77.7 L 289.3 79 L 289.9 80.4 L 290.4 81.9 L 290.7 83.4 L 290.8 85 L 290.7 86.6 L 290.4 88.1 L 289.9 89.6 L 289.3 91 L 288.4 92.3 L 287.5 93.5 L 286.4 94.6 L 285.1 95.6 L 283.8 96.4 L 282.4 97 L 280.9 97.4 L 279.3 97.7 L 277.8 97.7 L 276.2 97.6 L 274.7 97.3 L 273.2 96.8 L 271.8 96.2 L 270.5 95.3" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270.5" y1="95.3" x2="268.2" y2="93.2" strokeWidth="1.4" markerEnd="url(#f417a-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="302" y="93" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.6</text>
            <ellipse cx="130" cy="85" rx="18" ry="18" strokeWidth="1.5" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="130" y="90" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">晴</text>
            <ellipse cx="250" cy="85" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="250" y="90" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">雨</text>
        </svg>
    );
}

export function Fig4172() {
    return (
        <svg viewBox="0 0 440 260" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="晴れの確率の時間変化">
            <defs>
                <marker id="f417b-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="226" x2="424" y2="226" strokeWidth="1.3" markerEnd="url(#f417b-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="226" x2="50" y2="12" strokeWidth="1.3" markerEnd="url(#f417b-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="95" y1="223" x2="95" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="95" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="140" y1="223" x2="140" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="140" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="185" y1="223" x2="185" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="185" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="230" y1="223" x2="230" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="230" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="275" y1="223" x2="275" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="275" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="320" y1="223" x2="320" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="320" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="365" y1="223" x2="365" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="365" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">7</text>
            <line x1="410" y1="223" x2="410" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="410" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="47" y1="126" x2="53" y2="126" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="130" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="47" y1="26" x2="53" y2="26" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="30" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="50" y1="92.7" x2="410" y2="92.7" strokeWidth="1.2" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="414" y="84.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2/3</text>
            <path d="M 50 26 L 95 66 L 140 82 L 185 88.4 L 230 91 L 275 92 L 320 92.4 L 365 92.6 L 410 92.6" strokeWidth="1.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="50" cy="26" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="95" cy="66" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="140" cy="82" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="185" cy="88.4" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="230" cy="91" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="275" cy="92" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="320" cy="92.4" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="365" cy="92.6" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="410" cy="92.6" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <path d="M 50 226 L 95 146 L 140 114 L 185 101.2 L 230 96.1 L 275 94 L 320 93.2 L 365 92.9 L 410 92.8" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="50" cy="226" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="95" cy="146" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="140" cy="114" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="185" cy="101.2" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="230" cy="96.1" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="275" cy="94" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="320" cy="93.2" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="365" cy="92.9" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="410" cy="92.8" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="122" y="50" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">晴れから</text>
            <text x="122" y="166" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">雨から</text>
            <text x="428" y="244" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">n</text>
        </svg>
    );
}

export function Fig4173() {
    return (
        <svg viewBox="0 0 460 160" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="玉が4個のエーレンフェストの壺の遷移図">
            <defs>
                <marker id="f417c-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f417c-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <path d="M 53.9 67.1 L 56.2 65.1 L 58.4 63.2 L 60.7 61.5 L 62.9 59.9 L 65.1 58.5 L 67.4 57.1 L 69.6 56 L 71.8 54.9 L 74.1 54 L 76.3 53.3 L 78.6 52.6 L 80.8 52.2 L 83 51.8 L 85.3 51.6 L 87.5 51.5 L 89.7 51.6 L 92 51.8 L 94.2 52.2 L 96.4 52.6 L 98.7 53.3 L 100.9 54 L 103.2 54.9 L 105.4 56 L 107.6 57.1 L 109.9 58.5 L 112.1 59.9 L 114.3 61.5 L 116.6 63.2" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="116.6" y1="63.2" x2="121.1" y2="67.1" strokeWidth="1.4" markerEnd="url(#f417c-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="87.5" y="45.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1</text>
            <path d="M 121.1 92.9 L 118.8 94.9 L 116.6 96.8 L 114.3 98.5 L 112.1 100.1 L 109.9 101.5 L 107.6 102.9 L 105.4 104 L 103.2 105.1 L 100.9 106 L 98.7 106.7 L 96.4 107.4 L 94.2 107.8 L 92 108.2 L 89.7 108.4 L 87.5 108.5 L 85.3 108.4 L 83 108.2 L 80.8 107.8 L 78.6 107.4 L 76.3 106.7 L 74.1 106 L 71.8 105.1 L 69.6 104 L 67.4 102.9 L 65.1 101.5 L 62.9 100.1 L 60.7 98.5 L 58.4 96.8" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="58.4" y1="96.8" x2="53.9" y2="92.9" strokeWidth="1.4" markerEnd="url(#f417c-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="87.5" y="126.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/4</text>
            <path d="M 148.9 67.1 L 151.2 65.1 L 153.4 63.2 L 155.7 61.5 L 157.9 59.9 L 160.1 58.5 L 162.4 57.1 L 164.6 56 L 166.8 54.9 L 169.1 54 L 171.3 53.3 L 173.6 52.6 L 175.8 52.2 L 178 51.8 L 180.3 51.6 L 182.5 51.5 L 184.7 51.6 L 187 51.8 L 189.2 52.2 L 191.4 52.6 L 193.7 53.3 L 195.9 54 L 198.2 54.9 L 200.4 56 L 202.6 57.1 L 204.9 58.5 L 207.1 59.9 L 209.3 61.5 L 211.6 63.2" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="211.6" y1="63.2" x2="216.1" y2="67.1" strokeWidth="1.4" markerEnd="url(#f417c-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="182.5" y="45.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">3/4</text>
            <path d="M 216.1 92.9 L 213.8 94.9 L 211.6 96.8 L 209.3 98.5 L 207.1 100.1 L 204.9 101.5 L 202.6 102.9 L 200.4 104 L 198.2 105.1 L 195.9 106 L 193.7 106.7 L 191.4 107.4 L 189.2 107.8 L 187 108.2 L 184.7 108.4 L 182.5 108.5 L 180.3 108.4 L 178 108.2 L 175.8 107.8 L 173.6 107.4 L 171.3 106.7 L 169.1 106 L 166.8 105.1 L 164.6 104 L 162.4 102.9 L 160.1 101.5 L 157.9 100.1 L 155.7 98.5 L 153.4 96.8" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="153.4" y1="96.8" x2="148.9" y2="92.9" strokeWidth="1.4" markerEnd="url(#f417c-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="182.5" y="126.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <path d="M 243.9 67.1 L 246.2 65.1 L 248.4 63.2 L 250.7 61.5 L 252.9 59.9 L 255.1 58.5 L 257.4 57.1 L 259.6 56 L 261.8 54.9 L 264.1 54 L 266.3 53.3 L 268.6 52.6 L 270.8 52.2 L 273 51.8 L 275.3 51.6 L 277.5 51.5 L 279.7 51.6 L 282 51.8 L 284.2 52.2 L 286.4 52.6 L 288.7 53.3 L 290.9 54 L 293.2 54.9 L 295.4 56 L 297.6 57.1 L 299.9 58.5 L 302.1 59.9 L 304.3 61.5 L 306.6 63.2" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="306.6" y1="63.2" x2="311.1" y2="67.1" strokeWidth="1.4" markerEnd="url(#f417c-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="277.5" y="45.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <path d="M 311.1 92.9 L 308.8 94.9 L 306.6 96.8 L 304.3 98.5 L 302.1 100.1 L 299.9 101.5 L 297.6 102.9 L 295.4 104 L 293.2 105.1 L 290.9 106 L 288.7 106.7 L 286.4 107.4 L 284.2 107.8 L 282 108.2 L 279.7 108.4 L 277.5 108.5 L 275.3 108.4 L 273 108.2 L 270.8 107.8 L 268.6 107.4 L 266.3 106.7 L 264.1 106 L 261.8 105.1 L 259.6 104 L 257.4 102.9 L 255.1 101.5 L 252.9 100.1 L 250.7 98.5 L 248.4 96.8" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="248.4" y1="96.8" x2="243.9" y2="92.9" strokeWidth="1.4" markerEnd="url(#f417c-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="277.5" y="126.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">3/4</text>
            <path d="M 338.9 67.1 L 341.2 65.1 L 343.4 63.2 L 345.7 61.5 L 347.9 59.9 L 350.1 58.5 L 352.4 57.1 L 354.6 56 L 356.8 54.9 L 359.1 54 L 361.3 53.3 L 363.6 52.6 L 365.8 52.2 L 368 51.8 L 370.3 51.6 L 372.5 51.5 L 374.7 51.6 L 377 51.8 L 379.2 52.2 L 381.4 52.6 L 383.7 53.3 L 385.9 54 L 388.2 54.9 L 390.4 56 L 392.6 57.1 L 394.9 58.5 L 397.1 59.9 L 399.3 61.5 L 401.6 63.2" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="401.6" y1="63.2" x2="406.1" y2="67.1" strokeWidth="1.4" markerEnd="url(#f417c-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="372.5" y="45.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/4</text>
            <path d="M 406.1 92.9 L 403.8 94.9 L 401.6 96.8 L 399.3 98.5 L 397.1 100.1 L 394.9 101.5 L 392.6 102.9 L 390.4 104 L 388.2 105.1 L 385.9 106 L 383.7 106.7 L 381.4 107.4 L 379.2 107.8 L 377 108.2 L 374.7 108.4 L 372.5 108.5 L 370.3 108.4 L 368 108.2 L 365.8 107.8 L 363.6 107.4 L 361.3 106.7 L 359.1 106 L 356.8 105.1 L 354.6 104 L 352.4 102.9 L 350.1 101.5 L 347.9 100.1 L 345.7 98.5 L 343.4 96.8" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="343.4" y1="96.8" x2="338.9" y2="92.9" strokeWidth="1.4" markerEnd="url(#f417c-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="372.5" y="126.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1</text>
            <ellipse cx="40" cy="80" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="40" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <ellipse cx="135" cy="80" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="135" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="230" cy="80" rx="18" ry="18" strokeWidth="1.5" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="230" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="325" cy="80" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="325" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <ellipse cx="420" cy="80" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="420" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="230" y="150" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">左の箱の玉の個数</text>
        </svg>
    );
}

export function Fig4174() {
    return (
        <svg viewBox="0 0 440 250" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="整数上の経路と状態2への最初の到達時刻">
            <defs>
                <marker id="f417d-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="40" y1="166" x2="430" y2="166" strokeWidth="1.3" markerEnd="url(#f417d-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="226" x2="40" y2="12" strokeWidth="1.3" markerEnd="url(#f417d-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="96.3" y1="163" x2="96.3" y2="169" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="96.3" y="182" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="152.6" y1="163" x2="152.6" y2="169" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="152.6" y="182" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="208.9" y1="163" x2="208.9" y2="169" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="208.9" y="182" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="265.2" y1="163" x2="265.2" y2="169" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="265.2" y="182" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="321.5" y1="163" x2="321.5" y2="169" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="321.5" y="182" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <line x1="377.8" y1="163" x2="377.8" y2="169" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="377.8" y="182" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">12</text>
            <line x1="37" y1="196" x2="43" y2="196" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="200" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-1</text>
            <line x1="37" y1="106" x2="43" y2="106" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="110" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="37" y1="46" x2="43" y2="46" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="50" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="40" y1="106" x2="420" y2="106" strokeWidth="1.1" strokeDasharray="4 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="208.9" y1="226" x2="208.9" y2="16" strokeWidth="1.4" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 40 166 L 68.1 196 L 96.3 166 L 124.4 136 L 152.6 166 L 180.7 136 L 208.9 106" strokeWidth="2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 208.9 106 L 237 136 L 265.2 106 L 293.3 76 L 321.5 106 L 349.6 76 L 377.8 46 L 405.9 76" strokeWidth="2" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <circle cx="40" cy="166" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="68.1" cy="196" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="96.3" cy="166" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="124.4" cy="136" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="152.6" cy="166" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="180.7" cy="136" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="208.9" cy="106" r="3" className="fill-green-600 dark:fill-green-400" />
            <circle cx="237" cy="136" r="3" className="fill-green-600 dark:fill-green-400" />
            <circle cx="265.2" cy="106" r="3" className="fill-green-600 dark:fill-green-400" />
            <circle cx="293.3" cy="76" r="3" className="fill-green-600 dark:fill-green-400" />
            <circle cx="321.5" cy="106" r="3" className="fill-green-600 dark:fill-green-400" />
            <circle cx="349.6" cy="76" r="3" className="fill-green-600 dark:fill-green-400" />
            <circle cx="377.8" cy="46" r="3" className="fill-green-600 dark:fill-green-400" />
            <circle cx="405.9" cy="76" r="3" className="fill-green-600 dark:fill-green-400" />
            <circle cx="208.9" cy="106" r="5" className="fill-red-600 dark:fill-red-400" />
            <text x="216.9" y="28" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">T = 6</text>
            <text x="101.9" y="76" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">T まで</text>
            <text x="321.5" y="136" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">2から出発する連鎖</text>
            <text x="430" y="158" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">n</text>
        </svg>
    );
}

export function Fig4175() {
    return (
        <svg viewBox="0 0 420 280" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="5状態の連鎖と通信類">
            <defs>
                <marker id="f417e-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f417e-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <path d="M 28 28 L 204 28 L 204 94 L 28 94 Z" strokeWidth="1.4" fill="none" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 300 16 L 380 16 L 380 96 L 300 96 Z" strokeWidth="1.4" fill="none" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 80 176 L 296 176 L 296 244 L 80 244 Z" strokeWidth="1.4" fill="none" strokeDasharray="5 4" className="stroke-green-600 dark:stroke-green-400" />
            <path d="M 77.4 52.4 L 79.9 51.3 L 82.4 50.4 L 84.9 49.4 L 87.4 48.6 L 89.9 47.8 L 92.4 47.2 L 95 46.5 L 97.5 46 L 100 45.5 L 102.5 45.1 L 105 44.8 L 107.5 44.5 L 110 44.3 L 112.5 44.2 L 115 44.2 L 117.5 44.2 L 120 44.3 L 122.5 44.5 L 125 44.8 L 127.5 45.1 L 130 45.5 L 132.5 46 L 135 46.5 L 137.6 47.2 L 140.1 47.8 L 142.6 48.6 L 145.1 49.4 L 147.6 50.4" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="147.6" y1="50.4" x2="152.6" y2="52.4" strokeWidth="1.4" markerEnd="url(#f417e-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 152.6 67.6 L 150.1 68.7 L 147.6 69.6 L 145.1 70.6 L 142.6 71.4 L 140.1 72.2 L 137.6 72.8 L 135 73.5 L 132.5 74 L 130 74.5 L 127.5 74.9 L 125 75.2 L 122.5 75.5 L 120 75.7 L 117.5 75.8 L 115 75.8 L 112.5 75.8 L 110 75.7 L 107.5 75.5 L 105 75.2 L 102.5 74.9 L 100 74.5 L 97.5 74 L 95 73.5 L 92.4 72.8 L 89.9 72.2 L 87.4 71.4 L 84.9 70.6 L 82.4 69.6" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="82.4" y1="69.6" x2="77.4" y2="67.6" strokeWidth="1.4" markerEnd="url(#f417e-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 163.5 77.8 L 162.1 81.6 L 160.7 85.5 L 159.3 89.3 L 157.9 93.1 L 156.5 96.9 L 155.1 100.7 L 153.7 104.5 L 152.3 108.3 L 150.9 112.1 L 149.5 115.9 L 148.1 119.8 L 146.7 123.6 L 145.3 127.4 L 143.9 131.2 L 142.5 135 L 141.1 138.8 L 139.7 142.6 L 138.3 146.4 L 136.9 150.2 L 135.5 154.1 L 134.1 157.9 L 132.7 161.7 L 131.3 165.5 L 129.9 169.3 L 128.5 173.1 L 127.1 176.9 L 125.7 180.7 L 124.3 184.5" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="124.3" y1="184.5" x2="121.5" y2="192.2" strokeWidth="1.4" markerEnd="url(#f417e-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 133 204 L 136.7 202.9 L 140.3 201.8 L 143.9 200.8 L 147.6 199.9 L 151.2 199 L 154.8 198.3 L 158.5 197.6 L 162.1 197 L 165.7 196.5 L 169.3 196 L 173 195.7 L 176.6 195.4 L 180.2 195.2 L 183.9 195.1 L 187.5 195 L 191.1 195.1 L 194.8 195.2 L 198.4 195.4 L 202 195.7 L 205.7 196 L 209.3 196.5 L 212.9 197 L 216.5 197.6 L 220.2 198.3 L 223.8 199 L 227.4 199.9 L 231.1 200.8 L 234.7 201.8" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="234.7" y1="201.8" x2="242" y2="204" strokeWidth="1.4" markerEnd="url(#f417e-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 242 216 L 238.3 217.1 L 234.7 218.2 L 231.1 219.2 L 227.4 220.1 L 223.8 221 L 220.2 221.7 L 216.5 222.4 L 212.9 223 L 209.3 223.5 L 205.7 224 L 202 224.3 L 198.4 224.6 L 194.8 224.8 L 191.1 224.9 L 187.5 225 L 183.9 224.9 L 180.2 224.8 L 176.6 224.6 L 173 224.3 L 169.3 224 L 165.7 223.5 L 162.1 223 L 158.5 222.4 L 154.8 221.7 L 151.2 221 L 147.6 220.1 L 143.9 219.2 L 140.3 218.2" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="140.3" y1="218.2" x2="133" y2="216" strokeWidth="1.4" markerEnd="url(#f417e-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 331.1 76.8 L 329 80.6 L 326.9 84.5 L 324.8 88.4 L 322.8 92.3 L 320.7 96.2 L 318.6 100.1 L 316.6 103.9 L 314.5 107.8 L 312.4 111.7 L 310.4 115.6 L 308.3 119.5 L 306.2 123.4 L 304.1 127.2 L 302.1 131.1 L 300 135 L 297.9 138.9 L 295.9 142.8 L 293.8 146.6 L 291.7 150.5 L 289.6 154.4 L 287.6 158.3 L 285.5 162.2 L 283.4 166.1 L 281.4 169.9 L 279.3 173.8 L 277.2 177.7 L 275.2 181.6 L 273.1 185.5" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="273.1" y1="185.5" x2="268.9" y2="193.2" strokeWidth="1.4" markerEnd="url(#f417e-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 358.2 51.8 L 359.3 50.7 L 360.5 49.7 L 361.8 48.8 L 363.2 48.2 L 364.7 47.7 L 366.2 47.4 L 367.8 47.3 L 369.3 47.3 L 370.9 47.6 L 372.4 48 L 373.8 48.6 L 375.1 49.4 L 376.4 50.4 L 377.5 51.5 L 378.4 52.7 L 379.3 54 L 379.9 55.4 L 380.4 56.9 L 380.7 58.4 L 380.8 60 L 380.7 61.6 L 380.4 63.1 L 379.9 64.6 L 379.3 66 L 378.4 67.3 L 377.5 68.5 L 376.4 69.6 L 375.1 70.6 L 373.8 71.4 L 372.4 72 L 370.9 72.4 L 369.3 72.7 L 367.8 72.7 L 366.2 72.6 L 364.7 72.3 L 363.2 71.8 L 361.8 71.2 L 360.5 70.3" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="360.5" y1="70.3" x2="358.2" y2="68.2" strokeWidth="1.4" markerEnd="url(#f417e-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="60" cy="60" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="170" cy="60" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="170" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="115" cy="210" rx="18" ry="18" strokeWidth="1.5" className="fill-green-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="115" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <ellipse cx="260" cy="210" rx="18" ry="18" strokeWidth="1.5" className="fill-green-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="260" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <ellipse cx="340" cy="60" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="340" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="188" y="268" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">閉じた類</text>
        </svg>
    );
}

export function Fig4176() {
    return (
        <svg viewBox="0 0 440 270" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="次元ごとの戻る確率の部分和">
            <defs>
                <marker id="f417f-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="46" y1="236" x2="400" y2="236" strokeWidth="1.3" markerEnd="url(#f417f-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="46" y1="236" x2="46" y2="12" strokeWidth="1.3" markerEnd="url(#f417f-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="132" y1="233" x2="132" y2="239" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="132" y="252" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">25</text>
            <line x1="218" y1="233" x2="218" y2="239" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="218" y="252" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">50</text>
            <line x1="304" y1="233" x2="304" y2="239" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="304" y="252" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">75</text>
            <line x1="390" y1="233" x2="390" y2="239" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="390" y="252" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">100</text>
            <line x1="43" y1="196" x2="49" y2="196" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="200" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="43" y1="156" x2="49" y2="156" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="160" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="43" y1="116" x2="49" y2="116" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="120" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="43" y1="76" x2="49" y2="76" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="80" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="43" y1="36" x2="49" y2="36" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="40" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <path d="M 46 236 L 49.4 226 L 52.9 218.5 L 56.3 212.2 L 59.8 206.8 L 63.2 201.9 L 66.6 197.3 L 70.1 193.2 L 73.5 189.2 L 77 185.5 L 80.4 182 L 83.8 178.6 L 87.3 175.4 L 90.7 172.3 L 94.2 169.3 L 97.6 166.4 L 101 163.6 L 104.5 160.9 L 107.9 158.3 L 111.4 155.7 L 114.8 153.2 L 118.2 150.7 L 121.7 148.4 L 125.1 146 L 128.6 143.7 L 132 141.5 L 135.4 139.3 L 138.9 137.1 L 142.3 135 L 145.8 132.9 L 149.2 130.9 L 152.6 128.8 L 156.1 126.8 L 159.5 124.9 L 163 123 L 166.4 121.1 L 169.8 119.2 L 173.3 117.3 L 176.7 115.5 L 180.2 113.7 L 183.6 111.9 L 187 110.2 L 190.5 108.4 L 193.9 106.7 L 197.4 105 L 200.8 103.4 L 204.2 101.7 L 207.7 100.1 L 211.1 98.4 L 214.6 96.8 L 218 95.2 L 221.4 93.7 L 224.9 92.1 L 228.3 90.5 L 231.8 89 L 235.2 87.5 L 238.6 86 L 242.1 84.5 L 245.5 83 L 249 81.6 L 252.4 80.1 L 255.8 78.7 L 259.3 77.2 L 262.7 75.8 L 266.2 74.4 L 269.6 73 L 273 71.6 L 276.5 70.2 L 279.9 68.9 L 283.4 67.5 L 286.8 66.2 L 290.2 64.8 L 293.7 63.5 L 297.1 62.2 L 300.6 60.9 L 304 59.6 L 307.4 58.3 L 310.9 57 L 314.3 55.7 L 317.8 54.5 L 321.2 53.2 L 324.6 52 L 328.1 50.7 L 331.5 49.5 L 335 48.2 L 338.4 47 L 341.8 45.8 L 345.3 44.6 L 348.7 43.4 L 352.2 42.2 L 355.6 41 L 359 39.8 L 362.5 38.7 L 365.9 37.5 L 369.4 36.3 L 372.8 35.2 L 376.2 34 L 379.7 32.9 L 383.1 31.7 L 386.6 30.6 L 390 29.5" strokeWidth="2.2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="396" y="33.5" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">d=1</text>
            <path d="M 46 236 L 49.4 231 L 52.9 228.2 L 56.3 226.2 L 59.8 224.7 L 63.2 223.5 L 66.6 222.5 L 70.1 221.6 L 73.5 220.9 L 77 220.2 L 80.4 219.6 L 83.8 219 L 87.3 218.5 L 90.7 218 L 94.2 217.5 L 97.6 217.1 L 101 216.7 L 104.5 216.4 L 107.9 216 L 111.4 215.7 L 114.8 215.4 L 118.2 215.1 L 121.7 214.8 L 125.1 214.5 L 128.6 214.2 L 132 214 L 135.4 213.8 L 138.9 213.5 L 142.3 213.3 L 145.8 213.1 L 149.2 212.9 L 152.6 212.7 L 156.1 212.5 L 159.5 212.3 L 163 212.1 L 166.4 211.9 L 169.8 211.7 L 173.3 211.6 L 176.7 211.4 L 180.2 211.2 L 183.6 211.1 L 187 210.9 L 190.5 210.8 L 193.9 210.6 L 197.4 210.5 L 200.8 210.3 L 204.2 210.2 L 207.7 210.1 L 211.1 209.9 L 214.6 209.8 L 218 209.7 L 221.4 209.6 L 224.9 209.4 L 228.3 209.3 L 231.8 209.2 L 235.2 209.1 L 238.6 209 L 242.1 208.9 L 245.5 208.7 L 249 208.6 L 252.4 208.5 L 255.8 208.4 L 259.3 208.3 L 262.7 208.2 L 266.2 208.1 L 269.6 208 L 273 207.9 L 276.5 207.8 L 279.9 207.7 L 283.4 207.7 L 286.8 207.6 L 290.2 207.5 L 293.7 207.4 L 297.1 207.3 L 300.6 207.2 L 304 207.1 L 307.4 207 L 310.9 207 L 314.3 206.9 L 317.8 206.8 L 321.2 206.7 L 324.6 206.6 L 328.1 206.6 L 331.5 206.5 L 335 206.4 L 338.4 206.3 L 341.8 206.3 L 345.3 206.2 L 348.7 206.1 L 352.2 206 L 355.6 206 L 359 205.9 L 362.5 205.8 L 365.9 205.8 L 369.4 205.7 L 372.8 205.6 L 376.2 205.6 L 379.7 205.5 L 383.1 205.4 L 386.6 205.4 L 390 205.3" strokeWidth="2.2" fill="none" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="396" y="209.3" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">d=2</text>
            <path d="M 46 236 L 49.4 232.7 L 52.9 231.3 L 56.3 230.5 L 59.8 229.9 L 63.2 229.6 L 66.6 229.3 L 70.1 229 L 73.5 228.8 L 77 228.7 L 80.4 228.5 L 83.8 228.4 L 87.3 228.3 L 90.7 228.2 L 94.2 228.1 L 97.6 228 L 101 228 L 104.5 227.9 L 107.9 227.8 L 111.4 227.8 L 114.8 227.7 L 118.2 227.7 L 121.7 227.6 L 125.1 227.6 L 128.6 227.5 L 132 227.5 L 135.4 227.5 L 138.9 227.4 L 142.3 227.4 L 145.8 227.4 L 149.2 227.4 L 152.6 227.3 L 156.1 227.3 L 159.5 227.3 L 163 227.3 L 166.4 227.2 L 169.8 227.2 L 173.3 227.2 L 176.7 227.2 L 180.2 227.2 L 183.6 227.1 L 187 227.1 L 190.5 227.1 L 193.9 227.1 L 197.4 227.1 L 200.8 227.1 L 204.2 227 L 207.7 227 L 211.1 227 L 214.6 227 L 218 227 L 221.4 227 L 224.9 227 L 228.3 226.9 L 231.8 226.9 L 235.2 226.9 L 238.6 226.9 L 242.1 226.9 L 245.5 226.9 L 249 226.9 L 252.4 226.9 L 255.8 226.9 L 259.3 226.9 L 262.7 226.8 L 266.2 226.8 L 269.6 226.8 L 273 226.8 L 276.5 226.8 L 279.9 226.8 L 283.4 226.8 L 286.8 226.8 L 290.2 226.8 L 293.7 226.8 L 297.1 226.8 L 300.6 226.8 L 304 226.7 L 307.4 226.7 L 310.9 226.7 L 314.3 226.7 L 317.8 226.7 L 321.2 226.7 L 324.6 226.7 L 328.1 226.7 L 331.5 226.7 L 335 226.7 L 338.4 226.7 L 341.8 226.7 L 345.3 226.7 L 348.7 226.7 L 352.2 226.7 L 355.6 226.7 L 359 226.6 L 362.5 226.6 L 365.9 226.6 L 369.4 226.6 L 372.8 226.6 L 376.2 226.6 L 379.7 226.6 L 383.1 226.6 L 386.6 226.6 L 390 226.6" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="396" y="230.6" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">d=3</text>
            <text x="218" y="264" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">回数の半分 n</text>
        </svg>
    );
}

export function Fig4177() {
    return (
        <svg viewBox="0 0 440 190" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="周期2の連鎖と非周期的な連鎖">
            <defs>
                <marker id="f417g-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="f417g-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 78.1 44.2 L 80.2 43.6 L 82.3 42.9 L 84.5 42.4 L 86.6 41.8 L 88.7 41.4 L 90.9 40.9 L 93 40.6 L 95.1 40.2 L 97.2 39.9 L 99.4 39.7 L 101.5 39.5 L 103.6 39.3 L 105.7 39.2 L 107.9 39.1 L 110 39.1 L 112.1 39.1 L 114.3 39.2 L 116.4 39.3 L 118.5 39.5 L 120.6 39.7 L 122.8 39.9 L 124.9 40.2 L 127 40.6 L 129.1 40.9 L 131.3 41.4 L 133.4 41.8 L 135.5 42.4 L 137.7 42.9" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="137.7" y1="42.9" x2="141.9" y2="44.2" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 141.9 55.8 L 139.8 56.4 L 137.7 57.1 L 135.5 57.6 L 133.4 58.2 L 131.3 58.6 L 129.1 59.1 L 127 59.4 L 124.9 59.8 L 122.8 60.1 L 120.6 60.3 L 118.5 60.5 L 116.4 60.7 L 114.3 60.8 L 112.1 60.9 L 110 60.9 L 107.9 60.9 L 105.7 60.8 L 103.6 60.7 L 101.5 60.5 L 99.4 60.3 L 97.2 60.1 L 95.1 59.8 L 93 59.4 L 90.9 59.1 L 88.7 58.6 L 86.6 58.2 L 84.5 57.6 L 82.3 57.1" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="82.3" y1="57.1" x2="78.1" y2="55.8" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 167.1 67.6 L 167.6 69.1 L 168.2 70.6 L 168.7 72.1 L 169.1 73.6 L 169.5 75.1 L 169.9 76.6 L 170.3 78.1 L 170.6 79.6 L 170.8 81.1 L 171 82.5 L 171.2 84 L 171.3 85.5 L 171.4 87 L 171.5 88.5 L 171.5 90 L 171.5 91.5 L 171.4 93 L 171.3 94.5 L 171.2 96 L 171 97.5 L 170.8 98.9 L 170.6 100.4 L 170.3 101.9 L 169.9 103.4 L 169.5 104.9 L 169.1 106.4 L 168.7 107.9 L 168.2 109.4" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="168.2" y1="109.4" x2="167.1" y2="112.4" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 152.9 112.4 L 152.4 110.9 L 151.8 109.4 L 151.3 107.9 L 150.9 106.4 L 150.5 104.9 L 150.1 103.4 L 149.7 101.9 L 149.4 100.4 L 149.2 98.9 L 149 97.5 L 148.8 96 L 148.7 94.5 L 148.6 93 L 148.5 91.5 L 148.5 90 L 148.5 88.5 L 148.6 87 L 148.7 85.5 L 148.8 84 L 149 82.5 L 149.2 81.1 L 149.4 79.6 L 149.7 78.1 L 150.1 76.6 L 150.5 75.1 L 150.9 73.6 L 151.3 72.1 L 151.8 70.6" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="151.8" y1="70.6" x2="152.9" y2="67.6" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 141.9 135.8 L 139.8 136.4 L 137.7 137.1 L 135.5 137.6 L 133.4 138.2 L 131.3 138.6 L 129.1 139.1 L 127 139.4 L 124.9 139.8 L 122.8 140.1 L 120.6 140.3 L 118.5 140.5 L 116.4 140.7 L 114.3 140.8 L 112.1 140.9 L 110 140.9 L 107.9 140.9 L 105.7 140.8 L 103.6 140.7 L 101.5 140.5 L 99.4 140.3 L 97.2 140.1 L 95.1 139.8 L 93 139.4 L 90.9 139.1 L 88.7 138.6 L 86.6 138.2 L 84.5 137.6 L 82.3 137.1" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="82.3" y1="137.1" x2="78.1" y2="135.8" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 78.1 124.2 L 80.2 123.6 L 82.3 122.9 L 84.5 122.4 L 86.6 121.8 L 88.7 121.4 L 90.9 120.9 L 93 120.6 L 95.1 120.2 L 97.2 119.9 L 99.4 119.7 L 101.5 119.5 L 103.6 119.3 L 105.7 119.2 L 107.9 119.1 L 110 119.1 L 112.1 119.1 L 114.3 119.2 L 116.4 119.3 L 118.5 119.5 L 120.6 119.7 L 122.8 119.9 L 124.9 120.2 L 127 120.6 L 129.1 120.9 L 131.3 121.4 L 133.4 121.8 L 135.5 122.4 L 137.7 122.9" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="137.7" y1="122.9" x2="141.9" y2="124.2" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 52.9 112.4 L 52.4 110.9 L 51.8 109.4 L 51.3 107.9 L 50.9 106.4 L 50.5 104.9 L 50.1 103.4 L 49.7 101.9 L 49.4 100.4 L 49.2 98.9 L 49 97.5 L 48.8 96 L 48.7 94.5 L 48.6 93 L 48.5 91.5 L 48.5 90 L 48.5 88.5 L 48.6 87 L 48.7 85.5 L 48.8 84 L 49 82.5 L 49.2 81.1 L 49.4 79.6 L 49.7 78.1 L 50.1 76.6 L 50.5 75.1 L 50.9 73.6 L 51.3 72.1 L 51.8 70.6" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="51.8" y1="70.6" x2="52.9" y2="67.6" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 67.1 67.6 L 67.6 69.1 L 68.2 70.6 L 68.7 72.1 L 69.1 73.6 L 69.5 75.1 L 69.9 76.6 L 70.3 78.1 L 70.6 79.6 L 70.8 81.1 L 71 82.5 L 71.2 84 L 71.3 85.5 L 71.4 87 L 71.5 88.5 L 71.5 90 L 71.5 91.5 L 71.4 93 L 71.3 94.5 L 71.2 96 L 71 97.5 L 70.8 98.9 L 70.6 100.4 L 70.3 101.9 L 69.9 103.4 L 69.5 104.9 L 69.1 106.4 L 68.7 107.9 L 68.2 109.4" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="68.2" y1="109.4" x2="67.1" y2="112.4" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="60" cy="50" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <ellipse cx="160" cy="50" rx="18" ry="18" strokeWidth="1.5" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="160" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="160" cy="130" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="160" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="60" cy="130" rx="18" ry="18" strokeWidth="1.5" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="110" y="178" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">周期2</text>
            <path d="M 308.1 44.2 L 310.2 43.6 L 312.3 42.9 L 314.5 42.4 L 316.6 41.8 L 318.7 41.4 L 320.9 40.9 L 323 40.6 L 325.1 40.2 L 327.2 39.9 L 329.4 39.7 L 331.5 39.5 L 333.6 39.3 L 335.7 39.2 L 337.9 39.1 L 340 39.1 L 342.1 39.1 L 344.3 39.2 L 346.4 39.3 L 348.5 39.5 L 350.6 39.7 L 352.8 39.9 L 354.9 40.2 L 357 40.6 L 359.1 40.9 L 361.3 41.4 L 363.4 41.8 L 365.5 42.4 L 367.7 42.9" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="367.7" y1="42.9" x2="371.9" y2="44.2" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 371.9 55.8 L 369.8 56.4 L 367.7 57.1 L 365.5 57.6 L 363.4 58.2 L 361.3 58.6 L 359.1 59.1 L 357 59.4 L 354.9 59.8 L 352.8 60.1 L 350.6 60.3 L 348.5 60.5 L 346.4 60.7 L 344.3 60.8 L 342.1 60.9 L 340 60.9 L 337.9 60.9 L 335.7 60.8 L 333.6 60.7 L 331.5 60.5 L 329.4 60.3 L 327.2 60.1 L 325.1 59.8 L 323 59.4 L 320.9 59.1 L 318.7 58.6 L 316.6 58.2 L 314.5 57.6 L 312.3 57.1" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="312.3" y1="57.1" x2="308.1" y2="55.8" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 397.1 67.6 L 397.6 69.1 L 398.2 70.6 L 398.7 72.1 L 399.1 73.6 L 399.5 75.1 L 399.9 76.6 L 400.3 78.1 L 400.6 79.6 L 400.8 81.1 L 401 82.5 L 401.2 84 L 401.3 85.5 L 401.4 87 L 401.5 88.5 L 401.5 90 L 401.5 91.5 L 401.4 93 L 401.3 94.5 L 401.2 96 L 401 97.5 L 400.8 98.9 L 400.6 100.4 L 400.3 101.9 L 399.9 103.4 L 399.5 104.9 L 399.1 106.4 L 398.7 107.9 L 398.2 109.4" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="398.2" y1="109.4" x2="397.1" y2="112.4" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 382.9 112.4 L 382.4 110.9 L 381.8 109.4 L 381.3 107.9 L 380.9 106.4 L 380.5 104.9 L 380.1 103.4 L 379.7 101.9 L 379.4 100.4 L 379.2 98.9 L 379 97.5 L 378.8 96 L 378.7 94.5 L 378.6 93 L 378.5 91.5 L 378.5 90 L 378.5 88.5 L 378.6 87 L 378.7 85.5 L 378.8 84 L 379 82.5 L 379.2 81.1 L 379.4 79.6 L 379.7 78.1 L 380.1 76.6 L 380.5 75.1 L 380.9 73.6 L 381.3 72.1 L 381.8 70.6" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="381.8" y1="70.6" x2="382.9" y2="67.6" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 371.9 135.8 L 369.8 136.4 L 367.7 137.1 L 365.5 137.6 L 363.4 138.2 L 361.3 138.6 L 359.1 139.1 L 357 139.4 L 354.9 139.8 L 352.8 140.1 L 350.6 140.3 L 348.5 140.5 L 346.4 140.7 L 344.3 140.8 L 342.1 140.9 L 340 140.9 L 337.9 140.9 L 335.7 140.8 L 333.6 140.7 L 331.5 140.5 L 329.4 140.3 L 327.2 140.1 L 325.1 139.8 L 323 139.4 L 320.9 139.1 L 318.7 138.6 L 316.6 138.2 L 314.5 137.6 L 312.3 137.1" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="312.3" y1="137.1" x2="308.1" y2="135.8" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 308.1 124.2 L 310.2 123.6 L 312.3 122.9 L 314.5 122.4 L 316.6 121.8 L 318.7 121.4 L 320.9 120.9 L 323 120.6 L 325.1 120.2 L 327.2 119.9 L 329.4 119.7 L 331.5 119.5 L 333.6 119.3 L 335.7 119.2 L 337.9 119.1 L 340 119.1 L 342.1 119.1 L 344.3 119.2 L 346.4 119.3 L 348.5 119.5 L 350.6 119.7 L 352.8 119.9 L 354.9 120.2 L 357 120.6 L 359.1 120.9 L 361.3 121.4 L 363.4 121.8 L 365.5 122.4 L 367.7 122.9" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="367.7" y1="122.9" x2="371.9" y2="124.2" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 282.9 112.4 L 282.4 110.9 L 281.8 109.4 L 281.3 107.9 L 280.9 106.4 L 280.5 104.9 L 280.1 103.4 L 279.7 101.9 L 279.4 100.4 L 279.2 98.9 L 279 97.5 L 278.8 96 L 278.7 94.5 L 278.6 93 L 278.5 91.5 L 278.5 90 L 278.5 88.5 L 278.6 87 L 278.7 85.5 L 278.8 84 L 279 82.5 L 279.2 81.1 L 279.4 79.6 L 279.7 78.1 L 280.1 76.6 L 280.5 75.1 L 280.9 73.6 L 281.3 72.1 L 281.8 70.6" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="281.8" y1="70.6" x2="282.9" y2="67.6" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 297.1 67.6 L 297.6 69.1 L 298.2 70.6 L 298.7 72.1 L 299.1 73.6 L 299.5 75.1 L 299.9 76.6 L 300.3 78.1 L 300.6 79.6 L 300.8 81.1 L 301 82.5 L 301.2 84 L 301.3 85.5 L 301.4 87 L 301.5 88.5 L 301.5 90 L 301.5 91.5 L 301.4 93 L 301.3 94.5 L 301.2 96 L 301 97.5 L 300.8 98.9 L 300.6 100.4 L 300.3 101.9 L 299.9 103.4 L 299.5 104.9 L 299.1 106.4 L 298.7 107.9 L 298.2 109.4" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="298.2" y1="109.4" x2="297.1" y2="112.4" strokeWidth="1.4" markerEnd="url(#f417g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 270.1 48 L 268.6 48.4 L 267.1 48.7 L 265.5 48.7 L 264 48.6 L 262.5 48.3 L 261 47.8 L 259.6 47.2 L 258.3 46.3 L 257.1 45.3 L 256 44.2 L 255.1 42.9 L 254.3 41.6 L 253.7 40.2 L 253.3 38.7 L 253 37.1 L 253 35.6 L 253.2 34 L 253.5 32.5 L 254 31 L 254.7 29.6 L 255.6 28.3 L 256.6 27.1 L 257.7 26.1 L 259 25.2 L 260.4 24.4 L 261.8 23.9 L 263.3 23.5 L 264.9 23.3 L 266.4 23.3 L 268 23.4 L 269.5 23.8 L 270.9 24.4 L 272.3 25.1 L 273.6 26 L 274.8 27 L 275.8 28.2 L 276.7 29.4 L 277.4 30.8" strokeWidth="1.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="277.4" y1="30.8" x2="278.3" y2="33.8" strokeWidth="1.4" markerEnd="url(#f417g-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <ellipse cx="290" cy="50" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="290" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <ellipse cx="390" cy="50" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="390" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="390" cy="130" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="390" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="290" cy="130" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="290" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="340" y="178" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">周期1</text>
        </svg>
    );
}

export function Fig4179() {
    return (
        <svg viewBox="0 0 460 230" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="確率行列の固有値の配置">
            <line x1="17" y1="108" x2="213" y2="108" strokeWidth="1.1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="115" y1="14" x2="115" y2="202" strokeWidth="1.1" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="115" cy="108" rx="80" ry="80" strokeWidth="1.2" fill="none" strokeDasharray="4 4" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="195" cy="108" r="5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="75" cy="38.7" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="75" cy="177.3" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="203" y="126" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <text x="115" y="222" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">巡回のみ</text>
            <line x1="247" y1="108" x2="443" y2="108" strokeWidth="1.1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="345" y1="14" x2="345" y2="202" strokeWidth="1.1" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="345" cy="108" rx="80" ry="80" strokeWidth="1.2" fill="none" strokeDasharray="4 4" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="425" cy="108" r="5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="325" cy="55.1" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="325" cy="160.9" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="433" y="126" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <text x="345" y="222" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1にループを追加</text>
        </svg>
    );
}

export function Fig4178() {
    return (
        <svg viewBox="0 0 460 200" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="経路を状態0への帰還で区切った図">
            <defs>
                <marker id="f417i-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="40" y1="141.3" x2="450" y2="141.3" strokeWidth="1.3" markerEnd="url(#f417i-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="166" x2="40" y2="16" strokeWidth="1.3" markerEnd="url(#f417i-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="37" y1="141.3" x2="43" y2="141.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="145.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="37" y1="94.7" x2="43" y2="94.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="98.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="37" y1="48" x2="43" y2="48" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="52" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <path d="M 40 141.3 L 67.8 94.7 L 95.6 48 L 123.3 94.7 L 151.1 141.3" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="95.6" y="184" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">周回1</text>
            <path d="M 151.1 141.3 L 178.9 141.3" strokeWidth="2.2" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <text x="165" y="184" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">周回2</text>
            <path d="M 178.9 141.3 L 206.7 94.7 L 234.4 141.3" strokeWidth="2.2" fill="none" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="206.7" y="184" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">周回3</text>
            <path d="M 234.4 141.3 L 262.2 48 L 290 48 L 317.8 94.7 L 345.6 48 L 373.3 141.3" strokeWidth="2.2" fill="none" className="stroke-violet-600 dark:stroke-violet-400" />
            <text x="303.9" y="184" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-violet-600 dark:fill-violet-400">周回4</text>
            <path d="M 373.3 141.3 L 401.1 94.7 L 428.9 141.3" strokeWidth="2.2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="401.1" y="184" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">周回5</text>
            <line x1="40" y1="160" x2="40" y2="24.7" strokeWidth="1" strokeDasharray="3 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="151.1" y1="160" x2="151.1" y2="24.7" strokeWidth="1" strokeDasharray="3 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="178.9" y1="160" x2="178.9" y2="24.7" strokeWidth="1" strokeDasharray="3 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="234.4" y1="160" x2="234.4" y2="24.7" strokeWidth="1" strokeDasharray="3 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="373.3" y1="160" x2="373.3" y2="24.7" strokeWidth="1" strokeDasharray="3 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="428.9" y1="160" x2="428.9" y2="24.7" strokeWidth="1" strokeDasharray="3 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="40" cy="141.3" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="67.8" cy="94.7" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="95.6" cy="48" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="123.3" cy="94.7" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="151.1" cy="141.3" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="178.9" cy="141.3" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="206.7" cy="94.7" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="234.4" cy="141.3" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="262.2" cy="48" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="290" cy="48" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="317.8" cy="94.7" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="345.6" cy="48" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="373.3" cy="141.3" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="401.1" cy="94.7" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="428.9" cy="141.3" r="3" className="fill-slate-700 dark:fill-slate-200" />
        </svg>
    );
}

export function Fig41710() {
    return (
        <svg viewBox="0 0 440 230" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="2つの分布の棒の重ならない部分">
            <rect x="50" y="161.2" width="40" height="28.8" strokeWidth="1" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="50" y="46" width="40" height="115.2" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="70" y="208" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <rect x="112" y="132.4" width="40" height="57.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="112" y="55.6" width="40" height="76.8" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="132" y="208" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <rect x="174" y="103.6" width="40" height="86.4" strokeWidth="1" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="174" y="94" width="40" height="9.6" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="194" y="208" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <rect x="236" y="132.4" width="40" height="57.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="236" y="74.8" width="40" height="57.6" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="256" y="208" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <rect x="298" y="156.4" width="40" height="33.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="298" y="70" width="40" height="86.4" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="318" y="208" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <rect x="360" y="175.6" width="40" height="14.4" strokeWidth="1" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="360" y="118" width="40" height="57.6" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="380" y="208" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="40" y1="190" x2="424" y2="190" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="190" y="34" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ が大きい部分</text>
            <text x="352" y="34" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ν が大きい部分</text>
            <text x="220" y="224" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">赤の面積の和と青の面積の和は等しい</text>
        </svg>
    );
}

export function Fig41711() {
    return (
        <svg viewBox="0 0 360 240" className="w-full max-w-[360px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="重みつきの三角形の回路と電位">
            <line x1="72.2" y1="166.8" x2="167.8" y2="63.2" strokeWidth="4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="192.2" y1="63.2" x2="287.8" y2="166.8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="78" y1="180" x2="282" y2="180" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="104" y="110" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">重み3</text>
            <text x="260" y="110" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">重み1</text>
            <text x="180" y="198" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">重み1</text>
            <ellipse cx="60" cy="180" rx="17" ry="17" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="185" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a</text>
            <ellipse cx="300" cy="180" rx="17" ry="17" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="300" y="185" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b</text>
            <ellipse cx="180" cy="50" rx="17" ry="17" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="180" y="55" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x</text>
            <text x="60" y="222" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">h=1</text>
            <text x="300" y="222" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">h=0</text>
            <text x="228" y="42" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">h=3/4</text>
        </svg>
    );
}

export function Fig41712() {
    return (
        <svg viewBox="0 0 420 160" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="両端が吸収状態の4状態の連鎖">
            <defs>
                <marker id="f417l-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f417l-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="f417l-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
            </defs>
            <path d="M 138.8 84.9 L 136.4 86.3 L 133.9 87.6 L 131.5 88.9 L 129.1 90 L 126.7 91 L 124.3 92 L 121.8 92.8 L 119.4 93.5 L 117 94.2 L 114.6 94.7 L 112.2 95.2 L 109.8 95.5 L 107.3 95.7 L 104.9 95.9 L 102.5 95.9 L 100.1 95.9 L 97.7 95.7 L 95.2 95.5 L 92.8 95.2 L 90.4 94.7 L 88 94.2 L 85.6 93.5 L 83.2 92.8 L 80.7 92 L 78.3 91 L 75.9 90 L 73.5 88.9 L 71.1 87.6" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="71.1" y1="87.6" x2="66.2" y2="84.9" strokeWidth="1.4" markerEnd="url(#f417l-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="102.5" y="111.9" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <path d="M 171.2 65.1 L 173.6 63.7 L 176.1 62.4 L 178.5 61.1 L 180.9 60 L 183.3 59 L 185.7 58 L 188.2 57.2 L 190.6 56.5 L 193 55.8 L 195.4 55.3 L 197.8 54.8 L 200.2 54.5 L 202.7 54.3 L 205.1 54.1 L 207.5 54.1 L 209.9 54.1 L 212.3 54.3 L 214.8 54.5 L 217.2 54.8 L 219.6 55.3 L 222 55.8 L 224.4 56.5 L 226.8 57.2 L 229.3 58 L 231.7 59 L 234.1 60 L 236.5 61.1 L 238.9 62.4" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="238.9" y1="62.4" x2="243.8" y2="65.1" strokeWidth="1.4" markerEnd="url(#f417l-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="207.5" y="49.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <path d="M 243.8 84.9 L 241.4 86.3 L 238.9 87.6 L 236.5 88.9 L 234.1 90 L 231.7 91 L 229.3 92 L 226.8 92.8 L 224.4 93.5 L 222 94.2 L 219.6 94.7 L 217.2 95.2 L 214.8 95.5 L 212.3 95.7 L 209.9 95.9 L 207.5 95.9 L 205.1 95.9 L 202.7 95.7 L 200.2 95.5 L 197.8 95.2 L 195.4 94.7 L 193 94.2 L 190.6 93.5 L 188.2 92.8 L 185.7 92 L 183.3 91 L 180.9 90 L 178.5 88.9 L 176.1 87.6" strokeWidth="1.4" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="176.1" y1="87.6" x2="171.2" y2="84.9" strokeWidth="1.4" markerEnd="url(#f417l-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="207.5" y="111.9" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <path d="M 276.2 65.1 L 278.6 63.7 L 281.1 62.4 L 283.5 61.1 L 285.9 60 L 288.3 59 L 290.7 58 L 293.2 57.2 L 295.6 56.5 L 298 55.8 L 300.4 55.3 L 302.8 54.8 L 305.2 54.5 L 307.7 54.3 L 310.1 54.1 L 312.5 54.1 L 314.9 54.1 L 317.3 54.3 L 319.8 54.5 L 322.2 54.8 L 324.6 55.3 L 327 55.8 L 329.4 56.5 L 331.8 57.2 L 334.3 58 L 336.7 59 L 339.1 60 L 341.5 61.1 L 343.9 62.4" strokeWidth="1.4" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="343.9" y1="62.4" x2="348.8" y2="65.1" strokeWidth="1.4" markerEnd="url(#f417l-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="312.5" y="49.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <path d="M 31.8 83.2 L 30.7 84.3 L 29.5 85.3 L 28.2 86.2 L 26.8 86.8 L 25.3 87.3 L 23.8 87.6 L 22.2 87.7 L 20.7 87.7 L 19.1 87.4 L 17.6 87 L 16.2 86.4 L 14.9 85.6 L 13.6 84.6 L 12.5 83.5 L 11.6 82.3 L 10.7 81 L 10.1 79.6 L 9.6 78.1 L 9.3 76.6 L 9.2 75 L 9.3 73.4 L 9.6 71.9 L 10.1 70.4 L 10.7 69 L 11.6 67.7 L 12.5 66.5 L 13.6 65.4 L 14.9 64.4 L 16.2 63.6 L 17.6 63 L 19.1 62.6 L 20.7 62.3 L 22.2 62.3 L 23.8 62.4 L 25.3 62.7 L 26.8 63.2 L 28.2 63.8 L 29.5 64.7" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="29.5" y1="64.7" x2="31.8" y2="66.8" strokeWidth="1.4" markerEnd="url(#f417l-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 383.2 66.8 L 384.3 65.7 L 385.5 64.7 L 386.8 63.8 L 388.2 63.2 L 389.7 62.7 L 391.2 62.4 L 392.8 62.3 L 394.3 62.3 L 395.9 62.6 L 397.4 63 L 398.8 63.6 L 400.1 64.4 L 401.4 65.4 L 402.5 66.5 L 403.4 67.7 L 404.3 69 L 404.9 70.4 L 405.4 71.9 L 405.7 73.4 L 405.8 75 L 405.7 76.6 L 405.4 78.1 L 404.9 79.6 L 404.3 81 L 403.4 82.3 L 402.5 83.5 L 401.4 84.6 L 400.1 85.6 L 398.8 86.4 L 397.4 87 L 395.9 87.4 L 394.3 87.7 L 392.8 87.7 L 391.2 87.6 L 389.7 87.3 L 388.2 86.8 L 386.8 86.2 L 385.5 85.3" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="385.5" y1="85.3" x2="383.2" y2="83.2" strokeWidth="1.4" markerEnd="url(#f417l-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="50" cy="75" rx="18" ry="18" strokeWidth="1.5" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="50" y="80" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <ellipse cx="155" cy="75" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="155" y="80" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="260" cy="75" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="260" y="80" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="365" cy="75" rx="18" ry="18" strokeWidth="1.5" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="365" y="80" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="50" y="140" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <text x="155" y="140" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1/3</text>
            <text x="260" y="140" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2/3</text>
            <text x="365" y="140" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
        </svg>
    );
}

export function Fig41713() {
    return (
        <svg viewBox="0 0 440 270" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="所持金ごとの勝つ確率">
            <defs>
                <marker id="f417m-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="232" x2="422" y2="232" strokeWidth="1.3" markerEnd="url(#f417m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="232" x2="50" y2="12" strokeWidth="1.3" markerEnd="url(#f417m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="140" y1="229" x2="140" y2="235" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="140" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="230" y1="229" x2="230" y2="235" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="230" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <line x1="320" y1="229" x2="320" y2="235" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="320" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">15</text>
            <line x1="410" y1="229" x2="410" y2="235" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="410" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">20</text>
            <line x1="47" y1="129.1" x2="53" y2="129.1" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="133.1" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="47" y1="26.3" x2="53" y2="26.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="30.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <path d="M 50 232 L 68 221.7 L 86 211.4 L 104 201.1 L 122 190.9 L 140 180.6 L 158 170.3 L 176 160 L 194 149.7 L 212 139.4 L 230 129.1 L 248 118.9 L 266 108.6 L 284 98.3 L 302 88 L 320 77.7 L 338 67.4 L 356 57.1 L 374 46.9 L 392 36.6 L 410 26.3" strokeWidth="2" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="194" y="125" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">p=0.5</text>
            <path d="M 50 232 L 68 228.8 L 86 225.3 L 104 221.4 L 122 217.1 L 140 212.3 L 158 206.9 L 176 200.9 L 194 194.3 L 212 187 L 230 178.8 L 248 169.7 L 266 159.7 L 284 148.5 L 302 136 L 320 122.2 L 338 106.8 L 356 89.8 L 374 70.8 L 392 49.7 L 410 26.3" strokeWidth="2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="258.8" y="141.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">p=18/38</text>
            <path d="M 50 232 L 68 231.2 L 86 230.1 L 104 228.9 L 122 227.3 L 140 225.5 L 158 223.2 L 176 220.4 L 194 216.9 L 212 212.7 L 230 207.6 L 248 201.4 L 266 193.7 L 284 184.4 L 302 172.9 L 320 159 L 338 141.9 L 356 121 L 374 95.5 L 392 64.4 L 410 26.3" strokeWidth="2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="359.6" y="190.9" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">p=0.45</text>
            <circle cx="230" cy="178.8" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="228" y="264" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">最初の所持金 i</text>
        </svg>
    );
}

export function Fig41714() {
    return (
        <svg viewBox="0 0 340 320" className="w-full max-w-[340px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="母関数の反復と絶滅確率">
            <defs>
                <marker id="f417n-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="40" y1="286" x2="318" y2="286" strokeWidth="1.3" markerEnd="url(#f417n-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="286" x2="40" y2="12" strokeWidth="1.3" markerEnd="url(#f417n-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="290" y1="283" x2="290" y2="289" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="290" y="302" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="37" y1="36" x2="43" y2="36" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="40" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="40" y1="286" x2="305" y2="21" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 40 211 L 42.5 211 L 45 210.9 L 47.5 210.8 L 50 210.7 L 52.5 210.6 L 55 210.4 L 57.5 210.1 L 60 209.9 L 62.5 209.6 L 65 209.2 L 67.5 208.9 L 70 208.5 L 72.5 208 L 75 207.6 L 77.5 207.1 L 80 206.5 L 82.5 205.9 L 85 205.3 L 87.5 204.7 L 90 204 L 92.5 203.3 L 95 202.5 L 97.5 201.7 L 100 200.9 L 102.5 200.1 L 105 199.2 L 107.5 198.2 L 110 197.3 L 112.5 196.3 L 115 195.2 L 117.5 194.2 L 120 193.1 L 122.5 191.9 L 125 190.8 L 127.5 189.6 L 130 188.3 L 132.5 187 L 135 185.7 L 137.5 184.4 L 140 183 L 142.5 181.6 L 145 180.1 L 147.5 178.6 L 150 177.1 L 152.5 175.6 L 155 174 L 157.5 172.3 L 160 170.7 L 162.5 169 L 165 167.2 L 167.5 165.5 L 170 163.7 L 172.5 161.8 L 175 160 L 177.5 158.1 L 180 156.1 L 182.5 154.1 L 185 152.1 L 187.5 150.1 L 190 148 L 192.5 145.9 L 195 143.7 L 197.5 141.5 L 200 139.3 L 202.5 137.1 L 205 134.8 L 207.5 132.4 L 210 130.1 L 212.5 127.7 L 215 125.3 L 217.5 122.8 L 220 120.3 L 222.5 117.7 L 225 115.2 L 227.5 112.6 L 230 109.9 L 232.5 107.2 L 235 104.5 L 237.5 101.8 L 240 99 L 242.5 96.2 L 245 93.3 L 247.5 90.4 L 250 87.5 L 252.5 84.6 L 255 81.6 L 257.5 78.5 L 260 75.5 L 262.5 72.4 L 265 69.3 L 267.5 66.1 L 270 62.9 L 272.5 59.6 L 275 56.4 L 277.5 53.1 L 280 49.7 L 282.5 46.3 L 285 42.9 L 287.5 39.5 L 290 36" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 40 286 L 40 211 L 115 211 L 115 195.2 L 130.8 195.2 L 130.8 187.9 L 138.1 187.9 L 138.1 184.1 L 141.9 184.1 L 141.9 181.9 L 144.1 181.9 L 144.1 180.7 L 145.3 180.7 L 145.3 179.9 L 146.1 179.9 L 146.1 179.5 L 146.5 179.5 L 146.5 179.2 L 146.8 179.2 L 146.8 179.1 L 146.9 179.1 L 146.9 179 L 147 179 L 147 178.9 L 147.1 178.9" strokeWidth="1.3" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="147.1" cy="178.9" r="5" className="fill-red-600 dark:fill-red-400" />
            <line x1="147.1" y1="178.9" x2="147.1" y2="286" strokeWidth="1" strokeDasharray="4 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="147.1" y="303" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">q</text>
            <text x="255" y="116" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">G(s)</text>
            <text x="56" y="30" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">G(s) = 0.3 + 0.7 s²</text>
        </svg>
    );
}

export function Fig41715() {
    return (
        <svg viewBox="0 0 380 290" className="w-full max-w-[380px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="3点の分布に対するメトロポリス法の連鎖">
            <defs>
                <marker id="f417o-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f417o-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <path d="M 184.4 78.1 L 182.7 83.2 L 181 88.1 L 179.2 93 L 177.3 97.8 L 175.4 102.6 L 173.3 107.2 L 171.1 111.8 L 168.8 116.4 L 166.5 120.9 L 164 125.3 L 161.5 129.6 L 158.9 133.9 L 156.1 138.1 L 153.3 142.2 L 150.4 146.3 L 147.4 150.3 L 144.3 154.2 L 141.1 158.1 L 137.8 161.9 L 134.4 165.6 L 131 169.3 L 127.4 172.9 L 123.8 176.4 L 120 179.8 L 116.2 183.2 L 112.3 186.6 L 108.2 189.8 L 104.1 193" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="104.1" y1="193" x2="95.6" y2="199.2" strokeWidth="1.4" markerEnd="url(#f417o-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="160.1" y="157.4" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1/2</text>
            <path d="M 205.6 70.8 L 209.9 73.9 L 214.1 77 L 218.2 80.2 L 222.3 83.4 L 226.2 86.8 L 230 90.2 L 233.8 93.6 L 237.4 97.1 L 241 100.7 L 244.4 104.4 L 247.8 108.1 L 251.1 111.9 L 254.3 115.8 L 257.4 119.7 L 260.4 123.7 L 263.3 127.8 L 266.1 131.9 L 268.9 136.1 L 271.5 140.4 L 274 144.7 L 276.5 149.1 L 278.8 153.6 L 281.1 158.2 L 283.3 162.8 L 285.4 167.4 L 287.3 172.2 L 289.2 177 L 291 181.9" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="291" y1="181.9" x2="294.4" y2="191.9" strokeWidth="1.4" markerEnd="url(#f417o-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="270.1" y="120.6" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1/2</text>
            <path d="M 85.6 191.9 L 87.3 186.8 L 89 181.9 L 90.8 177 L 92.7 172.2 L 94.6 167.4 L 96.7 162.8 L 98.9 158.2 L 101.2 153.6 L 103.5 149.1 L 106 144.7 L 108.5 140.4 L 111.1 136.1 L 113.9 131.9 L 116.7 127.8 L 119.6 123.7 L 122.6 119.7 L 125.7 115.8 L 128.9 111.9 L 132.2 108.1 L 135.6 104.4 L 139 100.7 L 142.6 97.1 L 146.2 93.6 L 150 90.2 L 153.8 86.8 L 157.7 83.4 L 161.8 80.2 L 165.9 77" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="165.9" y1="77" x2="174.4" y2="70.8" strokeWidth="1.4" markerEnd="url(#f417o-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="109.9" y="120.6" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1/4</text>
            <path d="M 98.2 204.7 L 104.4 203 L 110.5 201.4 L 116.6 199.9 L 122.7 198.5 L 128.8 197.3 L 134.9 196.2 L 141.1 195.1 L 147.2 194.3 L 153.3 193.5 L 159.4 192.8 L 165.5 192.3 L 171.6 191.9 L 177.8 191.6 L 183.9 191.4 L 190 191.3 L 196.1 191.4 L 202.2 191.6 L 208.4 191.9 L 214.5 192.3 L 220.6 192.8 L 226.7 193.5 L 232.8 194.3 L 238.9 195.1 L 245.1 196.2 L 251.2 197.3 L 257.3 198.5 L 263.4 199.9 L 269.5 201.4" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="269.5" y1="201.4" x2="281.8" y2="204.7" strokeWidth="1.4" markerEnd="url(#f417o-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="183.3" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1/2</text>
            <path d="M 284.4 199.2 L 280.1 196.1 L 275.9 193 L 271.8 189.8 L 267.7 186.6 L 263.8 183.2 L 260 179.8 L 256.2 176.4 L 252.6 172.9 L 249 169.3 L 245.6 165.6 L 242.2 161.9 L 238.9 158.1 L 235.7 154.2 L 232.6 150.3 L 229.6 146.3 L 226.7 142.2 L 223.9 138.1 L 221.1 133.9 L 218.5 129.6 L 216 125.3 L 213.5 120.9 L 211.2 116.4 L 208.9 111.8 L 206.7 107.2 L 204.6 102.6 L 202.7 97.8 L 200.8 93 L 199 88.1" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="199" y1="88.1" x2="195.6" y2="78.1" strokeWidth="1.4" markerEnd="url(#f417o-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="219.9" y="157.4" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1/6</text>
            <path d="M 281.8 215.3 L 275.6 217 L 269.5 218.6 L 263.4 220.1 L 257.3 221.5 L 251.2 222.7 L 245.1 223.8 L 238.9 224.9 L 232.8 225.7 L 226.7 226.5 L 220.6 227.2 L 214.5 227.7 L 208.4 228.1 L 202.2 228.4 L 196.1 228.6 L 190 228.7 L 183.9 228.6 L 177.8 228.4 L 171.6 228.1 L 165.5 227.7 L 159.4 227.2 L 153.3 226.5 L 147.2 225.7 L 141.1 224.9 L 134.9 223.8 L 128.8 222.7 L 122.7 221.5 L 116.6 220.1 L 110.5 218.6" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="110.5" y1="218.6" x2="98.2" y2="215.3" strokeWidth="1.4" markerEnd="url(#f417o-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="244.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1/3</text>
            <path d="M 69.8 227.2 L 69.5 228.7 L 69.1 230.2 L 68.5 231.6 L 67.8 233 L 66.8 234.3 L 65.8 235.4 L 64.6 236.4 L 63.2 237.2 L 61.8 237.9 L 60.4 238.4 L 58.8 238.7 L 57.3 238.8 L 55.7 238.7 L 54.2 238.5 L 52.7 238 L 51.3 237.4 L 49.9 236.6 L 48.7 235.7 L 47.6 234.6 L 46.6 233.4 L 45.8 232 L 45.2 230.6 L 44.7 229.1 L 44.4 227.6 L 44.3 226.1 L 44.4 224.5 L 44.7 223 L 45.2 221.5 L 45.8 220.1 L 46.6 218.7 L 47.6 217.5 L 48.7 216.4 L 49.9 215.5 L 51.3 214.7 L 52.7 214.1 L 54.2 213.6 L 55.7 213.4 L 57.3 213.3" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="57.3" y1="213.3" x2="60.4" y2="213.7" strokeWidth="1.4" markerEnd="url(#f417o-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="37.4" y="247.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/4</text>
            <path d="M 319.6 213.7 L 321.2 213.4 L 322.7 213.3 L 324.3 213.4 L 325.8 213.6 L 327.3 214.1 L 328.7 214.7 L 330.1 215.5 L 331.3 216.4 L 332.4 217.5 L 333.4 218.7 L 334.2 220.1 L 334.8 221.5 L 335.3 223 L 335.6 224.5 L 335.7 226.1 L 335.6 227.6 L 335.3 229.1 L 334.8 230.6 L 334.2 232 L 333.4 233.4 L 332.4 234.6 L 331.3 235.7 L 330.1 236.6 L 328.7 237.4 L 327.3 238 L 325.8 238.5 L 324.3 238.7 L 322.7 238.8 L 321.2 238.7 L 319.6 238.4 L 318.2 237.9 L 316.8 237.2 L 315.4 236.4 L 314.2 235.4 L 313.2 234.3 L 312.2 233 L 311.5 231.6 L 310.9 230.2" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="310.9" y1="230.2" x2="310.2" y2="227.2" strokeWidth="1.4" markerEnd="url(#f417o-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="342.6" y="247.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <ellipse cx="190" cy="60" rx="19" ry="19" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="190" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="80" cy="210" rx="19" ry="19" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="80" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="300" cy="210" rx="19" ry="19" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="300" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="232" y="52" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π=1/6</text>
            <text x="80" y="180" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π=1/3</text>
            <text x="300" y="180" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π=1/2</text>
        </svg>
    );
}

export function Fig41716() {
    return (
        <svg viewBox="0 0 440 260" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="隣のスピンの和と上向きの確率">
            <defs>
                <marker id="f417p-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="30" y1="226" x2="420" y2="226" strokeWidth="1.3" markerEnd="url(#f417p-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="220" y1="226" x2="220" y2="12" strokeWidth="1.3" markerEnd="url(#f417p-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="47.3" y1="223" x2="47.3" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="47.3" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-4</text>
            <line x1="133.6" y1="223" x2="133.6" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="133.6" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-2</text>
            <line x1="306.4" y1="223" x2="306.4" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="306.4" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="392.7" y1="223" x2="392.7" y2="229" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="392.7" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="217" y1="35.1" x2="223" y2="35.1" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="212" y="39.1" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="217" y1="130.5" x2="223" y2="130.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="212" y="134.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <path d="M 30 207 L 31.9 206.6 L 33.8 206.2 L 35.7 205.8 L 37.6 205.4 L 39.5 205 L 41.4 204.6 L 43.3 204.1 L 45.2 203.7 L 47.1 203.3 L 49 202.8 L 50.9 202.4 L 52.8 201.9 L 54.7 201.5 L 56.6 201 L 58.5 200.5 L 60.4 200 L 62.3 199.5 L 64.2 199 L 66.1 198.5 L 68 198 L 69.9 197.4 L 71.8 196.9 L 73.7 196.4 L 75.6 195.8 L 77.5 195.2 L 79.4 194.7 L 81.3 194.1 L 83.2 193.5 L 85.1 192.9 L 87 192.3 L 88.9 191.7 L 90.8 191.1 L 92.7 190.4 L 94.6 189.8 L 96.5 189.1 L 98.4 188.5 L 100.3 187.8 L 102.2 187.1 L 104.1 186.4 L 106 185.8 L 107.9 185 L 109.8 184.3 L 111.7 183.6 L 113.6 182.9 L 115.5 182.1 L 117.4 181.4 L 119.3 180.6 L 121.2 179.9 L 123.1 179.1 L 125 178.3 L 126.9 177.5 L 128.8 176.7 L 130.7 175.9 L 132.6 175.1 L 134.5 174.3 L 136.4 173.4 L 138.3 172.6 L 140.2 171.8 L 142.1 170.9 L 144 170 L 145.9 169.2 L 147.8 168.3 L 149.7 167.4 L 151.6 166.5 L 153.5 165.6 L 155.4 164.7 L 157.3 163.7 L 159.2 162.8 L 161.1 161.9 L 163 160.9 L 164.9 160 L 166.8 159 L 168.7 158.1 L 170.6 157.1 L 172.5 156.2 L 174.4 155.2 L 176.3 154.2 L 178.2 153.2 L 180.1 152.2 L 182 151.2 L 183.9 150.2 L 185.8 149.2 L 187.7 148.2 L 189.6 147.2 L 191.5 146.2 L 193.4 145.1 L 195.3 144.1 L 197.2 143.1 L 199.1 142 L 201 141 L 202.9 140 L 204.8 138.9 L 206.7 137.9 L 208.6 136.8 L 210.5 135.8 L 212.4 134.7 L 214.3 133.7 L 216.2 132.6 L 218.1 131.6 L 220 130.5 L 221.9 129.5 L 223.8 128.4 L 225.7 127.4 L 227.6 126.3 L 229.5 125.3 L 231.4 124.3 L 233.3 123.2 L 235.2 122.2 L 237.1 121.1 L 239 120.1 L 240.9 119.1 L 242.8 118 L 244.7 117 L 246.6 116 L 248.5 114.9 L 250.4 113.9 L 252.3 112.9 L 254.2 111.9 L 256.1 110.9 L 258 109.9 L 259.9 108.9 L 261.8 107.9 L 263.7 106.9 L 265.6 105.9 L 267.5 104.9 L 269.4 104 L 271.3 103 L 273.2 102 L 275.1 101.1 L 277 100.1 L 278.9 99.2 L 280.8 98.3 L 282.7 97.3 L 284.6 96.4 L 286.5 95.5 L 288.4 94.6 L 290.3 93.7 L 292.2 92.8 L 294.1 91.9 L 296 91.1 L 297.9 90.2 L 299.8 89.3 L 301.7 88.5 L 303.6 87.6 L 305.5 86.8 L 307.4 86 L 309.3 85.2 L 311.2 84.4 L 313.1 83.6 L 315 82.8 L 316.9 82 L 318.8 81.2 L 320.7 80.4 L 322.6 79.7 L 324.5 78.9 L 326.4 78.2 L 328.3 77.5 L 330.2 76.8 L 332.1 76 L 334 75.3 L 335.9 74.6 L 337.8 74 L 339.7 73.3 L 341.6 72.6 L 343.5 72 L 345.4 71.3 L 347.3 70.7 L 349.2 70 L 351.1 69.4 L 353 68.8 L 354.9 68.2 L 356.8 67.6 L 358.7 67 L 360.6 66.4 L 362.5 65.8 L 364.4 65.3 L 366.3 64.7 L 368.2 64.2 L 370.1 63.6 L 372 63.1 L 373.9 62.6 L 375.8 62.1 L 377.7 61.6 L 379.6 61.1 L 381.5 60.6 L 383.4 60.1 L 385.3 59.6 L 387.2 59.2 L 389.1 58.7 L 391 58.3 L 392.9 57.8 L 394.8 57.4 L 396.7 56.9 L 398.6 56.5 L 400.5 56.1 L 402.4 55.7 L 404.3 55.3 L 406.2 54.9 L 408.1 54.5 L 410 54.1" strokeWidth="2" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <text x="362.5" y="86.6" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">β=0.25</text>
            <path d="M 30 223.7 L 31.9 223.6 L 33.8 223.5 L 35.7 223.4 L 37.6 223.2 L 39.5 223.1 L 41.4 223 L 43.3 222.9 L 45.2 222.7 L 47.1 222.6 L 49 222.4 L 50.9 222.3 L 52.8 222.1 L 54.7 221.9 L 56.6 221.8 L 58.5 221.6 L 60.4 221.4 L 62.3 221.2 L 64.2 221 L 66.1 220.7 L 68 220.5 L 69.9 220.3 L 71.8 220 L 73.7 219.8 L 75.6 219.5 L 77.5 219.2 L 79.4 218.9 L 81.3 218.6 L 83.2 218.3 L 85.1 218 L 87 217.6 L 88.9 217.3 L 90.8 216.9 L 92.7 216.5 L 94.6 216.1 L 96.5 215.7 L 98.4 215.2 L 100.3 214.8 L 102.2 214.3 L 104.1 213.8 L 106 213.3 L 107.9 212.8 L 109.8 212.2 L 111.7 211.6 L 113.6 211 L 115.5 210.4 L 117.4 209.8 L 119.3 209.1 L 121.2 208.4 L 123.1 207.7 L 125 207 L 126.9 206.2 L 128.8 205.4 L 130.7 204.6 L 132.6 203.7 L 134.5 202.8 L 136.4 201.9 L 138.3 201 L 140.2 200 L 142.1 199 L 144 198 L 145.9 196.9 L 147.8 195.8 L 149.7 194.7 L 151.6 193.5 L 153.5 192.3 L 155.4 191.1 L 157.3 189.8 L 159.2 188.5 L 161.1 187.1 L 163 185.8 L 164.9 184.3 L 166.8 182.9 L 168.7 181.4 L 170.6 179.9 L 172.5 178.3 L 174.4 176.7 L 176.3 175.1 L 178.2 173.4 L 180.1 171.8 L 182 170 L 183.9 168.3 L 185.8 166.5 L 187.7 164.7 L 189.6 162.8 L 191.5 160.9 L 193.4 159 L 195.3 157.1 L 197.2 155.2 L 199.1 153.2 L 201 151.2 L 202.9 149.2 L 204.8 147.2 L 206.7 145.1 L 208.6 143.1 L 210.5 141 L 212.4 138.9 L 214.3 136.8 L 216.2 134.7 L 218.1 132.6 L 220 130.5 L 221.9 128.4 L 223.8 126.3 L 225.7 124.3 L 227.6 122.2 L 229.5 120.1 L 231.4 118 L 233.3 116 L 235.2 113.9 L 237.1 111.9 L 239 109.9 L 240.9 107.9 L 242.8 105.9 L 244.7 104 L 246.6 102 L 248.5 100.1 L 250.4 98.3 L 252.3 96.4 L 254.2 94.6 L 256.1 92.8 L 258 91.1 L 259.9 89.3 L 261.8 87.6 L 263.7 86 L 265.6 84.4 L 267.5 82.8 L 269.4 81.2 L 271.3 79.7 L 273.2 78.2 L 275.1 76.8 L 277 75.3 L 278.9 74 L 280.8 72.6 L 282.7 71.3 L 284.6 70 L 286.5 68.8 L 288.4 67.6 L 290.3 66.4 L 292.2 65.3 L 294.1 64.2 L 296 63.1 L 297.9 62.1 L 299.8 61.1 L 301.7 60.1 L 303.6 59.2 L 305.5 58.3 L 307.4 57.4 L 309.3 56.5 L 311.2 55.7 L 313.1 54.9 L 315 54.1 L 316.9 53.4 L 318.8 52.7 L 320.7 52 L 322.6 51.3 L 324.5 50.7 L 326.4 50.1 L 328.3 49.5 L 330.2 48.9 L 332.1 48.3 L 334 47.8 L 335.9 47.3 L 337.8 46.8 L 339.7 46.3 L 341.6 45.9 L 343.5 45.4 L 345.4 45 L 347.3 44.6 L 349.2 44.2 L 351.1 43.8 L 353 43.5 L 354.9 43.1 L 356.8 42.8 L 358.7 42.5 L 360.6 42.2 L 362.5 41.9 L 364.4 41.6 L 366.3 41.3 L 368.2 41.1 L 370.1 40.8 L 372 40.6 L 373.9 40.3 L 375.8 40.1 L 377.7 39.9 L 379.6 39.7 L 381.5 39.5 L 383.4 39.3 L 385.3 39.2 L 387.2 39 L 389.1 38.8 L 391 38.7 L 392.9 38.5 L 394.8 38.4 L 396.7 38.2 L 398.6 38.1 L 400.5 38 L 402.4 37.8 L 404.3 37.7 L 406.2 37.6 L 408.1 37.5 L 410 37.4" strokeWidth="2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="338.8" y="62.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">β=0.5</text>
            <path d="M 30 226 L 31.9 226 L 33.8 226 L 35.7 226 L 37.6 226 L 39.5 226 L 41.4 226 L 43.3 225.9 L 45.2 225.9 L 47.1 225.9 L 49 225.9 L 50.9 225.9 L 52.8 225.9 L 54.7 225.9 L 56.6 225.9 L 58.5 225.9 L 60.4 225.9 L 62.3 225.9 L 64.2 225.9 L 66.1 225.8 L 68 225.8 L 69.9 225.8 L 71.8 225.8 L 73.7 225.8 L 75.6 225.8 L 77.5 225.7 L 79.4 225.7 L 81.3 225.7 L 83.2 225.7 L 85.1 225.6 L 87 225.6 L 88.9 225.6 L 90.8 225.5 L 92.7 225.5 L 94.6 225.4 L 96.5 225.4 L 98.4 225.3 L 100.3 225.3 L 102.2 225.2 L 104.1 225.1 L 106 225 L 107.9 224.9 L 109.8 224.8 L 111.7 224.7 L 113.6 224.6 L 115.5 224.5 L 117.4 224.4 L 119.3 224.2 L 121.2 224.1 L 123.1 223.9 L 125 223.7 L 126.9 223.5 L 128.8 223.2 L 130.7 223 L 132.6 222.7 L 134.5 222.4 L 136.4 222.1 L 138.3 221.8 L 140.2 221.4 L 142.1 221 L 144 220.5 L 145.9 220 L 147.8 219.5 L 149.7 218.9 L 151.6 218.3 L 153.5 217.6 L 155.4 216.9 L 157.3 216.1 L 159.2 215.2 L 161.1 214.3 L 163 213.3 L 164.9 212.2 L 166.8 211 L 168.7 209.8 L 170.6 208.4 L 172.5 207 L 174.4 205.4 L 176.3 203.7 L 178.2 201.9 L 180.1 200 L 182 198 L 183.9 195.8 L 185.8 193.5 L 187.7 191.1 L 189.6 188.5 L 191.5 185.8 L 193.4 182.9 L 195.3 179.9 L 197.2 176.7 L 199.1 173.4 L 201 170 L 202.9 166.5 L 204.8 162.8 L 206.7 159 L 208.6 155.2 L 210.5 151.2 L 212.4 147.2 L 214.3 143.1 L 216.2 138.9 L 218.1 134.7 L 220 130.5 L 221.9 126.3 L 223.8 122.2 L 225.7 118 L 227.6 113.9 L 229.5 109.9 L 231.4 105.9 L 233.3 102 L 235.2 98.3 L 237.1 94.6 L 239 91.1 L 240.9 87.6 L 242.8 84.4 L 244.7 81.2 L 246.6 78.2 L 248.5 75.3 L 250.4 72.6 L 252.3 70 L 254.2 67.6 L 256.1 65.3 L 258 63.1 L 259.9 61.1 L 261.8 59.2 L 263.7 57.4 L 265.6 55.7 L 267.5 54.1 L 269.4 52.7 L 271.3 51.3 L 273.2 50.1 L 275.1 48.9 L 277 47.8 L 278.9 46.8 L 280.8 45.9 L 282.7 45 L 284.6 44.2 L 286.5 43.5 L 288.4 42.8 L 290.3 42.2 L 292.2 41.6 L 294.1 41.1 L 296 40.6 L 297.9 40.1 L 299.8 39.7 L 301.7 39.3 L 303.6 39 L 305.5 38.7 L 307.4 38.4 L 309.3 38.1 L 311.2 37.8 L 313.1 37.6 L 315 37.4 L 316.9 37.2 L 318.8 37 L 320.7 36.9 L 322.6 36.7 L 324.5 36.6 L 326.4 36.5 L 328.3 36.3 L 330.2 36.2 L 332.1 36.1 L 334 36.1 L 335.9 36 L 337.8 35.9 L 339.7 35.8 L 341.6 35.8 L 343.5 35.7 L 345.4 35.7 L 347.3 35.6 L 349.2 35.6 L 351.1 35.5 L 353 35.5 L 354.9 35.5 L 356.8 35.4 L 358.7 35.4 L 360.6 35.4 L 362.5 35.4 L 364.4 35.3 L 366.3 35.3 L 368.2 35.3 L 370.1 35.3 L 372 35.3 L 373.9 35.2 L 375.8 35.2 L 377.7 35.2 L 379.6 35.2 L 381.5 35.2 L 383.4 35.2 L 385.3 35.2 L 387.2 35.2 L 389.1 35.2 L 391 35.2 L 392.9 35.2 L 394.8 35.1 L 396.7 35.1 L 398.6 35.1 L 400.5 35.1 L 402.4 35.1 L 404.3 35.1 L 406.2 35.1 L 408.1 35.1 L 410 35.1" strokeWidth="2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="252.4" y="37" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">β=1</text>
            <circle cx="306.4" cy="57.8" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="424" y="218" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">s</text>
        </svg>
    );
}

export function Fig41717() {
    return (
        <svg viewBox="0 0 440 250" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="全変動距離の対数グラフ">
            <defs>
                <marker id="f417q-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="56" y1="216" x2="420" y2="216" strokeWidth="1.2" markerEnd="url(#f417q-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="56" y1="216" x2="56" y2="12" strokeWidth="1.2" markerEnd="url(#f417q-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="56" y1="213" x2="56" y2="219" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="56" y="234" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="140.3" y1="213" x2="140.3" y2="219" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="140.3" y="234" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="224.6" y1="213" x2="224.6" y2="219" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="224.6" y="234" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="308.9" y1="213" x2="308.9" y2="219" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="308.9" y="234" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="393.1" y1="213" x2="393.1" y2="219" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="393.1" y="234" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="53" y1="30.3" x2="59" y2="30.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="49" y="34.3" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="53" y1="81.9" x2="59" y2="81.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="49" y="85.9" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.1</text>
            <line x1="53" y1="133.5" x2="59" y2="133.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="49" y="137.5" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.01</text>
            <line x1="53" y1="185.1" x2="59" y2="185.1" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="49" y="189.1" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.001</text>
            <path d="M 56 39.4 L 98.1 59.9 L 140.3 80.4 L 182.4 101 L 224.6 121.5 L 266.7 142 L 308.9 162.6 L 351 183.1 L 393.1 203.6" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="56" cy="39.4" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="98.1" cy="59.9" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="140.3" cy="80.4" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="182.4" cy="101" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="224.6" cy="121.5" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="266.7" cy="142" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="308.9" cy="162.6" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="351" cy="183.1" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="393.1" cy="203.6" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="56" y1="133.5" x2="410" y2="133.5" strokeWidth="1.2" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="266.7" cy="142" r="5.5" className="fill-red-600 dark:fill-red-400" />
            <text x="274.7" y="120.6" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">n=5</text>
            <text x="190.9" y="66.4" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">d(n)</text>
            <text x="424" y="208" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">n</text>
        </svg>
    );
}

export function Fig41718() {
    return (
        <svg viewBox="0 0 440 280" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ポアソン過程の経路と間引き">
            <defs>
                <marker id="f417r-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="160" x2="424" y2="160" strokeWidth="1.2" markerEnd="url(#f417r-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="160" x2="60" y2="14" strokeWidth="1.2" markerEnd="url(#f417r-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="160" x2="73.7" y2="160" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="73.7" y1="160" x2="73.7" y2="148.2" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="73.7" cy="148.2" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="73.7" y1="148.2" x2="110.5" y2="148.2" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="110.5" y1="148.2" x2="110.5" y2="136.4" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="110.5" cy="136.4" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="110.5" y1="136.4" x2="137.4" y2="136.4" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="137.4" y1="136.4" x2="137.4" y2="124.5" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="137.4" cy="124.5" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="137.4" y1="124.5" x2="139.5" y2="124.5" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="139.5" y1="124.5" x2="139.5" y2="112.7" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="139.5" cy="112.7" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="139.5" y1="112.7" x2="140.8" y2="112.7" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="140.8" y1="112.7" x2="140.8" y2="100.9" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="140.8" cy="100.9" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="140.8" y1="100.9" x2="143.4" y2="100.9" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="143.4" y1="100.9" x2="143.4" y2="89.1" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="143.4" cy="89.1" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="143.4" y1="89.1" x2="162.7" y2="89.1" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="162.7" y1="89.1" x2="162.7" y2="77.3" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="162.7" cy="77.3" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="162.7" y1="77.3" x2="167.3" y2="77.3" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="167.3" y1="77.3" x2="167.3" y2="65.5" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="167.3" cy="65.5" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="167.3" y1="65.5" x2="201.9" y2="65.5" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="201.9" y1="65.5" x2="201.9" y2="53.6" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="201.9" cy="53.6" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="201.9" y1="53.6" x2="232" y2="53.6" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="232" y1="53.6" x2="232" y2="41.8" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="232" cy="41.8" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="232" y1="41.8" x2="362.9" y2="41.8" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="362.9" y1="41.8" x2="362.9" y2="30" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="362.9" cy="30" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="362.9" y1="30" x2="410" y2="30" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="76" y="26" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">N(t)</text>
            <line x1="60" y1="200" x2="424" y2="200" strokeWidth="1.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="73.7" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <line x1="73.7" y1="160" x2="73.7" y2="200" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="110.5" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <line x1="110.5" y1="160" x2="110.5" y2="200" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="137.4" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <line x1="137.4" y1="160" x2="137.4" y2="200" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="140.8" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <line x1="140.8" y1="160" x2="140.8" y2="200" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="143.4" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <line x1="143.4" y1="160" x2="143.4" y2="200" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="167.3" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <line x1="167.3" y1="160" x2="167.3" y2="200" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="232" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <line x1="232" y1="160" x2="232" y2="200" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="362.9" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <line x1="362.9" y1="160" x2="362.9" y2="200" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="30" y="205" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">種類1</text>
            <line x1="60" y1="244" x2="424" y2="244" strokeWidth="1.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="139.5" cy="244" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="139.5" y1="160" x2="139.5" y2="244" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="162.7" cy="244" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="162.7" y1="160" x2="162.7" y2="244" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="201.9" cy="244" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="201.9" y1="160" x2="201.9" y2="244" strokeWidth="0.8" strokeDasharray="2 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="30" y="249" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">種類2</text>
            <text x="242" y="274" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">時刻</text>
        </svg>
    );
}

export function Fig41719() {
    return (
        <svg viewBox="0 0 440 240" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="再生の確率の収束">
            <defs>
                <marker id="f417s-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="206" x2="420" y2="206" strokeWidth="1.3" markerEnd="url(#f417s-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="206" x2="50" y2="12" strokeWidth="1.3" markerEnd="url(#f417s-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="88.3" y1="203" x2="88.3" y2="209" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="88.3" y="222" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="126.6" y1="203" x2="126.6" y2="209" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="126.6" y="222" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="164.9" y1="203" x2="164.9" y2="209" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="164.9" y="222" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="203.2" y1="203" x2="203.2" y2="209" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="203.2" y="222" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="241.5" y1="203" x2="241.5" y2="209" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="241.5" y="222" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="279.8" y1="203" x2="279.8" y2="209" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="279.8" y="222" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="318.1" y1="203" x2="318.1" y2="209" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="318.1" y="222" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">7</text>
            <line x1="356.4" y1="203" x2="356.4" y2="209" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="356.4" y="222" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="394.7" y1="203" x2="394.7" y2="209" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="394.7" y="222" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">9</text>
            <line x1="47" y1="33.3" x2="53" y2="33.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="37.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="47" y1="119.6" x2="53" y2="119.6" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="123.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="50" y1="90.8" x2="410" y2="90.8" strokeWidth="1.3" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 50 33.3 L 88.3 119.6 L 126.6 76.5 L 164.9 98 L 203.2 87.2 L 241.5 92.6 L 279.8 89.9 L 318.1 91.3 L 356.4 90.6 L 394.7 91" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="50" cy="33.3" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="88.3" cy="119.6" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="126.6" cy="76.5" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="164.9" cy="98" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="203.2" cy="87.2" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="241.5" cy="92.6" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="279.8" cy="89.9" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="318.1" cy="91.3" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="356.4" cy="90.6" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="394.7" cy="91" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="379.4" y="67.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2/3</text>
            <text x="111.3" y="41.9" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">u(n)</text>
            <text x="426" y="198" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">n</text>
        </svg>
    );
}

export function Fig41720() {
    return (
        <svg viewBox="0 0 460 160" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="出生死滅過程の状態の図">
            <defs>
                <marker id="f417t-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f417t-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 54.6 67.8 L 57.1 65.7 L 59.6 63.8 L 62.1 62.1 L 64.7 60.4 L 67.2 59 L 69.7 57.6 L 72.3 56.4 L 74.8 55.4 L 77.3 54.4 L 79.9 53.7 L 82.4 53 L 84.9 52.5 L 87.4 52.2 L 90 52 L 92.5 51.9 L 95 52 L 97.6 52.2 L 100.1 52.5 L 102.6 53 L 105.1 53.7 L 107.7 54.4 L 110.2 55.4 L 112.7 56.4 L 115.3 57.6 L 117.8 59 L 120.3 60.4 L 122.9 62.1 L 125.4 63.8" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="125.4" y1="63.8" x2="130.4" y2="67.8" strokeWidth="1.4" markerEnd="url(#f417t-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="92.5" y="45.9" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">λ₀</text>
            <path d="M 130.4 92.2 L 127.9 94.3 L 125.4 96.2 L 122.9 97.9 L 120.3 99.6 L 117.8 101 L 115.3 102.4 L 112.7 103.6 L 110.2 104.6 L 107.7 105.6 L 105.1 106.3 L 102.6 107 L 100.1 107.5 L 97.6 107.8 L 95 108 L 92.5 108.1 L 90 108 L 87.4 107.8 L 84.9 107.5 L 82.4 107 L 79.9 106.3 L 77.3 105.6 L 74.8 104.6 L 72.3 103.6 L 69.7 102.4 L 67.2 101 L 64.7 99.6 L 62.1 97.9 L 59.6 96.2" strokeWidth="1.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="59.6" y1="96.2" x2="54.6" y2="92.2" strokeWidth="1.4" markerEnd="url(#f417t-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="92.5" y="128.1" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ₁</text>
            <path d="M 159.6 67.8 L 162.1 65.7 L 164.6 63.8 L 167.1 62.1 L 169.7 60.4 L 172.2 59 L 174.7 57.6 L 177.3 56.4 L 179.8 55.4 L 182.3 54.4 L 184.9 53.7 L 187.4 53 L 189.9 52.5 L 192.4 52.2 L 195 52 L 197.5 51.9 L 200 52 L 202.6 52.2 L 205.1 52.5 L 207.6 53 L 210.1 53.7 L 212.7 54.4 L 215.2 55.4 L 217.7 56.4 L 220.3 57.6 L 222.8 59 L 225.3 60.4 L 227.9 62.1 L 230.4 63.8" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="230.4" y1="63.8" x2="235.4" y2="67.8" strokeWidth="1.4" markerEnd="url(#f417t-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="197.5" y="45.9" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">λ₁</text>
            <path d="M 235.4 92.2 L 232.9 94.3 L 230.4 96.2 L 227.9 97.9 L 225.3 99.6 L 222.8 101 L 220.3 102.4 L 217.7 103.6 L 215.2 104.6 L 212.7 105.6 L 210.1 106.3 L 207.6 107 L 205.1 107.5 L 202.6 107.8 L 200 108 L 197.5 108.1 L 195 108 L 192.4 107.8 L 189.9 107.5 L 187.4 107 L 184.9 106.3 L 182.3 105.6 L 179.8 104.6 L 177.3 103.6 L 174.7 102.4 L 172.2 101 L 169.7 99.6 L 167.1 97.9 L 164.6 96.2" strokeWidth="1.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="164.6" y1="96.2" x2="159.6" y2="92.2" strokeWidth="1.4" markerEnd="url(#f417t-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="197.5" y="128.1" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ₂</text>
            <path d="M 264.6 67.8 L 267.1 65.7 L 269.6 63.8 L 272.1 62.1 L 274.7 60.4 L 277.2 59 L 279.7 57.6 L 282.3 56.4 L 284.8 55.4 L 287.3 54.4 L 289.9 53.7 L 292.4 53 L 294.9 52.5 L 297.4 52.2 L 300 52 L 302.5 51.9 L 305 52 L 307.6 52.2 L 310.1 52.5 L 312.6 53 L 315.1 53.7 L 317.7 54.4 L 320.2 55.4 L 322.7 56.4 L 325.3 57.6 L 327.8 59 L 330.3 60.4 L 332.9 62.1 L 335.4 63.8" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="335.4" y1="63.8" x2="340.4" y2="67.8" strokeWidth="1.4" markerEnd="url(#f417t-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="302.5" y="45.9" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">λ₂</text>
            <path d="M 340.4 92.2 L 337.9 94.3 L 335.4 96.2 L 332.9 97.9 L 330.3 99.6 L 327.8 101 L 325.3 102.4 L 322.7 103.6 L 320.2 104.6 L 317.7 105.6 L 315.1 106.3 L 312.6 107 L 310.1 107.5 L 307.6 107.8 L 305 108 L 302.5 108.1 L 300 108 L 297.4 107.8 L 294.9 107.5 L 292.4 107 L 289.9 106.3 L 287.3 105.6 L 284.8 104.6 L 282.3 103.6 L 279.7 102.4 L 277.2 101 L 274.7 99.6 L 272.1 97.9 L 269.6 96.2" strokeWidth="1.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="269.6" y1="96.2" x2="264.6" y2="92.2" strokeWidth="1.4" markerEnd="url(#f417t-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="302.5" y="128.1" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ₃</text>
            <ellipse cx="40" cy="80" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="40" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <ellipse cx="145" cy="80" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="145" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="250" cy="80" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="250" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="355" cy="80" rx="18" ry="18" strokeWidth="1.5" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="355" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <path d="M 369.1 67.2 L 371.4 65.2 L 373.7 63.3 L 376 61.6 L 378.3 60 L 380.5 58.6 L 382.8 57.2 L 385.1 56.1 L 387.4 55 L 389.7 54.1 L 392 53.4 L 394.3 52.7 L 396.6 52.2 L 398.9 51.9 L 401.2 51.7 L 403.5 51.6 L 405.8 51.7 L 408.1 51.9 L 410.4 52.2 L 412.7 52.7 L 415 53.4 L 417.3 54.1 L 419.6 55 L 421.9 56.1 L 424.2 57.2 L 426.5 58.6 L 428.7 60 L 431 61.6 L 433.3 63.3" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="433.3" y1="63.3" x2="437.9" y2="67.2" strokeWidth="1.4" markerEnd="url(#f417t-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="420" y="130" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">…</text>
        </svg>
    );
}

export function Fig41721() {
    return (
        <svg viewBox="0 0 440 260" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="客ごとの滞在区間を積み上げた図">
            <defs>
                <marker id="f417u-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="40" y1="214" x2="424" y2="214" strokeWidth="1.2" markerEnd="url(#f417u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="214" x2="40" y2="24" strokeWidth="1.2" markerEnd="url(#f417u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="59.5" y="183" width="97.5" height="28" strokeWidth="1.3" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="108.2" y="202" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">W₁</text>
            <rect x="98.5" y="149" width="117" height="28" strokeWidth="1.3" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="157" y="168" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">W₂</text>
            <rect x="118" y="115" width="156" height="28" strokeWidth="1.3" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="196" y="134" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">W₃</text>
            <rect x="235" y="81" width="97.5" height="28" strokeWidth="1.3" className="fill-violet-500/20 stroke-violet-600 dark:stroke-violet-400" />
            <text x="283.8" y="100" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">W₄</text>
            <rect x="293.5" y="47" width="97.5" height="28" strokeWidth="1.3" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="342.2" y="66" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">W₅</text>
            <text x="26" y="202" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <text x="26" y="168" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <text x="26" y="134" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <text x="26" y="100" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <text x="26" y="66" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <text x="232" y="244" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">時刻 (横幅が滞在時間)</text>
            <text x="46" y="18" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">客の番号</text>
        </svg>
    );
}

export function Fig41722() {
    return (
        <svg viewBox="0 0 440 270" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="利用率と平均の客の数">
            <defs>
                <marker id="f417v-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="46" y1="232" x2="410" y2="232" strokeWidth="1.3" markerEnd="url(#f417v-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="46" y1="232" x2="46" y2="12" strokeWidth="1.3" markerEnd="url(#f417v-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="116.8" y1="229" x2="116.8" y2="235" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="116.8" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="187.6" y1="229" x2="187.6" y2="235" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="187.6" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.4</text>
            <line x1="258.4" y1="229" x2="258.4" y2="235" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="258.4" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.6</text>
            <line x1="329.2" y1="229" x2="329.2" y2="235" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="329.2" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.8</text>
            <line x1="400" y1="229" x2="400" y2="235" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="400" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="43" y1="192.7" x2="49" y2="192.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="196.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="43" y1="153.5" x2="49" y2="153.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="157.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="43" y1="114.2" x2="49" y2="114.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="118.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="43" y1="74.9" x2="49" y2="74.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="78.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="43" y1="35.6" x2="49" y2="35.6" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="38" y="39.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <path d="M 46 232 L 47.6 231.9 L 49.2 231.8 L 50.8 231.7 L 52.4 231.6 L 54 231.5 L 55.7 231.4 L 57.3 231.4 L 58.9 231.3 L 60.5 231.2 L 62.1 231.1 L 63.7 231 L 65.3 230.9 L 66.9 230.8 L 68.5 230.7 L 70.1 230.6 L 71.7 230.5 L 73.4 230.4 L 75 230.3 L 76.6 230.1 L 78.2 230 L 79.8 229.9 L 81.4 229.8 L 83 229.7 L 84.6 229.6 L 86.2 229.5 L 87.8 229.4 L 89.4 229.3 L 91.1 229.1 L 92.7 229 L 94.3 228.9 L 95.9 228.8 L 97.5 228.7 L 99.1 228.5 L 100.7 228.4 L 102.3 228.3 L 103.9 228.2 L 105.5 228 L 107.1 227.9 L 108.8 227.8 L 110.4 227.6 L 112 227.5 L 113.6 227.4 L 115.2 227.2 L 116.8 227.1 L 118.4 227 L 120 226.8 L 121.6 226.7 L 123.2 226.5 L 124.8 226.4 L 126.5 226.2 L 128.1 226.1 L 129.7 225.9 L 131.3 225.8 L 132.9 225.6 L 134.5 225.5 L 136.1 225.3 L 137.7 225.1 L 139.3 225 L 140.9 224.8 L 142.5 224.6 L 144.2 224.5 L 145.8 224.3 L 147.4 224.1 L 149 223.9 L 150.6 223.8 L 152.2 223.6 L 153.8 223.4 L 155.4 223.2 L 157 223 L 158.6 222.8 L 160.2 222.6 L 161.9 222.4 L 163.5 222.2 L 165.1 222 L 166.7 221.8 L 168.3 221.6 L 169.9 221.4 L 171.5 221.2 L 173.1 221 L 174.7 220.8 L 176.3 220.6 L 177.9 220.3 L 179.6 220.1 L 181.2 219.9 L 182.8 219.6 L 184.4 219.4 L 186 219.2 L 187.6 218.9 L 189.2 218.7 L 190.8 218.4 L 192.4 218.1 L 194 217.9 L 195.6 217.6 L 197.3 217.4 L 198.9 217.1 L 200.5 216.8 L 202.1 216.5 L 203.7 216.2 L 205.3 215.9 L 206.9 215.6 L 208.5 215.3 L 210.1 215 L 211.7 214.7 L 213.3 214.4 L 215 214.1 L 216.6 213.7 L 218.2 213.4 L 219.8 213.1 L 221.4 212.7 L 223 212.4 L 224.6 212 L 226.2 211.6 L 227.8 211.3 L 229.4 210.9 L 231 210.5 L 232.7 210.1 L 234.3 209.7 L 235.9 209.3 L 237.5 208.9 L 239.1 208.4 L 240.7 208 L 242.3 207.6 L 243.9 207.1 L 245.5 206.6 L 247.1 206.2 L 248.7 205.7 L 250.4 205.2 L 252 204.7 L 253.6 204.2 L 255.2 203.6 L 256.8 203.1 L 258.4 202.5 L 260 202 L 261.6 201.4 L 263.2 200.8 L 264.8 200.2 L 266.4 199.6 L 268.1 199 L 269.7 198.3 L 271.3 197.6 L 272.9 197 L 274.5 196.3 L 276.1 195.5 L 277.7 194.8 L 279.3 194 L 280.9 193.3 L 282.5 192.5 L 284.1 191.6 L 285.8 190.8 L 287.4 189.9 L 289 189 L 290.6 188.1 L 292.2 187.2 L 293.8 186.2 L 295.4 185.2 L 297 184.1 L 298.6 183.1 L 300.2 182 L 301.8 180.8 L 303.5 179.6 L 305.1 178.4 L 306.7 177.2 L 308.3 175.8 L 309.9 174.5 L 311.5 173.1 L 313.1 171.6 L 314.7 170.1 L 316.3 168.6 L 317.9 166.9 L 319.5 165.2 L 321.2 163.5 L 322.8 161.6 L 324.4 159.7 L 326 157.7 L 327.6 155.6 L 329.2 153.5 L 330.8 151.2 L 332.4 148.8 L 334 146.3 L 335.6 143.6 L 337.2 140.9 L 338.9 138 L 340.5 134.9 L 342.1 131.6 L 343.7 128.2 L 345.3 124.6 L 346.9 120.7 L 348.5 116.6 L 350.1 112.3 L 351.7 107.6 L 353.3 102.7 L 354.9 97.4 L 356.6 91.6 L 358.2 85.5 L 359.8 78.8 L 361.4 71.6 L 363 63.8 L 364.6 55.3 L 366.2 45.9 L 367.8 35.6" strokeWidth="2.2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 46 232 L 47.7 231.9 L 49.3 231.8 L 51 231.7 L 52.7 231.6 L 54.4 231.5 L 56 231.4 L 57.7 231.3 L 59.4 231.2 L 61 231.1 L 62.7 231.1 L 64.4 231 L 66.1 230.9 L 67.7 230.8 L 69.4 230.7 L 71.1 230.6 L 72.7 230.5 L 74.4 230.4 L 76.1 230.3 L 77.7 230.2 L 79.4 230 L 81.1 229.9 L 82.8 229.8 L 84.4 229.7 L 86.1 229.6 L 87.8 229.5 L 89.4 229.4 L 91.1 229.3 L 92.8 229.2 L 94.5 229.1 L 96.1 229 L 97.8 228.9 L 99.5 228.8 L 101.1 228.7 L 102.8 228.5 L 104.5 228.4 L 106.2 228.3 L 107.8 228.2 L 109.5 228.1 L 111.2 228 L 112.8 227.9 L 114.5 227.7 L 116.2 227.6 L 117.8 227.5 L 119.5 227.4 L 121.2 227.3 L 122.9 227.1 L 124.5 227 L 126.2 226.9 L 127.9 226.8 L 129.5 226.7 L 131.2 226.5 L 132.9 226.4 L 134.6 226.3 L 136.2 226.1 L 137.9 226 L 139.6 225.9 L 141.2 225.7 L 142.9 225.6 L 144.6 225.5 L 146.3 225.3 L 147.9 225.2 L 149.6 225.1 L 151.3 224.9 L 152.9 224.8 L 154.6 224.6 L 156.3 224.5 L 157.9 224.4 L 159.6 224.2 L 161.3 224.1 L 163 223.9 L 164.6 223.8 L 166.3 223.6 L 168 223.5 L 169.6 223.3 L 171.3 223.1 L 173 223 L 174.7 222.8 L 176.3 222.7 L 178 222.5 L 179.7 222.3 L 181.3 222.2 L 183 222 L 184.7 221.8 L 186.4 221.7 L 188 221.5 L 189.7 221.3 L 191.4 221.1 L 193 220.9 L 194.7 220.8 L 196.4 220.6 L 198.1 220.4 L 199.7 220.2 L 201.4 220 L 203.1 219.8 L 204.7 219.6 L 206.4 219.4 L 208.1 219.2 L 209.7 219 L 211.4 218.8 L 213.1 218.6 L 214.8 218.4 L 216.4 218.2 L 218.1 217.9 L 219.8 217.7 L 221.4 217.5 L 223.1 217.3 L 224.8 217 L 226.5 216.8 L 228.1 216.5 L 229.8 216.3 L 231.5 216.1 L 233.1 215.8 L 234.8 215.5 L 236.5 215.3 L 238.2 215 L 239.8 214.7 L 241.5 214.5 L 243.2 214.2 L 244.8 213.9 L 246.5 213.6 L 248.2 213.3 L 249.8 213 L 251.5 212.7 L 253.2 212.4 L 254.9 212.1 L 256.5 211.8 L 258.2 211.4 L 259.9 211.1 L 261.5 210.7 L 263.2 210.4 L 264.9 210 L 266.6 209.7 L 268.2 209.3 L 269.9 208.9 L 271.6 208.5 L 273.2 208.1 L 274.9 207.7 L 276.6 207.3 L 278.3 206.8 L 279.9 206.4 L 281.6 205.9 L 283.3 205.5 L 284.9 205 L 286.6 204.5 L 288.3 204 L 289.9 203.5 L 291.6 202.9 L 293.3 202.4 L 295 201.8 L 296.6 201.2 L 298.3 200.6 L 300 200 L 301.6 199.4 L 303.3 198.7 L 305 198.1 L 306.7 197.4 L 308.3 196.6 L 310 195.9 L 311.7 195.1 L 313.3 194.3 L 315 193.5 L 316.7 192.6 L 318.4 191.7 L 320 190.8 L 321.7 189.8 L 323.4 188.8 L 325 187.7 L 326.7 186.6 L 328.4 185.5 L 330 184.3 L 331.7 183 L 333.4 181.7 L 335.1 180.3 L 336.7 178.8 L 338.4 177.3 L 340.1 175.7 L 341.7 174 L 343.4 172.1 L 345.1 170.2 L 346.8 168.2 L 348.4 166 L 350.1 163.7 L 351.8 161.3 L 353.4 158.6 L 355.1 155.8 L 356.8 152.8 L 358.5 149.5 L 360.1 145.9 L 361.8 142.1 L 363.5 137.9 L 365.1 133.3 L 366.8 128.2 L 368.5 122.6 L 370.2 116.4 L 371.8 109.4 L 373.5 101.6 L 375.2 92.7 L 376.8 82.6 L 378.5 70.9 L 380.2 57.2" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="329.2" cy="153.5" r="5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="329.2" cy="184.9" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="308" y="114.2" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">M/M/1</text>
            <text x="382.3" y="149.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">M/D/1</text>
            <text x="416" y="224" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">ρ</text>
            <text x="60" y="24" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">L</text>
        </svg>
    );
}
