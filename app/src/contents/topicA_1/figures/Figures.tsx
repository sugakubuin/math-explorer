// グラフ理論の図
// scratchpad の生成スクリプトから出力したもの。

export function FigA1a() {
    return (
        <svg viewBox="0 0 420 150" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="道グラフ P3 と完全グラフ K3">
            <line x1="30" y1="70" x2="90" y2="70" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="90" y1="70" x2="150" y2="70" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="30" cy="70" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="30" y="74.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="90" cy="70" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="90" y="74.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="150" cy="70" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="150" y="74.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <line x1="320" y1="22" x2="363.3" y2="97" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="363.3" y1="97" x2="276.7" y2="97" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="276.7" y1="97" x2="320" y2="22" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="320" cy="22" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="320" y="26.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="363.3" cy="97" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="363.3" y="101.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="276.7" cy="97" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="276.7" y="101.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="90" y="138" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">P<tspan fontSize="10" dy="4">3</tspan></text>
            <text x="320" y="138" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">K<tspan fontSize="10" dy="4">3</tspan></text>
        </svg>
    );
}

export function FigA1b() {
    return (
        <svg viewBox="0 0 420 250" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ケーニヒスベルクの橋の多重グラフ">
            <path d="M 170 125 Q 196 77.5 170 30" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 170 125 Q 144 172.5 170 220" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 170 125 Q 144 77.5 170 30" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 170 125 Q 196 172.5 170 220" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="170" y1="125" x2="330" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="170" y1="30" x2="330" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="170" y1="220" x2="330" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="170" cy="125" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="170" y="130" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A</text>
            <circle cx="170" cy="30" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="170" y="35" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <circle cx="170" cy="220" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="170" y="225" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C</text>
            <circle cx="330" cy="125" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="330" y="130" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">D</text>
            <text x="76" y="34" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">北岸</text>
            <text x="76" y="129" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">中州</text>
            <text x="76" y="224" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">南岸</text>
            <text x="386" y="129" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">東側</text>
        </svg>
    );
}

export function FigA1c() {
    return (
        <svg viewBox="0 0 420 180" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="同型な2つのグラフ">
            <line x1="40" y1="30" x2="140" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="140" y1="30" x2="140" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="140" y1="130" x2="40" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="130" x2="40" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="40" cy="30" r="12" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="40" cy="30" r="12" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="40" y="34.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="140" cy="30" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="140" cy="30" r="12" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="140" y="34.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="140" cy="130" r="12" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="140" cy="130" r="12" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="140" y="134.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="40" cy="130" r="12" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="40" cy="130" r="12" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="40" y="134.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="280" y1="30" x2="380" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="380" y1="130" x2="380" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="380" y1="30" x2="280" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="280" y1="130" x2="280" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="280" cy="30" r="12" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="280" cy="30" r="12" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="280" y="34.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="380" cy="130" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="380" cy="130" r="12" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="380" y="134.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c</text>
            <circle cx="380" cy="30" r="12" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="380" cy="30" r="12" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="380" y="34.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="280" cy="130" r="12" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="280" cy="130" r="12" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="280" y="134.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">d</text>
            <text x="90" y="168" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">G<tspan fontSize="10" dy="4">1</tspan></text>
            <text x="330" y="168" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">G<tspan fontSize="10" dy="4">2</tspan></text>
            <text x="210" y="87" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">≅</text>
        </svg>
    );
}

export function FigA1d() {
    return (
        <svg viewBox="0 0 420 170" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="次数列の異なる2つのグラフ">
            <line x1="40" y1="30" x2="130" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="130" y1="30" x2="130" y2="120" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="130" y1="120" x2="40" y2="120" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="120" x2="40" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="40" cy="30" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="130" cy="30" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="130" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="130" cy="120" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="130" y="124.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="40" cy="120" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="124.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="250" y1="30" x2="250" y2="120" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="250" y1="120" x2="320" y2="75" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="320" y1="75" x2="250" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="320" y1="75" x2="390" y2="75" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="250" cy="30" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="250" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="250" cy="120" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="250" y="124.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="320" cy="75" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="320" y="79.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="390" cy="75" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="390" y="79.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="85" y="158" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">次数列 2, 2, 2, 2</text>
            <text x="320" y="158" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">次数列 3, 2, 2, 1</text>
            <text x="195" y="82" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">≇</text>
        </svg>
    );
}

export function FigA1e() {
    return (
        <svg viewBox="0 0 420 170" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="C5 とその補グラフ">
            <line x1="105" y1="18" x2="164" y2="60.8" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="164" y1="60.8" x2="141.4" y2="130.2" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="141.4" y1="130.2" x2="68.6" y2="130.2" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="68.6" y1="130.2" x2="46" y2="60.8" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="46" y1="60.8" x2="105" y2="18" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="105" cy="18" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="105" y="22.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <circle cx="164" cy="60.8" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="164" y="65.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="141.4" cy="130.2" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="141.4" y="134.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="68.6" cy="130.2" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="68.6" y="134.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="46" cy="60.8" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="46" y="65.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="315" y1="18" x2="351.4" y2="130.2" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="351.4" y1="130.2" x2="256" y2="60.8" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="256" y1="60.8" x2="374" y2="60.8" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="374" y1="60.8" x2="278.6" y2="130.2" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="278.6" y1="130.2" x2="315" y2="18" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="315" cy="18" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="315" y="22.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <circle cx="374" cy="60.8" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="374" y="65.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="351.4" cy="130.2" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="351.4" y="134.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="278.6" cy="130.2" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="278.6" y="134.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="256" cy="60.8" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="256" y="65.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="105" y="162" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">C<tspan fontSize="10" dy="4">5</tspan></text>
            <text x="315" y="162" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">補グラフ</text>
        </svg>
    );
}

export function FigA1f() {
    return (
        <svg viewBox="0 0 440 160" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="K2 の直積で得る四角形と立方体">
            <line x1="30" y1="100" x2="90" y2="100" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="30" cy="100" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="90" cy="100" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="160" y1="60" x2="240" y2="60" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="240" y1="60" x2="240" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="240" y1="130" x2="160" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="160" y1="130" x2="160" y2="60" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="160" cy="60" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="240" cy="60" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="240" cy="130" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="160" cy="130" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="310" y1="60" x2="390" y2="60" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="344" y1="24" x2="424" y2="24" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="310" y1="60" x2="344" y2="24" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="390" y1="60" x2="390" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="424" y1="24" x2="424" y2="94" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="390" y1="60" x2="424" y2="24" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="390" y1="130" x2="310" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="424" y1="94" x2="344" y2="94" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="390" y1="130" x2="424" y2="94" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="310" y1="130" x2="310" y2="60" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="344" y1="94" x2="344" y2="24" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="310" y1="130" x2="344" y2="94" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="310" cy="60" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="390" cy="60" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="390" cy="130" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="310" cy="130" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="344" cy="24" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="424" cy="24" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="424" cy="94" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="344" cy="94" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="60" y="152" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">K<tspan fontSize="10" dy="4">2</tspan></text>
            <text x="200" y="152" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">四角形</text>
            <text x="360" y="152" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">立方体</text>
            <text x="125" y="104" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">→</text>
            <text x="275" y="104" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">→</text>
        </svg>
    );
}

export function FigA1g() {
    return (
        <svg viewBox="0 0 420 300" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ペテルセングラフ">
            <line x1="210" y1="26" x2="333.6" y2="115.8" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="210" y1="26" x2="210" y2="90" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="210" y1="90" x2="248.8" y2="209.4" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="333.6" y1="115.8" x2="286.4" y2="261.2" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="333.6" y1="115.8" x2="272.8" y2="135.6" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="272.8" y1="135.6" x2="171.2" y2="209.4" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="286.4" y1="261.2" x2="133.6" y2="261.2" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="286.4" y1="261.2" x2="248.8" y2="209.4" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="248.8" y1="209.4" x2="147.2" y2="135.6" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="133.6" y1="261.2" x2="86.4" y2="115.8" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="133.6" y1="261.2" x2="171.2" y2="209.4" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="171.2" y1="209.4" x2="210" y2="90" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="86.4" y1="115.8" x2="210" y2="26" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="86.4" y1="115.8" x2="147.2" y2="135.6" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="147.2" y1="135.6" x2="272.8" y2="135.6" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="210" cy="26" r="15" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="26" r="15" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="30.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">12</text>
            <circle cx="333.6" cy="115.8" r="15" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="333.6" cy="115.8" r="15" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="333.6" y="120.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">34</text>
            <circle cx="286.4" cy="261.2" r="15" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="286.4" cy="261.2" r="15" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="286.4" y="265.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">15</text>
            <circle cx="133.6" cy="261.2" r="15" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="133.6" cy="261.2" r="15" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="133.6" y="265.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">23</text>
            <circle cx="86.4" cy="115.8" r="15" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="86.4" cy="115.8" r="15" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="86.4" y="120.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">45</text>
            <circle cx="210" cy="90" r="15" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="90" r="15" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="210" y="94.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">35</text>
            <circle cx="272.8" cy="135.6" r="15" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="272.8" cy="135.6" r="15" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="272.8" y="139.9" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">25</text>
            <circle cx="248.8" cy="209.4" r="15" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="248.8" cy="209.4" r="15" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="248.8" y="213.7" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">24</text>
            <circle cx="171.2" cy="209.4" r="15" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="171.2" cy="209.4" r="15" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="171.2" y="213.7" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">14</text>
            <circle cx="147.2" cy="135.6" r="15" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="147.2" cy="135.6" r="15" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="147.2" y="139.9" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">13</text>
        </svg>
    );
}

export function FigA1h() {
    return (
        <svg viewBox="0 0 440 200" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="小道と道の区別">
            <defs>
                <marker id="fa1h-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
            </defs>
            <line x1="40" y1="30" x2="160" y2="30" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="40" y1="30" x2="160" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="40" y1="30" x2="40" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="160" y1="30" x2="160" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="160" y1="30" x2="40" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="160" y1="150" x2="40" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="51" y1="30" x2="148" y2="30" strokeWidth="2.2" markerEnd="url(#fa1h-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="100" cy="30" r="8" strokeWidth="1" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="100" cy="30" r="8" strokeWidth="1" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="100" y="34" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="160" y1="41" x2="160" y2="138" strokeWidth="2.2" markerEnd="url(#fa1h-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="160" cy="90" r="8" strokeWidth="1" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="160" cy="90" r="8" strokeWidth="1" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="160" y="94" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="152.2" y1="142.2" x2="48.5" y2="38.5" strokeWidth="2.2" markerEnd="url(#fa1h-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="121.6" cy="111.6" r="8" strokeWidth="1" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="121.6" cy="111.6" r="8" strokeWidth="1" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="121.6" y="115.6" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <line x1="40" y1="41" x2="40" y2="138" strokeWidth="2.2" markerEnd="url(#fa1h-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="40" cy="68.4" r="8" strokeWidth="1" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="40" cy="68.4" r="8" strokeWidth="1" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="40" y="72.4" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="40" cy="30" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="160" cy="30" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="160" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="160" cy="150" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="160" y="154.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="40" cy="150" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="154.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="100" y="188" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">小道（頂点 1 を2回通る）</text>
            <line x1="270" y1="30" x2="390" y2="30" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="270" y1="30" x2="390" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="270" y1="30" x2="270" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="390" y1="30" x2="390" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="390" y1="30" x2="270" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="390" y1="150" x2="270" y2="150" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="281" y1="30" x2="378" y2="30" strokeWidth="2.2" markerEnd="url(#fa1h-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="330" cy="30" r="8" strokeWidth="1" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="330" cy="30" r="8" strokeWidth="1" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="330" y="34" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="390" y1="41" x2="390" y2="138" strokeWidth="2.2" markerEnd="url(#fa1h-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="390" cy="90" r="8" strokeWidth="1" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="390" cy="90" r="8" strokeWidth="1" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="390" y="94" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="379" y1="150" x2="282" y2="150" strokeWidth="2.2" markerEnd="url(#fa1h-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="330" cy="150" r="8" strokeWidth="1" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="330" cy="150" r="8" strokeWidth="1" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <text x="330" y="154" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="270" cy="30" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="270" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="390" cy="30" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="390" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="390" cy="150" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="390" y="154.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="270" cy="150" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="270" y="154.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="330" y="188" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">道</text>
        </svg>
    );
}

export function FigA1i() {
    return (
        <svg viewBox="0 0 420 150" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="橋と切断点">
            <line x1="50" y1="25" x2="50" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="125" x2="140" y2="75" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="140" y1="75" x2="50" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="280" y1="75" x2="370" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="370" y1="25" x2="370" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="370" y1="125" x2="280" y2="75" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="140" y1="75" x2="280" y2="75" strokeWidth="3" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="50" cy="25" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="50" cy="125" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="370" cy="25" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="370" cy="125" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="140" cy="75" r="12" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="140" cy="75" r="12" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="280" cy="75" r="12" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="280" cy="75" r="12" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="210" y="66" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">橋</text>
            <text x="140" y="108" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">切断点</text>
            <text x="280" y="108" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">切断点</text>
        </svg>
    );
}

export function FigA1j() {
    return (
        <svg viewBox="0 0 420 210" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="距離の偶奇による2色塗り">
            <line x1="50" y1="95" x2="180" y2="50" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="95" x2="180" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="180" y1="50" x2="310" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="180" y1="50" x2="310" y2="95" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="180" y1="140" x2="310" y2="95" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="180" y1="140" x2="310" y2="165" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="50" cy="95" r="13" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="50" cy="95" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="50" y="100" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">r</text>
            <circle cx="180" cy="50" r="13" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="180" cy="50" r="13" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="180" cy="140" r="13" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="180" cy="140" r="13" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="310" cy="25" r="13" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="310" cy="25" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="310" cy="95" r="13" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="310" cy="95" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="310" cy="165" r="13" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="310" cy="165" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="50" y="200" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">距離 0</text>
            <text x="180" y="200" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">距離 1</text>
            <text x="310" y="200" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">距離 2</text>
        </svg>
    );
}

export function FigA1k() {
    return (
        <svg viewBox="0 0 420 150" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="3点の有向閉路">
            <defs>
                <marker id="fa1k-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="217.7" y1="35.5" x2="271.7" y2="108.7" strokeWidth="1.8" markerEnd="url(#fa1k-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="267" y1="120" x2="154" y2="120" strokeWidth="1.8" markerEnd="url(#fa1k-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="147.7" y1="109.5" x2="201.7" y2="36.3" strokeWidth="1.8" markerEnd="url(#fa1k-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="210" cy="25" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="210" y="30" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="280" cy="120" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="280" y="125" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="140" cy="120" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="140" y="125" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c</text>
        </svg>
    );
}

export function FigA1l() {
    return (
        <svg viewBox="0 0 440 190" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="強連結成分と凝縮グラフ">
            <defs>
                <marker id="fa1l-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <ellipse cx="30" cy="85" rx="24" ry="68" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="178" cy="85" rx="74" ry="74" strokeWidth="1.4" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <path d="M 26 51.3 Q 14 85 26 118.7" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="25.3" y1="116.8" x2="26" y2="118.7" strokeWidth="1.5" markerEnd="url(#fa1l-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 34 118.7 Q 46 85 34 51.3" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="34.7" y1="53.2" x2="34" y2="51.3" strokeWidth="1.5" markerEnd="url(#fa1l-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="125.5" x2="119.1" y2="89.9" strokeWidth="1.5" markerEnd="url(#fa1l-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="139.8" y1="80.1" x2="209.3" y2="45.4" strokeWidth="1.5" markerEnd="url(#fa1l-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="220" y1="51" x2="220" y2="118" strokeWidth="1.5" markerEnd="url(#fa1l-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="210.2" y1="125.1" x2="140.7" y2="90.4" strokeWidth="1.5" markerEnd="url(#fa1l-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="30" cy="40" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="30" y="44.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="30" cy="130" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="30" y="134.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="130" cy="85" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="130" y="89.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="220" cy="40" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="220" y="44.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="220" cy="130" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="220" y="134.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <line x1="344" y1="85" x2="375" y2="85" strokeWidth="1.8" markerEnd="url(#fa1l-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="320" cy="85" r="22" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="320" cy="85" r="22" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="320" y="89.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">12</text>
            <circle cx="400" cy="85" r="22" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="400" cy="85" r="22" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="400" y="89.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">345</text>
            <text x="120" y="182" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">有向グラフ</text>
            <text x="360" y="182" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">凝縮グラフ</text>
        </svg>
    );
}

export function FigA1m() {
    return (
        <svg viewBox="0 0 450 180" className="w-full max-w-[450px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="DAG と位相ソート">
            <defs>
                <marker id="fa1m-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="28.1" y1="77.6" x2="71.2" y2="38.1" strokeWidth="1.5" markerEnd="url(#fa1m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="28.1" y1="92.4" x2="71.2" y2="131.9" strokeWidth="1.5" markerEnd="url(#fa1m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="88.1" y1="37.4" x2="131.2" y2="76.9" strokeWidth="1.5" markerEnd="url(#fa1m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="88.1" y1="132.6" x2="131.2" y2="93.1" strokeWidth="1.5" markerEnd="url(#fa1m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="20" cy="85" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="20" y="89.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="80" cy="30" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="80" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="80" cy="140" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="80" y="144.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="140" cy="85" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="140" y="89.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="221" y1="85" x2="273" y2="85" strokeWidth="1.5" markerEnd="url(#fa1m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="371" y1="85" x2="423" y2="85" strokeWidth="1.5" markerEnd="url(#fa1m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 219.7 77.9 Q 285 30 350.3 77.9" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="348.7" y1="76.7" x2="350.3" y2="77.9" strokeWidth="1.5" markerEnd="url(#fa1m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 294.7 92.1 Q 360 140 425.3 92.1" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="423.7" y1="93.3" x2="425.3" y2="92.1" strokeWidth="1.5" markerEnd="url(#fa1m-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="210" cy="85" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="210" y="89.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="285" cy="85" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="285" y="89.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="360" cy="85" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="360" y="89.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="435" cy="85" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="435" y="89.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="175" y="90" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">⇒</text>
            <text x="80" y="172" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">DAG</text>
            <text x="322" y="172" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">左から右へ一列に並べる</text>
        </svg>
    );
}

export function FigA1n() {
    return (
        <svg viewBox="0 0 440 212" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="高さ3の完全二分木">
            <line x1="220" y1="20" x2="120" y2="72" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="220" y1="20" x2="320" y2="72" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="120" y1="72" x2="70" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="120" y1="72" x2="170" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="320" y1="72" x2="270" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="320" y1="72" x2="370" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="70" y1="124" x2="45" y2="176" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="70" y1="124" x2="95" y2="176" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="170" y1="124" x2="145" y2="176" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="170" y1="124" x2="195" y2="176" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270" y1="124" x2="245" y2="176" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270" y1="124" x2="295" y2="176" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="370" y1="124" x2="345" y2="176" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="370" y1="124" x2="395" y2="176" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="220" cy="20" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="120" cy="72" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="320" cy="72" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="70" cy="124" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="170" cy="124" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="270" cy="124" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="370" cy="124" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="45" cy="176" r="8" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="45" cy="176" r="8" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <circle cx="95" cy="176" r="8" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="95" cy="176" r="8" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <circle cx="145" cy="176" r="8" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="145" cy="176" r="8" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <circle cx="195" cy="176" r="8" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="195" cy="176" r="8" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <circle cx="245" cy="176" r="8" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="245" cy="176" r="8" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <circle cx="295" cy="176" r="8" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="295" cy="176" r="8" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <circle cx="345" cy="176" r="8" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="345" cy="176" r="8" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <circle cx="395" cy="176" r="8" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="395" cy="176" r="8" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="60" y="24" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">根</text>
            <text x="220" y="207" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">葉</text>
        </svg>
    );
}

export function FigA1o() {
    return (
        <svg viewBox="0 0 420 150" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="4頂点の2種類の木">
            <line x1="20" y1="65" x2="70" y2="65" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="70" y1="65" x2="120" y2="65" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="120" y1="65" x2="170" y2="65" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="20" cy="65" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="70" cy="65" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="120" cy="65" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="170" cy="65" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="330" y1="68" x2="330" y2="12" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="68" x2="378.5" y2="96" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="68" x2="281.5" y2="96" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="330" cy="12" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="378.5" cy="96" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="281.5" cy="96" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="330" cy="68" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="95" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">道 P<tspan fontSize="10" dy="4">4</tspan></text>
            <text x="330" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">星 K<tspan fontSize="10" dy="4">1,3</tspan></text>
        </svg>
    );
}

export function FigA1p() {
    return (
        <svg viewBox="0 0 420 190" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="K4 の BFS 木と DFS 木">
            <line x1="150" y1="30" x2="150" y2="140" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="150" y1="30" x2="40" y2="140" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="150" y1="140" x2="40" y2="140" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="40" y1="30" x2="150" y2="30" strokeWidth="2.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="40" y1="30" x2="150" y2="140" strokeWidth="2.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="40" y1="30" x2="40" y2="140" strokeWidth="2.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="40" cy="30" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="150" cy="30" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="150" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="150" cy="140" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="150" y="144.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="40" cy="140" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="144.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="95" y="180" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">BFS 木</text>
            <line x1="270" y1="30" x2="380" y2="140" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="270" y1="30" x2="270" y2="140" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="380" y1="30" x2="270" y2="140" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="270" y1="30" x2="380" y2="30" strokeWidth="2.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="380" y1="30" x2="380" y2="140" strokeWidth="2.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="380" y1="140" x2="270" y2="140" strokeWidth="2.8" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="270" cy="30" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="270" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="380" cy="30" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="380" y="34.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="380" cy="140" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="380" y="144.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="270" cy="140" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="270" y="144.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="325" y="180" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">DFS 木</text>
        </svg>
    );
}

export function FigA1q() {
    return (
        <svg viewBox="0 0 420 180" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="プリューファー符号の例">
            <line x1="40" y1="50" x2="130" y2="80" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="130" y1="80" x2="240" y2="80" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="240" y1="80" x2="340" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="240" y1="80" x2="340" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="40" cy="50" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="54.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="130" cy="80" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="130" y="84.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="240" cy="80" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="240" y="84.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="340" cy="30" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="340" y="34.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="340" cy="130" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="340" y="134.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="40" y="30" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1番目</text>
            <text x="130" y="60" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2番目</text>
            <text x="380" y="34" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">3番目</text>
            <text x="210" y="170" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">除く葉の隣を順に記録して (2, 3, 3)</text>
        </svg>
    );
}

export function FigA1r() {
    return (
        <svg viewBox="0 0 420 210" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="重み付きグラフの最小全域木">
            <line x1="50" y1="105" x2="170" y2="30" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="102" y="60" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="50" y1="105" x2="170" y2="180" strokeWidth="3" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="102" y="156" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="170" y1="30" x2="170" y2="180" strokeWidth="3" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="158" y="110" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <line x1="170" y1="30" x2="330" y2="30" strokeWidth="3" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="250" y="22" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="170" y1="180" x2="330" y2="30" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="238" y="94" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <line x1="170" y1="180" x2="330" y2="180" strokeWidth="3" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="250" y="197" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <line x1="330" y1="30" x2="330" y2="180" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="344" y="110" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <circle cx="50" cy="105" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="50" y="110" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="170" cy="30" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="170" y="35" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="170" cy="180" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="170" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c</text>
            <circle cx="330" cy="30" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="330" y="35" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">d</text>
            <circle cx="330" cy="180" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="330" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e</text>
        </svg>
    );
}

export function FigA1s() {
    return (
        <svg viewBox="0 0 420 210" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="プリム法の途中の状態">
            <line x1="50" y1="105" x2="170" y2="30" strokeWidth="2.2" strokeDasharray="6 4" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="102" y="60" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="50" y1="105" x2="170" y2="180" strokeWidth="3" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="102" y="156" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="170" y1="30" x2="170" y2="180" strokeWidth="2.2" strokeDasharray="6 4" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="158" y="110" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <line x1="170" y1="30" x2="330" y2="30" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="250" y="22" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="170" y1="180" x2="330" y2="30" strokeWidth="2.2" strokeDasharray="6 4" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="238" y="94" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <line x1="170" y1="180" x2="330" y2="180" strokeWidth="2.2" strokeDasharray="6 4" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="250" y="197" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <line x1="330" y1="30" x2="330" y2="180" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="344" y="110" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <circle cx="50" cy="105" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="50" cy="105" r="12" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="50" y="110" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="170" cy="30" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="170" y="35" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="170" cy="180" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="170" cy="180" r="12" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="170" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c</text>
            <circle cx="330" cy="30" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="330" y="35" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">d</text>
            <circle cx="330" cy="180" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="330" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e</text>
        </svg>
    );
}

export function FigA1t() {
    return (
        <svg viewBox="0 0 420 310" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="K5 のオイラー閉路">
            <defs>
                <marker id="fa1t-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="fa1t-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="220.5" y1="32.6" x2="331.8" y2="113.5" strokeWidth="1.8" markerEnd="url(#fa1t-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="276.6" cy="73.4" r="9" strokeWidth="1" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="276.6" y="77.4" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="339.1" y1="134.1" x2="296.6" y2="264.9" strokeWidth="1.8" markerEnd="url(#fa1t-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="317.7" cy="200" r="9" strokeWidth="1" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="317.7" y="204" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="279.3" y1="278.3" x2="141.7" y2="278.3" strokeWidth="1.8" markerEnd="url(#fa1t-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="210" cy="278.3" r="9" strokeWidth="1" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="210" y="282.3" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <line x1="123.7" y1="265.9" x2="81.2" y2="135.1" strokeWidth="1.8" markerEnd="url(#fa1t-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="102.3" cy="200" r="9" strokeWidth="1" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="102.3" y="204" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="87.4" y1="114.1" x2="198.7" y2="33.2" strokeWidth="1.8" markerEnd="url(#fa1t-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="143.4" cy="73.4" r="9" strokeWidth="1" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="143.4" y="77.4" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <line x1="214" y1="37.4" x2="288" y2="264.9" strokeWidth="1.8" markerEnd="url(#fa1t-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="237.2" cy="108.6" r="9" strokeWidth="1" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="237.2" y="112.6" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <line x1="281.8" y1="270.6" x2="88.2" y2="130" strokeWidth="1.8" markerEnd="url(#fa1t-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="221.2" cy="226.6" r="9" strokeWidth="1" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="221.2" y="230.6" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <line x1="89.9" y1="121.7" x2="329.1" y2="121.7" strokeWidth="1.8" markerEnd="url(#fa1t-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="164.7" cy="121.7" r="9" strokeWidth="1" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="164.7" y="125.7" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">8</text>
            <line x1="332.6" y1="129.4" x2="139" y2="270" strokeWidth="1.8" markerEnd="url(#fa1t-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="272.1" cy="173.4" r="9" strokeWidth="1" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="272.1" y="177.4" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">9</text>
            <line x1="131.7" y1="265.9" x2="205.7" y2="38.3" strokeWidth="1.8" markerEnd="url(#fa1t-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="154.9" cy="194.7" r="9" strokeWidth="1" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="154.9" y="198.7" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">10</text>
            <circle cx="210" cy="25" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="210" y="30" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="343.1" cy="121.7" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="343.1" y="126.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="292.3" cy="278.3" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="292.3" y="283.3" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="127.7" cy="278.3" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="127.7" y="283.3" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="76.9" cy="121.7" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="76.9" y="126.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
        </svg>
    );
}

export function FigA1u() {
    return (
        <svg viewBox="0 0 440 260" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ド・ブラインのグラフ">
            <defs>
                <marker id="fa1u-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <path d="M 66 118 C 28 82 28 178 66 142" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="63" y1="140" x2="66" y2="142" strokeWidth="1.5" markerEnd="url(#fa1u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 374 118 C 412 82 412 178 374 142" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="377" y1="140" x2="374" y2="142" strokeWidth="1.5" markerEnd="url(#fa1u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="96.8" y1="119.2" x2="202.3" y2="51.4" strokeWidth="1.5" markerEnd="url(#fa1u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="203.2" y1="209.2" x2="97.7" y2="141.4" strokeWidth="1.5" markerEnd="url(#fa1u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="236.8" y1="50.8" x2="342.3" y2="118.6" strokeWidth="1.5" markerEnd="url(#fa1u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="343.2" y1="140.8" x2="237.7" y2="208.6" strokeWidth="1.5" markerEnd="url(#fa1u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 213.4 59.9 Q 190 130 213.4 200.1" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="212.7" y1="198.2" x2="213.4" y2="200.1" strokeWidth="1.5" markerEnd="url(#fa1u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 226.6 200.1 Q 250 130 226.6 59.9" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="227.3" y1="61.8" x2="226.6" y2="59.9" strokeWidth="1.5" markerEnd="url(#fa1u-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="80" cy="130" r="18" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="80" cy="130" r="18" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="80" y="134.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">00</text>
            <circle cx="220" cy="40" r="18" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="220" cy="40" r="18" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="220" y="44.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">01</text>
            <circle cx="220" cy="220" r="18" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="220" cy="220" r="18" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="220" y="224.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">10</text>
            <circle cx="360" cy="130" r="18" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="360" cy="130" r="18" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="360" y="134.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">11</text>
            <text x="18" y="134" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">000</text>
            <text x="422" y="134" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">111</text>
            <text x="132" y="76" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">001</text>
            <text x="132" y="192" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">100</text>
            <text x="308" y="76" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">011</text>
            <text x="308" y="192" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">110</text>
            <text x="176" y="134" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">010</text>
            <text x="264" y="134" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">101</text>
        </svg>
    );
}

export function FigA1v() {
    return (
        <svg viewBox="0 0 420 320" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="正十二面体グラフのハミルトン閉路">
            <line x1="210" y1="90" x2="210" y2="123" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="255.8" y1="104.9" x2="284.2" y2="143.9" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="280.5" y1="70.9" x2="324.1" y2="205.1" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="252.8" y1="154.1" x2="236.5" y2="204.4" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="284.2" y1="192.1" x2="255.8" y2="231.1" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="246" x2="210" y2="288" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="164.2" y1="231.1" x2="183.5" y2="204.4" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="135.8" y1="192.1" x2="95.9" y2="205.1" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="135.8" y1="143.9" x2="167.2" y2="154.1" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="164.2" y1="104.9" x2="139.5" y2="70.9" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="90" x2="255.8" y2="104.9" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="210" y1="123" x2="252.8" y2="154.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="255.8" y1="104.9" x2="280.5" y2="70.9" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="284.2" y1="143.9" x2="284.2" y2="192.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="284.2" y1="143.9" x2="252.8" y2="154.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="284.2" y1="192.1" x2="324.1" y2="205.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="324.1" y1="205.1" x2="210" y2="288" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="255.8" y1="231.1" x2="210" y2="246" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="255.8" y1="231.1" x2="236.5" y2="204.4" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="236.5" y1="204.4" x2="183.5" y2="204.4" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="210" y1="246" x2="164.2" y2="231.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="210" y1="288" x2="95.9" y2="205.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="164.2" y1="231.1" x2="135.8" y2="192.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="183.5" y1="204.4" x2="167.2" y2="154.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="135.8" y1="192.1" x2="135.8" y2="143.9" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="95.9" y1="205.1" x2="139.5" y2="70.9" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="135.8" y1="143.9" x2="164.2" y2="104.9" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="167.2" y1="154.1" x2="210" y2="123" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="164.2" y1="104.9" x2="210" y2="90" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="139.5" y1="70.9" x2="280.5" y2="70.9" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="210" cy="90" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="123" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="255.8" cy="104.9" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="280.5" cy="70.9" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="284.2" cy="143.9" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="252.8" cy="154.1" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="284.2" cy="192.1" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="324.1" cy="205.1" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="255.8" cy="231.1" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="236.5" cy="204.4" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="246" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="288" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="164.2" cy="231.1" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="183.5" cy="204.4" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="135.8" cy="192.1" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="95.9" cy="205.1" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="135.8" cy="143.9" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="167.2" cy="154.1" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="164.2" cy="104.9" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="139.5" cy="70.9" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
        </svg>
    );
}

export function FigA1w() {
    return (
        <svg viewBox="0 0 440 170" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ハミルトン路を閉路に組み替える">
            <line x1="30" y1="85" x2="90" y2="85" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="90" y1="85" x2="180" y2="85" strokeWidth="2.4" strokeDasharray="5 4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="180" y1="85" x2="250" y2="85" strokeWidth="1.2" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="250" y1="85" x2="340" y2="85" strokeWidth="2.4" strokeDasharray="5 4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="340" y1="85" x2="400" y2="85" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 30 85 Q 140 -15 250 85" strokeWidth="2.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 180 85 Q 290 185 400 85" strokeWidth="2.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="30" cy="85" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="90" cy="85" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="180" cy="85" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="250" cy="85" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="340" cy="85" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="400" cy="85" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="30" y="107" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">1</tspan></text>
            <text x="90" y="107" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">2</tspan></text>
            <text x="176" y="73" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">i</tspan></text>
            <text x="256" y="107" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">i+1</tspan></text>
            <text x="340" y="73" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">n−1</tspan></text>
            <text x="400" y="73" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">n</tspan></text>
        </svg>
    );
}

export function FigA1x() {
    return (
        <svg viewBox="0 0 420 180" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="K4 の2通りの描き方">
            <line x1="30" y1="30" x2="150" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="30" y1="30" x2="150" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="30" y1="30" x2="30" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="150" y1="30" x2="150" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="150" y1="30" x2="30" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="150" y1="140" x2="30" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="30" cy="30" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="150" cy="30" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="150" cy="140" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="30" cy="140" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="90" cy="85" r="11" strokeWidth="1.5" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <line x1="330" y1="15" x2="399.3" y2="135" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="95" x2="330" y2="15" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="399.3" y1="135" x2="260.7" y2="135" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="95" x2="399.3" y2="135" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="260.7" y1="135" x2="330" y2="15" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="95" x2="260.7" y2="135" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="330" cy="15" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="399.3" cy="135" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="260.7" cy="135" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="330" cy="95" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="90" y="172" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">交差がある</text>
            <text x="330" y="172" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">平面埋め込み</text>
        </svg>
    );
}

export function FigA1y() {
    return (
        <svg viewBox="0 0 420 170" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="閉路の辺を除くと2つの面が1つになる">
            <path d="M 30 30 L 150 30 L 150 130 Z" strokeWidth="0" stroke="none" className="fill-blue-500/20" />
            <path d="M 30 30 L 150 130 L 30 130 Z" strokeWidth="0" stroke="none" className="fill-amber-500/20" />
            <line x1="30" y1="30" x2="150" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="150" y1="30" x2="150" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="150" y1="130" x2="30" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="30" y1="130" x2="30" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="30" y1="30" x2="150" y2="130" strokeWidth="3" className="stroke-red-600 dark:stroke-red-400" />
            <text x="112" y="64" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f<tspan fontSize="10" dy="4">1</tspan></text>
            <text x="68" y="108" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f<tspan fontSize="10" dy="4">2</tspan></text>
            <text x="82" y="68" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">e</text>
            <circle cx="30" cy="30" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="150" cy="30" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="150" cy="130" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="30" cy="130" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <path d="M 270 30 L 390 30 L 390 130 L 270 130 Z" strokeWidth="0" stroke="none" className="fill-green-500/20" />
            <line x1="270" y1="30" x2="390" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="390" y1="30" x2="390" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="390" y1="130" x2="270" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270" y1="130" x2="270" y2="30" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="330" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f</text>
            <circle cx="270" cy="30" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="390" cy="30" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="390" cy="130" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="270" cy="130" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="210" y="87" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">⇒</text>
            <text x="90" y="160" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">面は3個（外側を含む）</text>
            <text x="330" y="160" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">面は2個</text>
        </svg>
    );
}

export function FigA1z() {
    return (
        <svg viewBox="0 0 420 190" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="K5 と K3,3">
            <line x1="105" y1="18" x2="173.5" y2="67.8" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="105" y1="18" x2="147.3" y2="148.2" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="105" y1="18" x2="62.7" y2="148.2" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="105" y1="18" x2="36.5" y2="67.8" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="173.5" y1="67.8" x2="147.3" y2="148.2" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="173.5" y1="67.8" x2="62.7" y2="148.2" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="173.5" y1="67.8" x2="36.5" y2="67.8" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="147.3" y1="148.2" x2="62.7" y2="148.2" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="147.3" y1="148.2" x2="36.5" y2="67.8" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62.7" y1="148.2" x2="36.5" y2="67.8" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="105" cy="18" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="173.5" cy="67.8" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="147.3" cy="148.2" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="62.7" cy="148.2" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="36.5" cy="67.8" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="260" y1="30" x2="260" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="260" y1="30" x2="325" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="260" y1="30" x2="390" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="325" y1="30" x2="260" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="325" y1="30" x2="325" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="325" y1="30" x2="390" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="390" y1="30" x2="260" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="390" y1="30" x2="325" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="390" y1="30" x2="390" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="260" cy="30" r="9" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="260" cy="30" r="9" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="325" cy="30" r="9" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="325" cy="30" r="9" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="390" cy="30" r="9" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="390" cy="30" r="9" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="260" cy="140" r="9" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="260" cy="140" r="9" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="325" cy="140" r="9" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="325" cy="140" r="9" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="390" cy="140" r="9" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="390" cy="140" r="9" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="105" y="182" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">K<tspan fontSize="10" dy="4">5</tspan></text>
            <text x="325" y="182" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">K<tspan fontSize="10" dy="4">3,3</tspan></text>
        </svg>
    );
}

export function FigA1aa() {
    return (
        <svg viewBox="0 0 420 330" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ペテルセングラフの中の K3,3 の細分">
            <line x1="252.3" y1="226.2" x2="141.5" y2="145.8" strokeWidth="1.3" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="76.9" y1="124.7" x2="141.5" y2="145.8" strokeWidth="1.3" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="141.5" y1="145.8" x2="278.5" y2="145.8" strokeWidth="1.3" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="28" x2="343.1" y2="124.7" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="210" y1="28" x2="76.9" y2="124.7" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="76.9" y1="124.7" x2="127.7" y2="281.3" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="210" y1="28" x2="210" y2="96" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="292.3" y1="281.3" x2="343.1" y2="124.7" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="292.3" y1="281.3" x2="127.7" y2="281.3" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="292.3" y1="281.3" x2="252.3" y2="226.2" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="252.3" y1="226.2" x2="210" y2="96" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="167.7" y1="226.2" x2="278.5" y2="145.8" strokeWidth="2.6" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="278.5" y1="145.8" x2="343.1" y2="124.7" strokeWidth="2.6" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="167.7" y1="226.2" x2="127.7" y2="281.3" strokeWidth="2.6" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="167.7" y1="226.2" x2="210" y2="96" strokeWidth="2.6" className="stroke-green-600 dark:stroke-green-400" />
            <circle cx="210" cy="28" r="11" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="28" r="11" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="12" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">0</tspan></text>
            <rect x="201" y="87" width="18" height="18" strokeWidth="2" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="228" y="98" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">0</tspan></text>
            <rect x="334.1" y="115.7" width="18" height="18" strokeWidth="2" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="365.1" y="130.7" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">1</tspan></text>
            <circle cx="278.5" cy="145.8" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="282.5" y="133.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">1</tspan></text>
            <circle cx="292.3" cy="281.3" r="11" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="292.3" cy="281.3" r="11" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="310.3" y="299.3" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">2</tspan></text>
            <circle cx="252.3" cy="226.2" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="272.3" y="238.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">2</tspan></text>
            <rect x="118.7" y="272.3" width="18" height="18" strokeWidth="2" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="109.7" y="299.3" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">3</tspan></text>
            <circle cx="167.7" cy="226.2" r="11" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="167.7" cy="226.2" r="11" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="147.7" y="238.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">3</tspan></text>
            <circle cx="76.9" cy="124.7" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="54.9" y="130.7" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">4</tspan></text>
            <circle cx="141.5" cy="145.8" r="6" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="135.5" y="133.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">4</tspan></text>
        </svg>
    );
}

export function FigA1bb() {
    return (
        <svg viewBox="0 0 420 160" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="辺の縮約">
            <line x1="25" y1="25" x2="80" y2="75" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="25" y1="125" x2="80" y2="75" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="215" y1="25" x2="160" y2="75" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="215" y1="125" x2="160" y2="75" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="80" y1="75" x2="160" y2="75" strokeWidth="3" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="25" cy="25" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="25" cy="125" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="215" cy="25" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="215" cy="125" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="80" cy="75" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="80" y="79.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u</text>
            <circle cx="160" cy="75" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="160" y="79.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v</text>
            <text x="120" y="66" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">e</text>
            <line x1="355" y1="75" x2="300" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="300" cy="25" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="355" y1="75" x2="300" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="300" cy="125" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="355" y1="75" x2="400" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="400" cy="25" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="355" y1="75" x2="400" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="400" cy="125" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="355" cy="75" r="12" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="355" cy="75" r="12" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="355" y="79.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">w</text>
            <text x="260" y="80" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">⇒</text>
        </svg>
    );
}

export function FigA1cc() {
    return (
        <svg viewBox="0 0 420 180" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="C5 の3彩色">
            <defs>
                <marker id="fa1cc-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="210" y1="21" x2="280.4" y2="72.1" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="280.4" y1="72.1" x2="253.5" y2="154.9" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="253.5" y1="154.9" x2="166.5" y2="154.9" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="166.5" y1="154.9" x2="139.6" y2="72.1" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="139.6" y1="72.1" x2="210" y2="21" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="210" cy="21" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="21" r="12" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="25.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="280.4" cy="72.1" r="12" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="280.4" cy="72.1" r="12" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="280.4" y="76.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="253.5" cy="154.9" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="253.5" cy="154.9" r="12" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="253.5" y="159.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="166.5" cy="154.9" r="12" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="166.5" cy="154.9" r="12" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="166.5" y="159.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="139.6" cy="72.1" r="12" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="139.6" cy="72.1" r="12" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="139.6" y="76.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="80" y="70" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3色目が必要</text>
            <line x1="122" y1="66" x2="130" y2="68" strokeWidth="1.2" markerEnd="url(#fa1cc-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
        </svg>
    );
}

export function FigA1dd() {
    return (
        <svg viewBox="0 0 420 300" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ケンペ鎖の分離">
            <line x1="190" y1="160" x2="190" y2="88" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="160" x2="258.5" y2="137.8" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="160" x2="232.3" y2="218.2" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="160" x2="147.7" y2="218.2" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="160" x2="121.5" y2="137.8" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 190 88 L 320 70 L 335 185 L 232.3 218.2" strokeWidth="2.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="190" y1="160" x2="190" y2="88" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="190" y1="160" x2="232.3" y2="218.2" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="258.5" y1="137.8" x2="298" y2="166" strokeWidth="2.2" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="190" cy="88" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="190" cy="88" r="12" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="92.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="258.5" cy="137.8" r="12" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="258.5" cy="137.8" r="12" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="258.5" y="142.4" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="232.3" cy="218.2" r="12" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="232.3" cy="218.2" r="12" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="232.3" y="222.9" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="147.7" cy="218.2" r="12" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="147.7" cy="218.2" r="12" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="147.7" y="222.9" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="121.5" cy="137.8" r="12" strokeWidth="1.6" className="stroke-violet-600 dark:stroke-violet-400 fill-white dark:fill-slate-800" />
            <circle cx="121.5" cy="137.8" r="12" strokeWidth="1.6" className="fill-violet-500/20 stroke-violet-600 dark:stroke-violet-400" />
            <text x="121.5" y="142.4" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <circle cx="320" cy="70" r="12" strokeWidth="1.6" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="320" cy="70" r="12" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="320" y="74.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="335" cy="185" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="335" cy="185" r="12" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="335" y="189.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="298" cy="166" r="12" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="298" cy="166" r="12" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="298" y="170.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="190" cy="160" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="190" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v</text>
            <text x="190" y="70" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">1</tspan></text>
            <text x="264.5" y="121.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">2</tspan></text>
            <text x="254.3" y="232.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">3</tspan></text>
            <text x="125.7" y="232.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">4</tspan></text>
            <text x="97.5" y="139.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u<tspan fontSize="10" dy="4">5</tspan></text>
            <text x="190" y="292" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">円の中の数は色。太い青線が色1と3の鎖と v への辺</text>
        </svg>
    );
}

export function FigA1ee() {
    return (
        <svg viewBox="0 0 420 200" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="K4 の3辺彩色">
            <line x1="210" y1="15" x2="296.6" y2="165" strokeWidth="3" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="210" y1="115" x2="123.4" y2="165" strokeWidth="3" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="296.6" y1="165" x2="123.4" y2="165" strokeWidth="3" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="210" y1="115" x2="210" y2="15" strokeWidth="3" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="123.4" y1="165" x2="210" y2="15" strokeWidth="3" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="210" y1="115" x2="296.6" y2="165" strokeWidth="3" className="stroke-green-600 dark:stroke-green-400" />
            <circle cx="210" cy="15" r="9" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="296.6" cy="165" r="9" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="123.4" cy="165" r="9" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="115" r="9" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
        </svg>
    );
}

export function FigA1ff() {
    return (
        <svg viewBox="0 0 450 170" className="w-full max-w-[450px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="辺の除去と縮約">
            <line x1="25" y1="75" x2="55" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="25" y1="75" x2="55" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="85" y1="75" x2="55" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="85" y1="75" x2="55" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="25" y1="75" x2="85" y2="75" strokeWidth="3" className="stroke-red-600 dark:stroke-red-400" />
            <text x="55" y="68" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">e</text>
            <circle cx="25" cy="75" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="25" y="79.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u</text>
            <circle cx="85" cy="75" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="85" y="79.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v</text>
            <circle cx="55" cy="25" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="55" cy="125" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="55" y="160" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">G</text>
            <line x1="195" y1="75" x2="225" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="195" y1="75" x2="225" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="255" y1="75" x2="225" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="255" y1="75" x2="225" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="195" cy="75" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="195" y="79.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u</text>
            <circle cx="255" cy="75" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="255" y="79.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v</text>
            <circle cx="225" cy="25" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="225" cy="125" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="225" y="160" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">G − e</text>
            <line x1="395" y1="75" x2="395" y2="25" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="395" y1="75" x2="395" y2="125" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="395" cy="75" r="12" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="395" cy="75" r="12" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="395" y="79.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">w</text>
            <circle cx="395" cy="25" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="395" cy="125" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="395" y="160" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">G / e</text>
        </svg>
    );
}

export function FigA1gg() {
    return (
        <svg viewBox="0 0 420 190" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="C6 の2つのマッチング">
            <line x1="105" y1="19" x2="162.2" y2="52" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="162.2" y1="52" x2="162.2" y2="118" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="162.2" y1="118" x2="105" y2="151" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="105" y1="151" x2="47.8" y2="118" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="47.8" y1="118" x2="47.8" y2="52" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="47.8" y1="52" x2="105" y2="19" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="105" cy="19" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="105" y="23.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="162.2" cy="52" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="162.2" y="56.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="162.2" cy="118" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="162.2" y="122.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="105" cy="151" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="105" y="155.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="47.8" cy="118" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="47.8" y="122.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <circle cx="47.8" cy="52" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="47.8" y="56.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <text x="105" y="180" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">極大（2本）</text>
            <line x1="315" y1="19" x2="372.2" y2="52" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="372.2" y1="52" x2="372.2" y2="118" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="372.2" y1="118" x2="315" y2="151" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="315" y1="151" x2="257.8" y2="118" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="257.8" y1="118" x2="257.8" y2="52" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="257.8" y1="52" x2="315" y2="19" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="315" cy="19" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="315" y="23.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="372.2" cy="52" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="372.2" y="56.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="372.2" cy="118" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="372.2" y="122.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="315" cy="151" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="315" y="155.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="257.8" cy="118" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="257.8" y="122.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <circle cx="257.8" cy="52" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="257.8" y="56.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <text x="315" y="180" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">完全（3本）</text>
        </svg>
    );
}

export function FigA1hh() {
    return (
        <svg viewBox="0 0 420 190" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ホール条件が崩れる例">
            <ellipse cx="100" cy="65" rx="30" ry="55" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <ellipse cx="300" cy="35" rx="26" ry="24" strokeWidth="1.4" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <line x1="100" y1="35" x2="300" y2="35" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="100" y1="95" x2="300" y2="35" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="100" y1="155" x2="300" y2="95" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="100" y1="155" x2="300" y2="155" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="100" cy="35" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="100" y="39.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x<tspan fontSize="10" dy="4">1</tspan></text>
            <circle cx="300" cy="35" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="300" y="39.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">y<tspan fontSize="10" dy="4">1</tspan></text>
            <circle cx="100" cy="95" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="100" y="99.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x<tspan fontSize="10" dy="4">2</tspan></text>
            <circle cx="300" cy="95" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="300" y="99.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">y<tspan fontSize="10" dy="4">2</tspan></text>
            <circle cx="100" cy="155" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="100" y="159.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x<tspan fontSize="10" dy="4">3</tspan></text>
            <circle cx="300" cy="155" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="300" y="159.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">y<tspan fontSize="10" dy="4">3</tspan></text>
            <text x="36" y="68" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">S</text>
            <text x="364" y="40" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">N(S)</text>
        </svg>
    );
}

export function FigA1ii() {
    return (
        <svg viewBox="0 0 420 140" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="増加路に沿った入れ替え">
            <line x1="70" y1="35" x2="132" y2="35" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="132" y1="35" x2="194" y2="35" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="194" y1="35" x2="256" y2="35" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="256" y1="35" x2="318" y2="35" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="318" y1="35" x2="380" y2="35" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="70" cy="35" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="70" y="39.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="132" cy="35" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="132" y="39.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="194" cy="35" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="194" y="39.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="256" cy="35" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="256" y="39.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="318" cy="35" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="318" y="39.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <circle cx="380" cy="35" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="380" y="39.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <text x="30" y="40" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">前</text>
            <line x1="70" y1="100" x2="132" y2="100" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="132" y1="100" x2="194" y2="100" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="194" y1="100" x2="256" y2="100" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="256" y1="100" x2="318" y2="100" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="318" y1="100" x2="380" y2="100" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="70" cy="100" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="70" y="104.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="132" cy="100" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="132" y="104.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="194" cy="100" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="194" y="104.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="256" cy="100" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="256" y="104.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="318" cy="100" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="318" y="104.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <circle cx="380" cy="100" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="380" y="104.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <text x="30" y="105" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">後</text>
            <text x="225" y="74" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">辺を入れ替える ↓</text>
        </svg>
    );
}

export function FigA1jj() {
    return (
        <svg viewBox="0 0 420 200" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="最大マッチングと最小頂点被覆">
            <line x1="100" y1="100" x2="300" y2="60" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="100" y1="170" x2="300" y2="60" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="100" y1="30" x2="300" y2="60" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="100" y1="170" x2="300" y2="150" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="100" cy="30" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="100" y="35" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="100" cy="100" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="100" y="105" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="100" cy="170" r="13" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="100" cy="170" r="13" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="100" y="175" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c</text>
            <circle cx="300" cy="60" r="13" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="300" cy="60" r="13" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="300" y="65" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">d</text>
            <circle cx="300" cy="150" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="300" y="155" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e</text>
        </svg>
    );
}

export function FigA1kk() {
    return (
        <svg viewBox="0 0 420 200" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="奇成分が3個残るグラフ">
            <line x1="210" y1="35" x2="70" y2="140" strokeWidth="1.5" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="35" x2="210" y2="120" strokeWidth="1.5" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="35" x2="350" y2="140" strokeWidth="1.5" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="120" x2="175" y2="170" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="175" y1="170" x2="245" y2="170" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="245" y1="170" x2="210" y2="120" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="70" cy="140" rx="30" ry="26" strokeWidth="1.3" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <ellipse cx="210" cy="152" rx="60" ry="44" strokeWidth="1.3" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <ellipse cx="350" cy="140" rx="30" ry="26" strokeWidth="1.3" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <circle cx="70" cy="140" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="350" cy="140" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="120" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="175" cy="170" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="245" cy="170" r="8" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="35" r="11" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="35" r="11" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="240" y="34" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">S</text>
            <text x="70" y="190" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">奇成分</text>
            <text x="350" y="190" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">奇成分</text>
        </svg>
    );
}

export function FigA1ll() {
    return (
        <svg viewBox="0 0 450 200" className="w-full max-w-[450px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="開花の縮約">
            <line x1="15" y1="100" x2="55" y2="100" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="55" y1="100" x2="95" y2="100" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="95" y1="100" x2="130" y2="45" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="130" y1="45" x2="190" y2="70" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="190" y1="70" x2="190" y2="130" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="190" y1="130" x2="130" y2="155" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="130" y1="155" x2="95" y2="100" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="190" y1="70" x2="235" y2="40" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="15" cy="100" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="15" y="104.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">s</text>
            <circle cx="55" cy="100" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="55" y="104.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="95" cy="100" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="95" y="104.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="130" cy="45" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="130" y="49.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c</text>
            <circle cx="190" cy="70" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="190" y="74.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">d</text>
            <circle cx="190" cy="130" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="190" y="134.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e</text>
            <circle cx="130" cy="155" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="130" y="159.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f</text>
            <circle cx="235" cy="40" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="235" y="44.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t</text>
            <line x1="300" y1="100" x2="345" y2="100" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="345" y1="100" x2="390" y2="100" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="390" y1="100" x2="437" y2="60" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="300" cy="100" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="300" y="104.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">s</text>
            <circle cx="345" cy="100" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="345" y="104.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="437" cy="60" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="437" y="64.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t</text>
            <circle cx="390" cy="100" r="15" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="390" cy="100" r="15" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="390" y="105" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="262" y="105" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">⇒</text>
            <text x="120" y="190" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">開花 b c d e f b</text>
            <text x="370" y="190" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">縮約後</text>
        </svg>
    );
}

export function FigA1mm() {
    return (
        <svg viewBox="0 0 420 210" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ネットワークのフロー">
            <defs>
                <marker id="fa1mm-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="53.7" y1="94" x2="185.3" y2="36.4" strokeWidth="1.6" markerEnd="url(#fa1mm-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="104" y="54" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">2 / 3</text>
            <line x1="53.7" y1="106" x2="185.3" y2="163.6" strokeWidth="1.6" markerEnd="url(#fa1mm-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="104" y="156" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1 / 2</text>
            <line x1="200" y1="45" x2="200" y2="154" strokeWidth="1.6" markerEnd="url(#fa1mm-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="178" y="104" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">2 / 2</text>
            <line x1="213.7" y1="36" x2="345.3" y2="93.6" strokeWidth="1.6" markerEnd="url(#fa1mm-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="296" y="54" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0 / 2</text>
            <line x1="213.7" y1="164" x2="345.3" y2="106.4" strokeWidth="1.6" markerEnd="url(#fa1mm-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="296" y="156" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">3 / 3</text>
            <circle cx="40" cy="100" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="105.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">s</text>
            <circle cx="200" cy="30" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="200" y="35.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="200" cy="170" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="200" y="175.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="360" cy="100" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="360" y="105.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t</text>
        </svg>
    );
}

export function FigA1nn() {
    return (
        <svg viewBox="0 0 440 220" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="残余グラフと増加路">
            <defs>
                <marker id="fa1nn-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="fa1nn-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 54.9 98.5 Q 131.2 90.7 188.7 39.9" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="187.2" y1="41.2" x2="188.7" y2="39.9" strokeWidth="1.5" markerEnd="url(#fa1nn-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="138" y="92" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <path d="M 185.1 31.5 Q 108.8 39.3 51.3 90.1" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="52.8" y1="88.8" x2="51.3" y2="90.1" strokeWidth="1.5" markerEnd="url(#fa1nn-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="98" y="42" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <path d="M 51.3 109.9 Q 108.8 160.7 185.1 168.5" strokeWidth="2.6" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="183.1" y1="168.3" x2="185.1" y2="168.5" strokeWidth="2.6" markerEnd="url(#fa1nn-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="98" y="164" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <path d="M 188.7 160.1 Q 131.2 109.3 54.9 101.5" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="56.9" y1="101.7" x2="54.9" y2="101.5" strokeWidth="1.5" markerEnd="url(#fa1nn-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="138" y="122" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="200" y1="155" x2="200" y2="46" strokeWidth="2.6" markerEnd="url(#fa1nn-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="188" y="104" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <line x1="213.7" y1="36" x2="345.3" y2="93.6" strokeWidth="2.6" markerEnd="url(#fa1nn-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="290" y="56" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <line x1="346.3" y1="106" x2="214.7" y2="163.6" strokeWidth="1.5" markerEnd="url(#fa1nn-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="290" y="152" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="40" cy="100" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="105.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">s</text>
            <circle cx="200" cy="30" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="200" y="35.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="200" cy="170" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="200" y="175.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="360" cy="100" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="360" y="105.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t</text>
        </svg>
    );
}

export function FigA1oo() {
    return (
        <svg viewBox="0 0 420 220" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ネットワークの最小カット">
            <defs>
                <marker id="fa1oo-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="fa1oo-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="53.7" y1="94" x2="185.3" y2="36.4" strokeWidth="2.4" markerEnd="url(#fa1oo-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="112" y="56" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">3</text>
            <line x1="53.7" y1="106" x2="185.3" y2="163.6" strokeWidth="2.4" markerEnd="url(#fa1oo-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="112" y="154" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <line x1="200" y1="45" x2="200" y2="154" strokeWidth="1.5" markerEnd="url(#fa1oo-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="212" y="104" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="213.7" y1="36" x2="345.3" y2="93.6" strokeWidth="1.5" markerEnd="url(#fa1oo-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="292" y="56" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="213.7" y1="164" x2="345.3" y2="106.4" strokeWidth="1.5" markerEnd="url(#fa1oo-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="292" y="154" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <path d="M 90 18 Q 130 100 90 192" strokeWidth="2" fill="none" strokeDasharray="7 5" className="stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="40" cy="100" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="40" y="105.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">s</text>
            <circle cx="200" cy="30" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="200" y="35.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="200" cy="170" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="200" y="175.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="360" cy="100" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="360" y="105.4" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t</text>
            <text x="40" y="140" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">S</text>
            <text x="140" y="214" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">カットの容量 3 + 2 = 5</text>
        </svg>
    );
}

export function FigA1pp() {
    return (
        <svg viewBox="0 0 440 160" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="頂点の分割">
            <defs>
                <marker id="fa1pp-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="fa1pp-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="34.9" y1="36.8" x2="79.3" y2="67.6" strokeWidth="1.5" markerEnd="url(#fa1pp-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="25" cy="30" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="34.9" y1="113.2" x2="79.3" y2="82.4" strokeWidth="1.5" markerEnd="url(#fa1pp-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="25" cy="120" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="99.9" y1="68.2" x2="144.3" y2="37.4" strokeWidth="1.5" markerEnd="url(#fa1pp-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="155" cy="30" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="99.9" y1="81.8" x2="144.3" y2="112.6" strokeWidth="1.5" markerEnd="url(#fa1pp-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="155" cy="120" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="90" cy="75" r="13" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="90" cy="75" r="13" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="90" y="80" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v</text>
            <line x1="251.2" y1="38.4" x2="288" y2="66" strokeWidth="1.5" markerEnd="url(#fa1pp-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="240" cy="30" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="251.2" y1="111.6" x2="288" y2="84" strokeWidth="1.5" markerEnd="url(#fa1pp-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="240" cy="120" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="381.1" y1="66.4" x2="416.1" y2="39.2" strokeWidth="1.5" markerEnd="url(#fa1pp-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="428" cy="30" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="381.1" y1="83.6" x2="416.1" y2="110.8" strokeWidth="1.5" markerEnd="url(#fa1pp-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="428" cy="120" r="7" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="314" y1="75" x2="355" y2="75" strokeWidth="2.4" markerEnd="url(#fa1pp-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="300" cy="75" r="14" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="300" cy="75" r="14" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="300" y="80" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">−</tspan></text>
            <circle cx="370" cy="75" r="14" strokeWidth="1.6" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="370" cy="75" r="14" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="370" y="80" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v<tspan fontSize="10" dy="4">+</tspan></text>
            <text x="335" y="65" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <text x="198" y="80" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">⇒</text>
        </svg>
    );
}

export function FigA1qq() {
    return (
        <svg viewBox="0 0 440 220" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="二部マッチングのネットワーク">
            <defs>
                <marker id="fa1qq-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="fa1qq-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="153" y1="35" x2="286" y2="35" strokeWidth="1.5" markerEnd="url(#fa1qq-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="151.9" y1="40.2" x2="287.2" y2="99.4" strokeWidth="2.8" markerEnd="url(#fa1qq-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="151.9" y1="99.8" x2="287.2" y2="40.6" strokeWidth="2.8" markerEnd="url(#fa1qq-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="151.9" y1="169.8" x2="287.2" y2="110.6" strokeWidth="1.5" markerEnd="url(#fa1qq-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="153" y1="175" x2="286" y2="175" strokeWidth="2.8" markerEnd="url(#fa1qq-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="41" y1="98" x2="128.2" y2="42.5" strokeWidth="1.2" markerEnd="url(#fa1qq-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="43" y1="105" x2="126" y2="105" strokeWidth="1.2" markerEnd="url(#fa1qq-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="41" y1="112" x2="128.2" y2="167.5" strokeWidth="1.2" markerEnd="url(#fa1qq-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="311" y1="42" x2="398.2" y2="97.5" strokeWidth="1.2" markerEnd="url(#fa1qq-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="313" y1="105" x2="396" y2="105" strokeWidth="1.2" markerEnd="url(#fa1qq-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="311" y1="168" x2="398.2" y2="112.5" strokeWidth="1.2" markerEnd="url(#fa1qq-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="140" cy="35" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="140" y="40" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="140" cy="105" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="140" y="110" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="140" cy="175" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="140" y="180" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c</text>
            <circle cx="300" cy="35" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="300" y="40" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">d</text>
            <circle cx="300" cy="105" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="300" y="110" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e</text>
            <circle cx="300" cy="175" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="300" y="180" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f</text>
            <circle cx="30" cy="105" r="13" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="30" cy="105" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="30" y="110" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">s</text>
            <circle cx="410" cy="105" r="13" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="410" cy="105" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="410" y="110" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t</text>
            <text x="220" y="212" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">弧の容量はすべて 1</text>
        </svg>
    );
}

export function FigA1rr() {
    return (
        <svg viewBox="0 0 420 160" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ペテルセングラフの固有値の分布">
            <defs>
                <marker id="fa1rr-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="30" y1="120" x2="390" y2="120" strokeWidth="1.4" markerEnd="url(#fa1rr-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="70" y1="116" x2="70" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="70" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">−2</text>
            <line x1="126" y1="116" x2="126" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="126" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">−1</text>
            <line x1="182" y1="116" x2="182" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="182" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="238" y1="116" x2="238" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="238" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="294" y1="116" x2="294" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="294" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="350" y1="116" x2="350" y2="124" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="350" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <circle cx="70" cy="104" r="6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="70" cy="88" r="6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="70" cy="72" r="6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="70" cy="56" r="6" className="fill-red-600 dark:fill-red-400" />
            <text x="70" y="40" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">4個</text>
            <circle cx="238" cy="104" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="238" cy="88" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="238" cy="72" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="238" cy="56" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="238" cy="40" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <text x="238" y="24" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">5個</text>
            <circle cx="350" cy="104" r="6" className="fill-green-600 dark:fill-green-400" />
            <text x="350" y="88" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">1個</text>
        </svg>
    );
}

export function FigA1ss() {
    return (
        <svg viewBox="0 0 420 170" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="K3,3 の固有値は0に関して対称">
            <defs>
                <marker id="fa1ss-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="30" y1="125" x2="390" y2="125" strokeWidth="1.4" markerEnd="url(#fa1ss-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="121" x2="60" y2="129" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="147" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">−3</text>
            <line x1="110" y1="121" x2="110" y2="129" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="110" y="147" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">−2</text>
            <line x1="160" y1="121" x2="160" y2="129" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="160" y="147" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">−1</text>
            <line x1="210" y1="121" x2="210" y2="129" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="210" y="147" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="260" y1="121" x2="260" y2="129" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="260" y="147" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="310" y1="121" x2="310" y2="129" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="310" y="147" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="360" y1="121" x2="360" y2="129" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="360" y="147" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="210" y1="8" x2="210" y2="121" strokeWidth="1.4" strokeDasharray="6 4" className="stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="60" cy="110" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <text x="60" y="94" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1個</text>
            <circle cx="210" cy="110" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="210" cy="94" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="210" cy="78" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="210" cy="62" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <text x="236" y="60" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">4個</text>
            <circle cx="360" cy="110" r="6" className="fill-blue-600 dark:fill-blue-400" />
            <text x="360" y="94" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1個</text>
        </svg>
    );
}

export function FigA1tt() {
    return (
        <svg viewBox="0 0 440 190" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="橋でつながる2つの K5">
            <line x1="171" y1="90" x2="125.4" y2="152.8" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="171" y1="90" x2="51.6" y2="128.8" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="171" y1="90" x2="51.6" y2="51.2" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="171" y1="90" x2="125.4" y2="27.2" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="125.4" y1="152.8" x2="51.6" y2="128.8" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="125.4" y1="152.8" x2="51.6" y2="51.2" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="125.4" y1="152.8" x2="125.4" y2="27.2" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="51.6" y1="128.8" x2="51.6" y2="51.2" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="51.6" y1="128.8" x2="125.4" y2="27.2" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="51.6" y1="51.2" x2="125.4" y2="27.2" strokeWidth="1.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="269" y1="90" x2="314.6" y2="27.2" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="269" y1="90" x2="388.4" y2="51.2" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="269" y1="90" x2="388.4" y2="128.8" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="269" y1="90" x2="314.6" y2="152.8" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="314.6" y1="27.2" x2="388.4" y2="51.2" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="314.6" y1="27.2" x2="388.4" y2="128.8" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="314.6" y1="27.2" x2="314.6" y2="152.8" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="388.4" y1="51.2" x2="388.4" y2="128.8" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="388.4" y1="51.2" x2="314.6" y2="152.8" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="388.4" y1="128.8" x2="314.6" y2="152.8" strokeWidth="1.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="171" y1="90" x2="269" y2="90" strokeWidth="3" className="stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="171" cy="90" r="11" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="171" cy="90" r="11" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="171" y="95" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">−</text>
            <circle cx="125.4" cy="152.8" r="11" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="125.4" cy="152.8" r="11" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="125.4" y="157.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">−</text>
            <circle cx="51.6" cy="128.8" r="11" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="51.6" cy="128.8" r="11" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="51.6" y="133.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">−</text>
            <circle cx="51.6" cy="51.2" r="11" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="51.6" cy="51.2" r="11" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="51.6" y="56.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">−</text>
            <circle cx="125.4" cy="27.2" r="11" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="125.4" cy="27.2" r="11" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="125.4" y="32.3" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">−</text>
            <circle cx="269" cy="90" r="11" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="269" cy="90" r="11" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="269" y="95" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">+</text>
            <circle cx="314.6" cy="27.2" r="11" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="314.6" cy="27.2" r="11" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="314.6" y="32.3" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">+</text>
            <circle cx="388.4" cy="51.2" r="11" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="388.4" cy="51.2" r="11" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="388.4" y="56.2" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">+</text>
            <circle cx="388.4" cy="128.8" r="11" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="388.4" cy="128.8" r="11" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="388.4" y="133.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">+</text>
            <circle cx="314.6" cy="152.8" r="11" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="314.6" cy="152.8" r="11" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="314.6" y="157.8" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">+</text>
            <text x="220" y="180" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">切る辺は橋の1本だけ</text>
        </svg>
    );
}
