// A-5 情報理論の図
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_1_1() {
    return (
        <svg viewBox="0 0 470 270" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="2 値エントロピー関数 h(p) のグラフ">
            <defs>
                <marker id="g111-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="220" x2="448" y2="220" strokeWidth="1.3" markerEnd="url(#g111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="220" x2="60" y2="16" strokeWidth="1.3" markerEnd="url(#g111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="450" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">p</text>
            <text x="50" y="20" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">h(p)</text>
            <line x1="60" y1="217" x2="60" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="152.5" y1="217" x2="152.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="152.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/4</text>
            <line x1="245" y1="217" x2="245" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="245" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <line x1="430" y1="217" x2="430" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="430" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="57" y1="130.9" x2="63" y2="130.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="134.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="57" y1="41.8" x2="63" y2="41.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="45.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <path d="M 60.2 218.9 L 61.4 213.5 L 62.6 209.1 L 63.9 205 L 65.1 201.3 L 66.3 197.7 L 67.6 194.3 L 68.8 191.1 L 70 188 L 71.3 184.9 L 72.5 182 L 73.7 179.2 L 75 176.5 L 76.2 173.8 L 77.4 171.2 L 78.7 168.6 L 79.9 166.1 L 81.1 163.7 L 82.4 161.3 L 83.6 159 L 84.8 156.7 L 86.1 154.5 L 87.3 152.3 L 88.5 150.2 L 89.8 148.1 L 91 146 L 92.2 144 L 93.5 142 L 94.7 140 L 95.9 138.1 L 97.1 136.2 L 98.4 134.3 L 99.6 132.5 L 100.8 130.7 L 102.1 128.9 L 103.3 127.2 L 104.5 125.5 L 105.8 123.8 L 107 122.1 L 108.2 120.5 L 109.5 118.9 L 110.7 117.3 L 111.9 115.7 L 113.2 114.2 L 114.4 112.7 L 115.6 111.2 L 116.9 109.7 L 118.1 108.3 L 119.3 106.8 L 120.6 105.4 L 121.8 104 L 123 102.7 L 124.3 101.3 L 125.5 100 L 126.7 98.7 L 128 97.4 L 129.2 96.1 L 130.4 94.9 L 131.6 93.7 L 132.9 92.5 L 134.1 91.3 L 135.3 90.1 L 136.6 88.9 L 137.8 87.8 L 139 86.7 L 140.3 85.6 L 141.5 84.5 L 142.7 83.4 L 144 82.3 L 145.2 81.3 L 146.4 80.3 L 147.7 79.3 L 148.9 78.3 L 150.1 77.3 L 151.4 76.3 L 152.6 75.4 L 153.8 74.4 L 155.1 73.5 L 156.3 72.6 L 157.5 71.7 L 158.8 70.9 L 160 70 L 161.2 69.2 L 162.4 68.3 L 163.7 67.5 L 164.9 66.7 L 166.1 65.9 L 167.4 65.2 L 168.6 64.4 L 169.8 63.7 L 171.1 62.9 L 172.3 62.2 L 173.5 61.5 L 174.8 60.8 L 176 60.1 L 177.2 59.5 L 178.5 58.8 L 179.7 58.2 L 180.9 57.6 L 182.2 56.9 L 183.4 56.3 L 184.6 55.8 L 185.9 55.2 L 187.1 54.6 L 188.3 54.1 L 189.6 53.5 L 190.8 53 L 192 52.5 L 193.3 52 L 194.5 51.5 L 195.7 51.1 L 196.9 50.6 L 198.2 50.1 L 199.4 49.7 L 200.6 49.3 L 201.9 48.9 L 203.1 48.5 L 204.3 48.1 L 205.6 47.7 L 206.8 47.3 L 208 47 L 209.3 46.6 L 210.5 46.3 L 211.7 46 L 213 45.7 L 214.2 45.4 L 215.4 45.1 L 216.7 44.8 L 217.9 44.6 L 219.1 44.3 L 220.4 44.1 L 221.6 43.9 L 222.8 43.7 L 224.1 43.5 L 225.3 43.3 L 226.5 43.1 L 227.8 42.9 L 229 42.8 L 230.2 42.6 L 231.4 42.5 L 232.7 42.4 L 233.9 42.3 L 235.1 42.2 L 236.4 42.1 L 237.6 42 L 238.8 42 L 240.1 41.9 L 241.3 41.9 L 242.5 41.8 L 243.8 41.8 L 245 41.8 L 246.2 41.8 L 247.5 41.8 L 248.7 41.9 L 249.9 41.9 L 251.2 42 L 252.4 42 L 253.6 42.1 L 254.9 42.2 L 256.1 42.3 L 257.3 42.4 L 258.6 42.5 L 259.8 42.6 L 261 42.8 L 262.2 42.9 L 263.5 43.1 L 264.7 43.3 L 265.9 43.5 L 267.2 43.7 L 268.4 43.9 L 269.6 44.1 L 270.9 44.3 L 272.1 44.6 L 273.3 44.8 L 274.6 45.1 L 275.8 45.4 L 277 45.7 L 278.3 46 L 279.5 46.3 L 280.7 46.6 L 282 47 L 283.2 47.3 L 284.4 47.7 L 285.7 48.1 L 286.9 48.5 L 288.1 48.9 L 289.4 49.3 L 290.6 49.7 L 291.8 50.1 L 293.1 50.6 L 294.3 51.1 L 295.5 51.5 L 296.7 52 L 298 52.5 L 299.2 53 L 300.4 53.5 L 301.7 54.1 L 302.9 54.6 L 304.1 55.2 L 305.4 55.8 L 306.6 56.3 L 307.8 56.9 L 309.1 57.6 L 310.3 58.2 L 311.5 58.8 L 312.8 59.5 L 314 60.1 L 315.2 60.8 L 316.5 61.5 L 317.7 62.2 L 318.9 62.9 L 320.2 63.7 L 321.4 64.4 L 322.6 65.2 L 323.9 65.9 L 325.1 66.7 L 326.3 67.5 L 327.6 68.3 L 328.8 69.2 L 330 70 L 331.2 70.9 L 332.5 71.7 L 333.7 72.6 L 334.9 73.5 L 336.2 74.4 L 337.4 75.4 L 338.6 76.3 L 339.9 77.3 L 341.1 78.3 L 342.3 79.3 L 343.6 80.3 L 344.8 81.3 L 346 82.3 L 347.3 83.4 L 348.5 84.5 L 349.7 85.6 L 351 86.7 L 352.2 87.8 L 353.4 88.9 L 354.7 90.1 L 355.9 91.3 L 357.1 92.5 L 358.4 93.7 L 359.6 94.9 L 360.8 96.1 L 362 97.4 L 363.3 98.7 L 364.5 100 L 365.7 101.3 L 367 102.7 L 368.2 104 L 369.4 105.4 L 370.7 106.8 L 371.9 108.3 L 373.1 109.7 L 374.4 111.2 L 375.6 112.7 L 376.8 114.2 L 378.1 115.7 L 379.3 117.3 L 380.5 118.9 L 381.8 120.5 L 383 122.1 L 384.2 123.8 L 385.5 125.5 L 386.7 127.2 L 387.9 128.9 L 389.2 130.7 L 390.4 132.5 L 391.6 134.3 L 392.9 136.2 L 394.1 138.1 L 395.3 140 L 396.5 142 L 397.8 144 L 399 146 L 400.2 148.1 L 401.5 150.2 L 402.7 152.3 L 403.9 154.5 L 405.2 156.7 L 406.4 159 L 407.6 161.3 L 408.9 163.7 L 410.1 166.1 L 411.3 168.6 L 412.6 171.2 L 413.8 173.8 L 415 176.5 L 416.3 179.2 L 417.5 182 L 418.7 184.9 L 420 188 L 421.2 191.1 L 422.4 194.3 L 423.7 197.7 L 424.9 201.3 L 426.1 205 L 427.4 209.1 L 428.6 213.5 L 429.8 218.9" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="152.5" y1="220" x2="152.5" y2="75.4" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="75.4" x2="152.5" y2="75.4" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="152.5" cy="75.4" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="245" y1="220" x2="245" y2="41.8" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="41.8" x2="245" y2="41.8" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="245" cy="41.8" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="255" y="33.8" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">h(1/2) = 1</text>
            <text x="144.5" y="63.4" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">h(1/4) ≈ 0.811</text>
        </svg>
    );
}

export function Fig1_2_1() {
    return (
        <svg viewBox="0 0 470 282" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="エントロピーと相互情報量の関係">
            <circle cx="160" cy="125" r="98" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="292" cy="125" r="98" strokeWidth="2" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="98" y="30" fontSize="17" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">H(X)</text>
            <text x="354" y="30" fontSize="17" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-amber-600 dark:fill-amber-400">H(Y)</text>
            <text x="120" y="119" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">H(X|Y)</text>
            <text x="120" y="139" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.5</text>
            <text x="226" y="119" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">I(X;Y)</text>
            <text x="226" y="139" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.311</text>
            <text x="332" y="119" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">H(Y|X)</text>
            <text x="332" y="139" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.689</text>
            <line x1="62" y1="244" x2="390" y2="244" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="238" x2="62" y2="245" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="390" y1="238" x2="390" y2="245" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="226" y="264" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">H(X, Y) = 1.5</text>
        </svg>
    );
}

export function Fig1_3_1() {
    return (
        <svg viewBox="0 0 470 215" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="マルコフ連鎖 X→Y→Z と相互情報量">
            <defs>
                <marker id="g131-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <rect x="46" y="24" width="48" height="42" strokeWidth="1.5" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="70" y="52" fontSize="20" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">X</text>
            <rect x="211" y="24" width="48" height="42" strokeWidth="1.5" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="235" y="52" fontSize="20" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">Y</text>
            <rect x="376" y="24" width="48" height="42" strokeWidth="1.5" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="400" y="52" fontSize="20" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">Z</text>
            <line x1="96" y1="45" x2="208" y2="45" strokeWidth="1.6" markerEnd="url(#g131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="152.5" y="36" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">雑音 N</text>
            <text x="152.5" y="62" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">P(N=1)=0.1</text>
            <line x1="261" y1="45" x2="373" y2="45" strokeWidth="1.6" markerEnd="url(#g131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="317.5" y="36" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">雑音 N</text>
            <text x="317.5" y="62" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">P(N=1)=0.1</text>
            <text x="40" y="112" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">I(X;Y)</text>
            <text x="40" y="156" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">I(X;Z)</text>
            <rect x="100" y="94" width="116.8" height="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="224.8" y="113" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.531</text>
            <rect x="100" y="138" width="70.4" height="28" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="178.4" y="157" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.320</text>
            <text x="235" y="200" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">相互情報量（ビット）。雑音が 2 回加わると 0.531 から 0.320 に減る</text>
        </svg>
    );
}

export function Fig1_4_1() {
    return (
        <svg viewBox="0 0 470 270" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="分散 1 の 3 つの密度">
            <defs>
                <marker id="g141-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="40" y1="220" x2="454" y2="220" strokeWidth="1.3" markerEnd="url(#g141-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="240" y1="220" x2="240" y2="18" strokeWidth="1.3" markerEnd="url(#g141-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="456" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <line x1="115" y1="217" x2="115" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="115" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-2</text>
            <line x1="177.5" y1="217" x2="177.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="177.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-1</text>
            <line x1="302.5" y1="217" x2="302.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="302.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="365" y1="217" x2="365" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="365" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="240" y1="217" x2="240" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="240" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <path d="M 40 219.4 L 42 219.4 L 44 219.3 L 46 219.2 L 48 219.1 L 50 219 L 52 218.9 L 54 218.8 L 56 218.7 L 58 218.6 L 60 218.5 L 62 218.3 L 64 218.1 L 66 218 L 68 217.8 L 70 217.6 L 72 217.4 L 74 217.1 L 76 216.9 L 78 216.6 L 80 216.3 L 82 216 L 84 215.7 L 86 215.3 L 88 214.9 L 90 214.5 L 92 214.1 L 94 213.6 L 96 213.1 L 98 212.6 L 100 212 L 102 211.5 L 104 210.8 L 106 210.2 L 108 209.5 L 110 208.8 L 112 208 L 114 207.2 L 116 206.3 L 118 205.5 L 120 204.5 L 122 203.6 L 124 202.5 L 126 201.5 L 128 200.4 L 130 199.2 L 132 198 L 134 196.8 L 136 195.5 L 138 194.2 L 140 192.8 L 142 191.4 L 144 190 L 146 188.5 L 148 186.9 L 150 185.3 L 152 183.7 L 154 182.1 L 156 180.4 L 158 178.7 L 160 176.9 L 162 175.1 L 164 173.3 L 166 171.5 L 168 169.7 L 170 167.8 L 172 165.9 L 174 164 L 176 162.1 L 178 160.2 L 180 158.3 L 182 156.5 L 184 154.6 L 186 152.7 L 188 150.9 L 190 149 L 192 147.2 L 194 145.4 L 196 143.7 L 198 142 L 200 140.4 L 202 138.8 L 204 137.2 L 206 135.7 L 208 134.3 L 210 132.9 L 212 131.6 L 214 130.4 L 216 129.2 L 218 128.1 L 220 127.1 L 222 126.2 L 224 125.4 L 226 124.7 L 228 124 L 230 123.5 L 232 123.1 L 234 122.7 L 236 122.5 L 238 122.3 L 240 122.3 L 242 122.3 L 244 122.5 L 246 122.7 L 248 123.1 L 250 123.5 L 252 124 L 254 124.7 L 256 125.4 L 258 126.2 L 260 127.1 L 262 128.1 L 264 129.2 L 266 130.4 L 268 131.6 L 270 132.9 L 272 134.3 L 274 135.7 L 276 137.2 L 278 138.8 L 280 140.4 L 282 142 L 284 143.7 L 286 145.4 L 288 147.2 L 290 149 L 292 150.9 L 294 152.7 L 296 154.6 L 298 156.5 L 300 158.3 L 302 160.2 L 304 162.1 L 306 164 L 308 165.9 L 310 167.8 L 312 169.7 L 314 171.5 L 316 173.3 L 318 175.1 L 320 176.9 L 322 178.7 L 324 180.4 L 326 182.1 L 328 183.7 L 330 185.3 L 332 186.9 L 334 188.5 L 336 190 L 338 191.4 L 340 192.8 L 342 194.2 L 344 195.5 L 346 196.8 L 348 198 L 350 199.2 L 352 200.4 L 354 201.5 L 356 202.5 L 358 203.6 L 360 204.5 L 362 205.5 L 364 206.3 L 366 207.2 L 368 208 L 370 208.8 L 372 209.5 L 374 210.2 L 376 210.8 L 378 211.5 L 380 212 L 382 212.6 L 384 213.1 L 386 213.6 L 388 214.1 L 390 214.5 L 392 214.9 L 394 215.3 L 396 215.7 L 398 216 L 400 216.3 L 402 216.6 L 404 216.9 L 406 217.1 L 408 217.4 L 410 217.6 L 412 217.8 L 414 218 L 416 218.1 L 418 218.3 L 420 218.5 L 422 218.6 L 424 218.7 L 426 218.8 L 428 218.9 L 430 219 L 432 219.1 L 434 219.2 L 436 219.3 L 438 219.4 L 440 219.4" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 40 218.1 L 41 218.1 L 42 218 L 43 218 L 44 217.9 L 45 217.9 L 46 217.9 L 47 217.8 L 48 217.8 L 49 217.7 L 50 217.6 L 51 217.6 L 52 217.5 L 53 217.5 L 54 217.4 L 55 217.4 L 56 217.3 L 57 217.2 L 58 217.2 L 59 217.1 L 60 217.1 L 61 217 L 62 216.9 L 63 216.8 L 64 216.8 L 65 216.7 L 66 216.6 L 67 216.5 L 68 216.5 L 69 216.4 L 70 216.3 L 71 216.2 L 72 216.1 L 73 216 L 74 216 L 75 215.9 L 76 215.8 L 77 215.7 L 78 215.6 L 79 215.5 L 80 215.4 L 81 215.3 L 82 215.1 L 83 215 L 84 214.9 L 85 214.8 L 86 214.7 L 87 214.6 L 88 214.4 L 89 214.3 L 90 214.2 L 91 214.1 L 92 213.9 L 93 213.8 L 94 213.6 L 95 213.5 L 96 213.3 L 97 213.2 L 98 213 L 99 212.9 L 100 212.7 L 101 212.5 L 102 212.4 L 103 212.2 L 104 212 L 105 211.8 L 106 211.6 L 107 211.5 L 108 211.3 L 109 211.1 L 110 210.9 L 111 210.6 L 112 210.4 L 113 210.2 L 114 210 L 115 209.8 L 116 209.5 L 117 209.3 L 118 209 L 119 208.8 L 120 208.5 L 121 208.3 L 122 208 L 123 207.7 L 124 207.4 L 125 207.2 L 126 206.9 L 127 206.6 L 128 206.3 L 129 205.9 L 130 205.6 L 131 205.3 L 132 205 L 133 204.6 L 134 204.3 L 135 203.9 L 136 203.5 L 137 203.2 L 138 202.8 L 139 202.4 L 140 202 L 141 201.6 L 142 201.1 L 143 200.7 L 144 200.3 L 145 199.8 L 146 199.4 L 147 198.9 L 148 198.4 L 149 197.9 L 150 197.4 L 151 196.9 L 152 196.3 L 153 195.8 L 154 195.3 L 155 194.7 L 156 194.1 L 157 193.5 L 158 192.9 L 159 192.3 L 160 191.7 L 161 191 L 162 190.3 L 163 189.7 L 164 189 L 165 188.3 L 166 187.5 L 167 186.8 L 168 186 L 169 185.3 L 170 184.5 L 171 183.6 L 172 182.8 L 173 182 L 174 181.1 L 175 180.2 L 176 179.3 L 177 178.4 L 178 177.4 L 179 176.4 L 180 175.4 L 181 174.4 L 182 173.4 L 183 172.3 L 184 171.2 L 185 170.1 L 186 169 L 187 167.8 L 188 166.6 L 189 165.4 L 190 164.1 L 191 162.8 L 192 161.5 L 193 160.2 L 194 158.8 L 195 157.4 L 196 156 L 197 154.5 L 198 153 L 199 151.5 L 200 149.9 L 201 148.3 L 202 146.7 L 203 145 L 204 143.3 L 205 141.5 L 206 139.7 L 207 137.9 L 208 136 L 209 134.1 L 210 132.1 L 211 130.1 L 212 128.1 L 213 126 L 214 123.8 L 215 121.6 L 216 119.4 L 217 117 L 218 114.7 L 219 112.3 L 220 109.8 L 221 107.3 L 222 104.7 L 223 102.1 L 224 99.4 L 225 96.6 L 226 93.8 L 227 90.9 L 228 88 L 229 84.9 L 230 81.8 L 231 78.7 L 232 75.4 L 233 72.1 L 234 68.8 L 235 65.3 L 236 61.8 L 237 58.1 L 238 54.4 L 239 50.6 L 240 46.8 L 241 50.6 L 242 54.4 L 243 58.1 L 244 61.8 L 245 65.3 L 246 68.8 L 247 72.1 L 248 75.4 L 249 78.7 L 250 81.8 L 251 84.9 L 252 88 L 253 90.9 L 254 93.8 L 255 96.6 L 256 99.4 L 257 102.1 L 258 104.7 L 259 107.3 L 260 109.8 L 261 112.3 L 262 114.7 L 263 117 L 264 119.4 L 265 121.6 L 266 123.8 L 267 126 L 268 128.1 L 269 130.1 L 270 132.1 L 271 134.1 L 272 136 L 273 137.9 L 274 139.7 L 275 141.5 L 276 143.3 L 277 145 L 278 146.7 L 279 148.3 L 280 149.9 L 281 151.5 L 282 153 L 283 154.5 L 284 156 L 285 157.4 L 286 158.8 L 287 160.2 L 288 161.5 L 289 162.8 L 290 164.1 L 291 165.4 L 292 166.6 L 293 167.8 L 294 169 L 295 170.1 L 296 171.2 L 297 172.3 L 298 173.4 L 299 174.4 L 300 175.4 L 301 176.4 L 302 177.4 L 303 178.4 L 304 179.3 L 305 180.2 L 306 181.1 L 307 182 L 308 182.8 L 309 183.6 L 310 184.5 L 311 185.3 L 312 186 L 313 186.8 L 314 187.5 L 315 188.3 L 316 189 L 317 189.7 L 318 190.3 L 319 191 L 320 191.7 L 321 192.3 L 322 192.9 L 323 193.5 L 324 194.1 L 325 194.7 L 326 195.3 L 327 195.8 L 328 196.3 L 329 196.9 L 330 197.4 L 331 197.9 L 332 198.4 L 333 198.9 L 334 199.4 L 335 199.8 L 336 200.3 L 337 200.7 L 338 201.1 L 339 201.6 L 340 202 L 341 202.4 L 342 202.8 L 343 203.2 L 344 203.5 L 345 203.9 L 346 204.3 L 347 204.6 L 348 205 L 349 205.3 L 350 205.6 L 351 205.9 L 352 206.3 L 353 206.6 L 354 206.9 L 355 207.2 L 356 207.4 L 357 207.7 L 358 208 L 359 208.3 L 360 208.5 L 361 208.8 L 362 209 L 363 209.3 L 364 209.5 L 365 209.8 L 366 210 L 367 210.2 L 368 210.4 L 369 210.6 L 370 210.9 L 371 211.1 L 372 211.3 L 373 211.5 L 374 211.6 L 375 211.8 L 376 212 L 377 212.2 L 378 212.4 L 379 212.5 L 380 212.7 L 381 212.9 L 382 213 L 383 213.2 L 384 213.3 L 385 213.5 L 386 213.6 L 387 213.8 L 388 213.9 L 389 214.1 L 390 214.2 L 391 214.3 L 392 214.4 L 393 214.6 L 394 214.7 L 395 214.8 L 396 214.9 L 397 215 L 398 215.1 L 399 215.3 L 400 215.4 L 401 215.5 L 402 215.6 L 403 215.7 L 404 215.8 L 405 215.9 L 406 216 L 407 216 L 408 216.1 L 409 216.2 L 410 216.3 L 411 216.4 L 412 216.5 L 413 216.5 L 414 216.6 L 415 216.7 L 416 216.8 L 417 216.8 L 418 216.9 L 419 217 L 420 217.1 L 421 217.1 L 422 217.2 L 423 217.2 L 424 217.3 L 425 217.4 L 426 217.4 L 427 217.5 L 428 217.5 L 429 217.6 L 430 217.6 L 431 217.7 L 432 217.8 L 433 217.8 L 434 217.9 L 435 217.9 L 436 217.9 L 437 218 L 438 218 L 439 218.1 L 440 218.1" strokeWidth="2.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 131.7 220 L 131.7 149.3 L 348.3 149.3 L 348.3 220" strokeWidth="2.4" fill="none" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="240" y1="220" x2="240" y2="24" strokeWidth="0.8" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="46.3" y="48.5" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">ラプラス分布  h ≈ 1.347</text>
            <text x="46.3" y="68.1" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">正規分布  h ≈ 1.419</text>
            <text x="46.3" y="87.7" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">一様分布  h ≈ 1.242</text>
        </svg>
    );
}

export function Fig2_1_1() {
    return (
        <svg viewBox="0 0 470 250" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="全系列の集合と典型集合">
            <rect x="24" y="36" width="422" height="188" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="235" y="28" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">全系列の集合（2¹⁰⁰⁰ 通り）</text>
            <ellipse cx="235" cy="134" rx="96" ry="52" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="235" y="120" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">典型集合</text>
            <text x="235" y="140" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">個数 ≤ 2⁹¹¹</text>
            <text x="235" y="160" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">確率 ≥ 0.95</text>
            <text x="70" y="200" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">典型でない系列</text>
            <text x="70" y="216" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">確率 ≤ 0.05</text>
            <text x="432" y="200" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">個数の比 ≤ 2⁻⁸⁹</text>
        </svg>
    );
}

export function Fig2_2_1() {
    return (
        <svg viewBox="0 0 440 318" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="語頭符号 0, 10, 110, 111 の符号木">
            <line x1="160" y1="30" x2="70" y2="105" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="103" y="65.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="160" y1="30" x2="250" y2="105" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="217" y="65.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <line x1="250" y1="105" x2="190" y2="180" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="208" y="140.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="250" y1="105" x2="310" y2="180" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="292" y="140.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <line x1="310" y1="180" x2="260" y2="252" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="273" y="214" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="310" y1="180" x2="360" y2="252" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="347" y="214" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <circle cx="160" cy="30" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="250" cy="105" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="310" cy="180" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <rect x="44" y="101" width="52" height="30" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="70" y="121" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a  1/2</text>
            <text x="70" y="147" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <rect x="164" y="176" width="52" height="30" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="196" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b  1/4</text>
            <text x="190" y="222" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">10</text>
            <rect x="234" y="248" width="52" height="30" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="260" y="268" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c  1/8</text>
            <text x="260" y="294" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">110</text>
            <rect x="334" y="248" width="52" height="30" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="360" y="268" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">d  1/8</text>
            <text x="360" y="294" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">111</text>
            <text x="300" y="36" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">符号語は葉だけ</text>
        </svg>
    );
}

export function Fig2_3_1() {
    return (
        <svg viewBox="0 0 470 300" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ハフマン符号の構成">
            <line x1="150" y1="30" x2="70" y2="105" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="98" y="65.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="150" y1="30" x2="240" y2="105" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="207" y="65.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <line x1="240" y1="105" x2="190" y2="180" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="203" y="140.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="240" y1="105" x2="300" y2="180" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="282" y="140.5" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <line x1="300" y1="180" x2="260" y2="252" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="268" y="214" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="300" y1="180" x2="350" y2="252" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="337" y="214" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <circle cx="150" cy="30" r="14" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="150" cy="30" r="14" strokeWidth="1.5" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="150" y="35" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="240" cy="105" r="14" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="240" cy="105" r="14" strokeWidth="1.5" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="240" y="110" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.6</text>
            <circle cx="300" cy="180" r="14" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="300" cy="180" r="14" strokeWidth="1.5" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="300" y="185" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0.3</text>
            <rect x="42" y="101" width="56" height="30" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="70" y="121" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a  0.4</text>
            <text x="70" y="147" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <rect x="162" y="176" width="56" height="30" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="196" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b  0.3</text>
            <text x="190" y="222" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">10</text>
            <rect x="232" y="248" width="56" height="30" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="260" y="268" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c  0.2</text>
            <text x="260" y="294" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">110</text>
            <rect x="322" y="248" width="56" height="30" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="350" y="268" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">d  0.1</text>
            <text x="350" y="294" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">111</text>
            <text x="14" y="205" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">併合の順</text>
            <text x="14" y="224" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">① c + d → 0.3</text>
            <text x="14" y="243" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">② b + (cd) → 0.6</text>
            <text x="14" y="262" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">③ a + (bcd) → 1</text>
        </svg>
    );
}

export function Fig2_4_1() {
    return (
        <svg viewBox="0 0 480 330" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="算術符号の区間の絞り込み">
            <rect x="30" y="40" width="315" height="26" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="187.5" y="58" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a</text>
            <rect x="345" y="40" width="105" height="26" strokeWidth="1.4" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="397.5" y="58" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b</text>
            <text x="30" y="32" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">区間 [0, 1) を分割</text>
            <rect x="30" y="98" width="236.2" height="26" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="148.1" y="116" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a</text>
            <rect x="266.2" y="98" width="78.8" height="26" strokeWidth="1.4" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="305.6" y="116" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b</text>
            <text x="30" y="90" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1 文字目 a の区間を分割</text>
            <rect x="266.2" y="156" width="59.1" height="26" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="295.8" y="174" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a</text>
            <rect x="325.3" y="156" width="19.7" height="26" strokeWidth="1.4" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="30" y="148" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2 文字目 b の区間を分割</text>
            <line x1="345" y1="66" x2="345" y2="90" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="345" y1="124" x2="345" y2="148" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="266.2" y1="124" x2="266.2" y2="148" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="266.2" y1="182" x2="266.2" y2="214" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="325.3" y1="182" x2="325.3" y2="214" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="266.2" y="214" width="59.1" height="26" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="30" y="206" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3 文字目 a: 系列 aba の区間</text>
            <text x="262.2" y="232" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">9/16</text>
            <text x="329.3" y="232" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">45/64</text>
            <rect x="292.5" y="258" width="26.2" height="12" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="288.5" y="268" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">5/8</text>
            <text x="322.8" y="268" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">11/16</text>
            <text x="305.6" y="298" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">符号語 1010 の区間</text>
        </svg>
    );
}

export function Fig3_1_1() {
    return (
        <svg viewBox="0 0 480 250" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="BSC と BEC の遷移図">
            <defs>
                <marker id="g311-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="g311-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="120" y="28" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">BSC(p)</text>
            <text x="365" y="28" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">BEC(α)</text>
            <line x1="59" y1="80" x2="180" y2="80" strokeWidth="1.6" markerEnd="url(#g311-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="59" y1="190" x2="180" y2="190" strokeWidth="1.6" markerEnd="url(#g311-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="57.1" y1="85.6" x2="182.1" y2="183.8" strokeWidth="1.6" markerEnd="url(#g311-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="57.1" y1="184.4" x2="182.1" y2="86.2" strokeWidth="1.6" markerEnd="url(#g311-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="120" y="72" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">1 − p</text>
            <text x="120" y="207" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">1 − p</text>
            <text x="68" y="118" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">p</text>
            <text x="68" y="156" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">p</text>
            <circle cx="50" cy="80" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="50" y="85" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <circle cx="50" cy="190" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="50" y="195" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="190" cy="80" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="85" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <circle cx="190" cy="190" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="195" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="299" y1="70" x2="430" y2="70" strokeWidth="1.6" markerEnd="url(#g311-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="299" y1="200" x2="430" y2="200" strokeWidth="1.6" markerEnd="url(#g311-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="298.3" y1="73.6" x2="430.8" y2="131" strokeWidth="1.6" markerEnd="url(#g311-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="298.3" y1="196.4" x2="430.8" y2="139" strokeWidth="1.6" markerEnd="url(#g311-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="365" y="62" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">1 − α</text>
            <text x="365" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">1 − α</text>
            <text x="380" y="94" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">α</text>
            <text x="380" y="182" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">α</text>
            <circle cx="290" cy="70" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="290" y="75" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <circle cx="290" cy="200" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="290" y="205" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="440" cy="70" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="440" y="75" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <circle cx="440" cy="135" r="14" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="440" y="140" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">e</text>
            <circle cx="440" cy="200" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="440" y="205" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
        </svg>
    );
}

export function Fig3_2_1() {
    return (
        <svg viewBox="0 0 470 270" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="BSC と BEC の容量">
            <defs>
                <marker id="g321-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="220" x2="448" y2="220" strokeWidth="1.3" markerEnd="url(#g321-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="220" x2="60" y2="16" strokeWidth="1.3" markerEnd="url(#g321-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="50" y="20" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">C</text>
            <text x="430" y="256" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">p, α</text>
            <line x1="60" y1="217" x2="60" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="245" y1="217" x2="245" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="245" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <line x1="430" y1="217" x2="430" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="430" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="57" y1="41.8" x2="63" y2="41.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="45.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <path d="M 60.2 42.9 L 61.1 47.1 L 62 50.6 L 63 53.8 L 63.9 56.8 L 64.8 59.6 L 65.7 62.4 L 66.7 65 L 67.6 67.5 L 68.5 69.9 L 69.4 72.3 L 70.3 74.6 L 71.3 76.9 L 72.2 79.1 L 73.1 81.2 L 74 83.3 L 75 85.4 L 75.9 87.4 L 76.8 89.4 L 77.7 91.3 L 78.7 93.2 L 79.6 95.1 L 80.5 96.9 L 81.4 98.7 L 82.4 100.5 L 83.3 102.2 L 84.2 103.9 L 85.1 105.6 L 86.1 107.3 L 87 108.9 L 87.9 110.6 L 88.8 112.2 L 89.8 113.7 L 90.7 115.3 L 91.6 116.8 L 92.5 118.3 L 93.5 119.8 L 94.4 121.3 L 95.3 122.8 L 96.2 124.2 L 97.1 125.6 L 98.1 127 L 99 128.4 L 99.9 129.8 L 100.8 131.1 L 101.8 132.4 L 102.7 133.8 L 103.6 135.1 L 104.5 136.3 L 105.5 137.6 L 106.4 138.9 L 107.3 140.1 L 108.2 141.3 L 109.2 142.5 L 110.1 143.7 L 111 144.9 L 111.9 146.1 L 112.9 147.2 L 113.8 148.4 L 114.7 149.5 L 115.6 150.6 L 116.6 151.7 L 117.5 152.8 L 118.4 153.9 L 119.3 155 L 120.2 156 L 121.2 157.1 L 122.1 158.1 L 123 159.1 L 123.9 160.2 L 124.9 161.2 L 125.8 162.1 L 126.7 163.1 L 127.6 164.1 L 128.6 165 L 129.5 166 L 130.4 166.9 L 131.3 167.8 L 132.3 168.8 L 133.2 169.7 L 134.1 170.6 L 135 171.4 L 136 172.3 L 136.9 173.2 L 137.8 174 L 138.7 174.9 L 139.7 175.7 L 140.6 176.5 L 141.5 177.4 L 142.4 178.2 L 143.4 179 L 144.3 179.8 L 145.2 180.5 L 146.1 181.3 L 147 182.1 L 148 182.8 L 148.9 183.6 L 149.8 184.3 L 150.7 185 L 151.7 185.7 L 152.6 186.4 L 153.5 187.1 L 154.4 187.8 L 155.4 188.5 L 156.3 189.2 L 157.2 189.9 L 158.1 190.5 L 159.1 191.2 L 160 191.8 L 160.9 192.4 L 161.8 193.1 L 162.8 193.7 L 163.7 194.3 L 164.6 194.9 L 165.5 195.5 L 166.5 196.1 L 167.4 196.7 L 168.3 197.2 L 169.2 197.8 L 170.1 198.3 L 171.1 198.9 L 172 199.4 L 172.9 200 L 173.8 200.5 L 174.8 201 L 175.7 201.5 L 176.6 202 L 177.5 202.5 L 178.5 203 L 179.4 203.5 L 180.3 203.9 L 181.2 204.4 L 182.2 204.9 L 183.1 205.3 L 184 205.8 L 184.9 206.2 L 185.9 206.6 L 186.8 207.1 L 187.7 207.5 L 188.6 207.9 L 189.6 208.3 L 190.5 208.7 L 191.4 209.1 L 192.3 209.4 L 193.3 209.8 L 194.2 210.2 L 195.1 210.5 L 196 210.9 L 196.9 211.2 L 197.9 211.6 L 198.8 211.9 L 199.7 212.2 L 200.6 212.5 L 201.6 212.8 L 202.5 213.2 L 203.4 213.5 L 204.3 213.7 L 205.3 214 L 206.2 214.3 L 207.1 214.6 L 208 214.8 L 209 215.1 L 209.9 215.3 L 210.8 215.6 L 211.7 215.8 L 212.7 216.1 L 213.6 216.3 L 214.5 216.5 L 215.4 216.7 L 216.4 216.9 L 217.3 217.1 L 218.2 217.3 L 219.1 217.5 L 220 217.7 L 221 217.8 L 221.9 218 L 222.8 218.1 L 223.7 218.3 L 224.7 218.4 L 225.6 218.6 L 226.5 218.7 L 227.4 218.8 L 228.4 219 L 229.3 219.1 L 230.2 219.2 L 231.1 219.3 L 232.1 219.4 L 233 219.5 L 233.9 219.5 L 234.8 219.6 L 235.8 219.7 L 236.7 219.7 L 237.6 219.8 L 238.5 219.8 L 239.5 219.9 L 240.4 219.9 L 241.3 219.9 L 242.2 220 L 243.2 220 L 244.1 220 L 245 220 L 245.9 220 L 246.8 220 L 247.8 220 L 248.7 219.9 L 249.6 219.9 L 250.5 219.9 L 251.5 219.8 L 252.4 219.8 L 253.3 219.7 L 254.2 219.7 L 255.2 219.6 L 256.1 219.5 L 257 219.5 L 257.9 219.4 L 258.9 219.3 L 259.8 219.2 L 260.7 219.1 L 261.6 219 L 262.6 218.8 L 263.5 218.7 L 264.4 218.6 L 265.3 218.4 L 266.3 218.3 L 267.2 218.1 L 268.1 218 L 269 217.8 L 270 217.7 L 270.9 217.5 L 271.8 217.3 L 272.7 217.1 L 273.6 216.9 L 274.6 216.7 L 275.5 216.5 L 276.4 216.3 L 277.3 216.1 L 278.3 215.8 L 279.2 215.6 L 280.1 215.3 L 281 215.1 L 282 214.8 L 282.9 214.6 L 283.8 214.3 L 284.7 214 L 285.7 213.7 L 286.6 213.5 L 287.5 213.2 L 288.4 212.8 L 289.4 212.5 L 290.3 212.2 L 291.2 211.9 L 292.1 211.6 L 293.1 211.2 L 294 210.9 L 294.9 210.5 L 295.8 210.2 L 296.7 209.8 L 297.7 209.4 L 298.6 209.1 L 299.5 208.7 L 300.4 208.3 L 301.4 207.9 L 302.3 207.5 L 303.2 207.1 L 304.1 206.6 L 305.1 206.2 L 306 205.8 L 306.9 205.3 L 307.8 204.9 L 308.8 204.4 L 309.7 203.9 L 310.6 203.5 L 311.5 203 L 312.5 202.5 L 313.4 202 L 314.3 201.5 L 315.2 201 L 316.2 200.5 L 317.1 200 L 318 199.4 L 318.9 198.9 L 319.9 198.3 L 320.8 197.8 L 321.7 197.2 L 322.6 196.7 L 323.5 196.1 L 324.5 195.5 L 325.4 194.9 L 326.3 194.3 L 327.2 193.7 L 328.2 193.1 L 329.1 192.4 L 330 191.8 L 330.9 191.2 L 331.9 190.5 L 332.8 189.9 L 333.7 189.2 L 334.6 188.5 L 335.6 187.8 L 336.5 187.1 L 337.4 186.4 L 338.3 185.7 L 339.3 185 L 340.2 184.3 L 341.1 183.6 L 342 182.8 L 343 182.1 L 343.9 181.3 L 344.8 180.5 L 345.7 179.8 L 346.6 179 L 347.6 178.2 L 348.5 177.4 L 349.4 176.5 L 350.3 175.7 L 351.3 174.9 L 352.2 174 L 353.1 173.2 L 354 172.3 L 355 171.4 L 355.9 170.6 L 356.8 169.7 L 357.7 168.8 L 358.7 167.8 L 359.6 166.9 L 360.5 166 L 361.4 165 L 362.4 164.1 L 363.3 163.1 L 364.2 162.1 L 365.1 161.2 L 366.1 160.2 L 367 159.1 L 367.9 158.1 L 368.8 157.1 L 369.8 156 L 370.7 155 L 371.6 153.9 L 372.5 152.8 L 373.4 151.7 L 374.4 150.6 L 375.3 149.5 L 376.2 148.4 L 377.1 147.2 L 378.1 146.1 L 379 144.9 L 379.9 143.7 L 380.8 142.5 L 381.8 141.3 L 382.7 140.1 L 383.6 138.9 L 384.5 137.6 L 385.5 136.3 L 386.4 135.1 L 387.3 133.8 L 388.2 132.4 L 389.2 131.1 L 390.1 129.8 L 391 128.4 L 391.9 127 L 392.9 125.6 L 393.8 124.2 L 394.7 122.8 L 395.6 121.3 L 396.5 119.8 L 397.5 118.3 L 398.4 116.8 L 399.3 115.3 L 400.2 113.7 L 401.2 112.2 L 402.1 110.6 L 403 108.9 L 403.9 107.3 L 404.9 105.6 L 405.8 103.9 L 406.7 102.2 L 407.6 100.5 L 408.6 98.7 L 409.5 96.9 L 410.4 95.1 L 411.3 93.2 L 412.3 91.3 L 413.2 89.4 L 414.1 87.4 L 415 85.4 L 416 83.3 L 416.9 81.2 L 417.8 79.1 L 418.7 76.9 L 419.7 74.6 L 420.6 72.3 L 421.5 69.9 L 422.4 67.5 L 423.3 65 L 424.3 62.4 L 425.2 59.6 L 426.1 56.8 L 427 53.8 L 428 50.6 L 428.9 47.1 L 429.8 42.9" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="60" y1="41.8" x2="430" y2="220" strokeWidth="2.4" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="245" y="70.3" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">BSC: 1 − h(p)</text>
            <text x="119.2" y="116.7" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">BEC: 1 − α</text>
            <circle cx="245" cy="220" r="4" className="fill-blue-600 dark:fill-blue-400" />
        </svg>
    );
}

export function Fig3_2_2() {
    return (
        <svg viewBox="0 0 470 270" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="BSC(0.1) の相互情報量 I(q)">
            <defs>
                <marker id="g322-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="220" x2="448" y2="220" strokeWidth="1.3" markerEnd="url(#g322-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="220" x2="60" y2="16" strokeWidth="1.3" markerEnd="url(#g322-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="450" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">q</text>
            <text x="50" y="20" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">I(q)</text>
            <line x1="60" y1="217" x2="60" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="152.5" y1="217" x2="152.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="152.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/4</text>
            <line x1="245" y1="217" x2="245" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="245" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <line x1="337.5" y1="217" x2="337.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="337.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3/4</text>
            <line x1="430" y1="217" x2="430" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="430" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="57" y1="159.7" x2="63" y2="159.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="163.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="57" y1="99.4" x2="63" y2="99.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="103.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.4</text>
            <line x1="57" y1="59.9" x2="63" y2="59.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="63.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.531</text>
            <path d="M 60 220 L 61.2 217.5 L 62.5 215 L 63.7 212.5 L 64.9 210.1 L 66.2 207.7 L 67.4 205.3 L 68.6 203 L 69.9 200.6 L 71.1 198.4 L 72.3 196.1 L 73.6 193.9 L 74.8 191.7 L 76 189.5 L 77.3 187.4 L 78.5 185.2 L 79.7 183.2 L 81 181.1 L 82.2 179 L 83.4 177 L 84.7 175 L 85.9 173.1 L 87.1 171.1 L 88.4 169.2 L 89.6 167.3 L 90.8 165.4 L 92.1 163.6 L 93.3 161.7 L 94.5 159.9 L 95.8 158.1 L 97 156.4 L 98.2 154.6 L 99.5 152.9 L 100.7 151.2 L 101.9 149.5 L 103.2 147.8 L 104.4 146.2 L 105.6 144.5 L 106.9 142.9 L 108.1 141.3 L 109.3 139.8 L 110.6 138.2 L 111.8 136.7 L 113 135.2 L 114.3 133.7 L 115.5 132.2 L 116.7 130.7 L 118 129.3 L 119.2 127.9 L 120.4 126.5 L 121.7 125.1 L 122.9 123.7 L 124.1 122.4 L 125.4 121 L 126.6 119.7 L 127.8 118.4 L 129.1 117.1 L 130.3 115.8 L 131.5 114.6 L 132.8 113.3 L 134 112.1 L 135.2 110.9 L 136.5 109.7 L 137.7 108.6 L 138.9 107.4 L 140.2 106.3 L 141.4 105.1 L 142.6 104 L 143.9 102.9 L 145.1 101.8 L 146.3 100.8 L 147.6 99.7 L 148.8 98.7 L 150 97.7 L 151.3 96.7 L 152.5 95.7 L 153.7 94.7 L 155 93.7 L 156.2 92.8 L 157.4 91.9 L 158.7 90.9 L 159.9 90 L 161.1 89.2 L 162.4 88.3 L 163.6 87.4 L 164.8 86.6 L 166.1 85.7 L 167.3 84.9 L 168.5 84.1 L 169.8 83.3 L 171 82.6 L 172.2 81.8 L 173.5 81 L 174.7 80.3 L 175.9 79.6 L 177.2 78.9 L 178.4 78.2 L 179.6 77.5 L 180.9 76.8 L 182.1 76.2 L 183.3 75.5 L 184.6 74.9 L 185.8 74.3 L 187 73.7 L 188.3 73.1 L 189.5 72.5 L 190.7 72 L 192 71.4 L 193.2 70.9 L 194.4 70.4 L 195.7 69.9 L 196.9 69.4 L 198.1 68.9 L 199.4 68.4 L 200.6 68 L 201.8 67.5 L 203.1 67.1 L 204.3 66.7 L 205.5 66.2 L 206.8 65.9 L 208 65.5 L 209.2 65.1 L 210.5 64.8 L 211.7 64.4 L 212.9 64.1 L 214.2 63.8 L 215.4 63.5 L 216.6 63.2 L 217.9 62.9 L 219.1 62.6 L 220.3 62.4 L 221.6 62.1 L 222.8 61.9 L 224 61.7 L 225.3 61.5 L 226.5 61.3 L 227.7 61.1 L 229 60.9 L 230.2 60.8 L 231.4 60.6 L 232.7 60.5 L 233.9 60.4 L 235.1 60.3 L 236.4 60.2 L 237.6 60.1 L 238.8 60 L 240.1 60 L 241.3 59.9 L 242.5 59.9 L 243.8 59.9 L 245 59.9 L 246.2 59.9 L 247.5 59.9 L 248.7 59.9 L 249.9 60 L 251.2 60 L 252.4 60.1 L 253.6 60.2 L 254.9 60.3 L 256.1 60.4 L 257.3 60.5 L 258.6 60.6 L 259.8 60.8 L 261 60.9 L 262.3 61.1 L 263.5 61.3 L 264.7 61.5 L 266 61.7 L 267.2 61.9 L 268.4 62.1 L 269.7 62.4 L 270.9 62.6 L 272.1 62.9 L 273.4 63.2 L 274.6 63.5 L 275.8 63.8 L 277.1 64.1 L 278.3 64.4 L 279.5 64.8 L 280.8 65.1 L 282 65.5 L 283.2 65.9 L 284.5 66.2 L 285.7 66.7 L 286.9 67.1 L 288.2 67.5 L 289.4 68 L 290.6 68.4 L 291.9 68.9 L 293.1 69.4 L 294.3 69.9 L 295.6 70.4 L 296.8 70.9 L 298 71.4 L 299.3 72 L 300.5 72.5 L 301.7 73.1 L 303 73.7 L 304.2 74.3 L 305.4 74.9 L 306.7 75.5 L 307.9 76.2 L 309.1 76.8 L 310.4 77.5 L 311.6 78.2 L 312.8 78.9 L 314.1 79.6 L 315.3 80.3 L 316.5 81 L 317.8 81.8 L 319 82.6 L 320.2 83.3 L 321.5 84.1 L 322.7 84.9 L 323.9 85.7 L 325.2 86.6 L 326.4 87.4 L 327.6 88.3 L 328.9 89.2 L 330.1 90 L 331.3 90.9 L 332.6 91.9 L 333.8 92.8 L 335 93.7 L 336.3 94.7 L 337.5 95.7 L 338.7 96.7 L 340 97.7 L 341.2 98.7 L 342.4 99.7 L 343.7 100.8 L 344.9 101.8 L 346.1 102.9 L 347.4 104 L 348.6 105.1 L 349.8 106.3 L 351.1 107.4 L 352.3 108.6 L 353.5 109.7 L 354.8 110.9 L 356 112.1 L 357.2 113.3 L 358.5 114.6 L 359.7 115.8 L 360.9 117.1 L 362.2 118.4 L 363.4 119.7 L 364.6 121 L 365.9 122.4 L 367.1 123.7 L 368.3 125.1 L 369.6 126.5 L 370.8 127.9 L 372 129.3 L 373.3 130.7 L 374.5 132.2 L 375.7 133.7 L 377 135.2 L 378.2 136.7 L 379.4 138.2 L 380.7 139.8 L 381.9 141.3 L 383.1 142.9 L 384.4 144.5 L 385.6 146.2 L 386.8 147.8 L 388.1 149.5 L 389.3 151.2 L 390.5 152.9 L 391.8 154.6 L 393 156.4 L 394.2 158.1 L 395.5 159.9 L 396.7 161.7 L 397.9 163.6 L 399.2 165.4 L 400.4 167.3 L 401.6 169.2 L 402.9 171.1 L 404.1 173.1 L 405.3 175 L 406.6 177 L 407.8 179 L 409 181.1 L 410.3 183.2 L 411.5 185.2 L 412.7 187.4 L 414 189.5 L 415.2 191.7 L 416.4 193.9 L 417.7 196.1 L 418.9 198.4 L 420.1 200.6 L 421.4 203 L 422.6 205.3 L 423.8 207.7 L 425.1 210.1 L 426.3 212.5 L 427.5 215 L 428.8 217.5 L 430 220" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="152.5" y1="220" x2="152.5" y2="95.7" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="95.7" x2="152.5" y2="95.7" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="152.5" cy="95.7" r="4" className="fill-red-600 dark:fill-red-400" />
            <line x1="245" y1="220" x2="245" y2="59.9" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="59.9" x2="245" y2="59.9" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="245" cy="59.9" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="257" y="51.9" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">q = 1/2 で最大 0.531</text>
            <text x="144.5" y="83.8" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.412</text>
        </svg>
    );
}

export function Fig3_3_1() {
    return (
        <svg viewBox="0 0 480 340" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="符号語ごとの結合典型な出力の領域">
            <ellipse cx="240" cy="175" rx="215" ry="118" strokeWidth="1.8" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="240" y="30" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">典型な出力 2<tspan fontSize="10" dy="-6">nH(Y)</tspan><tspan dy="6"> 個</tspan></text>
            <circle cx="130" cy="105" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="130" cy="105" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="240" cy="105" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="240" cy="105" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="350" cy="105" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="350" cy="105" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="70" cy="175" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="70" cy="175" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="155" cy="175" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="155" cy="175" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="325" cy="175" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="325" cy="175" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="410" cy="175" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="410" cy="175" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="130" cy="245" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="130" cy="245" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="240" cy="245" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="240" cy="245" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="350" cy="245" r="28" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="350" cy="245" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="240" cy="175" r="28" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <circle cx="240" cy="164" r="3" className="fill-red-600 dark:fill-red-400" />
            <text x="240" y="186" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2<tspan fontSize="10" dy="-6">nH(Y|X)</tspan></text>
            <text x="240" y="326" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">符号語は 2<tspan fontSize="10" dy="-6">nI(X;Y)</tspan><tspan dy="6"> 個まで</tspan></text>
        </svg>
    );
}

export function Fig3_4_1() {
    return (
        <svg viewBox="0 0 470 280" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="水の注ぎ込み">
            <line x1="50" y1="235" x2="440" y2="235" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="72" y="199" width="56" height="36" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="72" y="109" width="56" height="90" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="100" y="159" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P = 2.5</text>
            <text x="100" y="255" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">通信路 1</text>
            <text x="100" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">N = 1</text>
            <rect x="172" y="163" width="56" height="72" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="172" y="109" width="56" height="54" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="200" y="141" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P = 1.5</text>
            <text x="200" y="255" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">通信路 2</text>
            <text x="200" y="181" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">N = 2</text>
            <rect x="272" y="55" width="56" height="180" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="300" y="47" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P = 0</text>
            <text x="300" y="255" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">通信路 3</text>
            <text x="300" y="73" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">N = 5</text>
            <line x1="50" y1="109" x2="440" y2="109" strokeWidth="1.6" strokeDasharray="6 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="440" y="101" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">ν = 3.5</text>
        </svg>
    );
}

export function Fig4_1_1() {
    return (
        <svg viewBox="0 0 470 270" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="率・歪関数 R(D) = 1 - h(D)">
            <defs>
                <marker id="g411-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="220" x2="448" y2="220" strokeWidth="1.3" markerEnd="url(#g411-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="220" x2="60" y2="16" strokeWidth="1.3" markerEnd="url(#g411-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="50" y="20" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R(D)</text>
            <text x="430" y="256" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">D</text>
            <line x1="60" y1="217" x2="60" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="134" y1="217" x2="134" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="134" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.11</text>
            <line x1="228.2" y1="217" x2="228.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="228.2" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/4</text>
            <line x1="396.4" y1="217" x2="396.4" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="396.4" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <line x1="57" y1="130.9" x2="63" y2="130.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="134.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="57" y1="41.8" x2="63" y2="41.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="45.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <path d="M 60.3 42.9 L 61.5 45.8 L 62.6 48.3 L 63.7 50.6 L 64.8 52.7 L 65.9 54.8 L 67.1 56.8 L 68.2 58.7 L 69.3 60.6 L 70.4 62.4 L 71.5 64.1 L 72.7 65.8 L 73.8 67.5 L 74.9 69.1 L 76 70.7 L 77.1 72.3 L 78.3 73.9 L 79.4 75.4 L 80.5 76.9 L 81.6 78.3 L 82.7 79.8 L 83.9 81.2 L 85 82.6 L 86.1 84 L 87.2 85.4 L 88.3 86.7 L 89.5 88 L 90.6 89.4 L 91.7 90.6 L 92.8 91.9 L 93.9 93.2 L 95.1 94.4 L 96.2 95.7 L 97.3 96.9 L 98.4 98.1 L 99.5 99.3 L 100.7 100.5 L 101.8 101.6 L 102.9 102.8 L 104 103.9 L 105.1 105.1 L 106.3 106.2 L 107.4 107.3 L 108.5 108.4 L 109.6 109.5 L 110.7 110.6 L 111.9 111.6 L 113 112.7 L 114.1 113.7 L 115.2 114.8 L 116.3 115.8 L 117.5 116.8 L 118.6 117.8 L 119.7 118.8 L 120.8 119.8 L 121.9 120.8 L 123.1 121.8 L 124.2 122.8 L 125.3 123.7 L 126.4 124.7 L 127.5 125.6 L 128.7 126.5 L 129.8 127.5 L 130.9 128.4 L 132 129.3 L 133.1 130.2 L 134.3 131.1 L 135.4 132 L 136.5 132.9 L 137.6 133.8 L 138.7 134.6 L 139.9 135.5 L 141 136.3 L 142.1 137.2 L 143.2 138 L 144.3 138.9 L 145.5 139.7 L 146.6 140.5 L 147.7 141.3 L 148.8 142.1 L 149.9 142.9 L 151.1 143.7 L 152.2 144.5 L 153.3 145.3 L 154.4 146.1 L 155.5 146.9 L 156.7 147.6 L 157.8 148.4 L 158.9 149.1 L 160 149.9 L 161.1 150.6 L 162.3 151.4 L 163.4 152.1 L 164.5 152.8 L 165.6 153.6 L 166.7 154.3 L 167.9 155 L 169 155.7 L 170.1 156.4 L 171.2 157.1 L 172.3 157.8 L 173.5 158.5 L 174.6 159.1 L 175.7 159.8 L 176.8 160.5 L 177.9 161.2 L 179.1 161.8 L 180.2 162.5 L 181.3 163.1 L 182.4 163.8 L 183.5 164.4 L 184.7 165 L 185.8 165.7 L 186.9 166.3 L 188 166.9 L 189.1 167.5 L 190.3 168.2 L 191.4 168.8 L 192.5 169.4 L 193.6 170 L 194.7 170.6 L 195.9 171.1 L 197 171.7 L 198.1 172.3 L 199.2 172.9 L 200.3 173.5 L 201.5 174 L 202.6 174.6 L 203.7 175.2 L 204.8 175.7 L 205.9 176.3 L 207.1 176.8 L 208.2 177.4 L 209.3 177.9 L 210.4 178.4 L 211.5 179 L 212.7 179.5 L 213.8 180 L 214.9 180.5 L 216 181 L 217.1 181.6 L 218.3 182.1 L 219.4 182.6 L 220.5 183.1 L 221.6 183.6 L 222.7 184 L 223.9 184.5 L 225 185 L 226.1 185.5 L 227.2 186 L 228.3 186.4 L 229.5 186.9 L 230.6 187.4 L 231.7 187.8 L 232.8 188.3 L 234 188.7 L 235.1 189.2 L 236.2 189.6 L 237.3 190.1 L 238.4 190.5 L 239.6 191 L 240.7 191.4 L 241.8 191.8 L 242.9 192.2 L 244 192.7 L 245.2 193.1 L 246.3 193.5 L 247.4 193.9 L 248.5 194.3 L 249.6 194.7 L 250.8 195.1 L 251.9 195.5 L 253 195.9 L 254.1 196.3 L 255.2 196.7 L 256.4 197 L 257.5 197.4 L 258.6 197.8 L 259.7 198.2 L 260.8 198.5 L 262 198.9 L 263.1 199.3 L 264.2 199.6 L 265.3 200 L 266.4 200.3 L 267.6 200.7 L 268.7 201 L 269.8 201.3 L 270.9 201.7 L 272 202 L 273.2 202.3 L 274.3 202.7 L 275.4 203 L 276.5 203.3 L 277.6 203.6 L 278.8 203.9 L 279.9 204.3 L 281 204.6 L 282.1 204.9 L 283.2 205.2 L 284.4 205.5 L 285.5 205.8 L 286.6 206.1 L 287.7 206.3 L 288.8 206.6 L 290 206.9 L 291.1 207.2 L 292.2 207.5 L 293.3 207.7 L 294.4 208 L 295.6 208.3 L 296.7 208.5 L 297.8 208.8 L 298.9 209.1 L 300 209.3 L 301.2 209.6 L 302.3 209.8 L 303.4 210.1 L 304.5 210.3 L 305.6 210.5 L 306.8 210.8 L 307.9 211 L 309 211.2 L 310.1 211.5 L 311.2 211.7 L 312.4 211.9 L 313.5 212.1 L 314.6 212.3 L 315.7 212.5 L 316.8 212.7 L 318 213 L 319.1 213.2 L 320.2 213.4 L 321.3 213.5 L 322.4 213.7 L 323.6 213.9 L 324.7 214.1 L 325.8 214.3 L 326.9 214.5 L 328 214.7 L 329.2 214.8 L 330.3 215 L 331.4 215.2 L 332.5 215.3 L 333.6 215.5 L 334.8 215.7 L 335.9 215.8 L 337 216 L 338.1 216.1 L 339.2 216.3 L 340.4 216.4 L 341.5 216.6 L 342.6 216.7 L 343.7 216.8 L 344.8 217 L 346 217.1 L 347.1 217.2 L 348.2 217.4 L 349.3 217.5 L 350.4 217.6 L 351.6 217.7 L 352.7 217.8 L 353.8 217.9 L 354.9 218 L 356 218.1 L 357.2 218.3 L 358.3 218.3 L 359.4 218.4 L 360.5 218.5 L 361.6 218.6 L 362.8 218.7 L 363.9 218.8 L 365 218.9 L 366.1 219 L 367.2 219 L 368.4 219.1 L 369.5 219.2 L 370.6 219.2 L 371.7 219.3 L 372.8 219.4 L 374 219.4 L 375.1 219.5 L 376.2 219.5 L 377.3 219.6 L 378.4 219.6 L 379.6 219.7 L 380.7 219.7 L 381.8 219.8 L 382.9 219.8 L 384 219.8 L 385.2 219.9 L 386.3 219.9 L 387.4 219.9 L 388.5 219.9 L 389.6 219.9 L 390.8 220 L 391.9 220 L 393 220 L 394.1 220 L 395.2 220 L 396.4 220" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="134" y1="220" x2="134" y2="130.9" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="60" y1="130.9" x2="134" y2="130.9" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="134" cy="130.9" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="146" y="120.9" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">D = 0.11 で R ≈ 0.5</text>
            <text x="392.4" y="208" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">R = 0</text>
        </svg>
    );
}

export function Fig4_2_1() {
    return (
        <svg viewBox="0 0 480 340" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="符号語の球による被覆">
            <ellipse cx="240" cy="160" rx="218" ry="118" strokeWidth="1.8" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="240" y="30" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">全体の系列 2<tspan fontSize="10" dy="-6">100</tspan><tspan dy="6"> 個</tspan></text>
            <circle cx="160" cy="105" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="160" cy="105" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="240" cy="105" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="240" cy="105" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="320" cy="105" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="320" cy="105" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="95" cy="160" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="95" cy="160" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="168" cy="160" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="168" cy="160" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="312" cy="160" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="312" cy="160" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="385" cy="160" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="385" cy="160" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="160" cy="215" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="160" cy="215" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="240" cy="215" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="240" cy="215" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="320" cy="215" r="38" strokeWidth="1.2" fillOpacity="0.35" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="320" cy="215" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="240" cy="160" r="38" strokeWidth="1.8" fillOpacity="0.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <circle cx="240" cy="160" r="3" className="fill-red-600 dark:fill-red-400" />
            <text x="240" y="310" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">符号語は 2<tspan fontSize="10" dy="-6">55</tspan><tspan dy="6"> 個</tspan></text>
            <text x="240" y="330" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">球 1 つが覆う系列は約 2<tspan fontSize="10" dy="-6">50</tspan><tspan dy="6"> 個</tspan></text>
        </svg>
    );
}

export function Fig4_3_1() {
    return (
        <svg viewBox="0 0 470 300" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="逆水の注ぎ込み">
            <line x1="50" y1="255" x2="440" y2="255" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="72" y="55" width="56" height="200" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="72" y="223.8" width="56" height="31.2" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="100" y="275" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">成分 1</text>
            <text x="100" y="47" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">σ² = 4</text>
            <rect x="172" y="205" width="56" height="50" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="172" y="223.8" width="56" height="31.2" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="200" y="275" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">成分 2</text>
            <text x="200" y="197" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">σ² = 1</text>
            <rect x="272" y="242.5" width="56" height="12.5" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <rect x="272" y="242.5" width="56" height="12.5" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="300" y="275" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">成分 3</text>
            <text x="300" y="234.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">σ² = D₃ = 1/4</text>
            <text x="100" y="245.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">D₁ = 5/8</text>
            <text x="200" y="245.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">D₂ = 5/8</text>
            <line x1="50" y1="223.8" x2="440" y2="223.8" strokeWidth="1.6" strokeDasharray="6 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="440" y="215.8" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">λ = 5/8</text>
        </svg>
    );
}

export function Fig4_4_1() {
    return (
        <svg viewBox="0 0 480 230" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="情報源・通信路分離符号化の構成">
            <defs>
                <marker id="g441-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <rect x="23" y="39" width="78" height="46" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="62" y="67" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">V^n</text>
            <rect x="128" y="39" width="84" height="46" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="170" y="59" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">情報源</text>
            <text x="170" y="76" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">符号器</text>
            <rect x="236" y="39" width="84" height="46" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="278" y="59" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">通信路</text>
            <text x="278" y="76" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">符号器</text>
            <rect x="344" y="39" width="84" height="46" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="386" y="59" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">通信路</text>
            <text x="386" y="76" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">p(y|x)</text>
            <line x1="102" y1="62" x2="126" y2="62" strokeWidth="1.6" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="210" y1="62" x2="234" y2="62" strokeWidth="1.6" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="318" y1="62" x2="342" y2="62" strokeWidth="1.6" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="344" y="147" width="84" height="46" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="386" y="167" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">通信路</text>
            <text x="386" y="184" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">復号器</text>
            <rect x="236" y="147" width="84" height="46" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="278" y="167" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">情報源</text>
            <text x="278" y="184" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">復号器</text>
            <rect x="131" y="147" width="78" height="46" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="170" y="175" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">V̂^n</text>
            <line x1="386" y1="86" x2="386" y2="145" strokeWidth="1.6" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="342" y1="170" x2="322" y2="170" strokeWidth="1.6" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="234" y1="170" x2="210" y2="170" strokeWidth="1.6" markerEnd="url(#g441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="226" y="32" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">約 nH(V) ビット</text>
            <text x="334" y="32" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">X^n（率 R &lt; C）</text>
        </svg>
    );
}

export function Fig5_1_1() {
    return (
        <svg viewBox="0 0 470 290" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="2 元加算通信路の容量領域">
            <defs>
                <marker id="g511-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="230" x2="418" y2="230" strokeWidth="1.3" markerEnd="url(#g511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="230" x2="60" y2="16" strokeWidth="1.3" markerEnd="url(#g511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="50" y="20" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R₂</text>
            <text x="406" y="266" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R₁</text>
            <line x1="60" y1="227" x2="60" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="196" y1="227" x2="196" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="196" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <line x1="57" y1="147.6" x2="63" y2="147.6" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="151.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <line x1="332" y1="227" x2="332" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="332" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="57" y1="65.2" x2="63" y2="65.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="69.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <path d="M 60 230 L 332 230 L 332 147.6 L 196 65.2 L 60 65.2 Z" strokeWidth="2.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 60 230 L 332 230 L 332 65.2 L 60 65.2 Z" strokeWidth="1" fill="none" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="332" cy="147.6" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="196" cy="65.2" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="340" y="151.6" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(1, 1/2)</text>
            <text x="204" y="57.2" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(1/2, 1)</text>
            <text x="168.8" y="164.1" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">R₁ + R₂ ≤ 3/2</text>
        </svg>
    );
}

export function Fig5_2_1() {
    return (
        <svg viewBox="0 0 470 290" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="スレピアン＝ウルフの達成可能領域">
            <defs>
                <marker id="g521-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="230" x2="418" y2="230" strokeWidth="1.3" markerEnd="url(#g521-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="230" x2="60" y2="16" strokeWidth="1.3" markerEnd="url(#g521-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="50" y="20" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R₂</text>
            <text x="406" y="266" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R₁</text>
            <line x1="60" y1="227" x2="60" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="187.6" y1="227" x2="187.6" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="187.6" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.469</text>
            <line x1="57" y1="152.7" x2="63" y2="152.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="156.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.469</text>
            <line x1="332" y1="227" x2="332" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="332" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="57" y1="65.2" x2="63" y2="65.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="69.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <path d="M 187.6 24 L 187.6 65.2 L 332 152.7 L 400 152.7 L 400 24 Z" strokeWidth="0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="187.6" y1="24" x2="187.6" y2="65.2" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="187.6" y1="65.2" x2="332" y2="152.7" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="332" y1="152.7" x2="400" y2="152.7" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="332" cy="152.7" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="187.6" cy="65.2" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="332" cy="65.2" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="340" y="172.7" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(1, 0.469)</text>
            <text x="195.6" y="55.2" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(0.469, 1)</text>
            <text x="340" y="69.2" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1, 1) 別々に圧縮</text>
            <text x="209.6" y="155.8" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">R₁ + R₂ = 1.469</text>
        </svg>
    );
}

export function Fig5_3_1() {
    return (
        <svg viewBox="0 0 470 290" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="放送通信路の容量領域の境界">
            <defs>
                <marker id="g531-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="230" x2="428" y2="230" strokeWidth="1.3" markerEnd="url(#g531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="60" y1="230" x2="60" y2="16" strokeWidth="1.3" markerEnd="url(#g531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="50" y="20" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R₂</text>
            <text x="416" y="266" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R₁</text>
            <line x1="60" y1="227" x2="60" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="176.7" y1="227" x2="176.7" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="176.7" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="293.3" y1="227" x2="293.3" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="293.3" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.4</text>
            <line x1="369.8" y1="227" x2="369.8" y2="233" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="369.8" y="246" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.531</text>
            <line x1="57" y1="165.6" x2="63" y2="165.6" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="169.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.1</text>
            <line x1="57" y1="101.2" x2="63" y2="101.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="105.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="57" y1="51" x2="63" y2="51" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="52" y="55" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.278</text>
            <path d="M 60 51 L 67.3 54.8 L 74.5 58.6 L 81.5 62.3 L 88.4 66 L 95.2 69.7 L 101.9 73.2 L 108.4 76.8 L 114.8 80.3 L 121.1 83.7 L 127.2 87.1 L 133.3 90.4 L 139.2 93.7 L 145.1 97 L 150.8 100.2 L 156.4 103.3 L 162 106.5 L 167.4 109.5 L 172.7 112.6 L 178 115.5 L 183.1 118.5 L 188.2 121.4 L 193.2 124.2 L 198 127 L 202.8 129.8 L 207.5 132.5 L 212.2 135.2 L 216.7 137.8 L 221.2 140.4 L 225.6 143 L 229.9 145.5 L 234.1 148 L 238.2 150.4 L 242.3 152.8 L 246.3 155.1 L 250.2 157.5 L 254 159.7 L 257.8 162 L 261.5 164.2 L 265.1 166.3 L 268.7 168.4 L 272.2 170.5 L 275.6 172.6 L 278.9 174.6 L 282.2 176.5 L 285.4 178.5 L 288.6 180.4 L 291.7 182.2 L 294.7 184 L 297.6 185.8 L 300.5 187.6 L 303.3 189.3 L 306.1 190.9 L 308.8 192.6 L 311.4 194.2 L 314 195.7 L 316.5 197.2 L 318.9 198.7 L 321.3 200.2 L 323.6 201.6 L 325.9 203 L 328.1 204.3 L 330.2 205.6 L 332.3 206.9 L 334.4 208.2 L 336.3 209.4 L 338.2 210.5 L 340.1 211.7 L 341.9 212.8 L 343.6 213.8 L 345.3 214.9 L 346.9 215.9 L 348.5 216.8 L 350 217.8 L 351.4 218.7 L 352.8 219.5 L 354.1 220.3 L 355.4 221.1 L 356.7 221.9 L 357.8 222.6 L 358.9 223.3 L 360 224 L 361 224.6 L 361.9 225.2 L 362.8 225.7 L 363.7 226.2 L 364.5 226.7 L 365.2 227.2 L 365.9 227.6 L 366.5 228 L 367.1 228.3 L 367.6 228.6 L 368 228.9 L 368.4 229.2 L 368.8 229.4 L 369.1 229.6 L 369.3 229.7 L 369.5 229.8 L 369.6 229.9 L 369.7 230 L 369.8 230 L 369.8 230 L 60 230 Z" strokeWidth="0" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 60 51 L 67.3 54.8 L 74.5 58.6 L 81.5 62.3 L 88.4 66 L 95.2 69.7 L 101.9 73.2 L 108.4 76.8 L 114.8 80.3 L 121.1 83.7 L 127.2 87.1 L 133.3 90.4 L 139.2 93.7 L 145.1 97 L 150.8 100.2 L 156.4 103.3 L 162 106.5 L 167.4 109.5 L 172.7 112.6 L 178 115.5 L 183.1 118.5 L 188.2 121.4 L 193.2 124.2 L 198 127 L 202.8 129.8 L 207.5 132.5 L 212.2 135.2 L 216.7 137.8 L 221.2 140.4 L 225.6 143 L 229.9 145.5 L 234.1 148 L 238.2 150.4 L 242.3 152.8 L 246.3 155.1 L 250.2 157.5 L 254 159.7 L 257.8 162 L 261.5 164.2 L 265.1 166.3 L 268.7 168.4 L 272.2 170.5 L 275.6 172.6 L 278.9 174.6 L 282.2 176.5 L 285.4 178.5 L 288.6 180.4 L 291.7 182.2 L 294.7 184 L 297.6 185.8 L 300.5 187.6 L 303.3 189.3 L 306.1 190.9 L 308.8 192.6 L 311.4 194.2 L 314 195.7 L 316.5 197.2 L 318.9 198.7 L 321.3 200.2 L 323.6 201.6 L 325.9 203 L 328.1 204.3 L 330.2 205.6 L 332.3 206.9 L 334.4 208.2 L 336.3 209.4 L 338.2 210.5 L 340.1 211.7 L 341.9 212.8 L 343.6 213.8 L 345.3 214.9 L 346.9 215.9 L 348.5 216.8 L 350 217.8 L 351.4 218.7 L 352.8 219.5 L 354.1 220.3 L 355.4 221.1 L 356.7 221.9 L 357.8 222.6 L 358.9 223.3 L 360 224 L 361 224.6 L 361.9 225.2 L 362.8 225.7 L 363.7 226.2 L 364.5 226.7 L 365.2 227.2 L 365.9 227.6 L 366.5 228 L 367.1 228.3 L 367.6 228.6 L 368 228.9 L 368.4 229.2 L 368.8 229.4 L 369.1 229.6 L 369.3 229.7 L 369.5 229.8 L 369.6 229.9 L 369.7 230 L 369.8 230" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 60 51 L 369.8 230" strokeWidth="1.4" fill="none" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="183.1" cy="118.6" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="193.1" y="108.6" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">β = 0.1 の点 (0.211, 0.173)</text>
            <text x="83.3" y="197.8" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">点線は時間共有</text>
        </svg>
    );
}

export function Fig5_4_1() {
    return (
        <svg viewBox="0 0 480 270" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="最大フローと最小カット">
            <defs>
                <marker id="g541-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
            </defs>
            <line x1="62.3" y1="126.4" x2="151.9" y2="64.1" strokeWidth="1.8" markerEnd="url(#g541-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="115.5" y="110.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2/2</text>
            <line x1="62.3" y1="143.6" x2="151.9" y2="205.9" strokeWidth="1.8" markerEnd="url(#g541-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="99.5" y="190.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1/2</text>
            <line x1="177.6" y1="63.1" x2="276.5" y2="126.4" strokeWidth="1.8" markerEnd="url(#g541-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="220" y="110.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1/1</text>
            <line x1="179.3" y1="59.5" x2="404.7" y2="130.2" strokeWidth="1.8" markerEnd="url(#g541-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="288.3" y="112.4" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1/1</text>
            <line x1="177.6" y1="206.9" x2="276.5" y2="143.6" strokeWidth="1.8" markerEnd="url(#g541-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="235" y="190.8" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1/2</text>
            <line x1="305" y1="135" x2="404" y2="135" strokeWidth="1.8" markerEnd="url(#g541-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="355" y="153" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2/2</text>
            <circle cx="50" cy="135" r="14" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="50" y="140" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">s</text>
            <circle cx="165" cy="55" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="165" y="60" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="165" cy="215" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="165" y="220" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="290" cy="135" r="14" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="290" y="140" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">c</text>
            <circle cx="420" cy="135" r="14" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="420" y="140" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t</text>
            <line x1="375" y1="24" x2="375" y2="246" strokeWidth="1.8" strokeDasharray="7 5" className="stroke-red-600 dark:stroke-red-400" />
            <text x="375" y="16" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">カット</text>
            <text x="375" y="264" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">容量 1 + 2 = 3</text>
        </svg>
    );
}

export function Fig5_4_2() {
    return (
        <svg viewBox="0 0 480 310" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="バタフライ・ネットワーク">
            <defs>
                <marker id="g542-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="g542-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="226.8" y1="37.1" x2="134.1" y2="87.4" strokeWidth="1.8" markerEnd="url(#g542-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="164" y="66.5" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">a</text>
            <line x1="253.2" y1="37.1" x2="345.9" y2="87.4" strokeWidth="1.8" markerEnd="url(#g542-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="316" y="66.5" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">b</text>
            <line x1="120" y1="110" x2="120" y2="264" strokeWidth="1.8" markerEnd="url(#g542-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="104" y="191.5" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">a</text>
            <line x1="360" y1="110" x2="360" y2="264" strokeWidth="1.8" markerEnd="url(#g542-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="376" y="191.5" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">b</text>
            <line x1="133.6" y1="101.2" x2="225.5" y2="143.3" strokeWidth="1.8" markerEnd="url(#g542-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="164" y="126.5" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">a</text>
            <line x1="346.4" y1="101.2" x2="254.5" y2="143.3" strokeWidth="1.8" markerEnd="url(#g542-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="316" y="126.5" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">b</text>
            <line x1="240" y1="165" x2="240" y2="194" strokeWidth="1.8" markerEnd="url(#g542-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="268" y="184" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a⊕b</text>
            <line x1="227" y1="217.6" x2="133.8" y2="271.9" strokeWidth="1.8" markerEnd="url(#g542-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="146" y="241" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a⊕b</text>
            <line x1="253" y1="217.6" x2="346.2" y2="271.9" strokeWidth="1.8" markerEnd="url(#g542-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="334" y="241" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a⊕b</text>
            <circle cx="240" cy="30" r="14" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="240" y="35" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">s</text>
            <circle cx="120" cy="95" r="14" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="120" y="100" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u₁</text>
            <circle cx="360" cy="95" r="14" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="360" y="100" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">u₂</text>
            <circle cx="240" cy="150" r="14" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="240" y="155" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">w</text>
            <circle cx="240" cy="210" r="14" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="240" y="215" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x</text>
            <circle cx="120" cy="280" r="14" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="120" y="285" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t₁</text>
            <circle cx="360" cy="280" r="14" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="360" y="285" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t₂</text>
        </svg>
    );
}

export function Fig6_1_1() {
    return (
        <svg viewBox="0 0 470 270" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="平均 4.5 のサイコロの最大エントロピー分布">
            <line x1="40" y1="215" x2="450" y2="215" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="40" y1="215" x2="40" y2="44" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="40" y="36" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">確率</text>
            <line x1="36" y1="171" x2="44" y2="171" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="175" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.1</text>
            <line x1="36" y1="127" x2="44" y2="127" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="131" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="36" y1="83" x2="44" y2="83" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="32" y="87" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.3</text>
            <line x1="40" y1="141.7" x2="450" y2="141.7" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="53" y="141.7" width="24" height="73.3" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="79" y="191.2" width="24" height="23.8" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="91" y="186.2" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.054</text>
            <text x="78" y="232" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="119" y="141.7" width="24" height="73.3" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="145" y="180.2" width="24" height="34.8" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="157" y="175.2" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.079</text>
            <text x="144" y="232" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <rect x="185" y="141.7" width="24" height="73.3" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="211" y="164.8" width="24" height="50.2" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="223" y="159.8" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.114</text>
            <text x="210" y="232" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <rect x="251" y="141.7" width="24" height="73.3" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="277" y="142.4" width="24" height="72.6" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="289" y="137.4" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.165</text>
            <text x="276" y="232" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <rect x="317" y="141.7" width="24" height="73.3" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="343" y="109.4" width="24" height="105.6" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="355" y="104.4" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.240</text>
            <text x="342" y="232" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <rect x="383" y="141.7" width="24" height="73.3" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <rect x="409" y="61.9" width="24" height="153.1" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="421" y="56.9" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.348</text>
            <text x="408" y="232" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <text x="450" y="232" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">目</text>
            <rect x="70" y="50" width="14" height="10" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="90" y="59" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">一様分布（平均 3.5）</text>
            <rect x="70" y="70" width="14" height="10" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="90" y="79" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">最大エントロピー分布（平均 4.5）</text>
        </svg>
    );
}

export function Fig6_2_1() {
    return (
        <svg viewBox="0 0 470 260" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="情報幾何のピタゴラスの定理">
            <line x1="330" y1="28" x2="330" y2="232" strokeWidth="2" strokeDasharray="6 4" className="stroke-violet-600 dark:stroke-violet-400" />
            <text x="344" y="36" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-violet-600 dark:fill-violet-400">L</text>
            <line x1="80" y1="205" x2="330" y2="205" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="330" y1="205" x2="330" y2="60" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="330" y1="60" x2="80" y2="205" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="314" y1="205" x2="314" y2="189" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="314" y1="189" x2="330" y2="189" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="80" cy="205" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="330" cy="205" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="330" cy="60" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="70" y="227" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">r</text>
            <text x="342" y="227" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">q*</text>
            <text x="342" y="56" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">p</text>
            <text x="205" y="227" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">D(q*‖r) = 0.1974</text>
            <text x="344" y="138" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">D(p‖q*) = 0.2081</text>
            <text x="176" y="112" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">D(p‖r) = 0.4055</text>
        </svg>
    );
}

export function Fig6_4_1() {
    return (
        <svg viewBox="0 0 470 280" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ブロッホ球の断面と混合状態">
            <defs>
                <marker id="g641-arrKG" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-500 dark:fill-slate-400" /></marker>
                <marker id="g641-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <ellipse cx="150" cy="150" rx="100" ry="100" strokeWidth="1.8" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <line x1="32" y1="150" x2="272" y2="150" strokeWidth="1.2" markerEnd="url(#g641-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="150" y1="264" x2="150" y2="28" strokeWidth="1.2" markerEnd="url(#g641-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="280" y="155" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="158" y="32" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">z</text>
            <line x1="150" y1="50" x2="250" y2="150" strokeWidth="1.4" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="150" y1="150" x2="200" y2="100" strokeWidth="2.4" markerEnd="url(#g641-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="150" cy="50" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="250" cy="150" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="200" cy="100" r="5" className="fill-red-600 dark:fill-red-400" />
            <text x="138" y="44" fontSize="16" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">|0⟩</text>
            <text x="262" y="176" fontSize="16" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">|+⟩</text>
            <text x="212" y="92" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">混合状態</text>
            <text x="290" y="110" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">混合状態のベクトルの長さ</text>
            <text x="290" y="128" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1/√2 ≈ 0.707</text>
            <text x="290" y="206" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">（純粋状態の長さは 1）</text>
        </svg>
    );
}
