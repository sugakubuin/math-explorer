// 確率的偏微分方程式の図
// scratchpad の生成スクリプトから出力したもの。

export function FigGaussEigen() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ブラウン運動の共分散の固有値">
            <defs>
                <marker id="fge-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fge-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fge-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">k</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="102.9" y1="217" x2="102.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="102.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="143.8" y1="217" x2="143.8" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="143.8" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="184.7" y1="217" x2="184.7" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="184.7" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="225.6" y1="217" x2="225.6" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="225.6" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="266.4" y1="217" x2="266.4" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="266.4" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="307.3" y1="217" x2="307.3" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="307.3" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="348.2" y1="217" x2="348.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="348.2" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">7</text>
            <line x1="389.1" y1="217" x2="389.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="389.1" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="59" y1="220" x2="65" y2="220" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="224" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="59" y1="185" x2="65" y2="185" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="189" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.1</text>
            <line x1="59" y1="150" x2="65" y2="150" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="154" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="59" y1="115" x2="65" y2="115" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="119" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.3</text>
            <line x1="59" y1="80" x2="65" y2="80" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="84" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.4</text>
            <line x1="59" y1="45" x2="65" y2="45" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="49" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <rect x="90.6" y="78.2" width="24.5" height="141.8" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="131.5" y="204.2" width="24.5" height="15.8" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="172.4" y="214.3" width="24.5" height="5.7" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="213.3" y="217.1" width="24.5" height="2.9" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="254.2" y="218.2" width="24.5" height="1.8" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="295.1" y="218.8" width="24.5" height="1.2" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="336" y="219.2" width="24.5" height="0.8" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="376.8" y="219.4" width="24.5" height="0.6" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 102.9 78.2 L 143.8 62.4 L 184.7 56.7 L 225.6 53.8 L 266.4 52.1 L 307.3 50.9 L 348.2 50.1 L 389.1 49.4" strokeWidth="2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="102.9" cy="78.2" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="143.8" cy="62.4" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="184.7" cy="56.7" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="225.6" cy="53.8" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="266.4" cy="52.1" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="307.3" cy="50.9" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="348.2" cy="50.1" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="389.1" cy="49.4" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="62" y1="45" x2="430" y2="45" strokeWidth="1.2" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="426" y="39" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">Tr = 1/2</text>
            <text x="124.9" y="82.2" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">λ₁ = 0.4053</text>
            <text x="233.7" y="41.8" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">部分和 0.4748</text>
        </svg>
    );
}

export function FigCMPaths() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="キャメロン＝マーティン空間の関数">
            <defs>
                <marker id="fcm-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fcm-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fcm-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">h</text>
            <line x1="229.3" y1="217" x2="229.3" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="229.3" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="396.5" y1="217" x2="396.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="396.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="130.9" x2="65" y2="130.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="134.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="59" y1="41.8" x2="65" y2="41.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="45.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <path d="M 62 220 L 63.7 219.1 L 65.3 218.2 L 67 217.3 L 68.7 216.4 L 70.4 215.5 L 72 214.7 L 73.7 213.8 L 75.4 212.9 L 77.1 212 L 78.7 211.1 L 80.4 210.2 L 82.1 209.3 L 83.7 208.4 L 85.4 207.5 L 87.1 206.6 L 88.8 205.7 L 90.4 204.9 L 92.1 204 L 93.8 203.1 L 95.5 202.2 L 97.1 201.3 L 98.8 200.4 L 100.5 199.5 L 102.1 198.6 L 103.8 197.7 L 105.5 196.8 L 107.2 195.9 L 108.8 195.1 L 110.5 194.2 L 112.2 193.3 L 113.9 192.4 L 115.5 191.5 L 117.2 190.6 L 118.9 189.7 L 120.5 188.8 L 122.2 187.9 L 123.9 187 L 125.6 186.1 L 127.2 185.3 L 128.9 184.4 L 130.6 183.5 L 132.3 182.6 L 133.9 181.7 L 135.6 180.8 L 137.3 179.9 L 138.9 179 L 140.6 178.1 L 142.3 177.2 L 144 176.3 L 145.6 175.5 L 147.3 174.6 L 149 173.7 L 150.7 172.8 L 152.3 171.9 L 154 171 L 155.7 170.1 L 157.3 169.2 L 159 168.3 L 160.7 167.4 L 162.4 166.5 L 164 165.7 L 165.7 164.8 L 167.4 163.9 L 169.1 163 L 170.7 162.1 L 172.4 161.2 L 174.1 160.3 L 175.7 159.4 L 177.4 158.5 L 179.1 157.6 L 180.8 156.7 L 182.4 155.9 L 184.1 155 L 185.8 154.1 L 187.5 153.2 L 189.1 152.3 L 190.8 151.4 L 192.5 150.5 L 194.1 149.6 L 195.8 148.7 L 197.5 147.8 L 199.2 146.9 L 200.8 146.1 L 202.5 145.2 L 204.2 144.3 L 205.9 143.4 L 207.5 142.5 L 209.2 141.6 L 210.9 140.7 L 212.5 139.8 L 214.2 138.9 L 215.9 138 L 217.6 137.1 L 219.2 136.3 L 220.9 135.4 L 222.6 134.5 L 224.3 133.6 L 225.9 132.7 L 227.6 131.8 L 229.3 130.9 L 230.9 130 L 232.6 129.1 L 234.3 128.2 L 236 127.3 L 237.6 126.5 L 239.3 125.6 L 241 124.7 L 242.7 123.8 L 244.3 122.9 L 246 122 L 247.7 121.1 L 249.3 120.2 L 251 119.3 L 252.7 118.4 L 254.4 117.5 L 256 116.7 L 257.7 115.8 L 259.4 114.9 L 261.1 114 L 262.7 113.1 L 264.4 112.2 L 266.1 111.3 L 267.7 110.4 L 269.4 109.5 L 271.1 108.6 L 272.8 107.7 L 274.4 106.9 L 276.1 106 L 277.8 105.1 L 279.5 104.2 L 281.1 103.3 L 282.8 102.4 L 284.5 101.5 L 286.1 100.6 L 287.8 99.7 L 289.5 98.8 L 291.2 97.9 L 292.8 97.1 L 294.5 96.2 L 296.2 95.3 L 297.9 94.4 L 299.5 93.5 L 301.2 92.6 L 302.9 91.7 L 304.5 90.8 L 306.2 89.9 L 307.9 89 L 309.6 88.1 L 311.2 87.3 L 312.9 86.4 L 314.6 85.5 L 316.3 84.6 L 317.9 83.7 L 319.6 82.8 L 321.3 81.9 L 322.9 81 L 324.6 80.1 L 326.3 79.2 L 328 78.3 L 329.6 77.5 L 331.3 76.6 L 333 75.7 L 334.7 74.8 L 336.3 73.9 L 338 73 L 339.7 72.1 L 341.3 71.2 L 343 70.3 L 344.7 69.4 L 346.4 68.5 L 348 67.7 L 349.7 66.8 L 351.4 65.9 L 353.1 65 L 354.7 64.1 L 356.4 63.2 L 358.1 62.3 L 359.7 61.4 L 361.4 60.5 L 363.1 59.6 L 364.8 58.7 L 366.4 57.9 L 368.1 57 L 369.8 56.1 L 371.5 55.2 L 373.1 54.3 L 374.8 53.4 L 376.5 52.5 L 378.1 51.6 L 379.8 50.7 L 381.5 49.8 L 383.2 48.9 L 384.8 48.1 L 386.5 47.2 L 388.2 46.3 L 389.9 45.4 L 391.5 44.5 L 393.2 43.6 L 394.9 42.7 L 396.5 41.8" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 62 220 L 63.7 207.4 L 65.3 202.2 L 67 198.2 L 68.7 194.8 L 70.4 191.8 L 72 189.1 L 73.7 186.7 L 75.4 184.4 L 77.1 182.2 L 78.7 180.2 L 80.4 178.2 L 82.1 176.4 L 83.7 174.6 L 85.4 172.9 L 87.1 171.2 L 88.8 169.6 L 90.4 168.1 L 92.1 166.5 L 93.8 165.1 L 95.5 163.7 L 97.1 162.3 L 98.8 160.9 L 100.5 159.6 L 102.1 158.3 L 103.8 157 L 105.5 155.8 L 107.2 154.5 L 108.8 153.3 L 110.5 152.2 L 112.2 151 L 113.9 149.8 L 115.5 148.7 L 117.2 147.6 L 118.9 146.5 L 120.5 145.5 L 122.2 144.4 L 123.9 143.4 L 125.6 142.3 L 127.2 141.3 L 128.9 140.3 L 130.6 139.3 L 132.3 138.3 L 133.9 137.4 L 135.6 136.4 L 137.3 135.5 L 138.9 134.5 L 140.6 133.6 L 142.3 132.7 L 144 131.8 L 145.6 130.9 L 147.3 130 L 149 129.1 L 150.7 128.3 L 152.3 127.4 L 154 126.6 L 155.7 125.7 L 157.3 124.9 L 159 124 L 160.7 123.2 L 162.4 122.4 L 164 121.6 L 165.7 120.8 L 167.4 120 L 169.1 119.2 L 170.7 118.4 L 172.4 117.6 L 174.1 116.9 L 175.7 116.1 L 177.4 115.3 L 179.1 114.6 L 180.8 113.8 L 182.4 113.1 L 184.1 112.4 L 185.8 111.6 L 187.5 110.9 L 189.1 110.2 L 190.8 109.4 L 192.5 108.7 L 194.1 108 L 195.8 107.3 L 197.5 106.6 L 199.2 105.9 L 200.8 105.2 L 202.5 104.5 L 204.2 103.8 L 205.9 103.2 L 207.5 102.5 L 209.2 101.8 L 210.9 101.1 L 212.5 100.5 L 214.2 99.8 L 215.9 99.2 L 217.6 98.5 L 219.2 97.8 L 220.9 97.2 L 222.6 96.6 L 224.3 95.9 L 225.9 95.3 L 227.6 94.6 L 229.3 94 L 230.9 93.4 L 232.6 92.8 L 234.3 92.1 L 236 91.5 L 237.6 90.9 L 239.3 90.3 L 241 89.7 L 242.7 89.1 L 244.3 88.5 L 246 87.9 L 247.7 87.3 L 249.3 86.7 L 251 86.1 L 252.7 85.5 L 254.4 84.9 L 256 84.3 L 257.7 83.7 L 259.4 83.1 L 261.1 82.6 L 262.7 82 L 264.4 81.4 L 266.1 80.8 L 267.7 80.3 L 269.4 79.7 L 271.1 79.1 L 272.8 78.6 L 274.4 78 L 276.1 77.5 L 277.8 76.9 L 279.5 76.3 L 281.1 75.8 L 282.8 75.2 L 284.5 74.7 L 286.1 74.2 L 287.8 73.6 L 289.5 73.1 L 291.2 72.5 L 292.8 72 L 294.5 71.5 L 296.2 70.9 L 297.9 70.4 L 299.5 69.9 L 301.2 69.3 L 302.9 68.8 L 304.5 68.3 L 306.2 67.8 L 307.9 67.2 L 309.6 66.7 L 311.2 66.2 L 312.9 65.7 L 314.6 65.2 L 316.3 64.7 L 317.9 64.2 L 319.6 63.6 L 321.3 63.1 L 322.9 62.6 L 324.6 62.1 L 326.3 61.6 L 328 61.1 L 329.6 60.6 L 331.3 60.1 L 333 59.6 L 334.7 59.1 L 336.3 58.6 L 338 58.2 L 339.7 57.7 L 341.3 57.2 L 343 56.7 L 344.7 56.2 L 346.4 55.7 L 348 55.2 L 349.7 54.8 L 351.4 54.3 L 353.1 53.8 L 354.7 53.3 L 356.4 52.9 L 358.1 52.4 L 359.7 51.9 L 361.4 51.4 L 363.1 51 L 364.8 50.5 L 366.4 50 L 368.1 49.6 L 369.8 49.1 L 371.5 48.6 L 373.1 48.2 L 374.8 47.7 L 376.5 47.2 L 378.1 46.8 L 379.8 46.3 L 381.5 45.9 L 383.2 45.4 L 384.8 45 L 386.5 44.5 L 388.2 44.1 L 389.9 43.6 L 391.5 43.2 L 393.2 42.7 L 394.9 42.3 L 396.5 41.8" strokeWidth="2.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="269.4" y="131.5" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">h(t) = t</text>
            <text x="229.3" y="84" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">h(t) = √t</text>
            <text x="95.5" y="166.5" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">∫h′² = 1（属する）</text>
            <text x="95.5" y="187.9" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">∫h′² = ∞（属さない）</text>
        </svg>
    );
}

export function FigCylSums() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="円柱ウィーナー過程の級数の部分和">
            <defs>
                <marker id="fcs-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fcs-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fcs-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">N</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="132.8" y1="217" x2="132.8" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="132.8" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <line x1="203.5" y1="217" x2="203.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="203.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">20</text>
            <line x1="274.3" y1="217" x2="274.3" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="274.3" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">30</text>
            <line x1="345.1" y1="217" x2="345.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="345.1" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">40</text>
            <line x1="415.8" y1="217" x2="415.8" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="415.8" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">50</text>
            <line x1="59" y1="182.3" x2="65" y2="182.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="186.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="144.6" x2="65" y2="144.6" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="148.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="106.9" x2="65" y2="106.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="110.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="59" y1="69.2" x2="65" y2="69.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="73.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="59" y1="31.5" x2="65" y2="31.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="35.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <path d="M 69.1 182.3 L 76.2 163.5 L 83.2 150.9 L 90.3 141.5 L 97.4 133.9 L 104.5 127.7 L 111.5 122.3 L 118.6 117.6 L 125.7 113.4 L 132.8 109.6 L 139.8 106.2 L 146.9 103 L 154 100.1 L 161.1 97.4 L 168.2 94.9 L 175.2 92.6 L 182.3 90.4 L 189.4 88.3 L 196.5 86.3 L 203.5 84.4 L 210.6 82.6 L 217.7 80.9 L 224.8 79.2 L 231.8 77.7 L 238.9 76.2 L 246 74.7 L 253.1 73.3 L 260.2 72 L 267.2 70.7 L 274.3 69.4 L 281.4 68.2 L 288.5 67 L 295.5 65.9 L 302.6 64.8 L 309.7 63.7 L 316.8 62.7 L 323.8 61.6 L 330.9 60.6 L 338 59.7 L 345.1 58.7 L 352.2 57.8 L 359.2 56.9 L 366.3 56 L 373.4 55.2 L 380.5 54.3 L 387.5 53.5 L 394.6 52.7 L 401.7 51.9 L 408.8 51.2 L 415.8 50.4" strokeWidth="2.2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 69.1 182.3 L 76.2 169 L 83.2 161.7 L 90.3 157 L 97.4 153.6 L 104.5 151.1 L 111.5 149 L 118.6 147.4 L 125.7 146 L 132.8 144.8 L 139.8 143.8 L 146.9 142.9 L 154 142 L 161.1 141.3 L 168.2 140.7 L 175.2 140.1 L 182.3 139.6 L 189.4 139.1 L 196.5 138.6 L 203.5 138.2 L 210.6 137.8 L 217.7 137.4 L 224.8 137.1 L 231.8 136.8 L 238.9 136.5 L 246 136.2 L 253.1 135.9 L 260.2 135.7 L 267.2 135.4 L 274.3 135.2 L 281.4 135 L 288.5 134.8 L 295.5 134.6 L 302.6 134.4 L 309.7 134.2 L 316.8 134 L 323.8 133.8 L 330.9 133.7 L 338 133.5 L 345.1 133.4 L 352.2 133.2 L 359.2 133.1 L 366.3 133 L 373.4 132.8 L 380.5 132.7 L 387.5 132.6 L 394.6 132.5 L 401.7 132.4 L 408.8 132.2 L 415.8 132.1" strokeWidth="2.2" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <path d="M 69.1 182.3 L 76.2 172.9 L 83.2 168.7 L 90.3 166.3 L 97.4 164.8 L 104.5 163.8 L 111.5 163 L 118.6 162.4 L 125.7 162 L 132.8 161.6 L 139.8 161.3 L 146.9 161 L 154 160.8 L 161.1 160.6 L 168.2 160.4 L 175.2 160.3 L 182.3 160.2 L 189.4 160 L 196.5 159.9 L 203.5 159.8 L 210.6 159.8 L 217.7 159.7 L 224.8 159.6 L 231.8 159.5 L 238.9 159.5 L 246 159.4 L 253.1 159.4 L 260.2 159.3 L 267.2 159.3 L 274.3 159.2 L 281.4 159.2 L 288.5 159.2 L 295.5 159.1 L 302.6 159.1 L 309.7 159.1 L 316.8 159 L 323.8 159 L 330.9 159 L 338 159 L 345.1 158.9 L 352.2 158.9 L 359.2 158.9 L 366.3 158.9 L 373.4 158.8 L 380.5 158.8 L 387.5 158.8 L 394.6 158.8 L 401.7 158.8 L 408.8 158.8 L 415.8 158.7" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="62" y1="158" x2="430" y2="158" strokeWidth="1.0" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="62" y1="121.5" x2="430" y2="121.5" strokeWidth="1.0" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="422.9" y="172" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">π²/6 = 1.645</text>
            <text x="422.9" y="116.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">ζ(1.5) = 2.612</text>
            <text x="411.8" y="42.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">s = 0.5（発散）</text>
            <text x="246" y="127.7" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">s = 0.75</text>
            <text x="231.8" y="171" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">s = 1</text>
        </svg>
    );
}

export function FigStochConvVar() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="確率コンボリューションの分散">
            <defs>
                <marker id="fsc-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fsc-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fsc-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="121.4" y1="217" x2="121.4" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="121.4" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="180.7" y1="217" x2="180.7" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="180.7" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="240.1" y1="217" x2="240.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="240.1" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="299.4" y1="217" x2="299.4" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="299.4" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="358.8" y1="217" x2="358.8" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="358.8" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="418.1" y1="217" x2="418.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="418.1" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="59" y1="178.7" x2="65" y2="178.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="182.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="59" y1="137.5" x2="65" y2="137.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="141.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.4</text>
            <line x1="59" y1="96.2" x2="65" y2="96.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="100.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.6</text>
            <line x1="59" y1="54.9" x2="65" y2="54.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="58.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.8</text>
            <path d="M 62 214.3 L 65 167.1 L 68 148.4 L 70.9 135.2 L 73.9 124.9 L 76.9 116.5 L 79.8 109.3 L 82.8 103.1 L 85.8 97.7 L 88.7 93 L 91.7 88.7 L 94.7 85 L 97.6 81.6 L 100.6 78.6 L 103.6 75.9 L 106.5 73.4 L 109.5 71.2 L 112.5 69.2 L 115.4 67.4 L 118.4 65.8 L 121.4 64.3 L 124.3 63 L 127.3 61.8 L 130.3 60.7 L 133.2 59.7 L 136.2 58.8 L 139.2 58 L 142.2 57.3 L 145.1 56.6 L 148.1 56 L 151.1 55.5 L 154 55 L 157 54.5 L 160 54.1 L 162.9 53.8 L 165.9 53.5 L 168.9 53.2 L 171.8 52.9 L 174.8 52.7 L 177.8 52.4 L 180.7 52.2 L 183.7 52.1 L 186.7 51.9 L 189.6 51.7 L 192.6 51.6 L 195.6 51.5 L 198.5 51.4 L 201.5 51.3 L 204.5 51.2 L 207.4 51.1 L 210.4 51 L 213.4 51 L 216.3 50.9 L 219.3 50.9 L 222.3 50.8 L 225.2 50.8 L 228.2 50.7 L 231.2 50.7 L 234.1 50.7 L 237.1 50.6 L 240.1 50.6 L 243 50.6 L 246 50.6 L 249 50.5 L 251.9 50.5 L 254.9 50.5 L 257.9 50.5 L 260.9 50.5 L 263.8 50.5 L 266.8 50.5 L 269.8 50.4 L 272.7 50.4 L 275.7 50.4 L 278.7 50.4 L 281.6 50.4 L 284.6 50.4 L 287.6 50.4 L 290.5 50.4 L 293.5 50.4 L 296.5 50.4 L 299.4 50.4 L 302.4 50.4 L 305.4 50.4 L 308.3 50.4 L 311.3 50.4 L 314.3 50.4 L 317.2 50.4 L 320.2 50.4 L 323.2 50.4 L 326.1 50.4 L 329.1 50.4 L 332.1 50.4 L 335 50.4 L 338 50.4 L 341 50.4 L 343.9 50.4 L 346.9 50.4 L 349.9 50.4 L 352.8 50.4 L 355.8 50.4 L 358.8 50.4 L 361.7 50.4 L 364.7 50.4 L 367.7 50.3 L 370.6 50.3 L 373.6 50.3 L 376.6 50.3 L 379.6 50.3 L 382.5 50.3 L 385.5 50.3 L 388.5 50.3 L 391.4 50.3 L 394.4 50.3 L 397.4 50.3 L 400.3 50.3 L 403.3 50.3 L 406.3 50.3 L 409.2 50.3 L 412.2 50.3 L 415.2 50.3 L 418.1 50.3" strokeWidth="2.3" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 62 219.8 L 65 206.5 L 68 195.8 L 70.9 186.7 L 73.9 178.8 L 76.9 171.7 L 79.8 165.5 L 82.8 159.9 L 85.8 154.9 L 88.7 150.4 L 91.7 146.4 L 94.7 142.7 L 97.6 139.4 L 100.6 136.5 L 103.6 133.8 L 106.5 131.4 L 109.5 129.2 L 112.5 127.2 L 115.4 125.4 L 118.4 123.8 L 121.4 122.3 L 124.3 121 L 127.3 119.8 L 130.3 118.7 L 133.2 117.7 L 136.2 116.8 L 139.2 116 L 142.2 115.3 L 145.1 114.6 L 148.1 114 L 151.1 113.5 L 154 113 L 157 112.6 L 160 112.2 L 162.9 111.8 L 165.9 111.5 L 168.9 111.2 L 171.8 110.9 L 174.8 110.7 L 177.8 110.4 L 180.7 110.2 L 183.7 110.1 L 186.7 109.9 L 189.6 109.7 L 192.6 109.6 L 195.6 109.5 L 198.5 109.4 L 201.5 109.3 L 204.5 109.2 L 207.4 109.1 L 210.4 109 L 213.4 109 L 216.3 108.9 L 219.3 108.9 L 222.3 108.8 L 225.2 108.8 L 228.2 108.7 L 231.2 108.7 L 234.1 108.7 L 237.1 108.6 L 240.1 108.6 L 243 108.6 L 246 108.6 L 249 108.5 L 251.9 108.5 L 254.9 108.5 L 257.9 108.5 L 260.9 108.5 L 263.8 108.5 L 266.8 108.5 L 269.8 108.4 L 272.7 108.4 L 275.7 108.4 L 278.7 108.4 L 281.6 108.4 L 284.6 108.4 L 287.6 108.4 L 290.5 108.4 L 293.5 108.4 L 296.5 108.4 L 299.4 108.4 L 302.4 108.4 L 305.4 108.4 L 308.3 108.4 L 311.3 108.4 L 314.3 108.4 L 317.2 108.4 L 320.2 108.4 L 323.2 108.4 L 326.1 108.4 L 329.1 108.4 L 332.1 108.4 L 335 108.4 L 338 108.4 L 341 108.4 L 343.9 108.4 L 346.9 108.4 L 349.9 108.4 L 352.8 108.4 L 355.8 108.4 L 358.8 108.4 L 361.7 108.4 L 364.7 108.4 L 367.7 108.4 L 370.6 108.4 L 373.6 108.4 L 376.6 108.4 L 379.6 108.4 L 382.5 108.4 L 385.5 108.4 L 388.5 108.4 L 391.4 108.4 L 394.4 108.4 L 397.4 108.4 L 400.3 108.4 L 403.3 108.4 L 406.3 108.4 L 409.2 108.4 L 412.2 108.4 L 415.2 108.4 L 418.1 108.4" strokeWidth="2.3" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="62" y1="50.3" x2="430" y2="50.3" strokeWidth="1.0" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="62" y1="108.3" x2="430" y2="108.3" strokeWidth="1.0" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="427" y="44.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">π²/12 = 0.8225</text>
            <text x="427" y="102.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">π⁴/180 = 0.5412</text>
            <circle cx="67.9" cy="148.6" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="91.7" cy="88.7" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="121.4" cy="64.3" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="180.7" y="151.9" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">q_k = 1</text>
            <text x="216.3" y="166.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">q_k = k⁻²</text>
        </svg>
    );
}

export function FigOUModes() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="OU 過程の各モードの分散">
            <defs>
                <marker id="fou-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fou-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fou-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="149.6" y1="217" x2="149.6" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="149.6" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="237.2" y1="217" x2="237.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="237.2" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="324.9" y1="217" x2="324.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="324.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.5</text>
            <line x1="412.5" y1="217" x2="412.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="412.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="186.2" x2="65" y2="186.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="190.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.1</text>
            <line x1="59" y1="152.4" x2="65" y2="152.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="156.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="59" y1="118.6" x2="65" y2="118.6" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="122.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.3</text>
            <line x1="59" y1="84.8" x2="65" y2="84.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="88.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.4</text>
            <line x1="59" y1="51" x2="65" y2="51" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="55" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <path d="M 62 220 L 63.8 216.7 L 65.5 213.4 L 67.3 210.2 L 69 207 L 70.8 203.9 L 72.5 200.9 L 74.3 197.9 L 76 195 L 77.8 192.2 L 79.5 189.4 L 81.3 186.6 L 83 183.9 L 84.8 181.3 L 86.5 178.7 L 88.3 176.2 L 90 173.7 L 91.8 171.3 L 93.5 168.9 L 95.3 166.6 L 97 164.3 L 98.8 162.1 L 100.6 159.9 L 102.3 157.7 L 104.1 155.6 L 105.8 153.5 L 107.6 151.5 L 109.3 149.5 L 111.1 147.5 L 112.8 145.6 L 114.6 143.8 L 116.3 141.9 L 118.1 140.1 L 119.8 138.4 L 121.6 136.6 L 123.3 134.9 L 125.1 133.3 L 126.8 131.7 L 128.6 130.1 L 130.3 128.5 L 132.1 127 L 133.8 125.5 L 135.6 124 L 137.4 122.5 L 139.1 121.1 L 140.9 119.7 L 142.6 118.4 L 144.4 117 L 146.1 115.7 L 147.9 114.4 L 149.6 113.2 L 151.4 112 L 153.1 110.8 L 154.9 109.6 L 156.6 108.4 L 158.4 107.3 L 160.1 106.2 L 161.9 105.1 L 163.6 104 L 165.4 103 L 167.1 101.9 L 168.9 100.9 L 170.6 99.9 L 172.4 99 L 174.2 98 L 175.9 97.1 L 177.7 96.2 L 179.4 95.3 L 181.2 94.4 L 182.9 93.5 L 184.7 92.7 L 186.4 91.9 L 188.2 91.1 L 189.9 90.3 L 191.7 89.5 L 193.4 88.7 L 195.2 88 L 196.9 87.3 L 198.7 86.5 L 200.4 85.8 L 202.2 85.1 L 203.9 84.5 L 205.7 83.8 L 207.4 83.2 L 209.2 82.5 L 211 81.9 L 212.7 81.3 L 214.5 80.7 L 216.2 80.1 L 218 79.5 L 219.7 79 L 221.5 78.4 L 223.2 77.9 L 225 77.3 L 226.7 76.8 L 228.5 76.3 L 230.2 75.8 L 232 75.3 L 233.7 74.8 L 235.5 74.4 L 237.2 73.9 L 239 73.4 L 240.7 73 L 242.5 72.6 L 244.2 72.1 L 246 71.7 L 247.8 71.3 L 249.5 70.9 L 251.3 70.5 L 253 70.1 L 254.8 69.8 L 256.5 69.4 L 258.3 69 L 260 68.7 L 261.8 68.3 L 263.5 68 L 265.3 67.6 L 267 67.3 L 268.8 67 L 270.5 66.7 L 272.3 66.4 L 274 66.1 L 275.8 65.8 L 277.5 65.5 L 279.3 65.2 L 281 64.9 L 282.8 64.6 L 284.6 64.4 L 286.3 64.1 L 288.1 63.8 L 289.8 63.6 L 291.6 63.3 L 293.3 63.1 L 295.1 62.9 L 296.8 62.6 L 298.6 62.4 L 300.3 62.2 L 302.1 61.9 L 303.8 61.7 L 305.6 61.5 L 307.3 61.3 L 309.1 61.1 L 310.8 60.9 L 312.6 60.7 L 314.3 60.5 L 316.1 60.3 L 317.8 60.1 L 319.6 60 L 321.4 59.8 L 323.1 59.6 L 324.9 59.4 L 326.6 59.3 L 328.4 59.1 L 330.1 59 L 331.9 58.8 L 333.6 58.6 L 335.4 58.5 L 337.1 58.3 L 338.9 58.2 L 340.6 58.1 L 342.4 57.9 L 344.1 57.8 L 345.9 57.7 L 347.6 57.5 L 349.4 57.4 L 351.1 57.3 L 352.9 57.1 L 354.6 57 L 356.4 56.9 L 358.2 56.8 L 359.9 56.7 L 361.7 56.6 L 363.4 56.5 L 365.2 56.3 L 366.9 56.2 L 368.7 56.1 L 370.4 56 L 372.2 55.9 L 373.9 55.8 L 375.7 55.7 L 377.4 55.7 L 379.2 55.6 L 380.9 55.5 L 382.7 55.4 L 384.4 55.3 L 386.2 55.2 L 387.9 55.1 L 389.7 55 L 391.4 55 L 393.2 54.9 L 395 54.8 L 396.7 54.7 L 398.5 54.7 L 400.2 54.6 L 402 54.5 L 403.7 54.5 L 405.5 54.4 L 407.2 54.3 L 409 54.3 L 410.7 54.2 L 412.5 54.1" strokeWidth="2.3" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="62" y1="51" x2="430" y2="51" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 62 220 L 63.8 216.8 L 65.5 213.8 L 67.3 211 L 69 208.4 L 70.8 206.1 L 72.5 203.9 L 74.3 201.9 L 76 200 L 77.8 198.3 L 79.5 196.7 L 81.3 195.3 L 83 193.9 L 84.8 192.7 L 86.5 191.5 L 88.3 190.5 L 90 189.5 L 91.8 188.6 L 93.5 187.8 L 95.3 187 L 97 186.3 L 98.8 185.6 L 100.6 185 L 102.3 184.5 L 104.1 184 L 105.8 183.5 L 107.6 183 L 109.3 182.6 L 111.1 182.3 L 112.8 181.9 L 114.6 181.6 L 116.3 181.3 L 118.1 181 L 119.8 180.8 L 121.6 180.5 L 123.3 180.3 L 125.1 180.1 L 126.8 179.9 L 128.6 179.8 L 130.3 179.6 L 132.1 179.5 L 133.8 179.3 L 135.6 179.2 L 137.4 179.1 L 139.1 179 L 140.9 178.9 L 142.6 178.8 L 144.4 178.7 L 146.1 178.7 L 147.9 178.6 L 149.6 178.5 L 151.4 178.5 L 153.1 178.4 L 154.9 178.4 L 156.6 178.3 L 158.4 178.3 L 160.1 178.2 L 161.9 178.2 L 163.6 178.2 L 165.4 178.1 L 167.1 178.1 L 168.9 178.1 L 170.6 178.1 L 172.4 178 L 174.2 178 L 175.9 178 L 177.7 178 L 179.4 178 L 181.2 177.9 L 182.9 177.9 L 184.7 177.9 L 186.4 177.9 L 188.2 177.9 L 189.9 177.9 L 191.7 177.9 L 193.4 177.9 L 195.2 177.9 L 196.9 177.8 L 198.7 177.8 L 200.4 177.8 L 202.2 177.8 L 203.9 177.8 L 205.7 177.8 L 207.4 177.8 L 209.2 177.8 L 211 177.8 L 212.7 177.8 L 214.5 177.8 L 216.2 177.8 L 218 177.8 L 219.7 177.8 L 221.5 177.8 L 223.2 177.8 L 225 177.8 L 226.7 177.8 L 228.5 177.8 L 230.2 177.8 L 232 177.8 L 233.7 177.8 L 235.5 177.8 L 237.2 177.8 L 239 177.8 L 240.7 177.8 L 242.5 177.8 L 244.2 177.8 L 246 177.8 L 247.8 177.8 L 249.5 177.8 L 251.3 177.8 L 253 177.8 L 254.8 177.8 L 256.5 177.8 L 258.3 177.8 L 260 177.8 L 261.8 177.8 L 263.5 177.8 L 265.3 177.8 L 267 177.8 L 268.8 177.8 L 270.5 177.8 L 272.3 177.8 L 274 177.8 L 275.8 177.8 L 277.5 177.8 L 279.3 177.8 L 281 177.8 L 282.8 177.8 L 284.6 177.8 L 286.3 177.8 L 288.1 177.8 L 289.8 177.8 L 291.6 177.8 L 293.3 177.8 L 295.1 177.8 L 296.8 177.8 L 298.6 177.8 L 300.3 177.8 L 302.1 177.8 L 303.8 177.8 L 305.6 177.8 L 307.3 177.8 L 309.1 177.8 L 310.8 177.8 L 312.6 177.8 L 314.3 177.8 L 316.1 177.8 L 317.8 177.8 L 319.6 177.8 L 321.4 177.8 L 323.1 177.8 L 324.9 177.8 L 326.6 177.8 L 328.4 177.8 L 330.1 177.8 L 331.9 177.8 L 333.6 177.8 L 335.4 177.8 L 337.1 177.8 L 338.9 177.8 L 340.6 177.8 L 342.4 177.8 L 344.1 177.8 L 345.9 177.8 L 347.6 177.8 L 349.4 177.8 L 351.1 177.8 L 352.9 177.8 L 354.6 177.8 L 356.4 177.8 L 358.2 177.8 L 359.9 177.8 L 361.7 177.8 L 363.4 177.8 L 365.2 177.8 L 366.9 177.8 L 368.7 177.8 L 370.4 177.8 L 372.2 177.8 L 373.9 177.8 L 375.7 177.8 L 377.4 177.8 L 379.2 177.8 L 380.9 177.8 L 382.7 177.8 L 384.4 177.8 L 386.2 177.8 L 387.9 177.8 L 389.7 177.8 L 391.4 177.8 L 393.2 177.8 L 395 177.8 L 396.7 177.8 L 398.5 177.8 L 400.2 177.8 L 402 177.8 L 403.7 177.8 L 405.5 177.8 L 407.2 177.8 L 409 177.8 L 410.7 177.8 L 412.5 177.8" strokeWidth="2.3" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="62" y1="177.8" x2="430" y2="177.8" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 62 220 L 63.8 216.9 L 65.5 214.3 L 67.3 212.2 L 69 210.4 L 70.8 208.9 L 72.5 207.6 L 74.3 206.6 L 76 205.7 L 77.8 204.9 L 79.5 204.3 L 81.3 203.8 L 83 203.4 L 84.8 203 L 86.5 202.7 L 88.3 202.5 L 90 202.3 L 91.8 202.1 L 93.5 202 L 95.3 201.8 L 97 201.7 L 98.8 201.7 L 100.6 201.6 L 102.3 201.5 L 104.1 201.5 L 105.8 201.4 L 107.6 201.4 L 109.3 201.4 L 111.1 201.3 L 112.8 201.3 L 114.6 201.3 L 116.3 201.3 L 118.1 201.3 L 119.8 201.3 L 121.6 201.3 L 123.3 201.3 L 125.1 201.3 L 126.8 201.3 L 128.6 201.2 L 130.3 201.2 L 132.1 201.2 L 133.8 201.2 L 135.6 201.2 L 137.4 201.2 L 139.1 201.2 L 140.9 201.2 L 142.6 201.2 L 144.4 201.2 L 146.1 201.2 L 147.9 201.2 L 149.6 201.2 L 151.4 201.2 L 153.1 201.2 L 154.9 201.2 L 156.6 201.2 L 158.4 201.2 L 160.1 201.2 L 161.9 201.2 L 163.6 201.2 L 165.4 201.2 L 167.1 201.2 L 168.9 201.2 L 170.6 201.2 L 172.4 201.2 L 174.2 201.2 L 175.9 201.2 L 177.7 201.2 L 179.4 201.2 L 181.2 201.2 L 182.9 201.2 L 184.7 201.2 L 186.4 201.2 L 188.2 201.2 L 189.9 201.2 L 191.7 201.2 L 193.4 201.2 L 195.2 201.2 L 196.9 201.2 L 198.7 201.2 L 200.4 201.2 L 202.2 201.2 L 203.9 201.2 L 205.7 201.2 L 207.4 201.2 L 209.2 201.2 L 211 201.2 L 212.7 201.2 L 214.5 201.2 L 216.2 201.2 L 218 201.2 L 219.7 201.2 L 221.5 201.2 L 223.2 201.2 L 225 201.2 L 226.7 201.2 L 228.5 201.2 L 230.2 201.2 L 232 201.2 L 233.7 201.2 L 235.5 201.2 L 237.2 201.2 L 239 201.2 L 240.7 201.2 L 242.5 201.2 L 244.2 201.2 L 246 201.2 L 247.8 201.2 L 249.5 201.2 L 251.3 201.2 L 253 201.2 L 254.8 201.2 L 256.5 201.2 L 258.3 201.2 L 260 201.2 L 261.8 201.2 L 263.5 201.2 L 265.3 201.2 L 267 201.2 L 268.8 201.2 L 270.5 201.2 L 272.3 201.2 L 274 201.2 L 275.8 201.2 L 277.5 201.2 L 279.3 201.2 L 281 201.2 L 282.8 201.2 L 284.6 201.2 L 286.3 201.2 L 288.1 201.2 L 289.8 201.2 L 291.6 201.2 L 293.3 201.2 L 295.1 201.2 L 296.8 201.2 L 298.6 201.2 L 300.3 201.2 L 302.1 201.2 L 303.8 201.2 L 305.6 201.2 L 307.3 201.2 L 309.1 201.2 L 310.8 201.2 L 312.6 201.2 L 314.3 201.2 L 316.1 201.2 L 317.8 201.2 L 319.6 201.2 L 321.4 201.2 L 323.1 201.2 L 324.9 201.2 L 326.6 201.2 L 328.4 201.2 L 330.1 201.2 L 331.9 201.2 L 333.6 201.2 L 335.4 201.2 L 337.1 201.2 L 338.9 201.2 L 340.6 201.2 L 342.4 201.2 L 344.1 201.2 L 345.9 201.2 L 347.6 201.2 L 349.4 201.2 L 351.1 201.2 L 352.9 201.2 L 354.6 201.2 L 356.4 201.2 L 358.2 201.2 L 359.9 201.2 L 361.7 201.2 L 363.4 201.2 L 365.2 201.2 L 366.9 201.2 L 368.7 201.2 L 370.4 201.2 L 372.2 201.2 L 373.9 201.2 L 375.7 201.2 L 377.4 201.2 L 379.2 201.2 L 380.9 201.2 L 382.7 201.2 L 384.4 201.2 L 386.2 201.2 L 387.9 201.2 L 389.7 201.2 L 391.4 201.2 L 393.2 201.2 L 395 201.2 L 396.7 201.2 L 398.5 201.2 L 400.2 201.2 L 402 201.2 L 403.7 201.2 L 405.5 201.2 L 407.2 201.2 L 409 201.2 L 410.7 201.2 L 412.5 201.2" strokeWidth="2.3" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="62" y1="201.2" x2="430" y2="201.2" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="237.2" cy="73.9" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <text x="245.2" y="89.9" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.4323</text>
            <text x="426.5" y="46" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.5</text>
            <text x="426.5" y="172.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">0.125</text>
            <text x="426.5" y="196.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.0556</text>
            <text x="140.9" y="78.1" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">k = 1</text>
            <text x="237.2" y="167.6" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">k = 2</text>
            <text x="237.2" y="192" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">k = 3</text>
        </svg>
    );
}

export function FigRegThreshold() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="正則性の臨界指数">
            <defs>
                <marker id="frt-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#frt-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#frt-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">a</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">σ</text>
            <line x1="132.8" y1="217" x2="132.8" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="132.8" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="203.5" y1="217" x2="203.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="203.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="274.3" y1="217" x2="274.3" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="274.3" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="345.1" y1="217" x2="345.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="345.1" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="415.8" y1="217" x2="415.8" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="415.8" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="59" y1="189.4" x2="65" y2="189.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="193.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.25</text>
            <line x1="59" y1="158.8" x2="65" y2="158.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="162.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="59" y1="97.5" x2="65" y2="97.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="101.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="66.9" x2="65" y2="66.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="70.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.25</text>
            <path d="M 62 220 L 415.8 220 L 415.8 36.2 L 62 189.4 Z" strokeWidth="0.1" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="62" y1="189.4" x2="415.8" y2="36.2" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="62" y1="97.5" x2="430" y2="97.5" strokeWidth="1.8" strokeDasharray="6 4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="274.3" cy="97.5" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="282.3" y="115.5" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a = 3</text>
            <text x="69.1" y="91.5" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">σ = 1（D(A)）</text>
            <text x="316.8" y="50.2" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">σ = (1 + a)/4</text>
            <text x="231.8" y="183.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">X(t) ∈ D((−A)^σ)</text>
        </svg>
    );
}

export function FigPointVariance() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="中点での分散">
            <defs>
                <marker id="fpv-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fpv-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fpv-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="149.6" y1="217" x2="149.6" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="149.6" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="237.2" y1="217" x2="237.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="237.2" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="324.9" y1="217" x2="324.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="324.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.5</text>
            <line x1="412.5" y1="217" x2="412.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="412.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="177.4" x2="65" y2="177.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="181.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.1</text>
            <line x1="59" y1="134.8" x2="65" y2="134.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="138.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="59" y1="92.2" x2="65" y2="92.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="96.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.3</text>
            <line x1="59" y1="49.6" x2="65" y2="49.6" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="53.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.4</text>
            <path d="M 62.1 216.2 L 65 197.8 L 67.9 188.8 L 70.8 181.8 L 73.8 176 L 76.7 170.8 L 79.6 166.1 L 82.5 161.8 L 85.4 157.8 L 88.4 154.1 L 91.3 150.5 L 94.2 147.2 L 97.1 143.9 L 100 140.9 L 103 137.9 L 105.9 135.1 L 108.8 132.3 L 111.7 129.7 L 114.6 127.1 L 117.6 124.7 L 120.5 122.3 L 123.4 120 L 126.3 117.8 L 129.2 115.7 L 132.2 113.6 L 135.1 111.6 L 138 109.7 L 140.9 107.8 L 143.8 106 L 146.8 104.3 L 149.7 102.6 L 152.6 100.9 L 155.5 99.3 L 158.4 97.8 L 161.4 96.3 L 164.3 94.9 L 167.2 93.5 L 170.1 92.2 L 173 90.9 L 176 89.6 L 178.9 88.4 L 181.8 87.3 L 184.7 86.1 L 187.6 85 L 190.6 84 L 193.5 82.9 L 196.4 82 L 199.3 81 L 202.2 80.1 L 205.2 79.2 L 208.1 78.3 L 211 77.5 L 213.9 76.7 L 216.8 75.9 L 219.8 75.1 L 222.7 74.4 L 225.6 73.7 L 228.5 73 L 231.4 72.3 L 234.4 71.7 L 237.3 71 L 240.2 70.4 L 243.1 69.9 L 246 69.3 L 249 68.8 L 251.9 68.2 L 254.8 67.7 L 257.7 67.2 L 260.6 66.8 L 263.6 66.3 L 266.5 65.8 L 269.4 65.4 L 272.3 65 L 275.2 64.6 L 278.2 64.2 L 281.1 63.8 L 284 63.5 L 286.9 63.1 L 289.8 62.8 L 292.8 62.4 L 295.7 62.1 L 298.6 61.8 L 301.5 61.5 L 304.4 61.2 L 307.4 60.9 L 310.3 60.7 L 313.2 60.4 L 316.1 60.2 L 319 59.9 L 322 59.7 L 324.9 59.5 L 327.8 59.2 L 330.7 59 L 333.6 58.8 L 336.6 58.6 L 339.5 58.4 L 342.4 58.2 L 345.3 58 L 348.2 57.9 L 351.2 57.7 L 354.1 57.5 L 357 57.4 L 359.9 57.2 L 362.8 57.1 L 365.8 56.9 L 368.7 56.8 L 371.6 56.7 L 374.5 56.5 L 377.4 56.4 L 380.4 56.3 L 383.3 56.2 L 386.2 56.1 L 389.1 55.9 L 392 55.8 L 395 55.7 L 397.9 55.6 L 400.8 55.5 L 403.7 55.4 L 406.6 55.4 L 409.6 55.3 L 412.5 55.2" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="62" y1="52.7" x2="430" y2="52.7" strokeWidth="1.0" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="426.5" y="46.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π/8 = 0.3927</text>
            <circle cx="63.8" cy="203" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="79.5" cy="166.3" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="237.2" cy="71" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <text x="73.8" y="205" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.0399</text>
            <text x="87.5" y="182.3" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.1261</text>
            <text x="237.2" y="91" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.3496</text>
        </svg>
    );
}

export function FigContraction() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="縮小の係数">
            <defs>
                <marker id="fct-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fct-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fct-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">λ</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="149.6" y1="217" x2="149.6" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="149.6" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="237.2" y1="217" x2="237.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="237.2" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <line x1="324.9" y1="217" x2="324.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="324.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">15</text>
            <line x1="412.5" y1="217" x2="412.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="412.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">20</text>
            <line x1="59" y1="173.3" x2="65" y2="173.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="177.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="59" y1="126.7" x2="65" y2="126.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="130.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="80" x2="65" y2="80" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="84" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.5</text>
            <line x1="59" y1="33.3" x2="65" y2="33.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="37.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <path d="M 76.5 36.6 L 79.3 56.9 L 82.2 71.7 L 85 83.2 L 87.8 92.2 L 90.7 99.6 L 93.5 105.8 L 96.4 111 L 99.2 115.5 L 102.1 119.4 L 104.9 122.9 L 107.8 126 L 110.6 128.7 L 113.5 131.2 L 116.3 133.5 L 119.2 135.5 L 122 137.4 L 124.9 139.2 L 127.7 140.8 L 130.6 142.3 L 133.4 143.7 L 136.3 145 L 139.1 146.2 L 142 147.3 L 144.8 148.4 L 147.6 149.4 L 150.5 150.4 L 153.3 151.3 L 156.2 152.2 L 159 153 L 161.9 153.8 L 164.7 154.5 L 167.6 155.3 L 170.4 155.9 L 173.3 156.6 L 176.1 157.2 L 179 157.8 L 181.8 158.4 L 184.7 159 L 187.5 159.5 L 190.4 160 L 193.2 160.5 L 196.1 161 L 198.9 161.5 L 201.8 161.9 L 204.6 162.4 L 207.4 162.8 L 210.3 163.2 L 213.1 163.6 L 216 164 L 218.8 164.4 L 221.7 164.7 L 224.5 165.1 L 227.4 165.4 L 230.2 165.8 L 233.1 166.1 L 235.9 166.4 L 238.8 166.7 L 241.6 167 L 244.5 167.3 L 247.3 167.6 L 250.2 167.9 L 253 168.2 L 255.9 168.4 L 258.7 168.7 L 261.6 169 L 264.4 169.2 L 267.2 169.4 L 270.1 169.7 L 272.9 169.9 L 275.8 170.2 L 278.6 170.4 L 281.5 170.6 L 284.3 170.8 L 287.2 171 L 290 171.2 L 292.9 171.4 L 295.7 171.6 L 298.6 171.8 L 301.4 172 L 304.3 172.2 L 307.1 172.4 L 310 172.6 L 312.8 172.8 L 315.7 173 L 318.5 173.1 L 321.4 173.3 L 324.2 173.5 L 327 173.6 L 329.9 173.8 L 332.7 174 L 335.6 174.1 L 338.4 174.3 L 341.3 174.4 L 344.1 174.6 L 347 174.7 L 349.8 174.9 L 352.7 175 L 355.5 175.2 L 358.4 175.3 L 361.2 175.4 L 364.1 175.6 L 366.9 175.7 L 369.8 175.8 L 372.6 176 L 375.5 176.1 L 378.3 176.2 L 381.2 176.4 L 384 176.5 L 386.8 176.6 L 389.7 176.7 L 392.5 176.8 L 395.4 177 L 398.2 177.1 L 401.1 177.2 L 403.9 177.3 L 406.8 177.4 L 409.6 177.5 L 412.5 177.6" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="62" y1="126.7" x2="430" y2="126.7" strokeWidth="1.4" strokeDasharray="5 3" className="stroke-red-600 dark:stroke-red-400" />
            <text x="426.5" y="120.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <circle cx="79.5" cy="58.2" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="97" cy="112.1" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="149.6" cy="150.1" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="237.2" cy="166.5" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="412.5" cy="177.6" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <text x="157.6" y="166.1" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.749</text>
            <text x="87.5" y="54.2" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1.734</text>
            <text x="246" y="144.7" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">縮小写像になる領域</text>
        </svg>
    );
}

export function FigIncrements() {
    return (
        <svg viewBox="0 0 460 250" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="増分の分散">
            <line x1="48" y1="200" x2="215" y2="200" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="48" y1="200" x2="48" y2="36" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="67.3" y1="200" x2="67.3" y2="204" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="67.3" y="217" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻³</text>
            <line x1="131.5" y1="200" x2="131.5" y2="204" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="131.5" y="217" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻²</text>
            <line x1="195.7" y1="200" x2="195.7" y2="204" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="195.7" y="217" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻¹</text>
            <line x1="44" y1="200" x2="48" y2="200" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="204" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻³</text>
            <line x1="44" y1="145.3" x2="48" y2="145.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="149.3" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻²</text>
            <line x1="44" y1="90.7" x2="48" y2="90.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="94.7" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻¹</text>
            <line x1="44" y1="36" x2="48" y2="36" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="40" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁰</text>
            <line x1="54.4" y1="137.1" x2="202.2" y2="74.2" strokeWidth="1.4" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 195.7 77 L 131.5 104.3 L 67.3 131.6" strokeWidth="1.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="195.7" cy="77" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="131.5" cy="104.3" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="67.3" cy="131.6" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="130" y="24" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">E|Δₜ X|²（h）</text>
            <text x="163.6" y="122.6" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">傾き 1/2</text>
            <line x1="283" y1="200" x2="450" y2="200" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="283" y1="200" x2="283" y2="36" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="302.3" y1="200" x2="302.3" y2="204" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="302.3" y="217" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻³</text>
            <line x1="366.5" y1="200" x2="366.5" y2="204" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="366.5" y="217" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻²</text>
            <line x1="430.7" y1="200" x2="430.7" y2="204" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="430.7" y="217" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻¹</text>
            <line x1="279" y1="200" x2="283" y2="200" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="277" y="204" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻⁴</text>
            <line x1="279" y1="145.3" x2="283" y2="145.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="277" y="149.3" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻³</text>
            <line x1="279" y1="90.7" x2="283" y2="90.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="277" y="94.7" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻²</text>
            <line x1="279" y1="36" x2="283" y2="36" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="277" y="40" fontSize="11" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻¹</text>
            <line x1="289.4" y1="172.7" x2="437.2" y2="47" strokeWidth="1.4" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 430.7 53.3 L 366.5 107.2 L 302.3 162.2" strokeWidth="1.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="430.7" cy="53.3" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="366.5" cy="107.2" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="302.3" cy="162.2" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="365" y="24" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">E|Δₓ X|²（d）</text>
            <text x="398.6" y="111.8" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">傾き 1</text>
        </svg>
    );
}

export function FigDalang() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ダラン積分">
            <defs>
                <marker id="fdl-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fdl-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fdl-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">β</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="149.6" y1="217" x2="149.6" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="149.6" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="237.2" y1="217" x2="237.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="237.2" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="324.9" y1="217" x2="324.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="324.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.5</text>
            <line x1="412.5" y1="217" x2="412.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="412.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="187.3" x2="65" y2="187.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="191.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="154.7" x2="65" y2="154.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="158.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="59" y1="122" x2="65" y2="122" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="126" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="59" y1="89.3" x2="65" y2="89.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="93.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="59" y1="56.7" x2="65" y2="56.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="60.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <path d="M 77.6 35.5 L 78.7 47.9 L 79.8 58.8 L 81 68.3 L 82.1 76.8 L 83.2 84.3 L 84.4 91.1 L 85.5 97.3 L 86.6 102.8 L 87.8 107.9 L 88.9 112.5 L 90 116.8 L 91.2 120.7 L 92.3 124.3 L 93.4 127.7 L 94.6 130.8 L 95.7 133.7 L 96.8 136.5 L 98 139 L 99.1 141.4 L 100.2 143.6 L 101.4 145.7 L 102.5 147.7 L 103.6 149.6 L 104.8 151.4 L 105.9 153.1 L 107 154.7 L 108.2 156.2 L 109.3 157.6 L 110.4 159 L 111.6 160.3 L 112.7 161.5 L 113.8 162.7 L 115 163.9 L 116.1 165 L 117.2 166 L 118.4 167 L 119.5 167.9 L 120.6 168.9 L 121.8 169.7 L 122.9 170.6 L 124 171.4 L 125.2 172.2 L 126.3 172.9 L 127.4 173.6 L 128.6 174.3 L 129.7 175 L 130.8 175.7 L 132 176.3 L 133.1 176.9 L 134.2 177.5 L 135.4 178 L 136.5 178.6 L 137.6 179.1 L 138.8 179.6 L 139.9 180.1 L 141 180.6 L 142.2 181 L 143.3 181.5 L 144.4 181.9 L 145.6 182.3 L 146.7 182.7 L 147.8 183.1 L 149 183.5 L 150.1 183.9 L 151.2 184.2 L 152.4 184.6 L 153.5 184.9 L 154.6 185.2 L 155.8 185.6 L 156.9 185.9 L 158 186.2 L 159.2 186.5 L 160.3 186.7 L 161.4 187 L 162.6 187.3 L 163.7 187.5 L 164.8 187.8 L 166 188 L 167.1 188.3 L 168.2 188.5 L 169.4 188.7 L 170.5 188.9 L 171.6 189.2 L 172.8 189.4 L 173.9 189.6 L 175 189.8 L 176.2 189.9 L 177.3 190.1 L 178.4 190.3 L 179.5 190.5 L 180.7 190.7 L 181.8 190.8 L 182.9 191 L 184.1 191.1 L 185.2 191.3 L 186.3 191.4 L 187.5 191.6 L 188.6 191.7 L 189.7 191.8 L 190.9 192 L 192 192.1 L 193.1 192.2 L 194.3 192.3 L 195.4 192.4 L 196.5 192.5 L 197.7 192.6 L 198.8 192.7 L 199.9 192.8 L 201.1 192.9 L 202.2 193 L 203.3 193.1 L 204.5 193.2 L 205.6 193.3 L 206.7 193.4 L 207.9 193.4 L 209 193.5 L 210.1 193.6 L 211.3 193.6 L 212.4 193.7 L 213.5 193.8 L 214.7 193.8 L 215.8 193.9 L 216.9 193.9 L 218.1 194 L 219.2 194 L 220.3 194 L 221.5 194.1 L 222.6 194.1 L 223.7 194.2 L 224.9 194.2 L 226 194.2 L 227.1 194.2 L 228.3 194.3 L 229.4 194.3 L 230.5 194.3 L 231.7 194.3 L 232.8 194.3 L 233.9 194.3 L 235.1 194.3 L 236.2 194.3 L 237.3 194.3 L 238.5 194.3 L 239.6 194.3 L 240.7 194.3 L 241.9 194.3 L 243 194.3 L 244.1 194.3 L 245.3 194.3 L 246.4 194.3 L 247.5 194.2 L 248.7 194.2 L 249.8 194.2 L 250.9 194.1 L 252.1 194.1 L 253.2 194.1 L 254.3 194 L 255.5 194 L 256.6 194 L 257.7 193.9 L 258.9 193.9 L 260 193.8 L 261.1 193.7 L 262.3 193.7 L 263.4 193.6 L 264.5 193.6 L 265.7 193.5 L 266.8 193.4 L 267.9 193.3 L 269.1 193.3 L 270.2 193.2 L 271.3 193.1 L 272.5 193 L 273.6 192.9 L 274.7 192.8 L 275.9 192.7 L 277 192.6 L 278.1 192.5 L 279.3 192.4 L 280.4 192.3 L 281.5 192.2 L 282.7 192.1 L 283.8 191.9 L 284.9 191.8 L 286.1 191.7 L 287.2 191.5 L 288.3 191.4 L 289.5 191.2 L 290.6 191.1 L 291.7 190.9 L 292.9 190.8 L 294 190.6 L 295.1 190.5 L 296.3 190.3 L 297.4 190.1 L 298.5 189.9 L 299.7 189.7 L 300.8 189.5 L 301.9 189.3 L 303.1 189.1 L 304.2 188.9 L 305.3 188.7 L 306.5 188.5 L 307.6 188.2 L 308.7 188 L 309.9 187.7 L 311 187.5 L 312.1 187.2 L 313.3 187 L 314.4 186.7 L 315.5 186.4 L 316.7 186.1 L 317.8 185.8 L 318.9 185.5 L 320.1 185.2 L 321.2 184.8 L 322.3 184.5 L 323.5 184.2 L 324.6 183.8 L 325.7 183.4 L 326.9 183 L 328 182.6 L 329.1 182.2 L 330.3 181.8 L 331.4 181.4 L 332.5 180.9 L 333.7 180.5 L 334.8 180 L 335.9 179.5 L 337.1 179 L 338.2 178.5 L 339.3 177.9 L 340.5 177.4 L 341.6 176.8 L 342.7 176.2 L 343.9 175.5 L 345 174.9 L 346.1 174.2 L 347.3 173.5 L 348.4 172.8 L 349.5 172 L 350.7 171.2 L 351.8 170.4 L 352.9 169.6 L 354.1 168.7 L 355.2 167.8 L 356.3 166.8 L 357.5 165.8 L 358.6 164.8 L 359.7 163.7 L 360.9 162.5 L 362 161.3 L 363.1 160.1 L 364.3 158.7 L 365.4 157.4 L 366.5 155.9 L 367.7 154.4 L 368.8 152.8 L 369.9 151.1 L 371.1 149.3 L 372.2 147.4 L 373.3 145.4 L 374.5 143.2 L 375.6 141 L 376.7 138.5 L 377.9 136 L 379 133.2 L 380.1 130.3 L 381.3 127.1 L 382.4 123.7 L 383.5 120 L 384.7 116 L 385.8 111.7 L 386.9 107 L 388.1 101.8 L 389.2 96.2 L 390.3 89.9 L 391.5 83 L 392.6 75.3 L 393.7 66.6 L 394.9 56.9 L 396 45.7 L 397.1 33" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="149.6" cy="183.7" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="237.2" cy="194.3" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="395" cy="56" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <text x="157.6" y="175.7" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2.221</text>
            <text x="237.2" y="214.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1.571</text>
            <text x="387" y="60" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">10.04</text>
            <line x1="412.5" y1="220" x2="412.5" y2="24" strokeWidth="1.2" strokeDasharray="5 3" className="stroke-red-600 dark:stroke-red-400" />
            <text x="416.5" y="32" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">β = 2</text>
        </svg>
    );
}

export function FigStationaryDensity() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="定常密度の比較">
            <defs>
                <marker id="fsd-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fsd-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fsd-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="109.7" y1="217" x2="109.7" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="109.7" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-2</text>
            <line x1="177.9" y1="217" x2="177.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="177.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-1</text>
            <line x1="246" y1="217" x2="246" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="246" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="314.1" y1="217" x2="314.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="314.1" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="382.3" y1="217" x2="382.3" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="382.3" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="164" x2="65" y2="164" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="168" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <line x1="59" y1="108" x2="65" y2="108" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="112" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.4</text>
            <line x1="59" y1="52" x2="65" y2="52" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="56" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.6</text>
            <path d="M 68.8 220 L 70.6 220 L 72.4 220 L 74.1 220 L 75.9 220 L 77.7 220 L 79.4 220 L 81.2 220 L 83 220 L 84.8 220 L 86.5 220 L 88.3 220 L 90.1 220 L 91.8 220 L 93.6 220 L 95.4 220 L 97.2 220 L 98.9 220 L 100.7 220 L 102.5 220 L 104.3 220 L 106 220 L 107.8 220 L 109.6 220 L 111.3 219.9 L 113.1 219.9 L 114.9 219.9 L 116.7 219.8 L 118.4 219.7 L 120.2 219.6 L 122 219.5 L 123.7 219.3 L 125.5 219 L 127.3 218.7 L 129.1 218.3 L 130.8 217.8 L 132.6 217.2 L 134.4 216.4 L 136.1 215.6 L 137.9 214.5 L 139.7 213.3 L 141.5 211.9 L 143.2 210.2 L 145 208.4 L 146.8 206.3 L 148.5 203.9 L 150.3 201.4 L 152.1 198.6 L 153.9 195.6 L 155.6 192.3 L 157.4 188.9 L 159.2 185.2 L 161 181.4 L 162.7 177.4 L 164.5 173.3 L 166.3 169.1 L 168 164.8 L 169.8 160.5 L 171.6 156.2 L 173.4 151.9 L 175.1 147.6 L 176.9 143.4 L 178.7 139.3 L 180.4 135.4 L 182.2 131.5 L 184 127.8 L 185.8 124.3 L 187.5 120.9 L 189.3 117.8 L 191.1 114.8 L 192.8 112.1 L 194.6 109.5 L 196.4 107.1 L 198.2 105 L 199.9 103 L 201.7 101.2 L 203.5 99.6 L 205.2 98.2 L 207 96.9 L 208.8 95.8 L 210.6 94.8 L 212.3 93.9 L 214.1 93.2 L 215.9 92.6 L 217.7 92 L 219.4 91.6 L 221.2 91.3 L 223 91 L 224.7 90.7 L 226.5 90.6 L 228.3 90.4 L 230.1 90.3 L 231.8 90.2 L 233.6 90.2 L 235.4 90.2 L 237.1 90.1 L 238.9 90.1 L 240.7 90.1 L 242.5 90.1 L 244.2 90.1 L 246 90.1 L 247.8 90.1 L 249.5 90.1 L 251.3 90.1 L 253.1 90.1 L 254.9 90.1 L 256.6 90.2 L 258.4 90.2 L 260.2 90.2 L 261.9 90.3 L 263.7 90.4 L 265.5 90.6 L 267.3 90.7 L 269 91 L 270.8 91.3 L 272.6 91.6 L 274.3 92 L 276.1 92.6 L 277.9 93.2 L 279.7 93.9 L 281.4 94.8 L 283.2 95.8 L 285 96.9 L 286.8 98.2 L 288.5 99.6 L 290.3 101.2 L 292.1 103 L 293.8 105 L 295.6 107.1 L 297.4 109.5 L 299.2 112.1 L 300.9 114.8 L 302.7 117.8 L 304.5 120.9 L 306.2 124.3 L 308 127.8 L 309.8 131.5 L 311.6 135.4 L 313.3 139.3 L 315.1 143.4 L 316.9 147.6 L 318.6 151.9 L 320.4 156.2 L 322.2 160.5 L 324 164.8 L 325.7 169.1 L 327.5 173.3 L 329.3 177.4 L 331 181.4 L 332.8 185.2 L 334.6 188.9 L 336.4 192.3 L 338.1 195.6 L 339.9 198.6 L 341.7 201.4 L 343.5 203.9 L 345.2 206.3 L 347 208.4 L 348.8 210.2 L 350.5 211.9 L 352.3 213.3 L 354.1 214.5 L 355.9 215.6 L 357.6 216.4 L 359.4 217.2 L 361.2 217.8 L 362.9 218.3 L 364.7 218.7 L 366.5 219 L 368.3 219.3 L 370 219.5 L 371.8 219.6 L 373.6 219.7 L 375.3 219.8 L 377.1 219.9 L 378.9 219.9 L 380.7 219.9 L 382.4 220 L 384.2 220 L 386 220 L 387.7 220 L 389.5 220 L 391.3 220 L 393.1 220 L 394.8 220 L 396.6 220 L 398.4 220 L 400.2 220 L 401.9 220 L 403.7 220 L 405.5 220 L 407.2 220 L 409 220 L 410.8 220 L 412.6 220 L 414.3 220 L 416.1 220 L 417.9 220 L 419.6 220 L 421.4 220 L 423.2 220" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 68.8 219.8 L 70.6 219.8 L 72.4 219.8 L 74.1 219.7 L 75.9 219.7 L 77.7 219.6 L 79.4 219.6 L 81.2 219.5 L 83 219.5 L 84.8 219.4 L 86.5 219.3 L 88.3 219.3 L 90.1 219.2 L 91.8 219.1 L 93.6 218.9 L 95.4 218.8 L 97.2 218.7 L 98.9 218.5 L 100.7 218.3 L 102.5 218.1 L 104.3 217.9 L 106 217.7 L 107.8 217.4 L 109.6 217.1 L 111.3 216.8 L 113.1 216.5 L 114.9 216.1 L 116.7 215.7 L 118.4 215.3 L 120.2 214.8 L 122 214.2 L 123.7 213.7 L 125.5 213.1 L 127.3 212.4 L 129.1 211.7 L 130.8 210.9 L 132.6 210.1 L 134.4 209.2 L 136.1 208.2 L 137.9 207.2 L 139.7 206.1 L 141.5 205 L 143.2 203.7 L 145 202.4 L 146.8 201 L 148.5 199.6 L 150.3 198 L 152.1 196.3 L 153.9 194.6 L 155.6 192.8 L 157.4 190.9 L 159.2 188.8 L 161 186.7 L 162.7 184.5 L 164.5 182.2 L 166.3 179.8 L 168 177.3 L 169.8 174.7 L 171.6 172.1 L 173.4 169.3 L 175.1 166.4 L 176.9 163.5 L 178.7 160.5 L 180.4 157.4 L 182.2 154.2 L 184 151 L 185.8 147.7 L 187.5 144.3 L 189.3 140.9 L 191.1 137.5 L 192.8 134 L 194.6 130.5 L 196.4 127 L 198.2 123.5 L 199.9 120 L 201.7 116.5 L 203.5 113 L 205.2 109.5 L 207 106.1 L 208.8 102.7 L 210.6 99.5 L 212.3 96.2 L 214.1 93.1 L 215.9 90.1 L 217.7 87.1 L 219.4 84.3 L 221.2 81.6 L 223 79.1 L 224.7 76.7 L 226.5 74.4 L 228.3 72.4 L 230.1 70.4 L 231.8 68.7 L 233.6 67.2 L 235.4 65.8 L 237.1 64.7 L 238.9 63.7 L 240.7 63 L 242.5 62.5 L 244.2 62.1 L 246 62 L 247.8 62.1 L 249.5 62.5 L 251.3 63 L 253.1 63.7 L 254.9 64.7 L 256.6 65.8 L 258.4 67.2 L 260.2 68.7 L 261.9 70.4 L 263.7 72.4 L 265.5 74.4 L 267.3 76.7 L 269 79.1 L 270.8 81.6 L 272.6 84.3 L 274.3 87.1 L 276.1 90.1 L 277.9 93.1 L 279.7 96.2 L 281.4 99.5 L 283.2 102.7 L 285 106.1 L 286.8 109.5 L 288.5 113 L 290.3 116.5 L 292.1 120 L 293.8 123.5 L 295.6 127 L 297.4 130.5 L 299.2 134 L 300.9 137.5 L 302.7 140.9 L 304.5 144.3 L 306.2 147.7 L 308 151 L 309.8 154.2 L 311.6 157.4 L 313.3 160.5 L 315.1 163.5 L 316.9 166.4 L 318.6 169.3 L 320.4 172.1 L 322.2 174.7 L 324 177.3 L 325.7 179.8 L 327.5 182.2 L 329.3 184.5 L 331 186.7 L 332.8 188.8 L 334.6 190.9 L 336.4 192.8 L 338.1 194.6 L 339.9 196.3 L 341.7 198 L 343.5 199.6 L 345.2 201 L 347 202.4 L 348.8 203.7 L 350.5 205 L 352.3 206.1 L 354.1 207.2 L 355.9 208.2 L 357.6 209.2 L 359.4 210.1 L 361.2 210.9 L 362.9 211.7 L 364.7 212.4 L 366.5 213.1 L 368.3 213.7 L 370 214.2 L 371.8 214.8 L 373.6 215.3 L 375.3 215.7 L 377.1 216.1 L 378.9 216.5 L 380.7 216.8 L 382.4 217.1 L 384.2 217.4 L 386 217.7 L 387.7 217.9 L 389.5 218.1 L 391.3 218.3 L 393.1 218.5 L 394.8 218.7 L 396.6 218.8 L 398.4 218.9 L 400.2 219.1 L 401.9 219.2 L 403.7 219.3 L 405.5 219.3 L 407.2 219.4 L 409 219.5 L 410.8 219.5 L 412.6 219.6 L 414.3 219.6 L 416.1 219.7 L 417.9 219.7 L 419.6 219.8 L 421.4 219.8 L 423.2 219.8" strokeWidth="2.0" fill="none" strokeDasharray="6 4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="317.6" y="80" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">exp(−x⁴/2)（実線）</text>
            <text x="317.6" y="99.6" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">N(0, 1/2)（破線）</text>
        </svg>
    );
}

export function FigEnergyBalance() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="エネルギーの収支">
            <defs>
                <marker id="feb-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#feb-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#feb-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="177" y1="217" x2="177" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="177" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="292" y1="217" x2="292" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="292" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="407" y1="217" x2="407" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="407" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="59" y1="182.3" x2="65" y2="182.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="186.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="144.6" x2="65" y2="144.6" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="148.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="106.9" x2="65" y2="106.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="110.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="59" y1="69.2" x2="65" y2="69.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="73.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="59" y1="31.5" x2="65" y2="31.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="35.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="62" y1="220" x2="407" y2="34" strokeWidth="1.8" strokeDasharray="6 3" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 62.1 220 L 64.9 218.7 L 67.8 217.5 L 70.7 216.5 L 73.6 215.6 L 76.4 214.7 L 79.3 213.9 L 82.2 213.2 L 85.1 212.5 L 87.9 211.8 L 90.8 211.2 L 93.7 210.6 L 96.6 210 L 99.4 209.5 L 102.3 209 L 105.2 208.6 L 108 208.1 L 110.9 207.7 L 113.8 207.3 L 116.7 206.9 L 119.5 206.6 L 122.4 206.2 L 125.3 205.9 L 128.2 205.6 L 131 205.3 L 133.9 205 L 136.8 204.7 L 139.7 204.5 L 142.5 204.3 L 145.4 204 L 148.3 203.8 L 151.2 203.6 L 154 203.4 L 156.9 203.2 L 159.8 203 L 162.7 202.9 L 165.5 202.7 L 168.4 202.6 L 171.3 202.4 L 174.2 202.3 L 177 202.2 L 179.9 202 L 182.8 201.9 L 185.7 201.8 L 188.5 201.7 L 191.4 201.6 L 194.3 201.5 L 197.2 201.4 L 200 201.3 L 202.9 201.2 L 205.8 201.1 L 208.7 201.1 L 211.5 201 L 214.4 200.9 L 217.3 200.9 L 220.2 200.8 L 223 200.7 L 225.9 200.7 L 228.8 200.6 L 231.7 200.6 L 234.5 200.5 L 237.4 200.5 L 240.3 200.5 L 243.2 200.4 L 246 200.4 L 248.9 200.3 L 251.8 200.3 L 254.7 200.3 L 257.5 200.2 L 260.4 200.2 L 263.3 200.2 L 266.1 200.1 L 269 200.1 L 271.9 200.1 L 274.8 200.1 L 277.6 200 L 280.5 200 L 283.4 200 L 286.3 200 L 289.1 200 L 292 199.9 L 294.9 199.9 L 297.8 199.9 L 300.6 199.9 L 303.5 199.9 L 306.4 199.9 L 309.3 199.9 L 312.1 199.8 L 315 199.8 L 317.9 199.8 L 320.8 199.8 L 323.6 199.8 L 326.5 199.8 L 329.4 199.8 L 332.3 199.8 L 335.1 199.8 L 338 199.8 L 340.9 199.7 L 343.8 199.7 L 346.6 199.7 L 349.5 199.7 L 352.4 199.7 L 355.3 199.7 L 358.1 199.7 L 361 199.7 L 363.9 199.7 L 366.8 199.7 L 369.6 199.7 L 372.5 199.7 L 375.4 199.7 L 378.3 199.7 L 381.1 199.7 L 384 199.7 L 386.9 199.7 L 389.8 199.7 L 392.6 199.7 L 395.5 199.7 L 398.4 199.7 L 401.3 199.7 L 404.1 199.7 L 407 199.6" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 62 220 L 64.9 219.8 L 67.8 219.3 L 70.6 218.8 L 73.5 218.2 L 76.4 217.5 L 79.2 216.8 L 82.1 216 L 85 215.1 L 87.9 214.2 L 90.8 213.3 L 93.6 212.3 L 96.5 211.3 L 99.4 210.3 L 102.2 209.3 L 105.1 208.2 L 108 207.1 L 110.9 206 L 113.8 204.8 L 116.6 203.6 L 119.5 202.4 L 122.4 201.2 L 125.2 200 L 128.1 198.8 L 131 197.5 L 133.9 196.2 L 136.8 195 L 139.6 193.7 L 142.5 192.3 L 145.4 191 L 148.2 189.7 L 151.1 188.3 L 154 187 L 156.9 185.6 L 159.8 184.3 L 162.6 182.9 L 165.5 181.5 L 168.4 180.1 L 171.2 178.7 L 174.1 177.3 L 177 175.8 L 179.9 174.4 L 182.8 173 L 185.6 171.6 L 188.5 170.1 L 191.4 168.7 L 194.2 167.2 L 197.1 165.7 L 200 164.3 L 202.9 162.8 L 205.8 161.3 L 208.6 159.9 L 211.5 158.4 L 214.4 156.9 L 217.2 155.4 L 220.1 153.9 L 223 152.4 L 225.9 151 L 228.7 149.5 L 231.6 148 L 234.5 146.5 L 237.4 145 L 240.2 143.4 L 243.1 141.9 L 246 140.4 L 248.9 138.9 L 251.7 137.4 L 254.6 135.9 L 257.5 134.4 L 260.4 132.8 L 263.2 131.3 L 266.1 129.8 L 269 128.3 L 271.9 126.8 L 274.8 125.2 L 277.6 123.7 L 280.5 122.2 L 283.4 120.6 L 286.2 119.1 L 289.1 117.6 L 292 116 L 294.9 114.5 L 297.8 113 L 300.6 111.4 L 303.5 109.9 L 306.4 108.4 L 309.2 106.8 L 312.1 105.3 L 315 103.8 L 317.9 102.2 L 320.8 100.7 L 323.6 99.1 L 326.5 97.6 L 329.4 96.1 L 332.2 94.5 L 335.1 93 L 338 91.4 L 340.9 89.9 L 343.8 88.4 L 346.6 86.8 L 349.5 85.3 L 352.4 83.7 L 355.2 82.2 L 358.1 80.6 L 361 79.1 L 363.9 77.5 L 366.7 76 L 369.6 74.5 L 372.5 72.9 L 375.4 71.4 L 378.2 69.8 L 381.1 68.3 L 384 66.7 L 386.9 65.2 L 389.8 63.6 L 392.6 62.1 L 395.5 60.5 L 398.4 59 L 401.2 57.4 L 404.1 55.9 L 407 54.3" strokeWidth="2.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="292" y="82" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">t·Σq_k</text>
            <text x="407" y="191.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">E‖X‖²</text>
            <text x="326.5" y="115.6" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">散逸</text>
            <line x1="177" y1="220" x2="177" y2="158" strokeWidth="1.0" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="177" cy="202.2" r="3.8" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="177" cy="175.8" r="3.8" className="fill-red-600 dark:fill-red-400" />
            <circle cx="177" cy="158" r="3.8" className="fill-slate-700 dark:fill-slate-200" />
            <text x="185" y="216.2" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.4735</text>
            <text x="185" y="189.8" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1.1714</text>
            <text x="169" y="154" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1.6449</text>
        </svg>
    );
}

export function FigWickConstant() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ウィック定数の発散">
            <defs>
                <marker id="fwc-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fwc-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fwc-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">N</text>
            <line x1="154" y1="217" x2="154" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="154" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <line x1="223.2" y1="217" x2="223.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="223.2" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">20</text>
            <line x1="292.5" y1="217" x2="292.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="292.5" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">40</text>
            <line x1="361.7" y1="217" x2="361.7" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="361.7" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">80</text>
            <line x1="59" y1="202.2" x2="65" y2="202.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="206.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="113.1" x2="65" y2="113.1" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="117.1" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.5</text>
            <line x1="59" y1="24" x2="65" y2="24" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="28" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="85" y1="145.5" x2="407" y2="54.3" strokeWidth="1.5" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="154" cy="125.8" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="154" y="115.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1.4288</text>
            <circle cx="223.2" cy="106.2" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="223.2" y="96.2" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1.5385</text>
            <circle cx="292.5" cy="86.6" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="292.5" y="76.6" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1.6488</text>
            <circle cx="361.7" cy="66.9" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="361.7" y="56.9" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1.7590</text>
            <text x="154" y="50.7" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">c_N = ln N /(2π) + 1.0617</text>
        </svg>
    );
}

export function FigLevyArea() {
    return (
        <svg viewBox="0 0 460 280" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="レヴィの面積">
            <defs>
                <marker id="fla-arrA" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-amber-600 dark:fill-amber-400" /></marker>
                <marker id="fla-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="fla-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="fla-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 155.7 205.3 L 270 205.3 L 270 77.5 L 155.7 77.5 Z" strokeWidth="0.1" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="155.7" y1="205.3" x2="270" y2="205.3" strokeWidth="2.6" markerEnd="url(#fla-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="270" y1="205.3" x2="270" y2="77.5" strokeWidth="2.8" markerEnd="url(#fla-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="270" y1="77.5" x2="155.7" y2="77.5" strokeWidth="2.6" markerEnd="url(#fla-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="155.7" y1="77.5" x2="155.7" y2="205.3" strokeWidth="2.6" markerEnd="url(#fla-arrA)" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="212.9" y="225.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">下の辺：寄与 0</text>
            <text x="280" y="145.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">右の辺：𝕏¹² に +1</text>
            <text x="212.9" y="61.5" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">上の辺：𝕏²¹ に −1</text>
            <text x="145.7" y="145.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">左の辺：0</text>
            <text x="212.9" y="146.4" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">面積 1</text>
        </svg>
    );
}

export function FigRegStructure() {
    return (
        <svg viewBox="0 0 460 230" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="正則構造の次数">
            <defs>
                <marker id="frs-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="frs-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="frs-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
            </defs>
            <line x1="50" y1="150" x2="420" y2="150" strokeWidth="1.3" markerEnd="url(#frs-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="420" y="170" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">次数</text>
            <line x1="113" y1="146" x2="113" y2="154" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="113" cy="150" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="113" y="170" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-0.6</text>
            <text x="113" y="132" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Ξ</text>
            <line x1="176" y1="146" x2="176" y2="154" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="176" cy="150" r="4.5" className="fill-violet-600 dark:fill-violet-400" />
            <text x="176" y="170" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-0.2</text>
            <text x="176" y="132" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-violet-600 dark:fill-violet-400">Ξ·I(Ξ)</text>
            <line x1="207.4" y1="146" x2="207.4" y2="154" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="207.4" cy="150" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="207.4" y="170" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <text x="207.4" y="132" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="270.4" y1="146" x2="270.4" y2="154" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="270.4" cy="150" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="270.4" y="170" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.4</text>
            <text x="270.4" y="132" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">I(Ξ)</text>
            <line x1="364.9" y1="146" x2="364.9" y2="154" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="364.9" cy="150" r="4.5" className="fill-green-600 dark:fill-green-400" />
            <text x="364.9" y="170" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <text x="364.9" y="132" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">X</text>
            <path d="M 270.4 116 L 270.4 90 L 216.9 90" strokeWidth="1.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="216.9" y1="90" x2="216.9" y2="126" strokeWidth="1.4" markerEnd="url(#frs-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="243.7" y="84" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Γ I(Ξ) = I(Ξ) + c·1</text>
            <path d="M 364.9 116 L 364.9 54 L 198 54" strokeWidth="1.4" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="198" y1="54" x2="198" y2="126" strokeWidth="1.4" markerEnd="url(#frs-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="281.4" y="48" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">Γ X = X + h·1</text>
        </svg>
    );
}

export function FigWaveEnergy() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="定常エネルギー">
            <defs>
                <marker id="fwe-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fwe-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fwe-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">γ</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="119.5" y1="217" x2="119.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="119.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="177" y1="217" x2="177" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="177" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="234.5" y1="217" x2="234.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="234.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.5</text>
            <line x1="292" y1="217" x2="292" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="292" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="349.5" y1="217" x2="349.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="349.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2.5</text>
            <line x1="407" y1="217" x2="407" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="407" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="59" y1="175.5" x2="65" y2="175.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="179.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="130.9" x2="65" y2="130.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="134.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="86.4" x2="65" y2="86.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="90.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="59" y1="41.8" x2="65" y2="41.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="45.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <path d="M 85 36.8 L 86.7 49.2 L 88.3 60 L 90 69.5 L 91.7 78 L 93.3 85.6 L 95 92.3 L 96.7 98.5 L 98.3 104.1 L 100 109.1 L 101.7 113.8 L 103.3 118.1 L 105 122 L 106.7 125.7 L 108.3 129.1 L 110 132.2 L 111.7 135.2 L 113.3 137.9 L 115 140.5 L 116.7 143 L 118.3 145.2 L 120 147.4 L 121.7 149.4 L 123.4 151.3 L 125 153.1 L 126.7 154.9 L 128.4 156.5 L 130 158.1 L 131.7 159.5 L 133.4 161 L 135 162.3 L 136.7 163.6 L 138.4 164.8 L 140 166 L 141.7 167.1 L 143.4 168.2 L 145 169.3 L 146.7 170.3 L 148.4 171.2 L 150 172.1 L 151.7 173 L 153.4 173.9 L 155 174.7 L 156.7 175.5 L 158.4 176.3 L 160 177 L 161.7 177.7 L 163.4 178.4 L 165 179.1 L 166.7 179.8 L 168.4 180.4 L 170 181 L 171.7 181.6 L 173.4 182.2 L 175 182.7 L 176.7 183.3 L 178.4 183.8 L 180 184.3 L 181.7 184.8 L 183.4 185.3 L 185.1 185.8 L 186.7 186.2 L 188.4 186.7 L 190.1 187.1 L 191.7 187.5 L 193.4 187.9 L 195.1 188.3 L 196.7 188.7 L 198.4 189.1 L 200.1 189.5 L 201.7 189.8 L 203.4 190.2 L 205.1 190.5 L 206.7 190.9 L 208.4 191.2 L 210.1 191.5 L 211.7 191.9 L 213.4 192.2 L 215.1 192.5 L 216.7 192.8 L 218.4 193.1 L 220.1 193.3 L 221.7 193.6 L 223.4 193.9 L 225.1 194.2 L 226.7 194.4 L 228.4 194.7 L 230.1 194.9 L 231.7 195.2 L 233.4 195.4 L 235.1 195.7 L 236.7 195.9 L 238.4 196.1 L 240.1 196.3 L 241.7 196.6 L 243.4 196.8 L 245.1 197 L 246.7 197.2 L 248.4 197.4 L 250.1 197.6 L 251.7 197.8 L 253.4 198 L 255.1 198.2 L 256.8 198.4 L 258.4 198.5 L 260.1 198.7 L 261.8 198.9 L 263.4 199.1 L 265.1 199.3 L 266.8 199.4 L 268.4 199.6 L 270.1 199.8 L 271.8 199.9 L 273.4 200.1 L 275.1 200.2 L 276.8 200.4 L 278.4 200.5 L 280.1 200.7 L 281.8 200.8 L 283.4 201 L 285.1 201.1 L 286.8 201.3 L 288.4 201.4 L 290.1 201.5 L 291.8 201.7 L 293.4 201.8 L 295.1 201.9 L 296.8 202.1 L 298.4 202.2 L 300.1 202.3 L 301.8 202.4 L 303.4 202.5 L 305.1 202.7 L 306.8 202.8 L 308.4 202.9 L 310.1 203 L 311.8 203.1 L 313.4 203.2 L 315.1 203.4 L 316.8 203.5 L 318.4 203.6 L 320.1 203.7 L 321.8 203.8 L 323.5 203.9 L 325.1 204 L 326.8 204.1 L 328.5 204.2 L 330.1 204.3 L 331.8 204.4 L 333.5 204.5 L 335.1 204.6 L 336.8 204.7 L 338.5 204.8 L 340.1 204.9 L 341.8 204.9 L 343.5 205 L 345.1 205.1 L 346.8 205.2 L 348.5 205.3 L 350.1 205.4 L 351.8 205.5 L 353.5 205.5 L 355.1 205.6 L 356.8 205.7 L 358.5 205.8 L 360.1 205.9 L 361.8 205.9 L 363.5 206 L 365.1 206.1 L 366.8 206.2 L 368.5 206.3 L 370.1 206.3 L 371.8 206.4 L 373.5 206.5 L 375.1 206.5 L 376.8 206.6 L 378.5 206.7 L 380.1 206.8 L 381.8 206.8 L 383.5 206.9 L 385.1 207 L 386.8 207 L 388.5 207.1 L 390.2 207.2 L 391.8 207.2 L 393.5 207.3 L 395.2 207.4 L 396.8 207.4 L 398.5 207.5 L 400.2 207.5 L 401.8 207.6 L 403.5 207.7 L 405.2 207.7 L 406.8 207.8 L 408.5 207.8 L 410.2 207.9 L 411.8 208 L 413.5 208 L 415.2 208.1 L 416.8 208.1 L 418.5 208.2" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="119.5" cy="146.7" r="4" className="fill-red-600 dark:fill-red-400" />
            <circle cx="177" cy="183.4" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="127.5" y="138.7" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1.645</text>
            <text x="185" y="175.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.8225</text>
            <text x="269" y="113.1" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Tr Q /(2γ)</text>
        </svg>
    );
}

export function FigBrownianBridge() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ブラウン橋の分散">
            <defs>
                <marker id="fbb-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fbb-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fbb-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="230" y1="217" x2="230" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="230" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π/2</text>
            <line x1="397.9" y1="217" x2="397.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="397.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π</text>
            <line x1="59" y1="165.6" x2="65" y2="165.6" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="169.6" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.25</text>
            <line x1="59" y1="111.1" x2="65" y2="111.1" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="115.1" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="59" y1="56.7" x2="65" y2="56.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="60.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.75</text>
            <path d="M 62 220 L 64.8 214.3 L 67.6 208.8 L 70.4 203.3 L 73.2 198 L 76 192.7 L 78.8 187.5 L 81.6 182.4 L 84.4 177.4 L 87.2 172.5 L 90 167.7 L 92.8 163 L 95.6 158.4 L 98.4 153.9 L 101.2 149.5 L 104 145.2 L 106.8 140.9 L 109.6 136.8 L 112.4 132.8 L 115.2 128.8 L 118 125 L 120.8 121.2 L 123.6 117.6 L 126.4 114 L 129.2 110.5 L 132 107.2 L 134.8 103.9 L 137.6 100.7 L 140.4 97.6 L 143.2 94.6 L 146 91.7 L 148.8 88.9 L 151.6 86.2 L 154.4 83.6 L 157.2 81.1 L 160 78.7 L 162.8 76.3 L 165.6 74.1 L 168.4 72 L 171.2 69.9 L 174 68 L 176.8 66.1 L 179.6 64.4 L 182.4 62.7 L 185.2 61.1 L 188 59.6 L 190.8 58.3 L 193.6 57 L 196.4 55.8 L 199.2 54.7 L 202 53.7 L 204.8 52.8 L 207.6 52 L 210.4 51.3 L 213.2 50.7 L 216 50.1 L 218.8 49.7 L 221.6 49.4 L 224.4 49.1 L 227.2 49 L 230 49 L 232.8 49 L 235.6 49.1 L 238.4 49.4 L 241.2 49.7 L 244 50.1 L 246.8 50.7 L 249.6 51.3 L 252.4 52 L 255.2 52.8 L 258 53.7 L 260.8 54.7 L 263.6 55.8 L 266.4 57 L 269.2 58.3 L 272 59.6 L 274.8 61.1 L 277.5 62.7 L 280.3 64.4 L 283.1 66.1 L 285.9 68 L 288.7 69.9 L 291.5 72 L 294.3 74.1 L 297.1 76.3 L 299.9 78.7 L 302.7 81.1 L 305.5 83.6 L 308.3 86.2 L 311.1 88.9 L 313.9 91.7 L 316.7 94.6 L 319.5 97.6 L 322.3 100.7 L 325.1 103.9 L 327.9 107.2 L 330.7 110.5 L 333.5 114 L 336.3 117.6 L 339.1 121.2 L 341.9 125 L 344.7 128.8 L 347.5 132.8 L 350.3 136.8 L 353.1 140.9 L 355.9 145.2 L 358.7 149.5 L 361.5 153.9 L 364.3 158.4 L 367.1 163 L 369.9 167.7 L 372.7 172.5 L 375.5 177.4 L 378.3 182.4 L 381.1 187.5 L 383.9 192.7 L 386.7 198 L 389.5 203.3 L 392.3 208.8 L 395.1 214.3 L 397.9 220" strokeWidth="2.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="62" y1="49" x2="230" y2="49" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="230" y1="220" x2="230" y2="49" strokeWidth="1.0" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="230" cy="49" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <text x="240" y="41" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">π/4 = 0.7854</text>
        </svg>
    );
}

export function FigTightness() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="タイトネスの評価">
            <defs>
                <marker id="ftn-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#ftn-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#ftn-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">R</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="132.1" y1="217" x2="132.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="132.1" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="202.2" y1="217" x2="202.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="202.2" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="272.3" y1="217" x2="272.3" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="272.3" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <line x1="342.4" y1="217" x2="342.4" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="342.4" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="412.5" y1="217" x2="412.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="412.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <line x1="59" y1="179.2" x2="65" y2="179.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="183.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.05</text>
            <line x1="59" y1="138.3" x2="65" y2="138.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="142.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.1</text>
            <line x1="59" y1="97.5" x2="65" y2="97.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="101.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.15</text>
            <line x1="59" y1="56.7" x2="65" y2="56.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="60.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.2</text>
            <path d="M 128.6 33.9 L 130.1 42 L 131.6 49.5 L 133.1 56.6 L 134.5 63.2 L 136 69.5 L 137.5 75.4 L 139 80.9 L 140.5 86.1 L 142 91.1 L 143.5 95.7 L 145 100.2 L 146.5 104.3 L 148 108.3 L 149.4 112.1 L 150.9 115.7 L 152.4 119.1 L 153.9 122.3 L 155.4 125.4 L 156.9 128.4 L 158.4 131.2 L 159.9 133.9 L 161.4 136.4 L 162.8 138.9 L 164.3 141.2 L 165.8 143.5 L 167.3 145.6 L 168.8 147.7 L 170.3 149.7 L 171.8 151.5 L 173.3 153.4 L 174.8 155.1 L 176.3 156.8 L 177.7 158.4 L 179.2 160 L 180.7 161.5 L 182.2 162.9 L 183.7 164.3 L 185.2 165.6 L 186.7 166.9 L 188.2 168.2 L 189.7 169.4 L 191.2 170.5 L 192.6 171.7 L 194.1 172.7 L 195.6 173.8 L 197.1 174.8 L 198.6 175.8 L 200.1 176.7 L 201.6 177.6 L 203.1 178.5 L 204.6 179.4 L 206 180.2 L 207.5 181 L 209 181.8 L 210.5 182.6 L 212 183.3 L 213.5 184 L 215 184.7 L 216.5 185.4 L 218 186.1 L 219.5 186.7 L 220.9 187.3 L 222.4 187.9 L 223.9 188.5 L 225.4 189.1 L 226.9 189.7 L 228.4 190.2 L 229.9 190.7 L 231.4 191.2 L 232.9 191.7 L 234.3 192.2 L 235.8 192.7 L 237.3 193.2 L 238.8 193.6 L 240.3 194 L 241.8 194.5 L 243.3 194.9 L 244.8 195.3 L 246.3 195.7 L 247.8 196.1 L 249.2 196.5 L 250.7 196.8 L 252.2 197.2 L 253.7 197.6 L 255.2 197.9 L 256.7 198.2 L 258.2 198.6 L 259.7 198.9 L 261.2 199.2 L 262.6 199.5 L 264.1 199.8 L 265.6 200.1 L 267.1 200.4 L 268.6 200.7 L 270.1 200.9 L 271.6 201.2 L 273.1 201.5 L 274.6 201.7 L 276.1 202 L 277.5 202.2 L 279 202.5 L 280.5 202.7 L 282 203 L 283.5 203.2 L 285 203.4 L 286.5 203.6 L 288 203.8 L 289.5 204.1 L 290.9 204.3 L 292.4 204.5 L 293.9 204.7 L 295.4 204.9 L 296.9 205 L 298.4 205.2 L 299.9 205.4 L 301.4 205.6 L 302.9 205.8 L 304.4 206 L 305.8 206.1 L 307.3 206.3 L 308.8 206.5 L 310.3 206.6 L 311.8 206.8 L 313.3 206.9 L 314.8 207.1 L 316.3 207.2 L 317.8 207.4 L 319.2 207.5 L 320.7 207.7 L 322.2 207.8 L 323.7 208 L 325.2 208.1 L 326.7 208.2 L 328.2 208.4 L 329.7 208.5 L 331.2 208.6 L 332.7 208.7 L 334.1 208.9 L 335.6 209 L 337.1 209.1 L 338.6 209.2 L 340.1 209.3 L 341.6 209.4 L 343.1 209.6 L 344.6 209.7 L 346.1 209.8 L 347.6 209.9 L 349 210 L 350.5 210.1 L 352 210.2 L 353.5 210.3 L 355 210.4 L 356.5 210.5 L 358 210.6 L 359.5 210.7 L 361 210.8 L 362.4 210.9 L 363.9 210.9 L 365.4 211 L 366.9 211.1 L 368.4 211.2 L 369.9 211.3 L 371.4 211.4 L 372.9 211.5 L 374.4 211.5 L 375.9 211.6 L 377.3 211.7 L 378.8 211.8 L 380.3 211.9 L 381.8 211.9 L 383.3 212 L 384.8 212.1 L 386.3 212.2 L 387.8 212.2 L 389.3 212.3 L 390.7 212.4 L 392.2 212.4 L 393.7 212.5 L 395.2 212.6 L 396.7 212.6 L 398.2 212.7 L 399.7 212.8 L 401.2 212.8 L 402.7 212.9 L 404.2 213 L 405.6 213 L 407.1 213.1 L 408.6 213.1 L 410.1 213.2 L 411.6 213.2 L 413.1 213.3 L 414.6 213.4 L 416.1 213.4 L 417.6 213.5 L 419 213.5 L 420.5 213.6 L 422 213.6 L 423.5 213.7 L 425 213.7 L 426.5 213.8" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="167.1" cy="145.4" r="4" className="fill-red-600 dark:fill-red-400" />
            <circle cx="412.5" cy="213.3" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="175.1" y="137.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.0914</text>
            <text x="404.5" y="205.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.0082</text>
            <text x="244.2" y="122" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.8225/R²</text>
        </svg>
    );
}

export function FigStrongFeller() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="強フェラー定数">
            <defs>
                <marker id="fsf-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fsf-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fsf-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400"></text>
            <line x1="149.6" y1="217" x2="149.6" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="149.6" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.25</text>
            <line x1="237.2" y1="217" x2="237.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="237.2" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="324.9" y1="217" x2="324.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="324.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.75</text>
            <line x1="412.5" y1="217" x2="412.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="412.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="188.4" x2="65" y2="188.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="192.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="156.8" x2="65" y2="156.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="160.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="125.2" x2="65" y2="125.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="129.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="59" y1="93.5" x2="65" y2="93.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="97.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="59" y1="61.9" x2="65" y2="61.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="65.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="59" y1="30.3" x2="65" y2="30.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="34.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">6</text>
            <path d="M 72.5 40.2 L 74.2 53.6 L 75.9 64.5 L 77.6 73.5 L 79.3 81.3 L 81 87.9 L 82.7 93.8 L 84.4 99 L 86.1 103.6 L 87.8 107.8 L 89.5 111.6 L 91.2 115 L 92.9 118.2 L 94.6 121.1 L 96.3 123.9 L 98 126.4 L 99.7 128.8 L 101.4 131 L 103.1 133.1 L 104.8 135 L 106.5 136.9 L 108.2 138.6 L 109.9 140.3 L 111.6 141.8 L 113.3 143.3 L 115 144.8 L 116.7 146.1 L 118.4 147.5 L 120.1 148.7 L 121.8 149.9 L 123.5 151.1 L 125.2 152.2 L 126.9 153.2 L 128.6 154.3 L 130.3 155.2 L 132 156.2 L 133.7 157.1 L 135.4 158 L 137.1 158.9 L 138.8 159.7 L 140.5 160.5 L 142.2 161.3 L 143.9 162.1 L 145.6 162.8 L 147.3 163.5 L 149 164.2 L 150.7 164.9 L 152.4 165.6 L 154.1 166.2 L 155.8 166.9 L 157.5 167.5 L 159.2 168.1 L 160.9 168.7 L 162.6 169.2 L 164.3 169.8 L 166 170.3 L 167.7 170.9 L 169.4 171.4 L 171.1 171.9 L 172.8 172.4 L 174.5 172.9 L 176.2 173.4 L 177.9 173.8 L 179.6 174.3 L 181.3 174.7 L 183 175.2 L 184.7 175.6 L 186.4 176 L 188.1 176.4 L 189.8 176.9 L 191.5 177.3 L 193.2 177.6 L 194.9 178 L 196.6 178.4 L 198.3 178.8 L 200 179.2 L 201.7 179.5 L 203.4 179.9 L 205.1 180.2 L 206.8 180.6 L 208.5 180.9 L 210.2 181.2 L 211.9 181.6 L 213.6 181.9 L 215.3 182.2 L 217 182.5 L 218.7 182.8 L 220.4 183.1 L 222.1 183.4 L 223.8 183.7 L 225.5 184 L 227.2 184.3 L 228.9 184.6 L 230.6 184.8 L 232.3 185.1 L 234 185.4 L 235.7 185.7 L 237.4 185.9 L 239.1 186.2 L 240.8 186.4 L 242.5 186.7 L 244.2 186.9 L 245.9 187.2 L 247.6 187.4 L 249.3 187.7 L 251 187.9 L 252.7 188.1 L 254.4 188.4 L 256.1 188.6 L 257.8 188.8 L 259.5 189 L 261.2 189.3 L 262.9 189.5 L 264.6 189.7 L 266.3 189.9 L 268 190.1 L 269.7 190.3 L 271.4 190.5 L 273.1 190.7 L 274.8 190.9 L 276.5 191.1 L 278.2 191.3 L 279.9 191.5 L 281.6 191.7 L 283.3 191.9 L 285 192.1 L 286.7 192.3 L 288.4 192.5 L 290.1 192.7 L 291.8 192.8 L 293.5 193 L 295.2 193.2 L 296.9 193.4 L 298.6 193.6 L 300.3 193.7 L 302 193.9 L 303.7 194.1 L 305.4 194.2 L 307.1 194.4 L 308.8 194.6 L 310.5 194.7 L 312.2 194.9 L 313.9 195 L 315.6 195.2 L 317.3 195.4 L 319 195.5 L 320.7 195.7 L 322.4 195.8 L 324.1 196 L 325.8 196.1 L 327.5 196.3 L 329.2 196.4 L 330.9 196.6 L 332.6 196.7 L 334.3 196.8 L 336 197 L 337.7 197.1 L 339.4 197.3 L 341.1 197.4 L 342.8 197.5 L 344.5 197.7 L 346.2 197.8 L 347.9 198 L 349.6 198.1 L 351.3 198.2 L 353 198.3 L 354.7 198.5 L 356.4 198.6 L 358.1 198.7 L 359.8 198.9 L 361.5 199 L 363.2 199.1 L 364.9 199.2 L 366.6 199.3 L 368.3 199.5 L 370 199.6 L 371.7 199.7 L 373.4 199.8 L 375.1 199.9 L 376.8 200.1 L 378.5 200.2 L 380.2 200.3 L 381.9 200.4 L 383.6 200.5 L 385.3 200.6 L 387 200.7 L 388.7 200.9 L 390.4 201 L 392.1 201.1 L 393.8 201.2 L 395.5 201.3 L 397.2 201.4 L 398.9 201.5 L 400.6 201.6 L 402.3 201.7 L 404 201.8 L 405.7 201.9 L 407.4 202 L 409.1 202.1 L 410.8 202.2 L 412.5 202.3" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="79.5" cy="82.1" r="4" className="fill-red-600 dark:fill-red-400" />
            <circle cx="97" cy="125" r="4" className="fill-red-600 dark:fill-red-400" />
            <circle cx="237.2" cy="185.9" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="87.5" y="76.1" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">4.361</text>
            <text x="105" y="119" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">3.006</text>
            <text x="237.2" y="175.9" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1.079</text>
        </svg>
    );
}

export function FigTVDecay() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="全変動距離の減衰">
            <defs>
                <marker id="ftv-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#ftv-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#ftv-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <line x1="130.1" y1="217" x2="130.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="130.1" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="198.3" y1="217" x2="198.3" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="198.3" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="266.4" y1="217" x2="266.4" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="266.4" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="334.6" y1="217" x2="334.6" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="334.6" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="402.7" y1="217" x2="402.7" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="402.7" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="59" y1="220" x2="65" y2="220" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="224" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻³</text>
            <line x1="59" y1="154.7" x2="65" y2="154.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="158.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻²</text>
            <line x1="59" y1="89.3" x2="65" y2="89.3" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="93.3" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻¹</text>
            <line x1="59" y1="24" x2="65" y2="24" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="28" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁰</text>
            <line x1="65.4" y1="51.5" x2="430" y2="203.3" strokeWidth="1.5" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 75.6 47 L 82.4 52.1 L 89.3 56.4 L 96.1 60.3 L 102.9 64 L 109.7 67.4 L 116.5 70.7 L 123.3 74 L 130.1 77.1 L 137 80.2 L 143.8 83.2 L 150.6 86.2 L 157.4 89.2 L 164.2 92.2 L 171 95.1 L 177.9 98 L 184.7 100.9 L 191.5 103.8 L 198.3 106.6 L 205.1 109.5 L 211.9 112.4 L 218.7 115.2 L 225.6 118.1 L 232.4 120.9 L 239.2 123.8 L 246 126.6 L 252.8 129.5 L 259.6 132.3 L 266.4 135.2 L 273.3 138 L 280.1 140.9 L 286.9 143.7 L 293.7 146.5 L 300.5 149.4 L 307.3 152.2 L 314.1 155.1 L 321 157.9 L 327.8 160.7 L 334.6 163.6 L 341.4 166.4 L 348.2 169.2 L 355 172.1 L 361.9 174.9 L 368.7 177.8 L 375.5 180.6 L 382.3 183.4 L 389.1 186.3 L 395.9 189.1 L 402.7 191.9" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="130.1" cy="77.1" r="4" className="fill-red-600 dark:fill-red-400" />
            <circle cx="266.4" cy="135.2" r="4" className="fill-red-600 dark:fill-red-400" />
            <circle cx="402.7" cy="191.9" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="138.1" y="69.1" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.1538</text>
            <text x="274.4" y="127.2" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.01988</text>
            <text x="394.7" y="211.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.00269</text>
            <text x="232.4" y="59.9" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">破線：e⁻ᵗ/√(2π)</text>
        </svg>
    );
}

export function FigSpectralGap() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="モードの減衰">
            <defs>
                <marker id="fsg-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fsg-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fsg-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <line x1="149.6" y1="217" x2="149.6" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="149.6" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="237.2" y1="217" x2="237.2" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="237.2" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="324.9" y1="217" x2="324.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="324.9" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.5</text>
            <line x1="412.5" y1="217" x2="412.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="412.5" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="220" x2="65" y2="220" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="224" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻⁴</text>
            <line x1="59" y1="171" x2="65" y2="171" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="175" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻³</text>
            <line x1="59" y1="122" x2="65" y2="122" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="126" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻²</text>
            <line x1="59" y1="73" x2="65" y2="73" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="77" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻¹</text>
            <line x1="59" y1="24" x2="65" y2="24" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="28" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="62" y1="24" x2="412.5" y2="109.1" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="210.2" y="54" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">k = 1</text>
            <line x1="62" y1="24" x2="263.8" y2="220" strokeWidth="2.4" className="stroke-green-600 dark:stroke-green-400" />
            <text x="150.7" y="98.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">k = 2</text>
            <line x1="62" y1="24" x2="151.7" y2="220" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="105.9" y="98.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">k = 3</text>
            <text x="88.3" y="200.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">分散 exp(−2k²t)（縦軸は対数）</text>
        </svg>
    );
}

export function FigTaylorGreen() {
    return (
        <svg viewBox="0 0 460 320" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="テイラー＝グリーン渦">
            <defs>
                <marker id="ftg-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
            </defs>
            <rect x="100.6" y="39.2" width="258.8" height="241.6" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <line x1="109.5" y1="258.9" x2="124.1" y2="272.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="113.8" y1="219.1" x2="119.8" y2="251.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="119.8" y1="188.9" x2="113.8" y2="221.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="124.1" y1="168.3" x2="109.5" y2="181.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="124.1" y1="151.7" x2="109.5" y2="138.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="119.8" y1="131.1" x2="113.8" y2="98.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="113.8" y1="100.9" x2="119.8" y2="68.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="109.5" y1="61.1" x2="124.1" y2="47.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="131.5" y1="262.9" x2="166.7" y2="268.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="141.8" y1="228.7" x2="156.4" y2="242.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="156.4" y1="198.5" x2="141.8" y2="212.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="166.7" y1="172.3" x2="131.5" y2="177.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="166.7" y1="147.7" x2="131.5" y2="142.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="156.4" y1="121.5" x2="141.8" y2="107.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="141.8" y1="91.3" x2="156.4" y2="77.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="131.5" y1="57.1" x2="166.7" y2="51.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="163.9" y1="268.5" x2="199.1" y2="262.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="174.2" y1="242.3" x2="188.8" y2="228.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="188.8" y1="212.1" x2="174.2" y2="198.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="199.1" y1="177.9" x2="163.9" y2="172.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="199.1" y1="142.1" x2="163.9" y2="147.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="188.8" y1="107.9" x2="174.2" y2="121.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="174.2" y1="77.7" x2="188.8" y2="91.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="163.9" y1="51.5" x2="199.1" y2="57.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="206.5" y1="272.5" x2="221.1" y2="258.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="210.8" y1="251.9" x2="216.8" y2="219.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="216.8" y1="221.7" x2="210.8" y2="188.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="221.1" y1="181.9" x2="206.5" y2="168.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="221.1" y1="138.1" x2="206.5" y2="151.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="216.8" y1="98.3" x2="210.8" y2="131.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="210.8" y1="68.1" x2="216.8" y2="100.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="206.5" y1="47.5" x2="221.1" y2="61.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="253.5" y1="272.5" x2="238.9" y2="258.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="249.2" y1="251.9" x2="243.2" y2="219.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="243.2" y1="221.7" x2="249.2" y2="188.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="238.9" y1="181.9" x2="253.5" y2="168.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="238.9" y1="138.1" x2="253.5" y2="151.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="243.2" y1="98.3" x2="249.2" y2="131.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="249.2" y1="68.1" x2="243.2" y2="100.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="253.5" y1="47.5" x2="238.9" y2="61.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="296.1" y1="268.5" x2="260.9" y2="262.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="285.8" y1="242.3" x2="271.2" y2="228.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="271.2" y1="212.1" x2="285.8" y2="198.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="260.9" y1="177.9" x2="296.1" y2="172.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="260.9" y1="142.1" x2="296.1" y2="147.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="271.2" y1="107.9" x2="285.8" y2="121.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="285.8" y1="77.7" x2="271.2" y2="91.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="296.1" y1="51.5" x2="260.9" y2="57.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="328.5" y1="262.9" x2="293.3" y2="268.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="318.2" y1="228.7" x2="303.6" y2="242.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="303.6" y1="198.5" x2="318.2" y2="212.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="293.3" y1="172.3" x2="328.5" y2="177.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="293.3" y1="147.7" x2="328.5" y2="142.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="303.6" y1="121.5" x2="318.2" y2="107.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="318.2" y1="91.3" x2="303.6" y2="77.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="328.5" y1="57.1" x2="293.3" y2="51.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="350.5" y1="258.9" x2="335.9" y2="272.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="346.2" y1="219.1" x2="340.2" y2="251.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="340.2" y1="188.9" x2="346.2" y2="221.7" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="335.9" y1="168.3" x2="350.5" y2="181.9" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="335.9" y1="151.7" x2="350.5" y2="138.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="340.2" y1="131.1" x2="346.2" y2="98.3" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="346.2" y1="100.9" x2="340.2" y2="68.1" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="350.5" y1="61.1" x2="335.9" y2="47.5" strokeWidth="1.0" markerEnd="url(#ftg-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="100.6" y="297.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <text x="92.6" y="284.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <text x="230" y="297.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π</text>
            <text x="92.6" y="164" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π</text>
            <text x="359.4" y="297.8" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2π</text>
            <text x="92.6" y="43.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2π</text>
        </svg>
    );
}

export function FigCircleShrink() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="円の収縮">
            <defs>
                <marker id="fcsr-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fcsr-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fcsr-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">t</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">r</text>
            <line x1="145.6" y1="217" x2="145.6" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="145.6" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="229.3" y1="217" x2="229.3" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="229.3" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="312.9" y1="217" x2="312.9" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="312.9" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.5</text>
            <line x1="396.5" y1="217" x2="396.5" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="396.5" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="175.5" x2="65" y2="175.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="179.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0.5</text>
            <line x1="59" y1="130.9" x2="65" y2="130.9" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="134.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="86.4" x2="65" y2="86.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="90.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1.5</text>
            <line x1="59" y1="41.8" x2="65" y2="41.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="45.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <path d="M 62 130.9 L 62.7 131.3 L 63.4 131.7 L 64.1 132 L 64.8 132.4 L 65.5 132.8 L 66.2 133.2 L 66.9 133.5 L 67.6 133.9 L 68.3 134.3 L 69 134.7 L 69.7 135.1 L 70.4 135.5 L 71.1 135.9 L 71.8 136.3 L 72.5 136.7 L 73.2 137.1 L 73.8 137.5 L 74.5 137.9 L 75.2 138.3 L 75.9 138.7 L 76.6 139.1 L 77.3 139.5 L 78 139.9 L 78.7 140.3 L 79.4 140.7 L 80.1 141.1 L 80.8 141.6 L 81.5 142 L 82.2 142.4 L 82.9 142.8 L 83.6 143.3 L 84.3 143.7 L 85 144.1 L 85.7 144.6 L 86.4 145 L 87.1 145.5 L 87.8 145.9 L 88.5 146.4 L 89.2 146.8 L 89.9 147.3 L 90.6 147.7 L 91.3 148.2 L 92 148.6 L 92.7 149.1 L 93.4 149.6 L 94.1 150 L 94.8 150.5 L 95.5 151 L 96.2 151.5 L 96.8 152 L 97.5 152.4 L 98.2 152.9 L 98.9 153.4 L 99.6 153.9 L 100.3 154.4 L 101 154.9 L 101.7 155.4 L 102.4 156 L 103.1 156.5 L 103.8 157 L 104.5 157.5 L 105.2 158.1 L 105.9 158.6 L 106.6 159.1 L 107.3 159.7 L 108 160.2 L 108.7 160.8 L 109.4 161.4 L 110.1 161.9 L 110.8 162.5 L 111.5 163.1 L 112.2 163.7 L 112.9 164.2 L 113.6 164.8 L 114.3 165.4 L 115 166.1 L 115.7 166.7 L 116.4 167.3 L 117.1 167.9 L 117.8 168.6 L 118.5 169.2 L 119.2 169.9 L 119.8 170.5 L 120.5 171.2 L 121.2 171.9 L 121.9 172.6 L 122.6 173.3 L 123.3 174 L 124 174.7 L 124.7 175.5 L 125.4 176.2 L 126.1 177 L 126.8 177.7 L 127.5 178.5 L 128.2 179.3 L 128.9 180.2 L 129.6 181 L 130.3 181.9 L 131 182.7 L 131.7 183.6 L 132.4 184.5 L 133.1 185.5 L 133.8 186.5 L 134.5 187.5 L 135.2 188.5 L 135.9 189.6 L 136.6 190.7 L 137.3 191.8 L 138 193 L 138.7 194.3 L 139.4 195.6 L 140.1 197 L 140.8 198.5 L 141.5 200.1 L 142.2 201.8 L 142.8 203.7 L 143.5 205.9 L 144.2 208.5 L 144.9 211.9 L 145.6 220" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 62 41.8 L 64.1 42.4 L 66.2 42.9 L 68.3 43.5 L 70.4 44.1 L 72.5 44.6 L 74.5 45.2 L 76.6 45.8 L 78.7 46.3 L 80.8 46.9 L 82.9 47.5 L 85 48.1 L 87.1 48.6 L 89.2 49.2 L 91.3 49.8 L 93.4 50.4 L 95.5 51 L 97.5 51.5 L 99.6 52.1 L 101.7 52.7 L 103.8 53.3 L 105.9 53.9 L 108 54.5 L 110.1 55.1 L 112.2 55.7 L 114.3 56.3 L 116.4 56.9 L 118.5 57.5 L 120.5 58.2 L 122.6 58.8 L 124.7 59.4 L 126.8 60 L 128.9 60.6 L 131 61.3 L 133.1 61.9 L 135.2 62.5 L 137.3 63.1 L 139.4 63.8 L 141.5 64.4 L 143.5 65 L 145.6 65.7 L 147.7 66.3 L 149.8 67 L 151.9 67.6 L 154 68.3 L 156.1 68.9 L 158.2 69.6 L 160.3 70.3 L 162.4 70.9 L 164.5 71.6 L 166.5 72.3 L 168.6 72.9 L 170.7 73.6 L 172.8 74.3 L 174.9 75 L 177 75.7 L 179.1 76.3 L 181.2 77 L 183.3 77.7 L 185.4 78.4 L 187.5 79.1 L 189.5 79.8 L 191.6 80.6 L 193.7 81.3 L 195.8 82 L 197.9 82.7 L 200 83.4 L 202.1 84.2 L 204.2 84.9 L 206.3 85.6 L 208.4 86.4 L 210.5 87.1 L 212.5 87.9 L 214.6 88.6 L 216.7 89.4 L 218.8 90.1 L 220.9 90.9 L 223 91.7 L 225.1 92.4 L 227.2 93.2 L 229.3 94 L 231.4 94.8 L 233.5 95.6 L 235.5 96.4 L 237.6 97.2 L 239.7 98 L 241.8 98.8 L 243.9 99.6 L 246 100.5 L 248.1 101.3 L 250.2 102.1 L 252.3 103 L 254.4 103.8 L 256.5 104.7 L 258.5 105.6 L 260.6 106.4 L 262.7 107.3 L 264.8 108.2 L 266.9 109.1 L 269 110 L 271.1 110.9 L 273.2 111.8 L 275.3 112.7 L 277.4 113.6 L 279.5 114.6 L 281.5 115.5 L 283.6 116.5 L 285.7 117.4 L 287.8 118.4 L 289.9 119.4 L 292 120.4 L 294.1 121.4 L 296.2 122.4 L 298.3 123.4 L 300.4 124.5 L 302.5 125.5 L 304.5 126.6 L 306.6 127.6 L 308.7 128.7 L 310.8 129.8 L 312.9 130.9 L 315 132 L 317.1 133.2 L 319.2 134.3 L 321.3 135.5 L 323.4 136.7 L 325.5 137.9 L 327.5 139.1 L 329.6 140.3 L 331.7 141.6 L 333.8 142.8 L 335.9 144.1 L 338 145.5 L 340.1 146.8 L 342.2 148.2 L 344.3 149.6 L 346.4 151 L 348.5 152.4 L 350.5 153.9 L 352.6 155.4 L 354.7 157 L 356.8 158.6 L 358.9 160.2 L 361 161.9 L 363.1 163.7 L 365.2 165.4 L 367.3 167.3 L 369.4 169.2 L 371.5 171.2 L 373.5 173.3 L 375.6 175.5 L 377.7 177.7 L 379.8 180.2 L 381.9 182.7 L 384 185.5 L 386.1 188.5 L 388.2 191.8 L 390.3 195.6 L 392.4 200.1 L 394.5 205.9 L 396.5 220" strokeWidth="2.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="103.8" cy="157" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="111.8" y="151" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.7071</text>
            <text x="145.6" y="212" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">T = 0.5</text>
            <text x="392.5" y="212" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">T = 2</text>
            <text x="78.7" y="118.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">r₀ = 1</text>
            <text x="78.7" y="29.3" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">r₀ = 2</text>
        </svg>
    );
}

export function FigPropagationChaos() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="伝播的カオスの誤差">
            <defs>
                <marker id="fpc-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fpc-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fpc-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">N</text>
            <line x1="92.7" y1="217" x2="92.7" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="92.7" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10¹</text>
            <line x1="246" y1="217" x2="246" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="246" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10²</text>
            <line x1="399.3" y1="217" x2="399.3" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="399.3" y="237" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10³</text>
            <line x1="59" y1="185" x2="65" y2="185" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="189" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻³</text>
            <line x1="59" y1="115" x2="65" y2="115" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="119" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻²</text>
            <line x1="59" y1="45" x2="65" y2="45" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="49" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10⁻¹</text>
            <line x1="77.3" y1="44.8" x2="414.7" y2="198.8" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="92.7" cy="51.8" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="100.7" y="43.8" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.0799</text>
            <circle cx="246" cy="121.8" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="254" y="113.8" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.00799</text>
            <circle cx="399.3" cy="191.8" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="407.3" y="183.8" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.000799</text>
            <text x="123.3" y="192" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0.7992/N（傾き −1）</text>
        </svg>
    );
}

export function FigHJMDrift() {
    return (
        <svg viewBox="0 0 460 260" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="HJM のドリフト">
            <defs>
                <marker id="fhj-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="62" y1="220" x2="430" y2="220" strokeWidth="1.3" markerEnd="url(#fhj-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="220" x2="62" y2="24" strokeWidth="1.3" markerEnd="url(#fhj-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="432" y="238" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="72" y="30" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">α (×10⁻⁴)</text>
            <line x1="121.4" y1="217" x2="121.4" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="121.4" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="180.7" y1="217" x2="180.7" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="180.7" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <line x1="240.1" y1="217" x2="240.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="240.1" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">15</text>
            <line x1="299.4" y1="217" x2="299.4" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="299.4" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">20</text>
            <line x1="358.8" y1="217" x2="358.8" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="358.8" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">25</text>
            <line x1="418.1" y1="217" x2="418.1" y2="223" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="418.1" y="236" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">30</text>
            <line x1="59" y1="158.8" x2="65" y2="158.8" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="162.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="59" y1="97.5" x2="65" y2="97.5" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="101.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="59" y1="36.2" x2="65" y2="36.2" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="54" y="40.2" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <path d="M 62 220 L 63.8 211 L 65.6 202.4 L 67.3 194.2 L 69.1 186.4 L 70.9 178.9 L 72.7 171.8 L 74.5 165 L 76.2 158.6 L 78 152.4 L 79.8 146.6 L 81.6 141 L 83.4 135.7 L 85.1 130.7 L 86.9 126 L 88.7 121.5 L 90.5 117.2 L 92.3 113.2 L 94.1 109.4 L 95.8 105.8 L 97.6 102.4 L 99.4 99.2 L 101.2 96.2 L 103 93.4 L 104.7 90.8 L 106.5 88.4 L 108.3 86.1 L 110.1 84 L 111.9 82 L 113.6 80.2 L 115.4 78.5 L 117.2 76.9 L 119 75.5 L 120.8 74.2 L 122.5 73.1 L 124.3 72 L 126.1 71.1 L 127.9 70.2 L 129.7 69.5 L 131.4 68.9 L 133.2 68.3 L 135 67.9 L 136.8 67.5 L 138.6 67.2 L 140.3 67 L 142.1 66.9 L 143.9 66.9 L 145.7 66.9 L 147.5 67 L 149.3 67.1 L 151 67.3 L 152.8 67.6 L 154.6 67.9 L 156.4 68.3 L 158.2 68.7 L 159.9 69.2 L 161.7 69.7 L 163.5 70.3 L 165.3 70.9 L 167.1 71.5 L 168.8 72.2 L 170.6 72.9 L 172.4 73.7 L 174.2 74.5 L 176 75.3 L 177.7 76.1 L 179.5 77 L 181.3 77.9 L 183.1 78.8 L 184.9 79.7 L 186.6 80.7 L 188.4 81.6 L 190.2 82.6 L 192 83.6 L 193.8 84.7 L 195.5 85.7 L 197.3 86.8 L 199.1 87.8 L 200.9 88.9 L 202.7 90 L 204.5 91.1 L 206.2 92.2 L 208 93.3 L 209.8 94.4 L 211.6 95.5 L 213.4 96.7 L 215.1 97.8 L 216.9 98.9 L 218.7 100.1 L 220.5 101.2 L 222.3 102.4 L 224 103.5 L 225.8 104.7 L 227.6 105.8 L 229.4 107 L 231.2 108.1 L 232.9 109.3 L 234.7 110.4 L 236.5 111.6 L 238.3 112.7 L 240.1 113.8 L 241.8 115 L 243.6 116.1 L 245.4 117.2 L 247.2 118.3 L 249 119.5 L 250.7 120.6 L 252.5 121.7 L 254.3 122.8 L 256.1 123.9 L 257.9 125 L 259.7 126 L 261.4 127.1 L 263.2 128.2 L 265 129.3 L 266.8 130.3 L 268.6 131.4 L 270.3 132.4 L 272.1 133.4 L 273.9 134.5 L 275.7 135.5 L 277.5 136.5 L 279.2 137.5 L 281 138.5 L 282.8 139.5 L 284.6 140.5 L 286.4 141.4 L 288.1 142.4 L 289.9 143.4 L 291.7 144.3 L 293.5 145.3 L 295.3 146.2 L 297 147.1 L 298.8 148 L 300.6 148.9 L 302.4 149.8 L 304.2 150.7 L 305.9 151.6 L 307.7 152.5 L 309.5 153.3 L 311.3 154.2 L 313.1 155 L 314.9 155.9 L 316.6 156.7 L 318.4 157.5 L 320.2 158.3 L 322 159.1 L 323.8 159.9 L 325.5 160.7 L 327.3 161.5 L 329.1 162.2 L 330.9 163 L 332.7 163.8 L 334.4 164.5 L 336.2 165.2 L 338 166 L 339.8 166.7 L 341.6 167.4 L 343.3 168.1 L 345.1 168.8 L 346.9 169.5 L 348.7 170.2 L 350.5 170.8 L 352.2 171.5 L 354 172.1 L 355.8 172.8 L 357.6 173.4 L 359.4 174.1 L 361.1 174.7 L 362.9 175.3 L 364.7 175.9 L 366.5 176.5 L 368.3 177.1 L 370.1 177.7 L 371.8 178.3 L 373.6 178.8 L 375.4 179.4 L 377.2 180 L 379 180.5 L 380.7 181.1 L 382.5 181.6 L 384.3 182.1 L 386.1 182.7 L 387.9 183.2 L 389.6 183.7 L 391.4 184.2 L 393.2 184.7 L 395 185.2 L 396.8 185.7 L 398.5 186.1 L 400.3 186.6 L 402.1 187.1 L 403.9 187.5 L 405.7 188 L 407.4 188.5 L 409.2 188.9 L 411 189.3 L 412.8 189.8 L 414.6 190.2 L 416.3 190.6 L 418.1 191" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="73.9" cy="167.3" r="4" className="fill-red-600 dark:fill-red-400" />
            <circle cx="121.4" cy="73.8" r="4" className="fill-red-600 dark:fill-red-400" />
            <circle cx="180.7" cy="77.6" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="81.9" y="183.3" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0.861</text>
            <text x="115.4" y="63.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2.387</text>
            <text x="188.7" y="67.6" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2.325</text>
            <text x="216.3" y="42.4" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">α(x) = σ² e^(−ax)(1 − e^(−ax))/a</text>
        </svg>
    );
}
