// 圏論（3-16）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig5_1_1() {
    return (
        <svg viewBox="0 0 640 250" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="図式の代表的な形：離散圏（A, B）、平行な 2 射 f, g : A → B、A → C ← B、列 X₀ → X₁ → X₂ → ⋯">
            <defs>
                <marker id="D511-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="D511-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <circle cx="55" cy="60" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="55" y="45" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">A</text>
            <circle cx="125" cy="60" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="125" y="45" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="90" y="100" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">離散圏</text>
            <circle cx="260" cy="60" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="360" cy="60" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="260" y="45" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="360" y="45" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">B</text>
            <line x1="268" y1="54" x2="352" y2="54" strokeWidth="1.8" markerEnd="url(#D511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="268" y1="68" x2="352" y2="68" strokeWidth="1.8" markerEnd="url(#D511-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="310" y="46" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">f</text>
            <text x="310" y="88" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">g</text>
            <text x="310" y="120" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">平行な 2 射</text>
            <circle cx="500" cy="40" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="580" cy="90" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="420" cy="90" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="500" y="28" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="420" y="110" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="580" y="110" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">C</text>
            <line x1="508" y1="44" x2="572" y2="84" strokeWidth="1.8" markerEnd="url(#D511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="428" y1="90" x2="572" y2="90" strokeWidth="1.8" markerEnd="url(#D511-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="548" y="58" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">f</text>
            <text x="500" y="84" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">g</text>
            <text x="500" y="140" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">A → C ← B</text>
            <circle cx="90" cy="200" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="90" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X₀</text>
            <line x1="98" y1="200" x2="172" y2="200" strokeWidth="1.8" markerEnd="url(#D511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="180" cy="200" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="180" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X₁</text>
            <line x1="188" y1="200" x2="262" y2="200" strokeWidth="1.8" markerEnd="url(#D511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="270" cy="200" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="270" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X₂</text>
            <line x1="278" y1="200" x2="352" y2="200" strokeWidth="1.8" markerEnd="url(#D511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="360" cy="200" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="360" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X₃</text>
            <line x1="368" y1="200" x2="420" y2="200" strokeWidth="1.8" markerEnd="url(#D511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="440" y="205" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⋯</text>
            <text x="260" y="232" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">順序集合 &#123;0 ≤ 1 ≤ 2 ≤ ⋯&#125; 上の図式</text>
        </svg>
    );
}

export function Fig6_2_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="切り上げ ⌈x⌉（赤）と切り捨て ⌊x⌋（青）：⌈x⌉ ≤ n ⇔ x ≤ n、n ≤ x ⇔ n ≤ ⌊x⌋ より ⌈ ⌉ ⊣ i ⊣ ⌊ ⌋">
            <defs>
                <marker id="D621-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="30" y1="150" x2="308" y2="150" strokeWidth="1.3" markerEnd="url(#D621-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="165" y1="285" x2="165" y2="11" strokeWidth="1.3" markerEnd="url(#D621-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="310" y="168" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="155" y="15" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <line x1="30" y1="285" x2="300" y2="15" strokeWidth="1.4" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="30" y1="285" x2="75" y2="285" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="30" cy="285" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="75" cy="285" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="75" y1="240" x2="120" y2="240" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="75" cy="240" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="120" cy="240" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="120" y1="195" x2="165" y2="195" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="120" cy="195" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="165" cy="195" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="165" y1="150" x2="210" y2="150" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="165" cy="150" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="210" cy="150" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="210" y1="105" x2="255" y2="105" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="210" cy="105" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="255" cy="105" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="255" y1="60" x2="300" y2="60" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="255" cy="60" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="300" cy="60" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="30" y1="240" x2="75" y2="240" strokeWidth="3.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="75" cy="240" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="30" cy="240" r="3.8" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="75" y1="195" x2="120" y2="195" strokeWidth="3.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="120" cy="195" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="75" cy="195" r="3.8" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="120" y1="150" x2="165" y2="150" strokeWidth="3.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="165" cy="150" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="120" cy="150" r="3.8" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="165" y1="105" x2="210" y2="105" strokeWidth="3.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="210" cy="105" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="165" cy="105" r="3.8" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="210" y1="60" x2="255" y2="60" strokeWidth="3.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="255" cy="60" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="210" cy="60" r="3.8" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="255" y1="15" x2="300" y2="15" strokeWidth="3.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="300" cy="15" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="255" cy="15" r="3.8" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="340" y="80" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：y = ⌊x⌋（右に閉じた階段）</text>
            <text x="340" y="104" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：y = ⌈x⌉（左に開いた階段）</text>
            <text x="340" y="128" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">灰の破線：y = x</text>
            <text x="340" y="160" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⌈x⌉ ≤ n ⇔ x ≤ n</text>
            <text x="340" y="184" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">n ≤ x ⇔ n ≤ ⌊x⌋</text>
        </svg>
    );
}

export function Fig5_2_1() {
    return (
        <svg viewBox="0 0 640 240" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="p 進整数環 Z_p = lim Z/pⁿ：還元写像の列 ⋯ → Z/p³ → Z/p² → Z/p と、整合的な剰余の列 (xₙ)（x_{n+1} ≡ xₙ mod pⁿ）">
            <defs>
                <marker id="D524-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="D524-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
            </defs>
            <rect x="35" y="55" width="70" height="30" strokeWidth="1.8" className="fill-slate-500/10 stroke-red-600 dark:stroke-red-400" />
            <text x="70" y="75" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z_p</text>
            <rect x="180" y="155" width="80" height="30" strokeWidth="1.8" className="fill-slate-500/10 stroke-blue-600 dark:stroke-blue-400" />
            <text x="220" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z/p³</text>
            <rect x="320" y="155" width="80" height="30" strokeWidth="1.8" className="fill-slate-500/10 stroke-blue-600 dark:stroke-blue-400" />
            <text x="360" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z/p²</text>
            <rect x="460" y="155" width="80" height="30" strokeWidth="1.8" className="fill-slate-500/10 stroke-blue-600 dark:stroke-blue-400" />
            <text x="500" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z/p</text>
            <line x1="262" y1="170" x2="318" y2="170" strokeWidth="1.8" markerEnd="url(#D524-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="402" y1="170" x2="458" y2="170" strokeWidth="1.8" markerEnd="url(#D524-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="105" y="176" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⋯</text>
            <line x1="125" y1="170" x2="178" y2="170" strokeWidth="1.8" markerEnd="url(#D524-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="100" y1="78" x2="200" y2="156" strokeWidth="1.4" markerEnd="url(#D524-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="100" y1="78" x2="340" y2="156" strokeWidth="1.4" markerEnd="url(#D524-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="100" y1="78" x2="480" y2="156" strokeWidth="1.4" markerEnd="url(#D524-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="290" y="156" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">還元</text>
            <text x="430" y="156" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">還元</text>
            <text x="100" y="28" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：極限（整合的な列の全体）</text>
            <text x="100" y="222" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">緑：Z_p から各 Z/pⁿ への射影</text>
        </svg>
    );
}

export function Fig8_4_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="三角形の周（頂点 v₀, v₁, v₂、辺 e₀₁, e₁₂, e₀₂）：d₁eᵢⱼ = vⱼ − vᵢ。ker d₁ は e₀₁ + e₁₂ − e₀₂ で生成され H₁ ≅ Z">
            <defs>
                <marker id="D841-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="D841-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="120" y1="220" x2="320" y2="220" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="214" y1="220" x2="228" y2="220" strokeWidth="2.4" markerEnd="url(#D841-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="320" y1="220" x2="220" y2="60" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="273.2" y1="145.1" x2="265.8" y2="133.2" strokeWidth="2.4" markerEnd="url(#D841-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="120" y1="220" x2="220" y2="60" strokeWidth="3.0" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="166.8" y1="145.1" x2="174.2" y2="133.2" strokeWidth="2.4" markerEnd="url(#D841-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="120" cy="220" r="5.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="320" cy="220" r="5.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="220" cy="60" r="5.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="108" y="238" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">v₀</text>
            <text x="332" y="238" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">v₁</text>
            <text x="220" y="46" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">v₂</text>
            <text x="220" y="242" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">e₀₁</text>
            <text x="290" y="130" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">e₁₂</text>
            <text x="140" y="130" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">e₀₂</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：e₀₁ と e₁₂</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：e₀₂（向きは v₀ → v₂）</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e₀₁ + e₁₂ − e₀₂ ∈ ker d₁</text>
            <text x="400" y="170" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">周を 1 周する輪体（H₁ ≅ Z）</text>
        </svg>
    );
}

export function Fig1_1_1() {
    return (
        <svg viewBox="0 0 640 220" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="圏の射と合成：f : A → B、g : B → C に対して合成 g ∘ f : A → C が定まる（恒等射と結合律は省略）">
            <defs>
                <marker id="E111-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E111-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="90" y="165" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="230" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="370" y="165" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C</text>
            <line x1="100.2" y1="152" x2="219.8" y2="58" strokeWidth="1.9" markerEnd="url(#E111-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="168.6" y="121" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f</text>
            <line x1="240.2" y1="58" x2="359.8" y2="152" strokeWidth="1.9" markerEnd="url(#E111-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="291.4" y="121" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">g</text>
            <line x1="100.8" y1="160" x2="359.2" y2="160" strokeWidth="1.9" markerEnd="url(#E111-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="230" y="151" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g ∘ f</text>
            <text x="450" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">合成は結合的：</text>
            <text x="450" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">h ∘ (g ∘ f) = (h ∘ g) ∘ f</text>
            <text x="450" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">恒等射：f ∘ id_A = f = id_B ∘ f</text>
        </svg>
    );
}

export function Fig1_3_1() {
    return (
        <svg viewBox="0 0 640 160" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="同型射 f : A → B と逆射 g : B → A：g ∘ f = id_A、f ∘ g = id_B">
            <defs>
                <marker id="E131-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E131-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="120" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="320" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <line x1="130.8" y1="68" x2="309.2" y2="68" strokeWidth="1.9" markerEnd="url(#E131-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="220" y="59" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f</text>
            <line x1="309.2" y1="92" x2="130.8" y2="92" strokeWidth="1.9" markerEnd="url(#E131-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="220" y="111" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g</text>
            <text x="400" y="66" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">g ∘ f = id_A</text>
            <text x="400" y="94" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f ∘ g = id_B</text>
        </svg>
    );
}

export function Fig1_3_2() {
    return (
        <svg viewBox="0 0 640 190" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="分裂モノ射：m : A → B に r : B → A があって r ∘ m = id_A となる">
            <defs>
                <marker id="E132-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E132-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <text x="90" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="230" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="370" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <line x1="100.4" y1="124.1" x2="219.6" y2="55.9" strokeWidth="1.9" markerEnd="url(#E132-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="166.9" y="107.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">m</text>
            <line x1="240.4" y1="55.9" x2="359.6" y2="124.1" strokeWidth="1.9" markerEnd="url(#E132-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="293.1" y="107.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">r</text>
            <line x1="100.8" y1="130" x2="359.2" y2="130" strokeWidth="1.9" markerEnd="url(#E132-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="230" y="121" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">id_A</text>
            <text x="440" y="80" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">r ∘ m = id_A</text>
            <text x="440" y="104" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">  m は必ずモノ射</text>
        </svg>
    );
}

export function Fig1_4_1() {
    return (
        <svg viewBox="0 0 640 190" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="反対圏：C の射 f : A → B は、C^op では f^op : B → A（向きだけが反転する）">
            <defs>
                <marker id="E141-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E141-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="140" y="40" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">圏 C</text>
            <text x="460" y="40" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">反対圏 C^op</text>
            <text x="80" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="200" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <line x1="90.8" y1="110" x2="189.2" y2="110" strokeWidth="1.9" markerEnd="url(#E141-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="140" y="129" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f</text>
            <text x="400" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="520" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <line x1="509.2" y1="110" x2="410.8" y2="110" strokeWidth="1.9" markerEnd="url(#E141-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="460" y="101" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">f^op</text>
        </svg>
    );
}

export function Fig2_1_1() {
    return (
        <svg viewBox="0 0 640 230" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="関手 F : C → D：対象 A を FA に、射 f : A → B を Ff : FA → FB に移す">
            <defs>
                <marker id="E211-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E211-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
            </defs>
            <text x="110" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="270" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="110" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">FA</text>
            <text x="270" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">FB</text>
            <line x1="120.8" y1="50" x2="259.2" y2="50" strokeWidth="1.9" markerEnd="url(#E211-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="69" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f</text>
            <line x1="124.6" y1="170" x2="255.4" y2="170" strokeWidth="1.9" markerEnd="url(#E211-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Ff</text>
            <line x1="110" y1="65" x2="110" y2="155" strokeWidth="1.9" strokeDasharray="5 4" markerEnd="url(#E211-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="96" y="115" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">F</text>
            <line x1="270" y1="65" x2="270" y2="155" strokeWidth="1.9" strokeDasharray="5 4" markerEnd="url(#E211-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="284" y="115" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">F</text>
            <text x="400" y="70" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">上段：圏 C</text>
            <text x="400" y="94" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">下段：圏 D</text>
            <text x="400" y="126" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F(g ∘ f) = Fg ∘ Ff</text>
            <text x="400" y="150" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F(id_A) = id_&#123;FA&#125;</text>
        </svg>
    );
}

export function Fig3_1_1() {
    return (
        <svg viewBox="0 0 640 230" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="自然変換 η : F ⇒ G：任意の射 f : A → B について、この四角形が可換（Gf ∘ η_A = η_B ∘ Ff）">
            <defs>
                <marker id="E311-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E311-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="110" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">FA</text>
            <text x="290" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">FB</text>
            <text x="110" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">GA</text>
            <text x="290" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">GB</text>
            <line x1="124.6" y1="50" x2="275.4" y2="50" strokeWidth="1.9" markerEnd="url(#E311-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="200" y="69" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Ff</text>
            <line x1="124.6" y1="170" x2="275.4" y2="170" strokeWidth="1.9" markerEnd="url(#E311-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="200" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Gf</text>
            <line x1="110" y1="65" x2="110" y2="155" strokeWidth="1.9" markerEnd="url(#E311-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="96" y="115" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">η_A</text>
            <line x1="290" y1="65" x2="290" y2="155" strokeWidth="1.9" markerEnd="url(#E311-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="304" y="115" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">η_B</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Gf ∘ η_A = η_B ∘ Ff</text>
            <text x="400" y="120" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">各対象 A に射 η_A : FA → GA</text>
        </svg>
    );
}

export function Fig4_2_1() {
    return (
        <svg viewBox="0 0 640 260" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="米田の補題の証明の要：自然変換 η : Hom(A, −) ⇒ F は η_A(id_A) = u ∈ F(A) で決まる。f : A → B に対して η_B(f) = (Ff)(u)">
            <defs>
                <marker id="E421-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E421-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="120" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Hom(A, A)</text>
            <text x="340" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Hom(A, B)</text>
            <text x="120" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F(A)</text>
            <text x="340" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F(B)</text>
            <line x1="161.2" y1="60" x2="298.8" y2="60" strokeWidth="1.9" markerEnd="url(#E421-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="230" y="79" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f ∘ −</text>
            <line x1="142.2" y1="190" x2="317.8" y2="190" strokeWidth="1.9" markerEnd="url(#E421-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="230" y="181" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Ff</text>
            <line x1="120" y1="75" x2="120" y2="175" strokeWidth="1.9" markerEnd="url(#E421-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="106" y="130" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">η_A</text>
            <line x1="340" y1="75" x2="340" y2="175" strokeWidth="1.9" markerEnd="url(#E421-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="354" y="130" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">η_B</text>
            <text x="450" y="70" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">id_A ↦ f</text>
            <text x="450" y="94" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">  ↓ η_A</text>
            <text x="450" y="118" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u = η_A(id_A) ↦ (Ff)(u) = η_B(f)</text>
        </svg>
    );
}

export function Fig5_1_9() {
    return (
        <svg viewBox="0 0 640 230" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="図式 D に対する錐：頂点 N と射 λ_j : N → D(j)（j ∈ 𝒥）で、任意の射 u : j → k について D(u) ∘ λ_j = λ_k">
            <defs>
                <marker id="E512-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E512-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="200" y="50" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">N</text>
            <text x="110" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">D(j)</text>
            <text x="290" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">D(k)</text>
            <line x1="190.4" y1="58.3" x2="120.4" y2="155.6" strokeWidth="1.9" markerEnd="url(#E512-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="144.1" y="103.7" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">λ_j</text>
            <line x1="209.6" y1="58.3" x2="279.6" y2="155.6" strokeWidth="1.9" markerEnd="url(#E512-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="255.9" y="103.7" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">λ_k</text>
            <line x1="132.2" y1="170" x2="267.8" y2="170" strokeWidth="1.9" markerEnd="url(#E512-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="200" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">D(u)</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：錐の射 λ</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：図式 D の射</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">三角形が可換</text>
        </svg>
    );
}

export function Fig5_2_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="普遍性：直積（左）、等化子（中）、引き戻し（右）。破線は一意に存在する射">
            <defs>
                <marker id="E522-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E522-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="E522-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="105" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">直積 A × B</text>
            <text x="105" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X</text>
            <text x="105" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A × B</text>
            <text x="25" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="190" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <line x1="105" y1="85" x2="105" y2="175" strokeWidth="1.9" strokeDasharray="5 4" markerEnd="url(#E522-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="91" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">⟨f, g⟩</text>
            <line x1="79" y1="190" x2="35.8" y2="190" strokeWidth="1.9" markerEnd="url(#E522-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="57.4" y="209" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">p</text>
            <line x1="131" y1="190" x2="179.2" y2="190" strokeWidth="1.9" markerEnd="url(#E522-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="155.1" y="181" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">q</text>
            <line x1="95.5" y1="84.2" x2="34.5" y2="175.8" strokeWidth="1.9" markerEnd="url(#E522-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="53.4" y="127.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">f</text>
            <line x1="114.5" y1="83.5" x2="180.5" y2="176.5" strokeWidth="1.9" markerEnd="url(#E522-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="158.9" y="126.9" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g</text>
            <text x="330" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">等化子</text>
            <text x="270" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X</text>
            <text x="270" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">E</text>
            <text x="350" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="440" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <line x1="270" y1="85" x2="270" y2="175" strokeWidth="1.9" strokeDasharray="5 4" markerEnd="url(#E522-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="256" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">h</text>
            <line x1="280.8" y1="190" x2="339.2" y2="190" strokeWidth="1.9" markerEnd="url(#E522-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="310" y="181" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">e</text>
            <line x1="360.8" y1="182" x2="429.2" y2="182" strokeWidth="1.9" markerEnd="url(#E522-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="395" y="173" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f</text>
            <line x1="360.8" y1="198" x2="429.2" y2="198" strokeWidth="1.9" markerEnd="url(#E522-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="395" y="217" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">g</text>
            <line x1="279.5" y1="84.2" x2="340.5" y2="175.8" strokeWidth="1.9" markerEnd="url(#E522-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="321.6" y="127.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">k</text>
            <text x="550" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">引き戻し</text>
            <text x="500" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X</text>
            <text x="540" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="610" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="540" y="255" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="610" y="255" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C</text>
            <line x1="507.3" y1="84.7" x2="532.7" y2="135.3" strokeWidth="1.9" strokeDasharray="5 4" markerEnd="url(#E522-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="507.5" y="121.3" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">h</text>
            <line x1="550.8" y1="150" x2="599.2" y2="150" strokeWidth="1.9" markerEnd="url(#E522-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="575" y="169" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">p₂</text>
            <line x1="540" y1="165" x2="540" y2="235" strokeWidth="1.9" markerEnd="url(#E522-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="526" y="205" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">p₁</text>
            <line x1="550.8" y1="250" x2="599.2" y2="250" strokeWidth="1.9" markerEnd="url(#E522-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="575" y="241" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f</text>
            <line x1="610" y1="165" x2="610" y2="235" strokeWidth="1.9" markerEnd="url(#E522-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="624" y="205" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">g</text>
        </svg>
    );
}

export function Fig5_3_1() {
    return (
        <svg viewBox="0 0 640 280" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="余積（左）と押し出し（右）：極限の矢印をすべて逆向きにした普遍性。破線は一意に存在する射">
            <defs>
                <marker id="E531-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E531-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="E531-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="150" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">余積 A + B</text>
            <text x="50" y="95" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="150" y="95" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A + B</text>
            <text x="250" y="95" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="150" y="225" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X</text>
            <line x1="60.8" y1="90" x2="124" y2="90" strokeWidth="1.9" markerEnd="url(#E531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="92.4" y="109" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ι₁</text>
            <line x1="239.2" y1="90" x2="176" y2="90" strokeWidth="1.9" markerEnd="url(#E531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="207.6" y="109" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ι₂</text>
            <line x1="150" y1="105" x2="150" y2="205" strokeWidth="1.9" strokeDasharray="5 4" markerEnd="url(#E531-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="136" y="160" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">h</text>
            <line x1="59.6" y1="102.5" x2="140.4" y2="207.5" strokeWidth="1.9" markerEnd="url(#E531-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="111.1" y="151.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">f</text>
            <line x1="240.4" y1="102.5" x2="159.6" y2="207.5" strokeWidth="1.9" markerEnd="url(#E531-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="188.9" y="151.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g</text>
            <text x="480" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">押し出し</text>
            <text x="400" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C</text>
            <text x="540" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="400" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="540" y="175" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="610" y="255" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X</text>
            <line x1="410.8" y1="70" x2="529.2" y2="70" strokeWidth="1.9" markerEnd="url(#E531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="470" y="89" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f</text>
            <line x1="400" y1="85" x2="400" y2="155" strokeWidth="1.9" markerEnd="url(#E531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="414" y="125" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">g</text>
            <line x1="540" y1="85" x2="540" y2="155" strokeWidth="1.9" markerEnd="url(#E531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="526" y="125" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">j₁</text>
            <line x1="410.8" y1="170" x2="529.2" y2="170" strokeWidth="1.9" markerEnd="url(#E531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="470" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">j₂</text>
            <line x1="549.8" y1="181.2" x2="600.2" y2="238.8" strokeWidth="1.9" strokeDasharray="5 4" markerEnd="url(#E531-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="585.5" y="205.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">h</text>
        </svg>
    );
}

export function Fig6_1_1() {
    return (
        <svg viewBox="0 0 640 220" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="随伴 F ⊣ G：圏 C と D の間の 2 つの関手 F : C → D、G : D → C と、自然な全単射 Hom_D(FA, B) ≅ Hom_C(A, GB)">
            <defs>
                <marker id="E611-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <rect x="60" y="60" width="110" height="100" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="300" y="60" width="110" height="100" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="115" y="118" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">圏 C</text>
            <text x="355" y="118" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">圏 D</text>
            <line x1="180" y1="90" x2="290" y2="90" strokeWidth="2.2" markerEnd="url(#E611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="290" y1="130" x2="180" y2="130" strokeWidth="2.2" markerEnd="url(#E611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="235" y="80" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F（左随伴）</text>
            <text x="235" y="152" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">G（右随伴）</text>
            <text x="440" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">FA → B（D の射）</text>
            <text x="440" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">  ↕ 自然な全単射</text>
            <text x="440" y="138" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">A → GB（C の射）</text>
        </svg>
    );
}

export function Fig6_1_2() {
    return (
        <svg viewBox="0 0 640 220" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="三角恒等式：単位 η : id ⇒ GF と余単位 ε : FG ⇒ id について、εF ∘ Fη = id_F、Gε ∘ ηG = id_G">
            <defs>
                <marker id="E612-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E612-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="E612-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="150" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">εF ∘ Fη = id_F</text>
            <text x="50" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F</text>
            <text x="150" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">FGF</text>
            <text x="250" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F</text>
            <line x1="59.9" y1="140.1" x2="135.9" y2="64.1" strokeWidth="1.9" markerEnd="url(#E612-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="107.8" y="117" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Fη</text>
            <line x1="164.1" y1="64.1" x2="240.1" y2="140.1" strokeWidth="1.9" markerEnd="url(#E612-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="192.2" y="117" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">εF</text>
            <line x1="60.8" y1="150" x2="239.2" y2="150" strokeWidth="1.9" markerEnd="url(#E612-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="150" y="141" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">id_F</text>
            <text x="490" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Gε ∘ ηG = id_G</text>
            <text x="390" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">G</text>
            <text x="490" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">GFG</text>
            <text x="590" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">G</text>
            <line x1="399.9" y1="140.1" x2="475.9" y2="64.1" strokeWidth="1.9" markerEnd="url(#E612-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="447.8" y="117" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">ηG</text>
            <line x1="504.1" y1="64.1" x2="580.1" y2="140.1" strokeWidth="1.9" markerEnd="url(#E612-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="532.2" y="117" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Gε</text>
            <line x1="400.8" y1="150" x2="579.2" y2="150" strokeWidth="1.9" markerEnd="url(#E612-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="490" y="141" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">id_G</text>
        </svg>
    );
}

export function Fig7_1_1() {
    return (
        <svg viewBox="0 0 640 260" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="モナド (T, η, μ) の公理：単位律（左）と結合律（右）">
            <defs>
                <marker id="E711-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E711-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="E711-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="140" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">単位律</text>
            <text x="30" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T</text>
            <text x="140" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T²</text>
            <text x="250" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T</text>
            <text x="140" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T</text>
            <line x1="40.8" y1="60" x2="125.4" y2="60" strokeWidth="1.9" markerEnd="url(#E711-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="83.1" y="79" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ηT</text>
            <line x1="239.2" y1="60" x2="154.6" y2="60" strokeWidth="1.9" markerEnd="url(#E711-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="196.9" y="79" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Tη</text>
            <line x1="140" y1="75" x2="140" y2="175" strokeWidth="1.9" markerEnd="url(#E711-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="126" y="130" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ</text>
            <line x1="39.7" y1="71.5" x2="130.3" y2="178.5" strokeWidth="1.9" markerEnd="url(#E711-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="95.7" y="121" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">id</text>
            <line x1="240.3" y1="71.5" x2="149.7" y2="178.5" strokeWidth="1.9" markerEnd="url(#E711-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="184.3" y="121" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">id</text>
            <text x="480" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">結合律</text>
            <text x="400" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T³</text>
            <text x="550" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T²</text>
            <text x="400" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T²</text>
            <text x="550" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T</text>
            <line x1="414.6" y1="70" x2="535.4" y2="70" strokeWidth="1.9" markerEnd="url(#E711-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="475" y="89" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Tμ</text>
            <line x1="400" y1="85" x2="400" y2="175" strokeWidth="1.9" markerEnd="url(#E711-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="414" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">μT</text>
            <line x1="550" y1="85" x2="550" y2="175" strokeWidth="1.9" markerEnd="url(#E711-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="536" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ</text>
            <line x1="414.6" y1="190" x2="539.2" y2="190" strokeWidth="1.9" markerEnd="url(#E711-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="476.9" y="181" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">μ</text>
        </svg>
    );
}

export function Fig7_3_1() {
    return (
        <svg viewBox="0 0 640 260" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="モナド T の代数 (A, a)：構造射 a : TA → A が、単位（左）と乗法（右）と整合する">
            <defs>
                <marker id="E731-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E731-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="E731-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="140" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">単位との整合</text>
            <text x="40" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="170" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">TA</text>
            <text x="170" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <line x1="50.8" y1="70" x2="155.4" y2="70" strokeWidth="1.9" markerEnd="url(#E731-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="103.1" y="89" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">η_A</text>
            <line x1="170" y1="85" x2="170" y2="175" strokeWidth="1.9" markerEnd="url(#E731-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="156" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a</text>
            <line x1="50" y1="79.2" x2="160" y2="180.8" strokeWidth="1.9" markerEnd="url(#E731-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="114.5" y="124.7" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">id</text>
            <text x="480" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">乗法との整合</text>
            <text x="400" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T²A</text>
            <text x="550" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">TA</text>
            <text x="400" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">TA</text>
            <text x="550" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <line x1="418.4" y1="70" x2="535.4" y2="70" strokeWidth="1.9" markerEnd="url(#E731-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="476.9" y="89" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Ta</text>
            <line x1="400" y1="85" x2="400" y2="175" strokeWidth="1.9" markerEnd="url(#E731-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="414" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">μ_A</text>
            <line x1="550" y1="85" x2="550" y2="175" strokeWidth="1.9" markerEnd="url(#E731-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="536" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a</text>
            <line x1="414.6" y1="190" x2="539.2" y2="190" strokeWidth="1.9" markerEnd="url(#E731-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="476.9" y="181" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a</text>
        </svg>
    );
}

export function Fig8_1_1() {
    return (
        <svg viewBox="0 0 640 220" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="核：k : K → A は f ∘ k = 0 で、f ∘ x = 0 を満たす任意の x : X → A は k を一意に経由する（x = k ∘ h）">
            <defs>
                <marker id="E811-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E811-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="E811-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="60" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">K</text>
            <text x="190" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="320" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="60" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X</text>
            <line x1="70.8" y1="150" x2="179.2" y2="150" strokeWidth="1.9" markerEnd="url(#E811-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="125" y="141" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">k</text>
            <line x1="200.8" y1="150" x2="309.2" y2="150" strokeWidth="1.9" markerEnd="url(#E811-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="255" y="141" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f</text>
            <line x1="60" y1="65" x2="60" y2="135" strokeWidth="1.9" strokeDasharray="5 4" markerEnd="url(#E811-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="46" y="105" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">h</text>
            <line x1="70.2" y1="57.8" x2="179.8" y2="142.2" strokeWidth="1.9" markerEnd="url(#E811-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="116.5" y="116.1" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">x</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：f ∘ x = 0 の射 x</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">緑の破線：一意な h</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f ∘ k = 0</text>
        </svg>
    );
}

export function Fig8_3_1() {
    return (
        <svg viewBox="0 0 640 150" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="短完全系列 0 → A → B → C → 0：f は単射、g は全射、im f = ker g">
            <defs>
                <marker id="E831-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E831-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <text x="40" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="150" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="270" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="390" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C</text>
            <text x="500" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <line x1="50.8" y1="70" x2="139.2" y2="70" strokeWidth="1.9" markerEnd="url(#E831-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="160.8" y1="70" x2="259.2" y2="70" strokeWidth="1.9" markerEnd="url(#E831-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="89" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f</text>
            <line x1="280.8" y1="70" x2="379.2" y2="70" strokeWidth="1.9" markerEnd="url(#E831-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="330" y="89" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">g</text>
            <line x1="400.8" y1="70" x2="489.2" y2="70" strokeWidth="1.9" markerEnd="url(#E831-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="270" y="125" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">im f = ker g（各所で像と核が一致する）</text>
        </svg>
    );
}

export function Fig8_3_2() {
    return (
        <svg viewBox="0 0 640 320" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="蛇の補題：行が完全な可換図式から、核の列と余核の列がつながる（連結射 δ : ker h → coker f）">
            <defs>
                <marker id="E832-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E832-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="E832-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="E832-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="120" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A′</text>
            <text x="270" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B′</text>
            <text x="420" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C′</text>
            <text x="120" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="270" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="420" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C</text>
            <text x="120" y="35" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ker f</text>
            <text x="270" y="35" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ker g</text>
            <text x="420" y="35" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ker h</text>
            <text x="120" y="295" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">coker f</text>
            <text x="270" y="295" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">coker g</text>
            <text x="420" y="295" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">coker h</text>
            <text x="520" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="20" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <line x1="134.6" y1="110" x2="255.4" y2="110" strokeWidth="1.9" markerEnd="url(#E832-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="284.6" y1="110" x2="405.4" y2="110" strokeWidth="1.9" markerEnd="url(#E832-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="434.6" y1="110" x2="509.2" y2="110" strokeWidth="1.9" markerEnd="url(#E832-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="30.8" y1="210" x2="109.2" y2="210" strokeWidth="1.9" markerEnd="url(#E832-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="130.8" y1="210" x2="259.2" y2="210" strokeWidth="1.9" markerEnd="url(#E832-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="280.8" y1="210" x2="409.2" y2="210" strokeWidth="1.9" markerEnd="url(#E832-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="120" y1="125" x2="120" y2="195" strokeWidth="1.9" markerEnd="url(#E832-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="106" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">f</text>
            <line x1="270" y1="125" x2="270" y2="195" strokeWidth="1.9" markerEnd="url(#E832-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="256" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g</text>
            <line x1="420" y1="125" x2="420" y2="195" strokeWidth="1.9" markerEnd="url(#E832-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="406" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">h</text>
            <line x1="146" y1="30" x2="244" y2="30" strokeWidth="1.9" markerEnd="url(#E832-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="296" y1="30" x2="394" y2="30" strokeWidth="1.9" markerEnd="url(#E832-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="120" y1="45" x2="120" y2="95" strokeWidth="1.9" markerEnd="url(#E832-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270" y1="45" x2="270" y2="95" strokeWidth="1.9" markerEnd="url(#E832-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="420" y1="45" x2="420" y2="95" strokeWidth="1.9" markerEnd="url(#E832-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="153.6" y1="290" x2="236.4" y2="290" strokeWidth="1.9" markerEnd="url(#E832-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="303.6" y1="290" x2="386.4" y2="290" strokeWidth="1.9" markerEnd="url(#E832-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="120" y1="225" x2="120" y2="275" strokeWidth="1.9" markerEnd="url(#E832-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270" y1="225" x2="270" y2="275" strokeWidth="1.9" markerEnd="url(#E832-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="420" y1="225" x2="420" y2="275" strokeWidth="1.9" markerEnd="url(#E832-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="458" y1="30" x2="150" y2="290" strokeWidth="2.0" strokeDasharray="6 4" markerEnd="url(#E832-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="352" y="188" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">δ</text>
            <text x="480" y="190" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">緑の破線：連結射 δ</text>
            <text x="480" y="214" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：行（完全）</text>
            <text x="480" y="238" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：縦の射 f, g, h</text>
        </svg>
    );
}

export function Fig9_2_1() {
    return (
        <svg viewBox="0 0 640 250" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="左カン拡張 Lan_K F：K : C → C′ に沿って F : C → E を拡張し、自然変換 α : F ⇒ Lan_K F ∘ K を伴う（普遍的なもの）">
            <defs>
                <marker id="E921-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="E921-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="E921-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="80" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C</text>
            <text x="80" y="195" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C′</text>
            <text x="330" y="130" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">E</text>
            <line x1="90.7" y1="62.8" x2="319.3" y2="122.2" strokeWidth="1.9" markerEnd="url(#E921-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="201.5" y="111" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">F</text>
            <line x1="80" y1="75" x2="80" y2="175" strokeWidth="1.9" markerEnd="url(#E921-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="66" y="130" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">K</text>
            <line x1="94.5" y1="186.2" x2="319.3" y2="127.8" strokeWidth="1.9" markerEnd="url(#E921-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="210.4" y="175.6" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Lan_K F</text>
            <text x="190" y="130" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">α ⇒</text>
            <text x="440" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：F : C → E</text>
            <text x="440" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：Lan_K F : C′ → E</text>
            <text x="440" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">α : F ⇒ Lan_K F ∘ K</text>
        </svg>
    );
}
