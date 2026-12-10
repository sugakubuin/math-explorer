// 線形代数学（1-1）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_3_1() {
    return (
        <svg viewBox="0 0 430 300" className="w-full max-w-[430px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ベクトル a = (1, 2, −2) の大きさ ‖a‖ = 3 と、単位ベクトル">
            <defs>
                <marker id="G131-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G131-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="G131-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="150" y1="140" x2="62" y2="220" strokeWidth="1.4" markerEnd="url(#G131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="234" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <line x1="150" y1="140" x2="310" y2="140" strokeWidth="1.4" markerEnd="url(#G131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="320" y="144" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <line x1="150" y1="140" x2="150" y2="30" strokeWidth="1.4" markerEnd="url(#G131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="156" y="30" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">z</text>
            <path d="M 150 140 L 122.5 165 L 222.5 165 L 222.5 265" strokeWidth="1.2" fill="none" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="150" y1="140" x2="222.5" y2="265" strokeWidth="2.8" markerEnd="url(#G131-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="150" y1="140" x2="174.2" y2="181.7" strokeWidth="3.2" markerEnd="url(#G131-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="196.2" y="216.5" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="162.2" y="195.7" fontSize="13" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">a/‖a‖</text>
            <text x="232.5" y="281" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(1, 2, −2)</text>
            <text x="250" y="50" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">‖a‖ = √(1 + 4 + 4) = 3</text>
            <text x="250" y="74" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a/‖a‖ = (1/3, 2/3, −2/3)</text>
            <text x="250" y="98" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">‖a/‖a‖‖ = 1</text>
        </svg>
    );
}

export function Fig1_3_2() {
    return (
        <svg viewBox="0 0 480 310" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="2つのベクトルのなす角と、b の a 方向への正射影">
            <defs>
                <marker id="G132-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G132-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="25" y1="265" x2="441.5" y2="265" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="212" y1="69.5" x2="233.6" y2="242.1" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="50.5" y1="265" x2="233.6" y2="242.1" strokeWidth="4" className="stroke-green-600 dark:stroke-green-400" />
            <path d="M 118 256.6 L 117.6 254 L 117.1 251.5 L 116.6 249 L 115.9 246.5 L 115.2 244 L 114.4 241.6 L 113.4 239.2 L 112.4 236.9 L 111.3 234.5 L 110.1 232.3 L 108.8 230 L 107.5 227.9 L 106 225.7 L 104.5 223.7 L 102.9 221.6 L 101.2 219.7 L 99.5 217.8 L 97.6 216 L 95.8 214.2 L 93.8 212.6" strokeWidth="1.6" fill="none" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="50.5" y1="265" x2="390.5" y2="222.5" strokeWidth="2.4" markerEnd="url(#G132-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="50.5" y1="265" x2="212" y2="69.5" strokeWidth="2.4" markerEnd="url(#G132-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="233.6" cy="242.1" r="3" className="fill-green-600 dark:fill-green-400" />
            <text x="398.5" y="224.5" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="204" y="65.5" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">b</text>
            <text x="139.8" y="212.3" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-amber-600 dark:fill-amber-400">θ</text>
            <text x="148" y="275.6" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">‖b‖ cos θ</text>
            <text x="271.5" y="35.5" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a·b = ‖a‖‖b‖ cos θ</text>
        </svg>
    );
}

export function Fig1_4_2() {
    return (
        <svg viewBox="0 0 590 275" className="w-full max-w-[590px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="一次独立なベクトルと、一次従属なベクトル">
            <defs>
                <marker id="G141-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G141-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 89.6 154.2 L 205.6 125.2 L 240.4 26.6 L 124.4 55.6 Z" strokeWidth="1.2" strokeDasharray="4 3" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <line x1="89.6" y1="154.2" x2="205.6" y2="125.2" strokeWidth="2.4" markerEnd="url(#G141-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="89.6" y1="154.2" x2="124.4" y2="55.6" strokeWidth="2.4" markerEnd="url(#G141-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="211.6" y="129.2" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="118.4" y="51.6" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">b</text>
            <text x="147.6" y="230.6" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">一次独立：平面を張る</text>
            <text x="147.6" y="248.6" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">c₁a + c₂b = 0 ⇒ c₁ = c₂ = 0</text>
            <circle cx="89.6" cy="154.2" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="331.6" y1="177.4" x2="540.4" y2="93.9" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="389.6" y1="154.2" x2="505.6" y2="107.8" strokeWidth="2.4" markerEnd="url(#G141-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="389.6" y1="154.2" x2="285.2" y2="196" strokeWidth="2.4" markerEnd="url(#G141-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="511.6" y="111.8" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="279.2" y="212" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">b</text>
            <text x="447.6" y="230.6" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">一次従属：b = ka（同じ直線上）</text>
            <text x="447.6" y="248.6" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ka − b = 0（係数が 0 でない関係式）</text>
            <circle cx="389.6" cy="154.2" r="3" className="fill-slate-700 dark:fill-slate-200" />
        </svg>
    );
}

export function Fig1_5_1() {
    return (
        <svg viewBox="0 0 460 300" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="外積 a×b は、a と b の両方に垂直で、大きさは平行四辺形の面積に等しい">
            <defs>
                <marker id="G151-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G151-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="G151-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 130 255 L 240.4 255 L 324.4 220.5 L 213.9 220.5 Z" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-400 dark:stroke-slate-500" />
            <line x1="130" y1="255" x2="240.4" y2="255" strokeWidth="2.4" markerEnd="url(#G151-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="130" y1="255" x2="213.9" y2="220.5" strokeWidth="2.4" markerEnd="url(#G151-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="130" y1="255" x2="130" y2="126.2" strokeWidth="2.6" markerEnd="url(#G151-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <path d="M 150.7 255 L 150.7 234.3 L 130 234.3" strokeWidth="1.1" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 146.8 248.1 L 146.8 229.7 L 130 236.6" strokeWidth="1.1" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="248.4" y="259" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="205.9" y="218.5" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">b</text>
            <text x="140" y="130.2" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">a × b</text>
            <text x="210.8" y="270.5" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-amber-600 dark:fill-amber-400">S</text>
            <text x="290" y="60" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">‖a × b‖ = S</text>
            <text x="290" y="84" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">（平行四辺形の面積）</text>
            <text x="290" y="116" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">a, b, a×b は右手系</text>
        </svg>
    );
}

export function Fig1_5_2() {
    return (
        <svg viewBox="0 0 460 300" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="a = (1, 0, 1)、b = (0, 2, 0)、c = (1, 1, 3) が張る平行六面体の体積">
            <defs>
                <marker id="G152-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G152-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="G152-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 113.4 108 L 84.8 82 L 188.8 82 L 217.4 108 Z" strokeWidth="0" stroke="none" className="fill-blue-500/20" />
            <line x1="90" y1="238" x2="61.4" y2="212" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="90" y1="238" x2="194" y2="238" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="90" y1="238" x2="113.4" y2="108" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="113.4" y1="108" x2="84.8" y2="82" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="113.4" y1="108" x2="217.4" y2="108" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="194" y1="238" x2="165.4" y2="212" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="194" y1="238" x2="217.4" y2="108" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="217.4" y1="108" x2="188.8" y2="82" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="61.4" y1="212" x2="165.4" y2="212" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="61.4" y1="212" x2="84.8" y2="82" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="84.8" y1="82" x2="188.8" y2="82" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="165.4" y1="212" x2="188.8" y2="82" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="90" y1="238" x2="61.4" y2="212" strokeWidth="2.8" markerEnd="url(#G152-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="90" y1="238" x2="194" y2="238" strokeWidth="2.8" markerEnd="url(#G152-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="90" y1="238" x2="113.4" y2="108" strokeWidth="2.8" markerEnd="url(#G152-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="53.4" y="226" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="202" y="254" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">b</text>
            <text x="89.7" y="173" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-green-600 dark:fill-green-400">c</text>
            <text x="290" y="60" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b × c = (6, 0, −2)</text>
            <text x="290" y="84" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a · (b × c) = 6 − 2 = 4</text>
            <text x="290" y="108" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">体積 V = |a · (b × c)| = 4</text>
        </svg>
    );
}

export function Fig1_6_1() {
    return (
        <svg viewBox="0 0 490 330" className="w-full max-w-[490px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="2点 P(1, 2, 0)、Q(3, 1, 4) を通る直線：方向ベクトル d = (2, −1, 4)">
            <defs>
                <marker id="G161-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G161-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="G161-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
            </defs>
            <line x1="250" y1="232" x2="166.8" y2="307.6" strokeWidth="1.4" markerEnd="url(#G161-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="156.8" y="321.6" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <line x1="250" y1="232" x2="379.6" y2="232" strokeWidth="1.4" markerEnd="url(#G161-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="391.6" y="236" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <line x1="250" y1="232" x2="250" y2="44.8" strokeWidth="1.4" markerEnd="url(#G161-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="258" y="48.8" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">z</text>
            <line x1="343.8" y1="309.4" x2="200.1" y2="104.2" strokeWidth="1.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="250" y1="232" x2="302.2" y2="250" strokeWidth="1.8" markerEnd="url(#G161-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="302.2" y1="250" x2="226.6" y2="142" strokeWidth="3" markerEnd="url(#G161-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <circle cx="302.2" cy="250" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="226.6" cy="142" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="314.2" y="270" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">P(1, 2, 0)</text>
            <text x="216.6" y="136" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Q(3, 1, 4)</text>
            <text x="272.4" y="200" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-green-600 dark:fill-green-400">d</text>
            <text x="300" y="40" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x = (1 + 2t, 2 − t, 4t)</text>
            <text x="300" y="62" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x − 1)/2 = (y − 2)/(−1) = z/4</text>
        </svg>
    );
}

export function Fig1_6_2() {
    return (
        <svg viewBox="0 0 460 300" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="平面の法線ベクトルと、点と平面の距離">
            <defs>
                <marker id="G162-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
            </defs>
            <path d="M 62.6 272.2 L 246.6 272.2 L 317.4 207.8 L 133.4 207.8 Z" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <line x1="166.1" y1="249.2" x2="239" y2="145.7" strokeWidth="1.3" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="166.1" y1="249.2" x2="166.1" y2="184.8" strokeWidth="2.6" markerEnd="url(#G162-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="239" y1="145.7" x2="239" y2="233.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="166.1" cy="249.2" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="239" cy="145.7" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="239" cy="233.1" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <path d="M 239 217 L 252.8 217 L 252.8 233.1" strokeWidth="1.1" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="174.1" y="265.2" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="249" y="141.7" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="229" y="249.1" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">H</text>
            <text x="174.1" y="188.8" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">n</text>
            <text x="247" y="207.4" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">d</text>
            <text x="240.6" y="290.2" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">平面 n·x = c</text>
            <text x="20" y="36" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">d = |n·(P − A)| / ‖n‖</text>
            <text x="20" y="58" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">（AP を n 方向へ射影した長さ）</text>
        </svg>
    );
}

export function Fig3_4_1() {
    return (
        <svg viewBox="0 0 600 250" className="w-full max-w-[600px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="2元連立1次方程式の解：2直線の交わり方">
            <path d="M 18 185 L 188 185 L 188 15 L 18 15 Z" strokeWidth="1" fill="none" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="18" y1="100" x2="188" y2="100" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="103" y1="185" x2="103" y2="15" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="18" y1="159.5" x2="188" y2="40.5" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="18" y1="36.2" x2="188" y2="138.2" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="112.8" cy="93.1" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="103" y="209" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">一意解：1点で交わる</text>
            <path d="M 213 185 L 383 185 L 383 15 L 213 15 Z" strokeWidth="1" fill="none" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="213" y1="100" x2="383" y2="100" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="298" y1="185" x2="298" y2="15" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="213" y1="151" x2="383" y2="57.5" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="213" y1="108.5" x2="383" y2="15" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="298" y="209" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">解なし：平行</text>
            <path d="M 408 185 L 578 185 L 578 15 L 408 15 Z" strokeWidth="1" fill="none" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="408" y1="100" x2="578" y2="100" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="493" y1="185" x2="493" y2="15" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="408" y1="142.5" x2="578" y2="40.5" strokeWidth="3.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="408" y1="142.5" x2="578" y2="40.5" strokeWidth="1.6" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="493" y="209" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">不定：一致する</text>
        </svg>
    );
}

export function Fig4_1_1() {
    return (
        <svg viewBox="0 0 430 330" className="w-full max-w-[430px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="2次の行列式の符号つき面積：列ベクトルが張る平行四辺形">
            <defs>
                <marker id="G411-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G411-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="G411-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="67.5" y1="307.5" x2="67.5" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="152.5" y1="307.5" x2="152.5" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="237.5" y1="307.5" x2="237.5" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="322.5" y1="307.5" x2="322.5" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="265" x2="390.5" y2="265" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="180" x2="390.5" y2="180" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="95" x2="390.5" y2="95" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="10" x2="390.5" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="265" x2="400.5" y2="265" strokeWidth="1.3" markerEnd="url(#G411-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="67.5" y1="307.5" x2="67.5" y2="2" strokeWidth="1.3" markerEnd="url(#G411-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="402.5" y="283" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="57.5" y="6" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <path d="M 67.5 265 L 271.5 214 L 331 52.5 L 127 103.5 Z" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <line x1="67.5" y1="265" x2="271.5" y2="214" strokeWidth="2.4" markerEnd="url(#G411-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="67.5" y1="265" x2="127" y2="103.5" strokeWidth="2.4" markerEnd="url(#G411-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 125.2 250.6 L 124.5 247.8 L 123.5 245 L 122.5 242.3 L 121.3 239.7 L 120 237.1 L 118.6 234.6 L 117.1 232.1 L 115.4 229.7 L 113.7 227.5 L 111.8 225.3 L 109.8 223.2 L 107.7 221.1 L 105.5 219.2 L 103.3 217.4 L 100.9 215.8 L 98.5 214.2 L 96 212.8 L 93.4 211.4 L 90.8 210.2 L 88.1 209.2" strokeWidth="1.8" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <text x="279.5" y="218" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="119" y="99.5" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">b</text>
            <text x="195" y="167.2" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-amber-600 dark:fill-amber-400">S</text>
            <text x="93" y="282" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">det(a b) = ±S</text>
            <text x="229" y="282" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">a から b へ反時計回りなら +</text>
        </svg>
    );
}

export function Fig4_2_1() {
    return (
        <svg viewBox="0 0 520 270" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="サラスの方法：実線の積を足し、点線の積を引く">
            <line x1="42" y1="31" x2="42" y2="179" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="222" y1="31" x2="222" y2="179" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="58" y1="41" x2="206" y2="169" strokeWidth="1.3" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="120" y1="41" x2="268" y2="169" strokeWidth="1.3" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="182" y1="41" x2="330" y2="169" strokeWidth="1.3" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="58" y1="169" x2="206" y2="41" strokeWidth="1.3" strokeDasharray="5 3" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="120" y1="169" x2="268" y2="41" strokeWidth="1.3" strokeDasharray="5 3" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="182" y1="169" x2="330" y2="41" strokeWidth="1.3" strokeDasharray="5 3" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="70" y="60" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a<tspan fontSize="10" dy="4">11</tspan></text>
            <text x="70" y="110" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a<tspan fontSize="10" dy="4">21</tspan></text>
            <text x="70" y="160" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a<tspan fontSize="10" dy="4">31</tspan></text>
            <text x="132" y="60" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a<tspan fontSize="10" dy="4">12</tspan></text>
            <text x="132" y="110" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a<tspan fontSize="10" dy="4">22</tspan></text>
            <text x="132" y="160" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a<tspan fontSize="10" dy="4">32</tspan></text>
            <text x="194" y="60" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a<tspan fontSize="10" dy="4">13</tspan></text>
            <text x="194" y="110" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a<tspan fontSize="10" dy="4">23</tspan></text>
            <text x="194" y="160" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a<tspan fontSize="10" dy="4">33</tspan></text>
            <text x="256" y="60" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">a<tspan fontSize="10" dy="4">11</tspan></text>
            <text x="256" y="110" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">a<tspan fontSize="10" dy="4">21</tspan></text>
            <text x="256" y="160" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">a<tspan fontSize="10" dy="4">31</tspan></text>
            <text x="318" y="60" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">a<tspan fontSize="10" dy="4">12</tspan></text>
            <text x="318" y="110" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">a<tspan fontSize="10" dy="4">22</tspan></text>
            <text x="318" y="160" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">a<tspan fontSize="10" dy="4">32</tspan></text>
            <text x="380" y="85" fontSize="22" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-red-600 dark:fill-red-400">+</text>
            <text x="380" y="117" fontSize="22" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">−</text>
            <text x="410" y="85" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">右下がり</text>
            <text x="410" y="117" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">右上がり</text>
            <text x="270" y="235" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3列目までを囲み、左の2列を右に書き足して、斜めに積をとる</text>
        </svg>
    );
}

export function Fig6_1_1() {
    return (
        <svg viewBox="0 0 580 230" className="w-full max-w-[580px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="行列 A = diag(3, 1) による単位円の像：固有ベクトルの向きは変わらない">
            <defs>
                <marker id="G611-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G611-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="G611-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="G611-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="30" y1="92" x2="182" y2="92" strokeWidth="1.3" markerEnd="url(#G611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="102" y1="164" x2="102" y2="12" strokeWidth="1.3" markerEnd="url(#G611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="230" y1="92" x2="574" y2="92" strokeWidth="1.3" markerEnd="url(#G611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="398" y1="164" x2="398" y2="12" strokeWidth="1.3" markerEnd="url(#G611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="186" y="108" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="578" y="108" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <path d="M 150 92 L 149.9 88.7 L 149.5 85.3 L 149 82 L 148.1 78.8 L 147.1 75.6 L 145.9 72.5 L 144.4 69.5 L 142.7 66.6 L 140.8 63.8 L 138.8 61.1 L 136.5 58.7 L 134.1 56.3 L 131.6 54.2 L 128.8 52.2 L 126 50.4 L 123 48.9 L 120 47.5 L 116.8 46.3 L 113.6 45.4 L 110.3 44.7 L 107 44.3 L 103.7 44 L 100.3 44 L 97 44.3 L 93.7 44.7 L 90.4 45.4 L 87.2 46.3 L 84 47.5 L 81 48.9 L 78 50.4 L 75.2 52.2 L 72.4 54.2 L 69.9 56.3 L 67.5 58.7 L 65.2 61.1 L 63.2 63.8 L 61.3 66.6 L 59.6 69.5 L 58.1 72.5 L 56.9 75.6 L 55.9 78.8 L 55 82 L 54.5 85.3 L 54.1 88.7 L 54 92 L 54.1 95.3 L 54.5 98.7 L 55 102 L 55.9 105.2 L 56.9 108.4 L 58.1 111.5 L 59.6 114.5 L 61.3 117.4 L 63.2 120.2 L 65.2 122.9 L 67.5 125.3 L 69.9 127.7 L 72.4 129.8 L 75.2 131.8 L 78 133.6 L 81 135.1 L 84 136.5 L 87.2 137.7 L 90.4 138.6 L 93.7 139.3 L 97 139.7 L 100.3 140 L 103.7 140 L 107 139.7 L 110.3 139.3 L 113.6 138.6 L 116.8 137.7 L 120 136.5 L 123 135.1 L 126 133.6 L 128.8 131.8 L 131.6 129.8 L 134.1 127.7 L 136.5 125.3 L 138.8 122.9 L 140.8 120.2 L 142.7 117.4 L 144.4 114.5 L 145.9 111.5 L 147.1 108.4 L 148.1 105.2 L 149 102 L 149.5 98.7 L 149.9 95.3 L 150 92" strokeWidth="1.6" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 542 92 L 541.6 88.7 L 540.6 85.3 L 538.9 82 L 536.4 78.8 L 533.3 75.6 L 529.6 72.5 L 525.1 69.5 L 520.1 66.6 L 514.5 63.8 L 508.3 61.1 L 501.6 58.7 L 494.4 56.3 L 486.7 54.2 L 478.5 52.2 L 470 50.4 L 461.1 48.9 L 451.9 47.5 L 442.5 46.3 L 432.8 45.4 L 423 44.7 L 413.1 44.3 L 403 44 L 393 44 L 382.9 44.3 L 373 44.7 L 363.2 45.4 L 353.5 46.3 L 344.1 47.5 L 334.9 48.9 L 326 50.4 L 317.5 52.2 L 309.3 54.2 L 301.6 56.3 L 294.4 58.7 L 287.7 61.1 L 281.5 63.8 L 275.9 66.6 L 270.9 69.5 L 266.4 72.5 L 262.7 75.6 L 259.6 78.8 L 257.1 82 L 255.4 85.3 L 254.4 88.7 L 254 92 L 254.4 95.3 L 255.4 98.7 L 257.1 102 L 259.6 105.2 L 262.7 108.4 L 266.4 111.5 L 270.9 114.5 L 275.9 117.4 L 281.5 120.2 L 287.7 122.9 L 294.4 125.3 L 301.6 127.7 L 309.3 129.8 L 317.5 131.8 L 326 133.6 L 334.9 135.1 L 344.1 136.5 L 353.5 137.7 L 363.2 138.6 L 373 139.3 L 382.9 139.7 L 393 140 L 403 140 L 413.1 139.7 L 423 139.3 L 432.8 138.6 L 442.5 137.7 L 451.9 136.5 L 461.1 135.1 L 470 133.6 L 478.5 131.8 L 486.7 129.8 L 494.4 127.7 L 501.6 125.3 L 508.3 122.9 L 514.5 120.2 L 520.1 117.4 L 525.1 114.5 L 529.6 111.5 L 533.3 108.4 L 536.4 105.2 L 538.9 102 L 540.6 98.7 L 541.6 95.3 L 542 92" strokeWidth="1.6" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="102" y1="92" x2="150" y2="92" strokeWidth="2.6" markerEnd="url(#G611-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="102" y1="92" x2="102" y2="44" strokeWidth="2.6" markerEnd="url(#G611-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="102" y1="92" x2="135.9" y2="58.1" strokeWidth="2.6" markerEnd="url(#G611-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="398" y1="92" x2="542" y2="92" strokeWidth="2.6" markerEnd="url(#G611-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="398" y1="92" x2="398" y2="44" strokeWidth="2.6" markerEnd="url(#G611-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="398" y1="92" x2="499.8" y2="58.1" strokeWidth="2.6" markerEnd="url(#G611-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="156" y="108" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">e₁</text>
            <text x="110" y="56" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-green-600 dark:fill-green-400">e₂</text>
            <text x="139.9" y="52.1" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">u</text>
            <text x="536" y="110" fontSize="13" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">Ae₁ = 3e₁</text>
            <text x="406" y="56" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-green-600 dark:fill-green-400">Ae₂ = e₂</text>
            <text x="503.8" y="52.1" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">Au</text>
            <line x1="196" y1="95" x2="218" y2="95" strokeWidth="1.8" markerEnd="url(#G611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="204" y="84" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="102" y="190" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">単位円</text>
            <text x="418" y="190" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">像（楕円）</text>
        </svg>
    );
}

export function Fig1_1_1() {
    return (
        <svg viewBox="0 0 400 280" className="w-full max-w-[400px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="R² の点・ベクトル a = (3, 2) と、その成分">
            <defs>
                <marker id="G111-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G111-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="75.4" y1="276.4" x2="75.4" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="147.4" y1="276.4" x2="147.4" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="219.4" y1="276.4" x2="219.4" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="291.4" y1="276.4" x2="291.4" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="363.4" y1="276.4" x2="363.4" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="226" x2="385" y2="226" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="154" x2="385" y2="154" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="82" x2="385" y2="82" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="10" x2="385" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="226" x2="395" y2="226" strokeWidth="1.3" markerEnd="url(#G111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="75.4" y1="276.4" x2="75.4" y2="2" strokeWidth="1.3" markerEnd="url(#G111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="397" y="244" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="65.4" y="6" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <line x1="291.4" y1="226" x2="291.4" y2="82" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="75.4" y1="82" x2="291.4" y2="82" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="75.4" y1="226" x2="291.4" y2="226" strokeWidth="2" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="75.4" y1="226" x2="75.4" y2="82" strokeWidth="2" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="75.4" y1="226" x2="291.4" y2="82" strokeWidth="2.4" markerEnd="url(#G111-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="75.4" cy="226" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="65.4" y="242" fontSize="13" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">O</text>
            <text x="147.4" y="243" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <text x="219.4" y="243" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <text x="291.4" y="243" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <text x="67.4" y="158" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <text x="67.4" y="86" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <text x="299.4" y="76" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">(3, 2)</text>
            <text x="175.4" y="146" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="183.4" y="260" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-amber-600 dark:fill-amber-400">a₁ = 3</text>
            <text x="83.4" y="134" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-amber-600 dark:fill-amber-400">a₂ = 2</text>
        </svg>
    );
}

export function Fig1_2_1() {
    return (
        <svg viewBox="0 0 480 300" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ベクトルの和：平行四辺形の対角線">
            <defs>
                <marker id="G121-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G121-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="G121-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="G121-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="73" y1="330" x2="73" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="153" y1="330" x2="153" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="233" y1="330" x2="233" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="313" y1="330" x2="313" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="393" y1="330" x2="393" y2="10" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="282" x2="457" y2="282" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="202" x2="457" y2="202" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="122" x2="457" y2="122" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="42" x2="457" y2="42" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="25" y1="282" x2="467" y2="282" strokeWidth="1.3" markerEnd="url(#G121-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="73" y1="330" x2="73" y2="2" strokeWidth="1.3" markerEnd="url(#G121-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="469" y="300" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="63" y="6" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <line x1="233" y1="122" x2="393" y2="42" strokeWidth="1.4" strokeDasharray="5 4" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="233" y1="202" x2="393" y2="42" strokeWidth="1.4" strokeDasharray="5 4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="73" y1="282" x2="233" y2="122" strokeWidth="2.4" markerEnd="url(#G121-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="73" y1="282" x2="233" y2="202" strokeWidth="2.4" markerEnd="url(#G121-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="73" y1="282" x2="393" y2="42" strokeWidth="3" markerEnd="url(#G121-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="73" cy="282" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="65" y="298" fontSize="13" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">O</text>
            <text x="145" y="196" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="153" y="262" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-green-600 dark:fill-green-400">b</text>
            <text x="227" y="150" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">a + b</text>
            <text x="227" y="114" fontSize="13" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">(2, 2)</text>
            <text x="241" y="220" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">(2, 1)</text>
            <text x="401" y="38" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">(4, 3)</text>
        </svg>
    );
}

export function Fig1_2_2() {
    return (
        <svg viewBox="0 0 440 200" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="スカラー倍：伸ばす、縮める、逆向きにする">
            <defs>
                <marker id="G122-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G122-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="G122-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="G122-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="25" y1="90" x2="377" y2="90" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="137" y1="46" x2="297" y2="46" strokeWidth="2.4" markerEnd="url(#G122-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="217" y="38" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">2a</text>
            <line x1="137" y1="90" x2="217" y2="90" strokeWidth="2.4" markerEnd="url(#G122-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="177" y="82" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">a</text>
            <line x1="137" y1="134" x2="177" y2="134" strokeWidth="2.4" markerEnd="url(#G122-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="157" y="126" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-green-600 dark:fill-green-400">½a</text>
            <line x1="137" y1="170" x2="57" y2="170" strokeWidth="2.4" markerEnd="url(#G122-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="97" y="162" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">−a</text>
            <circle cx="137" cy="90" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="137" y1="18" x2="137" y2="186" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="143" y="20" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">O</text>
        </svg>
    );
}

export function Fig1_4_1() {
    return (
        <svg viewBox="0 0 420 230" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="三角不等式：2辺の和は残りの1辺以上">
            <defs>
                <marker id="G141-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="G141-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="G141-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 50 190 L 180 40 L 390 190 Z" strokeWidth="1" fill="none" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="50" y1="190" x2="180" y2="40" strokeWidth="2.4" markerEnd="url(#G141-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="180" y1="40" x2="390" y2="190" strokeWidth="2.4" markerEnd="url(#G141-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="50" y1="190" x2="390" y2="190" strokeWidth="3" markerEnd="url(#G141-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="50" cy="190" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="180" cy="40" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="390" cy="190" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="100" y="100" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">a</text>
            <text x="300" y="100" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-green-600 dark:fill-green-400">b</text>
            <text x="220" y="214" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">a + b</text>
            <text x="42" y="206" fontSize="13" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">O</text>
        </svg>
    );
}
