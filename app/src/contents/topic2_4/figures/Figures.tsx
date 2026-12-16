// 素朴集合論（2-4）の図。インラインSVGで描く。
// scratchpad の生成スクリプトから出力したもの。

export function Fig1_2_1() {
    return (
        <svg viewBox="0 0 560 240" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="R の区間 A = [0, 2]、B = (1, 3] の和集合・共通部分・差集合">
            <defs>
                <marker id="S121-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="30" y1="212" x2="410" y2="212" strokeWidth="1.3" markerEnd="url(#S121-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="50" y1="207" x2="50" y2="217" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="50" y="232" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="165" y1="207" x2="165" y2="217" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="165" y="232" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="280" y1="207" x2="280" y2="217" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="280" y="232" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <line x1="395" y1="207" x2="395" y2="217" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="395" y="232" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <line x1="50" y1="30" x2="280" y2="30" strokeWidth="6" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="50" cy="30" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <circle cx="280" cy="30" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="420" y="35" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">A = [0, 2]</text>
            <line x1="165" y1="62" x2="395" y2="62" strokeWidth="6" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="165" cy="62" r="5" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <circle cx="395" cy="62" r="5" className="fill-red-600 dark:fill-red-400" />
            <text x="420" y="67" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">B = (1, 3]</text>
            <line x1="50" y1="104" x2="395" y2="104" strokeWidth="6" className="stroke-green-600 dark:stroke-green-400" />
            <circle cx="50" cy="104" r="5" className="fill-green-600 dark:fill-green-400" />
            <circle cx="395" cy="104" r="5" className="fill-green-600 dark:fill-green-400" />
            <text x="420" y="109" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">A ∪ B = [0, 3]</text>
            <line x1="165" y1="136" x2="280" y2="136" strokeWidth="6" className="stroke-amber-600 dark:stroke-amber-400" />
            <circle cx="165" cy="136" r="5" strokeWidth="2" className="stroke-amber-600 dark:stroke-amber-400 fill-white dark:fill-slate-800" />
            <circle cx="280" cy="136" r="5" className="fill-amber-600 dark:fill-amber-400" />
            <text x="420" y="141" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">A ∩ B = (1, 2]</text>
            <line x1="50" y1="168" x2="165" y2="168" strokeWidth="6" className="stroke-violet-600 dark:stroke-violet-400" />
            <circle cx="50" cy="168" r="5" className="fill-violet-600 dark:fill-violet-400" />
            <circle cx="165" cy="168" r="5" className="fill-violet-600 dark:fill-violet-400" />
            <text x="420" y="173" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-violet-600 dark:fill-violet-400">A ∖ B = [0, 1]</text>
        </svg>
    );
}

export function Fig1_3_1() {
    return (
        <svg viewBox="0 0 420 260" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="A = {1, 2} のべき集合 P(A) の包含関係">
            <line x1="210" y1="196" x2="120" y2="146" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="196" x2="300" y2="146" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="120" y1="116" x2="210" y2="66" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="300" y1="116" x2="210" y2="66" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="210" cy="210" rx="34" ry="17" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="215" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">∅</text>
            <ellipse cx="120" cy="130" rx="34" ry="17" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="120" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">&#123;1&#125;</text>
            <ellipse cx="300" cy="130" rx="34" ry="17" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="300" y="135" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">&#123;2&#125;</text>
            <ellipse cx="210" cy="50" rx="34" ry="17" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="210" y="55" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">&#123;1, 2&#125;</text>
            <text x="210" y="250" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4 = 2² 個の部分集合：下の集合が、上の集合に含まれる</text>
        </svg>
    );
}

export function Fig1_3_2() {
    return (
        <svg viewBox="0 0 400 240" className="w-full max-w-[400px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="直積 A × B（A = {1, 2}、B = {a, b, c}）の点の配置">
            <line x1="135" y1="185" x2="135" y2="25" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="243.3" y1="185" x2="243.3" y2="25" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="70" y1="155" x2="330" y2="155" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="70" y1="105" x2="330" y2="105" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="70" y1="55" x2="330" y2="55" strokeWidth="0.8" className="stroke-slate-300 dark:stroke-slate-600" />
            <line x1="70" y1="185" x2="330" y2="185" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="70" y1="185" x2="70" y2="25" strokeWidth="1.3" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="135" cy="155" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="145" y="147" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(1, a)</text>
            <circle cx="135" cy="105" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="145" y="97" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(1, b)</text>
            <circle cx="135" cy="55" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="145" y="47" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(1, c)</text>
            <circle cx="243.3" cy="155" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="253.3" y="147" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(2, a)</text>
            <circle cx="243.3" cy="105" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="253.3" y="97" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(2, b)</text>
            <circle cx="243.3" cy="55" r="5" className="fill-blue-600 dark:fill-blue-400" />
            <text x="253.3" y="47" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">(2, c)</text>
            <text x="135" y="205" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <text x="243.3" y="205" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <text x="58" y="160" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">a</text>
            <text x="58" y="110" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">b</text>
            <text x="58" y="60" fontSize="14" textAnchor="end" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">c</text>
            <text x="189.2" y="14" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">A</text>
            <text x="30" y="110" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">B</text>
            <text x="200" y="226" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2 × 3 = 6 個の順序対</text>
        </svg>
    );
}

export function Fig2_2_1() {
    return (
        <svg viewBox="0 0 600 250" className="w-full max-w-[600px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="4つの組み合わせ：全単射、全射のみ、単射のみ、どちらでもない">
            <defs>
                <clipPath id="S221-c0"><rect x="12" y="20" width="130" height="150" /></clipPath>
                <clipPath id="S221-c1"><rect x="160" y="20" width="130" height="150" /></clipPath>
                <clipPath id="S221-c2"><rect x="308" y="20" width="130" height="150" /></clipPath>
                <clipPath id="S221-c3"><rect x="456" y="20" width="130" height="150" /></clipPath>
            </defs>
            <line x1="12" y1="113.8" x2="142" y2="113.8" strokeWidth="1.1" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="77" y1="170" x2="77" y2="20" strokeWidth="1.1" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 12 170 L 12.7 169.2 L 13.3 168.5 L 14 167.8 L 14.6 167 L 15.3 166.2 L 15.9 165.5 L 16.6 164.8 L 17.2 164 L 17.8 163.2 L 18.5 162.5 L 19.1 161.8 L 19.8 161 L 20.5 160.2 L 21.1 159.5 L 21.8 158.8 L 22.4 158 L 23.1 157.2 L 23.7 156.5 L 24.3 155.8 L 25 155 L 25.6 154.2 L 26.3 153.5 L 26.9 152.8 L 27.6 152 L 28.2 151.2 L 28.9 150.5 L 29.6 149.8 L 30.2 149 L 30.9 148.2 L 31.5 147.5 L 32.2 146.8 L 32.8 146 L 33.5 145.2 L 34.1 144.5 L 34.8 143.8 L 35.4 143 L 36 142.2 L 36.7 141.5 L 37.4 140.8 L 38 140 L 38.6 139.2 L 39.3 138.5 L 39.9 137.8 L 40.6 137 L 41.2 136.2 L 41.9 135.5 L 42.5 134.8 L 43.2 134 L 43.8 133.2 L 44.5 132.5 L 45.1 131.8 L 45.8 131 L 46.5 130.2 L 47.1 129.5 L 47.8 128.8 L 48.4 128 L 49 127.2 L 49.7 126.5 L 50.4 125.8 L 51 125 L 51.6 124.2 L 52.3 123.5 L 53 122.8 L 53.6 122 L 54.2 121.2 L 54.9 120.5 L 55.6 119.8 L 56.2 119 L 56.8 118.2 L 57.5 117.5 L 58.1 116.8 L 58.8 116 L 59.4 115.2 L 60.1 114.5 L 60.8 113.8 L 61.4 113 L 62.1 112.2 L 62.7 111.5 L 63.4 110.8 L 64 110 L 64.7 109.2 L 65.3 108.5 L 65.9 107.8 L 66.6 107 L 67.2 106.2 L 67.9 105.5 L 68.5 104.8 L 69.2 104 L 69.8 103.2 L 70.5 102.5 L 71.2 101.8 L 71.8 101 L 72.5 100.2 L 73.1 99.5 L 73.8 98.8 L 74.4 98 L 75 97.2 L 75.7 96.5 L 76.3 95.8 L 77 95 L 77.7 94.2 L 78.3 93.5 L 79 92.8 L 79.6 92 L 80.2 91.2 L 80.9 90.5 L 81.5 89.8 L 82.2 89 L 82.9 88.2 L 83.5 87.5 L 84.2 86.7 L 84.8 86 L 85.4 85.3 L 86.1 84.5 L 86.8 83.8 L 87.4 83 L 88 82.2 L 88.7 81.5 L 89.3 80.8 L 90 80 L 90.6 79.2 L 91.3 78.5 L 92 77.8 L 92.6 77 L 93.2 76.2 L 93.9 75.5 L 94.5 74.8 L 95.2 74 L 95.9 73.2 L 96.5 72.5 L 97.2 71.8 L 97.8 71 L 98.5 70.2 L 99.1 69.5 L 99.8 68.8 L 100.4 68 L 101.1 67.2 L 101.7 66.5 L 102.3 65.8 L 103 65 L 103.6 64.2 L 104.3 63.5 L 105 62.8 L 105.6 62 L 106.2 61.2 L 106.9 60.5 L 107.5 59.8 L 108.2 59 L 108.8 58.2 L 109.5 57.5 L 110.2 56.8 L 110.8 56 L 111.5 55.2 L 112.1 54.5 L 112.8 53.8 L 113.4 53 L 114 52.2 L 114.7 51.5 L 115.4 50.8 L 116 50 L 116.7 49.2 L 117.3 48.5 L 117.9 47.8 L 118.6 47 L 119.2 46.2 L 119.9 45.5 L 120.5 44.8 L 121.2 44 L 121.8 43.2 L 122.5 42.5 L 123.1 41.8 L 123.8 41 L 124.5 40.2 L 125.1 39.5 L 125.8 38.8 L 126.4 38 L 127 37.2 L 127.7 36.5 L 128.4 35.8 L 129 35 L 129.7 34.2 L 130.3 33.5 L 130.9 32.8 L 131.6 32 L 132.2 31.2 L 132.9 30.5 L 133.6 29.8 L 134.2 29 L 134.8 28.2 L 135.5 27.5 L 136.1 26.8 L 136.8 26 L 137.4 25.2 L 138.1 24.5 L 138.8 23.8 L 139.4 23 L 140.1 22.2 L 140.7 21.5 L 141.3 20.8 L 142 20" strokeWidth="2.4" fill="none" clipPath="url(#S221-c0)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="77" y="200" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f(x) = 2x + 1</text>
            <text x="77" y="220" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">全射かつ単射</text>
            <line x1="160" y1="152.7" x2="290" y2="152.7" strokeWidth="1.1" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="225" y1="170" x2="225" y2="20" strokeWidth="1.1" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 160 37.3 L 160.7 39.6 L 161.3 41.9 L 161.9 44.1 L 162.6 46.4 L 163.2 48.6 L 163.9 50.7 L 164.6 52.9 L 165.2 55 L 165.8 57.1 L 166.5 59.2 L 167.2 61.3 L 167.8 63.3 L 168.4 65.4 L 169.1 67.4 L 169.8 69.3 L 170.4 71.3 L 171.1 73.2 L 171.7 75.1 L 172.3 77 L 173 78.8 L 173.7 80.7 L 174.3 82.5 L 174.9 84.3 L 175.6 86 L 176.2 87.8 L 176.9 89.5 L 177.6 91.2 L 178.2 92.9 L 178.8 94.5 L 179.5 96.2 L 180.2 97.8 L 180.8 99.3 L 181.4 100.9 L 182.1 102.4 L 182.8 103.9 L 183.4 105.4 L 184.1 106.9 L 184.7 108.3 L 185.3 109.8 L 186 111.2 L 186.7 112.5 L 187.3 113.9 L 187.9 115.2 L 188.6 116.5 L 189.2 117.8 L 189.9 119 L 190.6 120.3 L 191.2 121.5 L 191.8 122.7 L 192.5 123.8 L 193.2 125 L 193.8 126.1 L 194.4 127.2 L 195.1 128.3 L 195.8 129.3 L 196.4 130.4 L 197.1 131.4 L 197.7 132.3 L 198.3 133.3 L 199 134.2 L 199.7 135.1 L 200.3 136 L 200.9 136.9 L 201.6 137.7 L 202.2 138.6 L 202.9 139.4 L 203.6 140.1 L 204.2 140.9 L 204.8 141.6 L 205.5 142.3 L 206.2 143 L 206.8 143.6 L 207.4 144.3 L 208.1 144.9 L 208.8 145.5 L 209.4 146 L 210.1 146.6 L 210.7 147.1 L 211.3 147.6 L 212 148.1 L 212.7 148.5 L 213.3 149 L 213.9 149.4 L 214.6 149.7 L 215.2 150.1 L 215.9 150.4 L 216.6 150.7 L 217.2 151 L 217.8 151.3 L 218.5 151.5 L 219.2 151.8 L 219.8 152 L 220.4 152.1 L 221.1 152.3 L 221.8 152.4 L 222.4 152.5 L 223.1 152.6 L 223.7 152.6 L 224.3 152.7 L 225 152.7 L 225.7 152.7 L 226.3 152.6 L 226.9 152.6 L 227.6 152.5 L 228.2 152.4 L 228.9 152.3 L 229.6 152.1 L 230.2 152 L 230.9 151.8 L 231.5 151.5 L 232.2 151.3 L 232.8 151 L 233.4 150.7 L 234.1 150.4 L 234.8 150.1 L 235.4 149.7 L 236.1 149.4 L 236.7 149 L 237.3 148.5 L 238 148.1 L 238.6 147.6 L 239.3 147.1 L 239.9 146.6 L 240.6 146 L 241.2 145.5 L 241.9 144.9 L 242.6 144.3 L 243.2 143.6 L 243.9 143 L 244.5 142.3 L 245.2 141.6 L 245.8 140.9 L 246.4 140.1 L 247.1 139.4 L 247.8 138.6 L 248.4 137.7 L 249.1 136.9 L 249.7 136 L 250.3 135.1 L 251 134.2 L 251.6 133.3 L 252.3 132.3 L 252.9 131.4 L 253.6 130.4 L 254.2 129.3 L 254.9 128.3 L 255.6 127.2 L 256.2 126.1 L 256.9 125 L 257.5 123.8 L 258.1 122.7 L 258.8 121.5 L 259.4 120.3 L 260.1 119 L 260.8 117.8 L 261.4 116.5 L 262.1 115.2 L 262.7 113.9 L 263.4 112.5 L 264 111.2 L 264.6 109.8 L 265.3 108.3 L 265.9 106.9 L 266.6 105.4 L 267.2 103.9 L 267.9 102.4 L 268.6 100.9 L 269.2 99.3 L 269.9 97.8 L 270.5 96.2 L 271.1 94.5 L 271.8 92.9 L 272.4 91.2 L 273.1 89.5 L 273.8 87.8 L 274.4 86 L 275.1 84.3 L 275.7 82.5 L 276.4 80.7 L 277 78.8 L 277.6 77 L 278.3 75.1 L 278.9 73.2 L 279.6 71.3 L 280.2 69.3 L 280.9 67.4 L 281.6 65.4 L 282.2 63.3 L 282.9 61.3 L 283.5 59.2 L 284.1 57.1 L 284.8 55 L 285.4 52.9 L 286.1 50.7 L 286.8 48.6 L 287.4 46.4 L 288.1 44.1 L 288.7 41.9 L 289.4 39.6 L 290 37.3" strokeWidth="2.4" fill="none" clipPath="url(#S221-c1)" className="stroke-blue-600 dark:stroke-blue-400" />
            <circle cx="257.5" cy="123.8" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="192.5" cy="123.8" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <line x1="192.5" y1="123.8" x2="257.5" y2="123.8" strokeWidth="1" strokeDasharray="3 3" className="stroke-red-600 dark:stroke-red-400" />
            <text x="225" y="200" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f(x) = x²</text>
            <text x="225" y="220" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">全射だが単射でない</text>
            <line x1="308" y1="141" x2="438" y2="141" strokeWidth="1.1" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="373" y1="170" x2="373" y2="20" strokeWidth="1.1" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 308 137.7 L 308.6 137.6 L 309.3 137.6 L 309.9 137.5 L 310.6 137.4 L 311.2 137.3 L 311.9 137.3 L 312.6 137.2 L 313.2 137.1 L 313.9 137 L 314.5 137 L 315.1 136.9 L 315.8 136.8 L 316.4 136.7 L 317.1 136.6 L 317.8 136.5 L 318.4 136.5 L 319.1 136.4 L 319.7 136.3 L 320.4 136.2 L 321 136.1 L 321.6 136 L 322.3 135.9 L 322.9 135.8 L 323.6 135.7 L 324.2 135.6 L 324.9 135.5 L 325.6 135.3 L 326.2 135.2 L 326.9 135.1 L 327.5 135 L 328.1 134.9 L 328.8 134.8 L 329.4 134.6 L 330.1 134.5 L 330.8 134.4 L 331.4 134.2 L 332.1 134.1 L 332.7 134 L 333.4 133.8 L 334 133.7 L 334.6 133.5 L 335.3 133.4 L 335.9 133.2 L 336.6 133.1 L 337.2 132.9 L 337.9 132.8 L 338.6 132.6 L 339.2 132.4 L 339.9 132.2 L 340.5 132.1 L 341.1 131.9 L 341.8 131.7 L 342.4 131.5 L 343.1 131.3 L 343.8 131.1 L 344.4 130.9 L 345.1 130.7 L 345.7 130.5 L 346.4 130.3 L 347 130.1 L 347.6 129.9 L 348.3 129.7 L 348.9 129.4 L 349.6 129.2 L 350.2 129 L 350.9 128.7 L 351.6 128.5 L 352.2 128.2 L 352.9 128 L 353.5 127.7 L 354.1 127.4 L 354.8 127.1 L 355.4 126.9 L 356.1 126.6 L 356.8 126.3 L 357.4 126 L 358.1 125.7 L 358.7 125.4 L 359.4 125.1 L 360 124.8 L 360.6 124.4 L 361.3 124.1 L 361.9 123.7 L 362.6 123.4 L 363.2 123 L 363.9 122.7 L 364.6 122.3 L 365.2 121.9 L 365.9 121.6 L 366.5 121.2 L 367.1 120.8 L 367.8 120.4 L 368.4 119.9 L 369.1 119.5 L 369.8 119.1 L 370.4 118.6 L 371.1 118.2 L 371.7 117.7 L 372.4 117.3 L 373 116.8 L 373.6 116.3 L 374.3 115.8 L 374.9 115.3 L 375.6 114.8 L 376.2 114.2 L 376.9 113.7 L 377.6 113.1 L 378.2 112.6 L 378.9 112 L 379.5 111.4 L 380.1 110.8 L 380.8 110.2 L 381.4 109.6 L 382.1 109 L 382.8 108.3 L 383.4 107.7 L 384.1 107 L 384.7 106.3 L 385.4 105.6 L 386 104.9 L 386.6 104.1 L 387.3 103.4 L 387.9 102.6 L 388.6 101.9 L 389.2 101.1 L 389.9 100.3 L 390.6 99.5 L 391.2 98.6 L 391.9 97.8 L 392.5 96.9 L 393.1 96 L 393.8 95.1 L 394.4 94.2 L 395.1 93.2 L 395.8 92.2 L 396.4 91.3 L 397.1 90.3 L 397.7 89.2 L 398.4 88.2 L 399 87.1 L 399.6 86 L 400.3 84.9 L 400.9 83.8 L 401.6 82.6 L 402.2 81.5 L 402.9 80.3 L 403.6 79 L 404.2 77.8 L 404.9 76.5 L 405.5 75.2 L 406.1 73.9 L 406.8 72.5 L 407.4 71.1 L 408.1 69.7 L 408.8 68.3 L 409.4 66.8 L 410.1 65.3 L 410.7 63.8 L 411.4 62.2 L 412 60.6 L 412.6 59 L 413.3 57.4 L 413.9 55.7 L 414.6 54 L 415.2 52.2 L 415.9 50.4 L 416.6 48.6 L 417.2 46.7 L 417.9 44.8 L 418.5 42.9 L 419.1 40.9 L 419.8 38.9 L 420.4 36.8 L 421.1 34.7 L 421.8 32.5 L 422.4 30.3 L 423.1 28.1 L 423.7 25.8 L 424.4 23.5 L 425 21.1" strokeWidth="2.4" fill="none" clipPath="url(#S221-c2)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="308" y1="153.1" x2="438" y2="153.1" strokeWidth="1.2" strokeDasharray="3 3" className="stroke-red-600 dark:stroke-red-400" />
            <text x="373" y="200" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f(x) = eˣ</text>
            <text x="373" y="220" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">単射だが全射でない</text>
            <line x1="456" y1="131.3" x2="586" y2="131.3" strokeWidth="1.1" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="521" y1="170" x2="521" y2="20" strokeWidth="1.1" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 456 34.5 L 456.6 36.4 L 457.3 38.3 L 457.9 40.2 L 458.6 42.1 L 459.2 44 L 459.9 45.8 L 460.6 47.6 L 461.2 49.4 L 461.9 51.2 L 462.5 52.9 L 463.1 54.6 L 463.8 56.3 L 464.4 58 L 465.1 59.7 L 465.8 61.4 L 466.4 63 L 467.1 64.6 L 467.7 66.2 L 468.4 67.8 L 469 69.4 L 469.6 70.9 L 470.3 72.4 L 470.9 73.9 L 471.6 75.4 L 472.2 76.9 L 472.9 78.3 L 473.6 79.7 L 474.2 81.1 L 474.9 82.5 L 475.5 83.9 L 476.1 85.2 L 476.8 86.5 L 477.4 87.8 L 478.1 89.1 L 478.8 90.4 L 479.4 91.7 L 480.1 92.9 L 480.7 94.1 L 481.4 95.3 L 482 96.5 L 482.6 97.6 L 483.3 98.7 L 483.9 99.8 L 484.6 100.9 L 485.2 102 L 485.9 103.1 L 486.6 104.1 L 487.2 105.1 L 487.9 106.1 L 488.5 107.1 L 489.1 108.1 L 489.8 109 L 490.4 109.9 L 491.1 110.8 L 491.8 111.7 L 492.4 112.6 L 493.1 113.4 L 493.7 114.2 L 494.4 115 L 495 115.8 L 495.6 116.6 L 496.3 117.3 L 496.9 118 L 497.6 118.7 L 498.2 119.4 L 498.9 120.1 L 499.6 120.8 L 500.2 121.4 L 500.9 122 L 501.5 122.6 L 502.1 123.2 L 502.8 123.7 L 503.4 124.2 L 504.1 124.7 L 504.8 125.2 L 505.4 125.7 L 506.1 126.2 L 506.7 126.6 L 507.4 127 L 508 127.4 L 508.6 127.8 L 509.3 128.2 L 509.9 128.5 L 510.6 128.8 L 511.2 129.1 L 511.9 129.4 L 512.5 129.7 L 513.2 129.9 L 513.9 130.1 L 514.5 130.3 L 515.1 130.5 L 515.8 130.7 L 516.5 130.8 L 517.1 130.9 L 517.8 131 L 518.4 131.1 L 519 131.2 L 519.7 131.3 L 520.4 131.3 L 521 131.3 L 521.6 131.3 L 522.3 131.3 L 523 131.2 L 523.6 131.1 L 524.2 131 L 524.9 130.9 L 525.5 130.8 L 526.2 130.7 L 526.9 130.5 L 527.5 130.3 L 528.1 130.1 L 528.8 129.9 L 529.5 129.7 L 530.1 129.4 L 530.8 129.1 L 531.4 128.8 L 532 128.5 L 532.7 128.2 L 533.4 127.8 L 534 127.4 L 534.6 127 L 535.3 126.6 L 536 126.2 L 536.6 125.7 L 537.2 125.2 L 537.9 124.7 L 538.5 124.2 L 539.2 123.7 L 539.9 123.2 L 540.5 122.6 L 541.1 122 L 541.8 121.4 L 542.5 120.8 L 543.1 120.1 L 543.8 119.4 L 544.4 118.7 L 545 118 L 545.7 117.3 L 546.4 116.6 L 547 115.8 L 547.6 115 L 548.3 114.2 L 549 113.4 L 549.6 112.6 L 550.2 111.7 L 550.9 110.8 L 551.5 109.9 L 552.2 109 L 552.9 108.1 L 553.5 107.1 L 554.1 106.1 L 554.8 105.1 L 555.5 104.1 L 556.1 103.1 L 556.8 102 L 557.4 100.9 L 558 99.8 L 558.7 98.7 L 559.4 97.6 L 560 96.5 L 560.6 95.3 L 561.3 94.1 L 562 92.9 L 562.6 91.7 L 563.2 90.4 L 563.9 89.1 L 564.5 87.8 L 565.2 86.5 L 565.9 85.2 L 566.5 83.9 L 567.1 82.5 L 567.8 81.1 L 568.5 79.7 L 569.1 78.3 L 569.8 76.9 L 570.4 75.4 L 571 73.9 L 571.7 72.4 L 572.4 70.9 L 573 69.4 L 573.6 67.8 L 574.3 66.2 L 575 64.6 L 575.6 63 L 576.2 61.4 L 576.9 59.7 L 577.5 58 L 578.2 56.3 L 578.9 54.6 L 579.5 52.9 L 580.1 51.2 L 580.8 49.4 L 581.5 47.6 L 582.1 45.8 L 582.8 44 L 583.4 42.1 L 584 40.2 L 584.7 38.3 L 585.4 36.4 L 586 34.5" strokeWidth="2.4" fill="none" clipPath="url(#S221-c3)" className="stroke-blue-600 dark:stroke-blue-400" />
            <line x1="456" y1="155.5" x2="586" y2="155.5" strokeWidth="1.2" strokeDasharray="3 3" className="stroke-red-600 dark:stroke-red-400" />
            <circle cx="553.5" cy="107.1" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="488.5" cy="107.1" r="3.5" className="fill-red-600 dark:fill-red-400" />
            <text x="521" y="200" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f(x) = x²</text>
            <text x="521" y="220" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">全射でも単射でもない</text>
        </svg>
    );
}

export function Fig2_3_1() {
    return (
        <svg viewBox="0 0 520 220" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="f(x) = x + 1、g(x) = 2x、h(x) = x² の合成：x = 1 のとき、((h∘g)∘f)(1) = 16">
            <defs>
                <marker id="S231-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="S231-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <ellipse cx="60" cy="70" rx="26" ry="22" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="60" y="76" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="190" cy="70" rx="26" ry="22" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="190" y="76" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="320" cy="70" rx="26" ry="22" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="320" y="76" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <ellipse cx="450" cy="70" rx="26" ry="22" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="450" y="76" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">16</text>
            <line x1="88" y1="70" x2="162" y2="70" strokeWidth="1.8" markerEnd="url(#S231-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="125" y="56" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">f</text>
            <line x1="218" y1="70" x2="292" y2="70" strokeWidth="1.8" markerEnd="url(#S231-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="255" y="56" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">g</text>
            <line x1="348" y1="70" x2="422" y2="70" strokeWidth="1.8" markerEnd="url(#S231-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="385" y="56" fontSize="15" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">h</text>
            <text x="60" y="40" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">x</text>
            <text x="190" y="40" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">f(x)</text>
            <text x="320" y="40" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">g(f(x))</text>
            <text x="450" y="40" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">h(g(f(x)))</text>
            <line x1="60" y1="100" x2="60" y2="128" strokeWidth="1.4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="60" y1="128" x2="320" y2="128" strokeWidth="1.4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="320" y1="128" x2="320" y2="100" strokeWidth="1.4" markerEnd="url(#S231-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="190" y="148" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">g ∘ f：(g ∘ f)(x) = 2x + 2</text>
            <text x="260" y="184" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">(f ∘ g)(x) = 2x + 1 であるから、g ∘ f ≠ f ∘ g</text>
        </svg>
    );
}

export function Fig2_4_1() {
    return (
        <svg viewBox="0 0 560 250" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="f(x) = x²：A = [0, 2]、B = [1, 4] の逆像">
            <defs>
                <clipPath id="S241-c"><rect x="40" y="15" width="290" height="200" /></clipPath>
            </defs>
            <line x1="40" y1="182.3" x2="330" y2="182.3" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="185" y1="215" x2="185" y2="15" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <path d="M 62.3 6.3 L 63.5 9.8 L 64.8 13.2 L 66 16.7 L 67.2 20.1 L 68.4 23.4 L 69.7 26.8 L 70.9 30.1 L 72.1 33.3 L 73.3 36.5 L 74.6 39.7 L 75.8 42.9 L 77 46 L 78.3 49.1 L 79.5 52.1 L 80.7 55.1 L 81.9 58.1 L 83.2 61 L 84.4 63.9 L 85.6 66.8 L 86.8 69.6 L 88.1 72.4 L 89.3 75.2 L 90.5 77.9 L 91.8 80.6 L 93 83.3 L 94.2 85.9 L 95.4 88.5 L 96.7 91 L 97.9 93.6 L 99.1 96 L 100.3 98.5 L 101.6 100.9 L 102.8 103.3 L 104 105.6 L 105.2 107.9 L 106.5 110.2 L 107.7 112.4 L 108.9 114.6 L 110.2 116.8 L 111.4 118.9 L 112.6 121 L 113.8 123.1 L 115.1 125.1 L 116.3 127.1 L 117.5 129 L 118.7 131 L 120 132.8 L 121.2 134.7 L 122.4 136.5 L 123.7 138.3 L 124.9 140 L 126.1 141.7 L 127.3 143.4 L 128.6 145 L 129.8 146.6 L 131 148.2 L 132.2 149.7 L 133.5 151.2 L 134.7 152.7 L 135.9 154.1 L 137.1 155.5 L 138.4 156.9 L 139.6 158.2 L 140.8 159.5 L 142.1 160.7 L 143.3 161.9 L 144.5 163.1 L 145.7 164.3 L 147 165.4 L 148.2 166.4 L 149.4 167.5 L 150.6 168.5 L 151.9 169.4 L 153.1 170.4 L 154.3 171.3 L 155.6 172.1 L 156.8 173 L 158 173.8 L 159.2 174.5 L 160.5 175.2 L 161.7 175.9 L 162.9 176.6 L 164.1 177.2 L 165.4 177.8 L 166.6 178.3 L 167.8 178.8 L 169.1 179.3 L 170.3 179.7 L 171.5 180.1 L 172.7 180.5 L 174 180.8 L 175.2 181.1 L 176.4 181.4 L 177.6 181.6 L 178.9 181.8 L 180.1 182 L 181.3 182.1 L 182.5 182.2 L 183.8 182.3 L 185 182.3 L 186.2 182.3 L 187.5 182.2 L 188.7 182.1 L 189.9 182 L 191.1 181.8 L 192.4 181.6 L 193.6 181.4 L 194.8 181.1 L 196 180.8 L 197.3 180.5 L 198.5 180.1 L 199.7 179.7 L 201 179.3 L 202.2 178.8 L 203.4 178.3 L 204.6 177.8 L 205.9 177.2 L 207.1 176.6 L 208.3 175.9 L 209.5 175.2 L 210.8 174.5 L 212 173.8 L 213.2 173 L 214.4 172.1 L 215.7 171.3 L 216.9 170.4 L 218.1 169.4 L 219.4 168.5 L 220.6 167.5 L 221.8 166.4 L 223 165.4 L 224.3 164.3 L 225.5 163.1 L 226.7 161.9 L 227.9 160.7 L 229.2 159.5 L 230.4 158.2 L 231.6 156.9 L 232.9 155.5 L 234.1 154.1 L 235.3 152.7 L 236.5 151.2 L 237.8 149.7 L 239 148.2 L 240.2 146.6 L 241.4 145 L 242.7 143.4 L 243.9 141.7 L 245.1 140 L 246.3 138.3 L 247.6 136.5 L 248.8 134.7 L 250 132.8 L 251.3 131 L 252.5 129 L 253.7 127.1 L 254.9 125.1 L 256.2 123.1 L 257.4 121 L 258.6 118.9 L 259.8 116.8 L 261.1 114.6 L 262.3 112.4 L 263.5 110.2 L 264.8 107.9 L 266 105.6 L 267.2 103.3 L 268.4 100.9 L 269.7 98.5 L 270.9 96 L 272.1 93.6 L 273.3 91 L 274.6 88.5 L 275.8 85.9 L 277 83.3 L 278.2 80.6 L 279.5 77.9 L 280.7 75.2 L 281.9 72.4 L 283.2 69.6 L 284.4 66.8 L 285.6 63.9 L 286.8 61 L 288.1 58.1 L 289.3 55.1 L 290.5 52.1 L 291.7 49.1 L 293 46 L 294.2 42.9 L 295.4 39.7 L 296.6 36.5 L 297.9 33.3 L 299.1 30.1 L 300.3 26.8 L 301.6 23.4 L 302.8 20.1 L 304 16.7 L 305.2 13.2 L 306.5 9.8 L 307.7 6.3" strokeWidth="2.4" fill="none" clipPath="url(#S241-c)" className="stroke-blue-600 dark:stroke-blue-400" />
            <path d="M 40 182.3 L 330 182.3" strokeWidth="1.1" fill="none" strokeDasharray="4 3" clipPath="url(#S241-c)" className="stroke-green-600 dark:stroke-green-400" />
            <path d="M 40 109.5 L 330 109.5" strokeWidth="1.1" fill="none" strokeDasharray="4 3" clipPath="url(#S241-c)" className="stroke-green-600 dark:stroke-green-400" />
            <path d="M 40 145.9 L 330 145.9" strokeWidth="1.1" fill="none" strokeDasharray="4 3" clipPath="url(#S241-c)" className="stroke-red-600 dark:stroke-red-400" />
            <path d="M 40 36.8 L 330 36.8" strokeWidth="1.1" fill="none" strokeDasharray="4 3" clipPath="url(#S241-c)" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="106.1" y1="191.4" x2="263.9" y2="191.4" strokeWidth="4" className="stroke-green-600 dark:stroke-green-400" />
            <line x1="73.5" y1="202.3" x2="129.2" y2="202.3" strokeWidth="4" className="stroke-red-600 dark:stroke-red-400" />
            <line x1="240.8" y1="202.3" x2="296.5" y2="202.3" strokeWidth="4" className="stroke-red-600 dark:stroke-red-400" />
            <text x="36" y="105.5" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-green-600 dark:fill-green-400">y = 2</text>
            <text x="36" y="32.8" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">y = 4</text>
            <text x="36" y="159.9" fontSize="12" textAnchor="end" fontFamily="serif" className="fill-red-600 dark:fill-red-400">y = 1</text>
            <text x="350" y="60" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">f⁻¹(A) = [−√2, √2]</text>
            <text x="350" y="90" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">f⁻¹(B) = [−2, −1] ∪ [1, 2]</text>
            <text x="350" y="130" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">f⁻¹(A) ∩ f⁻¹(B)</text>
            <text x="350" y="154" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">= [−√2, −1] ∪ [1, √2]</text>
            <text x="350" y="178" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">= f⁻¹(A ∩ B)</text>
        </svg>
    );
}

export function Fig3_3_1() {
    return (
        <svg viewBox="0 0 560 260" className="w-full max-w-[560px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="法 3 の合同による Z の同値類 [0]、[1]、[2]。R/Z では、x − y ∈ Z の点が同じ類">
            <defs>
                <marker id="S331-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <line x1="20" y1="70" x2="540" y2="70" strokeWidth="1.3" markerEnd="url(#S331-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <circle cx="60" cy="70" r="13" strokeWidth="2" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <text x="60" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">-5</text>
            <circle cx="96" cy="70" r="13" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="96" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">-4</text>
            <circle cx="132" cy="70" r="13" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="132" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">-3</text>
            <circle cx="168" cy="70" r="13" strokeWidth="2" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <text x="168" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">-2</text>
            <circle cx="204" cy="70" r="13" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="204" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">-1</text>
            <circle cx="240" cy="70" r="13" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="240" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <circle cx="276" cy="70" r="13" strokeWidth="2" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <text x="276" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <circle cx="312" cy="70" r="13" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="312" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <circle cx="348" cy="70" r="13" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="348" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <circle cx="384" cy="70" r="13" strokeWidth="2" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <text x="384" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <circle cx="420" cy="70" r="13" strokeWidth="2" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="420" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">5</text>
            <circle cx="456" cy="70" r="13" strokeWidth="2" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="456" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <circle cx="492" cy="70" r="13" strokeWidth="2" className="stroke-green-600 dark:stroke-green-400 fill-white dark:fill-slate-800" />
            <text x="492" y="75" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <text x="280" y="30" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">整数を 3 で割った余りで 3 つの類に分ける（色が類）</text>
            <text x="60" y="120" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">[0] = &#123;…, -6, -3, 0, 3, 6, …&#125;</text>
            <text x="230" y="120" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-green-600 dark:fill-green-400">[1] = &#123;…, -5, -2, 1, 4, …&#125;</text>
            <text x="400" y="120" fontSize="13" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">[2] = &#123;…, -4, -1, 2, 5, …&#125;</text>
            <line x1="20" y1="200" x2="540" y2="200" strokeWidth="1.3" markerEnd="url(#S331-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <line x1="80" y1="195" x2="80" y2="205" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="80" y="222" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">-1</text>
            <line x1="200" y1="195" x2="200" y2="205" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="200" y="222" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <line x1="320" y1="195" x2="320" y2="205" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="320" y="222" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <line x1="440" y1="195" x2="440" y2="205" strokeWidth="1.2" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="440" y="222" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <circle cx="116" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="236" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="356" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <circle cx="476" cy="200" r="5" className="fill-red-600 dark:fill-red-400" />
            <text x="280" y="175" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">x ~ y ⇔ x − y ∈ Z：0.3 + n（n ∈ Z）は、すべて同じ類</text>
            <text x="280" y="248" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">各類は、[0, 1) の点をちょうど 1 つ含む</text>
        </svg>
    );
}

export function Fig3_4_1() {
    return (
        <svg viewBox="0 0 380 220" className="w-full max-w-[380px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="商写像 π と、f から誘導される写像 f̄ の可換図式">
            <defs>
                <marker id="S341-arrB" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-blue-600 dark:fill-blue-400" /></marker>
                <marker id="S341-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
                <marker id="S341-arrR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-red-600 dark:fill-red-400" /></marker>
            </defs>
            <text x="60" y="46" fontSize="20" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">X</text>
            <text x="60" y="176" fontSize="18" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">X/∼</text>
            <text x="320" y="111" fontSize="20" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">Y</text>
            <line x1="60" y1="60" x2="60" y2="146" strokeWidth="2" markerEnd="url(#S341-arrB)" className="stroke-blue-600 dark:stroke-blue-400" />
            <text x="46" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-blue-600 dark:fill-blue-400">π</text>
            <line x1="80" y1="44" x2="298" y2="93" strokeWidth="2" markerEnd="url(#S341-arrK)" className="stroke-slate-700 dark:stroke-slate-300" />
            <text x="200" y="56" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">f</text>
            <line x1="98" y1="164" x2="298" y2="117" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#S341-arrR)" className="stroke-red-600 dark:stroke-red-400" />
            <text x="200" y="162" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-red-600 dark:fill-red-400">f̄</text>
        </svg>
    );
}

export function Fig4_1_1() {
    return (
        <svg viewBox="0 0 300 260" className="w-full max-w-[300px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="{1, 2, 3, 6} の整除関係のハッセ図">
            <line x1="150" y1="195" x2="80" y2="145" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="150" y1="195" x2="220" y2="145" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="80" y1="115" x2="150" y2="65" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="220" y1="115" x2="150" y2="65" strokeWidth="1.6" className="stroke-slate-400 dark:stroke-slate-500" />
            <ellipse cx="150" cy="210" rx="20" ry="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="150" y="216" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <ellipse cx="80" cy="130" rx="20" ry="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="80" y="136" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">2</text>
            <ellipse cx="220" cy="130" rx="20" ry="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="220" y="136" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <ellipse cx="150" cy="50" rx="20" ry="16" strokeWidth="1.8" className="fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400" />
            <text x="150" y="56" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <text x="150" y="20" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2 と 3 は比較できない</text>
            <text x="150" y="250" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">線で結ばれた下の元が、上の元を割り切る</text>
        </svg>
    );
}

export function Fig4_2_1() {
    return (
        <svg viewBox="0 0 360 230" className="w-full max-w-[360px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="極大元はあるが最大元がない半順序集合">
            <line x1="70" y1="178" x2="110" y2="62" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="178" x2="110" y2="62" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="190" y1="178" x2="250" y2="62" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="300" y1="178" x2="250" y2="62" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <circle cx="70" cy="190" r="12" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="70" y="195" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">a</text>
            <circle cx="190" cy="190" r="12" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="190" y="195" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">b</text>
            <circle cx="300" cy="190" r="12" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="300" y="195" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">c</text>
            <circle cx="110" cy="50" r="12" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="110" y="55" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">p</text>
            <circle cx="250" cy="50" r="12" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="250" y="55" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-700 dark:fill-slate-200">q</text>
            <text x="110" y="20" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">極大元</text>
            <text x="250" y="20" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">極大元</text>
            <text x="180" y="222" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">最大元はない</text>
        </svg>
    );
}

export function Fig5_2_1() {
    return (
        <svg viewBox="0 0 420 280" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="φ(a, b) = 2ᵃ(2b + 1) − 1 による ℕ × ℕ の番号づけ">
            <rect x="46" y="203" width="48" height="34" className="fill-amber-500/20" />
            <text x="70" y="225" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">0</text>
            <rect x="46" y="159" width="48" height="34" className="fill-amber-500/20" />
            <text x="70" y="181" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">2</text>
            <text x="70" y="137" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">4</text>
            <text x="70" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">6</text>
            <text x="70" y="49" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">8</text>
            <rect x="108" y="203" width="48" height="34" className="fill-amber-500/20" />
            <text x="132" y="225" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">1</text>
            <rect x="108" y="159" width="48" height="34" className="fill-amber-500/20" />
            <text x="132" y="181" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">5</text>
            <text x="132" y="137" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">9</text>
            <text x="132" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">13</text>
            <text x="132" y="49" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">17</text>
            <rect x="170" y="203" width="48" height="34" className="fill-amber-500/20" />
            <text x="194" y="225" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">3</text>
            <text x="194" y="181" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">11</text>
            <text x="194" y="137" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">19</text>
            <text x="194" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">27</text>
            <text x="194" y="49" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">35</text>
            <text x="256" y="225" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">7</text>
            <text x="256" y="181" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">23</text>
            <text x="256" y="137" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">39</text>
            <text x="256" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">55</text>
            <text x="256" y="49" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">71</text>
            <text x="318" y="225" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">15</text>
            <text x="318" y="181" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">47</text>
            <text x="318" y="137" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">79</text>
            <text x="318" y="93" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">111</text>
            <text x="318" y="49" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">143</text>
            <text x="70" y="254" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <text x="132" y="254" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <text x="194" y="254" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <text x="256" y="254" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <text x="318" y="254" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <text x="26" y="225" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">0</text>
            <text x="26" y="181" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">1</text>
            <text x="26" y="137" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">2</text>
            <text x="26" y="93" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">3</text>
            <text x="26" y="49" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">4</text>
            <text x="358" y="254" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">a</text>
            <text x="26" y="16" fontSize="14" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">b</text>
            <text x="210" y="270" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">強調：φ(0,0)=0、φ(1,0)=1、φ(0,1)=2、φ(2,0)=3、φ(1,1)=5</text>
        </svg>
    );
}

export function Fig5_2_2() {
    return (
        <svg viewBox="0 0 520 130" className="w-full max-w-[520px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="整数 ℤ を 0, 1, −1, 2, −2, … の順に自然数と対応させる">
            <defs>
                <marker id="S522-arrK" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" className="fill-slate-700 dark:fill-slate-200" /></marker>
            </defs>
            <text x="50" y="30" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">0</text>
            <text x="50" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">0</text>
            <line x1="50" y1="40" x2="50" y2="90" strokeWidth="1.4" markerEnd="url(#S522-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="120" y="30" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">1</text>
            <text x="120" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <line x1="120" y1="40" x2="120" y2="90" strokeWidth="1.4" markerEnd="url(#S522-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="190" y="30" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">2</text>
            <text x="190" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">−1</text>
            <line x1="190" y1="40" x2="190" y2="90" strokeWidth="1.4" markerEnd="url(#S522-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="260" y="30" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">3</text>
            <text x="260" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <line x1="260" y1="40" x2="260" y2="90" strokeWidth="1.4" markerEnd="url(#S522-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="330" y="30" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">4</text>
            <text x="330" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">−2</text>
            <line x1="330" y1="40" x2="330" y2="90" strokeWidth="1.4" markerEnd="url(#S522-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="400" y="30" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">5</text>
            <text x="400" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">3</text>
            <line x1="400" y1="40" x2="400" y2="90" strokeWidth="1.4" markerEnd="url(#S522-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="470" y="30" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-blue-600 dark:fill-blue-400">6</text>
            <text x="470" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">−3</text>
            <line x1="470" y1="40" x2="470" y2="90" strokeWidth="1.4" markerEnd="url(#S522-arrK)" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="14" y="30" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">ℕ</text>
            <text x="14" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" fontStyle="italic" className="fill-slate-500 dark:fill-slate-400">ℤ</text>
            <text x="530" y="30" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">…</text>
            <text x="530" y="108" fontSize="16" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">…</text>
        </svg>
    );
}

export function Fig5_3_1() {
    return (
        <svg viewBox="0 0 440 270" className="w-full max-w-[440px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="カントールの対角線論法：r₁ = 0.5000…、r₂ = 0.3333…、r₃ = 0.1111…">
            <text x="20" y="55" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">r₁ = 0.</text>
            <rect x="112" y="35" width="36" height="30" className="fill-amber-500/20" />
            <text x="130" y="56" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">5</text>
            <text x="182" y="56" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="234" y="56" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="286" y="56" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">0</text>
            <text x="324" y="56" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">…</text>
            <text x="20" y="91" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">r₂ = 0.</text>
            <text x="130" y="92" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <rect x="164" y="71" width="36" height="30" className="fill-amber-500/20" />
            <text x="182" y="92" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">3</text>
            <text x="234" y="92" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="286" y="92" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">3</text>
            <text x="324" y="92" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">…</text>
            <text x="20" y="127" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">r₃ = 0.</text>
            <text x="130" y="128" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="182" y="128" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <rect x="216" y="107" width="36" height="30" className="fill-amber-500/20" />
            <text x="234" y="128" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-amber-600 dark:fill-amber-400">1</text>
            <text x="286" y="128" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">1</text>
            <text x="324" y="128" fontSize="14" textAnchor="start" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">…</text>
            <line x1="20" y1="152" x2="338" y2="152" strokeWidth="1.2" className="stroke-slate-400 dark:stroke-slate-500" />
            <text x="20" y="180" fontSize="15" textAnchor="start" fontFamily="serif" className="fill-red-600 dark:fill-red-400">x = 0.</text>
            <text x="130" y="180" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <text x="182" y="180" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">1</text>
            <text x="234" y="180" fontSize="17" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">2</text>
            <text x="286" y="180" fontSize="15" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">…</text>
            <text x="220" y="235" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">対角成分 5、3、1 に対し x₁ = 1、x₂ = 1、x₃ = 2</text>
            <text x="220" y="255" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">x は r₁ と第1位、r₂ と第2位、r₃ と第3位で異なる</text>
        </svg>
    );
}

export function Fig6_2_1() {
    return (
        <svg viewBox="0 0 420 250" className="w-full max-w-[420px] h-auto rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" role="img" aria-label="{1,2,3} を除いた冪集合の包含関係と3つの極大元">
            <line x1="210" y1="192" x2="110" y2="143" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="192" x2="210" y2="143" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="192" x2="310" y2="143" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="110" y1="117" x2="110" y2="68" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="110" y1="117" x2="210" y2="68" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="117" x2="110" y2="68" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="210" y1="117" x2="310" y2="68" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="310" y1="117" x2="210" y2="68" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <line x1="310" y1="117" x2="310" y2="68" strokeWidth="1.4" className="stroke-slate-400 dark:stroke-slate-500" />
            <rect x="178" y="192" width="64" height="26" rx="13" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="210" y="210" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">{"∅"}</text>
            <rect x="78" y="117" width="64" height="26" rx="13" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="110" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">{"{1}"}</text>
            <rect x="178" y="117" width="64" height="26" rx="13" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="210" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">{"{2}"}</text>
            <rect x="278" y="117" width="64" height="26" rx="13" strokeWidth="1.8" className="stroke-blue-600 dark:stroke-blue-400 fill-white dark:fill-slate-800" />
            <text x="310" y="135" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">{"{3}"}</text>
            <rect x="78" y="42" width="64" height="26" rx="13" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="110" y="60" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">{"{1, 2}"}</text>
            <rect x="178" y="42" width="64" height="26" rx="13" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="210" y="60" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">{"{1, 3}"}</text>
            <rect x="278" y="42" width="64" height="26" rx="13" strokeWidth="1.8" className="stroke-red-600 dark:stroke-red-400 fill-white dark:fill-slate-800" />
            <text x="310" y="60" fontSize="14" textAnchor="middle" fontFamily="serif" className="fill-slate-700 dark:fill-slate-200">{"{2, 3}"}</text>
            <text x="210" y="24" fontSize="13" textAnchor="middle" fontFamily="serif" className="fill-red-600 dark:fill-red-400">極大元（3つ）</text>
            <text x="210" y="240" fontSize="12" textAnchor="middle" fontFamily="serif" className="fill-slate-500 dark:fill-slate-400">線は下から上への包含を表す。{"{1, 2, 3}"} は除いてあるので最大元はない</text>
        </svg>
    );
}
