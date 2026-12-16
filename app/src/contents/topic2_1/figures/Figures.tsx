// 線形代数学II（2-1）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_3_1() {
    return (
        <svg viewBox="0 0 560 270" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="R³ の2つの平面：2x − 3y + z = 0（部分空間）と x + y + z = 1（部分空間でない）">
            <defs>
                <marker id="L131-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="140" y1="140" x2="109.2" y2="168" strokeWidth="1.2" markerEnd="url(#L131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="101.2" y="182" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <line x1="140" y1="140" x2="196" y2="140" strokeWidth="1.2" markerEnd="url(#L131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="206" y="144" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <line x1="140" y1="140" x2="140" y2="75.6" strokeWidth="1.2" markerEnd="url(#L131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="144" y="69.6" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">z</text>
            <path d="M 122 134 L 78 230 L 158 146 L 202 50 Z" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="140" cy="140" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="140" y="236" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">平面 2x − 3y + z = 0</text>
            <text x="140" y="258" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(0, 0, 0) ∈ W：部分空間</text>
            <line x1="420" y1="140" x2="395.2" y2="162.5" strokeWidth="1.2" markerEnd="url(#L131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="387.2" y="176.5" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <line x1="420" y1="140" x2="465" y2="140" strokeWidth="1.2" markerEnd="url(#L131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="475" y="144" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <line x1="420" y1="140" x2="420" y2="63.2" strokeWidth="1.2" markerEnd="url(#L131-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="424" y="57.2" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">z</text>
            <path d="M 403.8 40.4 L 364.2 134 L 436.2 191.6 L 475.8 98 Z" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <circle cx="420" cy="140" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="420" cy="116" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="420" y="236" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">平面 x + y + z = 1</text>
            <text x="420" y="258" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(0, 0, 0) ∉ W：部分空間でない</text>
        </svg>
    );
}

export function Fig1_5_1() {
    return (
        <svg viewBox="0 0 560 270" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="直和：R² = W₁ ⊕ W₂ は一意に分解でき、R³ の xy 平面と xz 平面の和は直和でない">
            <defs>
                <marker id="L151-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="L151-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="L151-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="25" y1="170.6" x2="242.2" y2="170.6" strokeWidth="1.3" markerEnd="url(#L151-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="53" y1="198.6" x2="53" y2="17" strokeWidth="1.3" markerEnd="url(#L151-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="25" y1="170.6" x2="232.2" y2="170.6" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="53" y1="198.6" x2="53" y2="25" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="181.8" y1="170.6" x2="181.8" y2="81" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="53" y1="81" x2="181.8" y2="81" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="53" y1="170.6" x2="181.8" y2="170.6" strokeWidth="2.6" markerEnd="url(#L151-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="53" y1="170.6" x2="53" y2="81" strokeWidth="2.6" markerEnd="url(#L151-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="53" y1="170.6" x2="181.8" y2="81" strokeWidth="2.8" markerEnd="url(#L151-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="53" cy="170.6" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="117.4" y="188.6" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">(a, 0)</text>
            <text x="61" y="129.8" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">(0, b)</text>
            <text x="187.8" y="77" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">(a, b)</text>
            <text x="229.4" y="162.6" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">W₁</text>
            <text x="45" y="30.6" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">W₂</text>
            <text x="25" y="250" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">W₁ = Span&#123;(1, 0)&#125;、W₂ = Span&#123;(0, 1)&#125;</text>
            <path d="M 383.6 124 L 330.8 172 L 458.8 172 L 511.6 124 Z" strokeWidth="1.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 447.6 172 L 394.8 220 L 394.8 112 L 447.6 64 Z" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <line x1="447.6" y1="124" x2="394.8" y2="172" strokeWidth="3" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="408" cy="160" r="4.5" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="408" y1="160" x2="446" y2="212" strokeWidth="1" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="448" y="226" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1, 0, 0)</text>
            <text x="495.6" y="148" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">xy 平面 W₁</text>
            <text x="453.6" y="58" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">xz 平面 W₂</text>
            <text x="388.8" y="200" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x 軸 = W₁ ∩ W₂</text>
            <text x="300" y="250" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">(1,0,0) = (1,0,0) + 0 = 0 + (1,0,0)：2通りの分解</text>
        </svg>
    );
}

export function Fig2_5_1() {
    return (
        <svg viewBox="0 0 520 300" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="基底 (1, x, x²) に関する p(x) = 3 − 2x + x² の座標">
            <defs>
                <marker id="L251-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <clipPath id="L251-c"><rect x="40" y="20" width="300" height="250" /></clipPath>
            </defs>
            <line x1="40" y1="170" x2="352" y2="170" strokeWidth="1.3" markerEnd="url(#L251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="133.8" y1="270" x2="133.8" y2="10" strokeWidth="1.3" markerEnd="url(#L251-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="354" y="188" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="123.8" y="14" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">y</text>
            <path d="M 40 120 L 41.5 120 L 43 120 L 44.5 120 L 46 120 L 47.5 120 L 49 120 L 50.5 120 L 52 120 L 53.5 120 L 55 120 L 56.5 120 L 58 120 L 59.5 120 L 61 120 L 62.5 120 L 64 120 L 65.5 120 L 67 120 L 68.5 120 L 70 120 L 71.5 120 L 73 120 L 74.5 120 L 76 120 L 77.5 120 L 79 120 L 80.5 120 L 82 120 L 83.5 120 L 85 120 L 86.5 120 L 88 120 L 89.5 120 L 91 120 L 92.5 120 L 94 120 L 95.5 120 L 97 120 L 98.5 120 L 100 120 L 101.5 120 L 103 120 L 104.5 120 L 106 120 L 107.5 120 L 109 120 L 110.5 120 L 112 120 L 113.5 120 L 115 120 L 116.5 120 L 118 120 L 119.5 120 L 121 120 L 122.5 120 L 124 120 L 125.5 120 L 127 120 L 128.5 120 L 130 120 L 131.5 120 L 133 120 L 134.5 120 L 136 120 L 137.5 120 L 139 120 L 140.5 120 L 142 120 L 143.5 120 L 145 120 L 146.5 120 L 148 120 L 149.5 120 L 151 120 L 152.5 120 L 154 120 L 155.5 120 L 157 120 L 158.5 120 L 160 120 L 161.5 120 L 163 120 L 164.5 120 L 166 120 L 167.5 120 L 169 120 L 170.5 120 L 172 120 L 173.5 120 L 175 120 L 176.5 120 L 178 120 L 179.5 120 L 181 120 L 182.5 120 L 184 120 L 185.5 120 L 187 120 L 188.5 120 L 190 120 L 191.5 120 L 193 120 L 194.5 120 L 196 120 L 197.5 120 L 199 120 L 200.5 120 L 202 120 L 203.5 120 L 205 120 L 206.5 120 L 208 120 L 209.5 120 L 211 120 L 212.5 120 L 214 120 L 215.5 120 L 217 120 L 218.5 120 L 220 120 L 221.5 120 L 223 120 L 224.5 120 L 226 120 L 227.5 120 L 229 120 L 230.5 120 L 232 120 L 233.5 120 L 235 120 L 236.5 120 L 238 120 L 239.5 120 L 241 120 L 242.5 120 L 244 120 L 245.5 120 L 247 120 L 248.5 120 L 250 120 L 251.5 120 L 253 120 L 254.5 120 L 256 120 L 257.5 120 L 259 120 L 260.5 120 L 262 120 L 263.5 120 L 265 120 L 266.5 120 L 268 120 L 269.5 120 L 271 120 L 272.5 120 L 274 120 L 275.5 120 L 277 120 L 278.5 120 L 280 120 L 281.5 120 L 283 120 L 284.5 120 L 286 120 L 287.5 120 L 289 120 L 290.5 120 L 292 120 L 293.5 120 L 295 120 L 296.5 120 L 298 120 L 299.5 120 L 301 120 L 302.5 120 L 304 120 L 305.5 120 L 307 120 L 308.5 120 L 310 120 L 311.5 120 L 313 120 L 314.5 120 L 316 120 L 317.5 120 L 319 120 L 320.5 120 L 322 120 L 323.5 120 L 325 120 L 326.5 120 L 328 120 L 329.5 120 L 331 120 L 332.5 120 L 334 120 L 335.5 120 L 337 120 L 338.5 120 L 340 120" strokeWidth="1.6" fill="none" clipPath="url(#L251-c)" className="stroke-amber-600 dark:stroke-amber-400" />
            <path d="M 40 120 L 41.5 120.8 L 43 121.6 L 44.5 122.4 L 46 123.2 L 47.5 124 L 49 124.8 L 50.5 125.6 L 52 126.4 L 53.5 127.2 L 55 128 L 56.5 128.8 L 58 129.6 L 59.5 130.4 L 61 131.2 L 62.5 132 L 64 132.8 L 65.5 133.6 L 67 134.4 L 68.5 135.2 L 70 136 L 71.5 136.8 L 73 137.6 L 74.5 138.4 L 76 139.2 L 77.5 140 L 79 140.8 L 80.5 141.6 L 82 142.4 L 83.5 143.2 L 85 144 L 86.5 144.8 L 88 145.6 L 89.5 146.4 L 91 147.2 L 92.5 148 L 94 148.8 L 95.5 149.6 L 97 150.4 L 98.5 151.2 L 100 152 L 101.5 152.8 L 103 153.6 L 104.5 154.4 L 106 155.2 L 107.5 156 L 109 156.8 L 110.5 157.6 L 112 158.4 L 113.5 159.2 L 115 160 L 116.5 160.8 L 118 161.6 L 119.5 162.4 L 121 163.2 L 122.5 164 L 124 164.8 L 125.5 165.6 L 127 166.4 L 128.5 167.2 L 130 168 L 131.5 168.8 L 133 169.6 L 134.5 170.4 L 136 171.2 L 137.5 172 L 139 172.8 L 140.5 173.6 L 142 174.4 L 143.5 175.2 L 145 176 L 146.5 176.8 L 148 177.6 L 149.5 178.4 L 151 179.2 L 152.5 180 L 154 180.8 L 155.5 181.6 L 157 182.4 L 158.5 183.2 L 160 184 L 161.5 184.8 L 163 185.6 L 164.5 186.4 L 166 187.2 L 167.5 188 L 169 188.8 L 170.5 189.6 L 172 190.4 L 173.5 191.2 L 175 192 L 176.5 192.8 L 178 193.6 L 179.5 194.4 L 181 195.2 L 182.5 196 L 184 196.8 L 185.5 197.6 L 187 198.4 L 188.5 199.2 L 190 200 L 191.5 200.8 L 193 201.6 L 194.5 202.4 L 196 203.2 L 197.5 204 L 199 204.8 L 200.5 205.6 L 202 206.4 L 203.5 207.2 L 205 208 L 206.5 208.8 L 208 209.6 L 209.5 210.4 L 211 211.2 L 212.5 212 L 214 212.8 L 215.5 213.6 L 217 214.4 L 218.5 215.2 L 220 216 L 221.5 216.8 L 223 217.6 L 224.5 218.4 L 226 219.2 L 227.5 220 L 229 220.8 L 230.5 221.6 L 232 222.4 L 233.5 223.2 L 235 224 L 236.5 224.8 L 238 225.6 L 239.5 226.4 L 241 227.2 L 242.5 228 L 244 228.8 L 245.5 229.6 L 247 230.4 L 248.5 231.2 L 250 232 L 251.5 232.8 L 253 233.6 L 254.5 234.4 L 256 235.2 L 257.5 236 L 259 236.8 L 260.5 237.6 L 262 238.4 L 263.5 239.2 L 265 240 L 266.5 240.8 L 268 241.6 L 269.5 242.4 L 271 243.2 L 272.5 244 L 274 244.8 L 275.5 245.6 L 277 246.4 L 278.5 247.2 L 280 248 L 281.5 248.8 L 283 249.6 L 284.5 250.4 L 286 251.2 L 287.5 252 L 289 252.8 L 290.5 253.6 L 292 254.4 L 293.5 255.2 L 295 256 L 296.5 256.8 L 298 257.6 L 299.5 258.4 L 301 259.2 L 302.5 260 L 304 260.8 L 305.5 261.6 L 307 262.4 L 308.5 263.2 L 310 264 L 311.5 264.8 L 313 265.6 L 314.5 266.4 L 316 267.2 L 317.5 268 L 319 268.8 L 320.5 269.6 L 322 270.4 L 323.5 271.2 L 325 272 L 326.5 272.8 L 328 273.6 L 329.5 274.4 L 331 275.2 L 332.5 276 L 334 276.8 L 335.5 277.6 L 337 278.4 L 338.5 279.2 L 340 280" strokeWidth="1.6" fill="none" clipPath="url(#L251-c)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 40 132.5 L 41.5 133.7 L 43 134.9 L 44.5 136 L 46 137.1 L 47.5 138.3 L 49 139.4 L 50.5 140.4 L 52 141.5 L 53.5 142.5 L 55 143.5 L 56.5 144.5 L 58 145.5 L 59.5 146.5 L 61 147.4 L 62.5 148.3 L 64 149.2 L 65.5 150.1 L 67 151 L 68.5 151.8 L 70 152.7 L 71.5 153.5 L 73 154.3 L 74.5 155 L 76 155.8 L 77.5 156.5 L 79 157.2 L 80.5 157.9 L 82 158.6 L 83.5 159.2 L 85 159.9 L 86.5 160.5 L 88 161.1 L 89.5 161.6 L 91 162.2 L 92.5 162.7 L 94 163.3 L 95.5 163.8 L 97 164.2 L 98.5 164.7 L 100 165.1 L 101.5 165.6 L 103 166 L 104.5 166.3 L 106 166.7 L 107.5 167.1 L 109 167.4 L 110.5 167.7 L 112 168 L 113.5 168.3 L 115 168.5 L 116.5 168.7 L 118 168.9 L 119.5 169.1 L 121 169.3 L 122.5 169.5 L 124 169.6 L 125.5 169.7 L 127 169.8 L 128.5 169.9 L 130 169.9 L 131.5 170 L 133 170 L 134.5 170 L 136 170 L 137.5 169.9 L 139 169.9 L 140.5 169.8 L 142 169.7 L 143.5 169.6 L 145 169.5 L 146.5 169.3 L 148 169.1 L 149.5 168.9 L 151 168.7 L 152.5 168.5 L 154 168.3 L 155.5 168 L 157 167.7 L 158.5 167.4 L 160 167.1 L 161.5 166.7 L 163 166.3 L 164.5 166 L 166 165.6 L 167.5 165.1 L 169 164.7 L 170.5 164.2 L 172 163.8 L 173.5 163.3 L 175 162.7 L 176.5 162.2 L 178 161.6 L 179.5 161.1 L 181 160.5 L 182.5 159.9 L 184 159.2 L 185.5 158.6 L 187 157.9 L 188.5 157.2 L 190 156.5 L 191.5 155.8 L 193 155 L 194.5 154.3 L 196 153.5 L 197.5 152.7 L 199 151.8 L 200.5 151 L 202 150.1 L 203.5 149.2 L 205 148.3 L 206.5 147.4 L 208 146.5 L 209.5 145.5 L 211 144.5 L 212.5 143.5 L 214 142.5 L 215.5 141.5 L 217 140.4 L 218.5 139.4 L 220 138.3 L 221.5 137.1 L 223 136 L 224.5 134.9 L 226 133.7 L 227.5 132.5 L 229 131.3 L 230.5 130.1 L 232 128.8 L 233.5 127.5 L 235 126.3 L 236.5 125 L 238 123.6 L 239.5 122.3 L 241 120.9 L 242.5 119.5 L 244 118.1 L 245.5 116.7 L 247 115.3 L 248.5 113.8 L 250 112.3 L 251.5 110.8 L 253 109.3 L 254.5 107.8 L 256 106.2 L 257.5 104.7 L 259 103.1 L 260.5 101.5 L 262 99.8 L 263.5 98.2 L 265 96.5 L 266.5 94.8 L 268 93.1 L 269.5 91.4 L 271 89.6 L 272.5 87.9 L 274 86.1 L 275.5 84.3 L 277 82.4 L 278.5 80.6 L 280 78.7 L 281.5 76.9 L 283 75 L 284.5 73 L 286 71.1 L 287.5 69.1 L 289 67.2 L 290.5 65.2 L 292 63.1 L 293.5 61.1 L 295 59.1 L 296.5 57 L 298 54.9 L 299.5 52.8 L 301 50.7 L 302.5 48.5 L 304 46.3 L 305.5 44.1 L 307 41.9 L 308.5 39.7 L 310 37.5 L 311.5 35.2 L 313 32.9 L 314.5 30.6 L 316 28.3 L 317.5 25.9 L 319 23.6 L 320.5 21.2 L 322 18.8 L 323.5 16.4 L 325 13.9 L 326.5 11.5 L 328 9 L 329.5 6.5 L 331 4 L 332.5 1.5 L 334 -1.1 L 335.5 -3.7 L 337 -6.3 L 338.5 -8.9 L 340 -11.5" strokeWidth="1.6" fill="none" clipPath="url(#L251-c)" className="stroke-green-600 dark:stroke-green-400" />
            <path d="M 40 32.5 L 41.5 34.5 L 43 36.5 L 44.5 38.4 L 46 40.3 L 47.5 42.3 L 49 44.2 L 50.5 46 L 52 47.9 L 53.5 49.7 L 55 51.5 L 56.5 53.3 L 58 55.1 L 59.5 56.9 L 61 58.6 L 62.5 60.3 L 64 62 L 65.5 63.7 L 67 65.4 L 68.5 67 L 70 68.7 L 71.5 70.3 L 73 71.9 L 74.5 73.4 L 76 75 L 77.5 76.5 L 79 78 L 80.5 79.5 L 82 81 L 83.5 82.4 L 85 83.9 L 86.5 85.3 L 88 86.7 L 89.5 88 L 91 89.4 L 92.5 90.7 L 94 92.1 L 95.5 93.4 L 97 94.6 L 98.5 95.9 L 100 97.1 L 101.5 98.4 L 103 99.6 L 104.5 100.7 L 106 101.9 L 107.5 103.1 L 109 104.2 L 110.5 105.3 L 112 106.4 L 113.5 107.5 L 115 108.5 L 116.5 109.5 L 118 110.5 L 119.5 111.5 L 121 112.5 L 122.5 113.5 L 124 114.4 L 125.5 115.3 L 127 116.2 L 128.5 117.1 L 130 117.9 L 131.5 118.8 L 133 119.6 L 134.5 120.4 L 136 121.2 L 137.5 121.9 L 139 122.7 L 140.5 123.4 L 142 124.1 L 143.5 124.8 L 145 125.5 L 146.5 126.1 L 148 126.7 L 149.5 127.3 L 151 127.9 L 152.5 128.5 L 154 129.1 L 155.5 129.6 L 157 130.1 L 158.5 130.6 L 160 131.1 L 161.5 131.5 L 163 131.9 L 164.5 132.4 L 166 132.8 L 167.5 133.1 L 169 133.5 L 170.5 133.8 L 172 134.2 L 173.5 134.5 L 175 134.7 L 176.5 135 L 178 135.2 L 179.5 135.5 L 181 135.7 L 182.5 135.9 L 184 136 L 185.5 136.2 L 187 136.3 L 188.5 136.4 L 190 136.5 L 191.5 136.6 L 193 136.6 L 194.5 136.7 L 196 136.7 L 197.5 136.7 L 199 136.6 L 200.5 136.6 L 202 136.5 L 203.5 136.4 L 205 136.3 L 206.5 136.2 L 208 136.1 L 209.5 135.9 L 211 135.7 L 212.5 135.5 L 214 135.3 L 215.5 135.1 L 217 134.8 L 218.5 134.6 L 220 134.3 L 221.5 133.9 L 223 133.6 L 224.5 133.3 L 226 132.9 L 227.5 132.5 L 229 132.1 L 230.5 131.7 L 232 131.2 L 233.5 130.7 L 235 130.3 L 236.5 129.8 L 238 129.2 L 239.5 128.7 L 241 128.1 L 242.5 127.5 L 244 126.9 L 245.5 126.3 L 247 125.7 L 248.5 125 L 250 124.3 L 251.5 123.6 L 253 122.9 L 254.5 122.2 L 256 121.4 L 257.5 120.7 L 259 119.9 L 260.5 119.1 L 262 118.2 L 263.5 117.4 L 265 116.5 L 266.5 115.6 L 268 114.7 L 269.5 113.8 L 271 112.8 L 272.5 111.9 L 274 110.9 L 275.5 109.9 L 277 108.8 L 278.5 107.8 L 280 106.7 L 281.5 105.7 L 283 104.6 L 284.5 103.4 L 286 102.3 L 287.5 101.1 L 289 100 L 290.5 98.8 L 292 97.5 L 293.5 96.3 L 295 95.1 L 296.5 93.8 L 298 92.5 L 299.5 91.2 L 301 89.9 L 302.5 88.5 L 304 87.1 L 305.5 85.7 L 307 84.3 L 308.5 82.9 L 310 81.5 L 311.5 80 L 313 78.5 L 314.5 77 L 316 75.5 L 317.5 73.9 L 319 72.4 L 320.5 70.8 L 322 69.2 L 323.5 67.6 L 325 65.9 L 326.5 64.3 L 328 62.6 L 329.5 60.9 L 331 59.2 L 332.5 57.5 L 334 55.7 L 335.5 53.9 L 337 52.1 L 338.5 50.3 L 340 48.5" strokeWidth="3" fill="none" clipPath="url(#L251-c)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="43.1" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">3·1</text>
            <text x="300.2" y="270.7" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(−2)·x</text>
            <text x="279.8" y="70" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">1·x²</text>
            <text x="65" y="33.3" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">p(x)</text>
            <text x="352" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">p = 3·1 + (−2)·x + 1·x²</text>
            <text x="352" y="120" fontSize="15" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">[p] = (3, −2, 1)ᵀ</text>
            <text x="352" y="148" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">係数がそのまま座標</text>
        </svg>
    );
}

export function Fig3_2_1() {
    return (
        <svg viewBox="0 0 500 230" className="w-full max-w-[500px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="微分 D(p) = p′：核は定数関数、像は 1 次以下の多項式">
            <defs>
                <marker id="L321-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="L321-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="L321-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <ellipse cx="120" cy="105" rx="85" ry="80" strokeWidth="1.4" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="380" cy="105" rx="85" ry="80" strokeWidth="1.4" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="120" y="24" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">R[x]≤2</text>
            <text x="380" y="24" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">R[x]≤2</text>
            <ellipse cx="100" cy="115" rx="46" ry="36" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="100" y="112" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Ker D</text>
            <text x="100" y="130" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">= &#123;a&#125;</text>
            <ellipse cx="400" cy="98" rx="48" ry="42" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="400" y="96" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Im D</text>
            <text x="400" y="114" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">= R[x]≤1</text>
            <circle cx="380" cy="118" r="3.5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="392" y="138" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">0</text>
            <line x1="150" y1="100" x2="220" y2="100" strokeWidth="1.8" markerEnd="url(#L321-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="255" y="92" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">D</text>
            <line x1="140" y1="130" x2="370" y2="124" strokeWidth="1.4" strokeDasharray="5 4" markerEnd="url(#L321-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="140" cy="130" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <text x="255" y="150" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a ↦ 0（定数関数）</text>
            <circle cx="120" cy="74" r="3.5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="124" y1="72" x2="354" y2="80" strokeWidth="1.4" strokeDasharray="5 4" markerEnd="url(#L321-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="250" y="62" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">a+bx+cx² ↦ b+2cx</text>
        </svg>
    );
}

export function Fig3_3_1() {
    return (
        <svg viewBox="0 0 520 210" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="次元定理：V の次元は、核の次元と像の次元の和である">
            <defs>
                <marker id="L331-arrA" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-amber-600 dark:fill-amber-400" /></marker>
            </defs>
            <rect x="40" y="60" width="130" height="42" strokeWidth="1.4" className="fill-red-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="105" y="86" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Ker T</text>
            <rect x="170" y="60" width="130" height="42" strokeWidth="1.4" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="235" y="86" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">補空間 U</text>
            <rect x="380" y="60" width="100" height="42" strokeWidth="1.4" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="430" y="86" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">Im T</text>
            <text x="170" y="44" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">V</text>
            <text x="430" y="44" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">W</text>
            <line x1="170" y1="112" x2="170" y2="112" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="235" y1="108" x2="430" y2="108" strokeWidth="1.8" markerEnd="url(#L331-arrA)" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="430" y1="108" x2="430" y2="108" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="340" y="128" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">T は U から Im T への同型</text>
            <line x1="40" y1="150" x2="170" y2="150" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="170" y1="150" x2="300" y2="150" strokeWidth="1.8" className="stroke-amber-600 dark:stroke-amber-400" />
            <text x="105" y="172" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">dim Ker T = n − r</text>
            <text x="235" y="172" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">dim U = r</text>
            <text x="430" y="170" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">dim Im T = r</text>
            <text x="170" y="198" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">dim V = n = dim Ker T + dim Im T</text>
        </svg>
    );
}

export function Fig3_6_1() {
    return (
        <svg viewBox="0 0 460 300" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="V = R²、W = x 軸：剰余類 (a, b) + W は、高さ b の水平な直線">
            <defs>
                <clipPath id="L361-c"><rect x="20" y="15" width="310" height="250" /></clipPath>
            </defs>
            <path d="M 20 205 L 330 205" strokeWidth="1.2" fill="none" clipPath="url(#L361-c)" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 20 155 L 330 155" strokeWidth="2.4" fill="none" clipPath="url(#L361-c)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 20 105 L 330 105" strokeWidth="1.2" fill="none" clipPath="url(#L361-c)" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 20 80 L 330 80" strokeWidth="2.4" fill="none" clipPath="url(#L361-c)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 20 55 L 330 55" strokeWidth="1.2" fill="none" clipPath="url(#L361-c)" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="170" y1="265" x2="170" y2="15" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <circle cx="230" cy="80" r="4.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="170" cy="155" r="4" className="fill-blue-600 dark:fill-blue-400" />
            <text x="238" y="72" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(a, b)</text>
            <text x="326" y="147" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">W（高さ 0）</text>
            <text x="26" y="72" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">(a, b) + W（高さ b）</text>
            <text x="120" y="223" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">(a′, b′) + W</text>
            <text x="20" y="288" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">各直線が V/W の元。直線の和は、高さの和：V/W は R と同じ構造</text>
        </svg>
    );
}

export function Fig4_2_1() {
    return (
        <svg viewBox="0 0 440 350" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="基底 e₁, e₂ と双対基底：座標関数 e¹ の等高線は e₂ に平行な直線">
            <defs>
                <marker id="L421-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="L421-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
                <clipPath id="L421-c"><rect x="20" y="15" width="336" height="257.6" /></clipPath>
            </defs>
            <path d="M -30.4 468.6 L 193.6 -69" strokeWidth="1.0" fill="none" strokeDasharray="4 3" clipPath="url(#L421-c)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 42.4 451.8 L 266.4 -85.8" strokeWidth="1.8" fill="none" clipPath="url(#L421-c)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 115.2 435 L 339.2 -102.6" strokeWidth="1.8" fill="none" clipPath="url(#L421-c)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 188 418.2 L 412 -119.4" strokeWidth="1.0" fill="none" strokeDasharray="4 3" clipPath="url(#L421-c)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M -164.8 317.4 L 417.6 183" strokeWidth="1.0" fill="none" strokeDasharray="4 3" clipPath="url(#L421-c)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M -136.8 250.2 L 445.6 115.8" strokeWidth="1.8" fill="none" clipPath="url(#L421-c)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M -108.8 183 L 473.6 48.6" strokeWidth="1.8" fill="none" clipPath="url(#L421-c)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M -80.8 115.8 L 501.6 -18.6" strokeWidth="1.0" fill="none" strokeDasharray="4 3" clipPath="url(#L421-c)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="154.4" y1="183" x2="227.2" y2="166.2" strokeWidth="2.8" markerEnd="url(#L421-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="154.4" y1="183" x2="182.4" y2="115.8" strokeWidth="2.8" markerEnd="url(#L421-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="154.4" cy="183" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="231.2" y="184.2" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">e₁</text>
            <text x="174.4" y="109.8" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">e₂</text>
            <text x="20" y="316" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：e¹ の等高線（e¹ = −1, 0, 1, 2）　e¹(e₁) = 1, e¹(e₂) = 0</text>
            <text x="20" y="336" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：e² の等高線　e²(e₁) = 0, e²(e₂) = 1</text>
        </svg>
    );
}

export function Fig5_1_1() {
    return (
        <svg viewBox="0 0 520 320" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="行列 A による変換：固有ベクトルは向きを変えず、一般のベクトルは向きが変わる">
            <defs>
                <marker id="L511-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="L511-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="L511-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="20" y1="192" x2="380" y2="192" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="200" y1="242" x2="200" y2="12" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="140" y1="252" x2="370" y2="22" strokeWidth="1" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="200" y1="192" x2="250" y2="142" strokeWidth="2.4" markerEnd="url(#L511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="200" y1="192" x2="350" y2="42" strokeWidth="2.0" markerEnd="url(#L511-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="200" y1="192" x2="250" y2="182" strokeWidth="2.4" markerEnd="url(#L511-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="200" y1="192" x2="310" y2="122" strokeWidth="2.0" markerEnd="url(#L511-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="140" y1="132" x2="290" y2="282" strokeWidth="1" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="200" y1="192" x2="250" y2="242" strokeWidth="2.6" markerEnd="url(#L511-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="256" y="256" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-green-600 dark:fill-green-400">u = Au</text>
            <circle cx="200" cy="192" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="244" y="136" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">v</text>
            <text x="342" y="38" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">Av = 3v</text>
            <text x="254" y="200" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">w</text>
            <text x="316" y="126" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">Aw</text>
            <text x="20" y="308" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">A = [[2, 1], [1, 2]]：v = (1, 1) は固有値 3、u = (1, −1) は固有値 1 の固有ベクトル</text>
        </svg>
    );
}

export function Fig5_6_1() {
    return (
        <svg viewBox="0 0 520 240" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ゲルシュゴリンの円板と固有値">
            <defs>
                <marker id="L561-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="20" y1="139.6" x2="508.4" y2="139.6" strokeWidth="1.2" markerEnd="url(#L561-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="213.2" y1="259.2" x2="213.2" y2="14" strokeWidth="1.2" markerEnd="url(#L561-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="397.2" cy="139.6" rx="46" ry="46" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="397.2" cy="139.6" r="3" className="fill-blue-600 dark:fill-blue-400" />
            <text x="397.2" y="156.6" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">a11</text>
            <ellipse cx="305.2" cy="139.6" rx="92" ry="92" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <circle cx="305.2" cy="139.6" r="3" className="fill-red-600 dark:fill-red-400" />
            <text x="305.2" y="156.6" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">a22</text>
            <ellipse cx="167.2" cy="139.6" rx="23" ry="23" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <circle cx="167.2" cy="139.6" r="3" className="fill-green-600 dark:fill-green-400" />
            <text x="167.2" y="156.6" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">a33</text>
            <line x1="159.5" y1="132.6" x2="159.5" y2="146.6" strokeWidth="2.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="293.2" y1="132.6" x2="293.2" y2="146.6" strokeWidth="2.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="416.9" y1="132.6" x2="416.9" y2="146.6" strokeWidth="2.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="498.4" y="157.6" fontSize="13" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">Re</text>
            <text x="221.2" y="26" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">Im</text>
            <text x="494.4" y="32" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">黒い印：固有値（円板の和集合に入る）</text>
        </svg>
    );
}

export function Fig6_2_1() {
    return (
        <svg viewBox="0 0 420 220" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="対角化の可換図式：P⁻¹AP = D">
            <defs>
                <marker id="L621-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="L621-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="L621-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="70" y="56" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Kⁿ</text>
            <text x="330" y="56" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Kⁿ</text>
            <text x="70" y="176" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Kⁿ</text>
            <text x="330" y="176" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Kⁿ</text>
            <line x1="98" y1="50" x2="302" y2="50" strokeWidth="2" markerEnd="url(#L621-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="200" y="38" fontSize="17" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">A</text>
            <line x1="98" y1="170" x2="302" y2="170" strokeWidth="2" markerEnd="url(#L621-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="200" y="192" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">D（対角行列）</text>
            <line x1="70" y1="72" x2="70" y2="146" strokeWidth="2" markerEnd="url(#L621-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="330" y1="72" x2="330" y2="146" strokeWidth="2" markerEnd="url(#L621-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="50" y="116" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">P⁻¹</text>
            <text x="355" y="116" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">P⁻¹</text>
        </svg>
    );
}

export function Fig7_2_1() {
    return (
        <svg viewBox="0 0 520 230" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ジョルダン標準形 J = J₂(3) ⊕ J₁(3) ⊕ J₁(5) と、固有値 3 の重複度">
            <rect x="40" y="36" width="88" height="88" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="128" y="124" width="44" height="44" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <rect x="172" y="168" width="44" height="44" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="62" y="64" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="106" y="64" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="150" y="64" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="194" y="64" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="62" y="108" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="106" y="108" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="150" y="108" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="194" y="108" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="62" y="152" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="106" y="152" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="150" y="152" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="194" y="152" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="62" y="196" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="106" y="196" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="150" y="196" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="194" y="196" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <path d="M 40 36 L 216 36 L 216 212 L 40 212 Z" strokeWidth="1.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="84" y="26" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">J₂(3)</text>
            <text x="150" y="26" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">J₁(3)</text>
            <text x="194" y="26" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">J₁(5)</text>
            <text x="260" y="70" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">固有値 3</text>
            <text x="260" y="94" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">代数的重複度：3（特性多項式 (t − 3)³(t − 5)）</text>
            <text x="260" y="116" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">幾何的重複度：4 − rank(J − 3I) = 4 − 2 = 2</text>
            <text x="260" y="138" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">　　　　　　＝ 固有値 3 の細胞の個数</text>
            <text x="260" y="170" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">固有値 5：代数的 1、幾何的 1</text>
        </svg>
    );
}

export function Fig8_5_1() {
    return (
        <svg viewBox="0 0 440 300" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="R² の直線 W = Span{(1, 1)} への正射影：v = (3, 1) の射影は Pv = (2, 2)">
            <defs>
                <marker id="L851-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="L851-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="L851-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="25" y1="187.6" x2="305.8" y2="187.6" strokeWidth="1.3" markerEnd="url(#L851-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="68.4" y1="274.4" x2="68.4" y2="6" strokeWidth="1.3" markerEnd="url(#L851-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="31.2" y1="224.8" x2="266.8" y2="-10.8" strokeWidth="2" strokeDasharray="6 3" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="254.4" y1="125.6" x2="192.4" y2="63.6" strokeWidth="2.2" strokeDasharray="5 3" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="68.4" y1="187.6" x2="254.4" y2="125.6" strokeWidth="2.6" markerEnd="url(#L851-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="68.4" y1="187.6" x2="192.4" y2="63.6" strokeWidth="2.6" markerEnd="url(#L851-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="68.4" cy="187.6" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="192.4" cy="63.6" r="4" className="fill-red-600 dark:fill-red-400" />
            <text x="260.4" y="129.6" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">v = (3, 1)</text>
            <text x="184.4" y="55.6" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">Pv = (2, 2)</text>
            <text x="262.8" y="-18.8" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">W</text>
            <text x="229.6" y="76" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">v − Pv = (1, −1)</text>
            <text x="340" y="70" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P = ½ [[1, 1], [1, 1]]</text>
            <text x="340" y="92" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">(v − Pv) ⟂ W</text>
        </svg>
    );
}

export function Fig9_2_1() {
    return (
        <svg viewBox="0 0 460 300" className="w-full max-w-[460px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="グラム＝シュミットの方法：v₂ から u₁ 方向の成分を引く">
            <defs>
                <marker id="L921-arrA" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-amber-600 dark:fill-amber-400" /></marker>
                <marker id="L921-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="L921-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="L921-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
                <marker id="L921-arrV" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-violet-600 dark:fill-violet-400" /></marker>
            </defs>
            <line x1="20" y1="238.4" x2="389.6" y2="238.4" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="165.2" y1="80" x2="165.2" y2="238.4" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="59.6" y1="238.4" x2="257.6" y2="238.4" strokeWidth="2.4" markerEnd="url(#L921-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="59.6" y1="238.4" x2="165.2" y2="80" strokeWidth="2.4" markerEnd="url(#L921-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="59.6" y1="238.4" x2="165.2" y2="238.4" strokeWidth="2.8" markerEnd="url(#L921-arrA)" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="165.2" y1="238.4" x2="165.2" y2="80" strokeWidth="2.6" markerEnd="url(#L921-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="59.6" y1="238.4" x2="125.6" y2="238.4" strokeWidth="3.2" markerEnd="url(#L921-arrV)" className="stroke-violet-600 dark:stroke-violet-400" />
            <line x1="59.6" y1="238.4" x2="59.6" y2="172.4" strokeWidth="3.2" markerEnd="url(#L921-arrV)" className="stroke-violet-600 dark:stroke-violet-400" />
            <circle cx="59.6" cy="238.4" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="261.6" y="256.4" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">v₁</text>
            <text x="159.2" y="74" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">v₂</text>
            <text x="112.4" y="256.4" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-amber-600 dark:fill-amber-400">(v₂, u₁)u₁</text>
            <text x="173.2" y="159.2" fontSize="13" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-green-600 dark:fill-green-400">w₂ = v₂ − (v₂, u₁)u₁</text>
            <text x="92.6" y="230.4" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-violet-600 dark:fill-violet-400">u₁</text>
            <text x="51.6" y="176.4" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-violet-600 dark:fill-violet-400">u₂</text>
        </svg>
    );
}

export function Fig11_3_1() {
    return (
        <svg viewBox="0 0 340 300" className="w-full max-w-[340px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="対称行列による単位円の像：固有ベクトルの方向に伸び縮みした楕円">
            <defs>
                <marker id="F1131-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626" /></marker>
                <marker id="F1131-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#16a34a" /></marker>
            </defs>
            <line x1="20" y1="150" x2="320" y2="150" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="170" y1="285" x2="170" y2="15" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="73.3" y1="246.7" x2="266.7" y2="53.3" strokeWidth="1" strokeDasharray="3 3" className="stroke-red-400" />
            <line x1="110.9" y1="90.9" x2="229.1" y2="209.1" strokeWidth="1" strokeDasharray="3 3" className="stroke-green-500" />
            <path d="M 208.0 150.0 L 207.9 147.5 L 207.7 145.0 L 207.3 142.6 L 206.7 140.2 L 206.0 137.8 L 205.1 135.5 L 204.1 133.2 L 202.9 131.0 L 201.6 128.9 L 200.1 126.9 L 198.6 124.9 L 196.9 123.1 L 195.1 121.4 L 193.1 119.9 L 191.1 118.4 L 189.0 117.1 L 186.8 115.9 L 184.5 114.9 L 182.2 114.0 L 179.8 113.3 L 177.4 112.7 L 175.0 112.3 L 172.5 112.1 L 170.0 112.0 L 167.5 112.1 L 165.0 112.3 L 162.6 112.7 L 160.2 113.3 L 157.8 114.0 L 155.5 114.9 L 153.2 115.9 L 151.0 117.1 L 148.9 118.4 L 146.9 119.9 L 144.9 121.4 L 143.1 123.1 L 141.4 124.9 L 139.9 126.9 L 138.4 128.9 L 137.1 131.0 L 135.9 133.2 L 134.9 135.5 L 134.0 137.8 L 133.3 140.2 L 132.7 142.6 L 132.3 145.0 L 132.1 147.5 L 132.0 150.0 L 132.1 152.5 L 132.3 155.0 L 132.7 157.4 L 133.3 159.8 L 134.0 162.2 L 134.9 164.5 L 135.9 166.8 L 137.1 169.0 L 138.4 171.1 L 139.9 173.1 L 141.4 175.1 L 143.1 176.9 L 144.9 178.6 L 146.9 180.1 L 148.9 181.6 L 151.0 182.9 L 153.2 184.1 L 155.5 185.1 L 157.8 186.0 L 160.2 186.7 L 162.6 187.3 L 165.0 187.7 L 167.5 187.9 L 170.0 188.0 L 172.5 187.9 L 175.0 187.7 L 177.4 187.3 L 179.8 186.7 L 182.2 186.0 L 184.5 185.1 L 186.8 184.1 L 189.0 182.9 L 191.1 181.6 L 193.1 180.1 L 195.1 178.6 L 196.9 176.9 L 198.6 175.1 L 200.1 173.1 L 201.6 171.1 L 202.9 169.0 L 204.1 166.8 L 205.1 164.5 L 206.0 162.2 L 206.7 159.8 L 207.3 157.4 L 207.7 155.0 L 207.9 152.5 L 208.0 150.0" strokeWidth="1.4" strokeDasharray="5 4" fill="none" className="stroke-slate-500 dark:stroke-slate-400" />
            <path d="M 246.0 112.0 L 248.3 107.1 L 250.3 102.4 L 252.0 97.9 L 253.2 93.6 L 254.2 89.6 L 254.8 85.8 L 255.0 82.3 L 254.8 79.1 L 254.3 76.2 L 253.4 73.6 L 252.2 71.3 L 250.6 69.4 L 248.7 67.8 L 246.4 66.6 L 243.8 65.7 L 240.9 65.2 L 237.7 65.0 L 234.2 65.2 L 230.4 65.8 L 226.4 66.8 L 222.1 68.0 L 217.6 69.7 L 212.9 71.7 L 208.0 74.0 L 202.9 76.6 L 197.8 79.6 L 192.4 82.9 L 187.0 86.4 L 181.6 90.2 L 176.0 94.3 L 170.5 98.6 L 164.9 103.2 L 159.4 107.9 L 153.9 112.8 L 148.5 117.9 L 143.1 123.1 L 137.9 128.5 L 132.8 133.9 L 127.9 139.4 L 123.2 144.9 L 118.6 150.5 L 114.3 156.0 L 110.2 161.6 L 106.4 167.0 L 102.9 172.4 L 99.6 177.8 L 96.6 182.9 L 94.0 188.0 L 91.7 192.9 L 89.7 197.6 L 88.0 202.1 L 86.8 206.4 L 85.8 210.4 L 85.2 214.2 L 85.0 217.7 L 85.2 220.9 L 85.7 223.8 L 86.6 226.4 L 87.8 228.7 L 89.4 230.6 L 91.3 232.2 L 93.6 233.4 L 96.2 234.3 L 99.1 234.8 L 102.3 235.0 L 105.8 234.8 L 109.6 234.2 L 113.6 233.2 L 117.9 232.0 L 122.4 230.3 L 127.1 228.3 L 132.0 226.0 L 137.1 223.4 L 142.2 220.4 L 147.6 217.1 L 153.0 213.6 L 158.4 209.8 L 164.0 205.7 L 169.5 201.4 L 175.1 196.8 L 180.6 192.1 L 186.1 187.2 L 191.5 182.1 L 196.9 176.9 L 202.1 171.5 L 207.2 166.1 L 212.1 160.6 L 216.8 155.1 L 221.4 149.5 L 225.7 144.0 L 229.8 138.4 L 233.6 133.0 L 237.1 127.6 L 240.4 122.2 L 243.4 117.1 L 246.0 112.0" strokeWidth="1.8" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="170" y1="150" x2="250.6" y2="69.4" strokeWidth="2.2" className="stroke-red-600" markerEnd="url(#F1131-r)" />
            <line x1="170" y1="150" x2="196.9" y2="176.9" strokeWidth="2.2" className="stroke-green-600" markerEnd="url(#F1131-g)" />
            <text x="263.1" y="74.0" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600">Av₁ = 3v₁</text>
            <text x="202.6" y="184.5" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600">Av₂ = v₂</text>
            <text x="147.2" y="201.3" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-slate-500">単位円</text>
            <text x="82.6" y="210.8" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-blue-600">単位円の像</text>
            <text x="318.2" y="145.4" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x</text>
            <text x="173.8" y="18.9" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">y</text>
        </svg>
    );
}

export function Fig12_2_1() {
    return (
        <svg viewBox="0 0 600 190" className="w-full max-w-[600px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="二次形式の定値性：等高線 q = c の形">
            <defs>
                <clipPath id="L1221-cl20"><rect x="20" y="14" width="170" height="136" /></clipPath>
                <clipPath id="L1221-cl215"><rect x="215" y="14" width="170" height="136" /></clipPath>
                <clipPath id="L1221-cl410"><rect x="410" y="14" width="170" height="136" /></clipPath>
            </defs>
            <line x1="20" y1="82" x2="190" y2="82" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="105" y1="150" x2="105" y2="14" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <path d="M 127.5 82 L 127.5 80.3 L 127.3 78.6 L 126.9 76.9 L 126.4 75.3 L 125.8 73.7 L 125.1 72.2 L 124.2 70.7 L 123.2 69.3 L 122.1 67.9 L 120.9 66.7 L 119.6 65.5 L 118.2 64.5 L 116.8 63.6 L 115.2 62.7 L 113.6 62 L 112 61.4 L 110.3 61 L 108.5 60.6 L 106.8 60.4 L 105 60.4 L 103.2 60.4 L 101.5 60.6 L 99.7 61 L 98 61.4 L 96.4 62 L 94.8 62.7 L 93.2 63.6 L 91.8 64.5 L 90.4 65.5 L 89.1 66.7 L 87.9 67.9 L 86.8 69.3 L 85.8 70.7 L 84.9 72.2 L 84.2 73.7 L 83.6 75.3 L 83.1 76.9 L 82.7 78.6 L 82.5 80.3 L 82.5 82 L 82.5 83.7 L 82.7 85.4 L 83.1 87.1 L 83.6 88.7 L 84.2 90.3 L 84.9 91.8 L 85.8 93.3 L 86.8 94.7 L 87.9 96.1 L 89.1 97.3 L 90.4 98.5 L 91.8 99.5 L 93.2 100.4 L 94.8 101.3 L 96.4 102 L 98 102.6 L 99.7 103 L 101.5 103.4 L 103.2 103.6 L 105 103.6 L 106.8 103.6 L 108.5 103.4 L 110.3 103 L 112 102.6 L 113.6 102 L 115.2 101.3 L 116.8 100.4 L 118.2 99.5 L 119.6 98.5 L 120.9 97.3 L 122.1 96.1 L 123.2 94.7 L 124.2 93.3 L 125.1 91.8 L 125.8 90.3 L 126.4 88.7 L 126.9 87.1 L 127.3 85.4 L 127.5 83.7 L 127.5 82" strokeWidth="1.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 136.9 82 L 136.8 79.6 L 136.5 77.2 L 136 74.9 L 135.3 72.5 L 134.4 70.3 L 133.4 68.1 L 132.2 66 L 130.8 64 L 129.2 62.1 L 127.5 60.4 L 125.7 58.7 L 123.7 57.2 L 121.7 55.9 L 119.5 54.7 L 117.2 53.7 L 114.8 52.9 L 112.4 52.2 L 110 51.8 L 107.5 51.5 L 105 51.4 L 102.5 51.5 L 100 51.8 L 97.6 52.2 L 95.2 52.9 L 92.8 53.7 L 90.5 54.7 L 88.3 55.9 L 86.3 57.2 L 84.3 58.7 L 82.5 60.4 L 80.8 62.1 L 79.2 64 L 77.8 66 L 76.6 68.1 L 75.6 70.3 L 74.7 72.5 L 74 74.9 L 73.5 77.2 L 73.2 79.6 L 73.1 82 L 73.2 84.4 L 73.5 86.8 L 74 89.1 L 74.7 91.5 L 75.6 93.7 L 76.6 95.9 L 77.8 98 L 79.2 100 L 80.8 101.9 L 82.5 103.6 L 84.3 105.3 L 86.3 106.8 L 88.3 108.1 L 90.5 109.3 L 92.8 110.3 L 95.2 111.1 L 97.6 111.8 L 100 112.2 L 102.5 112.5 L 105 112.6 L 107.5 112.5 L 110 112.2 L 112.4 111.8 L 114.8 111.1 L 117.2 110.3 L 119.5 109.3 L 121.7 108.1 L 123.7 106.8 L 125.7 105.3 L 127.5 103.6 L 129.2 101.9 L 130.8 100 L 132.2 98 L 133.4 95.9 L 134.4 93.7 L 135.3 91.5 L 136 89.1 L 136.5 86.8 L 136.8 84.4 L 136.9 82" strokeWidth="1.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 147.8 82 L 147.6 78.8 L 147.2 75.6 L 146.6 72.4 L 145.7 69.3 L 144.5 66.3 L 143.1 63.4 L 141.5 60.5 L 139.6 57.9 L 137.5 55.3 L 135.2 53 L 132.8 50.8 L 130.1 48.8 L 127.3 47 L 124.4 45.4 L 121.4 44.1 L 118.2 43 L 115 42.1 L 111.7 41.5 L 108.4 41.1 L 105 40.9 L 101.6 41.1 L 98.3 41.5 L 95 42.1 L 91.8 43 L 88.6 44.1 L 85.6 45.4 L 82.7 47 L 79.9 48.8 L 77.2 50.8 L 74.8 53 L 72.5 55.3 L 70.4 57.9 L 68.5 60.5 L 66.9 63.4 L 65.5 66.3 L 64.3 69.3 L 63.4 72.4 L 62.8 75.6 L 62.4 78.8 L 62.2 82 L 62.4 85.2 L 62.8 88.4 L 63.4 91.6 L 64.3 94.7 L 65.5 97.7 L 66.9 100.6 L 68.5 103.5 L 70.4 106.1 L 72.5 108.7 L 74.8 111 L 77.2 113.2 L 79.9 115.2 L 82.7 117 L 85.6 118.6 L 88.6 119.9 L 91.8 121 L 95 121.9 L 98.3 122.5 L 101.6 122.9 L 105 123.1 L 108.4 122.9 L 111.7 122.5 L 115 121.9 L 118.2 121 L 121.4 119.9 L 124.4 118.6 L 127.3 117 L 130.1 115.2 L 132.8 113.2 L 135.2 111 L 137.5 108.7 L 139.6 106.1 L 141.5 103.5 L 143.1 100.6 L 144.5 97.7 L 145.7 94.7 L 146.6 91.6 L 147.2 88.4 L 147.6 85.2 L 147.8 82" strokeWidth="1.6" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="105" cy="82" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="105" y="178" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">正定値 x² + y²（円）</text>
            <line x1="215" y1="82" x2="385" y2="82" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="300" y1="150" x2="300" y2="14" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <path d="M 616.3 384.9 L 591.1 360.6 L 567.9 338.3 L 546.5 317.7 L 526.9 298.8 L 508.9 281.3 L 492.3 265.3 L 477 250.5 L 463 237 L 450.1 224.4 L 438.2 212.9 L 427.3 202.3 L 417.3 192.5 L 408.1 183.5 L 399.7 175.2 L 391.9 167.5 L 384.8 160.5 L 378.3 154 L 372.3 147.9 L 366.8 142.4 L 361.8 137.2 L 357.2 132.5 L 353 128.1 L 349.2 124 L 345.7 120.2 L 342.6 116.7 L 339.7 113.4 L 337.1 110.3 L 334.8 107.4 L 332.7 104.7 L 330.8 102.2 L 329.2 99.8 L 327.7 97.5 L 326.5 95.3 L 325.4 93.3 L 324.5 91.3 L 323.8 89.3 L 323.2 87.5 L 322.9 85.6 L 322.6 83.8 L 322.5 82 L 322.6 80.2 L 322.9 78.4 L 323.2 76.5 L 323.8 74.7 L 324.5 72.7 L 325.4 70.7 L 326.5 68.7 L 327.7 66.5 L 329.2 64.2 L 330.8 61.8 L 332.7 59.3 L 334.8 56.6 L 337.1 53.7 L 339.7 50.6 L 342.6 47.3 L 345.7 43.8 L 349.2 40 L 353 35.9 L 357.2 31.5 L 361.8 26.8 L 366.8 21.6 L 372.3 16.1 L 378.3 10 L 384.8 3.5 L 391.9 -3.5 L 399.7 -11.2 L 408.1 -19.5 L 417.3 -28.5 L 427.3 -38.3 L 438.2 -48.9 L 450.1 -60.4 L 463 -73 L 477 -86.5 L 492.3 -101.3 L 508.9 -117.3 L 526.9 -134.8 L 546.5 -153.7 L 567.9 -174.3 L 591.1 -196.6 L 616.3 -220.9" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M -15.5 -221.7 L 9.8 -197.4 L 33.1 -175.2 L 54.5 -154.7 L 74.2 -135.8 L 92.4 -118.5 L 109.1 -102.6 L 124.4 -87.9 L 138.6 -74.5 L 151.6 -62.1 L 163.6 -50.7 L 174.7 -40.2 L 184.9 -30.6 L 194.3 -21.8 L 202.9 -13.7 L 210.9 -6.2 L 218.3 0.6 L 225 6.9 L 231.3 12.6 L 237.1 17.9 L 242.5 22.7 L 247.4 27.1 L 252 31.1 L 256.3 34.8 L 260.2 38.1 L 263.9 41.1 L 267.3 43.9 L 270.5 46.4 L 273.5 48.6 L 276.3 50.6 L 279 52.4 L 281.5 54 L 283.8 55.4 L 286.1 56.6 L 288.3 57.6 L 290.3 58.5 L 292.3 59.1 L 294.3 59.7 L 296.2 60.1 L 298.1 60.3 L 300 60.4 L 301.9 60.3 L 303.8 60.1 L 305.7 59.7 L 307.7 59.1 L 309.7 58.5 L 311.7 57.6 L 313.9 56.6 L 316.2 55.4 L 318.5 54 L 321 52.4 L 323.7 50.6 L 326.5 48.6 L 329.5 46.4 L 332.7 43.9 L 336.1 41.1 L 339.8 38.1 L 343.7 34.8 L 348 31.1 L 352.6 27.1 L 357.5 22.7 L 362.9 17.9 L 368.7 12.6 L 375 6.9 L 381.7 0.6 L 389.1 -6.2 L 397.1 -13.7 L 405.7 -21.8 L 415.1 -30.6 L 425.3 -40.2 L 436.4 -50.7 L 448.4 -62.1 L 461.4 -74.5 L 475.6 -87.9 L 490.9 -102.6 L 507.6 -118.5 L 525.8 -135.8 L 545.5 -154.7 L 566.9 -175.2 L 590.2 -197.4 L 615.5 -221.7" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M -16.3 384.9 L 8.9 360.6 L 32.1 338.3 L 53.5 317.7 L 73.1 298.8 L 91.1 281.3 L 107.7 265.3 L 123 250.5 L 137 237 L 149.9 224.4 L 161.8 212.9 L 172.7 202.3 L 182.7 192.5 L 191.9 183.5 L 200.3 175.2 L 208.1 167.5 L 215.2 160.5 L 221.7 154 L 227.7 147.9 L 233.2 142.4 L 238.2 137.2 L 242.8 132.5 L 247 128.1 L 250.8 124 L 254.3 120.2 L 257.4 116.7 L 260.3 113.4 L 262.9 110.3 L 265.2 107.4 L 267.3 104.7 L 269.2 102.2 L 270.8 99.8 L 272.3 97.5 L 273.5 95.3 L 274.6 93.3 L 275.5 91.3 L 276.2 89.3 L 276.8 87.5 L 277.1 85.6 L 277.4 83.8 L 277.5 82 L 277.4 80.2 L 277.1 78.4 L 276.8 76.5 L 276.2 74.7 L 275.5 72.7 L 274.6 70.7 L 273.5 68.7 L 272.3 66.5 L 270.8 64.2 L 269.2 61.8 L 267.3 59.3 L 265.2 56.6 L 262.9 53.7 L 260.3 50.6 L 257.4 47.3 L 254.3 43.8 L 250.8 40 L 247 35.9 L 242.8 31.5 L 238.2 26.8 L 233.2 21.6 L 227.7 16.1 L 221.7 10 L 215.2 3.5 L 208.1 -3.5 L 200.3 -11.2 L 191.9 -19.5 L 182.7 -28.5 L 172.7 -38.3 L 161.8 -48.9 L 149.9 -60.4 L 137 -73 L 123 -86.5 L 107.7 -101.3 L 91.1 -117.3 L 73.1 -134.8 L 53.5 -153.7 L 32.1 -174.3 L 8.9 -196.6 L -16.3 -220.9" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M -15.5 385.7 L 9.8 361.4 L 33.1 339.2 L 54.5 318.7 L 74.2 299.8 L 92.4 282.5 L 109.1 266.6 L 124.4 251.9 L 138.6 238.5 L 151.6 226.1 L 163.6 214.7 L 174.7 204.2 L 184.9 194.6 L 194.3 185.8 L 202.9 177.7 L 210.9 170.2 L 218.3 163.4 L 225 157.1 L 231.3 151.4 L 237.1 146.1 L 242.5 141.3 L 247.4 136.9 L 252 132.9 L 256.3 129.2 L 260.2 125.9 L 263.9 122.9 L 267.3 120.1 L 270.5 117.6 L 273.5 115.4 L 276.3 113.4 L 279 111.6 L 281.5 110 L 283.8 108.6 L 286.1 107.4 L 288.3 106.4 L 290.3 105.5 L 292.3 104.9 L 294.3 104.3 L 296.2 103.9 L 298.1 103.7 L 300 103.6 L 301.9 103.7 L 303.8 103.9 L 305.7 104.3 L 307.7 104.9 L 309.7 105.5 L 311.7 106.4 L 313.9 107.4 L 316.2 108.6 L 318.5 110 L 321 111.6 L 323.7 113.4 L 326.5 115.4 L 329.5 117.6 L 332.7 120.1 L 336.1 122.9 L 339.8 125.9 L 343.7 129.2 L 348 132.9 L 352.6 136.9 L 357.5 141.3 L 362.9 146.1 L 368.7 151.4 L 375 157.1 L 381.7 163.4 L 389.1 170.2 L 397.1 177.7 L 405.7 185.8 L 415.1 194.6 L 425.3 204.2 L 436.4 214.7 L 448.4 226.1 L 461.4 238.5 L 475.6 251.9 L 490.9 266.6 L 507.6 282.5 L 525.8 299.8 L 545.5 318.7 L 566.9 339.2 L 590.2 361.4 L 615.5 385.7" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 747.3 510.3 L 711.7 476 L 678.8 444.4 L 648.7 415.3 L 620.9 388.5 L 595.4 363.9 L 571.9 341.2 L 550.3 320.4 L 530.5 301.1 L 512.2 283.4 L 495.5 267.1 L 480.1 252.1 L 465.9 238.3 L 452.9 225.5 L 440.9 213.8 L 430 203 L 419.9 193 L 410.7 183.8 L 402.2 175.3 L 394.5 167.4 L 387.4 160.1 L 380.9 153.4 L 375 147.2 L 369.6 141.4 L 364.7 136 L 360.2 131 L 356.1 126.4 L 352.5 122 L 349.2 118 L 346.2 114.1 L 343.6 110.6 L 341.3 107.2 L 339.2 103.9 L 337.5 100.9 L 335.9 97.9 L 334.7 95.1 L 333.7 92.4 L 332.9 89.7 L 332.3 87.1 L 332 84.6 L 331.9 82 L 332 79.4 L 332.3 76.9 L 332.9 74.3 L 333.7 71.6 L 334.7 68.9 L 335.9 66.1 L 337.5 63.1 L 339.2 60.1 L 341.3 56.8 L 343.6 53.4 L 346.2 49.9 L 349.2 46 L 352.5 42 L 356.1 37.6 L 360.2 33 L 364.7 28 L 369.6 22.6 L 375 16.8 L 380.9 10.6 L 387.4 3.9 L 394.5 -3.4 L 402.2 -11.3 L 410.7 -19.8 L 419.9 -29 L 430 -39 L 440.9 -49.8 L 452.9 -61.5 L 465.9 -74.3 L 480.1 -88.1 L 495.5 -103.1 L 512.2 -119.4 L 530.5 -137.1 L 550.3 -156.4 L 571.9 -177.2 L 595.4 -199.9 L 620.9 -224.5 L 648.7 -251.3 L 678.8 -280.4 L 711.7 -312 L 747.3 -346.3" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M -146.2 -347.4 L -110.4 -313.2 L -77.5 -281.7 L -47.2 -252.7 L -19.3 -226.1 L 6.3 -201.6 L 30 -179 L 51.7 -158.3 L 71.7 -139.3 L 90.2 -121.7 L 107.1 -105.6 L 122.8 -90.9 L 137.2 -77.3 L 150.5 -64.8 L 162.7 -53.3 L 174 -42.8 L 184.4 -33.1 L 194 -24.3 L 202.9 -16.1 L 211.1 -8.7 L 218.6 -1.9 L 225.6 4.3 L 232.1 10 L 238.1 15.2 L 243.7 19.9 L 248.9 24.2 L 253.8 28.1 L 258.3 31.6 L 262.5 34.8 L 266.5 37.6 L 270.3 40.1 L 273.8 42.4 L 277.1 44.3 L 280.3 46 L 283.4 47.5 L 286.3 48.7 L 289.2 49.7 L 291.9 50.4 L 294.7 51 L 297.3 51.3 L 300 51.4 L 302.7 51.3 L 305.3 51 L 308.1 50.4 L 310.8 49.7 L 313.7 48.7 L 316.6 47.5 L 319.7 46 L 322.9 44.3 L 326.2 42.4 L 329.7 40.1 L 333.5 37.6 L 337.5 34.8 L 341.7 31.6 L 346.2 28.1 L 351.1 24.2 L 356.3 19.9 L 361.9 15.2 L 367.9 10 L 374.4 4.3 L 381.4 -1.9 L 388.9 -8.7 L 397.1 -16.1 L 406 -24.3 L 415.6 -33.1 L 426 -42.8 L 437.3 -53.3 L 449.5 -64.8 L 462.8 -77.3 L 477.2 -90.9 L 492.9 -105.6 L 509.8 -121.7 L 528.3 -139.3 L 548.3 -158.3 L 570 -179 L 593.7 -201.6 L 619.3 -226.1 L 647.2 -252.7 L 677.5 -281.7 L 710.4 -313.2 L 746.2 -347.4" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M -147.3 510.3 L -111.7 476 L -78.8 444.4 L -48.7 415.3 L -20.9 388.5 L 4.6 363.9 L 28.1 341.2 L 49.7 320.4 L 69.5 301.1 L 87.8 283.4 L 104.5 267.1 L 119.9 252.1 L 134.1 238.3 L 147.1 225.5 L 159.1 213.8 L 170 203 L 180.1 193 L 189.3 183.8 L 197.8 175.3 L 205.5 167.4 L 212.6 160.1 L 219.1 153.4 L 225 147.2 L 230.4 141.4 L 235.3 136 L 239.8 131 L 243.9 126.4 L 247.5 122 L 250.8 118 L 253.8 114.1 L 256.4 110.6 L 258.7 107.2 L 260.8 103.9 L 262.5 100.9 L 264.1 97.9 L 265.3 95.1 L 266.3 92.4 L 267.1 89.7 L 267.7 87.1 L 268 84.6 L 268.1 82 L 268 79.4 L 267.7 76.9 L 267.1 74.3 L 266.3 71.6 L 265.3 68.9 L 264.1 66.1 L 262.5 63.1 L 260.8 60.1 L 258.7 56.8 L 256.4 53.4 L 253.8 49.9 L 250.8 46 L 247.5 42 L 243.9 37.6 L 239.8 33 L 235.3 28 L 230.4 22.6 L 225 16.8 L 219.1 10.6 L 212.6 3.9 L 205.5 -3.4 L 197.8 -11.3 L 189.3 -19.8 L 180.1 -29 L 170 -39 L 159.1 -49.8 L 147.1 -61.5 L 134.1 -74.3 L 119.9 -88.1 L 104.5 -103.1 L 87.8 -119.4 L 69.5 -137.1 L 49.7 -156.4 L 28.1 -177.2 L 4.6 -199.9 L -20.9 -224.5 L -48.7 -251.3 L -78.8 -280.4 L -111.7 -312 L -147.3 -346.3" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M -146.2 511.4 L -110.4 477.2 L -77.5 445.7 L -47.2 416.7 L -19.3 390.1 L 6.3 365.6 L 30 343 L 51.7 322.3 L 71.7 303.3 L 90.2 285.7 L 107.1 269.6 L 122.8 254.9 L 137.2 241.3 L 150.5 228.8 L 162.7 217.3 L 174 206.8 L 184.4 197.1 L 194 188.3 L 202.9 180.1 L 211.1 172.7 L 218.6 165.9 L 225.6 159.7 L 232.1 154 L 238.1 148.8 L 243.7 144.1 L 248.9 139.8 L 253.8 135.9 L 258.3 132.4 L 262.5 129.2 L 266.5 126.4 L 270.3 123.9 L 273.8 121.6 L 277.1 119.7 L 280.3 118 L 283.4 116.5 L 286.3 115.3 L 289.2 114.3 L 291.9 113.6 L 294.7 113 L 297.3 112.7 L 300 112.6 L 302.7 112.7 L 305.3 113 L 308.1 113.6 L 310.8 114.3 L 313.7 115.3 L 316.6 116.5 L 319.7 118 L 322.9 119.7 L 326.2 121.6 L 329.7 123.9 L 333.5 126.4 L 337.5 129.2 L 341.7 132.4 L 346.2 135.9 L 351.1 139.8 L 356.3 144.1 L 361.9 148.8 L 367.9 154 L 374.4 159.7 L 381.4 165.9 L 388.9 172.7 L 397.1 180.1 L 406 188.3 L 415.6 197.1 L 426 206.8 L 437.3 217.3 L 449.5 228.8 L 462.8 241.3 L 477.2 254.9 L 492.9 269.6 L 509.8 285.7 L 528.3 303.3 L 548.3 322.3 L 570 343 L 593.7 365.6 L 619.3 390.1 L 647.2 416.7 L 677.5 445.7 L 710.4 477.2 L 746.2 511.4" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 900.1 656.7 L 852.3 610.6 L 808.3 568.2 L 767.8 529.2 L 730.5 493.3 L 696.3 460.2 L 664.8 429.8 L 635.8 401.8 L 609.2 376 L 584.7 352.3 L 562.2 330.4 L 541.6 310.2 L 522.6 291.7 L 505.1 274.6 L 489.1 258.8 L 474.4 244.3 L 460.9 230.9 L 448.5 218.5 L 437.2 207.1 L 426.8 196.6 L 417.2 186.8 L 408.5 177.8 L 400.6 169.4 L 393.4 161.7 L 386.8 154.5 L 380.8 147.8 L 375.3 141.5 L 370.4 135.7 L 366 130.2 L 362 125.1 L 358.5 120.3 L 355.4 115.8 L 352.6 111.4 L 350.2 107.3 L 348.2 103.4 L 346.5 99.6 L 345.2 95.9 L 344.1 92.4 L 343.4 88.9 L 342.9 85.4 L 342.8 82 L 342.9 78.6 L 343.4 75.1 L 344.1 71.6 L 345.2 68.1 L 346.5 64.4 L 348.2 60.6 L 350.2 56.7 L 352.6 52.6 L 355.4 48.2 L 358.5 43.7 L 362 38.9 L 366 33.8 L 370.4 28.3 L 375.3 22.5 L 380.8 16.2 L 386.8 9.5 L 393.4 2.3 L 400.6 -5.4 L 408.5 -13.8 L 417.2 -22.8 L 426.8 -32.6 L 437.2 -43.1 L 448.5 -54.5 L 460.9 -66.9 L 474.4 -80.3 L 489.1 -94.8 L 505.1 -110.6 L 522.6 -127.7 L 541.6 -146.2 L 562.2 -166.4 L 584.7 -188.3 L 609.2 -212 L 635.8 -237.8 L 664.8 -265.8 L 696.3 -296.2 L 730.5 -329.3 L 767.8 -365.2 L 808.3 -404.2 L 852.3 -446.6 L 900.1 -492.7" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M -298.6 -494.1 L -250.6 -448.2 L -206.5 -405.9 L -165.8 -367.1 L -128.4 -331.3 L -94 -298.4 L -62.3 -268.2 L -33.1 -240.4 L -6.2 -214.9 L 18.5 -191.4 L 41.3 -169.8 L 62.2 -149.9 L 81.6 -131.7 L 99.4 -114.9 L 115.8 -99.5 L 130.9 -85.4 L 144.9 -72.5 L 157.8 -60.6 L 169.7 -49.7 L 180.7 -39.7 L 190.8 -30.6 L 200.2 -22.2 L 208.9 -14.6 L 217 -7.6 L 224.5 -1.3 L 231.5 4.5 L 238 9.7 L 244.1 14.4 L 249.7 18.7 L 255.1 22.5 L 260.1 25.8 L 264.8 28.8 L 269.3 31.5 L 273.6 33.8 L 277.7 35.7 L 281.7 37.3 L 285.5 38.6 L 289.2 39.7 L 292.8 40.4 L 296.4 40.8 L 300 40.9 L 303.6 40.8 L 307.2 40.4 L 310.8 39.7 L 314.5 38.6 L 318.3 37.3 L 322.3 35.7 L 326.4 33.8 L 330.7 31.5 L 335.2 28.8 L 339.9 25.8 L 344.9 22.5 L 350.3 18.7 L 355.9 14.4 L 362 9.7 L 368.5 4.5 L 375.5 -1.3 L 383 -7.6 L 391.1 -14.6 L 399.8 -22.2 L 409.2 -30.6 L 419.3 -39.7 L 430.3 -49.7 L 442.2 -60.6 L 455.1 -72.5 L 469.1 -85.4 L 484.2 -99.5 L 500.6 -114.9 L 518.4 -131.7 L 537.8 -149.9 L 558.7 -169.8 L 581.5 -191.4 L 606.2 -214.9 L 633.1 -240.4 L 662.3 -268.2 L 694 -298.4 L 728.4 -331.3 L 765.8 -367.1 L 806.5 -405.9 L 850.6 -448.2 L 898.6 -494.1" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M -300.1 656.7 L -252.3 610.6 L -208.3 568.2 L -167.8 529.2 L -130.5 493.3 L -96.3 460.2 L -64.8 429.8 L -35.8 401.8 L -9.2 376 L 15.3 352.3 L 37.8 330.4 L 58.4 310.2 L 77.4 291.7 L 94.9 274.6 L 110.9 258.8 L 125.6 244.3 L 139.1 230.9 L 151.5 218.5 L 162.8 207.1 L 173.2 196.6 L 182.8 186.8 L 191.5 177.8 L 199.4 169.4 L 206.6 161.7 L 213.2 154.5 L 219.2 147.8 L 224.7 141.5 L 229.6 135.7 L 234 130.2 L 238 125.1 L 241.5 120.3 L 244.6 115.8 L 247.4 111.4 L 249.8 107.3 L 251.8 103.4 L 253.5 99.6 L 254.8 95.9 L 255.9 92.4 L 256.6 88.9 L 257.1 85.4 L 257.2 82 L 257.1 78.6 L 256.6 75.1 L 255.9 71.6 L 254.8 68.1 L 253.5 64.4 L 251.8 60.6 L 249.8 56.7 L 247.4 52.6 L 244.6 48.2 L 241.5 43.7 L 238 38.9 L 234 33.8 L 229.6 28.3 L 224.7 22.5 L 219.2 16.2 L 213.2 9.5 L 206.6 2.3 L 199.4 -5.4 L 191.5 -13.8 L 182.8 -22.8 L 173.2 -32.6 L 162.8 -43.1 L 151.5 -54.5 L 139.1 -66.9 L 125.6 -80.3 L 110.9 -94.8 L 94.9 -110.6 L 77.4 -127.7 L 58.4 -146.2 L 37.8 -166.4 L 15.3 -188.3 L -9.2 -212 L -35.8 -237.8 L -64.8 -265.8 L -96.3 -296.2 L -130.5 -329.3 L -167.8 -365.2 L -208.3 -404.2 L -252.3 -446.6 L -300.1 -492.7" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M -298.6 658.1 L -250.6 612.2 L -206.5 569.9 L -165.8 531.1 L -128.4 495.3 L -94 462.4 L -62.3 432.2 L -33.1 404.4 L -6.2 378.9 L 18.5 355.4 L 41.3 333.8 L 62.2 313.9 L 81.6 295.7 L 99.4 278.9 L 115.8 263.5 L 130.9 249.4 L 144.9 236.5 L 157.8 224.6 L 169.7 213.7 L 180.7 203.7 L 190.8 194.6 L 200.2 186.2 L 208.9 178.6 L 217 171.6 L 224.5 165.3 L 231.5 159.5 L 238 154.3 L 244.1 149.6 L 249.7 145.3 L 255.1 141.5 L 260.1 138.2 L 264.8 135.2 L 269.3 132.5 L 273.6 130.2 L 277.7 128.3 L 281.7 126.7 L 285.5 125.4 L 289.2 124.3 L 292.8 123.6 L 296.4 123.2 L 300 123.1 L 303.6 123.2 L 307.2 123.6 L 310.8 124.3 L 314.5 125.4 L 318.3 126.7 L 322.3 128.3 L 326.4 130.2 L 330.7 132.5 L 335.2 135.2 L 339.9 138.2 L 344.9 141.5 L 350.3 145.3 L 355.9 149.6 L 362 154.3 L 368.5 159.5 L 375.5 165.3 L 383 171.6 L 391.1 178.6 L 399.8 186.2 L 409.2 194.6 L 419.3 203.7 L 430.3 213.7 L 442.2 224.6 L 455.1 236.5 L 469.1 249.4 L 484.2 263.5 L 500.6 278.9 L 518.4 295.7 L 537.8 313.9 L 558.7 333.8 L 581.5 355.4 L 606.2 378.9 L 633.1 404.4 L 662.3 432.2 L 694 462.4 L 728.4 495.3 L 765.8 531.1 L 806.5 569.9 L 850.6 612.2 L 898.6 658.1" strokeWidth="1.6" fill="none" clipPath="url(#L1221-cl215)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="300" cy="82" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="300" y="178" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">不定値 x² − y²（双曲線）</text>
            <line x1="410" y1="82" x2="580" y2="82" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="495" y1="150" x2="495" y2="14" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="515" y1="150" x2="515" y2="14" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="475" y1="150" x2="475" y2="14" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="523.3" y1="150" x2="523.3" y2="14" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="466.7" y1="150" x2="466.7" y2="14" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="533" y1="150" x2="533" y2="14" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="457" y1="150" x2="457" y2="14" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="495" cy="82" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <text x="495" y="178" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">半正定値 x²（平行な直線）</text>
        </svg>
    );
}

export function Fig14_2_1() {
    return (
        <svg viewBox="0 0 560 260" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="A = [[1, 1], [0, 1]] の特異値分解：単位円は、半軸 σ₁u₁, σ₂u₂ の楕円に移る">
            <defs>
                <marker id="L1421-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="L1421-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="L1421-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="16" y1="132" x2="262.4" y2="132" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="139.2" y1="244" x2="139.2" y2="20" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <path d="M 195.2 132 L 195.1 128.1 L 194.7 124.2 L 194 120.4 L 193 116.6 L 191.8 112.8 L 190.4 109.2 L 188.6 105.7 L 186.7 102.3 L 184.5 99.1 L 182.1 96 L 179.5 93.1 L 176.7 90.4 L 173.7 87.9 L 170.5 85.6 L 167.2 83.5 L 163.7 81.7 L 160.2 80.1 L 156.5 78.7 L 152.7 77.7 L 148.9 76.9 L 145.1 76.3 L 141.2 76 L 137.2 76 L 133.3 76.3 L 129.5 76.9 L 125.7 77.7 L 121.9 78.7 L 118.2 80.1 L 114.7 81.7 L 111.2 83.5 L 107.9 85.6 L 104.7 87.9 L 101.7 90.4 L 98.9 93.1 L 96.3 96 L 93.9 99.1 L 91.7 102.3 L 89.8 105.7 L 88 109.2 L 86.6 112.8 L 85.4 116.6 L 84.4 120.4 L 83.7 124.2 L 83.3 128.1 L 83.2 132 L 83.3 135.9 L 83.7 139.8 L 84.4 143.6 L 85.4 147.4 L 86.6 151.2 L 88 154.8 L 89.8 158.3 L 91.7 161.7 L 93.9 164.9 L 96.3 168 L 98.9 170.9 L 101.7 173.6 L 104.7 176.1 L 107.9 178.4 L 111.2 180.5 L 114.7 182.3 L 118.2 183.9 L 121.9 185.3 L 125.7 186.3 L 129.5 187.1 L 133.3 187.7 L 137.2 188 L 141.2 188 L 145.1 187.7 L 148.9 187.1 L 152.7 186.3 L 156.5 185.3 L 160.2 183.9 L 163.7 182.3 L 167.2 180.5 L 170.5 178.4 L 173.7 176.1 L 176.7 173.6 L 179.5 170.9 L 182.1 168 L 184.5 164.9 L 186.7 161.7 L 188.6 158.3 L 190.4 154.8 L 191.8 151.2 L 193 147.4 L 194 143.6 L 194.7 139.8 L 195.1 135.9 L 195.2 132" strokeWidth="1.6" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="139.2" y1="132" x2="168.6" y2="84.4" strokeWidth="2.6" markerEnd="url(#L1421-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="139.2" y1="132" x2="91.6" y2="102.6" strokeWidth="2.6" markerEnd="url(#L1421-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="174.6" y="98.4" fontSize="15" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">v₁</text>
            <text x="85.6" y="98.6" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">v₂</text>
            <text x="139.2" y="250" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">単位円と右特異ベクトル</text>
            <circle cx="139.2" cy="132" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="306" y1="132" x2="552.4" y2="132" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="429.2" y1="244" x2="429.2" y2="20" strokeWidth="1" className="stroke-slate-300 dark:stroke-slate-600" />
            <path d="M 485.2 132 L 489 128.1 L 492.4 124.2 L 495.6 120.4 L 498.5 116.6 L 501 112.8 L 503.1 109.2 L 504.9 105.7 L 506.4 102.3 L 507.4 99.1 L 508.1 96 L 508.4 93.1 L 508.3 90.4 L 507.8 87.9 L 506.9 85.6 L 505.7 83.5 L 504.1 81.7 L 502.1 80.1 L 499.8 78.7 L 497.1 77.7 L 494.1 76.9 L 490.7 76.3 L 487.1 76 L 483.2 76 L 479 76.3 L 474.6 76.9 L 470 77.7 L 465.2 78.7 L 460.1 80.1 L 455 81.7 L 449.7 83.5 L 444.3 85.6 L 438.9 87.9 L 433.3 90.4 L 427.8 93.1 L 422.3 96 L 416.8 99.1 L 411.4 102.3 L 406 105.7 L 400.8 109.2 L 395.7 112.8 L 390.8 116.6 L 386.1 120.4 L 381.5 124.2 L 377.2 128.1 L 373.2 132 L 369.4 135.9 L 366 139.8 L 362.8 143.6 L 359.9 147.4 L 357.4 151.2 L 355.3 154.8 L 353.5 158.3 L 352 161.7 L 351 164.9 L 350.3 168 L 350 170.9 L 350.1 173.6 L 350.6 176.1 L 351.5 178.4 L 352.7 180.5 L 354.3 182.3 L 356.3 183.9 L 358.6 185.3 L 361.3 186.3 L 364.3 187.1 L 367.7 187.7 L 371.3 188 L 375.2 188 L 379.4 187.7 L 383.8 187.1 L 388.4 186.3 L 393.2 185.3 L 398.3 183.9 L 403.4 182.3 L 408.7 180.5 L 414.1 178.4 L 419.5 176.1 L 425.1 173.6 L 430.6 170.9 L 436.1 168 L 441.6 164.9 L 447 161.7 L 452.4 158.3 L 457.6 154.8 L 462.7 151.2 L 467.6 147.4 L 472.3 143.6 L 476.9 139.8 L 481.2 135.9 L 485.2 132" strokeWidth="1.8" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="429.2" y1="132" x2="506.3" y2="84.4" strokeWidth="2.6" markerEnd="url(#L1421-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="429.2" y1="132" x2="411" y2="102.6" strokeWidth="2.6" markerEnd="url(#L1421-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="512.3" y="82.4" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-blue-600 dark:fill-blue-400">σ₁u₁</text>
            <text x="405" y="98.6" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" fontWeight="bold" className="fill-red-600 dark:fill-red-400">σ₂u₂</text>
            <text x="429.2" y="250" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">像の楕円：σ₁ = (1 + √5)/2、σ₂ = (√5 − 1)/2</text>
            <circle cx="429.2" cy="132" r="3" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="266" y1="130" x2="296" y2="130" strokeWidth="2" markerEnd="url(#L1421-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="281" y="120" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">A</text>
        </svg>
    );
}
