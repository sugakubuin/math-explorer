// 最適化理論の図
// scratchpad の生成スクリプトから出力したもの。

export function FigA9a() {
    return (
        <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="生産計画の実行可能領域と目的関数の等高線">
            <defs>
                <marker id="fa9a-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <path d="M 50 260 L 270 260 L 160 121.5 L 50 75.4 Z" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="50" y1="260" x2="380" y2="260" strokeWidth="1.3" markerEnd="url(#fa9a-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="260" x2="50" y2="20" strokeWidth="1.3" markerEnd="url(#fa9a-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="382" y="278" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x1</text>
            <text x="62" y="26" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x2</text>
            <line x1="160" y1="257" x2="160" y2="263" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="160" y="276" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="270" y1="257" x2="270" y2="263" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="270" y="276" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="47" y1="167.7" x2="53" y2="167.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="171.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="47" y1="75.4" x2="53" y2="75.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="79.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <path d="M 86.7 75.4 L 306.7 213.8" strokeWidth="1.6" fill="none" strokeDasharray="6 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="312.9" y="207.8" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">3x₁+4x₂=18</text>
            <path d="M 50 121.5 L 270 260" strokeWidth="1.2" fill="none" strokeDasharray="3 3" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="196" y="209.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">値 12</text>
            <circle cx="160" cy="121.5" r="5" className="fill-red-600 dark:fill-red-400" />
            <text x="150" y="141.5" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(2, 3)</text>
            <circle cx="50" cy="260" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="270" cy="260" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="50" cy="75.4" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="278" y="252" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(4, 0)</text>
            <text x="58" y="67.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(0, 4)</text>
            <text x="110.5" y="204.6" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">実行可能領域</text>
        </svg>
    );
}

export function FigA9b() {
    return (
        <svg viewBox="0 0 400 290" className="w-full max-w-[400px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="単体法がたどる頂点の列">
            <defs>
                <marker id="fa9b-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="fa9b-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 50 250 L 270 250 L 160 117.3 L 50 73.1 Z" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <line x1="50" y1="250" x2="380" y2="250" strokeWidth="1.3" markerEnd="url(#fa9b-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="250" x2="50" y2="20" strokeWidth="1.3" markerEnd="url(#fa9b-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="382" y="268" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x1</text>
            <text x="62" y="26" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x2</text>
            <line x1="160" y1="247" x2="160" y2="253" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="160" y="266" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="270" y1="247" x2="270" y2="253" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="270" y="266" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="47" y1="161.5" x2="53" y2="161.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="165.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="47" y1="73.1" x2="53" y2="73.1" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="77.1" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="50" y1="250" x2="50" y2="79.7" strokeWidth="2.6" markerEnd="url(#fa9b-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="50" y1="73.1" x2="154.5" y2="114.7" strokeWidth="2.6" markerEnd="url(#fa9b-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="50" cy="250" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="62" y="242" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">①</text>
            <circle cx="50" cy="73.1" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="62" y="67.1" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">②</text>
            <circle cx="160" cy="117.3" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="170" y="109.3" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">③</text>
            <text x="120" y="220" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">値 0 → 16 → 18</text>
            <circle cx="270" cy="250" r="3.5" className="fill-slate-500 dark:fill-slate-400" />
        </svg>
    );
}

export function FigA9c() {
    return (
        <svg viewBox="0 0 360 270" className="w-full max-w-[360px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="n=2, ε=1/4 のクリー・ミンティの立方体と頂点の列">
            <defs>
                <marker id="fa9c-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="fa9c-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 60 225 L 228.8 184 L 228.8 102 L 60 61 Z" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="60" y1="225" x2="330" y2="225" strokeWidth="1.3" markerEnd="url(#fa9c-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="225" x2="60" y2="20" strokeWidth="1.3" markerEnd="url(#fa9c-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="332" y="243" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x1</text>
            <text x="72" y="26" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x2</text>
            <line x1="228.8" y1="222" x2="228.8" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="228.8" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="57" y1="225" x2="63" y2="225" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="229" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="57" y1="184" x2="63" y2="184" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="188" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/4</text>
            <line x1="57" y1="102" x2="63" y2="102" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="106" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3/4</text>
            <line x1="57" y1="61" x2="63" y2="61" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="65" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="66.8" y1="223.3" x2="220" y2="186.1" strokeWidth="2.4" markerEnd="url(#fa9c-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="228.8" y1="177" x2="228.8" y2="111" strokeWidth="2.4" markerEnd="url(#fa9c-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="221.9" y1="100.3" x2="68.7" y2="63.1" strokeWidth="2.4" markerEnd="url(#fa9c-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="60" cy="225" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="228.8" cy="184" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="228.8" cy="102" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="60" cy="61" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="72" y="217" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">①</text>
            <text x="238.8" y="198" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">②</text>
            <text x="238.8" y="98" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">③</text>
            <text x="72" y="53" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">④</text>
            <text x="285.4" y="143" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">x₂ の増加順</text>
        </svg>
    );
}

export function FigA9d() {
    return (
        <svg viewBox="0 0 420 270" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="右辺 b1 に対する最適値 g(b1)">
            <defs>
                <marker id="fa9d-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="225" x2="395" y2="225" strokeWidth="1.3" markerEnd="url(#fa9d-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="225" x2="60" y2="20" strokeWidth="1.3" markerEnd="url(#fa9d-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="397" y="243" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">b1</text>
            <text x="72" y="26" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">g</text>
            <line x1="143.8" y1="222" x2="143.8" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="143.8" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="227.5" y1="222" x2="227.5" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="227.5" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="311.2" y1="222" x2="311.2" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="311.2" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">12</text>
            <line x1="57" y1="137.1" x2="63" y2="137.1" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="141.1" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">12</text>
            <line x1="57" y1="49.3" x2="63" y2="49.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="53.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">24</text>
            <path d="M 60 225 L 143.8 137.1 L 311.2 49.3 L 378.2 49.3" strokeWidth="2.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="143.8" cy="137.1" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="143.8" y1="137.1" x2="143.8" y2="225" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="311.2" cy="49.3" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="311.2" y1="49.3" x2="311.2" y2="225" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="143.8" y1="137.1" x2="60" y2="137.1" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="311.2" y1="49.3" x2="60" y2="49.3" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="87.2" y="206" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">傾き 3</text>
            <text x="233.5" y="115.2" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">傾き 3/2</text>
            <text x="353.1" y="39.3" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">傾き 0</text>
            <circle cx="227.5" cy="93.2" r="4" className="fill-amber-600 dark:fill-amber-400" />
            <text x="219.5" y="85.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">b1=8, g=18</text>
        </svg>
    );
}

export function FigA9e() {
    return (
        <svg viewBox="0 0 380 250" className="w-full max-w-[380px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="絶対値関数の原点での劣勾配">
            <defs>
                <marker id="fa9e-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="40" y1="185.8" x2="360.3" y2="185.8" strokeWidth="1.3" markerEnd="url(#fa9e-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="195" y1="215" x2="195" y2="20" strokeWidth="1.3" markerEnd="url(#fa9e-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="362.3" y="203.8" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="207" y="26" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <line x1="91.7" y1="182.8" x2="91.7" y2="188.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="91.7" y="201.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-2</text>
            <line x1="143.3" y1="182.8" x2="143.3" y2="188.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="143.3" y="201.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-1</text>
            <line x1="246.7" y1="182.8" x2="246.7" y2="188.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="246.7" y="201.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="298.3" y1="182.8" x2="298.3" y2="188.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="298.3" y="201.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <path d="M 40 39.5 L 195 185.8 L 350 39.5" strokeWidth="3" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 65.8 63.9 L 220.8 210.1" strokeWidth="1.6" fill="none" strokeDasharray="5 3" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 60.7 185.8 L 324.2 185.8" strokeWidth="1.6" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <path d="M 169.2 210.1 L 324.2 63.9" strokeWidth="1.6" fill="none" strokeDasharray="5 3" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="195" cy="185.8" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="333.3" y="67.9" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g=1</text>
            <text x="333.3" y="179.8" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">g=0</text>
            <text x="56.7" y="67.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g=−1</text>
            <text x="187.2" y="78.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">∂f(0) = [−1, 1]</text>
        </svg>
    );
}

export function FigA9f() {
    return (
        <svg viewBox="0 0 380 350" className="w-full max-w-[380px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="制約付き最小化の KKT 点での勾配の向き">
            <defs>
                <marker id="fa9f-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="fa9f-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="fa9f-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 244.1 238.2 L 335 238.2 L 335 20 L 116.8 20 L 116.8 110.9 Z" strokeWidth="0.1" className="fill-blue-500/20 stroke-slate-400 dark:stroke-slate-500" />
            <line x1="35" y1="220" x2="335" y2="220" strokeWidth="1.3" markerEnd="url(#fa9f-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="135" y1="320" x2="135" y2="20" strokeWidth="1.3" markerEnd="url(#fa9f-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="337" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x1</text>
            <text x="147" y="26" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x2</text>
            <line x1="225.9" y1="217" x2="225.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="225.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="316.8" y1="217" x2="316.8" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="316.8" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="132" y1="129.1" x2="138" y2="129.1" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="127" y="133.1" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="132" y1="38.2" x2="138" y2="38.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="127" y="42.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <ellipse cx="135" cy="220" rx="36.4" ry="36.4" strokeWidth="1.1" fill="none" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="135" cy="220" rx="64.3" ry="64.3" strokeWidth="1.8" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <ellipse cx="135" cy="220" rx="90.9" ry="90.9" strokeWidth="1.1" fill="none" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 271.4 265.5 L 89.5 83.6" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="180.5" cy="174.5" r="5" className="fill-red-600 dark:fill-red-400" />
            <text x="194.5" y="178.5" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(1/2, 1/2)</text>
            <line x1="180.5" y1="174.5" x2="239.5" y2="115.5" strokeWidth="2.4" markerEnd="url(#fa9f-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="180.5" y1="174.5" x2="125.9" y2="229.1" strokeWidth="2.4" markerEnd="url(#fa9f-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="247.5" y="117.5" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">∇f</text>
            <text x="121.9" y="247.1" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">∇g</text>
            <text x="280.5" y="74.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">実行可能</text>
        </svg>
    );
}

export function FigA9g() {
    return (
        <svg viewBox="0 0 420 262" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="固定ステップ幅の最急降下法の点列（x0=(4,1)）">
            <defs>
                <marker id="fa9g-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="30" y1="115" x2="413.8" y2="115" strokeWidth="1.3" markerEnd="url(#fa9g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="220" y1="210" x2="220" y2="20" strokeWidth="1.3" markerEnd="url(#fa9g-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="415.8" y="133" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x1</text>
            <text x="232" y="26" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x2</text>
            <line x1="68" y1="112" x2="68" y2="118" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="68" y="131" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-4</text>
            <line x1="144" y1="112" x2="144" y2="118" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="144" y="131" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-2</text>
            <line x1="296" y1="112" x2="296" y2="118" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="296" y="131" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="372" y1="112" x2="372" y2="118" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="372" y="131" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="217" y1="191" x2="223" y2="191" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="212" y="195" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-2</text>
            <line x1="217" y1="39" x2="223" y2="39" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="212" y="43" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <ellipse cx="220" cy="115" rx="53.7" ry="26.9" strokeWidth="1.1" fill="none" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="220" cy="115" rx="107.5" ry="53.7" strokeWidth="1.1" fill="none" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="220" cy="115" rx="169.9" ry="85" strokeWidth="1.1" fill="none" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 372 77 L 311.2 137.8 L 274.7 101.3 L 252.8 123.2 L 239.7 110.1 L 231.8 118" strokeWidth="1.8" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="372" cy="77" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="311.2" cy="137.8" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="274.7" cy="101.3" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="252.8" cy="123.2" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="239.7" cy="110.1" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="231.8" cy="118" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <text x="364" y="69" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">x₀</text>
            <text x="315.2" y="155.8" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">x₁</text>
            <text x="276.7" y="93.3" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">x₂</text>
            <text x="215" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ジグザグに最小点へ近づく</text>
        </svg>
    );
}

export function FigA9h() {
    return (
        <svg viewBox="0 0 420 270" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="線形・超線形・二次収束の誤差の比較">
            <defs>
                <marker id="fa9h-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="225" x2="60" y2="20" strokeWidth="1.3" markerEnd="url(#fa9h-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="225" x2="380" y2="225" strokeWidth="1.3" markerEnd="url(#fa9h-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="382" y="243" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">k</text>
            <line x1="60" y1="222" x2="60" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="148.9" y1="222" x2="148.9" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="148.9" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="237.8" y1="222" x2="237.8" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="237.8" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="326.7" y1="222" x2="326.7" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="326.7" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="57" y1="42.8" x2="63" y2="42.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="46.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻¹</text>
            <line x1="57" y1="88.3" x2="63" y2="88.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="92.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻³</text>
            <line x1="57" y1="133.9" x2="63" y2="133.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="137.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻⁵</text>
            <line x1="57" y1="179.4" x2="63" y2="179.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="183.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻⁷</text>
            <path d="M 60 42.8 L 148.9 49.6 L 237.8 56.5 L 326.7 63.3" strokeWidth="2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="60" cy="42.8" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="148.9" cy="49.6" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="237.8" cy="56.5" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="326.7" cy="63.3" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <text x="334.7" y="61.3" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">線形</text>
            <path d="M 60 42.8 L 148.9 49.6 L 237.8 60.5 L 326.7 74.2" strokeWidth="2" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <circle cx="60" cy="42.8" r="3.8" className="fill-green-600 dark:fill-green-400" />
            <circle cx="148.9" cy="49.6" r="3.8" className="fill-green-600 dark:fill-green-400" />
            <circle cx="237.8" cy="60.5" r="3.8" className="fill-green-600 dark:fill-green-400" />
            <circle cx="326.7" cy="74.2" r="3.8" className="fill-green-600 dark:fill-green-400" />
            <text x="334.7" y="90.2" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">超線形</text>
            <path d="M 60 42.8 L 148.9 65.6 L 237.8 111.1 L 326.7 202.2" strokeWidth="2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="60" cy="42.8" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="148.9" cy="65.6" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="237.8" cy="111.1" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="326.7" cy="202.2" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <text x="334.7" y="206.2" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">二次</text>
            <text x="220" y="261" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">誤差 e_k（縦軸は対数目盛り）</text>
        </svg>
    );
}

export function FigA9i() {
    return (
        <svg viewBox="0 0 420 200" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="実行可能領域上の中心路と最適解への収束">
            <defs>
                <marker id="fa9i-arrKG" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-500 dark:fill-slate-400" /></marker>
            </defs>
            <line x1="60" y1="90" x2="360" y2="90" strokeWidth="3.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="60" cy="90" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="360" cy="90" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="60" y="112" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(1, 0)</text>
            <text x="360" y="112" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(0, 1)  最適解</text>
            <circle cx="245.4" cy="90" r="4.8" className="fill-red-600 dark:fill-red-400" />
            <line x1="245.4" y1="84" x2="245.4" y2="64" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <text x="245.4" y="58" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ=1</text>
            <circle cx="333" cy="90" r="4.8" className="fill-red-600 dark:fill-red-400" />
            <line x1="333" y1="84" x2="333" y2="64" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <text x="333" y="58" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ=0.1</text>
            <circle cx="357" cy="90" r="4.8" className="fill-red-600 dark:fill-red-400" />
            <line x1="357" y1="84" x2="357" y2="44" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <text x="357" y="38" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ=0.01</text>
            <text x="210" y="20" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">x(μ) は μ→0 で最適解へ近づく</text>
            <line x1="246" y1="128" x2="354" y2="128" strokeWidth="1.2" markerEnd="url(#fa9i-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="300" y="146" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">μ を小さくする</text>
        </svg>
    );
}

export function FigA9j() {
    return (
        <svg viewBox="0 0 380 290" className="w-full max-w-[380px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="二次錐 Q³ を（‖u‖, t）平面で見た図">
            <defs>
                <marker id="fa9j-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <path d="M 50 260 L 321.9 35 L 50 35 Z" strokeWidth="0.1" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="50" y1="260" x2="340" y2="260" strokeWidth="1.3" markerEnd="url(#fa9j-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="260" x2="50" y2="20" strokeWidth="1.3" markerEnd="url(#fa9j-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="342" y="278" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">‖u‖</text>
            <text x="62" y="26" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <line x1="140.6" y1="257" x2="140.6" y2="263" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="140.6" y="276" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="47" y1="185" x2="53" y2="185" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="189" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="231.2" y1="257" x2="231.2" y2="263" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="231.2" y="276" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="47" y1="110" x2="53" y2="110" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="114" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="321.9" y1="257" x2="321.9" y2="263" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="321.9" y="276" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="47" y1="35" x2="53" y2="35" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="39" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="50" y1="260" x2="330.9" y2="27.5" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="122.5" y="95" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">二次錐（t ≥ ‖u‖）</text>
            <circle cx="276.6" cy="72.5" r="5" className="fill-green-600 dark:fill-green-400" />
            <text x="284.6" y="64.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">(5, (3, 4)) は境界</text>
            <circle cx="114.1" cy="222.5" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="124.1" y="238.5" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(1, (1, 1)) は外</text>
            <circle cx="114.1" cy="185" r="4.5" className="fill-green-600 dark:fill-green-400" />
            <text x="56.8" y="155" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">(2, (1, 1)) は内部</text>
        </svg>
    );
}
