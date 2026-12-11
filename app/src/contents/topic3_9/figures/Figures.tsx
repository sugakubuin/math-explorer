// 環論（3-9）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig2_1_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="Z のイデアルの包含関係。12 と 18 を含むイデアルは 6Z、3Z、2Z、Z のいずれかで、最小のものが 6Z = (12, 18)">
            <line x1="220" y1="54" x2="130" y2="106" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="220" y1="54" x2="310" y2="106" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="130" y1="134" x2="220" y2="186" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="310" y1="134" x2="220" y2="186" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="185" y="26" width="70" height="28" strokeWidth="1.8" className="fill-slate-500/10 stroke-blue-600 dark:stroke-blue-400" />
            <text x="220" y="45" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z</text>
            <rect x="95" y="106" width="70" height="28" strokeWidth="1.8" className="fill-slate-500/10 stroke-blue-600 dark:stroke-blue-400" />
            <text x="130" y="125" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2Z</text>
            <rect x="275" y="106" width="70" height="28" strokeWidth="1.8" className="fill-slate-500/10 stroke-blue-600 dark:stroke-blue-400" />
            <text x="310" y="125" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3Z</text>
            <rect x="185" y="186" width="70" height="28" strokeWidth="1.8" className="fill-slate-500/10 stroke-red-600 dark:stroke-red-400" />
            <text x="220" y="205" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6Z</text>
            <text x="220" y="250" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">12, 18 ∈ 6Z</text>
            <text x="380" y="60" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">線は包含（上が大きい）</text>
            <text x="380" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">12 = 2 · 6、18 = 3 · 6 より</text>
            <text x="380" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">12, 18 ∈ 6Z</text>
            <text x="380" y="144" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6 = 18 − 12 ∈ I ゆえ 6Z ⊂ I</text>
            <text x="380" y="168" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6 = gcd(12, 18)</text>
        </svg>
    );
}

export function Fig2_6_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="Z/15Z ≅ Z/3Z × Z/5Z：x を (x mod 3, x mod 5) に対応させる。x ≡ 2 (mod 3)、x ≡ 3 (mod 5) の解は x = 8">
            <rect x="120" y="60" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="151" y="89" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="182" y="60" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="213" y="89" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <rect x="244" y="60" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="275" y="89" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">12</text>
            <rect x="306" y="60" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="337" y="89" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <rect x="368" y="60" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="399" y="89" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">9</text>
            <rect x="120" y="106" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="151" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">10</text>
            <rect x="182" y="106" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="213" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="244" y="106" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="275" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <rect x="306" y="106" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="337" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">13</text>
            <rect x="368" y="106" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="399" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <rect x="120" y="152" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="151" y="181" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <rect x="182" y="152" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="213" y="181" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">11</text>
            <rect x="244" y="152" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="275" y="181" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <rect x="306" y="152" width="62" height="46" strokeWidth="2.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="337" y="181" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">8</text>
            <rect x="368" y="152" width="62" height="46" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="399" y="181" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">14</text>
            <text x="151" y="48" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="213" y="48" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="275" y="48" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="337" y="48" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="399" y="48" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="106" y="88" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="106" y="134" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="106" y="180" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="275" y="26" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">x mod 5</text>
            <text x="62" y="123" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">x mod 3</text>
            <text x="275" y="230" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">マス目の数が x ∈ Z/15Z：15 個すべてが 1 回ずつ現れる</text>
        </svg>
    );
}

export function Fig3_2_1() {
    return (
        <svg viewBox="0 0 640 330" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="Z[x] のイデアルの包含：(0) ⊂ (x) ⊂ (2, x) ⊂ Z[x]。(x) は素イデアルだが極大でなく、(2, x) は極大">
            <rect x="145" y="26" width="110" height="28" strokeWidth="1.8" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="200" y="45" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z[x]</text>
            <rect x="145" y="96" width="110" height="28" strokeWidth="1.8" className="fill-slate-500/10 stroke-red-600 dark:stroke-red-400" />
            <text x="200" y="115" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(2, x)</text>
            <rect x="145" y="166" width="110" height="28" strokeWidth="1.8" className="fill-slate-500/10 stroke-blue-600 dark:stroke-blue-400" />
            <text x="200" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x)</text>
            <rect x="145" y="236" width="110" height="28" strokeWidth="1.8" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="200" y="255" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(0)</text>
            <rect x="310" y="166" width="80" height="28" strokeWidth="1.8" className="fill-slate-500/10 stroke-blue-600 dark:stroke-blue-400" />
            <text x="350" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(2)</text>
            <line x1="200" y1="54" x2="200" y2="96" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="200" y1="124" x2="200" y2="166" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="200" y1="194" x2="200" y2="236" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="330" y1="166" x2="230" y2="124" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="330" y1="194" x2="230" y2="236" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="420" y="110" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Z[x]/(2, x) ≅ F₂（体）：極大</text>
            <text x="420" y="150" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Z[x]/(x) ≅ Z（整域だが体でない）</text>
            <text x="420" y="174" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">  素イデアルだが極大でない</text>
            <text x="420" y="214" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x) ⊊ (2, x) ⊊ Z[x]</text>
        </svg>
    );
}

export function Fig4_2_1() {
    return (
        <svg viewBox="0 0 640 320" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="3 次多項式 f(x) = x³ − 6x² + 11x − 6 = (x − 1)(x − 2)(x − 3) のグラフ：x 軸と x = 1, 2, 3 で交わる">
            <defs>
                <marker id="V421-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="157.5" x2="460" y2="157.5" strokeWidth="1.3" markerEnd="url(#V421-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="93.2" y1="295" x2="93.2" y2="20" strokeWidth="1.3" markerEnd="url(#V421-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="175.5" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="83.2" y="24" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <path d="M 85.1 288.2 L 87 283.3 L 88.8 278.4 L 90.7 273.6 L 92.6 269 L 94.4 264.5 L 96.3 260.1 L 98.2 255.8 L 100 251.6 L 101.9 247.5 L 103.8 243.5 L 105.6 239.7 L 107.5 235.9 L 109.4 232.2 L 111.2 228.7 L 113.1 225.2 L 115 221.8 L 116.8 218.5 L 118.7 215.4 L 120.6 212.3 L 122.4 209.3 L 124.3 206.4 L 126.2 203.6 L 128 200.8 L 129.9 198.2 L 131.8 195.7 L 133.6 193.2 L 135.5 190.8 L 137.4 188.5 L 139.2 186.3 L 141.1 184.2 L 143 182.1 L 144.8 180.2 L 146.7 178.3 L 148.6 176.4 L 150.4 174.7 L 152.3 173 L 154.2 171.4 L 156 169.9 L 157.9 168.4 L 159.8 167 L 161.6 165.7 L 163.5 164.4 L 165.4 163.2 L 167.2 162.1 L 169.1 161 L 171 160 L 172.9 159.1 L 174.7 158.2 L 176.6 157.3 L 178.5 156.5 L 180.3 155.8 L 182.2 155.1 L 184.1 154.5 L 185.9 153.9 L 187.8 153.4 L 189.7 152.9 L 191.5 152.5 L 193.4 152.1 L 195.3 151.8 L 197.1 151.5 L 199 151.2 L 200.9 151 L 202.7 150.8 L 204.6 150.7 L 206.5 150.6 L 208.3 150.5 L 210.2 150.4 L 212.1 150.4 L 213.9 150.5 L 215.8 150.5 L 217.7 150.6 L 219.5 150.7 L 221.4 150.9 L 223.3 151.1 L 225.1 151.2 L 227 151.5 L 228.9 151.7 L 230.7 152 L 232.6 152.2 L 234.5 152.5 L 236.3 152.8 L 238.2 153.2 L 240.1 153.5 L 241.9 153.9 L 243.8 154.2 L 245.7 154.6 L 247.5 155 L 249.4 155.4 L 251.3 155.8 L 253.1 156.2 L 255 156.6 L 256.9 157 L 258.7 157.4 L 260.6 157.8 L 262.5 158.2 L 264.3 158.6 L 266.2 159 L 268.1 159.4 L 269.9 159.8 L 271.8 160.2 L 273.7 160.6 L 275.5 161 L 277.4 161.3 L 279.3 161.7 L 281.1 162 L 283 162.3 L 284.9 162.6 L 286.7 162.9 L 288.6 163.2 L 290.5 163.4 L 292.3 163.7 L 294.2 163.9 L 296.1 164 L 297.9 164.2 L 299.8 164.3 L 301.7 164.4 L 303.5 164.5 L 305.4 164.5 L 307.3 164.6 L 309.1 164.5 L 311 164.5 L 312.9 164.4 L 314.7 164.3 L 316.6 164.1 L 318.5 163.9 L 320.3 163.7 L 322.2 163.4 L 324.1 163.1 L 325.9 162.7 L 327.8 162.3 L 329.7 161.8 L 331.5 161.3 L 333.4 160.8 L 335.3 160.2 L 337.1 159.5 L 339 158.8 L 340.9 158 L 342.8 157.2 L 344.6 156.4 L 346.5 155.4 L 348.4 154.4 L 350.2 153.4 L 352.1 152.3 L 354 151.1 L 355.8 149.9 L 357.7 148.6 L 359.6 147.2 L 361.4 145.8 L 363.3 144.3 L 365.2 142.7 L 367 141.1 L 368.9 139.3 L 370.8 137.6 L 372.6 135.7 L 374.5 133.7 L 376.4 131.7 L 378.2 129.6 L 380.1 127.5 L 382 125.2 L 383.8 122.9 L 385.7 120.4 L 387.6 117.9 L 389.4 115.3 L 391.3 112.7 L 393.2 109.9 L 395 107 L 396.9 104.1 L 398.8 101 L 400.6 97.9 L 402.5 94.7 L 404.4 91.3 L 406.2 87.9 L 408.1 84.4 L 410 80.8 L 411.8 77 L 413.7 73.2 L 415.6 69.3 L 417.4 65.2 L 419.3 61.1 L 421.2 56.8 L 423 52.5 L 424.9 48 L 426.8 43.4 L 428.6 38.7 L 430.5 33.9 L 432.4 29 L 434.2 24" strokeWidth="2.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="176.2" cy="157.5" r="4.2" className="fill-red-600 dark:fill-red-400" />
            <text x="176.2" y="145.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <circle cx="259.1" cy="157.5" r="4.2" className="fill-red-600 dark:fill-red-400" />
            <text x="259.1" y="145.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <circle cx="342.1" cy="157.5" r="4.2" className="fill-red-600 dark:fill-red-400" />
            <text x="342.1" y="145.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">3</text>
            <circle cx="93.2" cy="267.5" r="3.6" className="fill-blue-600 dark:fill-blue-400" />
            <text x="105.2" y="271.5" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">f(0) = −6</text>
            <text x="470" y="100" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：y = f(x)</text>
            <text x="470" y="124" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：f の根 1, 2, 3</text>
            <text x="470" y="154" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f(1) = 0 より</text>
            <text x="470" y="178" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x − 1 で割り切れる</text>
        </svg>
    );
}

export function Fig5_2_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="α = 7 + 2i を β = 2 − i で割る：α/β = 2.4 + 2.2i に最も近いガウス整数 q = 2 + 2i を選ぶと、|α/β − q|² = 0.2 < 1">
            <circle cx="87.1" cy="231.2" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="87.1" cy="150" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="87.1" cy="68.8" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="182.4" cy="231.2" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="182.4" cy="150" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="182.4" cy="68.8" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="277.6" cy="231.2" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="277.6" cy="150" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="277.6" cy="68.8" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="372.9" cy="231.2" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="372.9" cy="150" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="372.9" cy="68.8" r="2.8" className="fill-slate-700 dark:fill-slate-200" />
            <rect x="134.8" y="109.4" width="95.2" height="81.2" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <line x1="182.4" y1="150" x2="220.5" y2="133.8" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="182.4" cy="150" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="220.5" cy="133.8" r="5" className="fill-red-600 dark:fill-red-400" />
            <text x="174.4" y="172" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">q = 2 + 2i</text>
            <text x="230.5" y="123.8" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">α/β = 2.4 + 2.2i</text>
            <text x="87.1" y="296" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="182.4" y="296" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="277.6" y="296" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="372.9" y="296" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="22" y="235.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1i</text>
            <text x="22" y="154" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2i</text>
            <text x="22" y="72.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3i</text>
            <text x="450" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">黒点：ガウス整数</text>
            <text x="450" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：商 α/β（複素数）</text>
            <text x="450" y="138" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：最も近い q</text>
            <text x="450" y="170" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">r = α − qβ = 1</text>
            <text x="450" y="194" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">N(r) = 1 &lt; 5 = N(β)</text>
        </svg>
    );
}

export function Fig5_2_2() {
    return (
        <svg viewBox="0 0 640 320" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ガウス整数の格子上で、ノルム N(z) = a² + b² が 5 の元は ±2 ± i、±1 ± 2i の 8 個（5 = (2 + i)(2 − i)）。ノルム 3 の元はない">
            <path d="M 276.6 160 L 276.5 155.8 L 276.1 151.6 L 275.5 147.4 L 274.7 143.2 L 273.7 139.1 L 272.4 135 L 270.9 131 L 269.1 127.1 L 267.2 123.3 L 265 119.6 L 262.6 116 L 260.1 112.5 L 257.3 109.1 L 254.4 105.9 L 251.2 102.8 L 247.9 99.9 L 244.5 97.2 L 240.9 94.6 L 237.2 92.2 L 233.3 90 L 229.3 88 L 225.2 86.2 L 221 84.5 L 216.8 83.1 L 212.4 81.9 L 208 80.9 L 203.5 80.2 L 199.1 79.6 L 194.5 79.3 L 190 79.2 L 185.5 79.3 L 180.9 79.6 L 176.5 80.2 L 172 80.9 L 167.6 81.9 L 163.2 83.1 L 159 84.5 L 154.8 86.2 L 150.7 88 L 146.7 90 L 142.8 92.2 L 139.1 94.6 L 135.5 97.2 L 132.1 99.9 L 128.8 102.8 L 125.6 105.9 L 122.7 109.1 L 119.9 112.5 L 117.4 116 L 115 119.6 L 112.8 123.3 L 110.9 127.1 L 109.1 131 L 107.6 135 L 106.3 139.1 L 105.3 143.2 L 104.5 147.4 L 103.9 151.6 L 103.5 155.8 L 103.4 160 L 103.5 164.2 L 103.9 168.4 L 104.5 172.6 L 105.3 176.8 L 106.3 180.9 L 107.6 185 L 109.1 189 L 110.9 192.9 L 112.8 196.7 L 115 200.4 L 117.4 204 L 119.9 207.5 L 122.7 210.9 L 125.6 214.1 L 128.8 217.2 L 132.1 220.1 L 135.5 222.8 L 139.1 225.4 L 142.8 227.8 L 146.7 230 L 150.7 232 L 154.8 233.8 L 159 235.5 L 163.2 236.9 L 167.6 238.1 L 172 239.1 L 176.5 239.8 L 180.9 240.4 L 185.5 240.7 L 190 240.8 L 194.5 240.7 L 199.1 240.4 L 203.5 239.8 L 208 239.1 L 212.4 238.1 L 216.8 236.9 L 221 235.5 L 225.2 233.8 L 229.3 232 L 233.3 230 L 237.2 227.8 L 240.9 225.4 L 244.5 222.8 L 247.9 220.1 L 251.2 217.2 L 254.4 214.1 L 257.3 210.9 L 260.1 207.5 L 262.6 204 L 265 200.4 L 267.2 196.7 L 269.1 192.9 L 270.9 189 L 272.4 185 L 273.7 180.9 L 274.7 176.8 L 275.5 172.6 L 276.1 168.4 L 276.5 164.2 L 276.6 160 Z" strokeWidth="1.4" fill="none" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 301.8 160 L 301.7 154.5 L 301.2 149.1 L 300.4 143.7 L 299.4 138.3 L 298 133 L 296.3 127.8 L 294.4 122.6 L 292.1 117.6 L 289.6 112.6 L 286.8 107.8 L 283.8 103.2 L 280.5 98.7 L 276.9 94.3 L 273.1 90.2 L 269.1 86.2 L 264.8 82.5 L 260.4 78.9 L 255.7 75.6 L 250.9 72.5 L 245.9 69.6 L 240.8 67 L 235.5 64.7 L 230.1 62.6 L 224.5 60.8 L 218.9 59.2 L 213.2 57.9 L 207.5 56.9 L 201.7 56.2 L 195.9 55.8 L 190 55.7 L 184.1 55.8 L 178.3 56.2 L 172.5 56.9 L 166.8 57.9 L 161.1 59.2 L 155.5 60.8 L 149.9 62.6 L 144.5 64.7 L 139.2 67 L 134.1 69.6 L 129.1 72.5 L 124.3 75.6 L 119.6 78.9 L 115.2 82.5 L 110.9 86.2 L 106.9 90.2 L 103.1 94.3 L 99.5 98.7 L 96.2 103.2 L 93.2 107.8 L 90.4 112.6 L 87.9 117.6 L 85.6 122.6 L 83.7 127.8 L 82 133 L 80.6 138.3 L 79.6 143.7 L 78.8 149.1 L 78.3 154.5 L 78.2 160 L 78.3 165.5 L 78.8 170.9 L 79.6 176.3 L 80.6 181.7 L 82 187 L 83.7 192.2 L 85.6 197.4 L 87.9 202.4 L 90.4 207.4 L 93.2 212.2 L 96.2 216.8 L 99.5 221.3 L 103.1 225.7 L 106.9 229.8 L 110.9 233.8 L 115.2 237.5 L 119.6 241.1 L 124.3 244.4 L 129.1 247.5 L 134.1 250.4 L 139.2 253 L 144.5 255.3 L 149.9 257.4 L 155.5 259.2 L 161.1 260.8 L 166.8 262.1 L 172.5 263.1 L 178.3 263.8 L 184.1 264.2 L 190 264.3 L 195.9 264.2 L 201.7 263.8 L 207.5 263.1 L 213.2 262.1 L 218.9 260.8 L 224.5 259.2 L 230.1 257.4 L 235.5 255.3 L 240.8 253 L 245.9 250.4 L 250.9 247.5 L 255.7 244.4 L 260.4 241.1 L 264.8 237.5 L 269.1 233.8 L 273.1 229.8 L 276.9 225.7 L 280.5 221.3 L 283.8 216.8 L 286.8 212.2 L 289.6 207.4 L 292.1 202.4 L 294.4 197.4 L 296.3 192.2 L 298 187 L 299.4 181.7 L 300.4 176.3 L 301.2 170.9 L 301.7 165.5 L 301.8 160 Z" strokeWidth="1.8" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="40" cy="300" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="40" cy="253.3" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="40" cy="206.7" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="40" cy="160" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="40" cy="113.3" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="40" cy="66.7" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="40" cy="20" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="90" cy="300" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="90" cy="253.3" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="90" cy="206.7" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="90" cy="160" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="90" cy="113.3" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="90" cy="66.7" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="90" cy="20" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="140" cy="300" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="140" cy="253.3" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="140" cy="206.7" r="3.6" className="fill-green-600 dark:fill-green-400" />
            <circle cx="140" cy="160" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="140" cy="113.3" r="3.6" className="fill-green-600 dark:fill-green-400" />
            <circle cx="140" cy="66.7" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="140" cy="20" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="300" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="253.3" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="206.7" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="160" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="113.3" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="66.7" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="20" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="240" cy="300" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="240" cy="253.3" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="240" cy="206.7" r="3.6" className="fill-green-600 dark:fill-green-400" />
            <circle cx="240" cy="160" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="240" cy="113.3" r="3.6" className="fill-green-600 dark:fill-green-400" />
            <circle cx="240" cy="66.7" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="240" cy="20" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="290" cy="300" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="290" cy="253.3" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="290" cy="206.7" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="290" cy="160" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="290" cy="113.3" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="290" cy="66.7" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="290" cy="20" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="340" cy="300" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="340" cy="253.3" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="340" cy="206.7" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="340" cy="160" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="340" cy="113.3" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="340" cy="66.7" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="340" cy="20" r="2.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="160" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="304" y="107.3" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">2 + i</text>
            <text x="304" y="220.7" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">2 − i</text>
            <text x="234" y="105.3" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">1 + i</text>
            <text x="400" y="80" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：N = 5 の 8 個（素元）</text>
            <text x="400" y="104" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">緑：N = 2 の 4 個（1 + i と同伴）</text>
            <text x="400" y="128" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">破線：N = 3 → 格子点なし</text>
            <text x="400" y="162" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5 = (2 + i)(2 − i)</text>
            <text x="400" y="186" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2 = −i(1 + i)²</text>
        </svg>
    );
}

export function Fig7_5_1() {
    return (
        <svg viewBox="0 0 820 350" className="w-full max-w-[820px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="整域の包含：体 ⊂ ED ⊂ PID ⊂ UFD ⊂ 整域。各階層で止まる例：Z[√−5]、Z[x]、Z[(1+√−19)/2]、Z">
            <ellipse cx="225" cy="178" rx="215" ry="160" strokeWidth="2.2" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="225" cy="178" rx="175" ry="130" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="225" cy="178" rx="135" ry="100" strokeWidth="2.2" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <ellipse cx="225" cy="178" rx="95" ry="70" strokeWidth="2.2" fill="none" className="stroke-amber-600 dark:stroke-amber-400" />
            <ellipse cx="225" cy="178" rx="50" ry="38" strokeWidth="2.2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="225" y="38" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">整域</text>
            <text x="225" y="68" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">UFD</text>
            <text x="225" y="98" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">PID</text>
            <text x="225" y="129" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ED</text>
            <text x="225" y="183" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">体</text>
            <circle cx="307.4" cy="46.6" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="307.4" y1="46.6" x2="455" y2="46.6" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="462" y="50.6" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z[√−5]：整域だが UFD でない</text>
            <circle cx="343.7" cy="104.1" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="343.7" y1="104.1" x2="455" y2="104.1" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="462" y="108.1" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z[x]：UFD だが PID でない</text>
            <circle cx="333.1" cy="148.9" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="333.1" y1="148.9" x2="455" y2="148.9" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="462" y="152.9" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z[(1+√−19)/2]：PID だが ED でない</text>
            <circle cx="276.3" cy="216.2" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="276.3" y1="216.2" x2="455" y2="216.2" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="462" y="220.2" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Z：ED だが体でない</text>
            <circle cx="252.1" cy="181.6" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="252.1" y1="181.6" x2="455" y2="181.6" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="462" y="185.6" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Q：体</text>
        </svg>
    );
}
