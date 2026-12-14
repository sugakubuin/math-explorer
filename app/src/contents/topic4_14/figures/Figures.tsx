// 多重線形代数学II の図
// scratchpad の生成スクリプトから出力したもの。

export function Fig4141() {
    return (
        <svg viewBox="0 0 340 190" className="w-full max-w-[340px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="対称代数の普遍性の図式">
            <defs>
                <marker id="f414a-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f414a-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="f414a-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="60" y="50" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">V</text>
            <text x="270" y="50" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">S(V)</text>
            <text x="270" y="160" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <line x1="80" y1="45" x2="240" y2="45" strokeWidth="1.4" markerEnd="url(#f414a-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="77.7" y1="54.3" x2="252.3" y2="145.7" strokeWidth="1.4" markerEnd="url(#f414a-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="270" y1="65" x2="270" y2="135" strokeWidth="1.4" strokeDasharray="6 4" markerEnd="url(#f414a-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="160" y="35" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">ι</text>
            <text x="150" y="118" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">f</text>
            <text x="286" y="104" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">F</text>
        </svg>
    );
}

export function Fig4142() {
    return (
        <svg viewBox="0 0 400 240" className="w-full max-w-[400px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="3次の単項式を三角形に並べた図">
            <rect x="162" y="16" width="76" height="36" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="200" y="39" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁³</text>
            <rect x="116" y="74" width="76" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="154" y="97" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁²e₂</text>
            <rect x="208" y="74" width="76" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="246" y="97" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁²e₃</text>
            <rect x="70" y="132" width="76" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="108" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁e₂²</text>
            <rect x="162" y="132" width="76" height="36" strokeWidth="1.2" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="200" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁e₂e₃</text>
            <rect x="254" y="132" width="76" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="292" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁e₃²</text>
            <rect x="24" y="190" width="76" height="36" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="62" y="213" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₂³</text>
            <rect x="116" y="190" width="76" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="154" y="213" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₂²e₃</text>
            <rect x="208" y="190" width="76" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="246" y="213" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₂e₃²</text>
            <rect x="300" y="190" width="76" height="36" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="338" y="213" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₃³</text>
        </svg>
    );
}

export function Fig4143() {
    return (
        <svg viewBox="0 0 420 200" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="対称冪と外積の基底に対応する添字の組">
            <text x="36" y="62" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">i=1</text>
            <text x="70" y="32" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">j=1</text>
            <rect x="52" y="42" width="36" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="70" y="65" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">11</text>
            <rect x="92" y="42" width="36" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="110" y="65" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">12</text>
            <rect x="132" y="42" width="36" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="150" y="65" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">13</text>
            <text x="36" y="102" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">i=2</text>
            <text x="110" y="32" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">j=2</text>
            <rect x="52" y="82" width="36" height="36" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <rect x="92" y="82" width="36" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="110" y="105" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">22</text>
            <rect x="132" y="82" width="36" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="150" y="105" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">23</text>
            <text x="36" y="142" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">i=3</text>
            <text x="150" y="32" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">j=3</text>
            <rect x="52" y="122" width="36" height="36" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <rect x="92" y="122" width="36" height="36" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <rect x="132" y="122" width="36" height="36" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="150" y="145" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">33</text>
            <text x="110" y="186" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">i ≤ j：6個</text>
            <text x="246" y="62" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">i=1</text>
            <text x="280" y="32" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">j=1</text>
            <rect x="262" y="42" width="36" height="36" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <rect x="302" y="42" width="36" height="36" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="320" y="65" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">12</text>
            <rect x="342" y="42" width="36" height="36" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="360" y="65" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">13</text>
            <text x="246" y="102" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">i=2</text>
            <text x="320" y="32" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">j=2</text>
            <rect x="262" y="82" width="36" height="36" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <rect x="302" y="82" width="36" height="36" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <rect x="342" y="82" width="36" height="36" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="360" y="105" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">23</text>
            <text x="246" y="142" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">i=3</text>
            <text x="360" y="32" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">j=3</text>
            <rect x="262" y="122" width="36" height="36" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <rect x="302" y="122" width="36" height="36" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <rect x="342" y="122" width="36" height="36" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <text x="320" y="186" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">i &lt; j：3個</text>
        </svg>
    );
}

export function Fig4144() {
    return (
        <svg viewBox="0 0 440 230" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="次元が3のクリフォード代数のフィルトレーション">
            <text x="70" y="22" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">Λ の 0 次</text>
            <rect x="36" y="34" width="68" height="24" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="70" y="51" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="170" y="22" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">Λ の 1 次</text>
            <rect x="136" y="34" width="68" height="24" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="170" y="51" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁</text>
            <rect x="136" y="64" width="68" height="24" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="170" y="81" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₂</text>
            <rect x="136" y="94" width="68" height="24" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="170" y="111" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₃</text>
            <text x="270" y="22" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">Λ の 2 次</text>
            <rect x="236" y="34" width="68" height="24" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="270" y="51" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁e₂</text>
            <rect x="236" y="64" width="68" height="24" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="270" y="81" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁e₃</text>
            <rect x="236" y="94" width="68" height="24" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="270" y="111" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₂e₃</text>
            <text x="370" y="22" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">Λ の 3 次</text>
            <rect x="336" y="34" width="68" height="24" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="370" y="51" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁e₂e₃</text>
            <line x1="36" y1="140" x2="108" y2="140" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="36" y1="135" x2="36" y2="145" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="108" y1="135" x2="108" y2="145" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <text x="114" y="145" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">F₀（1次元）</text>
            <line x1="36" y1="162" x2="208" y2="162" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="36" y1="157" x2="36" y2="167" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="208" y1="157" x2="208" y2="167" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <text x="214" y="167" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">F₁（4次元）</text>
            <line x1="36" y1="184" x2="308" y2="184" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="36" y1="179" x2="36" y2="189" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="308" y1="179" x2="308" y2="189" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <text x="314" y="189" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">F₂（7次元）</text>
            <line x1="36" y1="206" x2="408" y2="206" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="36" y1="201" x2="36" y2="211" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="408" y1="201" x2="408" y2="211" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <text x="406" y="224" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">F₃（8次元）</text>
        </svg>
    );
}

export function Fig4145() {
    return (
        <svg viewBox="0 0 420 340" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="実クリフォード代数の型が8を周期として並ぶ図">
            <defs>
                <marker id="f414e-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <ellipse cx="210" cy="170" rx="105" ry="105" strokeWidth="1.2" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="210" cy="65" rx="17" ry="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="70" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="210" y="32" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ℝ</text>
            <ellipse cx="284.2" cy="95.8" rx="17" ry="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="284.2" y="100.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="316.8" y="73.9" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ℂ</text>
            <ellipse cx="315" cy="170" rx="17" ry="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="315" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="361" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ℍ</text>
            <ellipse cx="284.2" cy="244.2" rx="17" ry="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="284.2" y="249.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="316.8" y="276.1" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ℍ²</text>
            <ellipse cx="210" cy="275" rx="17" ry="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="280" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="210" y="318" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">M₂(ℍ)</text>
            <ellipse cx="135.8" cy="244.2" rx="17" ry="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="135.8" y="249.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="103.2" y="276.1" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">M₄(ℂ)</text>
            <ellipse cx="105" cy="170" rx="17" ry="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="105" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <text x="59" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">M₈(ℝ)</text>
            <ellipse cx="135.8" cy="95.8" rx="17" ry="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="135.8" y="100.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <text x="103.2" y="73.9" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">M₈(ℝ)²</text>
            <path d="M 221.9 111.2 L 225.1 111.9 L 228.3 112.9 L 231.4 114 L 234.5 115.2 L 237.4 116.6 L 240.3 118.2 L 243.1 120 L 245.8 121.9 L 248.4 123.9 L 250.9 126.1 L 253.2 128.4 L 255.5 130.9 L 257.6 133.4 L 259.5 136.1 L 261.3 138.9 L 262.9 141.7 L 264.4 144.7 L 265.7 147.7 L 266.8 150.8 L 267.8 154 L 268.6 157.2 L 269.2 160.4 L 269.7 163.7 L 269.9 167 L 270 170.3 L 269.9 173.6 L 269.6 176.8 L 269.1 180.1 L 268.5 183.3 L 267.7 186.5 L 266.7 189.7 L 265.5 192.8 L 264.2 195.8 L 262.7 198.7 L 261 201.6 L 259.2 204.3 L 257.2 207 L 255.1 209.5 L 252.9 211.9" strokeWidth="1.6" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="252.9" y1="211.9" x2="238.7" y2="225.7" strokeWidth="1.4" markerEnd="url(#f414e-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="210" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">n mod 8</text>
        </svg>
    );
}

export function Fig4146() {
    return (
        <svg viewBox="0 0 480 230" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="鏡映と、2回の鏡映が回転になることを示す図">
            <defs>
                <marker id="f414f-arrA" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-amber-600 dark:fill-amber-400" /></marker>
                <marker id="f414f-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f414f-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="f414f-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="141.5" y1="226.5" x2="78.5" y2="53.5" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="62" y="40" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">v に直交</text>
            <line x1="110" y1="140" x2="153.2" y2="124.3" strokeWidth="2" markerEnd="url(#f414f-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="166.4" y="123.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v</text>
            <line x1="110" y1="140" x2="151.3" y2="62.3" strokeWidth="2" markerEnd="url(#f414f-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="157.9" y="53.9" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">x</text>
            <line x1="110" y1="140" x2="28.4" y2="107" strokeWidth="2" markerEnd="url(#f414f-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="11.7" y="104.3" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">rᵥx</text>
            <line x1="151.3" y1="62.3" x2="28.4" y2="107" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="230" y1="160" x2="450" y2="160" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="262.2" y1="237.8" x2="417.8" y2="82.2" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="455" y="176" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ℓ₁</text>
            <text x="425" y="74" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ℓ₂</text>
            <line x1="340" y1="160" x2="435.1" y2="129.1" strokeWidth="2" markerEnd="url(#f414f-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="448.4" y="128.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">x</text>
            <line x1="340" y1="160" x2="435.1" y2="190.9" strokeWidth="2" markerEnd="url(#f414f-arrA)" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="452.2" y="200.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">r₁x</text>
            <line x1="340" y1="160" x2="309.1" y2="64.9" strokeWidth="2" markerEnd="url(#f414f-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="303.5" y="51.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">r₂r₁x</text>
            <path d="M 378 160 L 378 159 L 377.9 158 L 377.9 157 L 377.8 156 L 377.7 155 L 377.5 154.1 L 377.4 153.1 L 377.2 152.1 L 377 151.1 L 376.7 150.2 L 376.4 149.2 L 376.1 148.3 L 375.8 147.3 L 375.5 146.4 L 375.1 145.5 L 374.7 144.5 L 374.3 143.6 L 373.9 142.7 L 373.4 141.9 L 372.9 141 L 372.4 140.1 L 371.9 139.3 L 371.3 138.5 L 370.7 137.7 L 370.1 136.9 L 369.5 136.1 L 368.9 135.3 L 368.2 134.6 L 367.6 133.8 L 366.9 133.1" strokeWidth="1.3" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="390" y="146" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">θ</text>
            <path d="M 399 140.8 L 397.9 137.8 L 396.6 134.8 L 395.2 131.9 L 393.7 129 L 392 126.2 L 390.2 123.6 L 388.2 121 L 386.1 118.5 L 383.8 116.2 L 381.5 113.9 L 379 111.8 L 376.4 109.8 L 373.8 108 L 371 106.3 L 368.1 104.8 L 365.2 103.4 L 362.2 102.1 L 359.2 101 L 356 100.1 L 352.9 99.4 L 349.7 98.8 L 346.5 98.3 L 343.2 98.1 L 340 98 L 336.8 98.1 L 333.5 98.3 L 330.3 98.8 L 327.1 99.4 L 324 100.1 L 320.8 101" strokeWidth="1.3" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="366" y="90" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2θ</text>
        </svg>
    );
}

export function Fig4147() {
    return (
        <svg viewBox="0 0 460 230" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="スピン群の中の道と、対応する回転角">
            <defs>
                <marker id="f414g-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f414g-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="23" y1="115" x2="207" y2="115" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="115" y1="203" x2="115" y2="27" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <ellipse cx="115" cy="115" rx="70" ry="70" strokeWidth="1.2" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="115" y="222" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">γ(t)</text>
            <line x1="253" y1="115" x2="437" y2="115" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="345" y1="203" x2="345" y2="27" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <ellipse cx="345" cy="115" rx="70" ry="70" strokeWidth="1.2" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="345" y="222" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ρ の回転角</text>
            <path d="M 185 115 L 184.6 107.7 L 183.5 100.4 L 181.6 93.4 L 178.9 86.5 L 175.6 80 L 171.6 73.9 L 167 68.2 L 161.8 63 L 156.1 58.4 L 150 54.4 L 143.5 51.1 L 136.6 48.4 L 129.6 46.5 L 122.3 45.4 L 115 45 L 107.7 45.4 L 100.4 46.5 L 93.4 48.4 L 86.5 51.1 L 80 54.4 L 73.9 58.4 L 68.2 63 L 63 68.2 L 58.4 73.9 L 54.4 80 L 51.1 86.5 L 48.4 93.4 L 46.5 100.4 L 45.4 107.7 L 45 115" strokeWidth="1.3" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="115" y1="115" x2="160" y2="61.4" strokeWidth="2" markerEnd="url(#f414g-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="172.9" y="50.1" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">γ(t)</text>
            <path d="M 139 115 L 139 114.3 L 139 113.6 L 138.9 112.9 L 138.8 112.2 L 138.7 111.5 L 138.6 110.8 L 138.5 110.1 L 138.4 109.5 L 138.2 108.8 L 138 108.1 L 137.8 107.5 L 137.6 106.8 L 137.3 106.1 L 137 105.5 L 136.8 104.9 L 136.4 104.2 L 136.1 103.6 L 135.8 103 L 135.4 102.4 L 135.1 101.8 L 134.7 101.2 L 134.3 100.7 L 133.8 100.1 L 133.4 99.6 L 132.9 99 L 132.5 98.5 L 132 98 L 131.5 97.5 L 131 97.1 L 130.4 96.6" strokeWidth="1.3" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="146" y="106" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">t</text>
            <circle cx="185" cy="115" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="45" cy="115" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="196" y="132" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="30" y="132" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">−1</text>
            <text x="138" y="34" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">−e₁e₂</text>
            <ellipse cx="345" cy="115" rx="70" ry="70" strokeWidth="2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="345" y1="115" x2="332.8" y2="46.1" strokeWidth="2" markerEnd="url(#f414g-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="329.7" y="32.3" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">e₁の像</text>
            <path d="M 369 115 L 369 113.6 L 368.8 112.2 L 368.6 110.8 L 368.4 109.5 L 368 108.1 L 367.6 106.8 L 367 105.5 L 366.4 104.2 L 365.8 103 L 365.1 101.8 L 364.3 100.7 L 363.4 99.6 L 362.5 98.5 L 361.5 97.5 L 360.4 96.6 L 359.3 95.7 L 358.2 94.9 L 357 94.2 L 355.8 93.6 L 354.5 93 L 353.2 92.4 L 351.9 92 L 350.5 91.6 L 349.2 91.4 L 347.8 91.2 L 346.4 91 L 345 91 L 343.6 91 L 342.2 91.2 L 340.8 91.4" strokeWidth="1.3" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="373" y="90" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2t</text>
            <circle cx="415" cy="115" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="436" y="132" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₁</text>
        </svg>
    );
}

export function Fig4148() {
    return (
        <svg viewBox="0 0 400 200" className="w-full max-w-[400px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="余結合法則の可換図式">
            <defs>
                <marker id="f414h-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f414h-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <text x="80" y="50" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C</text>
            <text x="300" y="50" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C⊗C</text>
            <text x="80" y="165" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C⊗C</text>
            <text x="300" y="165" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C⊗C⊗C</text>
            <line x1="98" y1="45" x2="266" y2="45" strokeWidth="1.4" markerEnd="url(#f414h-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="80" y1="65" x2="80" y2="140" strokeWidth="1.4" markerEnd="url(#f414h-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="300" y1="65" x2="300" y2="140" strokeWidth="1.4" markerEnd="url(#f414h-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="114" y1="160" x2="250" y2="160" strokeWidth="1.4" markerEnd="url(#f414h-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="180" y="35" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Δ</text>
            <text x="66" y="108" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Δ</text>
            <text x="310" y="108" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Δ⊗id</text>
            <text x="180" y="180" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">id⊗Δ</text>
        </svg>
    );
}

export function Fig4149() {
    return (
        <svg viewBox="0 0 460 220" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="アンチポードの条件の図式">
            <defs>
                <marker id="f414i-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="f414i-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="f414i-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="40" y="115" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">H</text>
            <text x="420" y="115" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">H</text>
            <text x="230" y="115" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">K</text>
            <text x="130" y="45" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">H⊗H</text>
            <text x="330" y="45" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">H⊗H</text>
            <text x="130" y="185" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">H⊗H</text>
            <text x="330" y="185" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">H⊗H</text>
            <line x1="52.6" y1="100.2" x2="111.1" y2="54.7" strokeWidth="1.4" markerEnd="url(#f414i-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="52.6" y1="119.8" x2="111.1" y2="165.3" strokeWidth="1.4" markerEnd="url(#f414i-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="162" y1="40" x2="298" y2="40" strokeWidth="1.4" markerEnd="url(#f414i-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="162" y1="180" x2="298" y2="180" strokeWidth="1.4" markerEnd="url(#f414i-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="348.9" y1="54.7" x2="407.4" y2="100.2" strokeWidth="1.4" markerEnd="url(#f414i-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="348.9" y1="165.3" x2="407.4" y2="119.8" strokeWidth="1.4" markerEnd="url(#f414i-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="56" y1="110" x2="214" y2="110" strokeWidth="1.4" markerEnd="url(#f414i-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="246" y1="110" x2="404" y2="110" strokeWidth="1.4" markerEnd="url(#f414i-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="66" y="68" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Δ</text>
            <text x="66" y="162" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Δ</text>
            <text x="230" y="30" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">S⊗id</text>
            <text x="230" y="200" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">id⊗S</text>
            <text x="394" y="68" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">μ</text>
            <text x="394" y="162" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">μ</text>
            <text x="135" y="101" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ε</text>
            <text x="325" y="101" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">η</text>
        </svg>
    );
}
