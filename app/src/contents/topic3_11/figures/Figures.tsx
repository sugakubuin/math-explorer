// 多重線形代数学I（3-11）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_1_1() {
    return (
        <svg viewBox="0 0 640 330" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="R² の基底 v₁ = (1, 1)、v₂ = (1, −1) と双対基底 v¹ = (x+y)/2、v² = (x−y)/2 の等位線：v¹ = 0, 1（青）、v² = 0, 1（赤）">
            <defs>
                <marker id="X111-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="X111-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="65" y1="307.9" x2="65" y2="22.1" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="140" y1="307.9" x2="140" y2="22.1" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="215" y1="307.9" x2="215" y2="22.1" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="290" y1="307.9" x2="290" y2="22.1" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="365" y1="307.9" x2="365" y2="22.1" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="65" y1="307.9" x2="365" y2="307.9" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="65" y1="236.4" x2="365" y2="236.4" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="65" y1="165" x2="365" y2="165" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="65" y1="93.6" x2="365" y2="93.6" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="65" y1="22.1" x2="365" y2="22.1" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="57.5" y1="15" x2="372.5" y2="315" strokeWidth="1.8" strokeDasharray="5 4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="207.5" y1="15" x2="410" y2="207.9" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="57.5" y1="315" x2="372.5" y2="15" strokeWidth="1.8" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="207.5" y1="315" x2="410" y2="122.1" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="215" y1="165" x2="290" y2="93.6" strokeWidth="2.8" markerEnd="url(#X111-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="215" y1="165" x2="290" y2="236.4" strokeWidth="2.8" markerEnd="url(#X111-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="280" y="83.6" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">v₁ = (1, 1)</text>
            <text x="280" y="256.4" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">v₂ = (1, −1)</text>
            <text x="430" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青の直線：v¹ = 0（破線）、v¹ = 1</text>
            <text x="430" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤の直線：v² = 0（破線）、v² = 1</text>
            <text x="430" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v¹(v₁) = 1、v¹(v₂) = 0</text>
            <text x="430" y="170" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v²(v₁) = 0、v²(v₂) = 1</text>
        </svg>
    );
}

export function Fig2_4_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="R² の形式 η(v, w) = v₁w₁ − v₂w₂：η(v, v) = 0 となる零ベクトルの直線 v₁ = ±v₂。v = (1, 1) は零でないが η(v, v) = 0、v♭ = e¹ − e²">
            <defs>
                <marker id="X241-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="X241-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="57.5" y1="285" x2="342.5" y2="15" strokeWidth="1.8" strokeDasharray="6 4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="57.5" y1="15" x2="342.5" y2="285" strokeWidth="1.6" strokeDasharray="6 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="20" y1="150" x2="386" y2="150" strokeWidth="1.3" markerEnd="url(#X241-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="200" y1="285" x2="200" y2="9" strokeWidth="1.3" markerEnd="url(#X241-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="200" y1="150" x2="275" y2="78.9" strokeWidth="2.8" markerEnd="url(#X241-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="285" y="96.9" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">v = (1, 1)</text>
            <text x="336.5" y="138" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">η(v, v) &gt; 0</text>
            <text x="208" y="29.7" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">η(v, v) &lt; 0</text>
            <text x="400" y="80" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">破線：η(v, v) = 0（v₁ = ±v₂）</text>
            <text x="400" y="104" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤の破線：ker v♭ = &#123;w₁ = w₂&#125;</text>
            <text x="400" y="136" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">v = (1, 1) は零ベクトルでない</text>
            <text x="400" y="160" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">η(v, v) = 1 − 1 = 0</text>
            <text x="400" y="184" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v♭(v) = 0（v は ker v♭ 上）</text>
        </svg>
    );
}

export function Fig3_1_1() {
    return (
        <svg viewBox="0 0 640 310" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="基底の取り替え e′₁ = e₁ + e₂、e′₂ = e₁ − e₂：ベクトル v = (3, 1) の新しい成分は (2, 1)、すなわち v = 2e′₁ + e′₂">
            <defs>
                <marker id="X311-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="X311-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="X311-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="30" y1="249.8" x2="30" y2="15" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="86" y1="249.8" x2="86" y2="15" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="141.9" y1="249.8" x2="141.9" y2="15" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="197.9" y1="249.8" x2="197.9" y2="15" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="253.8" y1="249.8" x2="253.8" y2="15" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="309.8" y1="249.8" x2="309.8" y2="15" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="30" y1="249.8" x2="309.8" y2="249.8" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="30" y1="191.1" x2="309.8" y2="191.1" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="30" y1="132.4" x2="309.8" y2="132.4" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="30" y1="73.7" x2="309.8" y2="73.7" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="30" y1="15" x2="309.8" y2="15" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="30" y1="191.1" x2="327" y2="191.1" strokeWidth="1.3" markerEnd="url(#X311-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="86" y1="285" x2="86" y2="9" strokeWidth="1.3" markerEnd="url(#X311-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="86" y1="191.1" x2="141.9" y2="191.1" strokeWidth="2.0" markerEnd="url(#X311-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="86" y1="191.1" x2="86" y2="132.4" strokeWidth="2.0" markerEnd="url(#X311-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="145.9" y="208.1" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">e₁</text>
            <text x="78" y="136.4" fontSize="13" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">e₂</text>
            <line x1="86" y1="191.1" x2="141.9" y2="132.4" strokeWidth="2.8" markerEnd="url(#X311-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="86" y1="191.1" x2="141.9" y2="249.8" strokeWidth="2.8" markerEnd="url(#X311-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="135.9" y="124.4" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">e′₁</text>
            <text x="147.9" y="261.8" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">e′₂</text>
            <line x1="86" y1="191.1" x2="197.9" y2="73.7" strokeWidth="1.8" strokeDasharray="4 3" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="197.9" y1="73.7" x2="253.8" y2="132.4" strokeWidth="1.8" strokeDasharray="4 3" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="197.9" cy="73.7" r="3.4" className="fill-red-600 dark:fill-red-400" />
            <circle cx="253.8" cy="132.4" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="191.9" y="65.7" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2e′₁</text>
            <text x="261.8" y="128.4" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v = (3, 1)</text>
            <text x="350" y="80" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">灰：標準基底 e₁, e₂</text>
            <text x="350" y="104" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">赤・青：新しい基底 e′₁, e′₂</text>
            <text x="350" y="136" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v = 3e₁ + e₂</text>
            <text x="350" y="160" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">  = 2e′₁ + e′₂</text>
            <text x="350" y="192" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Qv = ½(4, 2) = (2, 1)</text>
        </svg>
    );
}

export function Fig5_1_1() {
    return (
        <svg viewBox="0 0 640 230" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="R² の基底の向き：標準基底 (e₁, e₂)（正）と比べて、(e₂, e₁) と (e₁+e₂, e₁−e₂) は逆の向き、(e₁+e₂, −e₁+e₂) は同じ向き">
            <defs>
                <marker id="X511-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="X511-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="X511-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <rect x="14" y="50" width="132" height="132" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <text x="80" y="32" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(e₁, e₂)</text>
            <line x1="80" y1="116" x2="121.2" y2="116" strokeWidth="2.6" markerEnd="url(#X511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="80" y1="116" x2="80" y2="74.8" strokeWidth="2.6" markerEnd="url(#X511-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="129.5" y="120" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1</text>
            <text x="80" y="70.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <path d="M 98.6 116 L 98.5 115 L 98.5 114.1 L 98.3 113.1 L 98.2 112.1 L 97.9 111.2 L 97.7 110.3 L 97.3 109.3 L 97 108.4 L 96.5 107.6 L 96.1 106.7 L 95.6 105.9 L 95 105.1 L 94.4 104.3 L 93.8 103.6 L 93.1 102.9 L 92.4 102.2 L 91.7 101.6 L 90.9 101 L 90.1 100.4 L 89.3 99.9 L 88.4 99.5 L 87.6 99 L 86.7 98.7 L 85.7 98.3 L 84.8 98.1 L 83.9 97.8 L 82.9 97.7 L 81.9 97.5 L 81 97.5" strokeWidth="1.8" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="81" y1="97.5" x2="80" y2="97.4" strokeWidth="1.8" markerEnd="url(#X511-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="80" y="206" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">基準：det = 1</text>
            <rect x="174" y="50" width="132" height="132" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <text x="240" y="32" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(e₂, e₁)</text>
            <line x1="240" y1="116" x2="240" y2="74.8" strokeWidth="2.6" markerEnd="url(#X511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="240" y1="116" x2="281.2" y2="116" strokeWidth="2.6" markerEnd="url(#X511-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="240" y="70.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1</text>
            <text x="289.5" y="120" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <path d="M 240 97.4 L 241 97.5 L 241.9 97.5 L 242.9 97.7 L 243.9 97.8 L 244.8 98.1 L 245.7 98.3 L 246.7 98.7 L 247.6 99 L 248.4 99.5 L 249.3 99.9 L 250.1 100.4 L 250.9 101 L 251.7 101.6 L 252.4 102.2 L 253.1 102.9 L 253.8 103.6 L 254.4 104.3 L 255 105.1 L 255.6 105.9 L 256.1 106.7 L 256.5 107.6 L 257 108.4 L 257.3 109.3 L 257.7 110.3 L 257.9 111.2 L 258.2 112.1 L 258.3 113.1 L 258.5 114.1 L 258.5 115" strokeWidth="1.8" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="258.5" y1="115" x2="258.6" y2="116" strokeWidth="1.8" markerEnd="url(#X511-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="240" y="206" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">det = −1：逆</text>
            <rect x="334" y="50" width="132" height="132" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <text x="400" y="32" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(e₁+e₂, e₁−e₂)</text>
            <line x1="400" y1="116" x2="441.2" y2="74.8" strokeWidth="2.6" markerEnd="url(#X511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="400" y1="116" x2="441.2" y2="157.2" strokeWidth="2.6" markerEnd="url(#X511-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="449.5" y="70.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1</text>
            <text x="449.5" y="169.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <path d="M 413.1 102.9 L 413.8 103.6 L 414.4 104.3 L 415 105.1 L 415.6 105.9 L 416.1 106.7 L 416.5 107.6 L 417 108.4 L 417.3 109.3 L 417.7 110.3 L 417.9 111.2 L 418.2 112.1 L 418.3 113.1 L 418.5 114.1 L 418.5 115 L 418.6 116 L 418.5 117 L 418.5 117.9 L 418.3 118.9 L 418.2 119.9 L 417.9 120.8 L 417.7 121.7 L 417.3 122.7 L 417 123.6 L 416.5 124.4 L 416.1 125.3 L 415.6 126.1 L 415 126.9 L 414.4 127.7 L 413.8 128.4" strokeWidth="1.8" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="413.8" y1="128.4" x2="413.1" y2="129.1" strokeWidth="1.8" markerEnd="url(#X511-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="400" y="206" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">det = −2：逆</text>
            <rect x="494" y="50" width="132" height="132" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-300 dark:stroke-slate-600" />
            <text x="560" y="32" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(e₁+e₂, −e₁+e₂)</text>
            <line x1="560" y1="116" x2="601.2" y2="74.8" strokeWidth="2.6" markerEnd="url(#X511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="560" y1="116" x2="518.8" y2="74.8" strokeWidth="2.6" markerEnd="url(#X511-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="609.5" y="70.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1</text>
            <text x="510.5" y="70.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <path d="M 573.1 102.9 L 572.4 102.2 L 571.7 101.6 L 570.9 101 L 570.1 100.4 L 569.3 99.9 L 568.4 99.5 L 567.6 99 L 566.7 98.7 L 565.7 98.3 L 564.8 98.1 L 563.9 97.8 L 562.9 97.7 L 561.9 97.5 L 561 97.5 L 560 97.4 L 559 97.5 L 558.1 97.5 L 557.1 97.7 L 556.1 97.8 L 555.2 98.1 L 554.3 98.3 L 553.3 98.7 L 552.4 99 L 551.6 99.5 L 550.7 99.9 L 549.9 100.4 L 549.1 101 L 548.3 101.6 L 547.6 102.2" strokeWidth="1.8" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="547.6" y1="102.2" x2="546.9" y2="102.9" strokeWidth="1.8" markerEnd="url(#X511-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="560" y="206" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">det = 2：同じ</text>
        </svg>
    );
}

export function Fig5_2_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="v = (3, 1)、w = (1, 2) の張る平行四辺形の面積：4 × 3 の長方形（12）から 4 つの直角三角形（3/2, 1, 3/2, 1）と 2 つの単位正方形を除いて 5">
            <defs>
                <marker id="X521-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="X521-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <rect x="58" y="43.4" width="280" height="213.2" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 58 256.6 L 268 256.6 L 268 185.5 Z" strokeWidth="1.2" className="fill-green-500/20 stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 268 185.5 L 338 185.5 L 338 43.4 Z" strokeWidth="1.2" className="fill-green-500/20 stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 128 114.5 L 128 43.4 L 338 43.4 Z" strokeWidth="1.2" className="fill-green-500/20 stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 58 256.6 L 58 114.5 L 128 114.5 Z" strokeWidth="1.2" className="fill-green-500/20 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="268" y="185.5" width="70" height="71.1" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="58" y="43.4" width="70" height="71.1" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 58 256.6 L 268 185.5 L 338 43.4 L 128 114.5 Z" strokeWidth="2.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="226" y="239.3" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3/2</text>
            <text x="320.5" y="139.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="191" y="65.2" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3/2</text>
            <text x="75.5" y="175.3" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="303" y="225.1" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="93" y="82.9" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="58" y1="256.6" x2="268" y2="185.5" strokeWidth="2.8" markerEnd="url(#X521-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="58" y1="256.6" x2="128" y2="114.5" strokeWidth="2.8" markerEnd="url(#X521-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="274" y="201.5" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">v = (3, 1)</text>
            <text x="122" y="104.5" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">w = (1, 2)</text>
            <text x="198" y="154" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">面積 5</text>
            <text x="400" y="80" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：平行四辺形 Ω(v, w) = 5</text>
            <text x="400" y="104" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">黄・橙：除く 6 個の図形</text>
            <text x="400" y="136" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">12 − (3/2 + 1 + 3/2 + 1) − 2</text>
            <text x="400" y="160" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">= 12 − 5 − 2 = 5</text>
        </svg>
    );
}

export function Fig5_2_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="単位正方形の像：diag(2, 3) は 2 × 3 の長方形（面積 6）、せん断 ((1, 1), (0, 1)) は e₁ と e₁ + e₂ の張る平行四辺形（面積 1）">
            <defs>
                <marker id="X522-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="X522-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="X522-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="20" y1="230.8" x2="212" y2="230.8" strokeWidth="1.3" markerEnd="url(#X522-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="44.8" y1="255.6" x2="44.8" y2="14" strokeWidth="1.3" markerEnd="url(#X522-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="119.2" x2="584" y2="119.2" strokeWidth="1.3" markerEnd="url(#X522-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="354.8" y1="144" x2="354.8" y2="14" strokeWidth="1.3" markerEnd="url(#X522-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="44.8" y="168.8" width="62" height="62" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="44.8" y="44.8" width="124" height="186" strokeWidth="2.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="44.8" y="168.8" width="62" height="62" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <line x1="44.8" y1="230.8" x2="168.8" y2="230.8" strokeWidth="2.6" markerEnd="url(#X522-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="44.8" y1="230.8" x2="44.8" y2="44.8" strokeWidth="2.6" markerEnd="url(#X522-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="172.8" y="248.8" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2e₁</text>
            <text x="36.8" y="48.8" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">3e₂</text>
            <text x="106.8" y="129.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">面積 6</text>
            <text x="75.8" y="203.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="106.8" y="270.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">diag(2, 3)</text>
            <rect x="354.8" y="57.2" width="62" height="62" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 354.8 119.2 L 416.8 119.2 L 478.8 57.2 L 416.8 57.2 Z" strokeWidth="2.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="354.8" y1="119.2" x2="416.8" y2="119.2" strokeWidth="2.6" markerEnd="url(#X522-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="354.8" y1="119.2" x2="416.8" y2="57.2" strokeWidth="2.6" markerEnd="url(#X522-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="418.8" y="137.2" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">e₁</text>
            <text x="410.8" y="49.2" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">e₁ + e₂</text>
            <text x="416.8" y="93.2" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">面積 1</text>
            <text x="447.8" y="159.2" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">せん断（行列式 1）</text>
        </svg>
    );
}

export function Fig5_3_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="正規直交基底 u = (cos θ, sin θ)、w = (−sin θ, cos θ)（θ = 30° の場合）：標準基底を回転したもので、Ω_g(u, w) = 1（正の基底）">
            <defs>
                <marker id="X531-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="X531-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="X531-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="30" y1="165" x2="336" y2="165" strokeWidth="1.3" markerEnd="url(#X531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="180" y1="265" x2="180" y2="9" strokeWidth="1.3" markerEnd="url(#X531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 280 165 L 279.9 159.8 L 279.5 154.5 L 278.8 149.4 L 277.8 144.2 L 276.6 139.1 L 275.1 134.1 L 273.4 129.2 L 271.4 124.3 L 269.1 119.6 L 266.6 115 L 263.9 110.5 L 260.9 106.2 L 257.7 102.1 L 254.3 98.1 L 250.7 94.3 L 246.9 90.7 L 242.9 87.3 L 238.8 84.1 L 234.5 81.1 L 230 78.4 L 225.4 75.9 L 220.7 73.6 L 215.8 71.6 L 210.9 69.9 L 205.9 68.4 L 200.8 67.2 L 195.6 66.2 L 190.5 65.5 L 185.2 65.1 L 180 65 L 174.8 65.1 L 169.5 65.5 L 164.4 66.2 L 159.2 67.2 L 154.1 68.4 L 149.1 69.9 L 144.2 71.6 L 139.3 73.6 L 134.6 75.9 L 130 78.4 L 125.5 81.1 L 121.2 84.1 L 117.1 87.3 L 113.1 90.7 L 109.3 94.3 L 105.7 98.1 L 102.3 102.1 L 99.1 106.2 L 96.1 110.5 L 93.4 115 L 90.9 119.6 L 88.6 124.3 L 86.6 129.2 L 84.9 134.1 L 83.4 139.1 L 82.2 144.2 L 81.2 149.4 L 80.5 154.5 L 80.1 159.8 L 80 165 L 80.1 170.2 L 80.5 175.5 L 81.2 180.6 L 82.2 185.8 L 83.4 190.9 L 84.9 195.9 L 86.6 200.8 L 88.6 205.7 L 90.9 210.4 L 93.4 215 L 96.1 219.5 L 99.1 223.8 L 102.3 227.9 L 105.7 231.9 L 109.3 235.7 L 113.1 239.3 L 117.1 242.7 L 121.2 245.9 L 125.5 248.9 L 130 251.6 L 134.6 254.1 L 139.3 256.4 L 144.2 258.4 L 149.1 260.1 L 154.1 261.6 L 159.2 262.8 L 164.4 263.8 L 169.5 264.5 L 174.8 264.9 L 180 265 L 185.2 264.9 L 190.5 264.5 L 195.6 263.8 L 200.8 262.8 L 205.9 261.6 L 210.9 260.1 L 215.8 258.4 L 220.7 256.4 L 225.4 254.1 L 230 251.6 L 234.5 248.9 L 238.8 245.9 L 242.9 242.7 L 246.9 239.3 L 250.7 235.7 L 254.3 231.9 L 257.7 227.9 L 260.9 223.8 L 263.9 219.5 L 266.6 215 L 269.1 210.4 L 271.4 205.7 L 273.4 200.8 L 275.1 195.9 L 276.6 190.9 L 277.8 185.8 L 278.8 180.6 L 279.5 175.5 L 279.9 170.2 L 280 165 Z" strokeWidth="1.2" fill="none" strokeDasharray="4 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="180" y1="165" x2="280" y2="165" strokeWidth="2.0" markerEnd="url(#X531-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="180" y1="165" x2="180" y2="65" strokeWidth="2.0" markerEnd="url(#X531-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="180" y1="165" x2="266.6" y2="115" strokeWidth="2.8" markerEnd="url(#X531-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="180" y1="165" x2="130" y2="78.4" strokeWidth="2.8" markerEnd="url(#X531-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 220 165 L 220 164 L 219.9 162.9 L 219.9 161.9 L 219.8 160.8 L 219.7 159.8 L 219.5 158.7 L 219.3 157.7 L 219.1 156.7 L 218.9 155.7 L 218.6 154.6 L 218.4 153.6 L 218 152.6 L 217.7 151.6 L 217.3 150.7 L 217 149.7 L 216.5 148.7 L 216.1 147.8 L 215.6 146.8 L 215.2 145.9 L 214.6 145" strokeWidth="1.6" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <text x="242" y="160" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">θ</text>
            <text x="284" y="182" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">e₁</text>
            <text x="188" y="79" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">e₂</text>
            <text x="274.6" y="109" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">u</text>
            <text x="124" y="72.4" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">w</text>
            <text x="350" y="80" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Ω_g(u, w) = cos²θ + sin²θ = 1</text>
            <text x="350" y="104" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">→ (u, w) は正の正規直交基底</text>
            <text x="350" y="136" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Ω_g(w, u) = −1</text>
            <text x="350" y="160" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">→ (w, u) は負の正規直交基底</text>
        </svg>
    );
}

export function Fig5_3_2() {
    return (
        <svg viewBox="0 0 640 270" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="斜交基底 b₁ = (1, 0)、b₂ = (1, 1) の張る平行四辺形：底辺 1、高さ 1 で面積 1。グラム行列 g = ((1, 1), (1, 2))、det g = 1">
            <defs>
                <marker id="X532-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="X532-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="X532-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="62" y1="151" x2="62" y2="71" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="142" y1="151" x2="142" y2="71" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="222" y1="151" x2="222" y2="71" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="62" y1="151" x2="222" y2="151" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="62" y1="71" x2="222" y2="71" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="30" y1="151" x2="276" y2="151" strokeWidth="1.3" markerEnd="url(#X532-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="183" x2="62" y2="9" strokeWidth="1.3" markerEnd="url(#X532-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 62 151 L 142 151 L 222 71 L 142 71 Z" strokeWidth="2.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="62" y1="151" x2="142" y2="151" strokeWidth="2.8" markerEnd="url(#X532-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="62" y1="151" x2="142" y2="71" strokeWidth="2.8" markerEnd="url(#X532-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="102" y="169" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">b₁</text>
            <text x="92" y="105" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">b₂</text>
            <line x1="142" y1="71" x2="142" y2="151" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="146" y="115" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">高さ 1</text>
            <text x="330" y="70" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">底辺 = |b₁| = 1</text>
            <text x="330" y="94" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">高さ = 1</text>
            <text x="330" y="118" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">面積 = Ω_g(b₁, b₂) = 1</text>
            <text x="330" y="150" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">g₁₁ = 1、g₁₂ = 1、g₂₂ = 2</text>
            <text x="330" y="174" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">det(gᵢⱼ) = 2 − 1 = 1</text>
        </svg>
    );
}
