import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IsoperimetricProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                これまでの変分問題では、許容関数に課される条件は境界条件だけでした。しかし「長さが決まったひもで囲める最大の面積」のように、許容関数が別の汎関数の値についての条件を満たさなければならない問題も多くあります。この章では、こうした制約付きの変分問題を扱います。この節では、積分型の制約をもつ等周問題を定式化し、その代表的な結果である等周不等式をフーリエ級数で証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">等周問題の定義</h2>

            <p className="leading-relaxed">
                「等周」という名前は、周の長さを一定にして面積を最大にする古典的な問題に由来します。現在では、積分で表される制約をもつ変分問題を一般に等周問題と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (等周問題)">
                <p><InlineMath math="F(x, u, p)" />、<InlineMath math="g(x, u, p)" /> を <InlineMath math="C^2" /> 級関数とし、</p>
                <BlockMath math="\begin{aligned} J[u] &= \int_a^bF(x, u, u')\,dx, \\ G[u] &= \int_a^bg(x, u, u')\,dx \end{aligned}" />
                <p>とする。定数 <InlineMath math="\ell" /> に対し、境界条件 <InlineMath math="u(a) = A" />、<InlineMath math="u(b) = B" /> と制約 <InlineMath math="G[u] = \ell" /> を満たす <InlineMath math="C^2" /> 級関数の中で <InlineMath math="J" /> を極値化する問題を<b>等周問題（isoperimetric problem）</b>という。<InlineMath math="G[u] = \ell" /> を<b>積分制約</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (ディドの問題)">
                <p><InlineMath math="\ell > 2a" /> とする。長さ <InlineMath math="\ell" /> のひもの両端を <InlineMath math="x" /> 軸上の点 <InlineMath math="(\pm a, 0)" /> に固定し、ひもと線分 <InlineMath math="[-a, a]" /> で囲む面積を最大にしたい。ひもをグラフ <InlineMath math="y = u(x) \ge 0" /> で表すと、これは</p>
                <BlockMath math="\begin{aligned} J[u] &= \int_{-a}^au\,dx \ \text{を最大化}, \\ G[u] &= \int_{-a}^a\sqrt{1 + u'^2}\,dx = \ell, \\ u(-a) &= u(a) = 0 \end{aligned}" />
                <p>という等周問題である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (懸垂線の問題)">
                <p>長さ <InlineMath math="\ell > 2a" />、線密度 <InlineMath math="\rho" /> の鎖の両端を <InlineMath math="(\pm a, 0)" /> につるす。鎖をグラフ <InlineMath math="y = u(x)" /> で表すと、位置エネルギーは <InlineMath math="\rho g\int u\,ds" /> である。定数倍を除いて、鎖の形は</p>
                <BlockMath math="\begin{aligned} J[u] &= \int_{-a}^au\sqrt{1 + u'^2}\,dx \ \text{を最小化}, \\ G[u] &= \int_{-a}^a\sqrt{1 + u'^2}\,dx = \ell, \\ u(-a) &= u(a) = 0 \end{aligned}" />
                <p>という等周問題の解として決まる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                これらの問題は §7.2 のラグランジュ乗数法で解きます。その前に、ディドの問題の閉曲線版である等周不等式を、変分法とは別の方法で証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">等周不等式</h2>

            <p className="leading-relaxed">
                同じ長さの閉曲線の中で、最も大きな面積を囲むのは円です。これを不等式の形で表したのが等周不等式です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (等周不等式)">
                <p>長さ <InlineMath math="L" /> の区分的に <InlineMath math="C^1" /> 級の単純閉曲線が囲む領域の面積を <InlineMath math="A" /> とすると</p>
                <BlockMath math="4\pi A \le L^2" />
                <p>が成り立つ。等号が成り立つのは、曲線が円のときに限る。これを<b>等周不等式（isoperimetric inequality）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（パラメータの選び方）</b> 曲線を反時計回りに弧長 <InlineMath math="s \in [0, L]" /> でパラメータ表示し、<InlineMath math="t = 2\pi s/L" /> とおく。すると <InlineMath math="(x(t), y(t))" /> は周期 <InlineMath math="2\pi" /> の連続で区分的に <InlineMath math="C^1" /> 級の関数で、有限個の点を除いて</p>
                <BlockMath math="x'(t)^2 + y'(t)^2 = \Big(\frac{L}{2\pi}\Big)^2" />
                <p>を満たす。グリーンの定理から、面積は <InlineMath math="\displaystyle A = \int_0^{2\pi}x\,y'\,dt" /> である。</p>
                <p><b>Step 2（フーリエ展開）</b> <InlineMath math="x" />、<InlineMath math="y" /> のフーリエ係数を</p>
                <BlockMath math="\begin{aligned} x &\sim \frac{a_0}{2} + \sum_{n \ge 1}(a_n\cos nt + b_n\sin nt), \\ y &\sim \frac{c_0}{2} + \sum_{n \ge 1}(c_n\cos nt + d_n\sin nt) \end{aligned}" />
                <p>とする。<InlineMath math="x" /> は連続かつ区分的に <InlineMath math="C^1" /> 級なので、部分積分により <InlineMath math="x'" /> の係数は <InlineMath math="\cos nt" /> について <InlineMath math="nb_n" />、<InlineMath math="\sin nt" /> について <InlineMath math="-na_n" /> である。<InlineMath math="y'" /> も同様である。</p>
                <p><b>Step 3（パーセバルの等式）</b> パーセバルの等式（フーリエ解析）を <InlineMath math="x'" />、<InlineMath math="y'" /> に使うと</p>
                <BlockMath math="\begin{aligned} \frac{L^2}{2\pi^2} &= \frac{1}{\pi}\int_0^{2\pi}(x'^2 + y'^2)\,dt \\ &= \sum_{n \ge 1}n^2(a_n^2 + b_n^2 + c_n^2 + d_n^2) \end{aligned}" />
                <p>である。また、内積についてのパーセバルの等式を <InlineMath math="x" /> と <InlineMath math="y'" /> に使うと（<InlineMath math="y'" /> の定数項は 0）</p>
                <BlockMath math="A = \int_0^{2\pi}xy'\,dt = \pi\sum_{n \ge 1}n(a_nd_n - b_nc_n)" />
                <p>である。</p>
                <p><b>Step 4（平方和）</b> 以上から</p>
                <BlockMath math="\begin{aligned} L^2 - 4\pi A = 2\pi^2\sum_{n \ge 1}\big[&(na_n - d_n)^2 + (nb_n + c_n)^2 \\ &+ (n^2 - 1)(c_n^2 + d_n^2)\big] \end{aligned}" />
                <p>である（右辺を展開すると <InlineMath math="n^2(a_n^2 + b_n^2 + c_n^2 + d_n^2) - 2n(a_nd_n - b_nc_n)" /> になる）。右辺の各項は 0 以上なので <InlineMath math="4\pi A \le L^2" /> である。</p>
                <p><b>Step 5（等号の場合）</b> 等号が成り立つと、各 <InlineMath math="n" /> で括弧内が 0 である。<InlineMath math="n \ge 2" /> では <InlineMath math="c_n = d_n = 0" />、したがって <InlineMath math="a_n = b_n = 0" /> である。<InlineMath math="n = 1" /> では <InlineMath math="d_1 = a_1" />、<InlineMath math="c_1 = -b_1" /> である。よって</p>
                <BlockMath math="\begin{aligned} x &= \frac{a_0}{2} + a_1\cos t + b_1\sin t, \\ y &= \frac{c_0}{2} - b_1\cos t + a_1\sin t \end{aligned}" />
                <p>で、<InlineMath math="(x - a_0/2)^2 + (y - c_0/2)^2 = a_1^2 + b_1^2" /> から曲線は円である。逆に円では <InlineMath math="L = 2\pi R" />、<InlineMath math="A = \pi R^2" /> で等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                比 <InlineMath math="4\pi A/L^2" /> は 1 以下で、円に近い形ほど 1 に近くなります。簡単な図形で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-3 (正方形と円)">
                <p>1 辺 1 の正方形では <InlineMath math="L = 4" />、<InlineMath math="A = 1" /> なので</p>
                <BlockMath math="4\pi A = 4\pi \approx 12.57 < 16 = L^2" />
                <p>で、比は <InlineMath math="\pi/4 \approx 0.785" /> である。半径 <InlineMath math="R" /> の円では <InlineMath math="4\pi A = 4\pi^2R^2 = (2\pi R)^2 = L^2" /> で、等号が成り立つ。同じ周長 4 の円の面積は <InlineMath math="4/\pi \approx 1.27" /> で、正方形より約 27% 大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                等周問題は、数学の中でも特に古い歴史をもつ問題です。
            </p>

            <ContentBox type="remark" title="等周問題の歴史と高次元化">
                <p>古代カルタゴの建国伝説では、女王ディドは「牛 1 頭の皮で覆える土地」を与えられ、皮を細いひもにして海岸線とともに大きな半円の土地を囲んだといわれます。円が最適であることの最初の議論として知られるのは、1838 年のシュタイナーの幾何学的証明です。ただし、シュタイナーの証明は最大値が存在することを前提にしていました。この点を補った厳密な証明の 1 つが、ここで紹介した 1901 年のフルヴィッツの証明です。高次元では、<InlineMath math="n" /> 次元の領域の体積と境界の面積の間の不等式になり、関数の微分の大きさで関数の大きさを評価するソボレフ不等式と深く関係します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「等周問題の設定」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「変分問題のラグランジュ乗数法」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>等周問題は、積分制約 <InlineMath math="G[u] = \ell" /> のもとで <InlineMath math="J[u]" /> を極値化する問題である。</li>
                    <li>ディドの問題と懸垂線の問題は、長さを制約とする等周問題である。</li>
                    <li>等周不等式 <InlineMath math="4\pi A \le L^2" /> が成り立ち、等号は円に限る。</li>
                    <li>フルヴィッツの証明では、パーセバルの等式で <InlineMath math="L^2 - 4\pi A" /> を平方和に書く。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
