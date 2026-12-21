// A-4 計算複雑性理論の図
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_1_1() {
    return (
        <svg viewBox="0 0 470 260" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="n の 2 乗、3 乗、2 の n 乗の増え方">
            <defs>
                <marker id="g111-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="215" x2="448" y2="215" strokeWidth="1.3" markerEnd="url(#g111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="215" x2="50" y2="12" strokeWidth="1.3" markerEnd="url(#g111-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="450" y="233" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">n</text>
            <text x="40" y="16" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">値</text>
            <line x1="50" y1="212" x2="50" y2="218" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="50" y="231" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="222.7" y1="212" x2="222.7" y2="218" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="222.7" y="231" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">5</text>
            <line x1="395.5" y1="212" x2="395.5" y2="218" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="395.5" y="231" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10</text>
            <line x1="47" y1="126.4" x2="53" y2="126.4" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="130.4" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1000</text>
            <line x1="47" y1="37.7" x2="53" y2="37.7" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="42" y="41.7" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2000</text>
            <path d="M 50 215 L 51.9 215 L 53.8 215 L 55.7 215 L 57.6 215 L 59.5 215 L 61.4 215 L 63.3 215 L 65.2 215 L 67.1 215 L 69 215 L 70.9 215 L 72.8 215 L 74.7 215 L 76.6 214.9 L 78.5 214.9 L 80.4 214.9 L 82.3 214.9 L 84.2 214.9 L 86.1 214.9 L 88 214.9 L 89.9 214.9 L 91.8 214.9 L 93.7 214.9 L 95.6 214.8 L 97.5 214.8 L 99.4 214.8 L 101.3 214.8 L 103.2 214.8 L 105.1 214.8 L 107 214.8 L 108.9 214.7 L 110.8 214.7 L 112.7 214.7 L 114.6 214.7 L 116.5 214.7 L 118.4 214.7 L 120.3 214.6 L 122.2 214.6 L 124.1 214.6 L 126 214.6 L 127.9 214.5 L 129.8 214.5 L 131.7 214.5 L 133.6 214.5 L 135.5 214.5 L 137.4 214.4 L 139.3 214.4 L 141.2 214.4 L 143.1 214.4 L 145 214.3 L 146.9 214.3 L 148.8 214.3 L 150.7 214.2 L 152.6 214.2 L 154.5 214.2 L 156.4 214.2 L 158.3 214.1 L 160.2 214.1 L 162.1 214.1 L 164 214 L 165.9 214 L 167.8 214 L 169.7 213.9 L 171.6 213.9 L 173.5 213.9 L 175.4 213.8 L 177.3 213.8 L 179.2 213.8 L 181.1 213.7 L 183 213.7 L 184.9 213.6 L 186.8 213.6 L 188.7 213.6 L 190.6 213.5 L 192.5 213.5 L 194.4 213.5 L 196.3 213.4 L 198.2 213.4 L 200.1 213.3 L 202 213.3 L 203.9 213.2 L 205.8 213.2 L 207.7 213.2 L 209.6 213.1 L 211.5 213.1 L 213.4 213 L 215.3 213 L 217.2 212.9 L 219.1 212.9 L 221 212.8 L 222.9 212.8 L 224.8 212.7 L 226.7 212.7 L 228.6 212.6 L 230.5 212.6 L 232.4 212.5 L 234.3 212.5 L 236.2 212.4 L 238.1 212.4 L 240 212.3 L 241.9 212.3 L 243.8 212.2 L 245.7 212.2 L 247.6 212.1 L 249.5 212 L 251.4 212 L 253.3 211.9 L 255.2 211.9 L 257.1 211.8 L 259 211.8 L 260.9 211.7 L 262.8 211.6 L 264.7 211.6 L 266.6 211.5 L 268.5 211.5 L 270.4 211.4 L 272.3 211.3 L 274.2 211.3 L 276.1 211.2 L 278 211.1 L 279.9 211.1 L 281.8 211 L 283.7 210.9 L 285.6 210.9 L 287.5 210.8 L 289.4 210.7 L 291.3 210.7 L 293.2 210.6 L 295.1 210.5 L 297 210.5 L 298.9 210.4 L 300.8 210.3 L 302.7 210.3 L 304.6 210.2 L 306.5 210.1 L 308.4 210 L 310.3 210 L 312.2 209.9 L 314.1 209.8 L 316 209.7 L 317.9 209.7 L 319.8 209.6 L 321.7 209.5 L 323.6 209.4 L 325.5 209.4 L 327.4 209.3 L 329.3 209.2 L 331.2 209.1 L 333.1 209 L 335 209 L 336.9 208.9 L 338.8 208.8 L 340.7 208.7 L 342.6 208.6 L 344.5 208.6 L 346.4 208.5 L 348.3 208.4 L 350.2 208.3 L 352.1 208.2 L 354 208.1 L 355.9 208 L 357.8 208 L 359.7 207.9 L 361.6 207.8 L 363.5 207.7 L 365.4 207.6 L 367.3 207.5 L 369.2 207.4 L 371.1 207.3 L 373 207.3 L 374.9 207.2 L 376.8 207.1 L 378.7 207 L 380.6 206.9 L 382.5 206.8 L 384.4 206.7 L 386.3 206.6 L 388.2 206.5 L 390.1 206.4 L 392 206.3 L 393.9 206.2 L 395.8 206.1 L 397.7 206 L 399.6 205.9 L 401.5 205.8 L 403.4 205.7 L 405.3 205.6 L 407.2 205.5 L 409.1 205.4 L 411 205.3 L 412.9 205.2 L 414.8 205.1 L 416.7 205 L 418.6 204.9 L 420.5 204.8 L 422.4 204.7 L 424.3 204.6 L 426.2 204.5 L 428.1 204.4 L 430 204.3" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 50 215 L 51.9 215 L 53.8 215 L 55.7 215 L 57.6 215 L 59.5 215 L 61.4 215 L 63.3 215 L 65.2 215 L 67.1 215 L 69 215 L 70.9 215 L 72.8 215 L 74.7 215 L 76.6 215 L 78.5 215 L 80.4 214.9 L 82.3 214.9 L 84.2 214.9 L 86.1 214.9 L 88 214.9 L 89.9 214.9 L 91.8 214.8 L 93.7 214.8 L 95.6 214.8 L 97.5 214.8 L 99.4 214.7 L 101.3 214.7 L 103.2 214.7 L 105.1 214.6 L 107 214.6 L 108.9 214.6 L 110.8 214.5 L 112.7 214.5 L 114.6 214.4 L 116.5 214.4 L 118.4 214.3 L 120.3 214.3 L 122.2 214.2 L 124.1 214.1 L 126 214.1 L 127.9 214 L 129.8 213.9 L 131.7 213.8 L 133.6 213.7 L 135.5 213.7 L 137.4 213.6 L 139.3 213.5 L 141.2 213.4 L 143.1 213.3 L 145 213.2 L 146.9 213 L 148.8 212.9 L 150.7 212.8 L 152.6 212.7 L 154.5 212.5 L 156.4 212.4 L 158.3 212.3 L 160.2 212.1 L 162.1 212 L 164 211.8 L 165.9 211.7 L 167.8 211.5 L 169.7 211.3 L 171.6 211.1 L 173.5 211 L 175.4 210.8 L 177.3 210.6 L 179.2 210.4 L 181.1 210.2 L 183 209.9 L 184.9 209.7 L 186.8 209.5 L 188.7 209.3 L 190.6 209 L 192.5 208.8 L 194.4 208.5 L 196.3 208.3 L 198.2 208 L 200.1 207.7 L 202 207.4 L 203.9 207.2 L 205.8 206.9 L 207.7 206.6 L 209.6 206.3 L 211.5 205.9 L 213.4 205.6 L 215.3 205.3 L 217.2 205 L 219.1 204.6 L 221 204.2 L 222.9 203.9 L 224.8 203.5 L 226.7 203.1 L 228.6 202.8 L 230.5 202.4 L 232.4 202 L 234.3 201.5 L 236.2 201.1 L 238.1 200.7 L 240 200.3 L 241.9 199.8 L 243.8 199.4 L 245.7 198.9 L 247.6 198.4 L 249.5 197.9 L 251.4 197.4 L 253.3 196.9 L 255.2 196.4 L 257.1 195.9 L 259 195.4 L 260.9 194.8 L 262.8 194.3 L 264.7 193.7 L 266.6 193.2 L 268.5 192.6 L 270.4 192 L 272.3 191.4 L 274.2 190.8 L 276.1 190.1 L 278 189.5 L 279.9 188.9 L 281.8 188.2 L 283.7 187.6 L 285.6 186.9 L 287.5 186.2 L 289.4 185.5 L 291.3 184.8 L 293.2 184.1 L 295.1 183.3 L 297 182.6 L 298.9 181.8 L 300.8 181.1 L 302.7 180.3 L 304.6 179.5 L 306.5 178.7 L 308.4 177.9 L 310.3 177.1 L 312.2 176.2 L 314.1 175.4 L 316 174.5 L 317.9 173.7 L 319.8 172.8 L 321.7 171.9 L 323.6 171 L 325.5 170 L 327.4 169.1 L 329.3 168.2 L 331.2 167.2 L 333.1 166.2 L 335 165.2 L 336.9 164.2 L 338.8 163.2 L 340.7 162.2 L 342.6 161.1 L 344.5 160.1 L 346.4 159 L 348.3 157.9 L 350.2 156.8 L 352.1 155.7 L 354 154.6 L 355.9 153.5 L 357.8 152.3 L 359.7 151.1 L 361.6 150 L 363.5 148.8 L 365.4 147.5 L 367.3 146.3 L 369.2 145.1 L 371.1 143.8 L 373 142.5 L 374.9 141.3 L 376.8 140 L 378.7 138.6 L 380.6 137.3 L 382.5 136 L 384.4 134.6 L 386.3 133.2 L 388.2 131.8 L 390.1 130.4 L 392 129 L 393.9 127.6 L 395.8 126.1 L 397.7 124.6 L 399.6 123.1 L 401.5 121.6 L 403.4 120.1 L 405.3 118.6 L 407.2 117 L 409.1 115.4 L 411 113.9 L 412.9 112.2 L 414.8 110.6 L 416.7 109 L 418.6 107.3 L 420.5 105.7 L 422.4 104 L 424.3 102.3 L 426.2 100.5 L 428.1 98.8 L 430 97" strokeWidth="2.2" fill="none" className="stroke-amber-600 dark:stroke-amber-400" />
            <path d="M 50 214.9 L 51.9 214.9 L 53.8 214.9 L 55.7 214.9 L 57.6 214.9 L 59.5 214.9 L 61.4 214.9 L 63.3 214.9 L 65.2 214.9 L 67.1 214.9 L 69 214.9 L 70.9 214.9 L 72.8 214.9 L 74.7 214.9 L 76.6 214.8 L 78.5 214.8 L 80.4 214.8 L 82.3 214.8 L 84.2 214.8 L 86.1 214.8 L 88 214.8 L 89.9 214.8 L 91.8 214.8 L 93.7 214.8 L 95.6 214.8 L 97.5 214.8 L 99.4 214.8 L 101.3 214.8 L 103.2 214.7 L 105.1 214.7 L 107 214.7 L 108.9 214.7 L 110.8 214.7 L 112.7 214.7 L 114.6 214.7 L 116.5 214.7 L 118.4 214.7 L 120.3 214.6 L 122.2 214.6 L 124.1 214.6 L 126 214.6 L 127.9 214.6 L 129.8 214.6 L 131.7 214.5 L 133.6 214.5 L 135.5 214.5 L 137.4 214.5 L 139.3 214.5 L 141.2 214.4 L 143.1 214.4 L 145 214.4 L 146.9 214.4 L 148.8 214.4 L 150.7 214.3 L 152.6 214.3 L 154.5 214.3 L 156.4 214.3 L 158.3 214.2 L 160.2 214.2 L 162.1 214.2 L 164 214.1 L 165.9 214.1 L 167.8 214.1 L 169.7 214 L 171.6 214 L 173.5 213.9 L 175.4 213.9 L 177.3 213.9 L 179.2 213.8 L 181.1 213.8 L 183 213.7 L 184.9 213.7 L 186.8 213.6 L 188.7 213.6 L 190.6 213.5 L 192.5 213.5 L 194.4 213.4 L 196.3 213.3 L 198.2 213.3 L 200.1 213.2 L 202 213.1 L 203.9 213.1 L 205.8 213 L 207.7 212.9 L 209.6 212.8 L 211.5 212.7 L 213.4 212.6 L 215.3 212.6 L 217.2 212.5 L 219.1 212.4 L 221 212.3 L 222.9 212.2 L 224.8 212 L 226.7 211.9 L 228.6 211.8 L 230.5 211.7 L 232.4 211.6 L 234.3 211.4 L 236.2 211.3 L 238.1 211.1 L 240 211 L 241.9 210.8 L 243.8 210.7 L 245.7 210.5 L 247.6 210.3 L 249.5 210.1 L 251.4 210 L 253.3 209.8 L 255.2 209.6 L 257.1 209.3 L 259 209.1 L 260.9 208.9 L 262.8 208.7 L 264.7 208.4 L 266.6 208.2 L 268.5 207.9 L 270.4 207.6 L 272.3 207.3 L 274.2 207 L 276.1 206.7 L 278 206.4 L 279.9 206.1 L 281.8 205.7 L 283.7 205.4 L 285.6 205 L 287.5 204.6 L 289.4 204.2 L 291.3 203.8 L 293.2 203.3 L 295.1 202.9 L 297 202.4 L 298.9 201.9 L 300.8 201.4 L 302.7 200.9 L 304.6 200.3 L 306.5 199.8 L 308.4 199.2 L 310.3 198.6 L 312.2 197.9 L 314.1 197.3 L 316 196.6 L 317.9 195.9 L 319.8 195.1 L 321.7 194.3 L 323.6 193.5 L 325.5 192.7 L 327.4 191.8 L 329.3 190.9 L 331.2 190 L 333.1 189 L 335 188 L 336.9 187 L 338.8 185.9 L 340.7 184.7 L 342.6 183.6 L 344.5 182.3 L 346.4 181.1 L 348.3 179.8 L 350.2 178.4 L 352.1 177 L 354 175.5 L 355.9 174 L 357.8 172.4 L 359.7 170.7 L 361.6 169 L 363.5 167.2 L 365.4 165.3 L 367.3 163.4 L 369.2 161.4 L 371.1 159.3 L 373 157.2 L 374.9 154.9 L 376.8 152.6 L 378.7 150.1 L 380.6 147.6 L 382.5 145 L 384.4 142.3 L 386.3 139.5 L 388.2 136.5 L 390.1 133.5 L 392 130.3 L 393.9 127 L 395.8 123.6 L 397.7 120.1 L 399.6 116.4 L 401.5 112.5 L 403.4 108.5 L 405.3 104.4 L 407.2 100.1 L 409.1 95.7 L 411 91 L 412.9 86.2 L 414.8 81.2 L 416.7 76 L 418.6 70.6 L 420.5 65 L 422.4 59.1 L 424.3 53.1 L 426.2 46.8 L 428.1 40.3 L 430 33.5" strokeWidth="2.2" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="395.5" y1="215" x2="395.5" y2="124.2" strokeWidth="1" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="395.5" cy="124.2" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <text x="438" y="208.3" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">n²</text>
            <text x="438" y="101" fontSize="14" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-amber-600 dark:fill-amber-400">n³</text>
            <text x="396.4" y="24.4" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">2ⁿ</text>
        </svg>
    );
}

export function Fig1_2_1() {
    return (
        <svg viewBox="0 0 300 210" className="w-full max-w-[300px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="5 頂点のグラフ、ハミルトン経路とクリーク">
            <line x1="150" y1="32" x2="224.2" y2="85.9" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="224.2" y1="85.9" x2="195.8" y2="173.1" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="195.8" y1="173.1" x2="104.2" y2="173.1" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="104.2" y1="173.1" x2="75.8" y2="85.9" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="75.8" y1="85.9" x2="150" y2="32" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="224.2" y1="85.9" x2="75.8" y2="85.9" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="150" y1="32" x2="75.8" y2="85.9" strokeWidth="4" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="75.8" y1="85.9" x2="224.2" y2="85.9" strokeWidth="4" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="224.2" y1="85.9" x2="195.8" y2="173.1" strokeWidth="4" className="stroke-amber-600 dark:stroke-amber-400" />
            <line x1="195.8" y1="173.1" x2="104.2" y2="173.1" strokeWidth="4" className="stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="150" cy="32" r="14" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="150" cy="32" r="14" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="150" y="37" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="224.2" cy="85.9" r="14" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="224.2" cy="85.9" r="14" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="224.2" y="90.9" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="195.8" cy="173.1" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="195.8" cy="173.1" r="14" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="195.8" y="178.1" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="104.2" cy="173.1" r="14" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="104.2" cy="173.1" r="14" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="104.2" y="178.1" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="75.8" cy="85.9" r="14" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="75.8" cy="85.9" r="14" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="75.8" y="90.9" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
        </svg>
    );
}

export function Fig1_2_2() {
    return (
        <svg viewBox="0 0 480 234" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="計算の木">
            <line x1="239.5" y1="36" x2="125.5" y2="79" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="175.5" y="59.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="239.5" y1="36" x2="353.5" y2="79" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="303.5" y="59.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="125.5" y1="91" x2="68.5" y2="134" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="90" y="114.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="125.5" y1="91" x2="182.5" y2="134" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="161" y="114.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="353.5" y1="91" x2="296.5" y2="134" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="318" y="114.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="353.5" y1="91" x2="410.5" y2="134" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="389" y="114.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="68.5" y1="146" x2="40" y2="189" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="47.2" y="169.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="68.5" y1="146" x2="97" y2="189" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="89.8" y="169.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="182.5" y1="146" x2="154" y2="189" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="161.2" y="169.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="182.5" y1="146" x2="211" y2="189" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="203.8" y="169.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="296.5" y1="146" x2="268" y2="189" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="275.2" y="169.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="296.5" y1="146" x2="325" y2="189" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="317.8" y="169.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="410.5" y1="146" x2="382" y2="189" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="389.2" y="169.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="410.5" y1="146" x2="439" y2="189" strokeWidth="1.3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="431.8" y="169.5" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <circle cx="239.5" cy="30" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="125.5" cy="85" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="353.5" cy="85" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="68.5" cy="140" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="182.5" cy="140" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="296.5" cy="140" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="410.5" cy="140" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="12" y="35" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x₁</text>
            <text x="12" y="90" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x₂</text>
            <text x="12" y="145" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x₃</text>
            <circle cx="40" cy="195" r="4" className="fill-slate-500 dark:fill-slate-400" />
            <text x="40" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">000</text>
            <circle cx="97" cy="195" r="6" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="97" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">001</text>
            <circle cx="154" cy="195" r="4" className="fill-slate-500 dark:fill-slate-400" />
            <text x="154" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">010</text>
            <circle cx="211" cy="195" r="4" className="fill-slate-500 dark:fill-slate-400" />
            <text x="211" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">011</text>
            <circle cx="268" cy="195" r="4" className="fill-slate-500 dark:fill-slate-400" />
            <text x="268" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">100</text>
            <circle cx="325" cy="195" r="6" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="325" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">101</text>
            <circle cx="382" cy="195" r="4" className="fill-slate-500 dark:fill-slate-400" />
            <text x="382" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">110</text>
            <circle cx="439" cy="195" r="6" strokeWidth="1.6" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="439" y="217" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">111</text>
        </svg>
    );
}

export function Fig1_3_1() {
    return (
        <svg viewBox="0 0 440 200" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="グラフとその補グラフ">
            <line x1="110" y1="27" x2="174.7" y2="74" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="174.7" y1="74" x2="150" y2="150" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="150" y1="150" x2="70" y2="150" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="70" y1="150" x2="45.3" y2="74" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="45.3" y1="74" x2="110" y2="27" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="174.7" y1="74" x2="45.3" y2="74" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="110" cy="27" r="13" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="110" cy="27" r="13" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="110" y="31.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="174.7" cy="74" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="174.7" cy="74" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="174.7" y="78.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="150" cy="150" r="13" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="150" cy="150" r="13" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="150" y="154.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="70" cy="150" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="70" cy="150" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="70" y="154.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="45.3" cy="74" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="45.3" cy="74" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="45.3" y="78.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="110" y="188" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">G</text>
            <line x1="330" y1="27" x2="370" y2="150" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="27" x2="290" y2="150" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="394.7" y1="74" x2="290" y2="150" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="370" y1="150" x2="265.3" y2="74" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="330" cy="27" r="13" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="330" cy="27" r="13" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="330" y="31.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="394.7" cy="74" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="394.7" cy="74" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="394.7" y="78.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="370" cy="150" r="13" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="370" cy="150" r="13" strokeWidth="2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="370" y="154.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="290" cy="150" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="290" cy="150" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="290" y="154.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="265.3" cy="74" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="265.3" cy="74" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="265.3" y="78.7" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="330" y="188" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">G の補グラフ</text>
            <text x="220" y="100" fontSize="26" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">⇄</text>
        </svg>
    );
}

export function Fig1_3_2() {
    return (
        <svg viewBox="0 0 480 220" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="P、NP、NP 完全の関係">
            <ellipse cx="120" cy="95" rx="105" ry="72" strokeWidth="1.6" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="75" cy="100" rx="40" ry="36" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="168" cy="100" rx="40" ry="36" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="120" y="44" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">NP</text>
            <text x="75" y="105" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="168" y="98" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">NP</text>
            <text x="168" y="114" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">完全</text>
            <text x="120" y="190" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">P ≠ NP</text>
            <ellipse cx="360" cy="95" rx="105" ry="72" strokeWidth="1.6" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="360" cy="100" rx="62" ry="40" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="360" y="44" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">NP</text>
            <text x="360" y="98" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P = NP</text>
            <text x="360" y="117" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">= NP 完全</text>
            <text x="360" y="190" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">P = NP</text>
        </svg>
    );
}

export function Fig1_4_1() {
    return (
        <svg viewBox="0 0 360 240" className="w-full max-w-[360px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="計算の表">
            <text x="101" y="30" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">マス 0</text>
            <text x="163" y="30" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">マス 1</text>
            <text x="225" y="30" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">マス 2</text>
            <text x="287" y="30" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">マス 3</text>
            <text x="58" y="65" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=0</text>
            <rect x="70" y="40" width="62" height="42" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="101" y="73" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="101" y="55" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">q₀</text>
            <rect x="132" y="40" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="163" y="73" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="163" y="55" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <rect x="194" y="40" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="225" y="73" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊔</text>
            <text x="225" y="55" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <rect x="256" y="40" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="287" y="73" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊔</text>
            <text x="287" y="55" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <text x="58" y="107" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=1</text>
            <rect x="70" y="82" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="101" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="101" y="97" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <rect x="132" y="82" width="62" height="42" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="163" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="163" y="97" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">q₀</text>
            <rect x="194" y="82" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="225" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊔</text>
            <text x="225" y="97" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <rect x="256" y="82" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="287" y="115" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊔</text>
            <text x="287" y="97" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <text x="58" y="149" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=2</text>
            <rect x="70" y="124" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="101" y="157" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="101" y="139" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <rect x="132" y="124" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="163" y="157" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="163" y="139" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <rect x="194" y="124" width="62" height="42" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="225" y="157" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊔</text>
            <text x="225" y="139" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">q₀</text>
            <rect x="256" y="124" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="287" y="157" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊔</text>
            <text x="287" y="139" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <text x="58" y="191" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">t=3</text>
            <rect x="70" y="166" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="101" y="199" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="101" y="181" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <rect x="132" y="166" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="163" y="199" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="163" y="181" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <rect x="194" y="166" width="62" height="42" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="225" y="199" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊔</text>
            <text x="225" y="181" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">·</text>
            <rect x="256" y="166" width="62" height="42" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="287" y="199" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊔</text>
            <text x="287" y="181" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">q<tspan fontSize="10" dy="4">acc</tspan><tspan dy="-4"> </tspan></text>
        </svg>
    );
}

export function Fig2_1_1() {
    return (
        <svg viewBox="0 0 440 220" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="含意グラフ">
            <defs>
                <marker id="g211-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="85.6" y1="163.3" x2="333.5" y2="57.1" strokeWidth="1.5" markerEnd="url(#g211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="334.4" y1="163.3" x2="86.5" y2="57.1" strokeWidth="1.5" markerEnd="url(#g211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 86.7 53.3 Q 140 64 193.3 53.3" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="191.4" y1="53.7" x2="193.3" y2="53.3" strokeWidth="1.5" markerEnd="url(#g211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 193.3 46.7 Q 140 36 86.7 46.7" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="88.6" y1="46.3" x2="86.7" y2="46.7" strokeWidth="1.5" markerEnd="url(#g211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="333" y1="50" x2="228" y2="50" strokeWidth="1.5" markerEnd="url(#g211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 86.7 173.3 Q 140 184 193.3 173.3" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="191.4" y1="173.7" x2="193.3" y2="173.3" strokeWidth="1.5" markerEnd="url(#g211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 193.3 166.7 Q 140 156 86.7 166.7" strokeWidth="1.5" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="88.6" y1="166.3" x2="86.7" y2="166.7" strokeWidth="1.5" markerEnd="url(#g211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="227" y1="170" x2="332" y2="170" strokeWidth="1.5" markerEnd="url(#g211-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="70" cy="50" r="17" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="70" cy="50" r="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="70" y="54.7" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x₁</text>
            <circle cx="210" cy="50" r="17" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="50" r="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="54.7" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x₃</text>
            <circle cx="350" cy="50" r="17" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="350" cy="50" r="17" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="350" y="54.7" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x₂</text>
            <circle cx="70" cy="170" r="17" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="70" cy="170" r="17" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="70" y="174.7" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">¬x₁</text>
            <circle cx="210" cy="170" r="17" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="210" cy="170" r="17" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="210" y="174.7" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">¬x₃</text>
            <circle cx="350" cy="170" r="17" strokeWidth="1.6" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="350" cy="170" r="17" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="350" y="174.7" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">¬x₂</text>
        </svg>
    );
}

export function Fig2_2_1() {
    return (
        <svg viewBox="0 0 480 280" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="3 つの三角形からなるグラフ">
            <line x1="245" y1="44" x2="195" y2="111" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="195" y1="111" x2="300" y2="111" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="300" y1="111" x2="245" y2="44" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="62" y1="148" x2="150" y2="168" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="150" y1="168" x2="102" y2="234" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="102" y1="234" x2="62" y2="148" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="430" y1="148" x2="320" y2="178" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="320" y1="178" x2="388" y2="234" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="388" y1="234" x2="430" y2="148" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="245" y1="44" x2="62" y2="148" strokeWidth="1.5" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="245" y1="44" x2="430" y2="148" strokeWidth="1.5" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="195" y1="111" x2="150" y2="168" strokeWidth="1.5" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="300" y1="111" x2="388" y2="234" strokeWidth="1.5" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="150" y1="168" x2="320" y2="178" strokeWidth="1.5" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="102" y1="234" x2="388" y2="234" strokeWidth="1.5" strokeDasharray="5 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="245" cy="44" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="245" cy="44" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="245" y="48.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a1</text>
            <text x="244.1" y="23" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x₁</text>
            <circle cx="195" cy="111" r="13" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="195" cy="111" r="13" strokeWidth="2.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="195" y="115.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a2</text>
            <text x="172.1" y="124.9" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x₂</text>
            <circle cx="300" cy="111" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="300" cy="111" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="300" y="115.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a3</text>
            <text x="323.1" y="124.7" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x₃</text>
            <circle cx="62" cy="148" r="13" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="62" cy="148" r="13" strokeWidth="2.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="62" y="152.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b1</text>
            <text x="42.7" y="136.1" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">¬x₁</text>
            <circle cx="150" cy="168" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="150" cy="168" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="150" y="172.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b2</text>
            <text x="158" y="198" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">¬x₂</text>
            <circle cx="102" cy="234" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="102" cy="234" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="102" y="238.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b3</text>
            <text x="100.7" y="263" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x₃</text>
            <circle cx="430" cy="148" r="13" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="430" cy="148" r="13" strokeWidth="2.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="430" y="152.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c1</text>
            <text x="449.9" y="136.8" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">¬x₁</text>
            <circle cx="320" cy="178" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="320" cy="178" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="320" y="182.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c2</text>
            <text x="304" y="208" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x₂</text>
            <circle cx="388" cy="234" r="13" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="388" cy="234" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="388" y="238.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c3</text>
            <text x="392.5" y="262.6" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">¬x₃</text>
        </svg>
    );
}

export function Fig2_2_2() {
    return (
        <svg viewBox="0 0 480 246" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="変数 x₁ の菱形の部品">
            <defs>
                <marker id="g222-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="g222-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="g222-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="67" y1="120" x2="112" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="113" y1="120" x2="68" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="127" y1="120" x2="172" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="173" y1="120" x2="128" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="187" y1="120" x2="232" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="233" y1="120" x2="188" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="247" y1="120" x2="292" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="293" y1="120" x2="248" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="307" y1="120" x2="352" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="353" y1="120" x2="308" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="367" y1="120" x2="412" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="413" y1="120" x2="368" y2="120" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="234" y1="13.7" x2="66.8" y2="115.8" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="246" y1="13.7" x2="413.2" y2="115.8" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="66" y1="123.7" x2="233.2" y2="225.8" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="414" y1="123.7" x2="246.8" y2="225.8" strokeWidth="1.4" markerEnd="url(#g222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="124.9" y1="115.1" x2="144.3" y2="95.7" strokeWidth="1.8" markerEnd="url(#g222-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="154.9" y1="94.9" x2="174.3" y2="114.3" strokeWidth="1.8" markerEnd="url(#g222-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="354.9" y1="124.8" x2="335.8" y2="142.5" strokeWidth="1.8" markerEnd="url(#g222-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="324.9" y1="143.2" x2="305.8" y2="125.5" strokeWidth="1.8" markerEnd="url(#g222-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="60" cy="120" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="60" cy="120" r="11" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="60" y="124" fontSize="11" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h0</text>
            <circle cx="120" cy="120" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="120" cy="120" r="11" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="120" y="124" fontSize="11" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h1</text>
            <circle cx="180" cy="120" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="180" cy="120" r="11" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="180" y="124" fontSize="11" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h2</text>
            <circle cx="240" cy="120" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="240" cy="120" r="11" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="240" y="124" fontSize="11" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h3</text>
            <circle cx="300" cy="120" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="300" cy="120" r="11" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="300" y="124" fontSize="11" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h4</text>
            <circle cx="360" cy="120" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="360" cy="120" r="11" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="360" y="124" fontSize="11" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h5</text>
            <circle cx="420" cy="120" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="420" cy="120" r="11" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="420" y="124" fontSize="11" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h6</text>
            <circle cx="150" cy="90" r="12" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="150" cy="90" r="12" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="150" y="94.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c₁</text>
            <circle cx="330" cy="148" r="12" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="330" cy="148" r="12" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="330" y="152.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c₂</text>
            <circle cx="240" cy="10" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="240" cy="10" r="11" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="240" y="14.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="240" cy="230" r="11" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="240" cy="230" r="11" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="240" y="234.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b</text>
            <text x="150" y="150" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">→ に通るとき</text>
            <text x="330" y="100" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">← に通るとき</text>
        </svg>
    );
}

export function Fig2_4_1() {
    return (
        <svg viewBox="0 0 480 200" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="3 つのグラフ">
            <line x1="80" y1="38" x2="129.5" y2="73.9" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="129.5" y1="73.9" x2="110.6" y2="132.1" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="110.6" y1="132.1" x2="49.4" y2="132.1" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="49.4" y1="132.1" x2="30.5" y2="73.9" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="30.5" y1="73.9" x2="80" y2="38" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="80" y1="38" x2="110.6" y2="132.1" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="80" cy="38" r="12" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="80" cy="38" r="12" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="80" y="42.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="129.5" cy="73.9" r="12" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="129.5" cy="73.9" r="12" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="129.5" y="78.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="110.6" cy="132.1" r="12" strokeWidth="1.8" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="110.6" cy="132.1" r="12" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="110.6" y="136.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="49.4" cy="132.1" r="12" strokeWidth="1.8" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="49.4" cy="132.1" r="12" strokeWidth="1.8" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="49.4" y="136.4" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="30.5" cy="73.9" r="12" strokeWidth="1.8" className="stroke-violet-600 dark:stroke-violet-400 fill-white dark:fill-slate-800" />
            <circle cx="30.5" cy="73.9" r="12" strokeWidth="1.8" className="fill-violet-500/20 stroke-violet-600 dark:stroke-violet-400" />
            <text x="30.5" y="78.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <line x1="240" y1="38" x2="289.5" y2="73.9" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="289.5" y1="73.9" x2="270.6" y2="132.1" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270.6" y1="132.1" x2="209.4" y2="132.1" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="209.4" y1="132.1" x2="190.5" y2="73.9" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="190.5" y1="73.9" x2="240" y2="38" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="240" y1="38" x2="270.6" y2="132.1" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="240" cy="38" r="12" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="240" cy="38" r="12" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="240" y="42.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c</text>
            <circle cx="289.5" cy="73.9" r="12" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="289.5" cy="73.9" r="12" strokeWidth="1.8" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="289.5" y="78.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="270.6" cy="132.1" r="12" strokeWidth="1.8" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="270.6" cy="132.1" r="12" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="270.6" y="136.4" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">d</text>
            <circle cx="209.4" cy="132.1" r="12" strokeWidth="1.8" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="209.4" cy="132.1" r="12" strokeWidth="1.8" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="209.4" y="136.4" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="190.5" cy="73.9" r="12" strokeWidth="1.8" className="stroke-violet-600 dark:stroke-violet-400 fill-white dark:fill-slate-800" />
            <circle cx="190.5" cy="73.9" r="12" strokeWidth="1.8" className="fill-violet-500/20 stroke-violet-600 dark:stroke-violet-400" />
            <text x="190.5" y="78.3" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">e</text>
            <line x1="350" y1="40" x2="350" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="350" y1="140" x2="400" y2="90" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="350" y1="40" x2="400" y2="90" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="400" y1="90" x2="450" y2="40" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="450" y1="40" x2="450" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="400" y1="90" x2="450" y2="140" strokeWidth="1.5" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="350" cy="40" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="350" cy="40" r="12" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="350" y="44.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="350" cy="140" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="350" cy="140" r="12" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="350" y="144.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="400" cy="90" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="400" cy="90" r="12" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="400" y="94.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="450" cy="40" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="450" cy="40" r="12" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="450" y="44.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="450" cy="140" r="12" strokeWidth="1.6" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="450" cy="140" r="12" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="450" y="144.3" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="80" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">G₁</text>
            <text x="240" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">G₂</text>
            <text x="400" y="185" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">G₃</text>
        </svg>
    );
}

export function Fig2_4_2() {
    return (
        <svg viewBox="0 0 420 270" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="プラットの証明書の木">
            <defs>
                <marker id="g242-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="g242-arrKG" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-500 dark:fill-slate-400" /></marker>
            </defs>
            <rect x="40" y="20" width="190" height="52" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="135" y="42" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">p = 23,  g = 5</text>
            <text x="135" y="62" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">22 = 2 · 11</text>
            <rect x="300" y="28" width="78" height="36" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="339" y="43" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">p = 2</text>
            <text x="339" y="58" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">空の証明書</text>
            <line x1="230" y1="46" x2="299" y2="46" strokeWidth="1.3" markerEnd="url(#g242-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="135" y1="72" x2="135" y2="99" strokeWidth="1.4" markerEnd="url(#g242-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="40" y="100" width="190" height="52" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="135" y="122" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">p = 11,  g = 2</text>
            <text x="135" y="142" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">10 = 2 · 5</text>
            <rect x="300" y="108" width="78" height="36" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="339" y="123" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">p = 2</text>
            <text x="339" y="138" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">空の証明書</text>
            <line x1="230" y1="126" x2="299" y2="126" strokeWidth="1.3" markerEnd="url(#g242-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="135" y1="152" x2="135" y2="179" strokeWidth="1.4" markerEnd="url(#g242-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="40" y="180" width="190" height="52" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="135" y="202" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">p = 5,  g = 2</text>
            <text x="135" y="222" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4 = 2²</text>
            <rect x="300" y="188" width="78" height="36" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="339" y="203" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">p = 2</text>
            <text x="339" y="218" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">空の証明書</text>
            <line x1="230" y1="206" x2="299" y2="206" strokeWidth="1.3" markerEnd="url(#g242-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="135" y="258" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">素因数の 11、5 の証明書が下につながる</text>
        </svg>
    );
}

export function Fig3_1_1() {
    return (
        <svg viewBox="0 0 470 290" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="クラスの包含関係">
            <ellipse cx="235" cy="148" rx="225" ry="134" strokeWidth="1.5" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="235" cy="148" rx="190" ry="112" strokeWidth="1.5" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="235" cy="148" rx="155" ry="90" strokeWidth="1.5" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="235" cy="148" rx="120" ry="68" strokeWidth="1.5" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="235" cy="148" rx="85" ry="46" strokeWidth="1.5" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="235" cy="148" rx="50" ry="24" strokeWidth="1.5" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="235" y="30" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">EXP</text>
            <text x="235" y="52" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">PSPACE</text>
            <text x="235" y="74" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">NP</text>
            <text x="235" y="96" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="235" y="118" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">NL</text>
            <text x="235" y="153" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">L</text>
        </svg>
    );
}

export function Fig3_2_1() {
    return (
        <svg viewBox="0 0 540 245" className="w-full max-w-[540px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="REACH(1,4,2) の再帰の木">
            <rect x="240" y="12" width="100" height="24" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="290" y="28" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">REACH(1,4,2)</text>
            <rect x="21" y="84" width="68" height="24" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="55" y="100" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R(1,1,1)</text>
            <rect x="101" y="84" width="68" height="24" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="135" y="100" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R(1,4,1)</text>
            <rect x="271" y="84" width="68" height="24" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="305" y="100" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R(1,2,1)</text>
            <rect x="426" y="84" width="68" height="24" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="460" y="100" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R(2,4,1)</text>
            <rect x="228" y="160" width="68" height="24" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="262" y="176" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R(1,1,0)</text>
            <rect x="310" y="160" width="68" height="24" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="344" y="176" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R(1,2,0)</text>
            <rect x="384" y="160" width="68" height="24" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="418" y="176" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R(2,3,0)</text>
            <rect x="468" y="160" width="68" height="24" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="502" y="176" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">R(3,4,0)</text>
            <line x1="260" y1="36" x2="55" y2="84" strokeWidth="1.4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="260" y1="36" x2="135" y2="84" strokeWidth="1.4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="320" y1="36" x2="305" y2="84" strokeWidth="1.8" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="320" y1="36" x2="460" y2="84" strokeWidth="1.8" className="stroke-green-600 dark:stroke-green-400" />
            <text x="150" y="52" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">m = 1</text>
            <text x="430" y="52" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">m = 2</text>
            <line x1="305" y1="108" x2="262" y2="160" strokeWidth="1.4" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="305" y1="108" x2="344" y2="160" strokeWidth="1.4" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="460" y1="108" x2="418" y2="160" strokeWidth="1.4" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="460" y1="108" x2="502" y2="160" strokeWidth="1.4" className="stroke-green-600 dark:stroke-green-400" />
            <text x="276" y="138" fontSize="12" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">m' = 1</text>
            <text x="430" y="138" fontSize="12" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">m' = 3</text>
            <text x="135" y="140" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">どの m′ でも偽</text>
            <text x="270" y="232" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">R(a, b, k) は REACH(a, b, k) の略。緑が真、赤が偽。</text>
        </svg>
    );
}

export function Fig3_3_1() {
    return (
        <svg viewBox="0 0 520 240" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="量化ブール式の評価の木">
            <circle cx="260" cy="34" r="19" strokeWidth="1.8" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <circle cx="260" cy="34" r="19" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="260" y="39" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">∀x</text>
            <rect x="122" y="93" width="36" height="34" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="140" y="115" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">∃y</text>
            <rect x="362" y="93" width="36" height="34" strokeWidth="1.8" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="380" y="115" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">∃y</text>
            <line x1="248" y1="50" x2="146" y2="93" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="272" y1="50" x2="374" y2="93" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="185" y="68" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">x = 0</text>
            <text x="342" y="68" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">x = 1</text>
            <rect x="32" y="168" width="76" height="40" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="70" y="184" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x, y) = (0, 0)</text>
            <text x="70" y="200" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">φ = 0</text>
            <line x1="132" y1="127" x2="70" y2="168" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="91" y="144" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">y = 0</text>
            <rect x="172" y="168" width="76" height="40" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="210" y="184" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x, y) = (0, 1)</text>
            <text x="210" y="200" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">φ = 1</text>
            <line x1="148" y1="127" x2="210" y2="168" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="189" y="144" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">y = 1</text>
            <rect x="272" y="168" width="76" height="40" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="310" y="184" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x, y) = (1, 0)</text>
            <text x="310" y="200" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">φ = 1</text>
            <line x1="372" y1="127" x2="310" y2="168" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="331" y="144" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">y = 0</text>
            <rect x="412" y="168" width="76" height="40" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="450" y="184" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x, y) = (1, 1)</text>
            <text x="450" y="200" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">φ = 0</text>
            <line x1="388" y1="127" x2="450" y2="168" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="429" y="144" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">y = 1</text>
        </svg>
    );
}

export function Fig3_4_1() {
    return (
        <svg viewBox="0 0 500 240" className="w-full max-w-[500px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="到達できる頂点の個数">
            <defs>
                <marker id="g341-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="g341-arrKG" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-500 dark:fill-slate-400" /></marker>
            </defs>
            <ellipse cx="215" cy="120" rx="140" ry="98" strokeWidth="1.5" fill="none" strokeDasharray="5 3" className="stroke-amber-600 dark:stroke-amber-400" />
            <ellipse cx="157" cy="120" rx="88" ry="76" strokeWidth="1.5" fill="none" strokeDasharray="5 3" className="stroke-green-600 dark:stroke-green-400" />
            <ellipse cx="100" cy="120" rx="30" ry="30" strokeWidth="1.5" fill="none" strokeDasharray="5 3" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="112.1" y1="115.3" x2="202" y2="80.1" strokeWidth="1.5" markerEnd="url(#g341-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="112.1" y1="124.7" x2="202" y2="159.9" strokeWidth="1.5" markerEnd="url(#g341-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="227.1" y1="79.7" x2="317" y2="114.9" strokeWidth="1.5" markerEnd="url(#g341-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="227.1" y1="160.3" x2="317" y2="125.1" strokeWidth="1.5" markerEnd="url(#g341-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="432" y1="120" x2="344" y2="120" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#g341-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="100" cy="120" r="13" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="100" cy="120" r="13" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="100" y="125" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="215" cy="75" r="13" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="215" cy="75" r="13" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="215" y="80" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="215" cy="165" r="13" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="215" cy="165" r="13" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="215" y="170" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="330" cy="120" r="13" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="330" cy="120" r="13" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="330" y="125" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="445" cy="120" r="13" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500 fill-white dark:fill-slate-800" />
            <circle cx="445" cy="120" r="13" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-400 dark:stroke-slate-500" />
            <text x="445" y="125" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <text x="445" y="148" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">到達不能</text>
            <text x="100" y="170" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">s</text>
            <text x="392" y="30" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">c<tspan fontSize="10" dy="4">0</tspan><tspan dy="-4"> </tspan> = 1</text>
            <text x="392" y="52" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">c<tspan fontSize="10" dy="4">1</tspan><tspan dy="-4"> </tspan> = 3</text>
            <text x="392" y="74" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-amber-600 dark:fill-amber-400">c<tspan fontSize="10" dy="4">2</tspan><tspan dy="-4"> </tspan> = 4</text>
        </svg>
    );
}

export function Fig4_1_1() {
    return (
        <svg viewBox="0 0 420 310" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="対角化の表">
            <text x="108" y="32" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">w₁</text>
            <text x="164" y="32" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">w₂</text>
            <text x="220" y="32" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">w₃</text>
            <text x="276" y="32" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">w₄</text>
            <text x="332" y="32" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">w₅</text>
            <text x="68" y="66" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">M₁</text>
            <rect x="80" y="44" width="56" height="34" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="108" y="67" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="136" y="44" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="164" y="67" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="192" y="44" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="220" y="67" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="248" y="44" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="276" y="67" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="304" y="44" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="332" y="67" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="68" y="100" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">M₂</text>
            <rect x="80" y="78" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="108" y="101" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="136" y="78" width="56" height="34" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="164" y="101" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="192" y="78" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="220" y="101" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="248" y="78" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="276" y="101" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="304" y="78" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="332" y="101" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="68" y="134" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">M₃</text>
            <rect x="80" y="112" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="108" y="135" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="136" y="112" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="164" y="135" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="192" y="112" width="56" height="34" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="220" y="135" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="248" y="112" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="276" y="135" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="304" y="112" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="332" y="135" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="68" y="168" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">M₄</text>
            <rect x="80" y="146" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="108" y="169" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="136" y="146" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="164" y="169" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="192" y="146" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="220" y="169" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="248" y="146" width="56" height="34" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="276" y="169" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="304" y="146" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="332" y="169" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="68" y="202" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">M₅</text>
            <rect x="80" y="180" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="108" y="203" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="136" y="180" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="164" y="203" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="192" y="180" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="220" y="203" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="248" y="180" width="56" height="34" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="276" y="203" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="304" y="180" width="56" height="34" strokeWidth="1.2" className="fill-amber-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="332" y="203" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="68" y="252" fontSize="15" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">D</text>
            <rect x="80" y="228" width="56" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="108" y="251" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="108" y1="216" x2="108" y2="226" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="136" y="228" width="56" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="164" y="251" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <line x1="164" y1="216" x2="164" y2="226" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="192" y="228" width="56" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="220" y="251" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="220" y1="216" x2="220" y2="226" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="248" y="228" width="56" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="276" y="251" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <line x1="276" y1="216" x2="276" y2="226" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="304" y="228" width="56" height="34" strokeWidth="1.4" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="332" y="251" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="332" y1="216" x2="332" y2="226" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="220" y="284" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">対角線（色つき）の値を反転した行が D</text>
        </svg>
    );
}

export function Fig4_2_1() {
    return (
        <svg viewBox="0 0 470 250" className="w-full max-w-[470px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="P ≠ NP のときの NP の中の様子">
            <ellipse cx="235" cy="120" rx="215" ry="100" strokeWidth="1.6" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <ellipse cx="120" cy="105" rx="70" ry="55" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="350" cy="105" rx="70" ry="55" strokeWidth="1.6" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="235" y="40" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">NP</text>
            <text x="120" y="110" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="350" y="100" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">NP</text>
            <text x="350" y="118" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">完全</text>
            <text x="235" y="165" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">NP 中間問題</text>
            <text x="235" y="186" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">GI、FACT など（予想）</text>
        </svg>
    );
}

export function Fig4_3_1() {
    return (
        <svg viewBox="0 0 540 190" className="w-full max-w-[540px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="オラクル機械">
            <defs>
                <marker id="g431-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="g431-arrKG" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-500 dark:fill-slate-400" /></marker>
            </defs>
            <rect x="14" y="40" width="78" height="44" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="53" y="68" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">入力 w</text>
            <rect x="125" y="30" width="130" height="64" strokeWidth="1.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="56" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">オラクル機械 M</text>
            <text x="190" y="78" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">w から φ<tspan fontSize="10" dy="4">w</tspan><tspan dy="-4"> </tspan> を作る</text>
            <rect x="330" y="30" width="94" height="64" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="377" y="56" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">オラクル</text>
            <text x="377" y="78" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">SAT</text>
            <line x1="92" y1="62" x2="124" y2="62" strokeWidth="1.5" markerEnd="url(#g431-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="255" y1="50" x2="329" y2="50" strokeWidth="1.5" markerEnd="url(#g431-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="330" y1="76" x2="256" y2="76" strokeWidth="1.5" markerEnd="url(#g431-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="292" y="43" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">φ<tspan fontSize="10" dy="4">w</tspan><tspan dy="-4"> </tspan></text>
            <text x="292" y="92" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">はい／いいえ</text>
            <rect x="450" y="40" width="80" height="44" strokeWidth="1.4" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="490" y="59" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">受理／</text>
            <text x="490" y="76" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">拒否</text>
            <line x1="424" y1="62" x2="449" y2="62" strokeWidth="1.5" markerEnd="url(#g431-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="120" y="138" width="140" height="26" strokeWidth="1.2" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="190" y="156" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">φ<tspan fontSize="10" dy="4">w</tspan><tspan dy="-4"> </tspan></text>
            <text x="204" y="122" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">オラクルテープ</text>
            <line x1="190" y1="94" x2="190" y2="137" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#g431-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
        </svg>
    );
}

export function Fig4_4_1() {
    return (
        <svg viewBox="0 0 440 290" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="多項式階層">
            <line x1="220" y1="248" x2="130" y2="214" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="220" y1="248" x2="310" y2="214" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="130" y1="186" x2="130" y2="150" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="130" y1="186" x2="310" y2="150" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="310" y1="186" x2="130" y2="150" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="310" y1="186" x2="310" y2="150" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="130" y1="122" x2="220" y2="80" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="310" y1="122" x2="220" y2="80" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="220" y1="52" x2="220" y2="34" strokeWidth="1.5" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="220" y="108" fontSize="20" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">⋮</text>
            <rect x="145" y="247" width="150" height="30" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="220" y="267" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P = Σ<tspan fontSize="10" dy="4">0</tspan><tspan fontSize="10" dy="-9">p</tspan><tspan dy="5"> </tspan> = Π<tspan fontSize="10" dy="4">0</tspan><tspan fontSize="10" dy="-9">p</tspan><tspan dy="5"> </tspan></text>
            <rect x="74" y="185" width="112" height="30" strokeWidth="1.4" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="130" y="205" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Σ<tspan fontSize="10" dy="4">1</tspan><tspan fontSize="10" dy="-9">p</tspan><tspan dy="5"> </tspan> = NP</text>
            <rect x="254" y="185" width="112" height="30" strokeWidth="1.4" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="310" y="205" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Π<tspan fontSize="10" dy="4">1</tspan><tspan fontSize="10" dy="-9">p</tspan><tspan dy="5"> </tspan> = co-NP</text>
            <rect x="92" y="121" width="76" height="30" strokeWidth="1.4" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="130" y="141" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Σ<tspan fontSize="10" dy="4">2</tspan><tspan fontSize="10" dy="-9">p</tspan><tspan dy="5"> </tspan></text>
            <rect x="272" y="121" width="76" height="30" strokeWidth="1.4" className="fill-blue-500/20 stroke-slate-700 dark:stroke-slate-300" />
            <text x="310" y="141" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">Π<tspan fontSize="10" dy="4">2</tspan><tspan fontSize="10" dy="-9">p</tspan><tspan dy="5"> </tspan></text>
            <rect x="182" y="51" width="76" height="30" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="220" y="71" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">PH</text>
            <rect x="182" y="5" width="76" height="30" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="220" y="25" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">PSPACE</text>
        </svg>
    );
}

export function Fig5_1_1() {
    return (
        <svg viewBox="0 0 440 300" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="4 ビットのパリティの回路">
            <defs>
                <marker id="g511-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <text x="60" y="22" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x₁</text>
            <text x="74" y="22" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">= 1</text>
            <text x="140" y="22" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x₂</text>
            <text x="154" y="22" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">= 1</text>
            <text x="300" y="22" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x₃</text>
            <text x="314" y="22" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">= 0</text>
            <text x="380" y="22" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x₄</text>
            <text x="394" y="22" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">= 1</text>
            <line x1="60" y1="30" x2="75.7" y2="83" strokeWidth="1.5" markerEnd="url(#g511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="140" y1="30" x2="124.3" y2="83" strokeWidth="1.5" markerEnd="url(#g511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="300" y1="30" x2="315.7" y2="83" strokeWidth="1.5" markerEnd="url(#g511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="380" y1="30" x2="364.3" y2="83" strokeWidth="1.5" markerEnd="url(#g511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="50" y="81" width="100" height="54" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="100" y="110" fontSize="22" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊕</text>
            <text x="100" y="126" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">（4 ゲート）</text>
            <rect x="290" y="81" width="100" height="54" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="340" y="110" fontSize="22" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊕</text>
            <text x="340" y="126" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">（4 ゲート）</text>
            <rect x="170" y="181" width="100" height="54" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="220" y="210" fontSize="22" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">⊕</text>
            <text x="220" y="226" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">（4 ゲート）</text>
            <line x1="100" y1="135" x2="189.1" y2="180.5" strokeWidth="1.5" markerEnd="url(#g511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="340" y1="135" x2="250.9" y2="180.5" strokeWidth="1.5" markerEnd="url(#g511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="152" y="170" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0</text>
            <text x="288" y="170" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1</text>
            <line x1="220" y1="235" x2="220" y2="274" strokeWidth="1.5" markerEnd="url(#g511-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="232" y="262" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1</text>
            <text x="220" y="292" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">出力</text>
        </svg>
    );
}

export function Fig5_3_1() {
    return (
        <svg viewBox="0 0 500 240" className="w-full max-w-[500px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="誤り確率の増幅">
            <defs>
                <marker id="g531-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <rect x="14" y="85" width="52" height="40" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="40" y="110" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">x</text>
            <rect x="150" y="18" width="120" height="36" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="41" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">M(x, r₁)</text>
            <line x1="66" y1="105" x2="149.2" y2="36.6" strokeWidth="1.4" markerEnd="url(#g531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270" y1="36" x2="349.2" y2="104.3" strokeWidth="1.4" markerEnd="url(#g531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="150" y="66" width="120" height="36" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="89" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">M(x, r₂)</text>
            <line x1="66" y1="105" x2="149" y2="84.2" strokeWidth="1.4" markerEnd="url(#g531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270" y1="84" x2="349" y2="104.7" strokeWidth="1.4" markerEnd="url(#g531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="150" y="150" width="120" height="36" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="173" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">M(x, rₘ)</text>
            <line x1="66" y1="105" x2="149.2" y2="167.4" strokeWidth="1.4" markerEnd="url(#g531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="270" y1="168" x2="349.2" y2="105.6" strokeWidth="1.4" markerEnd="url(#g531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="210" y="124" fontSize="22" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">⋮</text>
            <rect x="350" y="70" width="76" height="70" strokeWidth="1.6" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="388" y="110" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">多数決</text>
            <line x1="426" y1="105" x2="455" y2="105" strokeWidth="1.5" markerEnd="url(#g531-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="478" y="110" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">答え</text>
            <text x="210" y="204" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">r₁, …, rₘ は独立な乱数</text>
            <text x="250" y="226" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1 回の誤り ≤ 1/3  ⇒  多数決の誤り ≤ 0.95ᵐ</text>
        </svg>
    );
}

export function Fig5_4_1() {
    return (
        <svg viewBox="0 0 500 290" className="w-full max-w-[500px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="生成器 G(s) = ss と見分ける回路">
            <defs>
                <marker id="g541-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <text x="14" y="28" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">s</text>
            <rect x="70" y="12" width="42" height="26" strokeWidth="1.3" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="91" y="31" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="112" y="12" width="42" height="26" strokeWidth="1.3" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="133" y="31" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="154" y="12" width="42" height="26" strokeWidth="1.3" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="175" y="31" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="196" y="12" width="42" height="26" strokeWidth="1.3" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="217" y="31" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="14" y="90" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">G(s)</text>
            <rect x="78" y="74" width="38" height="26" strokeWidth="1.3" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="97" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="116" y="74" width="38" height="26" strokeWidth="1.3" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="135" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="154" y="74" width="38" height="26" strokeWidth="1.3" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="173" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="192" y="74" width="38" height="26" strokeWidth="1.3" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="211" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="230" y="74" width="38" height="26" strokeWidth="1.3" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="249" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="268" y="74" width="38" height="26" strokeWidth="1.3" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="287" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="306" y="74" width="38" height="26" strokeWidth="1.3" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="325" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="344" y="74" width="38" height="26" strokeWidth="1.3" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="363" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <line x1="91" y1="38" x2="97" y2="74" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="91" y1="38" x2="249" y2="74" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="133" y1="38" x2="135" y2="74" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="133" y1="38" x2="287" y2="74" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="175" y1="38" x2="173" y2="74" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="175" y1="38" x2="325" y2="74" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="217" y1="38" x2="211" y2="74" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="217" y1="38" x2="363" y2="74" strokeWidth="1" strokeDasharray="3 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="14" y="172" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">C</text>
            <line x1="97" y1="100" x2="173" y2="148" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="249" y1="100" x2="173" y2="148" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="135" y1="100" x2="211" y2="148" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="287" y1="100" x2="211" y2="148" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="173" y1="100" x2="249" y2="148" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="325" y1="100" x2="249" y2="148" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="211" y1="100" x2="287" y2="148" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="363" y1="100" x2="287" y2="148" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="173" cy="156" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="173" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">=</text>
            <circle cx="211" cy="156" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="211" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">=</text>
            <circle cx="249" cy="156" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="249" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">=</text>
            <circle cx="287" cy="156" r="12" strokeWidth="1.6" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="287" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">=</text>
            <line x1="173" y1="168" x2="230" y2="218" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="211" y1="168" x2="230" y2="218" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="249" y1="168" x2="230" y2="218" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="287" y1="168" x2="230" y2="218" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="204" y="218" width="52" height="26" strokeWidth="1.5" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="230" y="236" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">AND</text>
            <line x1="230" y1="244" x2="230" y2="269" strokeWidth="1.5" markerEnd="url(#g541-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="242" y="268" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <text x="420" y="200" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">G の出力 → 確率 1</text>
            <text x="420" y="222" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">一様な 8 ビット → 確率 1/16</text>
        </svg>
    );
}

export function Fig6_1_1() {
    return (
        <svg viewBox="0 0 500 190" className="w-full max-w-[500px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="TSP のギャップ">
            <defs>
                <marker id="g611-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="g611-arrKG" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-500 dark:fill-slate-400" /></marker>
            </defs>
            <line x1="30" y1="100" x2="478" y2="100" strokeWidth="1.4" markerEnd="url(#g611-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <rect x="30" y="84" width="264" height="16" strokeWidth="1.2" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <rect x="382" y="84" width="88" height="16" strokeWidth="1.2" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <line x1="30" y1="97" x2="30" y2="103" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="30" y="120" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="118" y1="97" x2="118" y2="103" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="118" y="120" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <line x1="206" y1="97" x2="206" y2="103" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="206" y="120" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">8</text>
            <line x1="294" y1="97" x2="294" y2="103" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="294" y="120" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">12</text>
            <line x1="382" y1="97" x2="382" y2="103" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="382" y="120" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">16</text>
            <line x1="470" y1="97" x2="470" y2="103" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="470" y="120" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">20</text>
            <line x1="294" y1="30" x2="294" y2="104" strokeWidth="1.5" strokeDasharray="5 3" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="294" y="24" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ρn = 12</text>
            <circle cx="118" cy="92" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="382" cy="92" r="5" className="fill-red-600 dark:fill-red-400" />
            <text x="118" y="72" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">G<tspan fontSize="10" dy="4">1</tspan><tspan dy="-4"> </tspan> の最適値 4</text>
            <text x="426" y="72" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">G<tspan fontSize="10" dy="4">2</tspan><tspan dy="-4"> </tspan> の最適値 16 以上</text>
            <text x="162" y="148" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">近似比 3 の出力は 12 以下</text>
            <text x="338" y="170" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">ギャップ（最適値は入らない）</text>
            <line x1="294" y1="154" x2="382" y2="154" strokeWidth="1.2" markerEnd="url(#g611-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="382" y1="154" x2="294" y2="154" strokeWidth="1.2" markerEnd="url(#g611-arrKG)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="492" y="148" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">巡回路の重み →</text>
        </svg>
    );
}

export function Fig6_2_1() {
    return (
        <svg viewBox="0 0 520 270" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="グラフ非同型問題の対話">
            <defs>
                <marker id="g621-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <rect x="30" y="8" width="100" height="28" strokeWidth="1.5" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="80" y="27" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">検証者 V</text>
            <rect x="390" y="8" width="100" height="28" strokeWidth="1.5" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="440" y="27" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">証明者 P</text>
            <line x1="80" y1="36" x2="80" y2="262" strokeWidth="1.3" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="440" y1="36" x2="440" y2="262" strokeWidth="1.3" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="86" y="64" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">b = 0 と置換 π を選ぶ</text>
            <text x="86" y="80" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π: 1→3, 2→1, 3→2</text>
            <line x1="80" y1="150" x2="439" y2="150" strokeWidth="1.6" markerEnd="url(#g621-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="215" y1="112" x2="260" y2="112" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="260" y1="112" x2="305" y2="112" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="215" cy="112" r="9" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="215" cy="112" r="9" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="215" y="116" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="260" cy="112" r="9" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="260" cy="112" r="9" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="260" y="116" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="305" cy="112" r="9" strokeWidth="1.4" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <circle cx="305" cy="112" r="9" strokeWidth="1.4" className="fill-slate-500/10 stroke-slate-700 dark:stroke-slate-300" />
            <text x="305" y="116" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <text x="260" y="94" fontSize="13" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">H = π(G<tspan fontSize="10" dy="4">0</tspan><tspan dy="-4"> </tspan>)</text>
            <text x="260" y="168" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">辺 2 本の道</text>
            <line x1="440" y1="206" x2="81" y2="206" strokeWidth="1.6" markerEnd="url(#g621-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="260" y="198" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b′ = 0</text>
            <text x="434" y="100" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">H は G<tspan fontSize="10" dy="4">0</tspan><tspan dy="-4"> </tspan> と同型</text>
            <text x="434" y="118" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">（辺が 2 本）</text>
            <text x="86" y="236" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">b′ = b なので受理</text>
        </svg>
    );
}

export function Fig6_3_1() {
    return (
        <svg viewBox="0 0 480 270" className="w-full max-w-[480px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="PCP の検証者">
            <text x="20" y="24" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">ρ</text>
            <text x="110" y="24" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">選ばれる節</text>
            <text x="250" y="24" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">判定</text>
            <rect x="4" y="40" width="300" height="24" strokeWidth="1.1" className="fill-red-500/20 stroke-red-600 dark:stroke-red-400" />
            <text x="24" y="57" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">000</text>
            <text x="110" y="57" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x₁ ∨ x₂ ∨ x₃</text>
            <text x="250" y="57" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">拒否</text>
            <rect x="4" y="66" width="300" height="24" strokeWidth="1.1" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="24" y="83" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">001</text>
            <text x="110" y="83" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x₁ ∨ x₂ ∨ ¬x₃</text>
            <text x="250" y="83" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">受理</text>
            <rect x="4" y="92" width="300" height="24" strokeWidth="1.1" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="24" y="109" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">010</text>
            <text x="110" y="109" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x₁ ∨ ¬x₂ ∨ x₃</text>
            <text x="250" y="109" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">受理</text>
            <rect x="4" y="118" width="300" height="24" strokeWidth="1.1" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="24" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">011</text>
            <text x="110" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">x₁ ∨ ¬x₂ ∨ ¬x₃</text>
            <text x="250" y="135" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">受理</text>
            <rect x="4" y="144" width="300" height="24" strokeWidth="1.1" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="24" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">100</text>
            <text x="110" y="161" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">¬x₁ ∨ x₂ ∨ x₃</text>
            <text x="250" y="161" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">受理</text>
            <rect x="4" y="170" width="300" height="24" strokeWidth="1.1" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="24" y="187" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">101</text>
            <text x="110" y="187" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">¬x₁ ∨ x₂ ∨ ¬x₃</text>
            <text x="250" y="187" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">受理</text>
            <rect x="4" y="196" width="300" height="24" strokeWidth="1.1" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="24" y="213" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">110</text>
            <text x="110" y="213" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">¬x₁ ∨ ¬x₂ ∨ x₃</text>
            <text x="250" y="213" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">受理</text>
            <rect x="4" y="222" width="300" height="24" strokeWidth="1.1" className="fill-green-500/20 stroke-green-600 dark:stroke-green-400" />
            <text x="24" y="239" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">111</text>
            <text x="110" y="239" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">¬x₁ ∨ ¬x₂ ∨ ¬x₃</text>
            <text x="250" y="239" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-green-600 dark:fill-green-400">受理</text>
            <text x="396" y="58" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">証明 π = (0, 0, 0)</text>
            <rect x="357" y="70" width="26" height="26" strokeWidth="1.4" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="370" y="88" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="383" y="70" width="26" height="26" strokeWidth="1.4" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="396" y="88" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <rect x="409" y="70" width="26" height="26" strokeWidth="1.4" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" />
            <text x="422" y="88" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="396" y="114" fontSize="11" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3 ビットだけ読む</text>
            <text x="396" y="240" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">受理確率 7/8</text>
        </svg>
    );
}
