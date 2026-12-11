// 確率論I（3-7）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig2_2_1() {
    return (
        <svg viewBox="0 0 640 260" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="分布関数 F(x) = 1 − 2^(−⌊x⌋)（P(X = k) = 2^(−k)）：整数 k で 2^(−k) だけ跳び、右連続">
            <defs>
                <marker id="T221-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="202.2" x2="460" y2="202.2" strokeWidth="1.3" markerEnd="url(#T221-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="83.3" y1="225" x2="83.3" y2="14" strokeWidth="1.3" markerEnd="url(#T221-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="220.2" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="73.3" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">F</text>
            <line x1="50" y1="50.4" x2="450" y2="50.4" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="50" y1="202.2" x2="138.9" y2="202.2" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="138.9" y1="126.3" x2="194.4" y2="126.3" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="138.9" cy="126.3" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="138.9" cy="202.2" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="138.9" y1="202.2" x2="138.9" y2="126.3" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="194.4" y1="88.3" x2="250" y2="88.3" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="194.4" cy="88.3" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="194.4" cy="126.3" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="194.4" y1="126.3" x2="194.4" y2="88.3" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="250" y1="69.4" x2="305.6" y2="69.4" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="250" cy="69.4" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="250" cy="88.3" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="250" y1="88.3" x2="250" y2="69.4" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="305.6" y1="59.9" x2="361.1" y2="59.9" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="305.6" cy="59.9" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="305.6" cy="69.4" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="361.1" y1="55.1" x2="416.7" y2="55.1" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="361.1" cy="55.1" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="361.1" cy="59.9" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <line x1="416.7" y1="52.7" x2="450" y2="52.7" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="416.7" cy="52.7" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="416.7" cy="55.1" r="3.8" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="138.9" y="220.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="138.9" y1="199.2" x2="138.9" y2="205.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="194.4" y="220.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="194.4" y1="199.2" x2="194.4" y2="205.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="250" y="220.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <line x1="250" y1="199.2" x2="250" y2="205.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="305.6" y="220.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="305.6" y1="199.2" x2="305.6" y2="205.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="361.1" y="220.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <line x1="361.1" y1="199.2" x2="361.1" y2="205.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="416.7" y="220.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <line x1="416.7" y1="199.2" x2="416.7" y2="205.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="75.3" y="130.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1/2</text>
            <line x1="80.3" y1="126.3" x2="86.3" y2="126.3" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="75.3" y="92.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3/4</text>
            <line x1="80.3" y1="88.3" x2="86.3" y2="88.3" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="75.3" y="54.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="80.3" y1="50.4" x2="86.3" y2="50.4" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">●：F(k) = 1 − 2^(−k)</text>
            <text x="470" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">○：F(k−) = 1 − 2^(−(k−1))</text>
            <text x="470" y="138" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">跳び F(k) − F(k−) = 2^(−k)</text>
        </svg>
    );
}

export function Fig2_3_1() {
    return (
        <svg viewBox="0 0 640 260" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="二項分布 B(4, 1/2) の確率質量関数：1/16, 4/16, 6/16, 4/16, 1/16">
            <defs>
                <marker id="T231-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="100" y1="211.3" x2="460" y2="211.3" strokeWidth="1.3" markerEnd="url(#T231-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="100" y1="225" x2="100" y2="14" strokeWidth="1.3" markerEnd="url(#T231-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="229.3" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">k</text>
            <text x="90" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">P(X = k)</text>
            <rect x="119.4" y="182.9" width="51.9" height="28.5" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="145.4" y="176.9" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1/16</text>
            <rect x="184.3" y="97.4" width="51.9" height="113.9" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210.2" y="91.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">4/16</text>
            <rect x="249.1" y="40.5" width="51.9" height="170.8" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="275" y="34.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">6/16</text>
            <rect x="313.9" y="97.4" width="51.9" height="113.9" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="339.8" y="91.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">4/16</text>
            <rect x="378.7" y="182.9" width="51.9" height="28.5" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="404.6" y="176.9" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1/16</text>
            <text x="145.4" y="229.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <line x1="145.4" y1="208.3" x2="145.4" y2="214.3" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="210.2" y="229.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="210.2" y1="208.3" x2="210.2" y2="214.3" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="275" y="229.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="275" y1="208.3" x2="275" y2="214.3" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="339.8" y="229.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <line x1="339.8" y1="208.3" x2="339.8" y2="214.3" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="404.6" y="229.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="404.6" y1="208.3" x2="404.6" y2="214.3" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
        </svg>
    );
}

export function Fig2_3_2() {
    return (
        <svg viewBox="0 0 640 280" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="B(100, 0.02)（青）と ポアソン分布 Po(2)（赤）：P(X = 0) = 0.1326 と 0.1353、P(X = 1) = 0.2707 と 0.2707">
            <defs>
                <marker id="T232-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="100" y1="225.1" x2="460" y2="225.1" strokeWidth="1.3" markerEnd="url(#T232-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="100" y1="245" x2="100" y2="14" strokeWidth="1.3" markerEnd="url(#T232-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="243.1" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">k</text>
            <text x="90" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">P(X = k)</text>
            <rect x="111.9" y="137.4" width="13.4" height="87.8" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="126.8" y="135.6" width="13.4" height="89.6" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="149.1" y="46" width="13.4" height="179.1" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="164" y="46" width="13.4" height="179.1" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="186.4" y="44.2" width="13.4" height="180.9" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="201.3" y="46" width="13.4" height="179.1" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="223.6" y="104.5" width="13.4" height="120.6" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="238.5" y="105.7" width="13.4" height="119.4" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="260.9" y="165.5" width="13.4" height="59.7" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="275.7" y="165.4" width="13.4" height="59.7" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="298.1" y="201.8" width="13.4" height="23.4" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="313" y="201.3" width="13.4" height="23.9" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="335.3" y="217.6" width="13.4" height="7.6" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="350.2" y="217.2" width="13.4" height="8" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="372.6" y="223.1" width="13.4" height="2.1" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="387.4" y="222.9" width="13.4" height="2.3" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="409.8" y="224.7" width="13.4" height="0.5" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="424.7" y="224.6" width="13.4" height="0.6" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="126.1" y="243.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <line x1="126.1" y1="222.1" x2="126.1" y2="228.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="163.3" y="243.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="163.3" y1="222.1" x2="163.3" y2="228.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="200.5" y="243.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="200.5" y1="222.1" x2="200.5" y2="228.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="237.8" y="243.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <line x1="237.8" y1="222.1" x2="237.8" y2="228.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="275" y="243.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="275" y1="222.1" x2="275" y2="228.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="312.2" y="243.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <line x1="312.2" y1="222.1" x2="312.2" y2="228.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="349.5" y="243.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <line x1="349.5" y1="222.1" x2="349.5" y2="228.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="386.7" y="243.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <line x1="386.7" y1="222.1" x2="386.7" y2="228.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="423.9" y="243.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">8</text>
            <line x1="423.9" y1="222.1" x2="423.9" y2="228.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="92" y="163" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.1</text>
            <line x1="97" y1="159" x2="103" y2="159" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="92" y="96.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.2</text>
            <line x1="97" y1="92.8" x2="103" y2="92.8" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="92" y="30.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.3</text>
            <line x1="97" y1="26.6" x2="103" y2="26.6" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：B(100, 0.02)</text>
            <text x="470" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：Po(2)</text>
            <text x="470" y="150" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P(X = 0)：0.1326 と 0.1353</text>
            <text x="470" y="174" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P(X = 1)：どちらも 0.2707</text>
        </svg>
    );
}

export function Fig2_4_1() {
    return (
        <svg viewBox="0 0 640 270" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="コーシー分布の密度 1/(π(1 + x²))（赤）と標準正規分布の密度（青）：コーシー分布は裾が x^(−2) の速さでしか減衰しない">
            <defs>
                <marker id="T241-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="217.4" x2="460" y2="217.4" strokeWidth="1.3" markerEnd="url(#T241-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="250" y1="235" x2="250" y2="14" strokeWidth="1.3" markerEnd="url(#T241-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="235.4" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="240" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">f</text>
            <path d="M 50 217.4 L 51.3 217.4 L 52.7 217.4 L 54 217.4 L 55.3 217.4 L 56.7 217.4 L 58 217.4 L 59.3 217.4 L 60.7 217.4 L 62 217.4 L 63.3 217.4 L 64.7 217.4 L 66 217.4 L 67.3 217.4 L 68.7 217.4 L 70 217.4 L 71.3 217.4 L 72.7 217.4 L 74 217.4 L 75.3 217.4 L 76.7 217.4 L 78 217.4 L 79.3 217.4 L 80.7 217.4 L 82 217.4 L 83.3 217.4 L 84.7 217.4 L 86 217.4 L 87.3 217.4 L 88.7 217.4 L 90 217.4 L 91.3 217.4 L 92.7 217.4 L 94 217.4 L 95.3 217.3 L 96.7 217.3 L 98 217.3 L 99.3 217.3 L 100.7 217.3 L 102 217.3 L 103.3 217.2 L 104.7 217.2 L 106 217.2 L 107.3 217.1 L 108.7 217.1 L 110 217.1 L 111.3 217 L 112.7 217 L 114 216.9 L 115.3 216.8 L 116.7 216.8 L 118 216.7 L 119.3 216.6 L 120.7 216.5 L 122 216.4 L 123.3 216.3 L 124.7 216.2 L 126 216 L 127.3 215.9 L 128.7 215.7 L 130 215.5 L 131.3 215.3 L 132.7 215.1 L 134 214.8 L 135.3 214.6 L 136.7 214.3 L 138 214 L 139.3 213.6 L 140.7 213.3 L 142 212.9 L 143.3 212.4 L 144.7 212 L 146 211.5 L 147.3 211 L 148.7 210.4 L 150 209.8 L 151.3 209.1 L 152.7 208.4 L 154 207.6 L 155.3 206.8 L 156.7 205.9 L 158 205 L 159.3 204 L 160.7 203 L 162 201.9 L 163.3 200.7 L 164.7 199.5 L 166 198.2 L 167.3 196.8 L 168.7 195.3 L 170 193.8 L 171.3 192.1 L 172.7 190.4 L 174 188.7 L 175.3 186.8 L 176.7 184.8 L 178 182.8 L 179.3 180.7 L 180.7 178.5 L 182 176.2 L 183.3 173.8 L 184.7 171.3 L 186 168.8 L 187.3 166.1 L 188.7 163.4 L 190 160.6 L 191.3 157.7 L 192.7 154.8 L 194 151.8 L 195.3 148.7 L 196.7 145.5 L 198 142.3 L 199.3 139 L 200.7 135.6 L 202 132.2 L 203.3 128.8 L 204.7 125.4 L 206 121.9 L 207.3 118.3 L 208.7 114.8 L 210 111.3 L 211.3 107.7 L 212.7 104.2 L 214 100.7 L 215.3 97.2 L 216.7 93.8 L 218 90.3 L 219.3 87 L 220.7 83.7 L 222 80.4 L 223.3 77.3 L 224.7 74.2 L 226 71.2 L 227.3 68.4 L 228.7 65.6 L 230 63 L 231.3 60.5 L 232.7 58.1 L 234 55.9 L 235.3 53.8 L 236.7 51.9 L 238 50.1 L 239.3 48.5 L 240.7 47.1 L 242 45.9 L 243.3 44.8 L 244.7 44 L 246 43.3 L 247.3 42.8 L 248.7 42.5 L 250 42.4 L 251.3 42.5 L 252.7 42.8 L 254 43.3 L 255.3 44 L 256.7 44.8 L 258 45.9 L 259.3 47.1 L 260.7 48.5 L 262 50.1 L 263.3 51.9 L 264.7 53.8 L 266 55.9 L 267.3 58.1 L 268.7 60.5 L 270 63 L 271.3 65.6 L 272.7 68.4 L 274 71.2 L 275.3 74.2 L 276.7 77.3 L 278 80.4 L 279.3 83.7 L 280.7 87 L 282 90.3 L 283.3 93.8 L 284.7 97.2 L 286 100.7 L 287.3 104.2 L 288.7 107.7 L 290 111.3 L 291.3 114.8 L 292.7 118.3 L 294 121.9 L 295.3 125.4 L 296.7 128.8 L 298 132.2 L 299.3 135.6 L 300.7 139 L 302 142.3 L 303.3 145.5 L 304.7 148.7 L 306 151.8 L 307.3 154.8 L 308.7 157.7 L 310 160.6 L 311.3 163.4 L 312.7 166.1 L 314 168.8 L 315.3 171.3 L 316.7 173.8 L 318 176.2 L 319.3 178.5 L 320.7 180.7 L 322 182.8 L 323.3 184.8 L 324.7 186.8 L 326 188.7 L 327.3 190.4 L 328.7 192.1 L 330 193.8 L 331.3 195.3 L 332.7 196.8 L 334 198.2 L 335.3 199.5 L 336.7 200.7 L 338 201.9 L 339.3 203 L 340.7 204 L 342 205 L 343.3 205.9 L 344.7 206.8 L 346 207.6 L 347.3 208.4 L 348.7 209.1 L 350 209.8 L 351.3 210.4 L 352.7 211 L 354 211.5 L 355.3 212 L 356.7 212.4 L 358 212.9 L 359.3 213.3 L 360.7 213.6 L 362 214 L 363.3 214.3 L 364.7 214.6 L 366 214.8 L 367.3 215.1 L 368.7 215.3 L 370 215.5 L 371.3 215.7 L 372.7 215.9 L 374 216 L 375.3 216.2 L 376.7 216.3 L 378 216.4 L 379.3 216.5 L 380.7 216.6 L 382 216.7 L 383.3 216.8 L 384.7 216.8 L 386 216.9 L 387.3 217 L 388.7 217 L 390 217.1 L 391.3 217.1 L 392.7 217.1 L 394 217.2 L 395.3 217.2 L 396.7 217.2 L 398 217.3 L 399.3 217.3 L 400.7 217.3 L 402 217.3 L 403.3 217.3 L 404.7 217.3 L 406 217.4 L 407.3 217.4 L 408.7 217.4 L 410 217.4 L 411.3 217.4 L 412.7 217.4 L 414 217.4 L 415.3 217.4 L 416.7 217.4 L 418 217.4 L 419.3 217.4 L 420.7 217.4 L 422 217.4 L 423.3 217.4 L 424.7 217.4 L 426 217.4 L 427.3 217.4 L 428.7 217.4 L 430 217.4 L 431.3 217.4 L 432.7 217.4 L 434 217.4 L 435.3 217.4 L 436.7 217.4 L 438 217.4 L 439.3 217.4 L 440.7 217.4 L 442 217.4 L 443.3 217.4 L 444.7 217.4 L 446 217.4 L 447.3 217.4 L 448.7 217.4 L 450 217.4" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 50 212.1 L 51.3 212 L 52.7 211.9 L 54 211.9 L 55.3 211.8 L 56.7 211.7 L 58 211.6 L 59.3 211.6 L 60.7 211.5 L 62 211.4 L 63.3 211.3 L 64.7 211.2 L 66 211.1 L 67.3 211.1 L 68.7 211 L 70 210.9 L 71.3 210.8 L 72.7 210.7 L 74 210.6 L 75.3 210.5 L 76.7 210.4 L 78 210.3 L 79.3 210.2 L 80.7 210.1 L 82 210 L 83.3 209.8 L 84.7 209.7 L 86 209.6 L 87.3 209.5 L 88.7 209.4 L 90 209.2 L 91.3 209.1 L 92.7 209 L 94 208.8 L 95.3 208.7 L 96.7 208.5 L 98 208.4 L 99.3 208.3 L 100.7 208.1 L 102 207.9 L 103.3 207.8 L 104.7 207.6 L 106 207.4 L 107.3 207.3 L 108.7 207.1 L 110 206.9 L 111.3 206.7 L 112.7 206.5 L 114 206.3 L 115.3 206.1 L 116.7 205.9 L 118 205.7 L 119.3 205.5 L 120.7 205.3 L 122 205 L 123.3 204.8 L 124.7 204.5 L 126 204.3 L 127.3 204 L 128.7 203.8 L 130 203.5 L 131.3 203.2 L 132.7 202.9 L 134 202.6 L 135.3 202.3 L 136.7 202 L 138 201.6 L 139.3 201.3 L 140.7 201 L 142 200.6 L 143.3 200.2 L 144.7 199.8 L 146 199.5 L 147.3 199 L 148.7 198.6 L 150 198.2 L 151.3 197.7 L 152.7 197.3 L 154 196.8 L 155.3 196.3 L 156.7 195.8 L 158 195.2 L 159.3 194.7 L 160.7 194.1 L 162 193.5 L 163.3 192.9 L 164.7 192.3 L 166 191.6 L 167.3 191 L 168.7 190.2 L 170 189.5 L 171.3 188.8 L 172.7 188 L 174 187.2 L 175.3 186.3 L 176.7 185.4 L 178 184.5 L 179.3 183.6 L 180.7 182.6 L 182 181.5 L 183.3 180.5 L 184.7 179.4 L 186 178.2 L 187.3 177 L 188.7 175.8 L 190 174.5 L 191.3 173.1 L 192.7 171.7 L 194 170.3 L 195.3 168.7 L 196.7 167.2 L 198 165.5 L 199.3 163.8 L 200.7 162.1 L 202 160.2 L 203.3 158.3 L 204.7 156.3 L 206 154.3 L 207.3 152.1 L 208.7 149.9 L 210 147.6 L 211.3 145.2 L 212.7 142.8 L 214 140.3 L 215.3 137.7 L 216.7 135 L 218 132.3 L 219.3 129.5 L 220.7 126.6 L 222 123.7 L 223.3 120.8 L 224.7 117.8 L 226 114.8 L 227.3 111.7 L 228.7 108.7 L 230 105.7 L 231.3 102.8 L 232.7 99.9 L 234 97 L 235.3 94.3 L 236.7 91.7 L 238 89.3 L 239.3 87.1 L 240.7 85 L 242 83.2 L 243.3 81.6 L 244.7 80.2 L 246 79.2 L 247.3 78.4 L 248.7 77.9 L 250 77.8 L 251.3 77.9 L 252.7 78.4 L 254 79.2 L 255.3 80.2 L 256.7 81.6 L 258 83.2 L 259.3 85 L 260.7 87.1 L 262 89.3 L 263.3 91.7 L 264.7 94.3 L 266 97 L 267.3 99.9 L 268.7 102.8 L 270 105.7 L 271.3 108.7 L 272.7 111.7 L 274 114.8 L 275.3 117.8 L 276.7 120.8 L 278 123.7 L 279.3 126.6 L 280.7 129.5 L 282 132.3 L 283.3 135 L 284.7 137.7 L 286 140.3 L 287.3 142.8 L 288.7 145.2 L 290 147.6 L 291.3 149.9 L 292.7 152.1 L 294 154.3 L 295.3 156.3 L 296.7 158.3 L 298 160.2 L 299.3 162.1 L 300.7 163.8 L 302 165.5 L 303.3 167.2 L 304.7 168.7 L 306 170.3 L 307.3 171.7 L 308.7 173.1 L 310 174.5 L 311.3 175.8 L 312.7 177 L 314 178.2 L 315.3 179.4 L 316.7 180.5 L 318 181.5 L 319.3 182.6 L 320.7 183.6 L 322 184.5 L 323.3 185.4 L 324.7 186.3 L 326 187.2 L 327.3 188 L 328.7 188.8 L 330 189.5 L 331.3 190.2 L 332.7 191 L 334 191.6 L 335.3 192.3 L 336.7 192.9 L 338 193.5 L 339.3 194.1 L 340.7 194.7 L 342 195.2 L 343.3 195.8 L 344.7 196.3 L 346 196.8 L 347.3 197.3 L 348.7 197.7 L 350 198.2 L 351.3 198.6 L 352.7 199 L 354 199.5 L 355.3 199.8 L 356.7 200.2 L 358 200.6 L 359.3 201 L 360.7 201.3 L 362 201.6 L 363.3 202 L 364.7 202.3 L 366 202.6 L 367.3 202.9 L 368.7 203.2 L 370 203.5 L 371.3 203.8 L 372.7 204 L 374 204.3 L 375.3 204.5 L 376.7 204.8 L 378 205 L 379.3 205.3 L 380.7 205.5 L 382 205.7 L 383.3 205.9 L 384.7 206.1 L 386 206.3 L 387.3 206.5 L 388.7 206.7 L 390 206.9 L 391.3 207.1 L 392.7 207.3 L 394 207.4 L 395.3 207.6 L 396.7 207.8 L 398 207.9 L 399.3 208.1 L 400.7 208.3 L 402 208.4 L 403.3 208.5 L 404.7 208.7 L 406 208.8 L 407.3 209 L 408.7 209.1 L 410 209.2 L 411.3 209.4 L 412.7 209.5 L 414 209.6 L 415.3 209.7 L 416.7 209.8 L 418 210 L 419.3 210.1 L 420.7 210.2 L 422 210.3 L 423.3 210.4 L 424.7 210.5 L 426 210.6 L 427.3 210.7 L 428.7 210.8 L 430 210.9 L 431.3 211 L 432.7 211.1 L 434 211.1 L 435.3 211.2 L 436.7 211.3 L 438 211.4 L 439.3 211.5 L 440.7 211.6 L 442 211.6 L 443.3 211.7 L 444.7 211.8 L 446 211.9 L 447.3 211.9 L 448.7 212 L 450 212.1" strokeWidth="2.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="90" y="235.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">−4</text>
            <line x1="90" y1="214.4" x2="90" y2="220.4" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="170" y="235.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">−2</text>
            <line x1="170" y1="214.4" x2="170" y2="220.4" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="330" y="235.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="330" y1="214.4" x2="330" y2="220.4" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="410" y="235.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="410" y1="214.4" x2="410" y2="220.4" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="242" y="177.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.1</text>
            <line x1="247" y1="173.6" x2="253" y2="173.6" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="242" y="133.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.2</text>
            <line x1="247" y1="129.7" x2="253" y2="129.7" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="242" y="89.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.3</text>
            <line x1="247" y1="85.8" x2="253" y2="85.8" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="242" y="45.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.4</text>
            <line x1="247" y1="41.9" x2="253" y2="41.9" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：コーシー分布</text>
            <text x="470" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：標準正規分布</text>
        </svg>
    );
}

export function Fig2_5_1() {
    return (
        <svg viewBox="0 0 640 270" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="単位円板上の一様分布（密度 1/π）と、周辺密度 f_X(x) = (2/π)√(1 − x²)。x = 0.6 での断面の長さは 1.6">
            <defs>
                <marker id="T251-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <path d="M 236.3 137.5 L 236.2 133.8 L 236 130.1 L 235.6 126.5 L 235.1 122.8 L 234.4 119.2 L 233.7 115.6 L 232.7 112.1 L 231.7 108.5 L 230.5 105.1 L 229.1 101.6 L 227.6 98.3 L 226 94.9 L 224.3 91.7 L 222.4 88.5 L 220.5 85.4 L 218.3 82.4 L 216.1 79.5 L 213.8 76.6 L 211.3 73.9 L 208.8 71.2 L 206.1 68.7 L 203.4 66.2 L 200.5 63.9 L 197.6 61.7 L 194.6 59.5 L 191.5 57.6 L 188.3 55.7 L 185.1 54 L 181.7 52.4 L 178.4 50.9 L 174.9 49.5 L 171.5 48.3 L 167.9 47.3 L 164.4 46.3 L 160.8 45.6 L 157.2 44.9 L 153.5 44.4 L 149.9 44 L 146.2 43.8 L 142.5 43.7 L 138.8 43.8 L 135.1 44 L 131.5 44.4 L 127.8 44.9 L 124.2 45.6 L 120.6 46.3 L 117.1 47.3 L 113.5 48.3 L 110.1 49.5 L 106.6 50.9 L 103.3 52.4 L 99.9 54 L 96.7 55.7 L 93.5 57.6 L 90.4 59.5 L 87.4 61.7 L 84.5 63.9 L 81.6 66.2 L 78.9 68.7 L 76.2 71.2 L 73.7 73.9 L 71.2 76.6 L 68.9 79.5 L 66.7 82.4 L 64.5 85.4 L 62.6 88.5 L 60.7 91.7 L 59 94.9 L 57.4 98.3 L 55.9 101.6 L 54.5 105.1 L 53.3 108.5 L 52.3 112.1 L 51.3 115.6 L 50.6 119.2 L 49.9 122.8 L 49.4 126.5 L 49 130.1 L 48.8 133.8 L 48.8 137.5 L 48.8 141.2 L 49 144.9 L 49.4 148.5 L 49.9 152.2 L 50.6 155.8 L 51.3 159.4 L 52.3 162.9 L 53.3 166.5 L 54.5 169.9 L 55.9 173.4 L 57.4 176.7 L 59 180.1 L 60.7 183.3 L 62.6 186.5 L 64.5 189.6 L 66.7 192.6 L 68.9 195.5 L 71.2 198.4 L 73.7 201.1 L 76.2 203.8 L 78.9 206.3 L 81.6 208.8 L 84.5 211.1 L 87.4 213.3 L 90.4 215.5 L 93.5 217.4 L 96.7 219.3 L 99.9 221 L 103.3 222.6 L 106.6 224.1 L 110.1 225.5 L 113.5 226.7 L 117.1 227.7 L 120.6 228.7 L 124.2 229.4 L 127.8 230.1 L 131.5 230.6 L 135.1 231 L 138.8 231.2 L 142.5 231.2 L 146.2 231.2 L 149.9 231 L 153.5 230.6 L 157.2 230.1 L 160.8 229.4 L 164.4 228.7 L 167.9 227.7 L 171.5 226.7 L 174.9 225.5 L 178.4 224.1 L 181.7 222.6 L 185.1 221 L 188.3 219.3 L 191.5 217.4 L 194.6 215.5 L 197.6 213.3 L 200.5 211.1 L 203.4 208.8 L 206.1 206.3 L 208.8 203.8 L 211.3 201.1 L 213.8 198.4 L 216.1 195.5 L 218.3 192.6 L 220.5 189.6 L 222.4 186.5 L 224.3 183.3 L 226 180.1 L 227.6 176.7 L 229.1 173.4 L 230.5 169.9 L 231.7 166.5 L 232.7 162.9 L 233.7 159.4 L 234.4 155.8 L 235.1 152.2 L 235.6 148.5 L 236 144.9 L 236.2 141.2 L 236.3 137.5 Z" strokeWidth="2.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="30" y1="137.5" x2="261" y2="137.5" strokeWidth="1.3" markerEnd="url(#T251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="142.5" y1="250" x2="142.5" y2="21" strokeWidth="1.3" markerEnd="url(#T251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="263" y="155.5" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="132.5" y="25" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <line x1="198.8" y1="212.5" x2="198.8" y2="62.5" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <text x="204.8" y="58.5" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">x = 0.6</text>
            <line x1="340" y1="199.5" x2="628" y2="199.5" strokeWidth="1.3" markerEnd="url(#T251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="480" y1="220" x2="480" y2="19" strokeWidth="1.3" markerEnd="url(#T251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="630" y="217.5" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="470" y="23" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">f_X</text>
            <path d="M 372.3 199.5 L 373.4 181 L 374.5 173.5 L 375.5 167.7 L 376.6 162.9 L 377.7 158.7 L 378.8 154.9 L 379.8 151.4 L 380.9 148.3 L 382 145.3 L 383.1 142.5 L 384.2 139.9 L 385.2 137.4 L 386.3 135 L 387.4 132.8 L 388.5 130.6 L 389.5 128.6 L 390.6 126.6 L 391.7 124.7 L 392.8 122.8 L 393.8 121.1 L 394.9 119.4 L 396 117.7 L 397.1 116.1 L 398.2 114.5 L 399.2 113 L 400.3 111.6 L 401.4 110.2 L 402.5 108.8 L 403.5 107.5 L 404.6 106.2 L 405.7 104.9 L 406.8 103.7 L 407.8 102.5 L 408.9 101.3 L 410 100.2 L 411.1 99.1 L 412.2 98 L 413.2 96.9 L 414.3 95.9 L 415.4 94.9 L 416.5 94 L 417.5 93 L 418.6 92.1 L 419.7 91.2 L 420.8 90.3 L 421.8 89.5 L 422.9 88.7 L 424 87.9 L 425.1 87.1 L 426.2 86.3 L 427.2 85.6 L 428.3 84.8 L 429.4 84.1 L 430.5 83.4 L 431.5 82.8 L 432.6 82.1 L 433.7 81.5 L 434.8 80.9 L 435.8 80.3 L 436.9 79.7 L 438 79.1 L 439.1 78.6 L 440.2 78.1 L 441.2 77.6 L 442.3 77.1 L 443.4 76.6 L 444.5 76.1 L 445.5 75.7 L 446.6 75.2 L 447.7 74.8 L 448.8 74.4 L 449.8 74 L 450.9 73.7 L 452 73.3 L 453.1 72.9 L 454.2 72.6 L 455.2 72.3 L 456.3 72 L 457.4 71.7 L 458.5 71.4 L 459.5 71.2 L 460.6 70.9 L 461.7 70.7 L 462.8 70.5 L 463.8 70.3 L 464.9 70.1 L 466 69.9 L 467.1 69.7 L 468.2 69.6 L 469.2 69.5 L 470.3 69.3 L 471.4 69.2 L 472.5 69.1 L 473.5 69 L 474.6 69 L 475.7 68.9 L 476.8 68.9 L 477.8 68.8 L 478.9 68.8 L 480 68.8 L 481.1 68.8 L 482.2 68.8 L 483.2 68.9 L 484.3 68.9 L 485.4 69 L 486.5 69 L 487.5 69.1 L 488.6 69.2 L 489.7 69.3 L 490.8 69.5 L 491.8 69.6 L 492.9 69.7 L 494 69.9 L 495.1 70.1 L 496.2 70.3 L 497.2 70.5 L 498.3 70.7 L 499.4 70.9 L 500.5 71.2 L 501.5 71.4 L 502.6 71.7 L 503.7 72 L 504.8 72.3 L 505.8 72.6 L 506.9 72.9 L 508 73.3 L 509.1 73.7 L 510.2 74 L 511.2 74.4 L 512.3 74.8 L 513.4 75.2 L 514.5 75.7 L 515.5 76.1 L 516.6 76.6 L 517.7 77.1 L 518.8 77.6 L 519.8 78.1 L 520.9 78.6 L 522 79.1 L 523.1 79.7 L 524.2 80.3 L 525.2 80.9 L 526.3 81.5 L 527.4 82.1 L 528.5 82.8 L 529.5 83.4 L 530.6 84.1 L 531.7 84.8 L 532.8 85.6 L 533.8 86.3 L 534.9 87.1 L 536 87.9 L 537.1 88.7 L 538.2 89.5 L 539.2 90.3 L 540.3 91.2 L 541.4 92.1 L 542.5 93 L 543.5 94 L 544.6 94.9 L 545.7 95.9 L 546.8 96.9 L 547.8 98 L 548.9 99.1 L 550 100.2 L 551.1 101.3 L 552.2 102.5 L 553.2 103.7 L 554.3 104.9 L 555.4 106.2 L 556.5 107.5 L 557.5 108.8 L 558.6 110.2 L 559.7 111.6 L 560.8 113 L 561.8 114.5 L 562.9 116.1 L 564 117.7 L 565.1 119.4 L 566.2 121.1 L 567.2 122.8 L 568.3 124.7 L 569.4 126.6 L 570.5 128.6 L 571.5 130.6 L 572.6 132.8 L 573.7 135 L 574.8 137.4 L 575.8 139.9 L 576.9 142.5 L 578 145.3 L 579.1 148.3 L 580.2 151.4 L 581.2 154.9 L 582.3 158.7 L 583.4 162.9 L 584.5 167.7 L 585.5 173.5 L 586.6 181 L 587.7 199.5" strokeWidth="2.6" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="544.6" cy="94.9" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="372.3" y="217.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">−1</text>
            <line x1="372.3" y1="196.5" x2="372.3" y2="202.5" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="587.7" y="217.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="587.7" y1="196.5" x2="587.7" y2="202.5" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="492.9" y="60.8" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">最大 2/π ≈ 0.637</text>
            <text x="470" y="250" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">中央ほど密度が大きい半円形</text>
        </svg>
    );
}

export function Fig4_3_1() {
    return (
        <svg viewBox="0 0 640 260" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="独立な U(0, 1) の和 X + Y の密度：三角形型。0 ≤ z ≤ 1 で z、1 < z ≤ 2 で 2 − z">
            <defs>
                <marker id="T431-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="209.2" x2="460" y2="209.2" strokeWidth="1.3" markerEnd="url(#T431-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="105.2" y1="225" x2="105.2" y2="14" strokeWidth="1.3" markerEnd="url(#T431-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="227.2" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">z</text>
            <text x="95.2" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">f</text>
            <path d="M 105.2 209.2 L 243.1 51.5 L 381 209.2 Z" strokeWidth="3.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <path d="M 105.2 51.5 L 243.1 51.5" strokeWidth="2.0" fill="none" strokeDasharray="5 3" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="243.1" y1="51.5" x2="243.1" y2="209.2" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="243.1" y="227.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="243.1" y1="206.2" x2="243.1" y2="212.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="381" y="227.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="381" y1="206.2" x2="381" y2="212.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="97.2" y="55.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="102.2" y1="51.5" x2="108.2" y2="51.5" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：X + Y の密度</text>
            <text x="470" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青破線：U(0, 1) の密度</text>
        </svg>
    );
}

export function Fig4_3_2() {
    return (
        <svg viewBox="0 0 640 260" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="独立な Exp(λ)（λ = 1）の和の密度 λ²z e^(−λz)（赤）と、Exp(1) の密度 e^(−z)（青破線）。ピークは z = 1、高さ 1/e">
            <defs>
                <marker id="T432-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="211.7" x2="460" y2="211.7" strokeWidth="1.3" markerEnd="url(#T432-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="73.5" y1="225" x2="73.5" y2="14" strokeWidth="1.3" markerEnd="url(#T432-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="229.7" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">z</text>
            <text x="63.5" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">f</text>
            <path d="M 73.5 45 L 75.4 51.5 L 77.3 57.8 L 79.2 63.8 L 81.1 69.6 L 82.9 75.2 L 84.8 80.6 L 86.7 85.7 L 88.6 90.6 L 90.5 95.4 L 92.4 99.9 L 94.2 104.3 L 96.1 108.5 L 98 112.6 L 99.9 116.5 L 101.8 120.2 L 103.6 123.8 L 105.5 127.2 L 107.4 130.5 L 109.3 133.7 L 111.2 136.8 L 113.1 139.7 L 114.9 142.5 L 116.8 145.2 L 118.7 147.9 L 120.6 150.4 L 122.5 152.8 L 124.4 155.1 L 126.2 157.3 L 128.1 159.4 L 130 161.5 L 131.9 163.4 L 133.8 165.3 L 135.6 167.1 L 137.5 168.9 L 139.4 170.6 L 141.3 172.2 L 143.2 173.7 L 145.1 175.2 L 146.9 176.6 L 148.8 178 L 150.7 179.3 L 152.6 180.6 L 154.5 181.8 L 156.4 183 L 158.2 184.1 L 160.1 185.2 L 162 186.2 L 163.9 187.2 L 165.8 188.2 L 167.6 189.1 L 169.5 190 L 171.4 190.8 L 173.3 191.7 L 175.2 192.4 L 177.1 193.2 L 178.9 193.9 L 180.8 194.6 L 182.7 195.3 L 184.6 195.9 L 186.5 196.5 L 188.4 197.1 L 190.2 197.7 L 192.1 198.3 L 194 198.8 L 195.9 199.3 L 197.8 199.8 L 199.6 200.2 L 201.5 200.7 L 203.4 201.1 L 205.3 201.5 L 207.2 201.9 L 209.1 202.3 L 210.9 202.7 L 212.8 203 L 214.7 203.4 L 216.6 203.7 L 218.5 204 L 220.4 204.3 L 222.2 204.6 L 224.1 204.9 L 226 205.1 L 227.9 205.4 L 229.8 205.6 L 231.6 205.9 L 233.5 206.1 L 235.4 206.3 L 237.3 206.5 L 239.2 206.7 L 241.1 206.9 L 242.9 207.1 L 244.8 207.3 L 246.7 207.5 L 248.6 207.6 L 250.5 207.8 L 252.4 207.9 L 254.2 208.1 L 256.1 208.2 L 258 208.4 L 259.9 208.5 L 261.8 208.6 L 263.6 208.7 L 265.5 208.8 L 267.4 209 L 269.3 209.1 L 271.2 209.2 L 273.1 209.3 L 274.9 209.4 L 276.8 209.5 L 278.7 209.5 L 280.6 209.6 L 282.5 209.7 L 284.4 209.8 L 286.2 209.9 L 288.1 209.9 L 290 210 L 291.9 210.1 L 293.8 210.1 L 295.6 210.2 L 297.5 210.2 L 299.4 210.3 L 301.3 210.3 L 303.2 210.4 L 305.1 210.5 L 306.9 210.5 L 308.8 210.5 L 310.7 210.6 L 312.6 210.6 L 314.5 210.7 L 316.4 210.7 L 318.2 210.7 L 320.1 210.8 L 322 210.8 L 323.9 210.9 L 325.8 210.9 L 327.6 210.9 L 329.5 210.9 L 331.4 211 L 333.3 211 L 335.2 211 L 337.1 211.1 L 338.9 211.1 L 340.8 211.1 L 342.7 211.1 L 344.6 211.1 L 346.5 211.2 L 348.4 211.2 L 350.2 211.2 L 352.1 211.2 L 354 211.2 L 355.9 211.3 L 357.8 211.3 L 359.6 211.3 L 361.5 211.3 L 363.4 211.3 L 365.3 211.3 L 367.2 211.3 L 369.1 211.4 L 370.9 211.4 L 372.8 211.4 L 374.7 211.4 L 376.6 211.4 L 378.5 211.4 L 380.4 211.4 L 382.2 211.4 L 384.1 211.4 L 386 211.4 L 387.9 211.5 L 389.8 211.5 L 391.6 211.5 L 393.5 211.5 L 395.4 211.5 L 397.3 211.5 L 399.2 211.5 L 401.1 211.5 L 402.9 211.5 L 404.8 211.5 L 406.7 211.5 L 408.6 211.5 L 410.5 211.5 L 412.4 211.5 L 414.2 211.5 L 416.1 211.6 L 418 211.6 L 419.9 211.6 L 421.8 211.6 L 423.6 211.6 L 425.5 211.6 L 427.4 211.6 L 429.3 211.6 L 431.2 211.6 L 433.1 211.6 L 434.9 211.6 L 436.8 211.6 L 438.7 211.6 L 440.6 211.6 L 442.5 211.6 L 444.4 211.6 L 446.2 211.6 L 448.1 211.6 L 450 211.6" strokeWidth="2.0" fill="none" strokeDasharray="5 3" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 73.5 211.7 L 75.4 205.3 L 77.3 199.4 L 79.2 193.9 L 81.1 188.9 L 82.9 184.4 L 84.8 180.2 L 86.7 176.4 L 88.6 172.9 L 90.5 169.8 L 92.4 167 L 94.2 164.4 L 96.1 162.2 L 98 160.1 L 99.9 158.4 L 101.8 156.8 L 103.6 155.4 L 105.5 154.3 L 107.4 153.3 L 109.3 152.4 L 111.2 151.8 L 113.1 151.2 L 114.9 150.8 L 116.8 150.6 L 118.7 150.4 L 120.6 150.4 L 122.5 150.4 L 124.4 150.5 L 126.2 150.8 L 128.1 151.1 L 130 151.4 L 131.9 151.9 L 133.8 152.4 L 135.6 152.9 L 137.5 153.5 L 139.4 154.1 L 141.3 154.8 L 143.2 155.5 L 145.1 156.3 L 146.9 157 L 148.8 157.8 L 150.7 158.6 L 152.6 159.5 L 154.5 160.3 L 156.4 161.2 L 158.2 162.1 L 160.1 163 L 162 163.9 L 163.9 164.8 L 165.8 165.7 L 167.6 166.6 L 169.5 167.5 L 171.4 168.4 L 173.3 169.3 L 175.2 170.1 L 177.1 171 L 178.9 171.9 L 180.8 172.8 L 182.7 173.7 L 184.6 174.5 L 186.5 175.4 L 188.4 176.2 L 190.2 177.1 L 192.1 177.9 L 194 178.7 L 195.9 179.5 L 197.8 180.3 L 199.6 181 L 201.5 181.8 L 203.4 182.6 L 205.3 183.3 L 207.2 184 L 209.1 184.7 L 210.9 185.4 L 212.8 186.1 L 214.7 186.8 L 216.6 187.4 L 218.5 188.1 L 220.4 188.7 L 222.2 189.3 L 224.1 189.9 L 226 190.5 L 227.9 191.1 L 229.8 191.7 L 231.6 192.2 L 233.5 192.8 L 235.4 193.3 L 237.3 193.8 L 239.2 194.3 L 241.1 194.8 L 242.9 195.3 L 244.8 195.7 L 246.7 196.2 L 248.6 196.6 L 250.5 197.1 L 252.4 197.5 L 254.2 197.9 L 256.1 198.3 L 258 198.7 L 259.9 199.1 L 261.8 199.5 L 263.6 199.8 L 265.5 200.2 L 267.4 200.5 L 269.3 200.8 L 271.2 201.2 L 273.1 201.5 L 274.9 201.8 L 276.8 202.1 L 278.7 202.4 L 280.6 202.7 L 282.5 202.9 L 284.4 203.2 L 286.2 203.5 L 288.1 203.7 L 290 204 L 291.9 204.2 L 293.8 204.4 L 295.6 204.7 L 297.5 204.9 L 299.4 205.1 L 301.3 205.3 L 303.2 205.5 L 305.1 205.7 L 306.9 205.9 L 308.8 206.1 L 310.7 206.2 L 312.6 206.4 L 314.5 206.6 L 316.4 206.7 L 318.2 206.9 L 320.1 207 L 322 207.2 L 323.9 207.3 L 325.8 207.5 L 327.6 207.6 L 329.5 207.7 L 331.4 207.9 L 333.3 208 L 335.2 208.1 L 337.1 208.2 L 338.9 208.3 L 340.8 208.4 L 342.7 208.5 L 344.6 208.6 L 346.5 208.7 L 348.4 208.8 L 350.2 208.9 L 352.1 209 L 354 209.1 L 355.9 209.2 L 357.8 209.3 L 359.6 209.3 L 361.5 209.4 L 363.4 209.5 L 365.3 209.6 L 367.2 209.6 L 369.1 209.7 L 370.9 209.8 L 372.8 209.8 L 374.7 209.9 L 376.6 210 L 378.5 210 L 380.4 210.1 L 382.2 210.1 L 384.1 210.2 L 386 210.2 L 387.9 210.3 L 389.8 210.3 L 391.6 210.4 L 393.5 210.4 L 395.4 210.4 L 397.3 210.5 L 399.2 210.5 L 401.1 210.6 L 402.9 210.6 L 404.8 210.6 L 406.7 210.7 L 408.6 210.7 L 410.5 210.7 L 412.4 210.8 L 414.2 210.8 L 416.1 210.8 L 418 210.9 L 419.9 210.9 L 421.8 210.9 L 423.6 210.9 L 425.5 211 L 427.4 211 L 429.3 211 L 431.2 211 L 433.1 211.1 L 434.9 211.1 L 436.8 211.1 L 438.7 211.1 L 440.6 211.1 L 442.5 211.2 L 444.4 211.2 L 446.2 211.2 L 448.1 211.2 L 450 211.2" strokeWidth="2.8" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="120.6" cy="150.4" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="120.6" y1="211.7" x2="120.6" y2="150.4" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="120.6" y="229.7" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="120.6" y1="208.7" x2="120.6" y2="214.7" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="167.6" y="229.7" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="167.6" y1="208.7" x2="167.6" y2="214.7" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="261.8" y="229.7" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <line x1="261.8" y1="208.7" x2="261.8" y2="214.7" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="355.9" y="229.7" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <line x1="355.9" y1="208.7" x2="355.9" y2="214.7" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="65.5" y="49" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="70.5" y1="45" x2="76.5" y2="45" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="128.6" y="142.4" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1/e</text>
            <text x="470" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：X + Y の密度</text>
            <text x="470" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青破線：Exp(1)</text>
        </svg>
    );
}

export function Fig4_5_1() {
    return (
        <svg viewBox="0 0 640 270" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ベータ分布の密度：Be(1, 1)（一様）、Be(2, 2) = 6x(1 − x)（中央が高い）、Be(1/2, 1/2)（両端が高い）">
            <defs>
                <marker id="T451-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="221.6" x2="460" y2="221.6" strokeWidth="1.3" markerEnd="url(#T451-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="82" y1="235" x2="82" y2="14" strokeWidth="1.3" markerEnd="url(#T451-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="239.6" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="72" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">f</text>
            <path d="M 82 154.4 L 402 154.4" strokeWidth="2.6" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 82 221.6 L 83.6 219.6 L 85.2 217.6 L 86.8 215.6 L 88.4 213.7 L 90 211.7 L 91.6 209.8 L 93.2 207.9 L 94.8 206.1 L 96.4 204.2 L 98 202.4 L 99.6 200.6 L 101.2 198.8 L 102.8 197.1 L 104.4 195.3 L 106 193.6 L 107.6 191.9 L 109.2 190.2 L 110.8 188.5 L 112.4 186.9 L 114 185.3 L 115.6 183.7 L 117.2 182.1 L 118.8 180.5 L 120.4 179 L 122 177.5 L 123.6 176 L 125.2 174.5 L 126.8 173 L 128.4 171.6 L 130 170.2 L 131.6 168.8 L 133.2 167.4 L 134.8 166 L 136.4 164.7 L 138 163.4 L 139.6 162.1 L 141.2 160.8 L 142.8 159.5 L 144.4 158.3 L 146 157.1 L 147.6 155.9 L 149.2 154.7 L 150.8 153.5 L 152.4 152.4 L 154 151.3 L 155.6 150.2 L 157.2 149.1 L 158.8 148 L 160.4 147 L 162 146 L 163.6 145 L 165.2 144 L 166.8 143 L 168.4 142.1 L 170 141.2 L 171.6 140.3 L 173.2 139.4 L 174.8 138.6 L 176.4 137.7 L 178 136.9 L 179.6 136.1 L 181.2 135.3 L 182.8 134.6 L 184.4 133.8 L 186 133.1 L 187.6 132.4 L 189.2 131.8 L 190.8 131.1 L 192.4 130.5 L 194 129.9 L 195.6 129.3 L 197.2 128.7 L 198.8 128.1 L 200.4 127.6 L 202 127.1 L 203.6 126.6 L 205.2 126.1 L 206.8 125.7 L 208.4 125.2 L 210 124.8 L 211.6 124.4 L 213.2 124 L 214.8 123.7 L 216.4 123.4 L 218 123 L 219.6 122.8 L 221.2 122.5 L 222.8 122.2 L 224.4 122 L 226 121.8 L 227.6 121.6 L 229.2 121.4 L 230.8 121.3 L 232.4 121.1 L 234 121 L 235.6 120.9 L 237.2 120.9 L 238.8 120.8 L 240.4 120.8 L 242 120.8 L 243.6 120.8 L 245.2 120.8 L 246.8 120.9 L 248.4 120.9 L 250 121 L 251.6 121.1 L 253.2 121.3 L 254.8 121.4 L 256.4 121.6 L 258 121.8 L 259.6 122 L 261.2 122.2 L 262.8 122.5 L 264.4 122.8 L 266 123 L 267.6 123.4 L 269.2 123.7 L 270.8 124 L 272.4 124.4 L 274 124.8 L 275.6 125.2 L 277.2 125.7 L 278.8 126.1 L 280.4 126.6 L 282 127.1 L 283.6 127.6 L 285.2 128.1 L 286.8 128.7 L 288.4 129.3 L 290 129.9 L 291.6 130.5 L 293.2 131.1 L 294.8 131.8 L 296.4 132.4 L 298 133.1 L 299.6 133.8 L 301.2 134.6 L 302.8 135.3 L 304.4 136.1 L 306 136.9 L 307.6 137.7 L 309.2 138.6 L 310.8 139.4 L 312.4 140.3 L 314 141.2 L 315.6 142.1 L 317.2 143 L 318.8 144 L 320.4 145 L 322 146 L 323.6 147 L 325.2 148 L 326.8 149.1 L 328.4 150.2 L 330 151.3 L 331.6 152.4 L 333.2 153.5 L 334.8 154.7 L 336.4 155.9 L 338 157.1 L 339.6 158.3 L 341.2 159.5 L 342.8 160.8 L 344.4 162.1 L 346 163.4 L 347.6 164.7 L 349.2 166 L 350.8 167.4 L 352.4 168.8 L 354 170.2 L 355.6 171.6 L 357.2 173 L 358.8 174.5 L 360.4 176 L 362 177.5 L 363.6 179 L 365.2 180.5 L 366.8 182.1 L 368.4 183.7 L 370 185.3 L 371.6 186.9 L 373.2 188.5 L 374.8 190.2 L 376.4 191.9 L 378 193.6 L 379.6 195.3 L 381.2 197.1 L 382.8 198.8 L 384.4 200.6 L 386 202.4 L 387.6 204.2 L 389.2 206.1 L 390.8 207.9 L 392.4 209.8 L 394 211.7 L 395.6 213.7 L 397.2 215.6 L 398.8 217.6 L 400.4 219.6 L 402 221.6" strokeWidth="2.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 86.9 48 L 87.7 60.3 L 88.5 70.3 L 89.3 78.5 L 90.1 85.5 L 90.9 91.6 L 91.7 96.9 L 92.5 101.5 L 93.3 105.7 L 94.1 109.4 L 94.9 112.8 L 95.7 115.9 L 96.5 118.7 L 97.3 121.2 L 98.1 123.6 L 98.9 125.8 L 99.7 127.9 L 100.5 129.8 L 101.2 131.6 L 102 133.3 L 102.8 134.9 L 103.6 136.4 L 104.4 137.8 L 105.2 139.1 L 106 140.4 L 106.8 141.6 L 107.6 142.7 L 108.4 143.8 L 109.2 144.9 L 110 145.9 L 110.8 146.8 L 111.6 147.7 L 112.4 148.6 L 113.2 149.4 L 114 150.2 L 114.8 151 L 115.6 151.8 L 116.4 152.5 L 117.2 153.2 L 117.9 153.8 L 118.7 154.5 L 119.5 155.1 L 120.3 155.7 L 121.1 156.3 L 121.9 156.8 L 122.7 157.4 L 123.5 157.9 L 124.3 158.4 L 125.1 158.9 L 125.9 159.4 L 126.7 159.9 L 127.5 160.3 L 128.3 160.8 L 129.1 161.2 L 129.9 161.6 L 130.7 162 L 131.5 162.4 L 132.3 162.8 L 133.1 163.2 L 133.9 163.5 L 134.6 163.9 L 135.4 164.2 L 136.2 164.6 L 137 164.9 L 137.8 165.2 L 138.6 165.5 L 139.4 165.8 L 140.2 166.1 L 141 166.4 L 141.8 166.7 L 142.6 167 L 143.4 167.2 L 144.2 167.5 L 145 167.8 L 145.8 168 L 146.6 168.3 L 147.4 168.5 L 148.2 168.8 L 149 169 L 149.8 169.2 L 150.6 169.4 L 151.3 169.7 L 152.1 169.9 L 152.9 170.1 L 153.7 170.3 L 154.5 170.5 L 155.3 170.7 L 156.1 170.9 L 156.9 171.1 L 157.7 171.2 L 158.5 171.4 L 159.3 171.6 L 160.1 171.8 L 160.9 171.9 L 161.7 172.1 L 162.5 172.3 L 163.3 172.4 L 164.1 172.6 L 164.9 172.7 L 165.7 172.9 L 166.5 173 L 167.3 173.2 L 168 173.3 L 168.8 173.5 L 169.6 173.6 L 170.4 173.7 L 171.2 173.9 L 172 174 L 172.8 174.1 L 173.6 174.3 L 174.4 174.4 L 175.2 174.5 L 176 174.6 L 176.8 174.7 L 177.6 174.8 L 178.4 174.9 L 179.2 175.1 L 180 175.2 L 180.8 175.3 L 181.6 175.4 L 182.4 175.5 L 183.2 175.6 L 184 175.7 L 184.7 175.8 L 185.5 175.8 L 186.3 175.9 L 187.1 176 L 187.9 176.1 L 188.7 176.2 L 189.5 176.3 L 190.3 176.4 L 191.1 176.4 L 191.9 176.5 L 192.7 176.6 L 193.5 176.7 L 194.3 176.8 L 195.1 176.8 L 195.9 176.9 L 196.7 177 L 197.5 177 L 198.3 177.1 L 199.1 177.2 L 199.9 177.2 L 200.6 177.3 L 201.4 177.3 L 202.2 177.4 L 203 177.5 L 203.8 177.5 L 204.6 177.6 L 205.4 177.6 L 206.2 177.7 L 207 177.7 L 207.8 177.8 L 208.6 177.8 L 209.4 177.9 L 210.2 177.9 L 211 178 L 211.8 178 L 212.6 178 L 213.4 178.1 L 214.2 178.1 L 215 178.2 L 215.8 178.2 L 216.6 178.2 L 217.3 178.3 L 218.1 178.3 L 218.9 178.3 L 219.7 178.4 L 220.5 178.4 L 221.3 178.4 L 222.1 178.5 L 222.9 178.5 L 223.7 178.5 L 224.5 178.5 L 225.3 178.6 L 226.1 178.6 L 226.9 178.6 L 227.7 178.6 L 228.5 178.6 L 229.3 178.7 L 230.1 178.7 L 230.9 178.7 L 231.7 178.7 L 232.5 178.7 L 233.3 178.7 L 234 178.7 L 234.8 178.7 L 235.6 178.8 L 236.4 178.8 L 237.2 178.8 L 238 178.8 L 238.8 178.8 L 239.6 178.8 L 240.4 178.8 L 241.2 178.8 L 242 178.8 L 242.8 178.8 L 243.6 178.8 L 244.4 178.8 L 245.2 178.8 L 246 178.8 L 246.8 178.8 L 247.6 178.8 L 248.4 178.8 L 249.2 178.7 L 250 178.7 L 250.7 178.7 L 251.5 178.7 L 252.3 178.7 L 253.1 178.7 L 253.9 178.7 L 254.7 178.7 L 255.5 178.6 L 256.3 178.6 L 257.1 178.6 L 257.9 178.6 L 258.7 178.6 L 259.5 178.5 L 260.3 178.5 L 261.1 178.5 L 261.9 178.5 L 262.7 178.4 L 263.5 178.4 L 264.3 178.4 L 265.1 178.3 L 265.9 178.3 L 266.7 178.3 L 267.4 178.2 L 268.2 178.2 L 269 178.2 L 269.8 178.1 L 270.6 178.1 L 271.4 178 L 272.2 178 L 273 178 L 273.8 177.9 L 274.6 177.9 L 275.4 177.8 L 276.2 177.8 L 277 177.7 L 277.8 177.7 L 278.6 177.6 L 279.4 177.6 L 280.2 177.5 L 281 177.5 L 281.8 177.4 L 282.6 177.3 L 283.4 177.3 L 284.1 177.2 L 284.9 177.2 L 285.7 177.1 L 286.5 177 L 287.3 177 L 288.1 176.9 L 288.9 176.8 L 289.7 176.8 L 290.5 176.7 L 291.3 176.6 L 292.1 176.5 L 292.9 176.4 L 293.7 176.4 L 294.5 176.3 L 295.3 176.2 L 296.1 176.1 L 296.9 176 L 297.7 175.9 L 298.5 175.8 L 299.3 175.8 L 300 175.7 L 300.8 175.6 L 301.6 175.5 L 302.4 175.4 L 303.2 175.3 L 304 175.2 L 304.8 175.1 L 305.6 174.9 L 306.4 174.8 L 307.2 174.7 L 308 174.6 L 308.8 174.5 L 309.6 174.4 L 310.4 174.3 L 311.2 174.1 L 312 174 L 312.8 173.9 L 313.6 173.7 L 314.4 173.6 L 315.2 173.5 L 316 173.3 L 316.7 173.2 L 317.5 173 L 318.3 172.9 L 319.1 172.7 L 319.9 172.6 L 320.7 172.4 L 321.5 172.3 L 322.3 172.1 L 323.1 171.9 L 323.9 171.8 L 324.7 171.6 L 325.5 171.4 L 326.3 171.2 L 327.1 171.1 L 327.9 170.9 L 328.7 170.7 L 329.5 170.5 L 330.3 170.3 L 331.1 170.1 L 331.9 169.9 L 332.7 169.7 L 333.4 169.4 L 334.2 169.2 L 335 169 L 335.8 168.8 L 336.6 168.5 L 337.4 168.3 L 338.2 168 L 339 167.8 L 339.8 167.5 L 340.6 167.2 L 341.4 167 L 342.2 166.7 L 343 166.4 L 343.8 166.1 L 344.6 165.8 L 345.4 165.5 L 346.2 165.2 L 347 164.9 L 347.8 164.6 L 348.6 164.2 L 349.4 163.9 L 350.1 163.5 L 350.9 163.2 L 351.7 162.8 L 352.5 162.4 L 353.3 162 L 354.1 161.6 L 354.9 161.2 L 355.7 160.8 L 356.5 160.3 L 357.3 159.9 L 358.1 159.4 L 358.9 158.9 L 359.7 158.4 L 360.5 157.9 L 361.3 157.4 L 362.1 156.8 L 362.9 156.3 L 363.7 155.7 L 364.5 155.1 L 365.3 154.5 L 366.1 153.8 L 366.8 153.2 L 367.6 152.5 L 368.4 151.8 L 369.2 151 L 370 150.2 L 370.8 149.4 L 371.6 148.6 L 372.4 147.7 L 373.2 146.8 L 374 145.9 L 374.8 144.9 L 375.6 143.8 L 376.4 142.7 L 377.2 141.6 L 378 140.4 L 378.8 139.1 L 379.6 137.8 L 380.4 136.4 L 381.2 134.9 L 382 133.3 L 382.8 131.6 L 383.5 129.8 L 384.3 127.9 L 385.1 125.8 L 385.9 123.6 L 386.7 121.2 L 387.5 118.7 L 388.3 115.9 L 389.1 112.8 L 389.9 109.4 L 390.7 105.7 L 391.5 101.5 L 392.3 96.9 L 393.1 91.6 L 393.9 85.5 L 394.7 78.5 L 395.5 70.3 L 396.3 60.3 L 397.1 48" strokeWidth="2.6" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="242" y="239.6" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1/2</text>
            <line x1="242" y1="218.6" x2="242" y2="224.6" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="402" y="239.6" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="402" y1="218.6" x2="402" y2="224.6" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="74" y="158.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="79" y1="154.4" x2="85" y2="154.4" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="74" y="91.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="79" y1="87.2" x2="85" y2="87.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">黒：Be(1, 1)</text>
            <text x="470" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：Be(2, 2)</text>
            <text x="470" y="138" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：Be(1/2, 1/2)</text>
        </svg>
    );
}

export function Fig5_1_1() {
    return (
        <svg viewBox="0 0 640 290" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="三角形 {0 < x < y < 1} 上の一様分布（密度 2）：Y = y のもとで X は U(0, y)、E[X | Y] = Y/2">
            <defs>
                <marker id="T511-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="260" x2="328" y2="260" strokeWidth="1.3" markerEnd="url(#T511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="80" y1="290" x2="80" y2="14" strokeWidth="1.3" markerEnd="url(#T511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="330" y="278" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="70" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <path d="M 80 260 L 80 60 L 280 60 Z" strokeWidth="2.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="80" y1="140" x2="200" y2="140" strokeWidth="3.2" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="140" cy="140" r="4.5" className="fill-green-600 dark:fill-green-400" />
            <path d="M 80 260 L 180 60" strokeWidth="1.6" fill="none" strokeDasharray="5 3" className="stroke-green-600 dark:stroke-green-400" />
            <text x="280" y="278" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="280" y1="257" x2="280" y2="263" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="72" y="64" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="77" y1="60" x2="83" y2="60" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="72" y="144" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">y</text>
            <line x1="77" y1="140" x2="83" y2="140" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="150" y="160" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">y/2</text>
            <text x="350" y="110" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：Y = y での X の分布 U(0, y)</text>
            <text x="350" y="134" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">緑●：条件付き期待値 y/2</text>
            <text x="350" y="158" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">緑破線：x = y/2</text>
            <text x="350" y="194" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">E[X] = E[Y/2] = 1/3</text>
        </svg>
    );
}

export function Fig6_2_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="タイプライター列 Xₙ = 1_{Iₙ}（n = 1, …, 7）：長さ 2^(−m) の区間 Iₙ が [0, 1] を左から右へ覆うことを繰り返す">
            <line x1="90" y1="40" x2="420" y2="40" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="90" y="24" width="330" height="16" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="80" y="37" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">X₁</text>
            <line x1="90" y1="76" x2="420" y2="76" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="90" y="60" width="165" height="16" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="80" y="73" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">X₂</text>
            <line x1="90" y1="112" x2="420" y2="112" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="255" y="96" width="165" height="16" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="80" y="109" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">X₃</text>
            <line x1="90" y1="148" x2="420" y2="148" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="90" y="132" width="82.5" height="16" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="80" y="145" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">X₄</text>
            <line x1="90" y1="184" x2="420" y2="184" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="172.5" y="168" width="82.5" height="16" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="80" y="181" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">X₅</text>
            <line x1="90" y1="220" x2="420" y2="220" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="255" y="204" width="82.5" height="16" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="80" y="217" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">X₆</text>
            <line x1="90" y1="256" x2="420" y2="256" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="337.5" y="240" width="82.5" height="16" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="80" y="253" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">X₇</text>
            <text x="90" y="288" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <line x1="90" y1="267" x2="90" y2="273" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="420" y="288" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="420" y1="267" x2="420" y2="273" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="438" y1="22" x2="438" y2="44" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="448" y="37" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">m = 0（長さ 1）</text>
            <line x1="438" y1="58" x2="438" y2="116" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="448" y="91" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">m = 1（長さ 2^(−1)）</text>
            <line x1="438" y1="130" x2="438" y2="260" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="448" y="199" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">m = 2（長さ 2^(−2)）</text>
        </svg>
    );
}

export function Fig7_4_1() {
    return (
        <svg viewBox="0 0 640 270" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ポアソン分布 Po(16) の確率質量関数と、正規分布 N(16, 16) の密度（赤）：λ が大きいとき、正規分布で近似できる">
            <defs>
                <marker id="T741-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="100" y1="217.1" x2="460" y2="217.1" strokeWidth="1.3" markerEnd="url(#T741-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="100" y1="235" x2="100" y2="14" strokeWidth="1.3" markerEnd="url(#T741-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="235.1" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">k</text>
            <text x="90" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">P(X = k)</text>
            <rect x="107.2" y="216.9" width="9.7" height="0.1" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="119.3" y="216.5" width="9.7" height="0.6" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="131.4" y="215.3" width="9.7" height="1.8" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="143.4" y="212.4" width="9.7" height="4.7" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="155.5" y="206.3" width="9.7" height="10.7" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="167.6" y="195.6" width="9.7" height="21.5" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="179.7" y="178.9" width="9.7" height="38.2" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="191.7" y="156" width="9.7" height="61.1" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="203.8" y="128.2" width="9.7" height="88.9" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="215.9" y="98.6" width="9.7" height="118.5" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="227.9" y="71.3" width="9.7" height="145.8" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="240" y="50.4" width="9.7" height="166.7" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="252.1" y="39.3" width="9.7" height="177.8" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="264.1" y="39.3" width="9.7" height="177.8" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="276.2" y="49.8" width="9.7" height="167.3" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="288.3" y="68.4" width="9.7" height="148.7" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="300.3" y="91.8" width="9.7" height="125.2" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="312.4" y="116.9" width="9.7" height="100.2" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="324.5" y="140.7" width="9.7" height="76.3" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="336.6" y="161.6" width="9.7" height="55.5" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="348.6" y="178.5" width="9.7" height="38.6" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="360.7" y="191.3" width="9.7" height="25.7" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="372.8" y="200.6" width="9.7" height="16.5" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="384.8" y="206.9" width="9.7" height="10.1" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="396.9" y="211.1" width="9.7" height="6" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="409" y="213.6" width="9.7" height="3.4" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="421" y="215.2" width="9.7" height="1.9" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="433.1" y="216.1" width="9.7" height="1" strokeWidth="1.0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 112.1 216.2 L 113.7 216.1 L 115.3 216 L 117 215.8 L 118.6 215.7 L 120.2 215.5 L 121.8 215.4 L 123.5 215.2 L 125.1 215 L 126.7 214.8 L 128.4 214.5 L 130 214.2 L 131.6 214 L 133.2 213.6 L 134.9 213.3 L 136.5 212.9 L 138.1 212.5 L 139.8 212.1 L 141.4 211.6 L 143 211.1 L 144.7 210.6 L 146.3 210 L 147.9 209.4 L 149.5 208.7 L 151.2 208 L 152.8 207.2 L 154.4 206.4 L 156.1 205.5 L 157.7 204.5 L 159.3 203.5 L 160.9 202.5 L 162.6 201.3 L 164.2 200.1 L 165.8 198.8 L 167.5 197.5 L 169.1 196.1 L 170.7 194.5 L 172.4 193 L 174 191.3 L 175.6 189.5 L 177.2 187.7 L 178.9 185.8 L 180.5 183.7 L 182.1 181.6 L 183.8 179.4 L 185.4 177.2 L 187 174.8 L 188.6 172.3 L 190.3 169.7 L 191.9 167.1 L 193.5 164.4 L 195.2 161.5 L 196.8 158.6 L 198.4 155.6 L 200.1 152.6 L 201.7 149.4 L 203.3 146.2 L 204.9 142.9 L 206.6 139.6 L 208.2 136.2 L 209.8 132.7 L 211.5 129.2 L 213.1 125.6 L 214.7 122 L 216.3 118.4 L 218 114.8 L 219.6 111.1 L 221.2 107.5 L 222.9 103.8 L 224.5 100.2 L 226.1 96.6 L 227.8 93 L 229.4 89.4 L 231 85.9 L 232.6 82.5 L 234.3 79.1 L 235.9 75.8 L 237.5 72.5 L 239.2 69.4 L 240.8 66.4 L 242.4 63.5 L 244 60.7 L 245.7 58 L 247.3 55.5 L 248.9 53.1 L 250.6 50.9 L 252.2 48.9 L 253.8 47 L 255.4 45.3 L 257.1 43.7 L 258.7 42.4 L 260.3 41.2 L 262 40.3 L 263.6 39.5 L 265.2 38.9 L 266.9 38.6 L 268.5 38.4 L 270.1 38.4 L 271.7 38.7 L 273.4 39.1 L 275 39.8 L 276.6 40.6 L 278.3 41.7 L 279.9 42.9 L 281.5 44.3 L 283.1 45.9 L 284.8 47.7 L 286.4 49.7 L 288 51.8 L 289.7 54.1 L 291.3 56.5 L 292.9 59.1 L 294.6 61.8 L 296.2 64.6 L 297.8 67.6 L 299.4 70.7 L 301.1 73.8 L 302.7 77.1 L 304.3 80.4 L 306 83.9 L 307.6 87.3 L 309.2 90.9 L 310.8 94.4 L 312.5 98 L 314.1 101.7 L 315.7 105.3 L 317.4 109 L 319 112.6 L 320.6 116.3 L 322.2 119.9 L 323.9 123.5 L 325.5 127.1 L 327.1 130.6 L 328.8 134.1 L 330.4 137.6 L 332 140.9 L 333.7 144.3 L 335.3 147.5 L 336.9 150.7 L 338.5 153.8 L 340.2 156.9 L 341.8 159.8 L 343.4 162.7 L 345.1 165.5 L 346.7 168.2 L 348.3 170.8 L 349.9 173.3 L 351.6 175.8 L 353.2 178.1 L 354.8 180.3 L 356.5 182.5 L 358.1 184.6 L 359.7 186.6 L 361.4 188.5 L 363 190.3 L 364.6 192 L 366.2 193.6 L 367.9 195.2 L 369.5 196.6 L 371.1 198 L 372.8 199.4 L 374.4 200.6 L 376 201.8 L 377.6 202.9 L 379.3 204 L 380.9 204.9 L 382.5 205.9 L 384.2 206.7 L 385.8 207.5 L 387.4 208.3 L 389.1 209 L 390.7 209.6 L 392.3 210.3 L 393.9 210.8 L 395.6 211.3 L 397.2 211.8 L 398.8 212.3 L 400.5 212.7 L 402.1 213.1 L 403.7 213.5 L 405.3 213.8 L 407 214.1 L 408.6 214.4 L 410.2 214.6 L 411.9 214.8 L 413.5 215.1 L 415.1 215.3 L 416.8 215.4 L 418.4 215.6 L 420 215.7 L 421.6 215.9 L 423.3 216 L 424.9 216.1 L 426.5 216.2 L 428.2 216.3 L 429.8 216.4 L 431.4 216.5 L 433 216.5 L 434.7 216.6 L 436.3 216.6 L 437.9 216.7" strokeWidth="2.6" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="172.4" y="235.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">8</text>
            <line x1="172.4" y1="214.1" x2="172.4" y2="220.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="220.7" y="235.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">12</text>
            <line x1="220.7" y1="214.1" x2="220.7" y2="220.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="269" y="235.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">16</text>
            <line x1="269" y1="214.1" x2="269" y2="220.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="317.2" y="235.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">20</text>
            <line x1="317.2" y1="214.1" x2="317.2" y2="220.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="365.5" y="235.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">24</text>
            <line x1="365.5" y1="214.1" x2="365.5" y2="220.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="413.8" y="235.1" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">28</text>
            <line x1="413.8" y1="214.1" x2="413.8" y2="220.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：Po(16)</text>
            <text x="470" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：N(16, 16)</text>
        </svg>
    );
}

export function Fig8_3_1() {
    return (
        <svg viewBox="0 0 640 270" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="経験分布関数 Fₙ(x)（n = 8）と真の分布関数 F(x) = x（U(0, 1)）：標本は 0.12, 0.20, 0.31, 0.45, 0.52, 0.66, 0.81, 0.93">
            <defs>
                <marker id="T831-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="224.4" x2="410" y2="224.4" strokeWidth="1.3" markerEnd="url(#T831-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="88.9" y1="250" x2="88.9" y2="14" strokeWidth="1.3" markerEnd="url(#T831-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="412" y="242.4" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="78.9" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">F</text>
            <path d="M 88.9 224.4 L 348.1 54.1" strokeWidth="2.4" fill="none" strokeDasharray="6 4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="50" y1="224.4" x2="120" y2="224.4" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="120" y1="203.1" x2="140.7" y2="203.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="120" cy="203.1" r="3.6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="120" cy="224.4" r="3.6" strokeWidth="1.5" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="140.7" y1="181.9" x2="169.3" y2="181.9" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="140.7" cy="181.9" r="3.6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="140.7" cy="203.1" r="3.6" strokeWidth="1.5" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="169.3" y1="160.6" x2="205.6" y2="160.6" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="169.3" cy="160.6" r="3.6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="169.3" cy="181.9" r="3.6" strokeWidth="1.5" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="205.6" y1="139.3" x2="223.7" y2="139.3" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="205.6" cy="139.3" r="3.6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="205.6" cy="160.6" r="3.6" strokeWidth="1.5" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="223.7" y1="118" x2="260" y2="118" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="223.7" cy="118" r="3.6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="223.7" cy="139.3" r="3.6" strokeWidth="1.5" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="260" y1="96.7" x2="298.9" y2="96.7" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="260" cy="96.7" r="3.6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="260" cy="118" r="3.6" strokeWidth="1.5" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="298.9" y1="75.4" x2="330" y2="75.4" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="298.9" cy="75.4" r="3.6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="298.9" cy="96.7" r="3.6" strokeWidth="1.5" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <line x1="330" y1="54.1" x2="400" y2="54.1" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="330" cy="54.1" r="3.6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="330" cy="75.4" r="3.6" strokeWidth="1.5" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="218.5" y="242.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.5</text>
            <line x1="218.5" y1="221.4" x2="218.5" y2="227.4" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="348.1" y="242.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="348.1" y1="221.4" x2="348.1" y2="227.4" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="80.9" y="143.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.5</text>
            <line x1="85.9" y1="139.3" x2="91.9" y2="139.3" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="80.9" y="58.1" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="85.9" y1="54.1" x2="91.9" y2="54.1" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="430" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：Fₙ(x)</text>
            <text x="430" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">（x 以下の標本の割合）</text>
            <text x="430" y="150" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青破線：F(x) = x</text>
        </svg>
    );
}

export function Fig9_1_1() {
    return (
        <svg viewBox="0 0 640 280" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="Bin(100, 1/2)：P(45 ≤ X ≤ 55) = 0.7287。連続修正（44.5 と 55.5）をした正規近似 Φ(1.1) − Φ(−1.1) ≈ 0.7287">
            <defs>
                <marker id="T911-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="100" y1="222.5" x2="460" y2="222.5" strokeWidth="1.3" markerEnd="url(#T911-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="100" y1="245" x2="100" y2="14" strokeWidth="1.3" markerEnd="url(#T911-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="240.5" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">k</text>
            <text x="90" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">P(X = k)</text>
            <rect x="106.6" y="220.6" width="8.7" height="1.9" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="117.5" y="219" width="8.7" height="3.5" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="128.4" y="216.4" width="8.8" height="6.1" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="139.4" y="212.4" width="8.8" height="10.1" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="150.3" y="206.5" width="8.8" height="16" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="161.2" y="198.1" width="8.8" height="24.4" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="172.2" y="186.8" width="8.8" height="35.7" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="183.1" y="172.3" width="8.8" height="50.2" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="194.1" y="154.8" width="8.8" height="67.7" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="205" y="134.9" width="8.8" height="87.6" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="215.9" y="113.4" width="8.8" height="109.1" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="226.9" y="92.1" width="8.7" height="130.4" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="237.8" y="72.7" width="8.7" height="149.8" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="248.8" y="57.1" width="8.7" height="165.4" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="259.7" y="46.9" width="8.8" height="175.6" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="270.6" y="43.4" width="8.8" height="179.1" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="281.6" y="46.9" width="8.8" height="175.6" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="292.5" y="57.1" width="8.8" height="165.4" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="303.4" y="72.7" width="8.8" height="149.8" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="314.4" y="92.1" width="8.8" height="130.4" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="325.3" y="113.4" width="8.8" height="109.1" strokeWidth="1.0" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <rect x="336.2" y="134.9" width="8.8" height="87.6" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="347.2" y="154.8" width="8.8" height="67.7" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="358.1" y="172.3" width="8.8" height="50.2" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="369.1" y="186.8" width="8.8" height="35.7" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="380" y="198.1" width="8.8" height="24.4" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="390.9" y="206.5" width="8.8" height="16" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="401.9" y="212.4" width="8.8" height="10.1" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="412.8" y="216.4" width="8.8" height="6.1" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="423.8" y="219" width="8.8" height="3.5" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="434.7" y="220.6" width="8.8" height="1.9" strokeWidth="1.0" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 110.9 220.5 L 112.6 220.3 L 114.2 220.1 L 115.9 219.9 L 117.5 219.7 L 119.1 219.4 L 120.8 219.1 L 122.4 218.8 L 124.1 218.5 L 125.7 218.2 L 127.3 217.8 L 129 217.4 L 130.6 217 L 132.3 216.5 L 133.9 216.1 L 135.5 215.5 L 137.2 215 L 138.8 214.4 L 140.5 213.8 L 142.1 213.1 L 143.8 212.4 L 145.4 211.7 L 147 210.9 L 148.7 210 L 150.3 209.2 L 152 208.2 L 153.6 207.2 L 155.2 206.2 L 156.9 205.1 L 158.5 203.9 L 160.2 202.7 L 161.8 201.4 L 163.4 200.1 L 165.1 198.7 L 166.7 197.2 L 168.4 195.7 L 170 194.1 L 171.6 192.4 L 173.3 190.7 L 174.9 188.9 L 176.6 187 L 178.2 185 L 179.8 183 L 181.5 180.9 L 183.1 178.7 L 184.8 176.5 L 186.4 174.2 L 188 171.8 L 189.7 169.3 L 191.3 166.8 L 193 164.2 L 194.6 161.6 L 196.2 158.8 L 197.9 156.1 L 199.5 153.2 L 201.2 150.3 L 202.8 147.4 L 204.5 144.4 L 206.1 141.3 L 207.7 138.2 L 209.4 135.1 L 211 132 L 212.7 128.8 L 214.3 125.5 L 215.9 122.3 L 217.6 119.1 L 219.2 115.8 L 220.9 112.5 L 222.5 109.3 L 224.1 106 L 225.8 102.8 L 227.4 99.5 L 229.1 96.3 L 230.7 93.2 L 232.3 90.1 L 234 87 L 235.6 84 L 237.3 81 L 238.9 78.1 L 240.5 75.3 L 242.2 72.5 L 243.8 69.9 L 245.5 67.3 L 247.1 64.9 L 248.8 62.5 L 250.4 60.3 L 252 58.1 L 253.7 56.1 L 255.3 54.2 L 257 52.5 L 258.6 50.9 L 260.2 49.4 L 261.9 48.1 L 263.5 46.9 L 265.2 45.9 L 266.8 45 L 268.4 44.3 L 270.1 43.7 L 271.7 43.3 L 273.4 43.1 L 275 43 L 276.6 43.1 L 278.3 43.3 L 279.9 43.7 L 281.6 44.3 L 283.2 45 L 284.8 45.9 L 286.5 46.9 L 288.1 48.1 L 289.8 49.4 L 291.4 50.9 L 293 52.5 L 294.7 54.2 L 296.3 56.1 L 298 58.1 L 299.6 60.3 L 301.2 62.5 L 302.9 64.9 L 304.5 67.3 L 306.2 69.9 L 307.8 72.5 L 309.5 75.3 L 311.1 78.1 L 312.7 81 L 314.4 84 L 316 87 L 317.7 90.1 L 319.3 93.2 L 320.9 96.3 L 322.6 99.5 L 324.2 102.8 L 325.9 106 L 327.5 109.3 L 329.1 112.5 L 330.8 115.8 L 332.4 119.1 L 334.1 122.3 L 335.7 125.5 L 337.3 128.8 L 339 132 L 340.6 135.1 L 342.3 138.2 L 343.9 141.3 L 345.5 144.4 L 347.2 147.4 L 348.8 150.3 L 350.5 153.2 L 352.1 156.1 L 353.8 158.8 L 355.4 161.6 L 357 164.2 L 358.7 166.8 L 360.3 169.3 L 362 171.8 L 363.6 174.2 L 365.2 176.5 L 366.9 178.7 L 368.5 180.9 L 370.2 183 L 371.8 185 L 373.4 187 L 375.1 188.9 L 376.7 190.7 L 378.4 192.4 L 380 194.1 L 381.6 195.7 L 383.3 197.2 L 384.9 198.7 L 386.6 200.1 L 388.2 201.4 L 389.8 202.7 L 391.5 203.9 L 393.1 205.1 L 394.8 206.2 L 396.4 207.2 L 398 208.2 L 399.7 209.2 L 401.3 210 L 403 210.9 L 404.6 211.7 L 406.2 212.4 L 407.9 213.1 L 409.5 213.8 L 411.2 214.4 L 412.8 215 L 414.5 215.5 L 416.1 216.1 L 417.7 216.5 L 419.4 217 L 421 217.4 L 422.7 217.8 L 424.3 218.2 L 425.9 218.5 L 427.6 218.8 L 429.2 219.1 L 430.9 219.4 L 432.5 219.7 L 434.1 219.9 L 435.8 220.1 L 437.4 220.3 L 439.1 220.5" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="214.8" y1="222.5" x2="214.8" y2="31.2" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="335.2" y1="222.5" x2="335.2" y2="31.2" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="165.6" y="240.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">40</text>
            <line x1="165.6" y1="219.5" x2="165.6" y2="225.5" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="220.3" y="240.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">45</text>
            <line x1="220.3" y1="219.5" x2="220.3" y2="225.5" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="275" y="240.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">50</text>
            <line x1="275" y1="219.5" x2="275" y2="225.5" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="329.7" y="240.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">55</text>
            <line x1="329.7" y1="219.5" x2="329.7" y2="225.5" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="384.4" y="240.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">60</text>
            <line x1="384.4" y1="219.5" x2="384.4" y2="225.5" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：45 ≤ k ≤ 55</text>
            <text x="470" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">P = 0.7287</text>
            <text x="470" y="138" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：N(50, 25) の密度</text>
            <text x="470" y="162" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">破線：k = 44.5, 55.5</text>
        </svg>
    );
}

export function Fig7_5_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="分枝過程の絶滅確率：子が 0 個（確率 1/4）か 2 個（確率 3/4）のとき、g(s) = (1 + 3s²)/4 の不動点は s = 1/3, 1。q = 1/3">
            <defs>
                <marker id="T751-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="259.2" x2="318" y2="259.2" strokeWidth="1.3" markerEnd="url(#T751-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="70.8" y1="280" x2="70.8" y2="14" strokeWidth="1.3" markerEnd="url(#T751-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="320" y="277.2" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">s</text>
            <text x="60.8" y="18" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">g</text>
            <path d="M 70.8 259.2 L 299.6 30.4" strokeWidth="1.4" fill="none" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 70.8 207.2 L 71.9 207.2 L 73.1 207.2 L 74.2 207.2 L 75.4 207.1 L 76.5 207.1 L 77.7 207 L 78.8 207 L 80 206.9 L 81.1 206.8 L 82.2 206.7 L 83.4 206.6 L 84.5 206.5 L 85.7 206.4 L 86.8 206.3 L 88 206.1 L 89.1 206 L 90.2 205.8 L 91.4 205.7 L 92.5 205.5 L 93.7 205.3 L 94.8 205.1 L 96 204.9 L 97.1 204.7 L 98.3 204.5 L 99.4 204.3 L 100.5 204 L 101.7 203.8 L 102.8 203.5 L 104 203.2 L 105.1 203 L 106.3 202.7 L 107.4 202.4 L 108.6 202.1 L 109.7 201.7 L 110.8 201.4 L 112 201.1 L 113.1 200.7 L 114.3 200.4 L 115.4 200 L 116.6 199.6 L 117.7 199.3 L 118.8 198.9 L 120 198.5 L 121.1 198.1 L 122.3 197.6 L 123.4 197.2 L 124.6 196.8 L 125.7 196.3 L 126.9 195.9 L 128 195.4 L 129.1 194.9 L 130.3 194.4 L 131.4 193.9 L 132.6 193.4 L 133.7 192.9 L 134.9 192.4 L 136 191.9 L 137.2 191.3 L 138.3 190.8 L 139.4 190.2 L 140.6 189.6 L 141.7 189.1 L 142.9 188.5 L 144 187.9 L 145.2 187.3 L 146.3 186.6 L 147.4 186 L 148.6 185.4 L 149.7 184.7 L 150.9 184.1 L 152 183.4 L 153.2 182.7 L 154.3 182.1 L 155.5 181.4 L 156.6 180.7 L 157.7 179.9 L 158.9 179.2 L 160 178.5 L 161.2 177.7 L 162.3 177 L 163.5 176.2 L 164.6 175.5 L 165.8 174.7 L 166.9 173.9 L 168 173.1 L 169.2 172.3 L 170.3 171.5 L 171.5 170.7 L 172.6 169.8 L 173.8 169 L 174.9 168.1 L 176 167.3 L 177.2 166.4 L 178.3 165.5 L 179.5 164.6 L 180.6 163.7 L 181.8 162.8 L 182.9 161.9 L 184.1 160.9 L 185.2 160 L 186.3 159.1 L 187.5 158.1 L 188.6 157.1 L 189.8 156.2 L 190.9 155.2 L 192.1 154.2 L 193.2 153.2 L 194.4 152.2 L 195.5 151.1 L 196.6 150.1 L 197.8 149.1 L 198.9 148 L 200.1 146.9 L 201.2 145.9 L 202.4 144.8 L 203.5 143.7 L 204.6 142.6 L 205.8 141.5 L 206.9 140.4 L 208.1 139.2 L 209.2 138.1 L 210.4 137 L 211.5 135.8 L 212.7 134.6 L 213.8 133.5 L 214.9 132.3 L 216.1 131.1 L 217.2 129.9 L 218.4 128.7 L 219.5 127.4 L 220.7 126.2 L 221.8 125 L 223 123.7 L 224.1 122.5 L 225.2 121.2 L 226.4 119.9 L 227.5 118.6 L 228.7 117.3 L 229.8 116 L 231 114.7 L 232.1 113.4 L 233.2 112 L 234.4 110.7 L 235.5 109.3 L 236.7 108 L 237.8 106.6 L 239 105.2 L 240.1 103.8 L 241.3 102.4 L 242.4 101 L 243.5 99.6 L 244.7 98.2 L 245.8 96.7 L 247 95.3 L 248.1 93.8 L 249.3 92.4 L 250.4 90.9 L 251.6 89.4 L 252.7 87.9 L 253.8 86.4 L 255 84.9 L 256.1 83.4 L 257.3 81.8 L 258.4 80.3 L 259.6 78.7 L 260.7 77.2 L 261.8 75.6 L 263 74 L 264.1 72.4 L 265.3 70.8 L 266.4 69.2 L 267.6 67.6 L 268.7 66 L 269.9 64.3 L 271 62.7 L 272.1 61 L 273.3 59.4 L 274.4 57.7 L 275.6 56 L 276.7 54.3 L 277.9 52.6 L 279 50.9 L 280.2 49.2 L 281.3 47.4 L 282.4 45.7 L 283.6 43.9 L 284.7 42.2 L 285.9 40.4 L 287 38.6 L 288.2 36.8 L 289.3 35 L 290.4 33.2 L 291.6 31.4 L 292.7 29.6 L 293.9 27.8 L 295 25.9 L 296.2 24.1 L 297.3 22.2 L 298.5 20.3 L 299.6 18.4" strokeWidth="2.8" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="140.1" cy="189.9" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="140.1" y1="189.9" x2="140.1" y2="259.2" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="278.8" cy="51.2" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="278.8" y1="51.2" x2="278.8" y2="259.2" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="140.1" y="277.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1/3</text>
            <line x1="140.1" y1="256.2" x2="140.1" y2="262.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="278.8" y="277.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="278.8" y1="256.2" x2="278.8" y2="262.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="62.8" y="211.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1/4</text>
            <line x1="67.8" y1="207.2" x2="73.8" y2="207.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="62.8" y="55.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="67.8" y1="51.2" x2="73.8" y2="51.2" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="340" y="120" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：y = g(s) = (1 + 3s²)/4</text>
            <text x="340" y="144" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">灰破線：y = s</text>
            <text x="340" y="168" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青●：不動点 s = 1/3, 1</text>
            <text x="340" y="204" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">最小の不動点 q = 1/3 が</text>
            <text x="340" y="228" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">絶滅確率</text>
        </svg>
    );
}
