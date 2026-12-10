// 群論I（2-8）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_2_1() {
    return (
        <svg viewBox="0 0 460 305" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="正三角形の対称性：3 本の鏡映軸と、120° の回転">
            <defs>
                <marker id="M121-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
            </defs>
            <line x1="200" y1="28" x2="200" y2="252" strokeWidth="1.2" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="204" y="270.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">τ</text>
            <line x1="297" y1="196" x2="103" y2="84" strokeWidth="1.2" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="95.4" y="82.3" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">στσ</text>
            <line x1="103" y1="196" x2="297" y2="84" strokeWidth="1.2" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="312.6" y="82.3" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">σ</text>
            <path d="M 200 40 L 286.6 190 L 113.4 190 Z" strokeWidth="2.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="200" cy="40" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="200" y="25" fontSize="18" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="286.6" cy="190" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="303.9" y="205" fontSize="18" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="113.4" cy="190" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="96.1" y="205" fontSize="18" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">3</text>
            <path d="M 200 106 L 201.6 106 L 203.2 106.2 L 204.8 106.3 L 206.4 106.6 L 207.9 106.9 L 209.5 107.4 L 211 107.8 L 212.5 108.4 L 214 109 L 215.4 109.7 L 216.8 110.5 L 218.2 111.3 L 219.6 112.2 L 220.8 113.1 L 222.1 114.1 L 223.3 115.2 L 224.4 116.3 L 225.5 117.5 L 226.5 118.7 L 227.5 120 L 228.4 121.3 L 229.3 122.7 L 230 124.1 L 230.8 125.5 L 231.4 127 L 232 128.5 L 232.5 130 L 232.9 131.5 L 233.3 133.1 L 233.6 134.7 L 233.8 136.3 L 233.9 137.9 L 234 139.5 L 234 141.1 L 233.9 142.7 L 233.7 144.3 L 233.5 145.8 L 233.2 147.4 L 232.8 149 L 232.3 150.5" strokeWidth="2.2" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="232.8" y1="149" x2="232.3" y2="150.5" strokeWidth="2.2" markerEnd="url(#M121-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="222" y="178" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">στ</text>
            <text x="20" y="298" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">赤：鏡映 σ=(1 2)、τ=(2 3)、στσ=(1 3)　緑：回転 στ = (1→2→3→1)</text>
        </svg>
    );
}

export function Fig2_2_1() {
    return (
        <svg viewBox="0 0 560 250" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="巡回群の例：Z/6Z = ⟨1⟩ と、(Z/5Z)^× = ⟨2⟩">
            <defs>
                <marker id="M221-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="M221-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="154.7" y1="38.5" x2="198.9" y2="64" strokeWidth="2" markerEnd="url(#M221-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="213.6" y1="89.5" x2="213.6" y2="140.5" strokeWidth="2" markerEnd="url(#M221-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="198.9" y1="166" x2="154.7" y2="191.5" strokeWidth="2" markerEnd="url(#M221-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="125.3" y1="191.5" x2="81.1" y2="166" strokeWidth="2" markerEnd="url(#M221-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="66.4" y1="140.5" x2="66.4" y2="89.5" strokeWidth="2" markerEnd="url(#M221-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="81.1" y1="64" x2="125.3" y2="38.5" strokeWidth="2" markerEnd="url(#M221-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="140" cy="30" r="15" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="140" y="35" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <circle cx="213.6" cy="72.5" r="15" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="213.6" y="77.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="213.6" cy="157.5" r="15" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="213.6" y="162.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="140" cy="200" r="15" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="140" y="205" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="66.4" cy="157.5" r="15" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="66.4" y="162.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="66.4" cy="72.5" r="15" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="66.4" y="77.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="140" y="120" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">+1</text>
            <text x="140" y="232" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z/6Z = ⟨1⟩（1 を足し続ける）</text>
            <line x1="432" y1="42" x2="493" y2="103" strokeWidth="2" markerEnd="url(#M221-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="493" y1="127" x2="432" y2="188" strokeWidth="2" markerEnd="url(#M221-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="408" y1="188" x2="347" y2="127" strokeWidth="2" markerEnd="url(#M221-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="347" y1="103" x2="408" y2="42" strokeWidth="2" markerEnd="url(#M221-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="420" cy="30" r="15" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="420" y="35" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="505" cy="115" r="15" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="505" y="120" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="420" cy="200" r="15" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="420" y="205" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="335" cy="115" r="15" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="335" y="120" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="420" y="120" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">×2</text>
            <text x="420" y="232" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(Z/5Z)^× = ⟨2⟩：1, 2, 4, 3</text>
        </svg>
    );
}

export function Fig3_1_1() {
    return (
        <svg viewBox="0 0 560 270" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="S₃ の H = ⟨(1 2)⟩ による左剰余類（左）と右剰余類（右）：(1 3)H ≠ H(1 3)">
            <text x="180" y="30" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">左剰余類</text>
            <ellipse cx="180" cy="75" rx="85" ry="24" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="88" y="80" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">H</text>
            <text x="150" y="80" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e</text>
            <text x="215" y="80" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 2)</text>
            <ellipse cx="180" cy="137" rx="85" ry="24" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="88" y="142" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">(1 3)H</text>
            <text x="150" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 3)</text>
            <text x="215" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 2 3)</text>
            <ellipse cx="180" cy="199" rx="85" ry="24" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="88" y="204" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(2 3)H</text>
            <text x="150" y="204" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(2 3)</text>
            <text x="215" y="204" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 3 2)</text>
            <text x="440" y="30" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">右剰余類</text>
            <ellipse cx="440" cy="75" rx="85" ry="24" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="348" y="80" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">H</text>
            <text x="410" y="80" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e</text>
            <text x="475" y="80" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 2)</text>
            <ellipse cx="440" cy="137" rx="85" ry="24" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="348" y="142" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">H(1 3)</text>
            <text x="410" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 3)</text>
            <text x="475" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 3 2)</text>
            <ellipse cx="440" cy="199" rx="85" ry="24" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="348" y="204" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">H(2 3)</text>
            <text x="410" y="204" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(2 3)</text>
            <text x="475" y="204" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 2 3)</text>
            <text x="280" y="260" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">(1 3)H = &#123;(1 3), (1 2 3)&#125;、H(1 3) = &#123;(1 3), (1 3 2)&#125; は異なる集合</text>
        </svg>
    );
}

export function Fig3_2_1() {
    return (
        <svg viewBox="0 0 520 190" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ラグランジュの定理：G は、同じ大きさ |H| の剰余類 [G : H] 個に分かれる">
            <rect x="40" y="50" width="88" height="60" strokeWidth="1.4" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="84" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a1H</text>
            <rect x="128" y="50" width="88" height="60" strokeWidth="1.4" className="fill-red-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="172" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a2H</text>
            <rect x="216" y="50" width="88" height="60" strokeWidth="1.4" className="fill-green-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="260" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a3H</text>
            <rect x="304" y="50" width="88" height="60" strokeWidth="1.4" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="348" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a4H</text>
            <rect x="392" y="50" width="88" height="60" strokeWidth="1.4" className="fill-violet-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="436" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">…</text>
            <text x="84" y="38" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">H = a₁H</text>
            <line x1="40" y1="128" x2="480" y2="128" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="122" x2="40" y2="134" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="480" y1="122" x2="480" y2="134" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="260" y="150" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">|G|</text>
            <line x1="494" y1="50" x2="494" y2="110" strokeWidth="1.0" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="260" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">|G| = [G : H] · |H|</text>
        </svg>
    );
}

export function Fig4_2_1() {
    return (
        <svg viewBox="0 0 520 220" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="商群 Z/5Z：整数を 5 で割った余りで同一視する">
            <defs>
                <marker id="M421-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="20" y1="70" x2="440" y2="70" strokeWidth="1.2" markerEnd="url(#M421-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="30" cy="70" r="13" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="30" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">-5</text>
            <circle cx="66" cy="70" r="13" strokeWidth="2.2" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <text x="66" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">-4</text>
            <circle cx="102" cy="70" r="13" strokeWidth="2.2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="102" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">-3</text>
            <circle cx="138" cy="70" r="13" strokeWidth="2.2" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="138" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">-2</text>
            <circle cx="174" cy="70" r="13" strokeWidth="2.2" className="stroke-violet-600 dark:stroke-violet-400 fill-white dark:fill-slate-800" />
            <text x="174" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-violet-600 dark:fill-violet-400">-1</text>
            <circle cx="210" cy="70" r="13" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="210" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0</text>
            <circle cx="246" cy="70" r="13" strokeWidth="2.2" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <text x="246" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">1</text>
            <circle cx="282" cy="70" r="13" strokeWidth="2.2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="282" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <circle cx="318" cy="70" r="13" strokeWidth="2.2" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="318" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">3</text>
            <circle cx="354" cy="70" r="13" strokeWidth="2.2" className="stroke-violet-600 dark:stroke-violet-400 fill-white dark:fill-slate-800" />
            <text x="354" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-violet-600 dark:fill-violet-400">4</text>
            <circle cx="390" cy="70" r="13" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="390" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">5</text>
            <circle cx="426" cy="70" r="13" strokeWidth="2.2" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <text x="426" y="75" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">6</text>
            <text x="235" y="40" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">同じ色は、同じ剰余類（5Z の平行移動）</text>
            <circle cx="140" cy="150" r="14" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="140" y="155" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0</text>
            <circle cx="195" cy="150" r="14" strokeWidth="2.2" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <text x="195" y="155" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">1</text>
            <circle cx="250" cy="150" r="14" strokeWidth="2.2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="250" y="155" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <circle cx="305" cy="150" r="14" strokeWidth="2.2" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="305" y="155" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">3</text>
            <circle cx="360" cy="150" r="14" strokeWidth="2.2" className="stroke-violet-600 dark:stroke-violet-400 fill-white dark:fill-slate-800" />
            <text x="360" y="155" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-violet-600 dark:fill-violet-400">4</text>
            <line x1="235" y1="92" x2="235" y2="128" strokeWidth="2" markerEnd="url(#M421-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="252" y="114" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">π</text>
            <text x="260" y="195" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3̄ + 4̄ = 7̄ = 2̄：演算は剰余類の加法</text>
        </svg>
    );
}

export function Fig5_2_1() {
    return (
        <svg viewBox="0 0 520 250" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="準同型 f の核とファイバー：核は単位元 e′ の逆像で、他のファイバーは核の剰余類">
            <defs>
                <marker id="M521-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="M521-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <ellipse cx="150" cy="120" rx="120" ry="100" strokeWidth="1.4" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="430" cy="120" rx="50" ry="100" strokeWidth="1.4" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="150" y="18" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">G</text>
            <text x="430" y="18" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">G′</text>
            <rect x="60" y="34" width="180" height="34" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="150" y="56" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Ker f</text>
            <circle cx="430" cy="51" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="245" y1="53" x2="420" y2="51" strokeWidth="1.4" markerEnd="url(#M521-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <rect x="60" y="78" width="180" height="34" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="150" y="100" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a1 Ker f</text>
            <circle cx="430" cy="95" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="245" y1="97" x2="420" y2="95" strokeWidth="1.4" markerEnd="url(#M521-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="60" y="122" width="180" height="34" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="150" y="144" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a2 Ker f</text>
            <circle cx="430" cy="139" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="245" y1="141" x2="420" y2="139" strokeWidth="1.4" markerEnd="url(#M521-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="60" y="166" width="180" height="34" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="150" y="188" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a3 Ker f</text>
            <circle cx="430" cy="183" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="245" y1="185" x2="420" y2="183" strokeWidth="1.4" markerEnd="url(#M521-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="440" y="38" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">e′</text>
        </svg>
    );
}

export function Fig6_1_1() {
    return (
        <svg viewBox="0 0 420 230" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="準同型定理：f = ι ∘ f̄ ∘ π、f̄ : G/Ker f → Im f は同型">
            <defs>
                <marker id="M611-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="M611-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="M611-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="60" y="66" fontSize="20" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">G</text>
            <text x="60" y="186" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">G / Ker f</text>
            <text x="330" y="126" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Im f</text>
            <line x1="60" y1="80" x2="60" y2="156" strokeWidth="2" markerEnd="url(#M611-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="40" y="122" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">π</text>
            <line x1="80" y1="62" x2="302" y2="106" strokeWidth="2" markerEnd="url(#M611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="200" y="68" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">f</text>
            <line x1="110" y1="174" x2="302" y2="134" strokeWidth="2" markerEnd="url(#M611-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="210" y="200" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：f̄（同型）</text>
        </svg>
    );
}

export function Fig6_4_1() {
    return (
        <svg viewBox="0 0 520 250" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="対応定理：N を含む G の部分群と、G/N の部分群が 1 対 1 に対応する">
            <defs>
                <marker id="M641-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <text x="100" y="45" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">G</text>
            <text x="100" y="115" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">H</text>
            <text x="100" y="185" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">N</text>
            <line x1="100" y1="54" x2="100" y2="94" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="100" y1="124" x2="100" y2="164" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="400" y="45" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">G/N</text>
            <text x="400" y="115" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">H/N</text>
            <text x="400" y="185" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">N/N = &#123;e&#125;</text>
            <line x1="400" y1="54" x2="400" y2="94" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="400" y1="124" x2="400" y2="164" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="145" y1="40" x2="340" y2="40" strokeWidth="1.6" markerEnd="url(#M641-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="145" y1="40" x2="145" y2="40" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="145" y1="110" x2="340" y2="110" strokeWidth="1.6" markerEnd="url(#M641-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="145" y1="110" x2="145" y2="110" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="145" y1="180" x2="340" y2="180" strokeWidth="1.6" markerEnd="url(#M641-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="145" y1="180" x2="145" y2="180" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="242" y="36" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">H ↦ H/N</text>
            <text x="242" y="214" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">N ⊂ H ⊂ G</text>
        </svg>
    );
}

export function Fig7_1_1() {
    return (
        <svg viewBox="0 0 560 240" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="互いに素な互換 (1 2)(3 4) は、順序を入れ替えても同じ">
            <defs>
                <marker id="M711-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="M711-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="60" y="40" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="60" y="190" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="110" y="40" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="110" y="190" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="160" y="40" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="160" y="190" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="210" y="40" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="210" y="190" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="60" y1="56" x2="110" y2="170" strokeWidth="2" markerEnd="url(#M711-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="110" y1="56" x2="60" y2="170" strokeWidth="2" markerEnd="url(#M711-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="160" y1="56" x2="210" y2="170" strokeWidth="2" markerEnd="url(#M711-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="210" y1="56" x2="160" y2="170" strokeWidth="2" markerEnd="url(#M711-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="135" y="222" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 2)(3 4) = (3 4)(1 2)</text>
            <text x="300" y="70" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1 2) と (1 3) は文字 1 を共有する：</text>
            <text x="300" y="104" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(1 2)(1 3) = (1 3 2)</text>
            <text x="300" y="134" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(1 3)(1 2) = (1 2 3)</text>
            <text x="300" y="168" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">この二つは等しくない（可換でない）</text>
        </svg>
    );
}

export function Fig7_3_1() {
    return (
        <svg viewBox="0 0 580 300" className="w-full max-w-[580px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="正方形（n = 4）の対称：頂点 0, 1, 2, 3 を反時計回りに付ける">
            <defs>
                <marker id="M731-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
            </defs>
            <path d="M 280 45 L 100 45 L 100 225 L 280 225 Z" strokeWidth="2.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="78" y1="247" x2="302" y2="23" strokeWidth="2" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="190" y1="23" x2="190" y2="247" strokeWidth="2" strokeDasharray="5 4" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="80" y1="135" x2="300" y2="135" strokeWidth="1.2" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="78" y1="23" x2="302" y2="247" strokeWidth="1.2" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="294" y="37" fontSize="17" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="86" y="37" fontSize="17" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="86" y="243" fontSize="17" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="294" y="243" fontSize="17" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">3</text>
            <path d="M 225.7 122 L 225.3 120.9 L 224.9 119.9 L 224.4 118.8 L 223.9 117.8 L 223.3 116.8 L 222.8 115.8 L 222.2 114.8 L 221.6 113.9 L 220.9 112.9 L 220.3 112 L 219.5 111.1 L 218.8 110.2 L 218.1 109.4 L 217.3 108.5 L 216.5 107.7 L 215.6 107 L 214.8 106.2 L 213.9 105.5 L 213 104.8 L 212.1 104.1 L 211.2 103.4 L 210.2 102.8 L 209.2 102.2 L 208.2 101.7 L 207.2 101.1 L 206.2 100.6 L 205.2 100.2 L 204.1 99.7 L 203.1 99.3 L 202 98.9 L 200.9 98.6 L 199.8 98.3 L 198.7 98 L 197.6 97.8 L 196.5 97.6 L 195.3 97.4 L 194.2 97.2 L 193.1 97.1 L 191.9 97 L 190.8 97" strokeWidth="2.2" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="191.9" y1="97" x2="190.8" y2="97" strokeWidth="2.2" markerEnd="url(#M731-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="20" y="282" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">緑：r（90° の回転）　赤の破線：s（頂点 0, 2 を通る対角線）　橙の破線：rs</text>
            <text x="330" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">r：0 → 1 → 2 → 3 → 0</text>
            <text x="330" y="118" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">s：1 ↔ 3（0, 2 は固定）</text>
            <text x="330" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">rs(x) = −x + 1：0 ↔ 1、2 ↔ 3</text>
        </svg>
    );
}

export function Fig4_4_1() {
    return (
        <svg viewBox="0 0 480 240" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="可解群 S₃：S₃ ⊃ ⟨(1 2 3)⟩ ⊃ {e}">
            <defs>
                <marker id="M441-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <rect x="100" y="22" width="190" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="195" y="46" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">S₃ = S₃⁽⁰⁾</text>
            <line x1="195" y1="58" x2="195" y2="92" strokeWidth="1.6" markerEnd="url(#M441-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="310" y="80" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">商は Z/2Z（アーベル群）</text>
            <rect x="100" y="92" width="190" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="195" y="116" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⟨(1 2 3)⟩ = S₃⁽¹⁾</text>
            <line x1="195" y1="128" x2="195" y2="162" strokeWidth="1.6" markerEnd="url(#M441-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="310" y="150" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">商は Z/3Z（アーベル群）</text>
            <rect x="100" y="162" width="190" height="36" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="195" y="186" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">&#123;e&#125; = S₃⁽²⁾</text>
        </svg>
    );
}
