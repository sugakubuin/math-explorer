// A-6 符号理論の図
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_1_1() {
    return (
        <svg viewBox="0 0 590 160" className="w-full max-w-[590px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="通信路モデル：情報源、符号器、通信路、復号器、受信者">
            <defs>
                <marker id="g111-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="g111-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <rect x="10" y="64" width="92" height="46" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="56" y="92" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">情報源</text>
            <rect x="126" y="64" width="92" height="46" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="172" y="92" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">符号器</text>
            <rect x="242" y="64" width="92" height="46" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="288" y="92" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">通信路</text>
            <rect x="358" y="64" width="92" height="46" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="404" y="92" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">復号器</text>
            <rect x="474" y="64" width="92" height="46" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="520" y="92" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">受信者</text>
            <line x1="102" y1="87" x2="126" y2="87" strokeWidth="1.6" markerEnd="url(#g111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="218" y1="87" x2="242" y2="87" strokeWidth="1.6" markerEnd="url(#g111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="334" y1="87" x2="358" y2="87" strokeWidth="1.6" markerEnd="url(#g111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="450" y1="87" x2="474" y2="87" strokeWidth="1.6" markerEnd="url(#g111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="114" y="79" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">m</text>
            <text x="230" y="79" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c</text>
            <text x="346" y="79" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">y</text>
            <text x="462" y="79" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">ĉ</text>
            <line x1="288" y1="26" x2="288" y2="64" strokeWidth="1.6" markerEnd="url(#g111-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="288" y="18" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">雑音</text>
            <text x="172" y="132" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">情報を符号語にする</text>
            <text x="404" y="132" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">符号語を推定する</text>
        </svg>
    );
}

export function Fig1_2_1() {
    return (
        <svg viewBox="0 0 380 270" className="w-full max-w-[380px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="3 ビットの語の立方体とハミング距離">
            <line x1="90" y1="218" x2="210" y2="218" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="90" y1="218" x2="90" y2="110" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="90" y1="218" x2="152" y2="178" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="218" x2="210" y2="110" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="218" x2="272" y2="178" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="90" y1="110" x2="210" y2="110" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="90" y1="110" x2="152" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="110" x2="272" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="152" y1="178" x2="272" y2="178" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="152" y1="178" x2="152" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="272" y1="178" x2="272" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="152" y1="70" x2="272" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="90" cy="218" r="17" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="90" cy="218" r="17" strokeWidth="2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="90" y="222.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">000</text>
            <circle cx="210" cy="218" r="17" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="218" r="17" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="210" y="222.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">001</text>
            <circle cx="90" cy="110" r="17" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="90" cy="110" r="17" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="90" y="114.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">010</text>
            <circle cx="210" cy="110" r="17" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="110" r="17" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="210" y="114.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">011</text>
            <circle cx="152" cy="178" r="17" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="152" cy="178" r="17" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="152" y="182.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">100</text>
            <circle cx="272" cy="178" r="17" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="272" cy="178" r="17" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="272" y="182.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">101</text>
            <circle cx="152" cy="70" r="17" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="152" cy="70" r="17" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="152" y="74.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">110</text>
            <circle cx="272" cy="70" r="17" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="272" cy="70" r="17" strokeWidth="2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="272" y="74.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">111</text>
            <text x="190" y="258" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">d(000, 111) = 3（辺の個数が最短の道の長さ）</text>
        </svg>
    );
}

export function Fig1_3_1() {
    return (
        <svg viewBox="0 0 600 214" className="w-full max-w-[600px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="最小距離 5 の 2 つの符号語の周りの半径 2 の球">
            <ellipse cx="152" cy="100" rx="130" ry="56" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="422" cy="100" rx="130" ry="56" strokeWidth="2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <line x1="34" y1="100" x2="540" y2="100" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="44" cy="100" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="98" cy="100" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="152" cy="100" r="5.5" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="206" cy="100" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="260" cy="100" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="314" cy="100" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="368" cy="100" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="422" cy="100" r="5.5" strokeWidth="2.2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="476" cy="100" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="530" cy="100" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="152" y="126" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">c₁</text>
            <text x="422" y="126" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">c₂</text>
            <line x1="152" y1="166" x2="422" y2="166" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="152" y1="161" x2="152" y2="171" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="422" y1="161" x2="422" y2="171" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="287" y="186" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">d = 5</text>
            <text x="152" y="28" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">半径 2 の球</text>
            <text x="422" y="28" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">半径 2 の球</text>
            <text x="300" y="206" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">球は交わらない（t = 2、d = 2t + 1）</text>
        </svg>
    );
}

export function Fig1_4_1() {
    return (
        <svg viewBox="0 0 380 280" className="w-full max-w-[380px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="3 重の繰り返し符号は完全符号：半径 1 の球が立方体を覆う">
            <line x1="90" y1="218" x2="210" y2="218" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="90" y1="218" x2="90" y2="110" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="90" y1="218" x2="152" y2="178" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="218" x2="210" y2="110" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="218" x2="272" y2="178" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="90" y1="110" x2="210" y2="110" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="90" y1="110" x2="152" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="110" x2="272" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="152" y1="178" x2="272" y2="178" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="152" y1="178" x2="152" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="272" y1="178" x2="272" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="152" y1="70" x2="272" y2="70" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="90" cy="218" r="17" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="90" cy="218" r="17" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="90" y="222.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">000</text>
            <circle cx="210" cy="218" r="17" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="218" r="17" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="222.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">001</text>
            <circle cx="90" cy="110" r="17" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="90" cy="110" r="17" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="90" y="114.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">010</text>
            <circle cx="210" cy="110" r="17" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="110" r="17" strokeWidth="2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="210" y="114.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">011</text>
            <circle cx="152" cy="178" r="17" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="152" cy="178" r="17" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="152" y="182.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">100</text>
            <circle cx="272" cy="178" r="17" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="272" cy="178" r="17" strokeWidth="2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="272" y="182.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">101</text>
            <circle cx="152" cy="70" r="17" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="152" cy="70" r="17" strokeWidth="2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="152" y="74.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">110</text>
            <circle cx="272" cy="70" r="17" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="272" cy="70" r="17" strokeWidth="2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="272" y="74.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">111</text>
            <text x="190" y="258" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8 = 2 × (1 + 3)：球が重ならずに全体を覆う</text>
        </svg>
    );
}

export function Fig2_5_1() {
    return (
        <svg viewBox="0 0 420 350" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="[7,4] ハミング符号のベン図">
            <circle cx="150" cy="130" r="100" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="270" cy="130" r="100" strokeWidth="2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <circle cx="210" cy="232" r="100" strokeWidth="2" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="112" y="105" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="308" y="105" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="210" y="295" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="210" y="105" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="162" y="210" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="258" y="210" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <text x="210" y="173" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <text x="60" y="40" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1, 3, 5, 7 の和</text>
            <text x="360" y="40" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2, 3, 6, 7 の和</text>
            <text x="330" y="300" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">4, 5, 6, 7 の和</text>
        </svg>
    );
}

export function Fig3_5_1() {
    return (
        <svg viewBox="0 0 480 330" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="2 元符号の漸近的な限界（レート R と相対距離 δ）">
            <defs>
                <marker id="g351-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="56" y1="270" x2="460" y2="270" strokeWidth="1.3" markerEnd="url(#g351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="56" y1="270" x2="56" y2="12" strokeWidth="1.3" markerEnd="url(#g351-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="462" y="288" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">δ</text>
            <text x="46" y="16" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R</text>
            <line x1="56" y1="267" x2="56" y2="273" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="56" y="286" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="152" y1="267" x2="152" y2="273" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="152" y="286" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.25</text>
            <line x1="248" y1="267" x2="248" y2="273" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="248" y="286" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="344" y1="267" x2="344" y2="273" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="344" y="286" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.75</text>
            <line x1="440" y1="267" x2="440" y2="273" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="440" y="286" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="53" y1="151" x2="59" y2="151" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="48" y="155" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="53" y1="31.9" x2="59" y2="31.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="48" y="35.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <path d="M 56.4 34.6 L 57.3 39.9 L 58.3 44.5 L 59.3 48.7 L 60.2 52.7 L 61.2 56.4 L 62.1 60 L 63.1 63.5 L 64 66.9 L 65 70.1 L 66 73.3 L 66.9 76.3 L 67.9 79.3 L 68.8 82.2 L 69.8 85.1 L 70.8 87.9 L 71.7 90.6 L 72.7 93.3 L 73.6 95.9 L 74.6 98.5 L 75.5 101 L 76.5 103.5 L 77.5 105.9 L 78.4 108.3 L 79.4 110.7 L 80.3 113 L 81.3 115.3 L 82.3 117.6 L 83.2 119.8 L 84.2 122 L 85.1 124.1 L 86.1 126.3 L 87 128.4 L 88 130.4 L 89 132.5 L 89.9 134.5 L 90.9 136.5 L 91.8 138.4 L 92.8 140.4 L 93.7 142.3 L 94.7 144.2 L 95.7 146 L 96.6 147.9 L 97.6 149.7 L 98.5 151.5 L 99.5 153.3 L 100.5 155 L 101.4 156.8 L 102.4 158.5 L 103.3 160.2 L 104.3 161.8 L 105.2 163.5 L 106.2 165.1 L 107.2 166.7 L 108.1 168.3 L 109.1 169.9 L 110 171.5 L 111 173 L 112 174.5 L 112.9 176 L 113.9 177.5 L 114.8 179 L 115.8 180.5 L 116.7 181.9 L 117.7 183.3 L 118.7 184.7 L 119.6 186.1 L 120.6 187.5 L 121.5 188.9 L 122.5 190.2 L 123.4 191.5 L 124.4 192.9 L 125.4 194.2 L 126.3 195.4 L 127.3 196.7 L 128.2 198 L 129.2 199.2 L 130.2 200.5 L 131.1 201.7 L 132.1 202.9 L 133 204.1 L 134 205.3 L 134.9 206.4 L 135.9 207.6 L 136.9 208.7 L 137.8 209.8 L 138.8 211 L 139.7 212.1 L 140.7 213.1 L 141.7 214.2 L 142.6 215.3 L 143.6 216.3 L 144.5 217.4 L 145.5 218.4 L 146.4 219.4 L 147.4 220.4 L 148.4 221.4 L 149.3 222.4 L 150.3 223.4 L 151.2 224.3 L 152.2 225.3 L 153.2 226.2 L 154.1 227.1 L 155.1 228 L 156 228.9 L 157 229.8 L 157.9 230.7 L 158.9 231.6 L 159.9 232.4 L 160.8 233.3 L 161.8 234.1 L 162.7 234.9 L 163.7 235.7 L 164.6 236.5 L 165.6 237.3 L 166.6 238.1 L 167.5 238.9 L 168.5 239.6 L 169.4 240.4 L 170.4 241.1 L 171.4 241.9 L 172.3 242.6 L 173.3 243.3 L 174.2 244 L 175.2 244.7 L 176.1 245.3 L 177.1 246 L 178.1 246.7 L 179 247.3 L 180 248 L 180.9 248.6 L 181.9 249.2 L 182.9 249.8 L 183.8 250.4 L 184.8 251 L 185.7 251.6 L 186.7 252.2 L 187.6 252.7 L 188.6 253.3 L 189.6 253.8 L 190.5 254.4 L 191.5 254.9 L 192.4 255.4 L 193.4 255.9 L 194.3 256.4 L 195.3 256.9 L 196.3 257.4 L 197.2 257.8 L 198.2 258.3 L 199.1 258.8 L 200.1 259.2 L 201.1 259.6 L 202 260.1 L 203 260.5 L 203.9 260.9 L 204.9 261.3 L 205.8 261.7 L 206.8 262 L 207.8 262.4 L 208.7 262.8 L 209.7 263.1 L 210.6 263.5 L 211.6 263.8 L 212.6 264.1 L 213.5 264.4 L 214.5 264.7 L 215.4 265 L 216.4 265.3 L 217.3 265.6 L 218.3 265.9 L 219.3 266.1 L 220.2 266.4 L 221.2 266.6 L 222.1 266.9 L 223.1 267.1 L 224 267.3 L 225 267.5 L 226 267.7 L 226.9 267.9 L 227.9 268.1 L 228.8 268.3 L 229.8 268.5 L 230.8 268.6 L 231.7 268.8 L 232.7 268.9 L 233.6 269 L 234.6 269.2 L 235.5 269.3 L 236.5 269.4 L 237.5 269.5 L 238.4 269.6 L 239.4 269.7 L 240.3 269.7 L 241.3 269.8 L 242.3 269.8 L 243.2 269.9 L 244.2 269.9 L 245.1 270 L 246.1 270 L 247 270 L 248 270" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 56 31.9 L 63.7 36.7 L 71.4 41.4 L 79 46.2 L 86.7 51 L 94.4 55.7 L 102.1 60.5 L 109.8 65.2 L 117.4 70 L 125.1 74.8 L 132.8 79.5 L 140.5 84.3 L 148.2 89 L 155.8 93.8 L 163.5 98.6 L 171.2 103.3 L 178.9 108.1 L 186.6 112.9 L 194.2 117.6 L 201.9 122.4 L 209.6 127.1 L 217.3 131.9 L 225 136.7 L 232.6 141.4 L 240.3 146.2 L 248 151 L 255.7 155.7 L 263.4 160.5 L 271 165.2 L 278.7 170 L 286.4 174.8 L 294.1 179.5 L 301.8 184.3 L 309.4 189 L 317.1 193.8 L 324.8 198.6 L 332.5 203.3 L 340.2 208.1 L 347.8 212.9 L 355.5 217.6 L 363.2 222.4 L 370.9 227.1 L 378.6 231.9 L 386.2 236.7 L 393.9 241.4 L 401.6 246.2 L 409.3 251 L 417 255.7 L 424.6 260.5 L 432.3 265.2 L 440 270" strokeWidth="2.2" fill="none" className="stroke-amber-600 dark:stroke-amber-400" />
            <path d="M 56.4 33.4 L 58.3 38.9 L 60.2 43.6 L 62.1 47.9 L 64.1 51.9 L 66 55.7 L 67.9 59.4 L 69.8 62.8 L 71.7 66.2 L 73.6 69.5 L 75.6 72.7 L 77.5 75.7 L 79.4 78.7 L 81.3 81.7 L 83.2 84.5 L 85.2 87.4 L 87.1 90.1 L 89 92.8 L 90.9 95.4 L 92.8 98 L 94.7 100.5 L 96.7 103 L 98.6 105.5 L 100.5 107.9 L 102.4 110.3 L 104.3 112.6 L 106.3 114.9 L 108.2 117.2 L 110.1 119.4 L 112 121.6 L 113.9 123.8 L 115.8 125.9 L 117.8 128 L 119.7 130.1 L 121.6 132.1 L 123.5 134.2 L 125.4 136.2 L 127.4 138.1 L 129.3 140.1 L 131.2 142 L 133.1 143.9 L 135 145.7 L 136.9 147.6 L 138.9 149.4 L 140.8 151.2 L 142.7 153 L 144.6 154.7 L 146.5 156.5 L 148.5 158.2 L 150.4 159.9 L 152.3 161.6 L 154.2 163.2 L 156.1 164.9 L 158 166.5 L 160 168.1 L 161.9 169.7 L 163.8 171.2 L 165.7 172.8 L 167.6 174.3 L 169.6 175.8 L 171.5 177.3 L 173.4 178.8 L 175.3 180.3 L 177.2 181.7 L 179.1 183.1 L 181.1 184.5 L 183 185.9 L 184.9 187.3 L 186.8 188.7 L 188.7 190 L 190.6 191.4 L 192.6 192.7 L 194.5 194 L 196.4 195.3 L 198.3 196.6 L 200.2 197.8 L 202.2 199.1 L 204.1 200.3 L 206 201.5 L 207.9 202.7 L 209.8 203.9 L 211.7 205.1 L 213.7 206.3 L 215.6 207.4 L 217.5 208.6 L 219.4 209.7 L 221.3 210.8 L 223.3 211.9 L 225.2 213 L 227.1 214.1 L 229 215.2 L 230.9 216.2 L 232.8 217.3 L 234.8 218.3 L 236.7 219.3 L 238.6 220.3 L 240.5 221.3 L 242.4 222.3 L 244.4 223.3 L 246.3 224.2 L 248.2 225.2 L 250.1 226.1 L 252 227 L 253.9 227.9 L 255.9 228.8 L 257.8 229.7 L 259.7 230.6 L 261.6 231.5 L 263.5 232.3 L 265.5 233.2 L 267.4 234 L 269.3 234.8 L 271.2 235.7 L 273.1 236.5 L 275 237.3 L 277 238 L 278.9 238.8 L 280.8 239.6 L 282.7 240.3 L 284.6 241.1 L 286.6 241.8 L 288.5 242.5 L 290.4 243.2 L 292.3 243.9 L 294.2 244.6 L 296.1 245.3 L 298.1 246 L 300 246.6 L 301.9 247.3 L 303.8 247.9 L 305.7 248.6 L 307.7 249.2 L 309.6 249.8 L 311.5 250.4 L 313.4 251 L 315.3 251.6 L 317.2 252.1 L 319.2 252.7 L 321.1 253.3 L 323 253.8 L 324.9 254.3 L 326.8 254.9 L 328.8 255.4 L 330.7 255.9 L 332.6 256.4 L 334.5 256.9 L 336.4 257.3 L 338.3 257.8 L 340.3 258.3 L 342.2 258.7 L 344.1 259.2 L 346 259.6 L 347.9 260 L 349.9 260.4 L 351.8 260.9 L 353.7 261.2 L 355.6 261.6 L 357.5 262 L 359.4 262.4 L 361.4 262.7 L 363.3 263.1 L 365.2 263.4 L 367.1 263.8 L 369 264.1 L 370.9 264.4 L 372.9 264.7 L 374.8 265 L 376.7 265.3 L 378.6 265.6 L 380.5 265.9 L 382.5 266.1 L 384.4 266.4 L 386.3 266.6 L 388.2 266.9 L 390.1 267.1 L 392 267.3 L 394 267.5 L 395.9 267.7 L 397.8 267.9 L 399.7 268.1 L 401.6 268.3 L 403.6 268.5 L 405.5 268.6 L 407.4 268.8 L 409.3 268.9 L 411.2 269 L 413.1 269.2 L 415.1 269.3 L 417 269.4 L 418.9 269.5 L 420.8 269.6 L 422.7 269.7 L 424.7 269.7 L 426.6 269.8 L 428.5 269.8 L 430.4 269.9 L 432.3 269.9 L 434.2 270 L 436.2 270 L 438.1 270 L 440 270" strokeWidth="2.2" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <path d="M 56 31.9 L 59.8 36.7 L 63.7 41.4 L 67.5 46.2 L 71.4 51 L 75.2 55.7 L 79 60.5 L 82.9 65.2 L 86.7 70 L 90.6 74.8 L 94.4 79.5 L 98.2 84.3 L 102.1 89 L 105.9 93.8 L 109.8 98.6 L 113.6 103.3 L 117.4 108.1 L 121.3 112.9 L 125.1 117.6 L 129 122.4 L 132.8 127.1 L 136.6 131.9 L 140.5 136.7 L 144.3 141.4 L 148.2 146.2 L 152 151 L 155.8 155.7 L 159.7 160.5 L 163.5 165.2 L 167.4 170 L 171.2 174.8 L 175 179.5 L 178.9 184.3 L 182.7 189 L 186.6 193.8 L 190.4 198.6 L 194.2 203.3 L 198.1 208.1 L 201.9 212.9 L 205.8 217.6 L 209.6 222.4 L 213.4 227.1 L 217.3 231.9 L 221.1 236.7 L 225 241.4 L 228.8 246.2 L 232.6 251 L 236.5 255.7 L 240.3 260.5 L 244.2 265.2 L 248 270" strokeWidth="2.2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="255.7" y1="38.7" x2="286.4" y2="38.7" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="294.1" y="42.7" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">GV 限界 R = 1 − h(δ)</text>
            <line x1="255.7" y1="60.7" x2="286.4" y2="60.7" strokeWidth="2.4" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="294.1" y="64.7" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">シングルトン限界 R = 1 − δ</text>
            <line x1="255.7" y1="82.7" x2="286.4" y2="82.7" strokeWidth="2.4" className="stroke-green-600 dark:stroke-green-400" />
            <text x="294.1" y="86.7" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">ハミング限界 R = 1 − h(δ/2)</text>
            <line x1="255.7" y1="104.7" x2="286.4" y2="104.7" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="294.1" y="108.7" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">プロットキン限界 R = 1 − 2δ</text>
            <text x="250" y="322" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">符号が存在するのは GV 限界の上、存在しえないのは各限界の上</text>
        </svg>
    );
}

export function Fig4_4_1() {
    return (
        <svg viewBox="0 0 500 180" className="w-full max-w-[500px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="生成多項式 1 + x + x^3 による除算回路">
            <defs>
                <marker id="g441-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="g441-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="18" y="88" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">入力</text>
            <circle cx="70" cy="84" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="63" y1="84" x2="77" y2="84" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="70" y1="77" x2="70" y2="91" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="104" y="67" width="44" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="126" y="88.7" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">r₀</text>
            <circle cx="188" cy="84" r="10" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="181" y1="84" x2="195" y2="84" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="188" y1="77" x2="188" y2="91" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="218" y="67" width="44" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="240" y="88.7" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">r₁</text>
            <rect x="292" y="67" width="44" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="314" y="88.7" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">r₂</text>
            <line x1="34" y1="84" x2="60" y2="84" strokeWidth="1.4" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="80" y1="84" x2="104" y2="84" strokeWidth="1.4" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="148" y1="84" x2="178" y2="84" strokeWidth="1.4" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="198" y1="84" x2="218" y2="84" strokeWidth="1.4" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="262" y1="84" x2="292" y2="84" strokeWidth="1.4" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="336" y1="84" x2="380" y2="84" strokeWidth="1.4" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="420" y="88" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">剰余の出力</text>
            <line x1="358" y1="84" x2="358" y2="144" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="358" y1="144" x2="70" y2="144" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="70" y1="144" x2="70" y2="94" strokeWidth="1.6" markerEnd="url(#g441-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="188" y1="144" x2="188" y2="94" strokeWidth="1.6" markerEnd="url(#g441-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="358" cy="84" r="3.5" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="214" y="166" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">r₂ を戻す（係数 1 の項 1 と x に対応）</text>
        </svg>
    );
}

export function Fig5_5_1() {
    return (
        <svg viewBox="0 0 480 160" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="長さ 2 の線形帰還シフトレジスタ">
            <defs>
                <marker id="g551-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="g551-arrKG" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-500 dark:fill-slate-400" /></marker>
            </defs>
            <rect x="70" y="61" width="62" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="101" y="82.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">S(l−2)</text>
            <rect x="190" y="61" width="62" height="34" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="221" y="82.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">S(l−1)</text>
            <line x1="132" y1="78" x2="190" y2="78" strokeWidth="1.4" markerEnd="url(#g551-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="330" cy="78" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <line x1="321" y1="78" x2="339" y2="78" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="69" x2="330" y2="87" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="252" y1="78" x2="318" y2="78" strokeWidth="1.4" markerEnd="url(#g551-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="342" y1="78" x2="410" y2="78" strokeWidth="1.4" markerEnd="url(#g551-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="440" y="82" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">S(l)</text>
            <line x1="101" y1="61" x2="101" y2="28" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="101" y1="28" x2="330" y2="28" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="330" y1="28" x2="330" y2="66" strokeWidth="1.4" markerEnd="url(#g551-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="215" y="22" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">×(−c₂)</text>
            <line x1="221" y1="95" x2="221" y2="128" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="221" y1="128" x2="330" y2="128" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="330" y1="128" x2="330" y2="90" strokeWidth="1.4" markerEnd="url(#g551-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="275" y="144" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">×(−c₁)</text>
        </svg>
    );
}

export function Fig6_1_1() {
    return (
        <svg viewBox="0 0 380 316" className="w-full max-w-[380px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="F5 上の点 (x, f(x)) と符号語 (3, 0, 2, 4)">
            <line x1="60" y1="250" x2="60" y2="42" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="250" x2="268" y2="250" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="60" y="268" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="46" y="255" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <line x1="112" y1="250" x2="112" y2="42" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="198" x2="268" y2="198" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="112" y="268" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="46" y="203" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="164" y1="250" x2="164" y2="42" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="146" x2="268" y2="146" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="164" y="268" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="46" y="151" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <line x1="216" y1="250" x2="216" y2="42" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="94" x2="268" y2="94" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="216" y="268" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="46" y="99" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <line x1="268" y1="250" x2="268" y2="42" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="42" x2="268" y2="42" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="268" y="268" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="46" y="47" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="60" cy="250" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="60" cy="198" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="60" cy="146" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="60" cy="94" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="60" cy="42" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="112" cy="250" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="112" cy="198" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="112" cy="146" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="112" cy="94" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="112" cy="42" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="164" cy="250" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="164" cy="198" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="164" cy="146" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="164" cy="94" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="164" cy="42" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="216" cy="250" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="216" cy="198" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="216" cy="146" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="216" cy="94" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="216" cy="42" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="268" cy="250" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="268" cy="198" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="268" cy="146" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="268" cy="94" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="268" cy="42" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="60" cy="198" r="6" strokeWidth="2" className="stroke-slate-400 dark:stroke-slate-500 fill-white dark:fill-slate-800" />
            <circle cx="112" cy="94" r="6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="164" cy="250" r="6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="216" cy="146" r="6" className="fill-red-600 dark:fill-red-400" />
            <circle cx="268" cy="42" r="6" className="fill-red-600 dark:fill-red-400" />
            <text x="200" y="304" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">評価点 x = 1, 2, 3, 4 での値が符号語（x = 0 は使わない）</text>
            <text x="282" y="268" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x</text>
            <text x="46" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">y</text>
        </svg>
    );
}

export function Fig7_1_1() {
    return (
        <svg viewBox="0 0 460 250" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="K4 の閉路符号のタナーグラフ">
            <line x1="40" y1="190" x2="78" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="40" y1="190" x2="178" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="116" y1="190" x2="78" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="116" y1="190" x2="278" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="192" y1="190" x2="78" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="192" y1="190" x2="378" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="268" y1="190" x2="178" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="268" y1="190" x2="278" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="190" x2="178" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="190" x2="378" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="420" y1="190" x2="278" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="420" y1="190" x2="378" y2="65" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="63" y="35" width="30" height="30" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="78" y="55" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v1</text>
            <rect x="163" y="35" width="30" height="30" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="178" y="55" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v2</text>
            <rect x="263" y="35" width="30" height="30" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="278" y="55" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v3</text>
            <rect x="363" y="35" width="30" height="30" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="378" y="55" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">v4</text>
            <circle cx="40" cy="190" r="16" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="40" cy="190" r="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="40" y="194.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e1</text>
            <circle cx="116" cy="190" r="16" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="116" cy="190" r="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="116" y="194.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e2</text>
            <circle cx="192" cy="190" r="16" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="192" cy="190" r="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="192" y="194.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e3</text>
            <circle cx="268" cy="190" r="16" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="268" cy="190" r="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="268" y="194.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e4</text>
            <circle cx="344" cy="190" r="16" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="344" cy="190" r="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="344" y="194.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e5</text>
            <circle cx="420" cy="190" r="16" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="420" cy="190" r="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="420" y="194.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e6</text>
            <text x="230" y="238" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">丸は変数ノード（辺）、四角は検査ノード（頂点）</text>
        </svg>
    );
}

export function Fig7_2_1() {
    return (
        <svg viewBox="0 0 540 250" className="w-full max-w-[540px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="(7, 5) 畳み込み符号のトレリスと復号経路">
            <circle cx="64" cy="40" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="64" cy="92" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="64" cy="144" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="64" cy="196" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="134" cy="40" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="134" cy="92" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="134" cy="144" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="134" cy="196" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="204" cy="40" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="204" cy="92" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="204" cy="144" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="204" cy="196" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="274" cy="40" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="274" cy="92" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="274" cy="144" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="274" cy="196" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="344" cy="40" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="344" cy="92" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="344" cy="144" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="344" cy="196" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="414" cy="40" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="414" cy="92" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="414" cy="144" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="414" cy="196" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="484" cy="40" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="484" cy="92" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="484" cy="144" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="484" cy="196" r="3" className="fill-slate-500 dark:fill-slate-400" />
            <line x1="64" y1="40" x2="134" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="64" y1="40" x2="134" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="64" y1="92" x2="134" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="64" y1="92" x2="134" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="64" y1="144" x2="134" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="64" y1="144" x2="134" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="64" y1="196" x2="134" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="64" y1="196" x2="134" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="134" y1="40" x2="204" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="134" y1="40" x2="204" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="134" y1="92" x2="204" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="134" y1="92" x2="204" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="134" y1="144" x2="204" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="134" y1="144" x2="204" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="134" y1="196" x2="204" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="134" y1="196" x2="204" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="204" y1="40" x2="274" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="204" y1="40" x2="274" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="204" y1="92" x2="274" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="204" y1="92" x2="274" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="204" y1="144" x2="274" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="204" y1="144" x2="274" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="204" y1="196" x2="274" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="204" y1="196" x2="274" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="274" y1="40" x2="344" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="274" y1="40" x2="344" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="274" y1="92" x2="344" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="274" y1="92" x2="344" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="274" y1="144" x2="344" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="274" y1="144" x2="344" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="274" y1="196" x2="344" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="274" y1="196" x2="344" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="40" x2="414" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="40" x2="414" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="92" x2="414" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="92" x2="414" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="144" x2="414" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="144" x2="414" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="196" x2="414" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="344" y1="196" x2="414" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="414" y1="40" x2="484" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="414" y1="40" x2="484" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="414" y1="92" x2="484" y2="40" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="414" y1="92" x2="484" y2="144" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="414" y1="144" x2="484" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="414" y1="144" x2="484" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="414" y1="196" x2="484" y2="92" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="414" y1="196" x2="484" y2="196" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="64" y1="40" x2="134" y2="144" strokeWidth="2.8" className="stroke-red-600 dark:stroke-red-400" />
            <text x="99" y="86" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">11</text>
            <line x1="134" y1="144" x2="204" y2="92" strokeWidth="2.8" className="stroke-red-600 dark:stroke-red-400" />
            <text x="169" y="112" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">10</text>
            <line x1="204" y1="92" x2="274" y2="144" strokeWidth="2.8" className="stroke-red-600 dark:stroke-red-400" />
            <text x="239" y="112" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">00</text>
            <line x1="274" y1="144" x2="344" y2="196" strokeWidth="2.8" className="stroke-red-600 dark:stroke-red-400" />
            <text x="309" y="164" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">01</text>
            <line x1="344" y1="196" x2="414" y2="92" strokeWidth="2.8" className="stroke-red-600 dark:stroke-red-400" />
            <text x="379" y="138" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">01</text>
            <line x1="414" y1="92" x2="484" y2="40" strokeWidth="2.8" className="stroke-red-600 dark:stroke-red-400" />
            <text x="449" y="60" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">11</text>
            <text x="30" y="44" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">00</text>
            <text x="30" y="96" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">01</text>
            <text x="30" y="148" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">10</text>
            <text x="30" y="200" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">11</text>
            <text x="64" y="238" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=0</text>
            <text x="134" y="238" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=1</text>
            <text x="204" y="238" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=2</text>
            <text x="274" y="238" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=3</text>
            <text x="344" y="238" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=4</text>
            <text x="414" y="238" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=5</text>
            <text x="484" y="238" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=6</text>
        </svg>
    );
}

export function Fig7_2_2() {
    return (
        <svg viewBox="0 0 540 200" className="w-full max-w-[540px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ターボ符号の符号器">
            <defs>
                <marker id="g722-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <text x="16" y="85" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">u</text>
            <rect x="130" y="14" width="120" height="38" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="37.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">RSC 符号器 1</text>
            <rect x="90" y="110" width="110" height="36" strokeWidth="1.4" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="145" y="132.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">インターリーバ</text>
            <rect x="250" y="110" width="120" height="36" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="310" y="132.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">RSC 符号器 2</text>
            <line x1="28" y1="80" x2="400" y2="80" strokeWidth="1.5" markerEnd="url(#g722-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="80" x2="50" y2="33" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="33" x2="130" y2="33" strokeWidth="1.5" markerEnd="url(#g722-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="80" x2="50" y2="128" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="128" x2="90" y2="128" strokeWidth="1.5" markerEnd="url(#g722-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="200" y1="128" x2="250" y2="128" strokeWidth="1.5" markerEnd="url(#g722-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="250" y1="33" x2="400" y2="33" strokeWidth="1.5" markerEnd="url(#g722-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="370" y1="128" x2="400" y2="128" strokeWidth="1.5" markerEnd="url(#g722-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="50" cy="80" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="408" y="84" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">組織部 u</text>
            <text x="408" y="37" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">パリティ p₁</text>
            <text x="408" y="132" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">パリティ p₂</text>
        </svg>
    );
}

export function Fig7_3_1() {
    return (
        <svg viewBox="0 0 360 300" className="w-full max-w-[360px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="エルミート曲線 y^2 + y = x^3 の F4 上の 8 点">
            <line x1="70" y1="245" x2="70" y2="59" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="70" y1="245" x2="256" y2="245" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="70" y="265" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="52" y="250" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <line x1="132" y1="245" x2="132" y2="59" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="70" y1="183" x2="256" y2="183" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="132" y="265" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="52" y="188" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="194" y1="245" x2="194" y2="59" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="70" y1="121" x2="256" y2="121" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="194" y="265" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ω</text>
            <text x="52" y="126" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ω</text>
            <line x1="256" y1="245" x2="256" y2="59" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="70" y1="59" x2="256" y2="59" strokeWidth="0.8" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="256" y="265" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ω²</text>
            <text x="52" y="64" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ω²</text>
            <circle cx="70" cy="245" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="70" cy="183" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="70" cy="121" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="70" cy="59" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="132" cy="245" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="132" cy="183" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="132" cy="121" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="132" cy="59" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="194" cy="245" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="194" cy="183" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="194" cy="121" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="194" cy="59" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="256" cy="245" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="256" cy="183" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="256" cy="121" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="256" cy="59" r="2.4" className="fill-slate-500 dark:fill-slate-400" />
            <circle cx="70" cy="245" r="6.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="70" cy="183" r="6.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="132" cy="121" r="6.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="132" cy="59" r="6.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="194" cy="121" r="6.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="194" cy="59" r="6.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="256" cy="121" r="6.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="256" cy="59" r="6.5" className="fill-red-600 dark:fill-red-400" />
            <text x="276" y="265" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x</text>
            <text x="52" y="39" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">y</text>
            <text x="190" y="285" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">赤い点が曲線上の点（全部で 8 個）</text>
        </svg>
    );
}
