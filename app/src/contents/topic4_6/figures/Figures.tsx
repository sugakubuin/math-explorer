// 多様体論（4-6）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_1_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="原点が 2 つある直線：2 本の直線 ℝ×{0} と ℝ×{1} を x ≠ 0 で同一視した空間。2 つの原点の近傍はつねに交わるのでハウスドルフでない">
            <line x1="60" y1="84" x2="460" y2="84" strokeWidth="2.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="60" y1="174" x2="460" y2="174" strokeWidth="2.6" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="100" y1="169.5" x2="100" y2="88.5" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="150" y1="169.5" x2="150" y2="88.5" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="169.5" x2="190" y2="88.5" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="225" y1="169.5" x2="225" y2="88.5" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="295" y1="169.5" x2="295" y2="88.5" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="330" y1="169.5" x2="330" y2="88.5" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="370" y1="169.5" x2="370" y2="88.5" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="420" y1="169.5" x2="420" y2="88.5" strokeWidth="1.2" strokeDasharray="4 3" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="260" cy="84" r="5.4" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <circle cx="260" cy="174" r="5.4" strokeWidth="2.2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="272" y="76" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">原点 0₁</text>
            <text x="272" y="192" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">原点 0₂</text>
            <text x="468" y="88" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ℝ×&#123;1&#125;</text>
            <text x="468" y="178" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">ℝ×&#123;0&#125;</text>
            <text x="260" y="133" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">同一視しない</text>
            <text x="470" y="280" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">灰の破線：x ≠ 0 の点を同一視</text>
        </svg>
    );
}

export function Fig1_2_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="平面から非正の実軸を除いた集合 U の極座標チャート (r, θ)、θ ∈ (−π, π)：赤い半直線（除いた部分）には θ が定まらない">
            <defs>
                <marker id="U121-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="75" y1="140" x2="311" y2="140" strokeWidth="1.3" markerEnd="url(#U121-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="190" y1="255" x2="190" y2="19" strokeWidth="1.3" markerEnd="url(#U121-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 149.8 141.6 L 149.9 143.7 L 150.2 145.8 L 150.5 147.8 L 151 149.8 L 151.5 151.8 L 152.2 153.8 L 153 155.7 L 153.8 157.6 L 154.8 159.5 L 155.8 161.3 L 157 163 L 158.2 164.7 L 159.5 166.3 L 160.9 167.8 L 162.4 169.3 L 164 170.7 L 165.6 172 L 167.3 173.2 L 169 174.3 L 170.8 175.4 L 172.7 176.3 L 174.6 177.2 L 176.5 177.9 L 178.5 178.6 L 180.5 179.1 L 182.5 179.5 L 184.6 179.9 L 186.6 180.1 L 188.7 180.2 L 190.8 180.2 L 192.9 180.1 L 195 179.9 L 197 179.6 L 199 179.2 L 201.1 178.7 L 203 178.1 L 205 177.4 L 206.9 176.5 L 208.8 175.6 L 210.6 174.6 L 212.3 173.5 L 214 172.3 L 215.7 171 L 217.3 169.6 L 218.7 168.2 L 220.2 166.7 L 221.5 165.1 L 222.8 163.4 L 223.9 161.7 L 225 159.9 L 226 158.1 L 226.9 156.2 L 227.6 154.2 L 228.3 152.3 L 228.9 150.3 L 229.4 148.3 L 229.8 146.2 L 230 144.2 L 230.2 142.1 L 230.2 140 L 230.2 137.9 L 230 135.8 L 229.8 133.8 L 229.4 131.7 L 228.9 129.7 L 228.3 127.7 L 227.6 125.8 L 226.9 123.8 L 226 121.9 L 225 120.1 L 223.9 118.3 L 222.8 116.6 L 221.5 114.9 L 220.2 113.3 L 218.7 111.8 L 217.3 110.4 L 215.7 109 L 214 107.7 L 212.3 106.5 L 210.6 105.4 L 208.8 104.4 L 206.9 103.5 L 205 102.6 L 203 101.9 L 201.1 101.3 L 199 100.8 L 197 100.4 L 195 100.1 L 192.9 99.9 L 190.8 99.8 L 188.7 99.8 L 186.6 99.9 L 184.6 100.1 L 182.5 100.5 L 180.5 100.9 L 178.5 101.4 L 176.5 102.1 L 174.6 102.8 L 172.7 103.7 L 170.8 104.6 L 169 105.7 L 167.3 106.8 L 165.6 108 L 164 109.3 L 162.4 110.7 L 160.9 112.2 L 159.5 113.7 L 158.2 115.3 L 157 117 L 155.8 118.7 L 154.8 120.5 L 153.8 122.4 L 153 124.3 L 152.2 126.2 L 151.5 128.2 L 151 130.2 L 150.5 132.2 L 150.2 134.2 L 149.9 136.3 L 149.8 138.4" strokeWidth="1.2" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 109.6 143.2 L 109.8 147.4 L 110.3 151.5 L 111 155.6 L 111.9 159.7 L 113.1 163.7 L 114.4 167.6 L 115.9 171.5 L 117.6 175.3 L 119.6 179 L 121.7 182.6 L 124 186 L 126.4 189.4 L 129.1 192.6 L 131.9 195.7 L 134.8 198.6 L 137.9 201.4 L 141.2 204 L 144.5 206.4 L 148 208.7 L 151.6 210.8 L 155.3 212.7 L 159.1 214.3 L 163 215.8 L 167 217.1 L 171 218.2 L 175.1 219.1 L 179.2 219.8 L 183.3 220.2 L 187.4 220.5 L 191.6 220.5 L 195.8 220.3 L 199.9 219.9 L 204 219.3 L 208.1 218.4 L 212.1 217.4 L 216.1 216.2 L 220 214.7 L 223.8 213.1 L 227.5 211.2 L 231.2 209.2 L 234.7 207 L 238.1 204.6 L 241.4 202 L 244.5 199.2 L 247.5 196.4 L 250.3 193.3 L 253 190.1 L 255.5 186.8 L 257.8 183.3 L 260 179.8 L 261.9 176.1 L 263.7 172.3 L 265.3 168.5 L 266.7 164.6 L 267.8 160.6 L 268.8 156.5 L 269.5 152.4 L 270.1 148.3 L 270.4 144.2 L 270.5 140 L 270.4 135.8 L 270.1 131.7 L 269.5 127.6 L 268.8 123.5 L 267.8 119.4 L 266.7 115.4 L 265.3 111.5 L 263.7 107.7 L 261.9 103.9 L 260 100.2 L 257.8 96.7 L 255.5 93.2 L 253 89.9 L 250.3 86.7 L 247.5 83.6 L 244.5 80.8 L 241.4 78 L 238.1 75.4 L 234.7 73 L 231.2 70.8 L 227.5 68.8 L 223.8 66.9 L 220 65.3 L 216.1 63.8 L 212.1 62.6 L 208.1 61.6 L 204 60.7 L 199.9 60.1 L 195.8 59.7 L 191.6 59.5 L 187.4 59.5 L 183.3 59.8 L 179.2 60.2 L 175.1 60.9 L 171 61.8 L 167 62.9 L 163 64.2 L 159.1 65.7 L 155.3 67.3 L 151.6 69.2 L 148 71.3 L 144.5 73.6 L 141.2 76 L 137.9 78.6 L 134.8 81.4 L 131.9 84.3 L 129.1 87.4 L 126.4 90.6 L 124 94 L 121.7 97.4 L 119.6 101 L 117.6 104.7 L 115.9 108.5 L 114.4 112.4 L 113.1 116.3 L 111.9 120.3 L 111 124.4 L 110.3 128.5 L 109.8 132.6 L 109.6 136.8" strokeWidth="1.2" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="95.4" y2="194.6" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="135.4" y2="234.6" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="190" y2="249.2" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="244.6" y2="234.6" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="284.6" y2="194.6" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="284.6" y2="85.4" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="244.6" y2="45.4" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="190" y2="30.8" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="135.4" y2="45.4" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="95.4" y2="85.4" strokeWidth="1.0" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="75" y2="140" strokeWidth="4.0" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="190" y1="140" x2="259" y2="88.2" strokeWidth="2.4" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 215.9 140 L 215.9 139.4 L 215.9 138.9 L 215.8 138.3 L 215.8 137.8 L 215.7 137.2 L 215.7 136.7 L 215.6 136.1 L 215.5 135.6 L 215.4 135 L 215.3 134.5 L 215.2 134 L 215 133.4 L 214.9 132.9 L 214.7 132.3 L 214.5 131.8 L 214.4 131.3 L 214.2 130.8 L 214 130.3 L 213.8 129.7 L 213.5 129.2 L 213.3 128.7 L 213 128.2 L 212.8 127.7 L 212.5 127.3 L 212.2 126.8 L 212 126.3 L 211.7 125.8 L 211.3 125.4 L 211 124.9 L 210.7 124.5" strokeWidth="2.0" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <circle cx="259" cy="88.2" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="267" y="82.2" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(x, y)</text>
            <text x="206.1" y="135.1" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">θ</text>
            <text x="221.6" y="98.3" fontSize="14" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">r</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：φ(x, y) = (r, θ)</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：除いた非正の実軸</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">θ ∈ (−π, π)</text>
        </svg>
    );
}

export function Fig1_2_2() {
    return (
        <svg viewBox="0 0 640 320" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="円周の立体射影：北極 N から点 P を通る直線が x 軸と交わる点が u = x/(1 − y)、南極 S からは v = x/(1 + y)。P = (cos 50°, sin 50°) では u ≈ 2.75、v ≈ 0.36 で uv = 1">
            <defs>
                <marker id="U122-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="30" y1="108" x2="451.6" y2="108" strokeWidth="1.3" markerEnd="url(#U122-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 290.4 108 L 290.3 104.8 L 290.1 101.5 L 289.6 98.3 L 289 95.1 L 288.3 92 L 287.4 88.8 L 286.3 85.8 L 285 82.8 L 283.6 79.9 L 282.1 77 L 280.4 74.2 L 278.6 71.6 L 276.6 69 L 274.5 66.5 L 272.2 64.2 L 269.9 61.9 L 267.4 59.8 L 264.8 57.8 L 262.2 56 L 259.4 54.3 L 256.5 52.8 L 253.6 51.4 L 250.6 50.1 L 247.6 49 L 244.4 48.1 L 241.3 47.4 L 238.1 46.8 L 234.9 46.3 L 231.6 46.1 L 228.4 46 L 225.2 46.1 L 221.9 46.3 L 218.7 46.8 L 215.5 47.4 L 212.4 48.1 L 209.2 49 L 206.2 50.1 L 203.2 51.4 L 200.3 52.8 L 197.4 54.3 L 194.6 56 L 192 57.8 L 189.4 59.8 L 186.9 61.9 L 184.6 64.2 L 182.3 66.5 L 180.2 69 L 178.2 71.6 L 176.4 74.2 L 174.7 77 L 173.2 79.9 L 171.8 82.8 L 170.5 85.8 L 169.4 88.8 L 168.5 92 L 167.8 95.1 L 167.2 98.3 L 166.7 101.5 L 166.5 104.8 L 166.4 108 L 166.5 111.2 L 166.7 114.5 L 167.2 117.7 L 167.8 120.9 L 168.5 124 L 169.4 127.2 L 170.5 130.2 L 171.8 133.2 L 173.2 136.1 L 174.7 139 L 176.4 141.8 L 178.2 144.4 L 180.2 147 L 182.3 149.5 L 184.6 151.8 L 186.9 154.1 L 189.4 156.2 L 192 158.2 L 194.6 160 L 197.4 161.7 L 200.3 163.2 L 203.2 164.6 L 206.2 165.9 L 209.2 167 L 212.4 167.9 L 215.5 168.6 L 218.7 169.2 L 221.9 169.7 L 225.2 169.9 L 228.4 170 L 231.6 169.9 L 234.9 169.7 L 238.1 169.2 L 241.3 168.6 L 244.4 167.9 L 247.6 167 L 250.6 165.9 L 253.6 164.6 L 256.5 163.2 L 259.4 161.7 L 262.2 160 L 264.8 158.2 L 267.4 156.2 L 269.9 154.1 L 272.2 151.8 L 274.5 149.5 L 276.6 147 L 278.6 144.4 L 280.4 141.8 L 282.1 139 L 283.6 136.1 L 285 133.2 L 286.3 130.2 L 287.4 127.2 L 288.3 124 L 289 120.9 L 289.6 117.7 L 290.1 114.5 L 290.3 111.2 L 290.4 108 Z" strokeWidth="2.4" fill="none" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="228.4" y1="46" x2="398.7" y2="108" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="228.4" y1="170" x2="251" y2="108" strokeWidth="2.2" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="228.4" y1="170" x2="268.3" y2="60.5" strokeWidth="2.2" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="228.4" cy="46" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="228.4" cy="170" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="268.3" cy="60.5" r="5.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="398.7" cy="108" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="251" cy="108" r="5" className="fill-red-600 dark:fill-red-400" />
            <text x="238.4" y="40" fontSize="16" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">N</text>
            <text x="238.4" y="186" fontSize="16" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">S</text>
            <text x="276.3" y="52.5" fontSize="16" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="398.7" y="128" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">u ≈ 2.75</text>
            <text x="249" y="128" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">v ≈ 0.36</text>
            <text x="450" y="60" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：N からの射影 u = x/(1 − y)</text>
            <text x="450" y="84" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：S からの射影 v = x/(1 + y)</text>
            <text x="450" y="116" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">uv = x²/(1 − y²) = 1</text>
        </svg>
    );
}

export function Fig1_4_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="トーラス T² = S¹ × S¹：角 θ₁（長いまわり）と θ₂（短いまわり）が局所座標。座標変換は各成分に 2π の整数倍を加えるだけ">
            <ellipse cx="200" cy="150" rx="150" ry="90" strokeWidth="2.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="200" cy="154" rx="62" ry="24" strokeWidth="2.2" className="fill-slate-500/10 stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="200" cy="154" rx="106" ry="56" strokeWidth="2.2" fill="none" strokeDasharray="7 4" className="stroke-green-600 dark:stroke-green-400" />
            <ellipse cx="94" cy="154" rx="12" ry="40" strokeWidth="2.4" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <text x="260" y="218" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">θ₁</text>
            <text x="65" y="154" fontSize="16" textAnchor="end" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">θ₂</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">緑の破線：θ₂ = 一定</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：θ₁ = 一定</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(θ₁, θ₂) ∈ (0, 2π) × (0, 2π)</text>
            <text x="400" y="170" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">座標変換：θᵢ ↦ θᵢ + 2πkᵢ</text>
        </svg>
    );
}

export function Fig1_5_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ℝ = (−∞, 1) ∪ (−1, ∞) に従属する 1 の分割：ψ(x) = h(1/2 − x)/(h(1/2 − x) + h(x + 1/2))（h(t) = e^{−1/t}（t > 0）、h(t) = 0（t ≤ 0））と 1 − ψ">
            <defs>
                <marker id="U151-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="50" y1="225" x2="450" y2="225" strokeWidth="1.3" markerEnd="url(#U151-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="250" y1="241" x2="250" y2="33" strokeWidth="1.1" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 50 65 L 51 65 L 52 65 L 53 65 L 54 65 L 55 65 L 56 65 L 57 65 L 58 65 L 59 65 L 60 65 L 61 65 L 62 65 L 63 65 L 64 65 L 65 65 L 66 65 L 67 65 L 68 65 L 69 65 L 70 65 L 71 65 L 72 65 L 73 65 L 74 65 L 75 65 L 76 65 L 77 65 L 78 65 L 79 65 L 80 65 L 81 65 L 82 65 L 83 65 L 84 65 L 85 65 L 86 65 L 87 65 L 88 65 L 89 65 L 90 65 L 91 65 L 92 65 L 93 65 L 94 65 L 95 65 L 96 65 L 97 65 L 98 65 L 99 65 L 100 65 L 101 65 L 102 65 L 103 65 L 104 65 L 105 65 L 106 65 L 107 65 L 108 65 L 109 65 L 110 65 L 111 65 L 112 65 L 113 65 L 114 65 L 115 65 L 116 65 L 117 65 L 118 65 L 119 65 L 120 65 L 121 65 L 122 65 L 123 65 L 124 65 L 125 65 L 126 65 L 127 65 L 128 65 L 129 65 L 130 65 L 131 65 L 132 65 L 133 65 L 134 65 L 135 65 L 136 65 L 137 65 L 138 65 L 139 65 L 140 65 L 141 65 L 142 65 L 143 65 L 144 65 L 145 65 L 146 65 L 147 65 L 148 65 L 149 65 L 150 65 L 151 65 L 152 65 L 153 65 L 154 65 L 155 65 L 156 65 L 157 65 L 158 65 L 159 65 L 160 65 L 161 65 L 162 65 L 163 65 L 164 65 L 165 65 L 166 65 L 167 65 L 168 65 L 169 65 L 170 65 L 171 65 L 172 65 L 173 65 L 174 65 L 175 65 L 176 65 L 177 65 L 178 65 L 179 65 L 180 65 L 181 65 L 182 65 L 183 65 L 184 65 L 185 65 L 186 65 L 187 65 L 188 65 L 189 65 L 190 65 L 191 65 L 192 65 L 193 65 L 194 65 L 195 65 L 196 65 L 197 65 L 198 65 L 199 65 L 200 65 L 201 65 L 202 65 L 203 65 L 204 65 L 205 65 L 206 65 L 207 65 L 208 65 L 209 65 L 210 65 L 211 65.1 L 212 65.1 L 213 65.2 L 214 65.4 L 215 65.7 L 216 66 L 217 66.5 L 218 67.1 L 219 67.8 L 220 68.7 L 221 69.7 L 222 70.9 L 223 72.2 L 224 73.7 L 225 75.4 L 226 77.2 L 227 79.1 L 228 81.2 L 229 83.4 L 230 85.7 L 231 88.2 L 232 90.7 L 233 93.3 L 234 96 L 235 98.8 L 236 101.6 L 237 104.5 L 238 107.4 L 239 110.4 L 240 113.5 L 241 116.5 L 242 119.6 L 243 122.8 L 244 125.9 L 245 129.1 L 246 132.2 L 247 135.4 L 248 138.6 L 249 141.8 L 250 145 L 251 148.2 L 252 151.4 L 253 154.6 L 254 157.8 L 255 160.9 L 256 164.1 L 257 167.2 L 258 170.4 L 259 173.5 L 260 176.5 L 261 179.6 L 262 182.6 L 263 185.5 L 264 188.4 L 265 191.2 L 266 194 L 267 196.7 L 268 199.3 L 269 201.8 L 270 204.3 L 271 206.6 L 272 208.8 L 273 210.9 L 274 212.8 L 275 214.6 L 276 216.3 L 277 217.8 L 278 219.1 L 279 220.3 L 280 221.3 L 281 222.2 L 282 222.9 L 283 223.5 L 284 224 L 285 224.3 L 286 224.6 L 287 224.8 L 288 224.9 L 289 224.9 L 290 225 L 291 225 L 292 225 L 293 225 L 294 225 L 295 225 L 296 225 L 297 225 L 298 225 L 299 225 L 300 225 L 301 225 L 302 225 L 303 225 L 304 225 L 305 225 L 306 225 L 307 225 L 308 225 L 309 225 L 310 225 L 311 225 L 312 225 L 313 225 L 314 225 L 315 225 L 316 225 L 317 225 L 318 225 L 319 225 L 320 225 L 321 225 L 322 225 L 323 225 L 324 225 L 325 225 L 326 225 L 327 225 L 328 225 L 329 225 L 330 225 L 331 225 L 332 225 L 333 225 L 334 225 L 335 225 L 336 225 L 337 225 L 338 225 L 339 225 L 340 225 L 341 225 L 342 225 L 343 225 L 344 225 L 345 225 L 346 225 L 347 225 L 348 225 L 349 225 L 350 225 L 351 225 L 352 225 L 353 225 L 354 225 L 355 225 L 356 225 L 357 225 L 358 225 L 359 225 L 360 225 L 361 225 L 362 225 L 363 225 L 364 225 L 365 225 L 366 225 L 367 225 L 368 225 L 369 225 L 370 225 L 371 225 L 372 225 L 373 225 L 374 225 L 375 225 L 376 225 L 377 225 L 378 225 L 379 225 L 380 225 L 381 225 L 382 225 L 383 225 L 384 225 L 385 225 L 386 225 L 387 225 L 388 225 L 389 225 L 390 225 L 391 225 L 392 225 L 393 225 L 394 225 L 395 225 L 396 225 L 397 225 L 398 225 L 399 225 L 400 225 L 401 225 L 402 225 L 403 225 L 404 225 L 405 225 L 406 225 L 407 225 L 408 225 L 409 225 L 410 225 L 411 225 L 412 225 L 413 225 L 414 225 L 415 225 L 416 225 L 417 225 L 418 225 L 419 225 L 420 225 L 421 225 L 422 225 L 423 225 L 424 225 L 425 225 L 426 225 L 427 225 L 428 225 L 429 225 L 430 225 L 431 225 L 432 225 L 433 225 L 434 225 L 435 225 L 436 225 L 437 225 L 438 225 L 439 225 L 440 225 L 441 225 L 442 225 L 443 225 L 444 225 L 445 225 L 446 225 L 447 225 L 448 225 L 449 225 L 450 225" strokeWidth="2.8" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 50 225 L 51 225 L 52 225 L 53 225 L 54 225 L 55 225 L 56 225 L 57 225 L 58 225 L 59 225 L 60 225 L 61 225 L 62 225 L 63 225 L 64 225 L 65 225 L 66 225 L 67 225 L 68 225 L 69 225 L 70 225 L 71 225 L 72 225 L 73 225 L 74 225 L 75 225 L 76 225 L 77 225 L 78 225 L 79 225 L 80 225 L 81 225 L 82 225 L 83 225 L 84 225 L 85 225 L 86 225 L 87 225 L 88 225 L 89 225 L 90 225 L 91 225 L 92 225 L 93 225 L 94 225 L 95 225 L 96 225 L 97 225 L 98 225 L 99 225 L 100 225 L 101 225 L 102 225 L 103 225 L 104 225 L 105 225 L 106 225 L 107 225 L 108 225 L 109 225 L 110 225 L 111 225 L 112 225 L 113 225 L 114 225 L 115 225 L 116 225 L 117 225 L 118 225 L 119 225 L 120 225 L 121 225 L 122 225 L 123 225 L 124 225 L 125 225 L 126 225 L 127 225 L 128 225 L 129 225 L 130 225 L 131 225 L 132 225 L 133 225 L 134 225 L 135 225 L 136 225 L 137 225 L 138 225 L 139 225 L 140 225 L 141 225 L 142 225 L 143 225 L 144 225 L 145 225 L 146 225 L 147 225 L 148 225 L 149 225 L 150 225 L 151 225 L 152 225 L 153 225 L 154 225 L 155 225 L 156 225 L 157 225 L 158 225 L 159 225 L 160 225 L 161 225 L 162 225 L 163 225 L 164 225 L 165 225 L 166 225 L 167 225 L 168 225 L 169 225 L 170 225 L 171 225 L 172 225 L 173 225 L 174 225 L 175 225 L 176 225 L 177 225 L 178 225 L 179 225 L 180 225 L 181 225 L 182 225 L 183 225 L 184 225 L 185 225 L 186 225 L 187 225 L 188 225 L 189 225 L 190 225 L 191 225 L 192 225 L 193 225 L 194 225 L 195 225 L 196 225 L 197 225 L 198 225 L 199 225 L 200 225 L 201 225 L 202 225 L 203 225 L 204 225 L 205 225 L 206 225 L 207 225 L 208 225 L 209 225 L 210 225 L 211 224.9 L 212 224.9 L 213 224.8 L 214 224.6 L 215 224.3 L 216 224 L 217 223.5 L 218 222.9 L 219 222.2 L 220 221.3 L 221 220.3 L 222 219.1 L 223 217.8 L 224 216.3 L 225 214.6 L 226 212.8 L 227 210.9 L 228 208.8 L 229 206.6 L 230 204.3 L 231 201.8 L 232 199.3 L 233 196.7 L 234 194 L 235 191.2 L 236 188.4 L 237 185.5 L 238 182.6 L 239 179.6 L 240 176.5 L 241 173.5 L 242 170.4 L 243 167.2 L 244 164.1 L 245 160.9 L 246 157.8 L 247 154.6 L 248 151.4 L 249 148.2 L 250 145 L 251 141.8 L 252 138.6 L 253 135.4 L 254 132.2 L 255 129.1 L 256 125.9 L 257 122.8 L 258 119.6 L 259 116.5 L 260 113.5 L 261 110.4 L 262 107.4 L 263 104.5 L 264 101.6 L 265 98.8 L 266 96 L 267 93.3 L 268 90.7 L 269 88.2 L 270 85.7 L 271 83.4 L 272 81.2 L 273 79.1 L 274 77.2 L 275 75.4 L 276 73.7 L 277 72.2 L 278 70.9 L 279 69.7 L 280 68.7 L 281 67.8 L 282 67.1 L 283 66.5 L 284 66 L 285 65.7 L 286 65.4 L 287 65.2 L 288 65.1 L 289 65.1 L 290 65 L 291 65 L 292 65 L 293 65 L 294 65 L 295 65 L 296 65 L 297 65 L 298 65 L 299 65 L 300 65 L 301 65 L 302 65 L 303 65 L 304 65 L 305 65 L 306 65 L 307 65 L 308 65 L 309 65 L 310 65 L 311 65 L 312 65 L 313 65 L 314 65 L 315 65 L 316 65 L 317 65 L 318 65 L 319 65 L 320 65 L 321 65 L 322 65 L 323 65 L 324 65 L 325 65 L 326 65 L 327 65 L 328 65 L 329 65 L 330 65 L 331 65 L 332 65 L 333 65 L 334 65 L 335 65 L 336 65 L 337 65 L 338 65 L 339 65 L 340 65 L 341 65 L 342 65 L 343 65 L 344 65 L 345 65 L 346 65 L 347 65 L 348 65 L 349 65 L 350 65 L 351 65 L 352 65 L 353 65 L 354 65 L 355 65 L 356 65 L 357 65 L 358 65 L 359 65 L 360 65 L 361 65 L 362 65 L 363 65 L 364 65 L 365 65 L 366 65 L 367 65 L 368 65 L 369 65 L 370 65 L 371 65 L 372 65 L 373 65 L 374 65 L 375 65 L 376 65 L 377 65 L 378 65 L 379 65 L 380 65 L 381 65 L 382 65 L 383 65 L 384 65 L 385 65 L 386 65 L 387 65 L 388 65 L 389 65 L 390 65 L 391 65 L 392 65 L 393 65 L 394 65 L 395 65 L 396 65 L 397 65 L 398 65 L 399 65 L 400 65 L 401 65 L 402 65 L 403 65 L 404 65 L 405 65 L 406 65 L 407 65 L 408 65 L 409 65 L 410 65 L 411 65 L 412 65 L 413 65 L 414 65 L 415 65 L 416 65 L 417 65 L 418 65 L 419 65 L 420 65 L 421 65 L 422 65 L 423 65 L 424 65 L 425 65 L 426 65 L 427 65 L 428 65 L 429 65 L 430 65 L 431 65 L 432 65 L 433 65 L 434 65 L 435 65 L 436 65 L 437 65 L 438 65 L 439 65 L 440 65 L 441 65 L 442 65 L 443 65 L 444 65 L 445 65 L 446 65 L 447 65 L 448 65 L 449 65 L 450 65" strokeWidth="2.8" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="150" y1="222" x2="150" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="150" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">−1</text>
            <line x1="200" y1="222" x2="200" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="200" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">−1/2</text>
            <line x1="300" y1="222" x2="300" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="300" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1/2</text>
            <line x1="350" y1="222" x2="350" y2="228" strokeWidth="1" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="350" y="241" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <text x="244" y="69" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="50" y1="244.2" x2="350" y2="244.2" strokeWidth="2.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="150" y1="252.2" x2="450" y2="252.2" strokeWidth="2.0" className="stroke-red-600 dark:stroke-red-400" />
            <text x="470" y="60" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：ψ（台は (−∞, 1/2]）</text>
            <text x="470" y="84" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：1 − ψ（台は [−1/2, ∞)）</text>
            <text x="470" y="116" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">下の線：被覆する 2 つの開集合</text>
        </svg>
    );
}

export function Fig2_2_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="平面の極座標での座標ベクトル：∂/∂r = cos θ ∂/∂x + sin θ ∂/∂y（長さ 1）、∂/∂θ = −r sin θ ∂/∂x + r cos θ ∂/∂y（長さ r）。点 (r, θ) = (2, 40°)">
            <defs>
                <marker id="U222-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="U222-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="U222-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="75" y1="140" x2="311" y2="140" strokeWidth="1.3" markerEnd="url(#U222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="190" y1="255" x2="190" y2="19" strokeWidth="1.3" markerEnd="url(#U222-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 266.7 140 L 266.6 136 L 266.2 132 L 265.7 128 L 265 124.1 L 264.1 120.2 L 262.9 116.3 L 261.6 112.5 L 260 108.8 L 258.3 105.2 L 256.4 101.7 L 254.3 98.2 L 252 94.9 L 249.6 91.8 L 247 88.7 L 244.2 85.8 L 241.3 83 L 238.2 80.4 L 235.1 78 L 231.8 75.7 L 228.3 73.6 L 224.8 71.7 L 221.2 70 L 217.5 68.4 L 213.7 67.1 L 209.8 65.9 L 205.9 65 L 202 64.3 L 198 63.8 L 194 63.4 L 190 63.3 L 186 63.4 L 182 63.8 L 178 64.3 L 174.1 65 L 170.2 65.9 L 166.3 67.1 L 162.5 68.4 L 158.8 70 L 155.2 71.7 L 151.7 73.6 L 148.2 75.7 L 144.9 78 L 141.8 80.4 L 138.7 83 L 135.8 85.8 L 133 88.7 L 130.4 91.8 L 128 94.9 L 125.7 98.2 L 123.6 101.7 L 121.7 105.2 L 120 108.8 L 118.4 112.5 L 117.1 116.3 L 115.9 120.2 L 115 124.1 L 114.3 128 L 113.8 132 L 113.4 136 L 113.3 140 L 113.4 144 L 113.8 148 L 114.3 152 L 115 155.9 L 115.9 159.8 L 117.1 163.7 L 118.4 167.5 L 120 171.2 L 121.7 174.8 L 123.6 178.3 L 125.7 181.8 L 128 185.1 L 130.4 188.2 L 133 191.3 L 135.8 194.2 L 138.7 197 L 141.8 199.6 L 144.9 202 L 148.2 204.3 L 151.7 206.4 L 155.2 208.3 L 158.8 210 L 162.5 211.6 L 166.3 212.9 L 170.2 214.1 L 174.1 215 L 178 215.7 L 182 216.2 L 186 216.6 L 190 216.7 L 194 216.6 L 198 216.2 L 202 215.7 L 205.9 215 L 209.8 214.1 L 213.7 212.9 L 217.5 211.6 L 221.2 210 L 224.8 208.3 L 228.3 206.4 L 231.8 204.3 L 235.1 202 L 238.2 199.6 L 241.3 197 L 244.2 194.2 L 247 191.3 L 249.6 188.2 L 252 185.1 L 254.3 181.8 L 256.4 178.3 L 258.3 174.8 L 260 171.2 L 261.6 167.5 L 262.9 163.7 L 264.1 159.8 L 265 155.9 L 265.7 152 L 266.2 148 L 266.6 144 L 266.7 140 Z" strokeWidth="1.4" fill="none" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="140" x2="278.1" y2="66.1" strokeWidth="1.0" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="248.7" y1="90.7" x2="278.1" y2="66.1" strokeWidth="2.4" markerEnd="url(#U222-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="248.7" y1="90.7" x2="199.4" y2="32" strokeWidth="2.4" markerEnd="url(#U222-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="248.7" cy="90.7" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="284.1" y="80.1" fontSize="15" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">∂/∂r</text>
            <text x="191.4" y="28" fontSize="15" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">∂/∂θ</text>
            <text x="256.7" y="108.7" fontSize="15" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">P</text>
            <text x="216.8" y="132.3" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-green-600 dark:fill-green-400">θ</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：∂/∂r（動径方向、長さ 1）</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：∂/∂θ（接線方向、長さ r = 2）</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2 つは直交する</text>
        </svg>
    );
}

export function Fig3_1_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="F : ℝ → S¹、F(t) = (cos t, sin t)：長さ 2π 未満の開区間は開弧に微分同相に移る（局所微分同相）。F(0) = F(2π) なので単射ではなく、微分同相写像でない">
            <defs>
                <marker id="U311-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="30" y1="138" x2="297.3" y2="138" strokeWidth="1.4" markerEnd="url(#U311-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="46.5" cy="138" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <text x="46.5" y="156" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <circle cx="98.3" cy="138" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <text x="98.3" y="156" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π/2</text>
            <circle cx="150.2" cy="138" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <text x="150.2" y="156" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">π</text>
            <circle cx="202" cy="138" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <text x="202" y="156" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3π/2</text>
            <circle cx="253.8" cy="138" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <text x="253.8" y="156" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2π</text>
            <line x1="46.5" y1="138" x2="253.8" y2="138" strokeWidth="3.6" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="300" y1="118" x2="360" y2="118" strokeWidth="1.8" markerEnd="url(#U311-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="330" y="110" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F</text>
            <path d="M 553 138 L 552.9 134.3 L 552.6 130.7 L 552.1 127 L 551.5 123.4 L 550.6 119.9 L 549.6 116.4 L 548.4 112.9 L 546.9 109.5 L 545.4 106.2 L 543.6 103 L 541.7 99.9 L 539.6 96.9 L 537.4 93.9 L 535 91.2 L 532.5 88.5 L 529.8 86 L 527.1 83.6 L 524.1 81.4 L 521.1 79.3 L 518 77.4 L 514.8 75.6 L 511.5 74.1 L 508.1 72.6 L 504.6 71.4 L 501.1 70.4 L 497.6 69.5 L 494 68.9 L 490.3 68.4 L 486.7 68.1 L 483 68 L 479.3 68.1 L 475.7 68.4 L 472 68.9 L 468.4 69.5 L 464.9 70.4 L 461.4 71.4 L 457.9 72.6 L 454.5 74.1 L 451.2 75.6 L 448 77.4 L 444.9 79.3 L 441.9 81.4 L 438.9 83.6 L 436.2 86 L 433.5 88.5 L 431 91.2 L 428.6 93.9 L 426.4 96.9 L 424.3 99.9 L 422.4 103 L 420.6 106.2 L 419.1 109.5 L 417.6 112.9 L 416.4 116.4 L 415.4 119.9 L 414.5 123.4 L 413.9 127 L 413.4 130.7 L 413.1 134.3 L 413 138 L 413.1 141.7 L 413.4 145.3 L 413.9 149 L 414.5 152.6 L 415.4 156.1 L 416.4 159.6 L 417.6 163.1 L 419.1 166.5 L 420.6 169.8 L 422.4 173 L 424.3 176.1 L 426.4 179.1 L 428.6 182.1 L 431 184.8 L 433.5 187.5 L 436.2 190 L 438.9 192.4 L 441.9 194.6 L 444.9 196.7 L 448 198.6 L 451.2 200.4 L 454.5 201.9 L 457.9 203.4 L 461.4 204.6 L 464.9 205.6 L 468.4 206.5 L 472 207.1 L 475.7 207.6 L 479.3 207.9 L 483 208 L 486.7 207.9 L 490.3 207.6 L 494 207.1 L 497.6 206.5 L 501.1 205.6 L 504.6 204.6 L 508.1 203.4 L 511.5 201.9 L 514.8 200.4 L 518 198.6 L 521.1 196.7 L 524.1 194.6 L 527.1 192.4 L 529.8 190 L 532.5 187.5 L 535 184.8 L 537.4 182.1 L 539.6 179.1 L 541.7 176.1 L 543.6 173 L 545.4 169.8 L 546.9 166.5 L 548.4 163.1 L 549.6 159.6 L 550.6 156.1 L 551.5 152.6 L 552.1 149 L 552.6 145.3 L 552.9 141.7 L 553 138 Z" strokeWidth="3.0" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="553" cy="138" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="483" cy="68" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="413" cy="138" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="483" cy="208" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="553" cy="138" r="4.2" className="fill-blue-600 dark:fill-blue-400" />
            <text x="561" y="158" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">F(0) = F(2π)</text>
            <text x="491" y="60" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F(π/2)</text>
            <text x="405" y="142" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F(π)</text>
            <text x="491" y="226" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">F(3π/2)</text>
            <text x="130" y="235" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">ℝ（区間 [0, 2π] を示す）</text>
            <text x="497" y="262" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">S¹</text>
        </svg>
    );
}

export function Fig3_3_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="β(t) = (sin 2t, sin t)（−π < t < π）：単射なはめ込みだが像は 8 の字。t → ±π で原点に近づく（○）ので、像への同相写像でなく埋め込みでない">
            <defs>
                <marker id="U331-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="60" y1="161.5" x2="339" y2="161.5" strokeWidth="1.3" markerEnd="url(#U331-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="196.5" y1="298" x2="196.5" y2="19" strokeWidth="1.3" markerEnd="url(#U331-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 200.7 163.6 L 204 165.2 L 207.2 166.9 L 210.5 168.5 L 213.7 170.1 L 217 171.8 L 220.2 173.4 L 223.3 175 L 226.5 176.7 L 229.6 178.3 L 232.7 179.9 L 235.8 181.5 L 238.8 183.1 L 241.8 184.7 L 244.7 186.3 L 247.6 187.9 L 250.4 189.5 L 253.2 191.1 L 256 192.6 L 258.6 194.2 L 261.2 195.7 L 263.8 197.3 L 266.3 198.8 L 268.7 200.3 L 271 201.9 L 273.3 203.4 L 275.5 204.9 L 277.6 206.4 L 279.7 207.8 L 281.6 209.3 L 283.5 210.8 L 285.3 212.2 L 287 213.6 L 288.6 215 L 290.1 216.4 L 291.6 217.8 L 292.9 219.2 L 294.2 220.6 L 295.3 221.9 L 296.4 223.3 L 297.3 224.6 L 298.2 225.9 L 299 227.2 L 299.6 228.4 L 300.2 229.7 L 300.7 230.9 L 301 232.1 L 301.3 233.3 L 301.4 234.5 L 301.5 235.7 L 301.5 236.9 L 301.3 238 L 301.1 239.1 L 300.7 240.2 L 300.2 241.3 L 299.7 242.3 L 299 243.4 L 298.3 244.4 L 297.4 245.4 L 296.5 246.3 L 295.4 247.3 L 294.3 248.2 L 293 249.1 L 291.7 250 L 290.3 250.9 L 288.7 251.8 L 287.1 252.6 L 285.4 253.4 L 283.6 254.2 L 281.8 254.9 L 279.8 255.7 L 277.8 256.4 L 275.7 257.1 L 273.5 257.7 L 271.2 258.4 L 268.9 259 L 266.5 259.6 L 264 260.2 L 261.4 260.7 L 258.8 261.2 L 256.2 261.7 L 253.4 262.2 L 250.7 262.7 L 247.8 263.1 L 244.9 263.5 L 242 263.9 L 239 264.2 L 236 264.6 L 233 264.9 L 229.9 265.1 L 226.7 265.4 L 223.6 265.6 L 220.4 265.8 L 217.2 266 L 214 266.1 L 210.7 266.3 L 207.5 266.4 L 204.2 266.4 L 201 266.5 L 197.7 266.5 L 194.4 266.5 L 191.1 266.5 L 187.9 266.4 L 184.6 266.3 L 181.3 266.2 L 178.1 266.1 L 174.9 265.9 L 171.7 265.8 L 168.5 265.5 L 165.4 265.3 L 162.3 265.1 L 159.2 264.8 L 156.1 264.5 L 153.1 264.1 L 150.2 263.8 L 147.2 263.4 L 144.4 263 L 141.6 262.5 L 138.8 262.1 L 136.1 261.6 L 133.4 261.1 L 130.8 260.6 L 128.3 260 L 125.9 259.4 L 123.5 258.8 L 121.1 258.2 L 118.9 257.6 L 116.7 256.9 L 114.6 256.2 L 112.6 255.5 L 110.7 254.7 L 108.9 254 L 107.1 253.2 L 105.4 252.4 L 103.8 251.5 L 102.3 250.7 L 100.9 249.8 L 99.6 248.9 L 98.4 248 L 97.3 247 L 96.3 246.1 L 95.3 245.1 L 94.5 244.1 L 93.8 243.1 L 93.1 242 L 92.6 241 L 92.2 239.9 L 91.9 238.8 L 91.6 237.7 L 91.5 236.5 L 91.5 235.4 L 91.6 234.2 L 91.8 233 L 92.1 231.8 L 92.5 230.6 L 92.9 229.3 L 93.5 228.1 L 94.2 226.8 L 95 225.5 L 95.9 224.2 L 96.9 222.9 L 98 221.5 L 99.2 220.2 L 100.4 218.8 L 101.8 217.4 L 103.3 216 L 104.8 214.6 L 106.5 213.2 L 108.2 211.8 L 110 210.3 L 111.9 208.9 L 113.9 207.4 L 116 205.9 L 118.1 204.5 L 120.3 202.9 L 122.6 201.4 L 125 199.9 L 127.4 198.4 L 129.9 196.9 L 132.5 195.3 L 135.1 193.7 L 137.8 192.2 L 140.6 190.6 L 143.4 189 L 146.2 187.4 L 149.1 185.9 L 152.1 184.3 L 155.1 182.7 L 158.1 181.1 L 161.1 179.4 L 164.3 177.8 L 167.4 176.2 L 170.6 174.6 L 173.7 172.9 L 176.9 171.3 L 180.2 169.7 L 183.4 168.1 L 186.7 166.4 L 189.9 164.8 L 193.2 163.1 L 196.5 161.5 L 199.8 159.9 L 203.1 158.2 L 206.3 156.6 L 209.6 154.9 L 212.8 153.3 L 216.1 151.7 L 219.3 150.1 L 222.4 148.4 L 225.6 146.8 L 228.7 145.2 L 231.9 143.6 L 234.9 141.9 L 237.9 140.3 L 240.9 138.7 L 243.9 137.1 L 246.8 135.6 L 249.6 134 L 252.4 132.4 L 255.2 130.8 L 257.9 129.3 L 260.5 127.7 L 263.1 126.1 L 265.6 124.6 L 268 123.1 L 270.4 121.6 L 272.7 120.1 L 274.9 118.5 L 277 117.1 L 279.1 115.6 L 281.1 114.1 L 283 112.7 L 284.8 111.2 L 286.5 109.8 L 288.2 108.4 L 289.7 107 L 291.2 105.6 L 292.6 104.2 L 293.8 102.8 L 295 101.5 L 296.1 100.1 L 297.1 98.8 L 298 97.5 L 298.8 96.2 L 299.5 94.9 L 300.1 93.7 L 300.5 92.4 L 300.9 91.2 L 301.2 90 L 301.4 88.8 L 301.5 87.6 L 301.5 86.5 L 301.4 85.3 L 301.1 84.2 L 300.8 83.1 L 300.4 82 L 299.9 81 L 299.2 79.9 L 298.5 78.9 L 297.7 77.9 L 296.7 76.9 L 295.7 76 L 294.6 75 L 293.4 74.1 L 292.1 73.2 L 290.7 72.3 L 289.2 71.5 L 287.6 70.6 L 285.9 69.8 L 284.1 69 L 282.3 68.3 L 280.4 67.5 L 278.4 66.8 L 276.3 66.1 L 274.1 65.4 L 271.9 64.8 L 269.5 64.2 L 267.1 63.6 L 264.7 63 L 262.2 62.4 L 259.6 61.9 L 256.9 61.4 L 254.2 60.9 L 251.4 60.5 L 248.6 60 L 245.8 59.6 L 242.8 59.2 L 239.9 58.9 L 236.9 58.5 L 233.8 58.2 L 230.7 57.9 L 227.6 57.7 L 224.5 57.5 L 221.3 57.2 L 218.1 57.1 L 214.9 56.9 L 211.7 56.8 L 208.4 56.7 L 205.1 56.6 L 201.9 56.5 L 198.6 56.5 L 195.3 56.5 L 192 56.5 L 188.8 56.6 L 185.5 56.6 L 182.3 56.7 L 179 56.9 L 175.8 57 L 172.6 57.2 L 169.4 57.4 L 166.3 57.6 L 163.1 57.9 L 160 58.1 L 157 58.4 L 154 58.8 L 151 59.1 L 148.1 59.5 L 145.2 59.9 L 142.3 60.3 L 139.6 60.8 L 136.8 61.3 L 134.2 61.8 L 131.6 62.3 L 129 62.8 L 126.5 63.4 L 124.1 64 L 121.8 64.6 L 119.5 65.3 L 117.3 65.9 L 115.2 66.6 L 113.2 67.3 L 111.2 68.1 L 109.4 68.8 L 107.6 69.6 L 105.9 70.4 L 104.3 71.2 L 102.7 72.1 L 101.3 73 L 100 73.9 L 98.7 74.8 L 97.6 75.7 L 96.5 76.7 L 95.6 77.6 L 94.7 78.6 L 94 79.6 L 93.3 80.7 L 92.8 81.7 L 92.3 82.8 L 91.9 83.9 L 91.7 85 L 91.5 86.1 L 91.5 87.3 L 91.6 88.5 L 91.7 89.7 L 92 90.9 L 92.3 92.1 L 92.8 93.3 L 93.4 94.6 L 94 95.8 L 94.8 97.1 L 95.7 98.4 L 96.6 99.7 L 97.7 101.1 L 98.8 102.4 L 100.1 103.8 L 101.4 105.2 L 102.9 106.6 L 104.4 108 L 106 109.4 L 107.7 110.8 L 109.5 112.2 L 111.4 113.7 L 113.3 115.2 L 115.4 116.6 L 117.5 118.1 L 119.7 119.6 L 122 121.1 L 124.3 122.7 L 126.7 124.2 L 129.2 125.7 L 131.8 127.3 L 134.4 128.8 L 137 130.4 L 139.8 131.9 L 142.6 133.5 L 145.4 135.1 L 148.3 136.7 L 151.2 138.3 L 154.2 139.9 L 157.2 141.5 L 160.3 143.1 L 163.4 144.7 L 166.5 146.3 L 169.7 148 L 172.8 149.6 L 176 151.2 L 179.3 152.9 L 182.5 154.5 L 185.8 156.1 L 189 157.8 L 192.3 159.4" strokeWidth="2.8" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="196.5" cy="161.5" r="5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="196.5" cy="161.5" r="5.4" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="204.5" y="179.5" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">t = 0</text>
            <text x="156.5" y="131.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">t → ±π（端）</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：像 β((−π, π))</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">○：定義域の端に対応する極限</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">β は t = 0 と t → ±π で</text>
            <text x="400" y="168" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">原点に近づく</text>
        </svg>
    );
}

export function Fig3_4_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="f(x, y, z) = x² + y² + z² の等位面（断面）：c = 1、4 では球面（正則値）、c = 0 は原点 1 点で臨界値、c < 0 は空集合（正則値）">
            <defs>
                <marker id="U341-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="75" y1="140" x2="311" y2="140" strokeWidth="1.3" markerEnd="url(#U341-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="190" y1="255" x2="190" y2="19" strokeWidth="1.3" markerEnd="url(#U341-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 234.2 140 L 234.2 137.7 L 234 135.4 L 233.7 133.1 L 233.3 130.8 L 232.7 128.6 L 232.1 126.3 L 231.3 124.1 L 230.4 122 L 229.4 119.9 L 228.3 117.9 L 227.1 115.9 L 225.8 114 L 224.4 112.2 L 222.9 110.4 L 221.3 108.7 L 219.6 107.1 L 217.8 105.6 L 216 104.2 L 214.1 102.9 L 212.1 101.7 L 210.1 100.6 L 208 99.6 L 205.9 98.7 L 203.7 97.9 L 201.4 97.3 L 199.2 96.7 L 196.9 96.3 L 194.6 96 L 192.3 95.8 L 190 95.8 L 187.7 95.8 L 185.4 96 L 183.1 96.3 L 180.8 96.7 L 178.6 97.3 L 176.3 97.9 L 174.1 98.7 L 172 99.6 L 169.9 100.6 L 167.9 101.7 L 165.9 102.9 L 164 104.2 L 162.2 105.6 L 160.4 107.1 L 158.7 108.7 L 157.1 110.4 L 155.6 112.2 L 154.2 114 L 152.9 115.9 L 151.7 117.9 L 150.6 119.9 L 149.6 122 L 148.7 124.1 L 147.9 126.3 L 147.3 128.6 L 146.7 130.8 L 146.3 133.1 L 146 135.4 L 145.8 137.7 L 145.8 140 L 145.8 142.3 L 146 144.6 L 146.3 146.9 L 146.7 149.2 L 147.3 151.4 L 147.9 153.7 L 148.7 155.9 L 149.6 158 L 150.6 160.1 L 151.7 162.1 L 152.9 164.1 L 154.2 166 L 155.6 167.8 L 157.1 169.6 L 158.7 171.3 L 160.4 172.9 L 162.2 174.4 L 164 175.8 L 165.9 177.1 L 167.9 178.3 L 169.9 179.4 L 172 180.4 L 174.1 181.3 L 176.3 182.1 L 178.6 182.7 L 180.8 183.3 L 183.1 183.7 L 185.4 184 L 187.7 184.2 L 190 184.2 L 192.3 184.2 L 194.6 184 L 196.9 183.7 L 199.2 183.3 L 201.4 182.7 L 203.7 182.1 L 205.9 181.3 L 208 180.4 L 210.1 179.4 L 212.1 178.3 L 214.1 177.1 L 216 175.8 L 217.8 174.4 L 219.6 172.9 L 221.3 171.3 L 222.9 169.6 L 224.4 167.8 L 225.8 166 L 227.1 164.1 L 228.3 162.1 L 229.4 160.1 L 230.4 158 L 231.3 155.9 L 232.1 153.7 L 232.7 151.4 L 233.3 149.2 L 233.7 146.9 L 234 144.6 L 234.2 142.3 L 234.2 140 Z" strokeWidth="2.4" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 278.5 140 L 278.3 135.4 L 278 130.8 L 277.4 126.2 L 276.5 121.6 L 275.4 117.1 L 274.1 112.7 L 272.6 108.3 L 270.8 104 L 268.8 99.8 L 266.6 95.8 L 264.2 91.8 L 261.6 88 L 258.7 84.3 L 255.7 80.8 L 252.6 77.4 L 249.2 74.3 L 245.7 71.3 L 242 68.4 L 238.2 65.8 L 234.2 63.4 L 230.2 61.2 L 226 59.2 L 221.7 57.4 L 217.3 55.9 L 212.9 54.6 L 208.4 53.5 L 203.8 52.6 L 199.2 52 L 194.6 51.7 L 190 51.5 L 185.4 51.7 L 180.8 52 L 176.2 52.6 L 171.6 53.5 L 167.1 54.6 L 162.7 55.9 L 158.3 57.4 L 154 59.2 L 149.8 61.2 L 145.8 63.4 L 141.8 65.8 L 138 68.4 L 134.3 71.3 L 130.8 74.3 L 127.4 77.4 L 124.3 80.8 L 121.3 84.3 L 118.4 88 L 115.8 91.8 L 113.4 95.8 L 111.2 99.8 L 109.2 104 L 107.4 108.3 L 105.9 112.7 L 104.6 117.1 L 103.5 121.6 L 102.6 126.2 L 102 130.8 L 101.7 135.4 L 101.5 140 L 101.7 144.6 L 102 149.2 L 102.6 153.8 L 103.5 158.4 L 104.6 162.9 L 105.9 167.3 L 107.4 171.7 L 109.2 176 L 111.2 180.2 L 113.4 184.2 L 115.8 188.2 L 118.4 192 L 121.3 195.7 L 124.3 199.2 L 127.4 202.6 L 130.8 205.7 L 134.3 208.7 L 138 211.6 L 141.8 214.2 L 145.8 216.6 L 149.8 218.8 L 154 220.8 L 158.3 222.6 L 162.7 224.1 L 167.1 225.4 L 171.6 226.5 L 176.2 227.4 L 180.8 228 L 185.4 228.3 L 190 228.5 L 194.6 228.3 L 199.2 228 L 203.8 227.4 L 208.4 226.5 L 212.9 225.4 L 217.3 224.1 L 221.7 222.6 L 226 220.8 L 230.2 218.8 L 234.2 216.6 L 238.2 214.2 L 242 211.6 L 245.7 208.7 L 249.2 205.7 L 252.6 202.6 L 255.7 199.2 L 258.7 195.7 L 261.6 192 L 264.2 188.2 L 266.6 184.2 L 268.8 180.2 L 270.8 176 L 272.6 171.7 L 274.1 167.3 L 275.4 162.9 L 276.5 158.4 L 277.4 153.8 L 278 149.2 L 278.3 144.6 L 278.5 140 Z" strokeWidth="2.4" fill="none" className="stroke-green-600 dark:stroke-green-400" />
            <circle cx="190" cy="140" r="5.4" className="fill-red-600 dark:fill-red-400" />
            <text x="238.2" y="132" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">c = 1</text>
            <text x="252.8" y="71.2" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">c = 4</text>
            <text x="198" y="158" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">c = 0</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：f⁻¹(1)（半径 1 の球面）</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">緑：f⁻¹(4)（半径 2 の球面）</text>
            <text x="400" y="138" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：f⁻¹(0) = &#123;0&#125;（臨界点）</text>
            <text x="400" y="170" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">df = (2x, 2y, 2z) は原点以外で全射</text>
        </svg>
    );
}

export function Fig4_2_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ℝ³ の X = −y ∂/∂x + x ∂/∂y（z 軸まわりの回転の速度場）は S² に接し、S² のベクトル場を定める。緯線に沿って回り、南北の極で 0">
            <defs>
                <marker id="U422-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <ellipse cx="190" cy="150" rx="115" ry="115" strokeWidth="2.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <ellipse cx="190" cy="150" rx="115" ry="32.2" strokeWidth="1.2" fill="none" strokeDasharray="5 4" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="190" cy="150" rx="115" ry="32.2" strokeWidth="1.8" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="165" y1="181.4" x2="215" y2="181.4" strokeWidth="2.4" markerEnd="url(#U422-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <ellipse cx="190" cy="86.8" rx="96" ry="26.9" strokeWidth="1.8" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="165" y1="112.7" x2="215" y2="112.7" strokeWidth="2.4" markerEnd="url(#U422-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <ellipse cx="190" cy="213.2" rx="96" ry="26.9" strokeWidth="1.8" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="165" y1="239.2" x2="215" y2="239.2" strokeWidth="2.4" markerEnd="url(#U422-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="190" cy="35" r="4.4" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="265" r="4.4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="198" y="29" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">北極（X = 0）</text>
            <text x="198" y="281" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">南極（X = 0）</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：X の積分曲線（緯線）</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">矢印は回転の向き</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X(x² + y² + z²) = 0 なので</text>
            <text x="400" y="168" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">球面に接している</text>
        </svg>
    );
}

export function Fig4_3_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="X = −y ∂/∂x + x ∂/∂y の積分曲線：(x₀, y₀) を通るものは原点中心の円周上の角速度 1 の回転 γ(t) = (x₀ cos t − y₀ sin t, x₀ sin t + y₀ cos t)">
            <defs>
                <marker id="U431-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="U431-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="75" y1="140" x2="311" y2="140" strokeWidth="1.3" markerEnd="url(#U431-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="190" y1="255" x2="190" y2="19" strokeWidth="1.3" markerEnd="url(#U431-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 234.2 140 L 234.2 137.7 L 234 135.4 L 233.7 133.1 L 233.3 130.8 L 232.7 128.6 L 232.1 126.3 L 231.3 124.1 L 230.4 122 L 229.4 119.9 L 228.3 117.9 L 227.1 115.9 L 225.8 114 L 224.4 112.2 L 222.9 110.4 L 221.3 108.7 L 219.6 107.1 L 217.8 105.6 L 216 104.2 L 214.1 102.9 L 212.1 101.7 L 210.1 100.6 L 208 99.6 L 205.9 98.7 L 203.7 97.9 L 201.4 97.3 L 199.2 96.7 L 196.9 96.3 L 194.6 96 L 192.3 95.8 L 190 95.8 L 187.7 95.8 L 185.4 96 L 183.1 96.3 L 180.8 96.7 L 178.6 97.3 L 176.3 97.9 L 174.1 98.7 L 172 99.6 L 169.9 100.6 L 167.9 101.7 L 165.9 102.9 L 164 104.2 L 162.2 105.6 L 160.4 107.1 L 158.7 108.7 L 157.1 110.4 L 155.6 112.2 L 154.2 114 L 152.9 115.9 L 151.7 117.9 L 150.6 119.9 L 149.6 122 L 148.7 124.1 L 147.9 126.3 L 147.3 128.6 L 146.7 130.8 L 146.3 133.1 L 146 135.4 L 145.8 137.7 L 145.8 140 L 145.8 142.3 L 146 144.6 L 146.3 146.9 L 146.7 149.2 L 147.3 151.4 L 147.9 153.7 L 148.7 155.9 L 149.6 158 L 150.6 160.1 L 151.7 162.1 L 152.9 164.1 L 154.2 166 L 155.6 167.8 L 157.1 169.6 L 158.7 171.3 L 160.4 172.9 L 162.2 174.4 L 164 175.8 L 165.9 177.1 L 167.9 178.3 L 169.9 179.4 L 172 180.4 L 174.1 181.3 L 176.3 182.1 L 178.6 182.7 L 180.8 183.3 L 183.1 183.7 L 185.4 184 L 187.7 184.2 L 190 184.2 L 192.3 184.2 L 194.6 184 L 196.9 183.7 L 199.2 183.3 L 201.4 182.7 L 203.7 182.1 L 205.9 181.3 L 208 180.4 L 210.1 179.4 L 212.1 178.3 L 214.1 177.1 L 216 175.8 L 217.8 174.4 L 219.6 172.9 L 221.3 171.3 L 222.9 169.6 L 224.4 167.8 L 225.8 166 L 227.1 164.1 L 228.3 162.1 L 229.4 160.1 L 230.4 158 L 231.3 155.9 L 232.1 153.7 L 232.7 151.4 L 233.3 149.2 L 233.7 146.9 L 234 144.6 L 234.2 142.3 L 234.2 140 Z" strokeWidth="2.0" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 269.6 140 L 269.5 135.8 L 269.2 131.7 L 268.6 127.5 L 267.9 123.4 L 266.9 119.4 L 265.7 115.4 L 264.3 111.5 L 262.7 107.6 L 260.9 103.9 L 258.9 100.2 L 256.8 96.6 L 254.4 93.2 L 251.9 89.9 L 249.2 86.7 L 246.3 83.7 L 243.3 80.8 L 240.1 78.1 L 236.8 75.6 L 233.4 73.2 L 229.8 71.1 L 226.1 69.1 L 222.4 67.3 L 218.5 65.7 L 214.6 64.3 L 210.6 63.1 L 206.6 62.1 L 202.5 61.4 L 198.3 60.8 L 194.2 60.5 L 190 60.4 L 185.8 60.5 L 181.7 60.8 L 177.5 61.4 L 173.4 62.1 L 169.4 63.1 L 165.4 64.3 L 161.5 65.7 L 157.6 67.3 L 153.9 69.1 L 150.2 71.1 L 146.6 73.2 L 143.2 75.6 L 139.9 78.1 L 136.7 80.8 L 133.7 83.7 L 130.8 86.7 L 128.1 89.9 L 125.6 93.2 L 123.2 96.6 L 121.1 100.2 L 119.1 103.9 L 117.3 107.6 L 115.7 111.5 L 114.3 115.4 L 113.1 119.4 L 112.1 123.4 L 111.4 127.5 L 110.8 131.7 L 110.5 135.8 L 110.4 140 L 110.5 144.2 L 110.8 148.3 L 111.4 152.5 L 112.1 156.6 L 113.1 160.6 L 114.3 164.6 L 115.7 168.5 L 117.3 172.4 L 119.1 176.1 L 121.1 179.8 L 123.2 183.4 L 125.6 186.8 L 128.1 190.1 L 130.8 193.3 L 133.7 196.3 L 136.7 199.2 L 139.9 201.9 L 143.2 204.4 L 146.6 206.8 L 150.2 208.9 L 153.9 210.9 L 157.6 212.7 L 161.5 214.3 L 165.4 215.7 L 169.4 216.9 L 173.4 217.9 L 177.5 218.6 L 181.7 219.2 L 185.8 219.5 L 190 219.6 L 194.2 219.5 L 198.3 219.2 L 202.5 218.6 L 206.6 217.9 L 210.6 216.9 L 214.6 215.7 L 218.5 214.3 L 222.4 212.7 L 226.1 210.9 L 229.8 208.9 L 233.4 206.8 L 236.8 204.4 L 240.1 201.9 L 243.3 199.2 L 246.3 196.3 L 249.2 193.3 L 251.9 190.1 L 254.4 186.8 L 256.8 183.4 L 258.9 179.8 L 260.9 176.1 L 262.7 172.4 L 264.3 168.5 L 265.7 164.6 L 266.9 160.6 L 267.9 156.6 L 268.6 152.5 L 269.2 148.3 L 269.5 144.2 L 269.6 140 Z" strokeWidth="2.0" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="228.3" y1="117.9" x2="217.2" y2="98.7" strokeWidth="2.0" markerEnd="url(#U431-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="151.7" y1="117.9" x2="140.6" y2="137" strokeWidth="2.0" markerEnd="url(#U431-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="190" y1="184.2" x2="212.1" y2="184.2" strokeWidth="2.0" markerEnd="url(#U431-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="258.9" y1="100.2" x2="247.9" y2="81" strokeWidth="2.0" markerEnd="url(#U431-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="121.1" y1="100.2" x2="110" y2="119.3" strokeWidth="2.0" markerEnd="url(#U431-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="190" y1="219.6" x2="212.1" y2="219.6" strokeWidth="2.0" markerEnd="url(#U431-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="269.6" cy="140" r="5" className="fill-slate-700 dark:fill-slate-200" />
            <text x="273.6" y="158" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(x₀, y₀)</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：積分曲線（円周）</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：ベクトル場 X の値</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">原点は定数曲線（X = 0）</text>
        </svg>
    );
}

export function Fig4_4_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="X = ∂/∂x、Y = x ∂/∂y：X のフロー（1）→ Y のフロー（1）→ −X のフロー（1）→ −Y のフロー（1）で (0, 0) から (1, 0)、(1, 1)、(0, 1) と進み、元に戻らない。ずれは [X, Y] = ∂/∂y">
            <defs>
                <marker id="U441-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="U441-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="U441-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="U441-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="50" y1="203.5" x2="339.5" y2="203.5" strokeWidth="1.3" markerEnd="url(#U441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="123.5" y1="277" x2="123.5" y2="19" strokeWidth="1.3" markerEnd="url(#U441-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="123.5" y1="203.5" x2="228.5" y2="203.5" strokeWidth="2.6" markerEnd="url(#U441-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="228.5" y1="203.5" x2="228.5" y2="98.5" strokeWidth="2.6" markerEnd="url(#U441-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="228.5" y1="98.5" x2="123.5" y2="98.5" strokeWidth="2.6" markerEnd="url(#U441-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="123.5" cy="203.5" r="4.6" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="228.5" cy="203.5" r="4.6" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="228.5" cy="98.5" r="4.6" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="123.5" cy="98.5" r="4.6" className="fill-slate-700 dark:fill-slate-200" />
            <text x="115.5" y="221.5" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">始点</text>
            <text x="113.5" y="90.5" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">終点</text>
            <text x="400" y="120" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">終点 (0, 1) は始点 (0, 0) と一致しない</text>
            <text x="400" y="144" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">（−Y のフローでは (0, 1) は動かない）</text>
            <text x="176" y="221.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">X のフロー</text>
            <text x="236.5" y="151" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">Y のフロー</text>
            <text x="176" y="88.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">−X のフロー</text>
            <line x1="123.5" y1="198.2" x2="123.5" y2="103.8" strokeWidth="2.4" markerEnd="url(#U441-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="115.5" y="155" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">[X, Y]</text>
        </svg>
    );
}

export function Fig4_5_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="ℝ³∖{0} の接分布 D_p = 位置ベクトルに直交する平面：原点中心の球面（断面は同心円）が積分多様体。球面に接する直線が D_p（断面）">
            <defs>
                <marker id="U452-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="75" y1="140" x2="311" y2="140" strokeWidth="1.3" markerEnd="url(#U452-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="190" y1="255" x2="190" y2="19" strokeWidth="1.3" markerEnd="url(#U452-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 225.4 140 L 225.3 138.1 L 225.2 136.3 L 224.9 134.5 L 224.6 132.6 L 224.2 130.8 L 223.7 129.1 L 223 127.3 L 222.3 125.6 L 221.5 123.9 L 220.6 122.3 L 219.7 120.7 L 218.6 119.2 L 217.5 117.7 L 216.3 116.3 L 215 115 L 213.7 113.7 L 212.3 112.5 L 210.8 111.4 L 209.3 110.3 L 207.7 109.4 L 206.1 108.5 L 204.4 107.7 L 202.7 107 L 200.9 106.3 L 199.2 105.8 L 197.4 105.4 L 195.5 105.1 L 193.7 104.8 L 191.9 104.7 L 190 104.6 L 188.1 104.7 L 186.3 104.8 L 184.5 105.1 L 182.6 105.4 L 180.8 105.8 L 179.1 106.3 L 177.3 107 L 175.6 107.7 L 173.9 108.5 L 172.3 109.4 L 170.7 110.3 L 169.2 111.4 L 167.7 112.5 L 166.3 113.7 L 165 115 L 163.7 116.3 L 162.5 117.7 L 161.4 119.2 L 160.3 120.7 L 159.4 122.3 L 158.5 123.9 L 157.7 125.6 L 157 127.3 L 156.3 129.1 L 155.8 130.8 L 155.4 132.6 L 155.1 134.5 L 154.8 136.3 L 154.7 138.1 L 154.6 140 L 154.7 141.9 L 154.8 143.7 L 155.1 145.5 L 155.4 147.4 L 155.8 149.2 L 156.3 150.9 L 157 152.7 L 157.7 154.4 L 158.5 156.1 L 159.4 157.7 L 160.3 159.3 L 161.4 160.8 L 162.5 162.3 L 163.7 163.7 L 165 165 L 166.3 166.3 L 167.7 167.5 L 169.2 168.6 L 170.7 169.7 L 172.3 170.6 L 173.9 171.5 L 175.6 172.3 L 177.3 173 L 179.1 173.7 L 180.8 174.2 L 182.6 174.6 L 184.5 174.9 L 186.3 175.2 L 188.1 175.3 L 190 175.4 L 191.9 175.3 L 193.7 175.2 L 195.5 174.9 L 197.4 174.6 L 199.2 174.2 L 200.9 173.7 L 202.7 173 L 204.4 172.3 L 206.1 171.5 L 207.7 170.6 L 209.3 169.7 L 210.8 168.6 L 212.3 167.5 L 213.7 166.3 L 215 165 L 216.3 163.7 L 217.5 162.3 L 218.6 160.8 L 219.7 159.3 L 220.6 157.7 L 221.5 156.1 L 222.3 154.4 L 223 152.7 L 223.7 150.9 L 224.2 149.2 L 224.6 147.4 L 224.9 145.5 L 225.2 143.7 L 225.3 141.9 L 225.4 140 Z" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 256.3 140 L 256.3 136.5 L 256 133.1 L 255.5 129.6 L 254.9 126.2 L 254.1 122.8 L 253.1 119.5 L 251.9 116.2 L 250.6 113 L 249.1 109.9 L 247.5 106.8 L 245.6 103.9 L 243.7 101 L 241.6 98.2 L 239.3 95.6 L 236.9 93.1 L 234.4 90.7 L 231.8 88.4 L 229 86.3 L 226.1 84.4 L 223.2 82.5 L 220.1 80.9 L 217 79.4 L 213.8 78.1 L 210.5 76.9 L 207.2 75.9 L 203.8 75.1 L 200.4 74.5 L 196.9 74 L 193.5 73.7 L 190 73.7 L 186.5 73.7 L 183.1 74 L 179.6 74.5 L 176.2 75.1 L 172.8 75.9 L 169.5 76.9 L 166.2 78.1 L 163 79.4 L 159.9 80.9 L 156.8 82.5 L 153.9 84.4 L 151 86.3 L 148.2 88.4 L 145.6 90.7 L 143.1 93.1 L 140.7 95.6 L 138.4 98.2 L 136.3 101 L 134.4 103.9 L 132.5 106.8 L 130.9 109.9 L 129.4 113 L 128.1 116.2 L 126.9 119.5 L 125.9 122.8 L 125.1 126.2 L 124.5 129.6 L 124 133.1 L 123.7 136.5 L 123.7 140 L 123.7 143.5 L 124 146.9 L 124.5 150.4 L 125.1 153.8 L 125.9 157.2 L 126.9 160.5 L 128.1 163.8 L 129.4 167 L 130.9 170.1 L 132.5 173.2 L 134.4 176.1 L 136.3 179 L 138.4 181.8 L 140.7 184.4 L 143.1 186.9 L 145.6 189.3 L 148.2 191.6 L 151 193.7 L 153.9 195.6 L 156.8 197.5 L 159.9 199.1 L 163 200.6 L 166.2 201.9 L 169.5 203.1 L 172.8 204.1 L 176.2 204.9 L 179.6 205.5 L 183.1 206 L 186.5 206.3 L 190 206.3 L 193.5 206.3 L 196.9 206 L 200.4 205.5 L 203.8 204.9 L 207.2 204.1 L 210.5 203.1 L 213.8 201.9 L 217 200.6 L 220.1 199.1 L 223.2 197.5 L 226.1 195.6 L 229 193.7 L 231.8 191.6 L 234.4 189.3 L 236.9 186.9 L 239.3 184.4 L 241.6 181.8 L 243.7 179 L 245.6 176.1 L 247.5 173.2 L 249.1 170.1 L 250.6 167 L 251.9 163.8 L 253.1 160.5 L 254.1 157.2 L 254.9 153.8 L 255.5 150.4 L 256 146.9 L 256.3 143.5 L 256.3 140 Z" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 287.3 140 L 287.2 134.9 L 286.8 129.8 L 286.1 124.8 L 285.2 119.8 L 284 114.8 L 282.5 109.9 L 280.8 105.1 L 278.9 100.4 L 276.7 95.8 L 274.3 91.3 L 271.6 87 L 268.7 82.8 L 265.6 78.8 L 262.3 74.9 L 258.8 71.2 L 255.1 67.7 L 251.2 64.4 L 247.2 61.3 L 243 58.4 L 238.7 55.7 L 234.2 53.3 L 229.6 51.1 L 224.9 49.2 L 220.1 47.5 L 215.2 46 L 210.2 44.8 L 205.2 43.9 L 200.2 43.2 L 195.1 42.8 L 190 42.7 L 184.9 42.8 L 179.8 43.2 L 174.8 43.9 L 169.8 44.8 L 164.8 46 L 159.9 47.5 L 155.1 49.2 L 150.4 51.1 L 145.8 53.3 L 141.3 55.7 L 137 58.4 L 132.8 61.3 L 128.8 64.4 L 124.9 67.7 L 121.2 71.2 L 117.7 74.9 L 114.4 78.8 L 111.3 82.8 L 108.4 87 L 105.7 91.3 L 103.3 95.8 L 101.1 100.4 L 99.2 105.1 L 97.5 109.9 L 96 114.8 L 94.8 119.8 L 93.9 124.8 L 93.2 129.8 L 92.8 134.9 L 92.7 140 L 92.8 145.1 L 93.2 150.2 L 93.9 155.2 L 94.8 160.2 L 96 165.2 L 97.5 170.1 L 99.2 174.9 L 101.1 179.6 L 103.3 184.2 L 105.7 188.7 L 108.4 193 L 111.3 197.2 L 114.4 201.2 L 117.7 205.1 L 121.2 208.8 L 124.9 212.3 L 128.8 215.6 L 132.8 218.7 L 137 221.6 L 141.3 224.3 L 145.8 226.7 L 150.4 228.9 L 155.1 230.8 L 159.9 232.5 L 164.8 234 L 169.8 235.2 L 174.8 236.1 L 179.8 236.8 L 184.9 237.2 L 190 237.3 L 195.1 237.2 L 200.2 236.8 L 205.2 236.1 L 210.2 235.2 L 215.2 234 L 220.1 232.5 L 224.9 230.8 L 229.6 228.9 L 234.2 226.7 L 238.7 224.3 L 243 221.6 L 247.2 218.7 L 251.2 215.6 L 255.1 212.3 L 258.8 208.8 L 262.3 205.1 L 265.6 201.2 L 268.7 197.2 L 271.6 193 L 274.3 188.7 L 276.7 184.2 L 278.9 179.6 L 280.8 174.9 L 282.5 170.1 L 284 165.2 L 285.2 160.2 L 286.1 155.2 L 286.8 150.2 L 287.2 145.1 L 287.3 140 Z" strokeWidth="2.2" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="227.9" y1="132.4" x2="210.1" y2="107" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="219" cy="119.7" r="3.6" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="164.5" y1="111" x2="151.4" y2="139.1" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="157.9" cy="125" r="3.6" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="174.5" y1="175.4" x2="205.5" y2="175.4" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="190" cy="175.4" r="3.6" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="253.2" y1="114.6" x2="235.5" y2="89.3" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="244.3" cy="101.9" r="3.6" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="136.4" y1="97.9" x2="123.3" y2="126" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="129.9" cy="112" r="3.6" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="174.5" y1="206.3" x2="205.5" y2="206.3" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="190" cy="206.3" r="3.6" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="278.6" y1="96.9" x2="260.8" y2="71.5" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="269.7" cy="84.2" r="3.6" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="108.4" y1="84.8" x2="95.3" y2="112.9" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="101.8" cy="98.9" r="3.6" className="fill-slate-700 dark:fill-slate-200" />
            <line x1="174.5" y1="237.3" x2="205.5" y2="237.3" strokeWidth="2.4" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="190" cy="237.3" r="3.6" className="fill-slate-700 dark:fill-slate-200" />
            <circle cx="190" cy="140" r="4" className="fill-slate-700 dark:fill-slate-200" />
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：積分多様体（球面の断面）</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：D_p（球面の接平面の断面）</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">原点は除く</text>
        </svg>
    );
}

export function Fig7_1_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="メビウスの帯：τ(x, y) = (x + 1, −y) で ℝ×(−1, 1) の点を同一視したもの。帯 [0, 1]×(−1, 1) の左端と右端を、上下をひっくり返して貼り合わせる">
            <defs>
                <marker id="U712-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <rect x="102" y="67.5" width="140" height="170" strokeWidth="2.4" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="102" y1="203.5" x2="102" y2="101.5" strokeWidth="3.0" markerEnd="url(#U712-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="242" y1="101.5" x2="242" y2="203.5" strokeWidth="3.0" markerEnd="url(#U712-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="94" y="156.5" fontSize="13" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">左端</text>
            <text x="250" y="156.5" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">右端</text>
            <text x="102" y="59.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(0, y)</text>
            <text x="242" y="59.5" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">(1, −y)</text>
            <text x="172" y="156.5" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">帯 [0, 1] × (−1, 1)</text>
            <text x="380" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤の矢印：貼り合わせる辺の向き</text>
            <text x="380" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">左端の「上」は右端の「下」に</text>
            <text x="380" y="138" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">貼り合わさる（向きが逆）</text>
            <text x="380" y="170" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">q∘τ = q（q は商写像）</text>
        </svg>
    );
}

export function Fig7_4_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="境界の誘導する向き：区間 [a, b] では b の符号が +1、a が −1（左）。上半平面 ℍ² では外向き法線 N = −∂/∂y で、境界 ℝ の向きは標準の向きの (−1)² = +1 倍、すなわち右向き（右）">
            <defs>
                <marker id="U742-arrN" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-green-600 dark:fill-green-400" /></marker>
                <marker id="U742-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="30" y1="131.2" x2="250" y2="131.2" strokeWidth="1.2" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="85" y1="131.2" x2="211.5" y2="131.2" strokeWidth="4.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="85" cy="131.2" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="211.5" cy="131.2" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <line x1="211.5" y1="131.2" x2="244.5" y2="131.2" strokeWidth="2.6" markerEnd="url(#U742-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="85" y1="131.2" x2="52" y2="131.2" strokeWidth="2.6" markerEnd="url(#U742-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="85" y="153.2" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">a：符号 −1</text>
            <text x="211.5" y="153.2" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">b：符号 +1</text>
            <text x="135" y="235" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">区間 [a, b]</text>
            <rect x="380" y="40" width="198.4" height="99.2" className="fill-blue-500/20" />
            <line x1="380" y1="139.2" x2="578.4" y2="139.2" strokeWidth="3.0" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="429.6" y1="139.2" x2="528.8" y2="139.2" strokeWidth="2.8" markerEnd="url(#U742-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="479.2" y1="139.2" x2="479.2" y2="182.6" strokeWidth="2.4" markerEnd="url(#U742-arrN)" className="stroke-green-600 dark:stroke-green-400" />
            <text x="487.2" y="186.6" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">N = −∂/∂y</text>
            <text x="528.8" y="131.2" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">境界の向き</text>
            <text x="417.2" y="77.2" fontSize="18" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">ℍ²</text>
            <text x="480" y="250" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">上半平面 ℍ²</text>
        </svg>
    );
}

export function Fig7_5_1() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="グリーンの定理：平面の領域 M と、領域を左に見る向き（反時計まわり）にたどる境界 ∂M。∫_M (Q_x − P_y) dx dy = ∫_{∂M} P dx + Q dy">
            <defs>
                <marker id="U751-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <path d="M 283.7 140 L 284.6 135 L 285 130 L 284.9 125 L 284.3 120 L 283.2 115 L 281.5 110.3 L 279.4 105.7 L 276.8 101.4 L 273.7 97.4 L 270.2 93.7 L 266.3 90.4 L 262.1 87.6 L 257.7 85.2 L 253.1 83.2 L 248.3 81.7 L 243.5 80.6 L 238.7 79.8 L 234 79.5 L 229.3 79.5 L 224.8 79.7 L 220.5 80.2 L 216.3 80.9 L 212.4 81.6 L 208.7 82.4 L 205.2 83.2 L 201.9 83.9 L 198.8 84.5 L 195.8 85 L 192.9 85.3 L 190 85.4 L 187.1 85.3 L 184.2 85 L 181.2 84.5 L 178.1 83.9 L 174.8 83.2 L 171.3 82.4 L 167.6 81.6 L 163.7 80.9 L 159.5 80.2 L 155.2 79.7 L 150.7 79.5 L 146 79.5 L 141.3 79.8 L 136.5 80.6 L 131.7 81.7 L 126.9 83.2 L 122.3 85.2 L 117.9 87.6 L 113.7 90.4 L 109.8 93.7 L 106.3 97.4 L 103.2 101.4 L 100.6 105.7 L 98.5 110.3 L 96.8 115 L 95.7 120 L 95.1 125 L 95 130 L 95.4 135 L 96.3 140 L 97.6 144.8 L 99.3 149.5 L 101.3 154 L 103.7 158.4 L 106.3 162.4 L 109.1 166.3 L 112.1 169.9 L 115.2 173.3 L 118.5 176.4 L 121.8 179.4 L 125.1 182.1 L 128.5 184.7 L 131.9 187.1 L 135.2 189.3 L 138.6 191.4 L 141.9 193.4 L 145.2 195.3 L 148.6 197 L 151.9 198.7 L 155.2 200.3 L 158.6 201.7 L 161.9 203 L 165.3 204.2 L 168.8 205.3 L 172.3 206.2 L 175.8 207 L 179.3 207.6 L 182.8 208.1 L 186.4 208.3 L 190 208.4 L 193.6 208.3 L 197.2 208.1 L 200.7 207.6 L 204.2 207 L 207.7 206.2 L 211.2 205.3 L 214.7 204.2 L 218.1 203 L 221.4 201.7 L 224.8 200.3 L 228.1 198.7 L 231.4 197 L 234.8 195.3 L 238.1 193.4 L 241.4 191.4 L 244.8 189.3 L 248.1 187.1 L 251.5 184.7 L 254.9 182.1 L 258.2 179.4 L 261.5 176.4 L 264.8 173.3 L 267.9 169.9 L 270.9 166.3 L 273.7 162.4 L 276.3 158.4 L 278.7 154 L 280.7 149.5 L 282.4 144.8 L 283.7 140 Z" strokeWidth="2.6" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <line x1="281.5" y1="110.3" x2="268" y2="88.1" strokeWidth="2.8" markerEnd="url(#U751-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="171.3" y1="82.4" x2="145.7" y2="77.7" strokeWidth="2.8" markerEnd="url(#U751-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="109.1" y1="166.3" x2="126.7" y2="185.4" strokeWidth="2.8" markerEnd="url(#U751-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="211.2" y1="205.3" x2="235.7" y2="196.7" strokeWidth="2.8" markerEnd="url(#U751-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="190" y="144" fontSize="22" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">M</text>
            <text x="279.1" y="53.8" fontSize="16" textAnchor="start" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">∂M</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：領域 M</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：境界 ∂M（領域が左にある向き）</text>
        </svg>
    );
}

export function Fig8_1_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="穴のあいた平面 ℝ²∖{0} の角の形式 ω_θ = (x dy − y dx)/(x² + y²)：閉だが、単位円周上の線積分が 2π ≠ 0 なので完全でない。H¹ ≠ 0">
            <defs>
                <marker id="U812-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="U812-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <line x1="75" y1="140" x2="311" y2="140" strokeWidth="1.3" markerEnd="url(#U812-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="190" y1="255" x2="190" y2="19" strokeWidth="1.3" markerEnd="url(#U812-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 260 140 L 259.9 136.3 L 259.6 132.7 L 259.1 129 L 258.5 125.4 L 257.6 121.9 L 256.6 118.4 L 255.4 114.9 L 253.9 111.5 L 252.4 108.2 L 250.6 105 L 248.7 101.9 L 246.6 98.9 L 244.4 95.9 L 242 93.2 L 239.5 90.5 L 236.8 88 L 234.1 85.6 L 231.1 83.4 L 228.1 81.3 L 225 79.4 L 221.8 77.6 L 218.5 76.1 L 215.1 74.6 L 211.6 73.4 L 208.1 72.4 L 204.6 71.5 L 201 70.9 L 197.3 70.4 L 193.7 70.1 L 190 70 L 186.3 70.1 L 182.7 70.4 L 179 70.9 L 175.4 71.5 L 171.9 72.4 L 168.4 73.4 L 164.9 74.6 L 161.5 76.1 L 158.2 77.6 L 155 79.4 L 151.9 81.3 L 148.9 83.4 L 145.9 85.6 L 143.2 88 L 140.5 90.5 L 138 93.2 L 135.6 95.9 L 133.4 98.9 L 131.3 101.9 L 129.4 105 L 127.6 108.2 L 126.1 111.5 L 124.6 114.9 L 123.4 118.4 L 122.4 121.9 L 121.5 125.4 L 120.9 129 L 120.4 132.7 L 120.1 136.3 L 120 140 L 120.1 143.7 L 120.4 147.3 L 120.9 151 L 121.5 154.6 L 122.4 158.1 L 123.4 161.6 L 124.6 165.1 L 126.1 168.5 L 127.6 171.8 L 129.4 175 L 131.3 178.1 L 133.4 181.1 L 135.6 184.1 L 138 186.8 L 140.5 189.5 L 143.2 192 L 145.9 194.4 L 148.9 196.6 L 151.9 198.7 L 155 200.6 L 158.2 202.4 L 161.5 203.9 L 164.9 205.4 L 168.4 206.6 L 171.9 207.6 L 175.4 208.5 L 179 209.1 L 182.7 209.6 L 186.3 209.9 L 190 210 L 193.7 209.9 L 197.3 209.6 L 201 209.1 L 204.6 208.5 L 208.1 207.6 L 211.6 206.6 L 215.1 205.4 L 218.5 203.9 L 221.8 202.4 L 225 200.6 L 228.1 198.7 L 231.1 196.6 L 234.1 194.4 L 236.8 192 L 239.5 189.5 L 242 186.8 L 244.4 184.1 L 246.6 181.1 L 248.7 178.1 L 250.6 175 L 252.4 171.8 L 253.9 168.5 L 255.4 165.1 L 256.6 161.6 L 257.6 158.1 L 258.5 154.6 L 259.1 151 L 259.6 147.3 L 259.9 143.7 L 260 140 Z" strokeWidth="2.8" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="255.8" y1="116.1" x2="247.2" y2="92.6" strokeWidth="2.6" markerEnd="url(#U812-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="166.1" y1="74.2" x2="142.6" y2="82.8" strokeWidth="2.6" markerEnd="url(#U812-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="124.2" y1="163.9" x2="132.8" y2="187.4" strokeWidth="2.6" markerEnd="url(#U812-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="213.9" y1="205.8" x2="237.4" y2="197.2" strokeWidth="2.6" markerEnd="url(#U812-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="190" cy="140" r="5.2" strokeWidth="2.0" className="stroke-slate-700 dark:stroke-slate-300 fill-white dark:fill-slate-800" />
            <text x="198" y="158" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">穴（原点）</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：単位円周（反時計まわり）</text>
            <text x="400" y="114" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">∮ ω_θ = 2π ≠ 0</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">ω_θ が完全なら線積分は 0</text>
            <text x="400" y="168" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">になるはずなので矛盾</text>
        </svg>
    );
}

export function Fig8_3_2() {
    return (
        <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="S¹ の 2 つの開弧による被覆：U（青）と V（赤）。共通部分 U ∩ V は 2 つの弧になる">
            <path d="M 266.7 140 L 266.6 136 L 266.2 132 L 265.7 128 L 265 124.1 L 264.1 120.2 L 262.9 116.3 L 261.6 112.5 L 260 108.8 L 258.3 105.2 L 256.4 101.7 L 254.3 98.2 L 252 94.9 L 249.6 91.8 L 247 88.7 L 244.2 85.8 L 241.3 83 L 238.2 80.4 L 235.1 78 L 231.8 75.7 L 228.3 73.6 L 224.8 71.7 L 221.2 70 L 217.5 68.4 L 213.7 67.1 L 209.8 65.9 L 205.9 65 L 202 64.3 L 198 63.8 L 194 63.4 L 190 63.3 L 186 63.4 L 182 63.8 L 178 64.3 L 174.1 65 L 170.2 65.9 L 166.3 67.1 L 162.5 68.4 L 158.8 70 L 155.2 71.7 L 151.7 73.6 L 148.2 75.7 L 144.9 78 L 141.8 80.4 L 138.7 83 L 135.8 85.8 L 133 88.7 L 130.4 91.8 L 128 94.9 L 125.7 98.2 L 123.6 101.7 L 121.7 105.2 L 120 108.8 L 118.4 112.5 L 117.1 116.3 L 115.9 120.2 L 115 124.1 L 114.3 128 L 113.8 132 L 113.4 136 L 113.3 140 L 113.4 144 L 113.8 148 L 114.3 152 L 115 155.9 L 115.9 159.8 L 117.1 163.7 L 118.4 167.5 L 120 171.2 L 121.7 174.8 L 123.6 178.3 L 125.7 181.8 L 128 185.1 L 130.4 188.2 L 133 191.3 L 135.8 194.2 L 138.7 197 L 141.8 199.6 L 144.9 202 L 148.2 204.3 L 151.7 206.4 L 155.2 208.3 L 158.8 210 L 162.5 211.6 L 166.3 212.9 L 170.2 214.1 L 174.1 215 L 178 215.7 L 182 216.2 L 186 216.6 L 190 216.7 L 194 216.6 L 198 216.2 L 202 215.7 L 205.9 215 L 209.8 214.1 L 213.7 212.9 L 217.5 211.6 L 221.2 210 L 224.8 208.3 L 228.3 206.4 L 231.8 204.3 L 235.1 202 L 238.2 199.6 L 241.3 197 L 244.2 194.2 L 247 191.3 L 249.6 188.2 L 252 185.1 L 254.3 181.8 L 256.4 178.3 L 258.3 174.8 L 260 171.2 L 261.6 167.5 L 262.9 163.7 L 264.1 159.8 L 265 155.9 L 265.7 152 L 266.2 148 L 266.6 144 L 266.7 140 Z" strokeWidth="1.2" fill="none" className="stroke-slate-400 dark:stroke-slate-500" />
            <path d="M 266.4 175.6 L 267.6 173.1 L 268.6 170.5 L 269.6 167.8 L 270.5 165.1 L 271.3 162.4 L 272 159.7 L 272.6 156.9 L 273.1 154.2 L 273.6 151.4 L 273.9 148.6 L 274.1 145.8 L 274.3 142.9 L 274.3 140.1 L 274.3 137.3 L 274.2 134.5 L 273.9 131.7 L 273.6 128.9 L 273.2 126.1 L 272.7 123.3 L 272.1 120.6 L 271.4 117.8 L 270.6 115.1 L 269.7 112.4 L 268.7 109.8 L 267.7 107.2 L 266.5 104.6 L 265.3 102 L 264 99.5 L 262.6 97.1 L 261.1 94.7 L 259.6 92.3 L 257.9 90 L 256.2 87.8 L 254.4 85.6 L 252.6 83.5 L 250.7 81.4 L 248.7 79.4 L 246.6 77.5 L 244.5 75.6 L 242.3 73.8 L 240.1 72.1 L 237.8 70.5 L 235.4 68.9 L 233 67.5 L 230.6 66.1 L 228.1 64.7 L 225.5 63.5 L 223 62.4 L 220.3 61.3 L 217.7 60.3 L 215 59.5 L 212.3 58.7 L 209.6 58 L 206.8 57.4 L 204 56.8 L 201.3 56.4 L 198.4 56.1 L 195.6 55.9 L 192.8 55.7 L 190 55.7 L 187.2 55.7 L 184.4 55.9 L 181.6 56.1 L 178.7 56.4 L 176 56.8 L 173.2 57.4 L 170.4 58 L 167.7 58.7 L 165 59.5 L 162.3 60.3 L 159.7 61.3 L 157 62.4 L 154.5 63.5 L 151.9 64.7 L 149.4 66.1 L 147 67.5 L 144.6 68.9 L 142.2 70.5 L 139.9 72.1 L 137.7 73.8 L 135.5 75.6 L 133.4 77.5 L 131.3 79.4 L 129.3 81.4 L 127.4 83.5 L 125.6 85.6 L 123.8 87.8 L 122.1 90 L 120.4 92.3 L 118.9 94.7 L 117.4 97.1 L 116 99.5 L 114.7 102 L 113.5 104.6 L 112.3 107.2 L 111.3 109.8 L 110.3 112.4 L 109.4 115.1 L 108.6 117.8 L 107.9 120.6 L 107.3 123.3 L 106.8 126.1 L 106.4 128.9 L 106.1 131.7 L 105.8 134.5 L 105.7 137.3 L 105.7 140.1 L 105.7 142.9 L 105.9 145.8 L 106.1 148.6 L 106.4 151.4 L 106.9 154.2 L 107.4 156.9 L 108 159.7 L 108.7 162.4 L 109.5 165.1 L 110.4 167.8 L 111.4 170.5 L 112.4 173.1 L 113.6 175.6" strokeWidth="4.0" fill="none" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 127.5 110.8 L 126.5 112.9 L 125.7 115.1 L 124.9 117.3 L 124.1 119.4 L 123.5 121.7 L 122.9 123.9 L 122.4 126.1 L 122 128.4 L 121.6 130.7 L 121.4 133 L 121.2 135.3 L 121 137.6 L 121 139.9 L 121 142.2 L 121.1 144.5 L 121.3 146.8 L 121.6 149.1 L 121.9 151.4 L 122.4 153.7 L 122.9 155.9 L 123.4 158.1 L 124.1 160.4 L 124.8 162.6 L 125.6 164.7 L 126.4 166.9 L 127.4 169 L 128.4 171.1 L 129.5 173.1 L 130.6 175.1 L 131.8 177.1 L 133.1 179 L 134.4 180.9 L 135.8 182.7 L 137.3 184.5 L 138.8 186.2 L 140.4 187.9 L 142 189.6 L 143.7 191.1 L 145.4 192.7 L 147.2 194.1 L 149 195.5 L 150.9 196.9 L 152.8 198.1 L 154.8 199.4 L 156.8 200.5 L 158.9 201.6 L 160.9 202.6 L 163 203.5 L 165.2 204.4 L 167.3 205.2 L 169.5 205.9 L 171.8 206.5 L 174 207.1 L 176.2 207.6 L 178.5 208 L 180.8 208.4 L 183.1 208.7 L 185.4 208.8 L 187.7 209 L 190 209 L 192.3 209 L 194.6 208.8 L 196.9 208.7 L 199.2 208.4 L 201.5 208 L 203.8 207.6 L 206 207.1 L 208.2 206.5 L 210.5 205.9 L 212.7 205.2 L 214.8 204.4 L 217 203.5 L 219.1 202.6 L 221.1 201.6 L 223.2 200.5 L 225.2 199.4 L 227.2 198.1 L 229.1 196.9 L 231 195.5 L 232.8 194.1 L 234.6 192.7 L 236.3 191.1 L 238 189.6 L 239.6 187.9 L 241.2 186.2 L 242.7 184.5 L 244.2 182.7 L 245.6 180.9 L 246.9 179 L 248.2 177.1 L 249.4 175.1 L 250.5 173.1 L 251.6 171.1 L 252.6 169 L 253.6 166.9 L 254.4 164.7 L 255.2 162.6 L 255.9 160.4 L 256.6 158.1 L 257.1 155.9 L 257.6 153.7 L 258.1 151.4 L 258.4 149.1 L 258.7 146.8 L 258.9 144.5 L 259 142.2 L 259 139.9 L 259 137.6 L 258.8 135.3 L 258.6 133 L 258.4 130.7 L 258 128.4 L 257.6 126.1 L 257.1 123.9 L 256.5 121.7 L 255.9 119.4 L 255.1 117.3 L 254.3 115.1 L 253.5 112.9 L 252.5 110.8" strokeWidth="4.0" fill="none" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 120.5 107.6 L 119.6 109.6 L 118.8 111.7 L 118 113.8 L 117.2 115.9 L 116.6 118 L 115.9 120.2 L 115.4 122.3 L 114.9 124.5 L 114.5 126.7 L 114.1 128.9 L 113.9 131.1 L 113.6 133.3 L 113.5 135.5 L 113.4 137.8 L 113.3 140 L 113.4 142.2 L 113.5 144.5 L 113.6 146.7 L 113.9 148.9 L 114.1 151.1 L 114.5 153.3 L 114.9 155.5 L 115.4 157.7 L 115.9 159.8 L 116.6 162 L 117.2 164.1 L 118 166.2 L 118.8 168.3 L 119.6 170.4 L 120.5 172.4" strokeWidth="5.0" fill="none" className="stroke-violet-600 dark:stroke-violet-400" />
            <path d="M 259.5 172.4 L 260.4 170.4 L 261.2 168.3 L 262 166.2 L 262.8 164.1 L 263.4 162 L 264.1 159.8 L 264.6 157.7 L 265.1 155.5 L 265.5 153.3 L 265.9 151.1 L 266.1 148.9 L 266.4 146.7 L 266.5 144.5 L 266.6 142.2 L 266.7 140 L 266.6 137.8 L 266.5 135.5 L 266.4 133.3 L 266.1 131.1 L 265.9 128.9 L 265.5 126.7 L 265.1 124.5 L 264.6 122.3 L 264.1 120.2 L 263.4 118 L 262.8 115.9 L 262 113.8 L 261.2 111.7 L 260.4 109.6 L 259.5 107.6" strokeWidth="5.0" fill="none" className="stroke-violet-600 dark:stroke-violet-400" />
            <text x="190" y="196" fontSize="22" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">U</text>
            <text x="190" y="84" fontSize="22" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">V</text>
            <text x="86.5" y="132.3" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-violet-600 dark:fill-violet-400">U∩V</text>
            <text x="293.5" y="132.3" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-violet-600 dark:fill-violet-400">U∩V</text>
            <text x="400" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">青：開弧 U（上半分より少し大きい）</text>
            <text x="400" y="114" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">赤：開弧 V（下半分より少し大きい）</text>
            <text x="400" y="146" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-violet-600 dark:fill-violet-400">紫：U ∩ V（2 つの弧）</text>
            <text x="400" y="178" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">系列の始めの β(a, b) = (b − a, b − a)</text>
            <text x="400" y="200" fontSize="12" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">階数 1 なので H¹(S¹) ≅ ℝ</text>
        </svg>
    );
}
