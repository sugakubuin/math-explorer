import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConvolutionAndGroupAlgebra() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、局所コンパクト群にハール測度が定まることを見ました。この節では、ハール測度を使って、群の上の畳み込みを定義し、<InlineMath math="L^1(G)" /> が畳み込みを積とするバナッハ環になることを示します。<InlineMath math="\mathbb{R}^n" /> では、フーリエ変換が畳み込みを積に変えることが、変換の最大の効用でした。群の上でも、同じ構造が、バナッハ環の言葉で取り出されます。</p>

            <p className="leading-relaxed">以下、<InlineMath math="G" /> は、第二可算な可換局所コンパクト群（以下、LCA 群）とし、群の演算を加法で書き、単位元を <InlineMath math="0" />、ハール測度を <InlineMath math="dx" /> と書きます。可換なので、ハール測度は、左右の平行移動と、符号の反転 <InlineMath math="x \mapsto -x" /> のどれに関しても不変です（Proposition 2.1-1）。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">群の上の畳み込み</h2>

            <ContentBox type="definition" title="Definition 2.2-1 (畳み込み)">
                <p><InlineMath math="f, g \in L^1(G)" /> に対して、<InlineMath math="f" /> と <InlineMath math="g" /> の<b>畳み込み</b>（たたみこみ、convolution）を、次で定める。</p>
                <BlockMath math="(f * g)(x) = \int_G f(y)\, g(x - y)\, dy" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (整数群と円周群の畳み込み)">
                <p><InlineMath math="G = \mathbb{Z}" />（数え上げ測度）では、<InlineMath math="\displaystyle (f * g)(m) = \displaystyle \sum_{k \in \mathbb{Z}} f(k) g(m - k)" /> で、数列の畳み込みである。<InlineMath math="f = (1, 2)" />（<InlineMath math="f(0) = 1" />、<InlineMath math="f(1) = 2" />）、<InlineMath math="g = (1, 3)" /> のとき、<InlineMath math="f * g = (1, 5, 6)" /> である。<InlineMath math="G = \mathbb{T}" /> では、<InlineMath math="2\pi" /> 周期関数の畳み込み <InlineMath math="\displaystyle \int_0^{2\pi} f(y)\, g(x - y)\, dy" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">畳み込みの積としての性質を、次の定理にまとめます。</p>

            <ContentBox type="theorem" title={<span>Theorem 2.2-1 (<InlineMath math="L^1(G)" /> はバナッハ環)</span>}>
                <p><InlineMath math="f, g, h \in L^1(G)" /> に対して、<InlineMath math="f * g" /> はほとんどすべての <InlineMath math="x" /> で定義され、<InlineMath math="L^1(G)" /> に属する。次が成り立つ。</p>
                <BlockMath math="\|f * g\|_1 \le \|f\|_1\, \|g\|_1" />
                <p>また、<InlineMath math="f * g = g * f" /> と <InlineMath math="(f * g) * h = f * (g * h)" /> が成り立つ。したがって、<InlineMath math="L^1(G)" /> は、畳み込みを積とする可換なバナッハ環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>トネリの定理とハール測度の平行移動不変性により、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\iint |f(y)|\, |g(x - y)|\, dy\, dx \\ &= \int |f(y)| \Bigl( \int |g(x - y)|\, dx \Bigr) dy \\ &= \|f\|_1 \|g\|_1 \end{aligned}" />
                <p className="mt-2">よって、<InlineMath math="\displaystyle \int |f(y)|\, |g(x - y)|\, dy" /> はほとんどすべての <InlineMath math="x" /> で有限で、フビニの定理により <InlineMath math="f * g \in L^1" />、<InlineMath math="\|f * g\|_1 \le \|f\|_1\|g\|_1" /> である。可換性は、<InlineMath math="y \mapsto x - y" /> の変数変換（ハール測度の不変性）から出る。結合性は、フビニの定理で、2 重積分の順序を入れ替えて確かめる。<InlineMath math="L^1(G)" /> は完備で、積は連続なので、バナッハ環である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な数列で、ノルムの評価を確かめます。</p>

            <ContentBox type="example" title="Example 2.2-2 (ノルムの等号)">
                <p>Example 2.2-1 の <InlineMath math="f = (1, 2)" />、<InlineMath math="g = (1, 3)" /> では、<InlineMath math="\|f\|_1 = 3" />、<InlineMath math="\|g\|_1 = 4" />、<InlineMath math="\|f * g\|_1 = 1 + 5 + 6 = 12" /> で、等号 <InlineMath math="\|f * g\|_1 = \|f\|_1\|g\|_1" /> が成り立つ。一般に、<InlineMath math="f, g \ge 0" /> のときは、等号が成り立つ。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平行移動の連続性と近似単位元</h2>

            <p className="leading-relaxed">畳み込みの解析では、平行移動 <InlineMath math="\tau_y f(x) = f(x - y)" /> が <InlineMath math="y" /> について連続であることが、基本的な性質になります。</p>

            <ContentBox type="proposition" title={<span>Proposition 2.2-1 (<InlineMath math="L^p" /> での平行移動の連続性)</span>}>
                <p><InlineMath math="1 \le p < \infty" />、<InlineMath math="f \in L^p(G)" /> とする。<InlineMath math="y \to 0" /> のとき、<InlineMath math="\|\tau_y f - f\|_p \to 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_c(G)" /> は、<InlineMath math="L^p(G)" /> で稠密である（ラドン測度の標準的な性質として認める）。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="\varphi \in C_c(G)" /> を <InlineMath math="\|f - \varphi\|_p < \varepsilon" /> ととる。<InlineMath math="K = \operatorname{supp} \varphi" />、<InlineMath math="V" /> を <InlineMath math="0" /> のコンパクトな近傍とし、<InlineMath math="L = K + V" /> とおくと、<InlineMath math="y \in V" /> のとき <InlineMath math="\tau_y\varphi - \varphi" /> の台は <InlineMath math="L" /> に含まれる。Proposition 2.1-2 により、<InlineMath math="y" /> が十分 <InlineMath math="0" /> に近ければ <InlineMath math="\|\tau_y\varphi - \varphi\|_\infty < \varepsilon / (1 + |L|^{1/p})" /> なので、<InlineMath math="\|\tau_y\varphi - \varphi\|_p < \varepsilon" /> である。したがって、次の評価が成り立つ。</p>
                <BlockMath math="\|\tau_y f - f\|_p \le \|\tau_y(f - \varphi)\|_p + \|\tau_y\varphi - \varphi\|_p + \|\varphi - f\|_p < 3\varepsilon" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">区間の指示関数で、この連続性を確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.2-3 (平行移動の連続性と <InlineMath math="p = \infty" /> での失敗)</span>}>
                <p><InlineMath math="G = \mathbb{R}" />、<InlineMath math="f = \mathbf{1}_{[0, 1]}" /> とする。<InlineMath math="0 < |y| \le 1" /> のとき、<InlineMath math="\tau_y f - f" /> は、長さ <InlineMath math="|y|" /> の 2 つの区間で <InlineMath math="\pm 1" /> をとるので、<InlineMath math="\|\tau_y f - f\|_p = (2|y|)^{1/p}" /> で、<InlineMath math="y \to 0" /> で <InlineMath math="0" /> に近づく。一方、<InlineMath math="p = \infty" /> では、<InlineMath math="\|\tau_y f - f\|_\infty = 1" />（<InlineMath math="y \ne 0" />）で、連続性は成り立たない。<InlineMath math="p < \infty" /> の仮定が、必要である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、畳み込みで、関数を近似する道具を導入します。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (近似単位元)">
                <p><InlineMath math="L^1(G)" /> の関数列 <InlineMath math="(u_k)" /> が<b>近似単位元</b>（approximate identity）であるとは、次の 3 条件を満たすことをいう。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての <InlineMath math="k" /> で <InlineMath math="u_k \ge 0" /> である。</li>
                    <li>すべての <InlineMath math="k" /> で <InlineMath math="\displaystyle \int_G u_k\, dx = 1" /> である。</li>
                    <li><InlineMath math="0" /> の任意の近傍 <InlineMath math="U" /> に対して、<InlineMath math="\displaystyle \int_{G \setminus U} u_k\, dx \to 0" />（<InlineMath math="k \to \infty" />）である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (実数直線上の近似単位元)">
                <p><InlineMath math="G = \mathbb{R}" /> で、<InlineMath math="u_k = \dfrac{k}{2}\, \mathbf{1}_{[-1/k, 1/k]}" /> は、近似単位元である。<InlineMath math="\displaystyle \int u_k = 1" /> で、<InlineMath math="0" /> の近傍 <InlineMath math="U = (-\delta, \delta)" /> に対し、<InlineMath math="k > 1/\delta" /> ならば <InlineMath math="\displaystyle \int_{G \setminus U} u_k = 0" /> である。ガウス関数 <InlineMath math="u_k(x) = \sqrt{k/\pi}\, e^{-kx^2}" /> も、近似単位元である。</p>
            </ContentBox>

            <p className="leading-relaxed">近似単位元との畳み込みは、元の関数を近似します。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (近似単位元による近似)">
                <p><InlineMath math="(u_k)" /> を近似単位元とし、<InlineMath math="1 \le p < \infty" />、<InlineMath math="f \in L^p(G)" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="\|u_k * f - f\|_p \to 0 \qquad (k \to \infty)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u_k * f(x) - f(x) = \displaystyle \int u_k(y) (f(x - y) - f(x))\, dy" /> である。<InlineMath math="h \in L^{p'}(G)" />、<InlineMath math="\|h\|_{p'} \le 1" /> に対し、トネリの定理とヘルダーの不等式により、次が成り立つ。</p>
                <BlockMath math="\Bigl| \int (u_k * f - f)\, h\, dx \Bigr| \le \int u_k(y)\, \|\tau_y f - f\|_p\, dy" />
                <p className="mt-2"><InlineMath math="\varepsilon > 0" /> に対して、Proposition 2.2-1 により、<InlineMath math="0" /> の近傍 <InlineMath math="U" /> を、<InlineMath math="y \in U" /> のとき <InlineMath math="\|\tau_y f - f\|_p < \varepsilon" /> となるようにとる。右辺を、<InlineMath math="U" /> 上と <InlineMath math="G \setminus U" /> 上に分けると、<InlineMath math="U" /> 上は <InlineMath math="\varepsilon" /> 以下、<InlineMath math="G \setminus U" /> 上は <InlineMath math="\displaystyle 2\|f\|_p \displaystyle \int_{G \setminus U} u_k" /> 以下である。後者は <InlineMath math="k \to \infty" /> で <InlineMath math="0" /> に近づく。<InlineMath math="h" /> について上限をとると、<InlineMath math="\displaystyle \limsup_k \|u_k * f - f\|_p \le \varepsilon" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">区間の指示関数で、近似の誤差を計算します。</p>

            <ContentBox type="example" title="Example 2.2-5 (区間の指示関数の近似)">
                <p><InlineMath math="G = \mathbb{R}" />、<InlineMath math="u_k = \dfrac{k}{2} \mathbf{1}_{[-1/k, 1/k]}" />、<InlineMath math="f = \mathbf{1}_{[0, 1]}" /> とする。<InlineMath math="u_k * f" /> は、<InlineMath math="f" /> の長さ <InlineMath math="2/k" /> の区間での平均で、<InlineMath math="f" /> の不連続点 <InlineMath math="0" /> と <InlineMath math="1" /> のそばだけで <InlineMath math="f" /> と異なる。計算すると、各点のそばで <InlineMath math="\|\cdot\|_1" /> の誤差は <InlineMath math="1/(2k)" /> で、合計は次のようになる。</p>
                <BlockMath math="\|u_k * f - f\|_1 = \frac{1}{k} \to 0" />
            </ContentBox>

            <p className="leading-relaxed">近似単位元は、<InlineMath math="L^1(G)" /> が「単位元に近いもの」を持つことを示します。では、<InlineMath math="L^1(G)" /> に、本当の単位元があるのはいつでしょうか。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単位元をもつ条件</h2>

            <p className="leading-relaxed">近似単位元の存在から、次の定理が従います。</p>

            <ContentBox type="theorem" title={<span>Theorem 2.2-3 (<InlineMath math="L^1(G)" /> が単位元をもつ条件)</span>}>
                <p><InlineMath math="L^1(G)" /> が、畳み込みに関する単位元をもつための必要十分条件は、<InlineMath math="G" /> が離散群であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> が離散のとき、ハール測度は数え上げ測度（に正規化したもの）で、<InlineMath math="\delta_0 = \mathbf{1}_{\{0\}}" /> は、<InlineMath math="\delta_0 * f = f" /> を満たす単位元である。</p>
                <p className="mt-2">逆に、単位元 <InlineMath math="u \in L^1(G)" /> があるとする。<InlineMath math="G" /> は第二可算なので、<InlineMath math="0" /> の近傍の基は可算で、コンパクトな近傍の減少列 <InlineMath math="V_k" />（任意の近傍 <InlineMath math="U" /> に対し、十分大きい <InlineMath math="k" /> で <InlineMath math="V_k \subset U" />）がとれる。<InlineMath math="u_k = \mathbf{1}_{V_k}/|V_k|" /> は、近似単位元である。単位元の性質から <InlineMath math="u * u_k = u_k" /> である。一方、Theorem 2.2-2 により <InlineMath math="u * u_k \to u" /> なので、<InlineMath math="u_k \to u" />（<InlineMath math="L^1" /> で）である。<InlineMath math="0" /> の近傍 <InlineMath math="U" /> に対し、<InlineMath math="\displaystyle \int_{G \setminus U} |u|\, dx = \lim_k \int_{G \setminus U} u_k = 0" /> なので、<InlineMath math="u" /> は、<InlineMath math="\{0\}" /> の外でほとんどすべての点で <InlineMath math="0" /> である。</p>
                <p className="mt-2"><InlineMath math="G" /> が離散でないなら、<InlineMath math="|\{0\}| = 0" /> である。実際、<InlineMath math="|\{0\}| > 0" /> なら、平行移動不変性により、すべての 1 点の測度が <InlineMath math="|\{0\}|" /> で、コンパクト近傍は有限個の点からなる。ハウスドルフ性から <InlineMath math="\{0\}" /> は開集合になり、<InlineMath math="G" /> は離散である。したがって <InlineMath math="u = 0" /> で、<InlineMath math="u * f = 0 \ne f" />（<InlineMath math="f \ne 0" />）となって矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な群で、結果を確かめます。</p>

            <ContentBox type="example" title="Example 2.2-6 (単位元をもたない代数)">
                <p><InlineMath math="L^1(\mathbb{R})" /> は、単位元をもたない。実際、<InlineMath math="\delta_0 * f = f" /> を満たす関数 <InlineMath math="\delta_0" /> は存在しない。ディラックのデルタは、関数ではなく、測度である。一方、<InlineMath math="\mathbb{Z}" /> 上の <InlineMath math="L^1(\mathbb{Z}) = \ell^1(\mathbb{Z})" /> は、<InlineMath math="\delta_0" /> を単位元にもつ。<InlineMath math="\mathbb{T}" /> はコンパクトだが離散でないので、<InlineMath math="L^1(\mathbb{T})" /> は、単位元をもたない。</p>
            </ContentBox>

            <p className="leading-relaxed">単位元がないことは、バナッハ環の理論での扱いに、影響します。単位元を形式的に付け加えて、ゲルファント理論を適用します。</p>

            <ContentBox type="remark" title="測度環と畳み込み">
                <p><InlineMath math="L^1(G)" /> に単位元を加える自然な方法は、<InlineMath math="G" /> 上の有限複素ラドン測度の空間 <InlineMath math="M(G)" /> を考えることです。<InlineMath math="M(G)" /> は、測度の畳み込み <InlineMath math="\mu * \nu(E) = \displaystyle \iint \mathbf{1}_E(x + y)\, d\mu(x)\, d\nu(y)" /> で、単位元 <InlineMath math="\delta_0" /> をもつバナッハ環になり、<InlineMath math="L^1(G)" /> は、その閉イデアルです。確率論では、独立な確率変数の和の分布が、分布の畳み込みになります。次の節の指標とフーリエ変換は、この環の構造を調べる道具になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、<InlineMath math="L^1(G)" /> の代数構造と、近似による解析の道具を準備しました。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L^1(G)" /> は、畳み込みを積とする可換なバナッハ環である（Theorem 2.2-1）。</li>
                    <li><InlineMath math="L^p" /> 関数の平行移動は連続で、近似単位元との畳み込みは <InlineMath math="L^p" /> で元の関数に収束する（Proposition 2.2-1、Theorem 2.2-2）。</li>
                    <li><InlineMath math="L^1(G)" /> が単位元をもつのは、<InlineMath math="G" /> が離散のときに限る（Theorem 2.2-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
