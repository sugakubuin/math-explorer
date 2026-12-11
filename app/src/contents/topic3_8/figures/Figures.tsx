// 群論II（3-8）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_1_1() {
    return (
        <svg viewBox="0 0 640 270" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="正方形の 2 本の対角線 d₁ = {0, 2}、d₂ = {1, 3}：r は d₁ と d₂ を入れ替え、r²、s は各対角線を固定する">
            <path d="M 106.4 198.6 L 233.6 198.6 L 233.6 71.4 L 106.4 71.4 Z" strokeWidth="2.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="106.4" y1="198.6" x2="233.6" y2="71.4" strokeWidth="3.0" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="233.6" y1="198.6" x2="106.4" y2="71.4" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="106.4" cy="198.6" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="233.6" cy="198.6" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="233.6" cy="71.4" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="106.4" cy="71.4" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="95" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="245" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="245" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="95" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="340" y="100" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：d₁ = &#123;0, 2&#125;</text>
            <text x="340" y="124" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：d₂ = &#123;1, 3&#125;</text>
            <text x="340" y="160" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">r：d₁ と d₂ を入れ替える</text>
            <text x="340" y="184" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">r²、s：各対角線をそれ自身に移す</text>
            <text x="340" y="208" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">核 = &#123;e, r², s, r²s&#125;（位数 4）</text>
        </svg>
    );
}

export function Fig1_2_1() {
    return (
        <svg viewBox="0 0 640 260" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="σ = (1 2 3)(4 5) が生成する巡回群の {1, …, 6} への作用の軌道：{1, 2, 3}、{4, 5}、{6}">
            <defs>
                <marker id="U121-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="U121-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
            </defs>
            <line x1="120" y1="77.3" x2="79.9" y2="146.8" strokeWidth="2.2" markerEnd="url(#U121-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="89.4" y1="165" x2="169.6" y2="165" strokeWidth="2.2" markerEnd="url(#U121-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="180.6" y1="147.7" x2="140.5" y2="78.2" strokeWidth="2.2" markerEnd="url(#U121-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="130" cy="60" rx="16" ry="16" strokeWidth="2.0" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="130" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="69.4" cy="165" rx="16" ry="16" strokeWidth="2.0" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="69.4" y="170" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="190.6" cy="165" rx="16" ry="16" strokeWidth="2.0" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="190.6" y="170" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="130" y="235" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">&#123;1, 2, 3&#125;</text>
            <line x1="330" y1="93" x2="390" y2="93" strokeWidth="2.2" markerEnd="url(#U121-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="390" y1="107" x2="330" y2="107" strokeWidth="2.2" markerEnd="url(#U121-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <ellipse cx="310" cy="100" rx="16" ry="16" strokeWidth="2.0" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <text x="310" y="105" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <ellipse cx="410" cy="100" rx="16" ry="16" strokeWidth="2.0" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <text x="410" y="105" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="360" y="235" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">&#123;4, 5&#125;</text>
            <ellipse cx="540" cy="110" rx="16" ry="16" strokeWidth="2.0" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="540" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <path d="M 558 80 L 557.9 81.5 L 557.6 82.9 L 557.1 84.3 L 556.4 85.7 L 555.6 87 L 554.6 88.2 L 553.4 89.4 L 552 90.4 L 550.6 91.3 L 549 92.1 L 547.3 92.8 L 545.6 93.3 L 543.7 93.7 L 541.9 93.9 L 540 94 L 538.1 93.9 L 536.3 93.7 L 534.4 93.3 L 532.7 92.8 L 531 92.1 L 529.4 91.3 L 528 90.4 L 526.6 89.4 L 525.4 88.2 L 524.4 87 L 523.6 85.7 L 522.9 84.3 L 522.4 82.9 L 522.1 81.5 L 522 80 L 522.1 78.5 L 522.4 77.1 L 522.9 75.7 L 523.6 74.3 L 524.4 73 L 525.4 71.8 L 526.6 70.6 L 528 69.6 L 529.4 68.7 L 531 67.9 L 532.7 67.2 L 534.4 66.7 L 536.3 66.3 L 538.1 66.1 L 540 66 L 541.9 66.1 L 543.7 66.3 L 545.6 66.7 L 547.3 67.2 L 549 67.9 L 550.6 68.7 L 552 69.6 L 553.4 70.6 L 554.6 71.8 L 555.6 73 L 556.4 74.3 L 557.1 75.7 L 557.6 77.1 L 557.9 78.5 L 558 80" strokeWidth="1.8" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="540" y="235" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">&#123;6&#125;</text>
            <text x="360" y="40" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">矢印：σ が点を移す先</text>
        </svg>
    );
}

export function Fig1_3_1() {
    return (
        <svg viewBox="0 0 640 270" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="D₄ の正方形の頂点 0 の固定部分群：鏡映 s（頂点 0 と 2 を通る対称軸）だけが回転以外で 0 を固定する。固定部分群は {e, s}">
            <path d="M 106.4 198.6 L 233.6 198.6 L 233.6 71.4 L 106.4 71.4 Z" strokeWidth="2.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="84.1" y1="220.9" x2="255.9" y2="49.1" strokeWidth="1.8" strokeDasharray="6 4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="106.4" cy="198.6" r="5.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="233.6" cy="198.6" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="233.6" cy="71.4" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="106.4" cy="71.4" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="95" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="245" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="245" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="95" y="65" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="261.9" y="45.1" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">s の対称軸</text>
            <text x="360" y="110" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">頂点 0 の固定部分群 = &#123;e, s&#125;</text>
            <text x="360" y="140" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">回転 r^k：0 ↦ k（k = 0 のみ固定）</text>
            <text x="360" y="164" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">鏡映 r^k s：0 ↦ k（k = 0 のみ固定）</text>
        </svg>
    );
}

export function Fig2_2_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="正方形の頂点の 2 色塗り（回転・裏返しで同一視）の 6 通り：黒の頂点が 0 個、1 個、隣り合う 2 個、向かい合う 2 個、3 個、4 個">
            <path d="M 84.5 110.5 L 135.5 110.5 L 135.5 59.5 L 84.5 59.5 Z" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="84.5" cy="110.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="135.5" cy="110.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="135.5" cy="59.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="84.5" cy="59.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="110" y="147" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">黒 0 個</text>
            <path d="M 294.5 110.5 L 345.5 110.5 L 345.5 59.5 L 294.5 59.5 Z" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="294.5" cy="110.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="345.5" cy="110.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="345.5" cy="59.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="294.5" cy="59.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="320" y="147" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">黒 1 個</text>
            <path d="M 504.5 110.5 L 555.5 110.5 L 555.5 59.5 L 504.5 59.5 Z" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="504.5" cy="110.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="555.5" cy="110.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="555.5" cy="59.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="504.5" cy="59.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="530" y="147" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">隣り合う 2 個</text>
            <path d="M 84.5 230.5 L 135.5 230.5 L 135.5 179.5 L 84.5 179.5 Z" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="84.5" cy="230.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="135.5" cy="230.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="135.5" cy="179.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="84.5" cy="179.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="110" y="267" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">向かい合う 2 個</text>
            <path d="M 294.5 230.5 L 345.5 230.5 L 345.5 179.5 L 294.5 179.5 Z" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="294.5" cy="230.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="345.5" cy="230.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="345.5" cy="179.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="294.5" cy="179.5" r="7" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="320" y="267" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">黒 3 個</text>
            <path d="M 504.5 230.5 L 555.5 230.5 L 555.5 179.5 L 504.5 179.5 Z" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="504.5" cy="230.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="555.5" cy="230.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="555.5" cy="179.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="504.5" cy="179.5" r="7" className="fill-slate-700 dark:fill-slate-200" />
            <text x="530" y="267" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">黒 4 個</text>
        </svg>
    );
}

export function Fig5_1_1() {
    return (
        <svg viewBox="0 0 700 340" className="w-full max-w-[700px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="自由群 F₂ = ⟨a, b⟩ のケーリー・グラフ（長さ 2 まで）：右に a、左に a⁻¹、上に b、下に b⁻¹ を掛ける">
            <ellipse cx="210" cy="170" rx="6" ry="6" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="210" cy="170" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="222" y="188" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">e</text>
            <line x1="210" y1="170" x2="300" y2="170" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="300" cy="170" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="300" y1="170" x2="355" y2="170" strokeWidth="2.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="355" cy="170" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="363" y="174" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a²</text>
            <line x1="300" y1="170" x2="300" y2="115" strokeWidth="2.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="300" cy="115" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="300" y="105" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ab</text>
            <line x1="300" y1="170" x2="300" y2="225" strokeWidth="2.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="300" cy="225" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="300" y="235" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ab⁻¹</text>
            <text x="310" y="162" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a</text>
            <line x1="210" y1="170" x2="120" y2="170" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="120" cy="170" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="120" y1="170" x2="65" y2="170" strokeWidth="2.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="65" cy="170" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="57" y="174" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a⁻²</text>
            <line x1="120" y1="170" x2="120" y2="115" strokeWidth="2.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="120" cy="115" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="120" y="105" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a⁻¹b</text>
            <line x1="120" y1="170" x2="120" y2="225" strokeWidth="2.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="120" cy="225" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="120" y="235" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a⁻¹b⁻¹</text>
            <text x="110" y="162" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a⁻¹</text>
            <line x1="210" y1="170" x2="210" y2="80" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="210" cy="80" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="210" y1="80" x2="265" y2="80" strokeWidth="2.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="265" cy="80" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="273" y="84" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ba</text>
            <line x1="210" y1="80" x2="155" y2="80" strokeWidth="2.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="155" cy="80" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="147" y="84" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ba⁻¹</text>
            <line x1="210" y1="80" x2="210" y2="25" strokeWidth="2.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="210" cy="25" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="210" y="15" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b²</text>
            <text x="222" y="72" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b</text>
            <line x1="210" y1="170" x2="210" y2="260" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="210" cy="260" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="210" y1="260" x2="265" y2="260" strokeWidth="2.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="265" cy="260" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="273" y="264" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b⁻¹a</text>
            <line x1="210" y1="260" x2="155" y2="260" strokeWidth="2.0" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="155" cy="260" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="147" y="264" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b⁻¹a⁻¹</text>
            <line x1="210" y1="260" x2="210" y2="315" strokeWidth="2.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="210" cy="315" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="210" y="325" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b⁻²</text>
            <text x="222" y="276" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b⁻¹</text>
            <text x="470" y="120" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤の辺：a、a⁻¹ を右から掛ける</text>
            <text x="470" y="144" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青の辺：b、b⁻¹ を右から掛ける</text>
            <text x="470" y="180" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">長さ 2 の簡約語は 12 個</text>
            <text x="470" y="204" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">（ab ≠ ba）</text>
        </svg>
    );
}

export function Fig5_3_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="剰余類表の完成（G = ⟨a, b | a², b³, (ab)³⟩、H = ⟨b⟩）：a は (1 2)(3 4)、b は (2 3 4) として 4 つの剰余類に作用する">
            <defs>
                <marker id="U531-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
            </defs>
            <line x1="117" y1="150" x2="213" y2="150" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 360.2 83.6 L 363.6 86.9 L 366.8 90.2 L 369.9 93.6 L 372.8 96.9 L 375.5 100.2 L 378 103.5 L 380.4 106.8 L 382.5 110.2 L 384.5 113.5 L 386.4 116.8 L 388 120.1 L 389.5 123.4 L 390.8 126.8 L 392 130.1 L 392.9 133.4 L 393.7 136.7 L 394.3 140 L 394.8 143.4 L 395 146.7 L 395.1 150 L 395 153.3 L 394.8 156.6 L 394.3 160 L 393.7 163.3 L 392.9 166.6 L 392 169.9 L 390.8 173.2 L 389.5 176.6 L 388 179.9 L 386.4 183.2 L 384.5 186.5 L 382.5 189.8 L 380.4 193.2 L 378 196.5 L 375.5 199.8 L 372.8 203.1 L 369.9 206.4 L 366.8 209.8 L 363.6 213.1 L 360.2 216.4" strokeWidth="2.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="244.1" y1="140.6" x2="334.2" y2="80.5" strokeWidth="2.4" markerEnd="url(#U531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="350" y1="87" x2="350" y2="211" strokeWidth="2.4" markerEnd="url(#U531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="335.9" y1="220.6" x2="245.8" y2="160.5" strokeWidth="2.4" markerEnd="url(#U531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 116 116 L 115.9 117.5 L 115.7 118.9 L 115.2 120.3 L 114.6 121.7 L 113.9 123 L 112.9 124.2 L 111.9 125.4 L 110.7 126.4 L 109.4 127.3 L 108 128.1 L 106.5 128.8 L 104.9 129.3 L 103.3 129.7 L 101.7 129.9 L 100 130 L 98.3 129.9 L 96.7 129.7 L 95.1 129.3 L 93.5 128.8 L 92 128.1 L 90.6 127.3 L 89.3 126.4 L 88.1 125.4 L 87.1 124.2 L 86.1 123 L 85.4 121.7 L 84.8 120.3 L 84.3 118.9 L 84.1 117.5 L 84 116 L 84.1 114.5 L 84.3 113.1 L 84.8 111.7 L 85.4 110.3 L 86.1 109 L 87.1 107.8 L 88.1 106.6 L 89.3 105.6 L 90.6 104.7 L 92 103.9 L 93.5 103.2 L 95.1 102.7 L 96.7 102.3 L 98.3 102.1 L 100 102 L 101.7 102.1 L 103.3 102.3 L 104.9 102.7 L 106.5 103.2 L 108 103.9 L 109.4 104.7 L 110.7 105.6 L 111.9 106.6 L 112.9 107.8 L 113.9 109 L 114.6 110.3 L 115.2 111.7 L 115.7 113.1 L 115.9 114.5 L 116 116" strokeWidth="2.0" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="100" cy="150" rx="17" ry="17" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="100" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="230" cy="150" rx="17" ry="17" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="230" y="155" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="350" cy="70" rx="17" ry="17" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="350" y="75" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <ellipse cx="350" cy="230" rx="17" ry="17" strokeWidth="2.0" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="350" y="235" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="100" y="188" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">H</text>
            <text x="230" y="188" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">Ha</text>
            <text x="346" y="44" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">Hab</text>
            <text x="346" y="268" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">Haba</text>
            <text x="470" y="100" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：a（(1 2)(3 4)）</text>
            <text x="470" y="124" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：b（(2 3 4)、1 は固定）</text>
            <text x="470" y="160" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">指数 [G : H] = 4</text>
        </svg>
    );
}

export function Fig6_1_1() {
    return (
        <svg viewBox="0 0 700 300" className="w-full max-w-[700px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="正規列と因子：Z/12Z ⊃ ⟨2⟩ ⊃ ⟨4⟩ ⊃ {0}（因子 Z/2Z, Z/2Z, Z/3Z）と、S₄ ⊃ A₄ ⊃ V ⊃ ⟨(1 2)(3 4)⟩ ⊃ {e}（因子 Z/2Z, Z/3Z, Z/2Z, Z/2Z）">
            <text x="150" y="45" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z/12Z（位数 12）</text>
            <line x1="150" y1="52" x2="150" y2="94" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="164" y="79" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊃</text>
            <text x="190" y="79" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">因子 Z/2Z</text>
            <text x="150" y="115" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⟨2⟩（位数 6）</text>
            <line x1="150" y1="122" x2="150" y2="164" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="164" y="149" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊃</text>
            <text x="190" y="149" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">因子 Z/2Z</text>
            <text x="150" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⟨4⟩（位数 3）</text>
            <line x1="150" y1="192" x2="150" y2="234" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="164" y="219" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊃</text>
            <text x="190" y="219" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">因子 Z/3Z</text>
            <text x="150" y="255" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">&#123;0&#125;（位数 1）</text>
            <text x="520" y="35" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">S₄（位数 24）</text>
            <line x1="520" y1="42" x2="520" y2="74" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="534" y="64" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊃</text>
            <text x="560" y="64" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">因子 Z/2Z</text>
            <text x="520" y="95" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A₄（位数 12）</text>
            <line x1="520" y1="102" x2="520" y2="134" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="534" y="124" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊃</text>
            <text x="560" y="124" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">因子 Z/3Z</text>
            <text x="520" y="155" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">V（位数 4）</text>
            <line x1="520" y1="162" x2="520" y2="194" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="534" y="184" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊃</text>
            <text x="560" y="184" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">因子 Z/2Z</text>
            <text x="520" y="215" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⟨(1 2)(3 4)⟩（位数 2）</text>
            <line x1="520" y1="222" x2="520" y2="254" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="534" y="244" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊃</text>
            <text x="560" y="244" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">因子 Z/2Z</text>
            <text x="520" y="275" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">&#123;e&#125;（位数 1）</text>
        </svg>
    );
}

export function Fig6_4_1() {
    return (
        <svg viewBox="0 0 700 270" className="w-full max-w-[700px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="下中心列：D₄ は γ₁ = D₄ ⊃ γ₂ = {e, r²} ⊃ γ₃ = {e} で {e} に達する。S₃ は γ₂ = γ₃ = A₃ のままで {e} に達しない">
            <text x="150" y="45" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">γ₁ = D₄</text>
            <line x1="150" y1="52" x2="150" y2="82" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="150" y="105" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">γ₂ = &#123;e, r²&#125;</text>
            <line x1="150" y1="112" x2="150" y2="142" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="150" y="165" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">γ₃ = &#123;e&#125;</text>
            <text x="470" y="45" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">γ₁ = S₃</text>
            <line x1="470" y1="52" x2="470" y2="82" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="105" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">γ₂ = A₃</text>
            <line x1="470" y1="112" x2="470" y2="142" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="165" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">γ₃ = A₃</text>
            <line x1="470" y1="172" x2="470" y2="202" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="225" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">γ₄ = A₃ ⋯</text>
            <text x="150" y="250" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">D₄：冪零（類 2）</text>
            <text x="470" y="250" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">S₃：冪零でない</text>
        </svg>
    );
}
