// 可換環論の図
// scratchpad の生成スクリプトから出力したもの。

export function Fig2_3_1() {
    return (
        <svg viewBox="0 0 440 190" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="整数環の素イデアルとその上にあるガウス整数環の素イデアル">
            <text x="36" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ℤ[i]</text>
            <text x="36" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ℤ</text>
            <line x1="70" y1="150" x2="420" y2="150" strokeWidth="1.2" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="70" y1="50" x2="420" y2="50" strokeWidth="1.2" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="120" cy="150" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="120" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(2)</text>
            <circle cx="230" cy="150" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="230" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(3)</text>
            <circle cx="350" cy="150" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="350" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(5)</text>
            <circle cx="120" cy="50" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="120" y="30" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(1+i)</text>
            <text x="142" y="72" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">重複</text>
            <circle cx="230" cy="50" r="4.5" className="fill-green-600 dark:fill-green-400" />
            <text x="230" y="30" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">(3)</text>
            <circle cx="315" cy="50" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="385" cy="50" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="315" y="30" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(2+i)</text>
            <text x="385" y="30" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(2−i)</text>
            <line x1="120" y1="58" x2="120" y2="142" strokeWidth="1.4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="230" y1="58" x2="230" y2="142" strokeWidth="1.4" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="317.6" y1="57.6" x2="347.4" y2="142.4" strokeWidth="1.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="382.4" y1="57.6" x2="352.6" y2="142.4" strokeWidth="1.4" className="stroke-blue-600 dark:stroke-blue-400" />
        </svg>
    );
}

export function Fig2_4_1() {
    return (
        <svg viewBox="0 0 480 220" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="尖点曲線と結節曲線">
            <line x1="20" y1="98" x2="220" y2="98" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="107.5" y1="182" x2="107.5" y2="14" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <path d="M 197.5 174.4 L 195.7 172.1 L 193.9 169.9 L 192.2 167.7 L 190.4 165.6 L 188.7 163.5 L 187 161.5 L 185.3 159.4 L 183.7 157.5 L 182 155.6 L 180.4 153.7 L 178.8 151.9 L 177.2 150.1 L 175.6 148.3 L 174.1 146.6 L 172.5 144.9 L 171 143.3 L 169.5 141.7 L 168 140.1 L 166.5 138.6 L 165.1 137.1 L 163.7 135.7 L 162.3 134.3 L 160.9 132.9 L 159.5 131.5 L 158.1 130.2 L 156.8 129 L 155.5 127.7 L 154.2 126.5 L 152.9 125.3 L 151.6 124.2 L 150.3 123.1 L 149.1 122 L 147.9 121 L 146.7 120 L 145.5 119 L 144.4 118 L 143.2 117.1 L 142.1 116.2 L 141 115.3 L 139.9 114.5 L 138.8 113.7 L 137.8 112.9 L 136.7 112.1 L 135.7 111.4 L 134.7 110.7 L 133.7 110 L 132.8 109.4 L 131.8 108.7 L 130.9 108.1 L 130 107.5 L 129.1 107 L 128.2 106.4 L 127.4 105.9 L 126.5 105.4 L 125.7 105 L 124.9 104.5 L 124.1 104.1 L 123.4 103.7 L 122.6 103.3 L 121.9 102.9 L 121.2 102.5 L 120.5 102.2 L 119.8 101.9 L 119.2 101.6 L 118.5 101.3 L 117.9 101 L 117.3 100.7 L 116.7 100.5 L 116.1 100.3 L 115.6 100.1 L 115.1 99.9 L 114.6 99.7 L 114.1 99.5 L 113.6 99.3 L 113.1 99.2 L 112.7 99.1 L 112.3 98.9 L 111.9 98.8 L 111.5 98.7 L 111.1 98.6 L 110.7 98.5 L 110.4 98.4 L 110.1 98.4 L 109.8 98.3 L 109.5 98.3 L 109.3 98.2 L 109 98.2 L 108.8 98.1 L 108.6 98.1 L 108.4 98.1 L 108.2 98.1 L 108.1 98 L 107.9 98 L 107.8 98 L 107.7 98 L 107.6 98 L 107.6 98 L 107.5 98 L 107.5 98 L 107.5 98 L 107.5 98 L 107.5 98 L 107.6 98 L 107.6 98 L 107.7 98 L 107.8 98 L 107.9 98 L 108.1 98 L 108.2 97.9 L 108.4 97.9 L 108.6 97.9 L 108.8 97.9 L 109 97.8 L 109.3 97.8 L 109.5 97.7 L 109.8 97.7 L 110.1 97.6 L 110.4 97.6 L 110.7 97.5 L 111.1 97.4 L 111.5 97.3 L 111.9 97.2 L 112.3 97.1 L 112.7 96.9 L 113.1 96.8 L 113.6 96.7 L 114.1 96.5 L 114.6 96.3 L 115.1 96.1 L 115.6 95.9 L 116.1 95.7 L 116.7 95.5 L 117.3 95.3 L 117.9 95 L 118.5 94.7 L 119.2 94.4 L 119.8 94.1 L 120.5 93.8 L 121.2 93.5 L 121.9 93.1 L 122.6 92.7 L 123.4 92.3 L 124.1 91.9 L 124.9 91.5 L 125.7 91 L 126.5 90.6 L 127.4 90.1 L 128.2 89.6 L 129.1 89 L 130 88.5 L 130.9 87.9 L 131.8 87.3 L 132.8 86.6 L 133.7 86 L 134.7 85.3 L 135.7 84.6 L 136.7 83.9 L 137.8 83.1 L 138.8 82.3 L 139.9 81.5 L 141 80.7 L 142.1 79.8 L 143.2 78.9 L 144.4 78 L 145.5 77 L 146.7 76 L 147.9 75 L 149.1 74 L 150.3 72.9 L 151.6 71.8 L 152.9 70.7 L 154.2 69.5 L 155.5 68.3 L 156.8 67 L 158.1 65.8 L 159.5 64.5 L 160.9 63.1 L 162.3 61.7 L 163.7 60.3 L 165.1 58.9 L 166.5 57.4 L 168 55.9 L 169.5 54.3 L 171 52.7 L 172.5 51.1 L 174.1 49.4 L 175.6 47.7 L 177.2 45.9 L 178.8 44.1 L 180.4 42.3 L 182 40.4 L 183.7 38.5 L 185.3 36.6 L 187 34.5 L 188.7 32.5 L 190.4 30.4 L 192.2 28.3 L 193.9 26.1 L 195.7 23.9 L 197.5 21.6" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="107.5" cy="98" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="120" y="208" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">尖点 y² = x³</text>
            <line x1="260" y1="98" x2="460" y2="98" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="347.5" y1="182" x2="347.5" y2="14" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <path d="M 435.2 194.1 L 432.2 189.9 L 429.2 185.8 L 426.3 181.8 L 423.4 177.9 L 420.5 174.1 L 417.7 170.3 L 414.9 166.7 L 412.1 163.2 L 409.3 159.7 L 406.6 156.3 L 403.9 153.1 L 401.3 149.9 L 398.7 146.8 L 396.1 143.8 L 393.5 140.9 L 391 138 L 388.4 135.3 L 386 132.6 L 383.5 130 L 381.1 127.5 L 378.7 125 L 376.4 122.7 L 374 120.4 L 371.7 118.2 L 369.5 116.1 L 367.2 114 L 365 112 L 362.8 110.1 L 360.7 108.3 L 358.6 106.5 L 356.5 104.8 L 354.4 103.2 L 352.4 101.6 L 350.4 100.1 L 348.4 98.7 L 346.5 97.3 L 344.6 96 L 342.7 94.8 L 340.9 93.6 L 339.1 92.4 L 337.3 91.4 L 335.5 90.4 L 333.8 89.4 L 332.1 88.5 L 330.4 87.7 L 328.8 86.9 L 327.2 86.2 L 325.6 85.5 L 324.1 84.9 L 322.5 84.3 L 321.1 83.8 L 319.6 83.3 L 318.2 82.9 L 316.8 82.5 L 315.4 82.2 L 314.1 81.9 L 312.8 81.6 L 311.5 81.4 L 310.2 81.3 L 309 81.1 L 307.8 81 L 306.7 81 L 305.6 81 L 304.5 81 L 303.4 81.1 L 302.4 81.2 L 301.4 81.3 L 300.4 81.5 L 299.4 81.7 L 298.5 81.9 L 297.6 82.1 L 296.8 82.4 L 295.9 82.7 L 295.2 83.1 L 294.4 83.4 L 293.6 83.8 L 292.9 84.2 L 292.3 84.7 L 291.6 85.1 L 291 85.6 L 290.4 86.1 L 289.9 86.6 L 289.3 87.2 L 288.8 87.7 L 288.4 88.3 L 287.9 88.9 L 287.5 89.5 L 287.2 90.1 L 286.8 90.7 L 286.5 91.3 L 286.2 92 L 286 92.6 L 285.7 93.3 L 285.5 93.9 L 285.4 94.6 L 285.2 95.3 L 285.1 95.9 L 285.1 96.6 L 285 97.3 L 285 98 L 285 98.7 L 285.1 99.4 L 285.1 100.1 L 285.2 100.7 L 285.4 101.4 L 285.5 102.1 L 285.7 102.7 L 286 103.4 L 286.2 104 L 286.5 104.7 L 286.8 105.3 L 287.2 105.9 L 287.5 106.5 L 287.9 107.1 L 288.4 107.7 L 288.8 108.3 L 289.3 108.8 L 289.9 109.4 L 290.4 109.9 L 291 110.4 L 291.6 110.9 L 292.3 111.3 L 292.9 111.8 L 293.6 112.2 L 294.4 112.6 L 295.2 112.9 L 295.9 113.3 L 296.8 113.6 L 297.6 113.9 L 298.5 114.1 L 299.4 114.3 L 300.4 114.5 L 301.4 114.7 L 302.4 114.8 L 303.4 114.9 L 304.5 115 L 305.6 115 L 306.7 115 L 307.8 115 L 309 114.9 L 310.2 114.7 L 311.5 114.6 L 312.8 114.4 L 314.1 114.1 L 315.4 113.8 L 316.8 113.5 L 318.2 113.1 L 319.6 112.7 L 321.1 112.2 L 322.5 111.7 L 324.1 111.1 L 325.6 110.5 L 327.2 109.8 L 328.8 109.1 L 330.4 108.3 L 332.1 107.5 L 333.8 106.6 L 335.5 105.6 L 337.3 104.6 L 339.1 103.6 L 340.9 102.4 L 342.7 101.2 L 344.6 100 L 346.5 98.7 L 348.4 97.3 L 350.4 95.9 L 352.4 94.4 L 354.4 92.8 L 356.5 91.2 L 358.6 89.5 L 360.7 87.7 L 362.8 85.9 L 365 84 L 367.2 82 L 369.5 79.9 L 371.7 77.8 L 374 75.6 L 376.4 73.3 L 378.7 71 L 381.1 68.5 L 383.5 66 L 386 63.4 L 388.4 60.7 L 391 58 L 393.5 55.1 L 396.1 52.2 L 398.7 49.2 L 401.3 46.1 L 403.9 42.9 L 406.6 39.7 L 409.3 36.3 L 412.1 32.8 L 414.9 29.3 L 417.7 25.7 L 420.5 21.9 L 423.4 18.1 L 426.3 14.2 L 429.2 10.2 L 432.2 6.1 L 435.2 1.9" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="347.5" cy="98" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="360" y="208" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">結節点 y² = x²(x+1)</text>
        </svg>
    );
}

export function Fig3_3_1() {
    return (
        <svg viewBox="0 0 420 210" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="直線と、その上の原点に埋め込まれた成分">
            <line x1="60" y1="105" x2="360" y2="105" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="370" y="109" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <line x1="210" y1="192" x2="210" y2="18" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="222" y="39.8" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(x)：直線 x = 0</text>
            <ellipse cx="210" cy="105" rx="17" ry="17" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <circle cx="210" cy="105" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="236" y="128.9" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(x, y)：原点（非孤立）</text>
        </svg>
    );
}

export function Fig5_3_1() {
    return (
        <svg viewBox="0 0 440 230" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="イデアル (6) の素イデアル分解">
            <line x1="207.6" y1="38.1" x2="132.4" y2="99.9" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="232.4" y1="38.1" x2="307.6" y2="99.9" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="113.2" y1="124.5" x2="86.8" y2="180.5" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="80" y="200" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">𝔭</text>
            <line x1="126.8" y1="124.5" x2="153.2" y2="180.5" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="160" y="200" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">𝔭</text>
            <line x1="313.2" y1="124.5" x2="286.8" y2="180.5" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400" />
            <text x="280" y="200" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">𝔮</text>
            <line x1="326.8" y1="124.5" x2="353.2" y2="180.5" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400" />
            <text x="360" y="200" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">𝔮′</text>
            <text x="220" y="33" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(6)</text>
            <text x="120" y="115" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(2)</text>
            <text x="320" y="115" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(3)</text>
        </svg>
    );
}

export function Fig6_1_1() {
    return (
        <svg viewBox="0 0 480 200" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="テンソル積の普遍性の可換図式">
            <defs>
                <marker id="f412e-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f412e-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="f412e-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="132" y1="46" x2="284" y2="46" strokeWidth="1.5" markerEnd="url(#f412e-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="62" x2="330" y2="142" strokeWidth="1.6" strokeDasharray="5 4" markerEnd="url(#f412e-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="124" y1="62" x2="306" y2="152" strokeWidth="1.6" markerEnd="url(#f412e-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="90" y="51" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">M × N</text>
            <text x="330" y="51" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">M ⊗ N</text>
            <text x="330" y="167" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="205" y="34" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">τ（双線形）</text>
            <text x="185" y="128" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f（双線形）</text>
            <text x="342" y="108" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g（線形、一意）</text>
        </svg>
    );
}

export function Fig7_1_1() {
    return (
        <svg viewBox="0 0 440 342" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="3 進位相での剰余類の入れ子">
            <ellipse cx="220" cy="150" rx="142" ry="142" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="220" cy="78" rx="60" ry="60" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="220" cy="47" rx="24" ry="24" strokeWidth="1.1" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="220" y="52" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0</text>
            <ellipse cx="246.8" cy="93.5" rx="24" ry="24" strokeWidth="1.1" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="246.8" y="98.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">3</text>
            <ellipse cx="193.2" cy="93.5" rx="24" ry="24" strokeWidth="1.1" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="193.2" y="98.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">6</text>
            <ellipse cx="282.4" cy="186" rx="60" ry="60" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <ellipse cx="282.4" cy="155" rx="24" ry="24" strokeWidth="1.1" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="282.4" y="160" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <ellipse cx="309.2" cy="201.5" rx="24" ry="24" strokeWidth="1.1" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="309.2" y="206.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">4</text>
            <ellipse cx="255.5" cy="201.5" rx="24" ry="24" strokeWidth="1.1" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="255.5" y="206.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">7</text>
            <ellipse cx="157.6" cy="186" rx="60" ry="60" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <ellipse cx="157.6" cy="155" rx="24" ry="24" strokeWidth="1.1" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <text x="157.6" y="160" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">2</text>
            <ellipse cx="184.5" cy="201.5" rx="24" ry="24" strokeWidth="1.1" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <text x="184.5" y="206.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">5</text>
            <ellipse cx="130.8" cy="201.5" rx="24" ry="24" strokeWidth="1.1" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <text x="130.8" y="206.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">8</text>
            <text x="420" y="24" fontSize="16" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ℤ</text>
            <text x="10" y="316" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">大円の中の円：mod 3 の類</text>
            <text x="10" y="334" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">小円：mod 9 の類</text>
        </svg>
    );
}

export function Fig8_1_1() {
    return (
        <svg viewBox="0 0 460 200" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="素イデアルの鎖と、対応する平面・直線・点">
            <rect x="14" y="22" width="132" height="120" strokeWidth="1.2" className="fill-blue-500/20 stroke-slate-400 dark:stroke-slate-500" />
            <text x="80" y="165" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(0)</text>
            <text x="80" y="188" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">平面全体</text>
            <rect x="164" y="22" width="132" height="120" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <line x1="230" y1="30" x2="230" y2="134" strokeWidth="3" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="230" y="165" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x)</text>
            <text x="230" y="188" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">直線 x = 0</text>
            <rect x="314" y="22" width="132" height="120" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="380" cy="82" r="5.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="380" y="165" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x, y)</text>
            <text x="380" y="188" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">原点</text>
            <text x="155" y="168" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊂</text>
            <text x="305" y="168" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊂</text>
        </svg>
    );
}

export function Fig8_3_1() {
    return (
        <svg viewBox="0 0 420 240" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="y 二乗 = x 三乗 の局所環を m の 5 乗で割った基底の単項式">
            <defs>
                <marker id="f412h-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="43" y1="212" x2="264" y2="212" strokeWidth="1.2" markerEnd="url(#f412h-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="43" y1="212" x2="43" y2="25" strokeWidth="1.2" markerEnd="url(#f412h-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="272" y="216" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">a</text>
            <text x="43" y="17" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">b</text>
            <circle cx="60" cy="195" r="7" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="60" cy="161" r="7" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="60" cy="127" r="6" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500 fill-white dark:fill-slate-800" />
            <circle cx="60" cy="93" r="6" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500 fill-white dark:fill-slate-800" />
            <circle cx="60" cy="59" r="6" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500 fill-white dark:fill-slate-800" />
            <text x="60" y="229" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <circle cx="94" cy="195" r="7" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="94" cy="161" r="7" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="94" cy="127" r="6" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500 fill-white dark:fill-slate-800" />
            <circle cx="94" cy="93" r="6" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500 fill-white dark:fill-slate-800" />
            <circle cx="94" cy="59" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <text x="94" y="229" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <circle cx="128" cy="195" r="7" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="128" cy="161" r="7" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="128" cy="127" r="6" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500 fill-white dark:fill-slate-800" />
            <circle cx="128" cy="93" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="128" cy="59" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <text x="128" y="229" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <circle cx="162" cy="195" r="7" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="162" cy="161" r="7" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="162" cy="127" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="162" cy="93" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="162" cy="59" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <text x="162" y="229" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <circle cx="196" cy="195" r="7" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="196" cy="161" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="196" cy="127" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="196" cy="93" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="196" cy="59" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <text x="196" y="229" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <circle cx="230" cy="195" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="230" cy="161" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="230" cy="127" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="230" cy="93" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="230" cy="59" r="2" className="fill-slate-500 dark:fill-slate-400" />
            <text x="230" y="229" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <text x="32" y="199" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <text x="32" y="165" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <text x="32" y="131" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <text x="32" y="97" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <text x="32" y="63" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="216.4" y1="207" x2="48" y2="38.6" strokeWidth="1.4" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="300" y="40" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a + b &lt; 5</text>
            <text x="300" y="66" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：基底（9 個）</text>
            <text x="300" y="86" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">白：y² で割れる</text>
        </svg>
    );
}

export function Fig8_4_1() {
    return (
        <svg viewBox="0 0 480 220" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="非特異な円と、原点が特異な尖点曲線">
            <line x1="30" y1="99" x2="200" y2="99" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="115" y1="184" x2="115" y2="14" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <ellipse cx="115" cy="99" rx="53.1" ry="53.1" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="104.4" y1="24.6" x2="189.4" y2="88.4" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="146.9" cy="56.5" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="115" y="208" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x² + y² = 1（接線が定まる）</text>
            <line x1="280" y1="99" x2="450" y2="99" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="322.5" y1="184" x2="322.5" y2="14" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <path d="M 424.5 176.3 L 422.5 174 L 420.5 171.8 L 418.5 169.6 L 416.5 167.4 L 414.6 165.3 L 412.6 163.2 L 410.7 161.2 L 408.8 159.2 L 407 157.3 L 405.1 155.4 L 403.3 153.5 L 401.5 151.7 L 399.7 149.9 L 397.9 148.2 L 396.2 146.5 L 394.5 144.8 L 392.8 143.2 L 391.1 141.6 L 389.4 140.1 L 387.8 138.6 L 386.2 137.1 L 384.6 135.7 L 383 134.3 L 381.4 132.9 L 379.9 131.6 L 378.4 130.3 L 376.9 129.1 L 375.4 127.9 L 373.9 126.7 L 372.5 125.5 L 371.1 124.4 L 369.7 123.3 L 368.3 122.3 L 366.9 121.2 L 365.6 120.2 L 364.3 119.3 L 363 118.3 L 361.7 117.4 L 360.5 116.5 L 359.2 115.7 L 358 114.9 L 356.8 114.1 L 355.6 113.3 L 354.5 112.6 L 353.4 111.9 L 352.2 111.2 L 351.2 110.5 L 350.1 109.9 L 349 109.3 L 348 108.7 L 347 108.1 L 346 107.5 L 345 107 L 344.1 106.5 L 343.2 106 L 342.2 105.6 L 341.4 105.1 L 340.5 104.7 L 339.6 104.3 L 338.8 103.9 L 338 103.6 L 337.2 103.2 L 336.5 102.9 L 335.7 102.6 L 335 102.3 L 334.3 102 L 333.6 101.8 L 332.9 101.5 L 332.3 101.3 L 331.7 101.1 L 331.1 100.9 L 330.5 100.7 L 329.9 100.5 L 329.4 100.4 L 328.9 100.2 L 328.4 100.1 L 327.9 99.9 L 327.4 99.8 L 327 99.7 L 326.6 99.6 L 326.2 99.5 L 325.8 99.5 L 325.4 99.4 L 325.1 99.3 L 324.8 99.3 L 324.5 99.2 L 324.2 99.2 L 324 99.1 L 323.7 99.1 L 323.5 99.1 L 323.3 99.1 L 323.2 99 L 323 99 L 322.9 99 L 322.8 99 L 322.7 99 L 322.6 99 L 322.5 99 L 322.5 99 L 322.5 99 L 322.5 99 L 322.5 99 L 322.6 99 L 322.7 99 L 322.8 99 L 322.9 99 L 323 99 L 323.2 99 L 323.3 98.9 L 323.5 98.9 L 323.7 98.9 L 324 98.9 L 324.2 98.8 L 324.5 98.8 L 324.8 98.7 L 325.1 98.7 L 325.4 98.6 L 325.8 98.5 L 326.2 98.5 L 326.6 98.4 L 327 98.3 L 327.4 98.2 L 327.9 98.1 L 328.4 97.9 L 328.9 97.8 L 329.4 97.6 L 329.9 97.5 L 330.5 97.3 L 331.1 97.1 L 331.7 96.9 L 332.3 96.7 L 332.9 96.5 L 333.6 96.2 L 334.3 96 L 335 95.7 L 335.7 95.4 L 336.5 95.1 L 337.2 94.8 L 338 94.4 L 338.8 94.1 L 339.6 93.7 L 340.5 93.3 L 341.4 92.9 L 342.2 92.4 L 343.2 92 L 344.1 91.5 L 345 91 L 346 90.5 L 347 89.9 L 348 89.3 L 349 88.7 L 350.1 88.1 L 351.2 87.5 L 352.2 86.8 L 353.4 86.1 L 354.5 85.4 L 355.6 84.7 L 356.8 83.9 L 358 83.1 L 359.2 82.3 L 360.5 81.5 L 361.7 80.6 L 363 79.7 L 364.3 78.7 L 365.6 77.8 L 366.9 76.8 L 368.3 75.7 L 369.7 74.7 L 371.1 73.6 L 372.5 72.5 L 373.9 71.3 L 375.4 70.1 L 376.9 68.9 L 378.4 67.7 L 379.9 66.4 L 381.4 65.1 L 383 63.7 L 384.6 62.3 L 386.2 60.9 L 387.8 59.4 L 389.4 57.9 L 391.1 56.4 L 392.8 54.8 L 394.5 53.2 L 396.2 51.5 L 397.9 49.8 L 399.7 48.1 L 401.5 46.3 L 403.3 44.5 L 405.1 42.6 L 407 40.7 L 408.8 38.8 L 410.7 36.8 L 412.6 34.8 L 414.6 32.7 L 416.5 30.6 L 418.5 28.4 L 420.5 26.2 L 422.5 24 L 424.5 21.7" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="322.5" cy="99" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="365" y="208" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">y² = x³（原点が特異点）</text>
        </svg>
    );
}
