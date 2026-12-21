// A-7 暗号理論の図
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_1_1() {
    return (
        <svg viewBox="0 0 600 240" className="w-full max-w-[600px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="暗号文の文字ごとの出現回数の棒グラフ">
            <defs><marker id="f111-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f111-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f111-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <line x1="34" y1="190" x2="586" y2="190" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="28" y="194" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="34" y1="115" x2="586" y2="115" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="28" y="119" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="34" y1="40" x2="586" y2="40" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="28" y="44" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <rect x="42.5" y="85" width="16" height="105" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="50.5" y="81" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">7</text>
            <text x="50.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">A</text>
            <text x="71.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="92.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">C</text>
            <text x="113.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">D</text>
            <text x="134.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">E</text>
            <rect x="147.5" y="160" width="16" height="30" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="155.5" y="156" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="155.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F</text>
            <text x="176.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">G</text>
            <rect x="189.5" y="145" width="16" height="45" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="197.5" y="141" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="197.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">H</text>
            <rect x="210.5" y="160" width="16" height="30" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="218.5" y="156" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="218.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">I</text>
            <rect x="231.5" y="175" width="16" height="15" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="239.5" y="171" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="239.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">J</text>
            <rect x="252.5" y="145" width="16" height="45" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="260.5" y="141" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="260.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">K</text>
            <rect x="273.5" y="40" width="16" height="150" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="281.5" y="36" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">10</text>
            <text x="281.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">L</text>
            <rect x="294.5" y="175" width="16" height="15" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="302.5" y="171" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="302.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">M</text>
            <rect x="315.5" y="160" width="16" height="30" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="323.5" y="156" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="323.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">N</text>
            <rect x="336.5" y="145" width="16" height="45" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="344.5" y="141" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="344.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">O</text>
            <rect x="357.5" y="145" width="16" height="45" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="365.5" y="141" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="365.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="386.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Q</text>
            <text x="407.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R</text>
            <rect x="420.5" y="175" width="16" height="15" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="428.5" y="171" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="428.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">S</text>
            <rect x="441.5" y="145" width="16" height="45" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="449.5" y="141" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="449.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">T</text>
            <rect x="462.5" y="145" width="16" height="45" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="470.5" y="141" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="470.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">U</text>
            <rect x="483.5" y="145" width="16" height="45" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="491.5" y="141" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="491.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">V</text>
            <rect x="504.5" y="175" width="16" height="15" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="512.5" y="171" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="512.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">W</text>
            <text x="533.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X</text>
            <rect x="546.5" y="160" width="16" height="30" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="554.5" y="156" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="554.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Y</text>
            <rect x="567.5" y="130" width="16" height="60" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="575.5" y="126" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">4</text>
            <text x="575.5" y="205" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Z</text>
            <line x1="34" y1="190" x2="586" y2="190" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="313" y="232" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">暗号文の文字</text>
        </svg>
    );
}

export function Fig1_4_1() {
    return (
        <svg viewBox="0 0 420 256" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ワンタイムパッドのビットごとの XOR">
            <defs><marker id="f141-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f141-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f141-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <text x="36" y="47" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">m</text>
            <rect x="76" y="24" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="93.0" y="47" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="114" y="24" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="131.0" y="47" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="152" y="24" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="169.0" y="47" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="190" y="24" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="207.0" y="47" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="228" y="24" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="245.0" y="47" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="266" y="24" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="283.0" y="47" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="304" y="24" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="321.0" y="47" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="342" y="24" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="359.0" y="47" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="36" y="123" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">k</text>
            <rect x="76" y="100" width="34" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="93.0" y="123" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="114" y="100" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="131.0" y="123" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="152" y="100" width="34" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="169.0" y="123" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="190" y="100" width="34" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="207.0" y="123" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="228" y="100" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="245.0" y="123" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="266" y="100" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="283.0" y="123" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="304" y="100" width="34" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="321.0" y="123" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="342" y="100" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="359.0" y="123" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="36" y="199" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c</text>
            <rect x="76" y="176" width="34" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="93.0" y="199" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="114" y="176" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="131.0" y="199" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="152" y="176" width="34" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="169.0" y="199" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="190" y="176" width="34" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="207.0" y="199" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="228" y="176" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="245.0" y="199" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="266" y="176" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="283.0" y="199" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="304" y="176" width="34" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="321.0" y="199" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="342" y="176" width="34" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="359.0" y="199" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="40" cy="82" r="11" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="29" y1="82" x2="51" y2="82" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="71" x2="40" y2="93" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="76" y1="156" x2="376" y2="156" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="210" y="242" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">鍵のビットが 1 の位置（赤）で、平文のビットが反転する</text>
        </svg>
    );
}

export function Fig2_1_1() {
    return (
        <svg viewBox="0 0 600 190" className="w-full max-w-[600px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="PRG の繰り返しによる出力の伸長">
            <defs><marker id="f211-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f211-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f211-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <text x="30" y="80" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">s</text>
            <text x="38" y="85" fontSize="11" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="100" y="56" width="70" height="44" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="135" y="84" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">G</text>
            <line x1="52" y1="78" x2="100" y2="78" strokeWidth="1.6" markerEnd="url(#f211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="135" y1="100" x2="135" y2="142" strokeWidth="1.6" markerEnd="url(#f211-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="135" y="160" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">b</text>
            <text x="142" y="164" fontSize="10" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <rect x="250" y="56" width="70" height="44" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="285" y="84" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">G</text>
            <line x1="170" y1="78" x2="250" y2="78" strokeWidth="1.6" markerEnd="url(#f211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="210" y="70" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">s</text>
            <text x="217" y="74" fontSize="10" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="285" y1="100" x2="285" y2="142" strokeWidth="1.6" markerEnd="url(#f211-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="285" y="160" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">b</text>
            <text x="292" y="164" fontSize="10" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <rect x="400" y="56" width="70" height="44" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="435" y="84" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">G</text>
            <line x1="320" y1="78" x2="400" y2="78" strokeWidth="1.6" markerEnd="url(#f211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="360" y="70" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">s</text>
            <text x="367" y="74" fontSize="10" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="435" y1="100" x2="435" y2="142" strokeWidth="1.6" markerEnd="url(#f211-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="435" y="160" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">b</text>
            <text x="442" y="164" fontSize="10" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">3</text>
            <line x1="470" y1="78" x2="520" y2="78" strokeWidth="1.6" markerEnd="url(#f211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="545" y="84" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">…</text>
            <text x="495" y="68" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">s</text>
            <text x="502" y="72" fontSize="10" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
        </svg>
    );
}

export function Fig2_2_1() {
    return (
        <svg viewBox="0 0 560 180" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="PRG ストリーム暗号の構成">
            <defs><marker id="f221-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f221-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f221-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <text x="30" y="94" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">k</text>
            <line x1="46" y1="90" x2="100" y2="90" strokeWidth="1.6" markerEnd="url(#f221-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="100" y="66" width="70" height="48" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="135" y="96" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">G</text>
            <line x1="170" y1="90" x2="336" y2="90" strokeWidth="1.6" markerEnd="url(#f221-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="250" y="80" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">G(k)</text>
            <circle cx="350" cy="90" r="13" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="337" y1="90" x2="363" y2="90" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="350" y1="77" x2="350" y2="103" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="350" y="36" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">m</text>
            <line x1="350" y1="44" x2="350" y2="75" strokeWidth="1.6" markerEnd="url(#f221-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="363" y1="90" x2="460" y2="90" strokeWidth="1.6" markerEnd="url(#f221-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="482" y="96" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c</text>
            <text x="280" y="160" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">復号は、同じ列 G(k) との XOR で行う</text>
        </svg>
    );
}

export function Fig2_4_1() {
    return (
        <svg viewBox="0 0 460 330" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="フェイステル構造の 2 ラウンドと Example 2.4-2 の数値">
            <defs><marker id="f241-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f241-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f241-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <text x="120" y="14" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">L</text>
            <text x="360" y="14" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R</text>
            <text x="120" y="36" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">L0 = A</text>
            <text x="360" y="36" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R0 = 7</text>
            <line x1="120" y1="42" x2="120" y2="88" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="360" y1="42" x2="360" y2="106" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="360" cy="74" r="3" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="360" y1="74" x2="262" y2="74" strokeWidth="1.6" markerEnd="url(#f241-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="190" y="58" width="72" height="32" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="226" y="79" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">f1</text>
            <text x="226" y="52" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">k1 = 5</text>
            <line x1="190" y1="74" x2="133" y2="74" strokeWidth="1.6" markerEnd="url(#f241-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="120" cy="74" r="12" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="108" y1="74" x2="132" y2="74" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="120" y1="62" x2="120" y2="86" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="310" y="67" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">7</text>
            <text x="160" y="67" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">6</text>
            <line x1="120" y1="86" x2="360" y2="122" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="360" y1="106" x2="120" y2="122" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="120" y="144" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">L1 = 7</text>
            <text x="360" y="144" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R1 = C</text>
            <text x="120" y="184" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">L1 = 7</text>
            <text x="360" y="184" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R1 = C</text>
            <line x1="120" y1="190" x2="120" y2="236" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="360" y1="190" x2="360" y2="254" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="360" cy="222" r="3" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="360" y1="222" x2="262" y2="222" strokeWidth="1.6" markerEnd="url(#f241-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="190" y="206" width="72" height="32" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="226" y="227" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">f2</text>
            <text x="226" y="200" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">k2 = 3</text>
            <line x1="190" y1="222" x2="133" y2="222" strokeWidth="1.6" markerEnd="url(#f241-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="120" cy="222" r="12" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="108" y1="222" x2="132" y2="222" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="120" y1="210" x2="120" y2="234" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="310" y="215" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">C</text>
            <text x="160" y="215" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <line x1="120" y1="234" x2="360" y2="270" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="360" y1="254" x2="120" y2="270" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="120" y="292" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">L2 = C</text>
            <text x="360" y="292" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R2 = 5</text>
            <line x1="120" y1="156" x2="120" y2="172" strokeWidth="1.2" strokeDasharray="3 3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="360" y1="156" x2="360" y2="172" strokeWidth="1.2" strokeDasharray="3 3" className="stroke-slate-700 dark:stroke-slate-300" />
        </svg>
    );
}

export function Fig2_5_1() {
    return (
        <svg viewBox="0 0 640 270" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="CBC モードと CTR モードの暗号化の構成">
            <defs><marker id="f251-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f251-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f251-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <text x="155" y="18" fontSize="15" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">CBC</text>
            <text x="14" y="130" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">IV</text>
            <line x1="36" y1="126" x2="70" y2="126" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="84" y="56" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">m1</text>
            <line x1="84" y1="64" x2="84" y2="112" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="84" cy="126" r="12" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="72" y1="126" x2="96" y2="126" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="84" y1="114" x2="84" y2="138" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="84" y1="138" x2="84" y2="160" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="50" y="160" width="68" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="84" y="183" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">E_k</text>
            <line x1="84" y1="196" x2="84" y2="226" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="84" y="244" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c1</text>
            <text x="214" y="56" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">m2</text>
            <line x1="214" y1="64" x2="214" y2="112" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="214" cy="126" r="12" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="202" y1="126" x2="226" y2="126" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="214" y1="114" x2="214" y2="138" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="214" y1="138" x2="214" y2="160" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="180" y="160" width="68" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="214" y="183" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">E_k</text>
            <line x1="214" y1="196" x2="214" y2="226" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="214" y="244" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c2</text>
            <path d="M 84 210 L 148 210 L 148 126 L 202 126" fill="none" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="480" y="18" fontSize="15" textAnchor="middle" fontFamily="serif" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">CTR</text>
            <text x="410" y="48" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">ctr</text>
            <line x1="410" y1="56" x2="410" y2="76" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="376" y="76" width="68" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="410" y="99" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">E_k</text>
            <line x1="410" y1="112" x2="410" y2="148" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="410" cy="160" r="12" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="398" y1="160" x2="422" y2="160" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="410" y1="148" x2="410" y2="172" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="348" y="166" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">m1</text>
            <line x1="360" y1="160" x2="396" y2="160" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="410" y1="172" x2="410" y2="206" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="410" y="226" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c1</text>
            <text x="540" y="48" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">ctr+1</text>
            <line x1="540" y1="56" x2="540" y2="76" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="506" y="76" width="68" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="540" y="99" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">E_k</text>
            <line x1="540" y1="112" x2="540" y2="148" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="540" cy="160" r="12" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="528" y1="160" x2="552" y2="160" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="540" y1="148" x2="540" y2="172" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="478" y="166" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">m2</text>
            <line x1="490" y1="160" x2="526" y2="160" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="540" y1="172" x2="540" y2="206" strokeWidth="1.6" markerEnd="url(#f251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="540" y="226" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c2</text>
        </svg>
    );
}

export function Fig3_4_1() {
    return (
        <svg viewBox="0 0 520 300" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="誕生日の評価：人数と衝突確率の曲線">
            <defs><marker id="f341-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f341-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f341-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <line x1="56" y1="250" x2="490" y2="250" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="48" y="254" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="56" y1="193.5" x2="490" y2="193.5" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="48" y="197.5" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.25</text>
            <line x1="56" y1="137.0" x2="490" y2="137.0" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="48" y="141.0" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="56" y1="80.5" x2="490" y2="80.5" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="48" y="84.5" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.75</text>
            <line x1="56" y1="24.0" x2="490" y2="24.0" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="48" y="28.0" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="56.0" y1="250" x2="56.0" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="56.0" y="268" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="128.33333333333331" y1="250" x2="128.33333333333331" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="128.33333333333331" y="268" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <line x1="200.66666666666666" y1="250" x2="200.66666666666666" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="200.66666666666666" y="268" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">20</text>
            <line x1="273.0" y1="250" x2="273.0" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="273.0" y="268" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">30</text>
            <line x1="345.3333333333333" y1="250" x2="345.3333333333333" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="345.3333333333333" y="268" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">40</text>
            <line x1="417.6666666666667" y1="250" x2="417.6666666666667" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="417.6666666666667" y="268" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">50</text>
            <line x1="490.0" y1="250" x2="490.0" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="490.0" y="268" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">60</text>
            <line x1="56" y1="250" x2="490" y2="250" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="56" y1="250" x2="56" y2="24" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 63.2,250.0 L 70.5,249.4 L 77.7,248.1 L 84.9,246.3 L 92.2,243.8 L 99.4,240.7 L 106.6,237.0 L 113.9,232.7 L 121.1,227.7 L 128.3,222.1 L 135.6,215.9 L 142.8,209.1 L 150.0,201.7 L 157.3,193.7 L 164.5,185.0 L 171.7,175.7 L 179.0,165.8 L 186.2,155.3 L 193.4,144.1 L 200.7,132.4 L 207.9,120.0 L 215.1,107.0 L 222.4,93.3 L 229.6,79.1 L 236.8,64.2 L 244.1,48.8 L 251.3,32.7 L 258.5,24.0 L 265.8,24.0 L 273.0,24.0 L 280.2,24.0 L 287.5,24.0 L 294.7,24.0 L 301.9,24.0 L 309.2,24.0 L 316.4,24.0 L 323.6,24.0 L 330.9,24.0 L 338.1,24.0 L 345.3,24.0 L 352.6,24.0 L 359.8,24.0 L 367.0,24.0 L 374.3,24.0 L 381.5,24.0 L 388.7,24.0 L 396.0,24.0 L 403.2,24.0 L 410.4,24.0 L 417.7,24.0 L 424.9,24.0 L 432.1,24.0 L 439.4,24.0 L 446.6,24.0 L 453.8,24.0 L 461.1,24.0 L 468.3,24.0 L 475.5,24.0 L 482.8,24.0 L 490.0,24.0" fill="none" strokeWidth="1.6" strokeDasharray="5 4" className="stroke-slate-500 dark:stroke-slate-400" />
            <path d="M 63.2,250.0 L 70.5,249.4 L 77.7,248.2 L 84.9,246.3 L 92.2,243.9 L 99.4,240.9 L 106.6,237.4 L 113.9,233.3 L 121.1,228.8 L 128.3,223.8 L 135.6,218.4 L 142.8,212.6 L 150.0,206.5 L 157.3,200.1 L 164.5,193.5 L 171.7,186.7 L 179.0,179.7 L 186.2,172.6 L 193.4,165.5 L 200.7,158.3 L 207.9,151.1 L 215.1,144.0 L 222.4,137.0 L 229.6,130.1 L 236.8,123.3 L 244.1,116.8 L 251.3,110.4 L 258.5,104.2 L 265.8,98.3 L 273.0,92.6 L 280.2,87.2 L 287.5,82.1 L 294.7,77.2 L 301.9,72.6 L 309.2,68.3 L 316.4,64.2 L 323.6,60.4 L 330.9,56.9 L 338.1,53.7 L 345.3,50.7 L 352.6,47.9 L 359.8,45.4 L 367.0,43.0 L 374.3,40.9 L 381.5,39.0 L 388.7,37.3 L 396.0,35.7 L 403.2,34.3 L 410.4,33.0 L 417.7,31.9 L 424.9,30.9 L 432.1,30.0 L 439.4,29.2 L 446.6,28.5 L 453.8,27.9 L 461.1,27.3 L 468.3,26.9 L 475.5,26.4 L 482.8,26.1 L 490.0,25.8" fill="none" strokeWidth="1.6" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 63.2,250.0 L 70.5,249.4 L 77.7,248.1 L 84.9,246.3 L 92.2,243.9 L 99.4,240.9 L 106.6,237.3 L 113.9,233.2 L 121.1,228.6 L 128.3,223.6 L 135.6,218.1 L 142.8,212.3 L 150.0,206.1 L 157.3,199.6 L 164.5,192.8 L 171.7,185.9 L 179.0,178.8 L 186.2,171.6 L 193.4,164.3 L 200.7,157.0 L 207.9,149.7 L 215.1,142.5 L 222.4,135.4 L 229.6,128.3 L 236.8,121.5 L 244.1,114.8 L 251.3,108.3 L 258.5,102.1 L 265.8,96.1 L 273.0,90.4 L 280.2,84.9 L 287.5,79.7 L 294.7,74.9 L 301.9,70.3 L 309.2,65.9 L 316.4,61.9 L 323.6,58.2 L 330.9,54.7 L 338.1,51.5 L 345.3,48.6 L 352.6,45.9 L 359.8,43.4 L 367.0,41.2 L 374.3,39.2 L 381.5,37.3 L 388.7,35.7 L 396.0,34.2 L 403.2,32.9 L 410.4,31.7 L 417.7,30.7 L 424.9,29.8 L 432.1,29.0 L 439.4,28.3 L 446.6,27.6 L 453.8,27.1 L 461.1,26.6 L 468.3,26.2 L 475.5,25.9 L 482.8,25.6 L 490.0,25.3" fill="none" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="222.36666666666667" y1="250" x2="222.36666666666667" y2="135.3508250427793" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="222.36666666666667" cy="135.3508250427793" r="4.5" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="230.36666666666667" y="155.3508250427793" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">q = 23, P ≈ 0.507</text>
            <text x="273.0" y="286" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">人数 q</text>
            <text x="22" y="140" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">P</text>
            <line x1="330" y1="78" x2="358" y2="78" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="364" y="82" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">厳密な確率</text>
            <line x1="330" y1="98" x2="358" y2="98" strokeWidth="1.6" strokeDasharray="5 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="364" y="102" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">下からの評価</text>
            <line x1="330" y1="118" x2="358" y2="118" strokeWidth="1.6" strokeDasharray="5 4" className="stroke-slate-500 dark:stroke-slate-400" />
            <text x="364" y="122" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">上からの評価</text>
        </svg>
    );
}

export function Fig3_5_1() {
    return (
        <svg viewBox="0 0 640 200" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="マークル・ダンガード構成の連鎖の計算">
            <defs><marker id="f351-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f351-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f351-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <text x="30" y="100" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="30" y="78" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">IV</text>
            <rect x="84" y="76" width="56" height="44" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="112" y="104" fontSize="17" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h</text>
            <line x1="46" y1="98" x2="84" y2="98" strokeWidth="1.6" markerEnd="url(#f351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="112" y="36" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="112" y="18" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ブロック 1</text>
            <line x1="112" y1="42" x2="112" y2="76" strokeWidth="1.6" markerEnd="url(#f351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="177.0" y="90" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <rect x="214" y="76" width="56" height="44" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="242" y="104" fontSize="17" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h</text>
            <line x1="140" y1="98" x2="214" y2="98" strokeWidth="1.6" markerEnd="url(#f351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="242" y="36" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">9</text>
            <text x="242" y="18" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ブロック 2</text>
            <line x1="242" y1="42" x2="242" y2="76" strokeWidth="1.6" markerEnd="url(#f351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="307.0" y="90" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <rect x="344" y="76" width="56" height="44" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="372" y="104" fontSize="17" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h</text>
            <line x1="270" y1="98" x2="344" y2="98" strokeWidth="1.6" markerEnd="url(#f351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="372" y="36" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="372" y="18" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ブロック 3</text>
            <line x1="372" y1="42" x2="372" y2="76" strokeWidth="1.6" markerEnd="url(#f351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="437.0" y="90" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <rect x="474" y="76" width="56" height="44" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="502" y="104" fontSize="17" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h</text>
            <line x1="400" y1="98" x2="474" y2="98" strokeWidth="1.6" markerEnd="url(#f351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="502" y="36" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">3</text>
            <text x="502" y="18" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">長さブロック</text>
            <line x1="502" y1="42" x2="502" y2="76" strokeWidth="1.6" markerEnd="url(#f351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="530" y1="98" x2="580" y2="98" strokeWidth="1.6" markerEnd="url(#f351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="606" y="104" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">11</text>
            <text x="606" y="128" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">H(m)</text>
            <text x="320" y="176" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">h(c, x) = (5c + x) mod 17：状態 0 → 3 → 7 → 5 → 11</text>
        </svg>
    );
}

export function Fig3_5_2() {
    return (
        <svg viewBox="0 0 660 250" className="w-full max-w-[660px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="スポンジ構成の吸収と搾り出し">
            <defs><marker id="f352-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f352-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f352-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <rect x="24" y="80" width="36" height="52" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="24" y="132" width="36" height="30" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="42" y="110" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">r</text>
            <text x="42" y="152" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c</text>
            <text x="42" y="186" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="60" y1="106" x2="118" y2="106" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="132" cy="106" r="12" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="120" y1="106" x2="144" y2="106" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="132" y1="94" x2="132" y2="118" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="132" y="52" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">m1</text>
            <line x1="132" y1="60" x2="132" y2="92" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="144" y1="106" x2="196" y2="106" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="148" x2="196" y2="148" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-red-600 dark:stroke-red-400" />
            <rect x="196" y="70" width="54" height="100" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="223" y="126" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">f</text>
            <line x1="250" y1="106" x2="306" y2="106" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="320" cy="106" r="12" strokeWidth="1.4" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="308" y1="106" x2="332" y2="106" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="320" y1="94" x2="320" y2="118" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="320" y="52" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">m2</text>
            <line x1="320" y1="60" x2="320" y2="92" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="332" y1="106" x2="384" y2="106" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="250" y1="148" x2="384" y2="148" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-red-600 dark:stroke-red-400" />
            <rect x="384" y="70" width="54" height="100" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="411" y="126" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">f</text>
            <line x1="438" y1="106" x2="530" y2="106" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="438" y1="148" x2="530" y2="148" strokeWidth="1.6" markerEnd="url(#f352-arrK)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="484" y="96" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">r</text>
            <text x="498" y="168" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">c（出力されない）</text>
            <line x1="530" y1="106" x2="560" y2="106" strokeWidth="1.6" markerEnd="url(#f352-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="600" y="112" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">z</text>
            <text x="160" y="214" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">吸収：メッセージを r に XOR して f を適用</text>
            <text x="500" y="214" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">搾り出し：r の部分を出力</text>
        </svg>
    );
}

export function Fig5_5_1() {
    return (
        <svg viewBox="0 0 560 270" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="シュノア識別プロトコルの 3 回のやりとり">
            <defs><marker id="f551-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f551-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f551-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <rect x="60" y="14" width="120" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="120" y="38" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">証明者</text>
            <rect x="380" y="14" width="120" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="440" y="38" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">検証者</text>
            <line x1="120" y1="50" x2="120" y2="250" strokeWidth="1.4" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="440" y1="50" x2="440" y2="250" strokeWidth="1.4" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="124" y1="96" x2="436" y2="96" strokeWidth="1.6" markerEnd="url(#f551-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="280" y="88" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R = 3</text>
            <text x="280" y="118" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">R = g^k（k = 4）</text>
            <line x1="436" y1="150" x2="124" y2="150" strokeWidth="1.6" markerEnd="url(#f551-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="280" y="142" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c = 2</text>
            <line x1="124" y1="204" x2="436" y2="204" strokeWidth="1.6" markerEnd="url(#f551-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="280" y="196" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">s = 5</text>
            <text x="280" y="224" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">s = k + cx = 4 + 2 · 6 ≡ 5</text>
            <text x="280" y="246" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g^s = 12 = R y^c　受理</text>
        </svg>
    );
}

export function Fig6_1_1() {
    return (
        <svg viewBox="0 0 600 280" className="w-full max-w-[600px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="中間者攻撃：攻撃者が両者の公開値を差し替える">
            <defs><marker id="f611-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f611-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f611-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <rect x="18" y="12" width="124" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="80" y="36" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">アリス（a = 6）</text>
            <line x1="80" y1="48" x2="80" y2="200" strokeWidth="1.4" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <rect x="238" y="12" width="124" height="36" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="300" y="36" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">攻撃者（m = 3）</text>
            <line x1="300" y1="48" x2="300" y2="200" strokeWidth="1.4" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <rect x="458" y="12" width="124" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="520" y="36" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ボブ（b = 15）</text>
            <line x1="520" y1="48" x2="520" y2="200" strokeWidth="1.4" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="84" y1="82" x2="296" y2="82" strokeWidth="1.6" markerEnd="url(#f611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="190" y="74" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">A = 8</text>
            <line x1="304" y1="112" x2="516" y2="112" strokeWidth="1.6" markerEnd="url(#f611-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="410" y="104" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">M = 10</text>
            <line x1="516" y1="146" x2="304" y2="146" strokeWidth="1.6" markerEnd="url(#f611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="410" y="138" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">B = 19</text>
            <line x1="296" y1="176" x2="84" y2="176" strokeWidth="1.6" markerEnd="url(#f611-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="190" y="168" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">M = 10</text>
            <text x="80" y="224" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">K_A = M^a = 6</text>
            <text x="300" y="224" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">K_A = 6、K_B = 5</text>
            <text x="520" y="224" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">K_B = M^b = 5</text>
            <text x="300" y="262" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">攻撃者は A^m = 6、B^m = 5 を計算して、両方の鍵を得る</text>
        </svg>
    );
}

export function Fig6_2_1() {
    return (
        <svg viewBox="0 0 640 290" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="グラフ G0、H、G1 の辺と、並べ替え σ、τ">
            <defs><marker id="f621-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f621-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f621-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <line x1="63.0" y1="70.0" x2="127.0" y2="70.0" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="140.0" y1="83.0" x2="140.0" y2="147.0" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="127.0" y1="160.0" x2="63.0" y2="160.0" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="130.8076118445749" y1="79.19238815542512" x2="59.19238815542512" y2="150.8076118445749" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="50" cy="70" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="50" y="75" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="140" cy="70" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="140" y="75" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="140" cy="160" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="140" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="50" cy="160" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="50" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="95" y="42" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">G0</text>
            <line x1="355.80761184457486" y1="79.19238815542512" x2="284.19238815542514" y2="150.8076118445749" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="275.0" y1="83.0" x2="275.0" y2="147.0" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="284.19238815542514" y1="79.19238815542512" x2="355.80761184457486" y2="150.8076118445749" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="352.0" y1="160.0" x2="288.0" y2="160.0" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="275" cy="70" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="275" y="75" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="365" cy="70" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="365" y="75" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="365" cy="160" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="365" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="275" cy="160" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="275" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="320" y="42" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">H</text>
            <line x1="509.19238815542514" y1="79.19238815542512" x2="580.8076118445749" y2="150.8076118445749" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="500.0" y1="83.0" x2="500.0" y2="147.0" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="580.8076118445749" y1="79.19238815542512" x2="509.19238815542514" y2="150.8076118445749" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="513.0" y1="70.0" x2="577.0" y2="70.0" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="500" cy="70" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="500" y="75" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="590" cy="70" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="590" y="75" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="590" cy="160" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="590" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="500" cy="160" r="13" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="500" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="545" y="42" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">G1</text>
            <line x1="168" y1="115" x2="262" y2="115" strokeWidth="1.6" markerEnd="url(#f621-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="215" y="106" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">σ</text>
            <line x1="488" y1="115" x2="394" y2="115" strokeWidth="1.6" markerEnd="url(#f621-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="441" y="106" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">τ = σ ∘ π⁻¹</text>
            <path d="M 95 188 Q 320 275 545 188" fill="none" strokeWidth="1.8" markerEnd="url(#f621-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="320" y="262" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">π</text>
            <text x="320" y="14" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">b = 0 なら σ を、b = 1 なら τ を返す</text>
        </svg>
    );
}

export function Fig6_4_1() {
    return (
        <svg viewBox="0 0 460 300" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="F17 上の 2 次式の値：秘密と分け前">
            <defs><marker id="f641-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f641-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f641-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <line x1="50" y1="250.0" x2="430" y2="250.0" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="42" y="254.0" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="50" y1="198.23529411764707" x2="430" y2="198.23529411764707" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="42" y="202.23529411764707" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="50" y1="146.47058823529412" x2="430" y2="146.47058823529412" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="42" y="150.47058823529412" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="50" y1="94.70588235294119" x2="430" y2="94.70588235294119" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="42" y="98.70588235294119" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">12</text>
            <line x1="50" y1="42.94117647058823" x2="430" y2="42.94117647058823" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <text x="42" y="46.94117647058823" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">16</text>
            <line x1="50" y1="250" x2="430" y2="250" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="250" x2="50" y2="30" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50.0" y1="250" x2="50.0" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="50.0" y="270" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="119.0909090909091" y1="250" x2="119.0909090909091" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="119.0909090909091" y="270" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="188.1818181818182" y1="250" x2="188.1818181818182" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="188.1818181818182" y="270" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="257.27272727272725" y1="250" x2="257.27272727272725" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="257.27272727272725" y="270" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="326.3636363636364" y1="250" x2="326.3636363636364" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="326.3636363636364" y="270" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="395.45454545454544" y1="250" x2="395.45454545454544" y2="255" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="395.45454545454544" y="270" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="50.0" y1="250" x2="50.0" y2="81.76470588235293" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="50.0" cy="81.76470588235293" r="6" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="60.0" y="73.76470588235293" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(0, 13)</text>
            <line x1="119.0909090909091" y1="250" x2="119.0909090909091" y2="146.47058823529412" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="119.0909090909091" cy="146.47058823529412" r="6" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="129.0909090909091" y="138.47058823529412" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1, 8)</text>
            <line x1="188.1818181818182" y1="250" x2="188.1818181818182" y2="172.3529411764706" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="188.1818181818182" cy="172.3529411764706" r="6" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="198.1818181818182" y="164.3529411764706" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(2, 6)</text>
            <line x1="257.27272727272725" y1="250" x2="257.27272727272725" y2="159.41176470588235" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="257.27272727272725" cy="159.41176470588235" r="6" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="267.27272727272725" y="151.41176470588235" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(3, 7)</text>
            <line x1="326.3636363636364" y1="250" x2="326.3636363636364" y2="107.64705882352942" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="326.3636363636364" cy="107.64705882352942" r="6" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="336.3636363636364" y="99.64705882352942" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(4, 11)</text>
            <line x1="395.45454545454544" y1="250" x2="395.45454545454544" y2="237.05882352941177" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="395.45454545454544" cy="237.05882352941177" r="6" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="405.45454545454544" y="229.05882352941177" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(5, 1)</text>
            <text x="426" y="270" fontSize="13" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="24" y="140" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">f(x)</text>
            <text x="235" y="290" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">x = 0 の値が秘密、x = 1, …, 5 の値が分け前</text>
        </svg>
    );
}

export function Fig7_1_1() {
    return (
        <svg viewBox="0 0 640 230" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="格子の基底 (5,1),(13,3) と簡約した基底 (1,1),(-1,1)">
            <defs><marker id="f711-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker><marker id="f711-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker><marker id="f711-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker></defs>
            <circle cx="4" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="4" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="4" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="4" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="38" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="38" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="38" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="72" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="72" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="72" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="72" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="106" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="106" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="106" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="140" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="140" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="140" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="140" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="174" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="174" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="174" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="208" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="208" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="208" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="208" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="242" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="242" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="242" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="276" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="276" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="276" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="276" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="310" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="310" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="310" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="344" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="344" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="344" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="344" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="378" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="378" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="378" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="412" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="412" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="412" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="412" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="446" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="446" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="446" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="480" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="480" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="480" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="480" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="514" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="514" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="514" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="548" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="548" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="548" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="548" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="582" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="582" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="582" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="616" cy="218" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="616" cy="150" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="616" cy="82" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="616" cy="14" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="650" cy="184" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="650" cy="116" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="650" cy="48" r="2.6" strokeWidth="1" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="72" cy="150" r="4.5" strokeWidth="1.6" className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="72" y1="150" x2="237" y2="117" strokeWidth="1.8" markerEnd="url(#f711-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="72" y1="150" x2="509" y2="50" strokeWidth="1.8" markerEnd="url(#f711-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="72" y1="150" x2="103" y2="119" strokeWidth="2.4" markerEnd="url(#f711-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="72" y1="150" x2="41" y2="119" strokeWidth="2.4" markerEnd="url(#f711-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="246" y="134" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(5, 1)</text>
            <text x="490" y="40" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(13, 3)</text>
            <text x="126" y="108" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(1, 1)</text>
            <text x="24" y="108" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(−1, 1)</text>
            <text x="320" y="216" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">黒：もとの基底（長くてほぼ平行）　赤：簡約した基底（短くてほぼ直交）</text>
        </svg>
    );
}
