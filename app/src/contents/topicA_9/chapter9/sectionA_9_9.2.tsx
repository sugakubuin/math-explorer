import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9i } from '../figures/Figures';

export default function CentralPath() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、バリア問題 <InlineMath math="(\mathrm{P}_\mu)" /> の解 <InlineMath math="x(\mu)" /> が、各 <InlineMath math="\mu > 0" /> でただ 1 つ存在することを示しました。<InlineMath math="\mu" /> を動かすと、これらの点は、実行可能領域の内部に、1 本の曲線を描きます。この曲線を、中心路といいます。内点法は、この曲線に沿って、<InlineMath math="\mu \to 0" /> の端にある最適解に、近づく算法です。</p>

            <p className="leading-relaxed">この節では、中心路を、主問題と双対問題の両方の変数を含む連立方程式で、特徴づけます。この方程式は、第3章の相補性条件 <InlineMath math="x_j s_j = 0" /> の右辺を、<InlineMath math="\mu" /> に置き換えた形をしています。さらに、中心路上の点での双対ギャップが、<InlineMath math="n \mu" /> に等しいことを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中心路の特徴づけ</h2>

            <p className="leading-relaxed">標準形の (P) の双対問題 (D) は、変数 <InlineMath math="y" /> と、スラック変数 <InlineMath math="s = c - A^{\top} y \ge 0" /> を使って表せます。最適解は、第3章の相補性条件（Theorem 3.4-1）から、次の連立方程式の解として特徴づけられます。</p>

            <BlockMath math="A x = b, \qquad A^{\top} y + s = c, \qquad x_j s_j = 0 \ (j = 1, \ldots, n), \qquad x, s \ge 0" />

            <p className="leading-relaxed">バリア問題の最適性条件は、相補性条件の右辺 0 を、<InlineMath math="\mu" /> に置き換えた式になります。</p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (バリア問題の最適性条件)">
                <p><InlineMath math="x \in F^0" /> が <InlineMath math="(\mathrm{P}_\mu)" /> の最小点であることは、次を満たす <InlineMath math="(y, s)" /> が存在することと同値である。さらに、このとき <InlineMath math="(y, s)" /> は、ただ 1 つに定まる。</p>
                <BlockMath math="A x = b, \quad A^{\top} y + s = c, \quad x_j s_j = \mu \ (j = 1, \ldots, n), \quad x, s > 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇒) <InlineMath math="A" /> の行は線形独立なので、実行可能な点は、すべて正則点である。<InlineMath math="\displaystyle f_\mu(x) = c^{\top} x - \mu \sum_j \ln x_j" /> の勾配は <InlineMath math="c - \mu x^{-1}" />（<InlineMath math="x^{-1}" /> は成分ごとの逆数）で、Theorem 6.1-1 により、ある <InlineMath math="w" /> について、<InlineMath math="c - \mu x^{-1} + A^{\top} w = 0" /> である。<InlineMath math="y = -w" />、<InlineMath math="s = \mu x^{-1} > 0" /> とおくと、<InlineMath math="A^{\top} y + s = c" /> と <InlineMath math="x_j s_j = \mu" /> を得る。</p>
                <p className="mt-2">(⇐) 方程式を満たす <InlineMath math="(y, s)" /> があるとする。<InlineMath math="s = \mu x^{-1}" /> なので、<InlineMath math="\nabla f_\mu(x) = c - s = A^{\top} y" /> である。<InlineMath math="f_\mu" /> は凸なので、任意の <InlineMath math="x' \in F^0" /> について、Theorem 5.2-2 により、<InlineMath math="f_\mu(x') \ge f_\mu(x) + y^{\top} A (x' - x) = f_\mu(x)" /> である。</p>
                <p className="mt-2">一意性：<InlineMath math="s = \mu x^{-1}" /> で決まる。<InlineMath math="A^{\top} y = c - s" /> の解は、<InlineMath math="A^{\top}" /> の列が線形独立なので、ただ 1 つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、バリア問題の解 <InlineMath math="x(\mu)" /> に、双対側の変数 <InlineMath math="y(\mu), s(\mu)" /> が、自動的に付いてきます。この三つ組が、<InlineMath math="\mu" /> を動かしてつくる曲線を、中心路と呼びます。</p>

            <ContentBox type="definition" title="Definition 9.2-1 (中心路)">
                <p>Theorem 9.2-1 の連立方程式の解 <InlineMath math="(x(\mu), y(\mu), s(\mu))" /> を、<InlineMath math="\mu" /> が <InlineMath math="(0, \infty)" /> を動くときにつくる曲線を、<b>中心路</b>（central path）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-1 (中心路の計算)">
                <p>Example 9.1-2 の問題では、<InlineMath math="A = (1, 1)" />、<InlineMath math="b = 1" />、<InlineMath math="c = (1, 0)" /> で、<InlineMath math="s = (1 - y, -y)" /> である。<InlineMath math="\mu = 0.1" /> では、<InlineMath math="x_1 \approx 0.0901" />、<InlineMath math="x_2 \approx 0.9099" /> で、<InlineMath math="s_1 = \mu / x_1 \approx 1.1099" />、<InlineMath math="y = 1 - s_1 \approx -0.1099" />、<InlineMath math="s_2 = -y \approx 0.1099" /> となる。確かに <InlineMath math="x_2 s_2 \approx 0.1000 = \mu" /> が成り立つ。<InlineMath math="\mu \to 0" /> で、<InlineMath math="x \to (0, 1)" />、<InlineMath math="y \to 0" />、<InlineMath math="s \to (1, 0)" /> となり、これは、この問題の最適解の組である。</p>
            </ContentBox>

            <Figure label="Figure 9.2-1" caption={<>実行可能領域（線分）上の中心路。<InlineMath math="\mu = 1" /> で <InlineMath math="x_1 \approx 0.382" />、<InlineMath math="\mu = 0.1" /> で <InlineMath math="x_1 \approx 0.0901" />、<InlineMath math="\mu = 0.01" /> で <InlineMath math="x_1 \approx 0.0099" /> と、<InlineMath math="\mu" /> を小さくすると、最適解 <InlineMath math="(0, 1)" /> に近づく。</>}>
                <FigA9i />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対ギャップと最適解への収束</h2>

            <p className="leading-relaxed">中心路が、最適解に向かうことを保証する鍵は、主問題の目的関数の値と、双対問題の目的関数の値の差（双対ギャップ）です。弱双対定理（Theorem 3.2-1）により、実行可能な <InlineMath math="x, y" /> について、<InlineMath math="b^{\top} y \le c^{\top} x" /> です。差 <InlineMath math="c^{\top} x - b^{\top} y" /> が小さければ、両方とも、最適値に近いことが分かります。</p>

            <ContentBox type="theorem" title="Theorem 9.2-2 (中心路上の双対ギャップ)">
                <p><InlineMath math="x" /> が (P) の、<InlineMath math="(y, s)" /> が (D) の、厳密に実行可能な解ならば、次が成り立つ。特に、中心路上の点では、このギャップは <InlineMath math="n \mu" /> で、最適値 <InlineMath math="p^{*}" /> について、次の評価を得る。</p>
                <BlockMath math="\begin{aligned} c^{\top} x - b^{\top} y &= x^{\top} s \\ b^{\top} y(\mu) \le p^{*} &\le c^{\top} x(\mu) \\ c^{\top} x(\mu) - p^{*} &\le n \mu \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c = A^{\top} y + s" /> と <InlineMath math="A x = b" /> から、<InlineMath math="c^{\top} x - b^{\top} y = (A^{\top} y + s)^{\top} x - y^{\top} A x = s^{\top} x" /> である。中心路上では、<InlineMath math="x_j s_j = \mu" /> なので、<InlineMath math="x^{\top} s = n \mu" /> である。弱双対定理により、<InlineMath math="b^{\top} y(\mu) \le p^{*} \le c^{\top} x(\mu)" /> で、<InlineMath math="c^{\top} x(\mu) - p^{*} \le c^{\top} x(\mu) - b^{\top} y(\mu) = n \mu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 9.2-1 の <InlineMath math="\mu = 0.1" /> で、定理を確かめます。</p>

            <ContentBox type="example" title="Example 9.2-2 (ギャップの確認)">
                <p>Example 9.2-1 では、<InlineMath math="c^{\top} x \approx 0.0901" />、<InlineMath math="b^{\top} y \approx -0.1099" /> で、ギャップは <InlineMath math="0.2000 = n \mu" />（<InlineMath math="n = 2" />）である。また、<InlineMath math="x^{\top} s = 0.0901 \times 1.1099 + 0.9099 \times 0.1099 \approx 0.1 + 0.1 = 0.2" /> である。最適値 <InlineMath math="p^{*} = 0" /> は、<InlineMath math="-0.1099 \le 0 \le 0.0901" /> を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">ギャップの評価から、<InlineMath math="\mu \to 0" /> で、中心路の主問題の側が、最適解に収束することが、分かります。</p>

            <ContentBox type="corollary" title="Corollary 9.2-1 (中心路の極限)">
                <p><InlineMath math="\mu_k \to 0" /> のとき、<InlineMath math="x(\mu_k)" /> の集積点は、(P) の最適解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実行可能領域が有界なので、<InlineMath math="x(\mu_k)" /> は有界で、収束する部分列をもつ。その極限 <InlineMath math="\bar{x}" /> は、閉集合 <InlineMath math="\{ A x = b, \, x \ge 0 \}" /> に属し、実行可能である。Theorem 9.2-2 により、<InlineMath math="c^{\top} x(\mu_k) \le p^{*} + n \mu_k" /> で、極限をとると <InlineMath math="c^{\top} \bar{x} \le p^{*}" /> である。したがって、<InlineMath math="c^{\top} \bar{x} = p^{*}" /> で、<InlineMath math="\bar{x}" /> は最適解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最適解が複数ある場合の極限と、実際の算法との関係を、備考にまとめます。</p>

            <ContentBox type="remark" title="中心路の極限と近似的な追跡">
                <p>最適解が 1 つに決まらない問題でも、中心路は、最適解の集合の「中心」（解析的中心）に収束することが知られています。単体法が頂点を目指すのに対し、内点法は、最適解の集合の中央に近づく点が、違います。内点法は、中心路上の点を、厳密に求めるのではなく、中心路の近くの点を、次々に求めます。近くの点を求めるごとに、<InlineMath math="\mu" /> を少しだけ小さくするので、各段階で、ニュートン法を 1 回行えば、十分です。次の節で、この手順と、近くにとどまる条件を、具体的に定めます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、中心路を方程式で特徴づけ、そのギャップが <InlineMath math="n \mu" /> であることを示しました。</p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>バリア問題の最小点は、連立方程式 <InlineMath math="A x = b" />、<InlineMath math="A^{\top} y + s = c" />、<InlineMath math="x_j s_j = \mu" />（<InlineMath math="x, s > 0" />）の、ただ 1 つの解として特徴づけられる。</li>
                    <li>中心路は、これらの解の曲線で、相補性条件 <InlineMath math="x_j s_j = 0" /> の右辺を <InlineMath math="\mu" /> にしたものである。</li>
                    <li>中心路上の双対ギャップは <InlineMath math="n \mu" /> で、<InlineMath math="\mu \to 0" /> で、<InlineMath math="x(\mu)" /> の集積点は最適解である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
