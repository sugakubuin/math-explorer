import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH12 } from '../figures/Figures';

export default function RieszThorinInterpolation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">フーリエ変換は、<InlineMath math="L^1" /> から <InlineMath math="L^\infty" /> へは有界（<InlineMath math="\|\hat{f}\|_\infty \le \|f\|_1" />）で、<InlineMath math="L^2" /> から <InlineMath math="L^2" /> へも有界（プランシュレルの等式）です。この 2 つの「端」の情報だけから、その間の <InlineMath math="L^p" /> について、何がいえるでしょうか。同じ問いは、フーリエ変換に限らず、畳み込み、積分作用素、特異積分など、調和解析のいたるところに現れます。端の評価から、途中の評価を導く方法を<b>補間</b>（interpolation）といいます。</p>

            <p className="leading-relaxed">この節では、複素関数論の最大値の原理を使う、リース＝トーリンの補間定理を証明します。主張は、端の評価の定数 <InlineMath math="M_0" />、<InlineMath math="M_1" /> から、途中の評価の定数が <InlineMath math="M_0^{1-\theta} M_1^{\theta}" /> で抑えられるという、きれいな形をしています。証明の鍵は、アダマールの三線定理です。次の節で、これをフーリエ変換に適用して、ハウスドルフ＝ヤングの不等式を得ます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アダマールの三線定理</h2>

            <p className="leading-relaxed">複素平面の帯状領域 <InlineMath math="\{ z : 0 \le \mathrm{Re}\, z \le 1 \}" /> 上で、正則関数の大きさを、両端の直線上の大きさから評価します。最大値の原理（複素解析）は、有界領域で成り立つ主張なので、帯の両端で <InlineMath math="|z| \to \infty" /> となる方向を、適当な因子でおさえる工夫が必要です。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (アダマールの三線定理)">
                <p><InlineMath math="F" /> を、閉じた帯 <InlineMath math="\{ 0 \le \mathrm{Re}\, z \le 1 \}" /> 上で有界かつ連続で、内部で正則な関数とする。<InlineMath math="M_0, M_1 > 0" /> について、すべての実数 <InlineMath math="t" /> で <InlineMath math="|F(it)| \le M_0" />、<InlineMath math="|F(1 + it)| \le M_1" /> ならば、<InlineMath math="0 \le x \le 1" /> とすべての <InlineMath math="t" /> について、次が成り立つ。</p>
                <BlockMath math="|F(x + it)| \le M_0^{1 - x} M_1^{x}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G(z) = F(z)\, M_0^{z - 1} M_1^{-z}" /> とおく。<InlineMath math="|M_0^{z-1}| = M_0^{\mathrm{Re}\, z - 1}" /> なので、<InlineMath math="|G(it)| = |F(it)| / M_0 \le 1" />、<InlineMath math="|G(1 + it)| = |F(1+it)| / M_1 \le 1" /> である。<InlineMath math="G" /> も帯の上で有界である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="G_\varepsilon(z) = G(z)\, e^{\varepsilon (z^2 - 1)}" /> とおくと、<InlineMath math="z = x + it" />、<InlineMath math="0 \le x \le 1" /> のとき、<InlineMath math="|e^{\varepsilon (z^2 - 1)}| = e^{\varepsilon (x^2 - t^2 - 1)} \le e^{-\varepsilon t^2}" /> である。</p>
                <p className="mt-2"><InlineMath math="G" /> は有界なので、<InlineMath math="|t| \to \infty" /> のとき、<InlineMath math="x" /> について一様に <InlineMath math="G_\varepsilon \to 0" /> である。そこで <InlineMath math="R > 0" /> を、<InlineMath math="|t| \ge R" /> で <InlineMath math="|G_\varepsilon| \le 1" /> となるようにとる。長方形 <InlineMath math="[0, 1] \times [-R, R]" /> の辺上では、<InlineMath math="x = 0" /> で <InlineMath math="|G_\varepsilon| \le e^{-\varepsilon (1 + t^2)} \le 1" />、<InlineMath math="x = 1" /> で <InlineMath math="|G_\varepsilon| \le e^{-\varepsilon t^2} \le 1" />、<InlineMath math="|t| = R" /> で <InlineMath math="|G_\varepsilon| \le 1" /> である。最大値の原理により、長方形の内部でも <InlineMath math="|G_\varepsilon| \le 1" /> である。<InlineMath math="R" /> はいくらでも大きくとれるので、帯全体で <InlineMath math="|G_\varepsilon| \le 1" /> である。</p>
                <p className="mt-2"><InlineMath math="\varepsilon \to 0" /> とすると、帯全体で <InlineMath math="|G| \le 1" /> を得る。すなわち <InlineMath math="|F(z)| \le |M_0^{1 - z} M_1^{z}| = M_0^{1-x} M_1^{x}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この評価が、具体的な関数で成り立つことを見ておきます。</p>

            <ContentBox type="example" title="Example 1.2-1 (三線定理の確認)">
                <p><InlineMath math="F(z) = e^{z^2}" /> は、帯で有界かつ正則である。<InlineMath math="z = x + it" /> のとき <InlineMath math="|F(z)| = e^{x^2 - t^2}" /> なので、<InlineMath math="|F(it)| = e^{-t^2} \le 1 = M_0" />、<InlineMath math="|F(1 + it)| = e^{1 - t^2} \le e = M_1" /> である。Lemma 1.2-1 の評価は <InlineMath math="|F(x + it)| \le e^{x}" /> で、実際に <InlineMath math="e^{x^2 - t^2} \le e^{x^2} \le e^{x}" />（<InlineMath math="0 \le x \le 1" />）が成り立つ。<InlineMath math="t = 0" /> では、<InlineMath math="x = 0, 1" /> のとき等号になる。</p>
            </ContentBox>

            <p className="leading-relaxed">三線定理は、「対数をとると、帯の中での <InlineMath math="|F|" /> の大きさは、両端の値の凸結合で抑えられる」と読めます。次に、この道具を、作用素の <InlineMath math="L^p" /> ノルムの評価に使います。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">補間定理の主張と証明</h2>

            <p className="leading-relaxed"><InlineMath math="(X, \mu)" />、<InlineMath math="(Y, \nu)" /> を <InlineMath math="\sigma" />-有限な測度空間とし、<InlineMath math="L^p" /> は複素数値の空間とします。<b>単関数</b>とは、測度が有限な可測集合の定義関数の、有限個の線形結合のことです。線形作用素 <InlineMath math="T" /> は、単関数から、<InlineMath math="Y" /> 上の可測関数への写像として与えられているとします。単関数は <InlineMath math="L^p" />（<InlineMath math="p < \infty" />）で稠密なので、<InlineMath math="L^p" /> からの有界性が示せれば、<InlineMath math="T" /> は <InlineMath math="L^p" /> 全体に、一意に拡張されます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (リース＝トーリンの補間定理)">
                <p><InlineMath math="1 \le p_0, p_1 \le \infty" />、<InlineMath math="1 \le q_0, q_1 \le \infty" /> とし、<InlineMath math="T" /> は単関数上の線形作用素で、すべての単関数 <InlineMath math="f" /> について、次を満たすとする。</p>
                <BlockMath math="\|Tf\|_{q_0} \le M_0 \|f\|_{p_0}, \qquad \|Tf\|_{q_1} \le M_1 \|f\|_{p_1}" />
                <p><InlineMath math="0 < \theta < 1" /> に対して、<InlineMath math="p" />、<InlineMath math="q" /> を次で定める。</p>
                <BlockMath math="\frac{1}{p} = \frac{1 - \theta}{p_0} + \frac{\theta}{p_1}, \qquad \frac{1}{q} = \frac{1 - \theta}{q_0} + \frac{\theta}{q_1}" />
                <p><InlineMath math="p < \infty" /> ならば、すべての単関数 <InlineMath math="f" /> について、次が成り立つ。</p>
                <BlockMath math="\|Tf\|_q \le M_0^{1 - \theta} M_1^{\theta}\, \|f\|_p" />
                <p>特に、<InlineMath math="T" /> は <InlineMath math="L^p" /> から <InlineMath math="L^q" /> への有界作用素に一意に拡張される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M_0" /> または <InlineMath math="M_1" /> が 0 のときは、<InlineMath math="T = 0" /> である。以下 <InlineMath math="M_0, M_1 > 0" /> とし、<InlineMath math="M = M_0^{1-\theta} M_1^{\theta}" /> とおく。<InlineMath math="\|f\|_p = 1" /> の単関数 <InlineMath math="f" /> と、<InlineMath math="\|g\|_{q'} = 1" /> の単関数 <InlineMath math="g" />（<InlineMath math="Y" /> 上、<InlineMath math="q'" /> は <InlineMath math="q" /> の共役指数）に対して、<InlineMath math="\left| \displaystyle \int Tf \cdot g\, d\nu \right| \le M" /> を示せば十分である。<InlineMath math="L^q" /> ノルムは、このような <InlineMath math="g" /> との積分の上限で表されるからである（ヘルダーの不等式と、単関数による近似）。</p>
                <p className="mt-2"><InlineMath math="\displaystyle f = \sum_j a_j e^{i \alpha_j} \chi_{A_j}" />、<InlineMath math="\displaystyle g = \sum_k b_k e^{i \beta_k} \chi_{B_k}" />（<InlineMath math="a_j, b_k > 0" />、<InlineMath math="A_j" /> は互いに素、<InlineMath math="B_k" /> も互いに素）と書く。帯の上の複素数 <InlineMath math="z" /> に対して、次のおき方をする。</p>
                <BlockMath math="\begin{aligned} P(z) &= p \left( \frac{1 - z}{p_0} + \frac{z}{p_1} \right), \\ Q(z) &= q' \left( \frac{1 - z}{q_0'} + \frac{z}{q_1'} \right) \end{aligned}" />
                <p className="mt-2">すると <InlineMath math="P(\theta) = 1" />、<InlineMath math="Q(\theta) = 1" /> である。<InlineMath math="\displaystyle f_z = \sum_j a_j^{P(z)} e^{i \alpha_j} \chi_{A_j}" />、<InlineMath math="\displaystyle g_z = \sum_k b_k^{Q(z)} e^{i \beta_k} \chi_{B_k}" /> とおき、<InlineMath math="\Phi(z) = \displaystyle \int T(f_z)\, g_z\, d\nu" /> と定める。<InlineMath math="\Phi" /> は、<InlineMath math="a_j^{P(z)}" /> などの指数関数の、有限個の積の和なので、帯の上で有界かつ連続で、内部で正則である。また <InlineMath math="f_\theta = f" />、<InlineMath math="g_\theta = g" /> より、<InlineMath math="\Phi(\theta) = \displaystyle \int Tf \cdot g\, d\nu" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathrm{Re}\, z = 0" /> のとき、<InlineMath math="|a_j^{P(it)}| = a_j^{p / p_0}" /> なので、<InlineMath math="\displaystyle \|f_{it}\|_{p_0}^{p_0} = \sum_j a_j^{p} |A_j| = \|f\|_p^p = 1" /> である（<InlineMath math="p_0 = \infty" /> のときは、<InlineMath math="|f_{it}| = \chi_{\mathrm{supp} f}" /> で <InlineMath math="\|f_{it}\|_\infty = 1" />）。同様に <InlineMath math="\|g_{it}\|_{q_0'} = 1" /> である。ヘルダーの不等式と仮定により、<InlineMath math="|\Phi(it)| \le \|T f_{it}\|_{q_0} \|g_{it}\|_{q_0'} \le M_0" /> を得る。<InlineMath math="\mathrm{Re}\, z = 1" /> でも同様に、<InlineMath math="|\Phi(1 + it)| \le M_1" /> である。</p>
                <p className="mt-2">Lemma 1.2-1 により、<InlineMath math="|\Phi(\theta)| \le M_0^{1-\theta} M_1^{\theta} = M" /> である。これが示すべきことであった。最後に、<InlineMath math="p < \infty" /> なので単関数は <InlineMath math="L^p" /> で稠密で、有界な作用素は一意に拡張される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補間定理の評価が、小さな行列の例で、等号まで含めて成り立つことを確かめます。</p>

            <ContentBox type="example" title="Example 1.2-2 (行列の補間)">
                <p><InlineMath math="\mathbb{C}^2" /> に数え上げ測度を入れ、行列 <InlineMath math="T = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" /> を考える。成分の絶対値の最大が 1 なので、<InlineMath math="\|Tf\|_\infty \le \|f\|_1" />（<InlineMath math="p_0 = 1" />、<InlineMath math="q_0 = \infty" />、<InlineMath math="M_0 = 1" />）である。また <InlineMath math="T^{\top} T = 2I" /> なので、<InlineMath math="\|Tf\|_2 = \sqrt{2} \|f\|_2" />（<InlineMath math="p_1 = q_1 = 2" />、<InlineMath math="M_1 = \sqrt{2}" />）である。</p>
                <p><InlineMath math="\theta = 1/2" /> とすると、<InlineMath math="1/p = \tfrac{1}{2} \cdot 1 + \tfrac{1}{2} \cdot \tfrac{1}{2} = \tfrac{3}{4}" />、<InlineMath math="1/q = \tfrac{1}{2} \cdot 0 + \tfrac{1}{2} \cdot \tfrac{1}{2} = \tfrac{1}{4}" /> で、<InlineMath math="p = 4/3" />、<InlineMath math="q = 4" /> である。Theorem 1.2-1 により、<InlineMath math="\|Tf\|_4 \le 2^{1/4} \|f\|_{4/3}" /> である。<InlineMath math="f = (1, 0)" /> では <InlineMath math="Tf = (1, 1)" /> で、<InlineMath math="\|Tf\|_4 = 2^{1/4}" />、<InlineMath math="\|f\|_{4/3} = 1" /> なので、評価は等号で成り立ち、定数 <InlineMath math="2^{1/4}" /> は改善できない。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>補間の図。横軸が <InlineMath math="1/p" />、縦軸が <InlineMath math="1/q" /> の平面で、端の評価 <InlineMath math="(1, 0)" />（<InlineMath math="L^1 \to L^\infty" />）と <InlineMath math="(1/2, 1/2)" />（<InlineMath math="L^2 \to L^2" />）を結ぶ線分上に、Example 1.2-2 の点 <InlineMath math="(3/4, 1/4)" />（<InlineMath math="\theta = 1/2" />）がある。</>}>
                <FigH12 />
            </Figure>

            <p className="leading-relaxed">図のように、リース＝トーリンの定理は、<InlineMath math="(1/p, 1/q)" /> 平面で、2 点を結ぶ線分上の点に、評価が伝わることを述べています。定数の対数も、この線分上で、端の値の凸結合以下になります。</p>

            <ContentBox type="corollary" title="Corollary 1.2-1 (ノルムの対数凸性)">
                <p><InlineMath math="T" /> を、Theorem 1.2-1 と同じ設定の線形作用素とし、<InlineMath math="\|T\|_{p \to q}" /> を、<InlineMath math="L^p" /> から <InlineMath math="L^q" /> への作用素ノルム（有界でなければ <InlineMath math="\infty" />）とする。このとき、<InlineMath math="(1/p, 1/q)" /> の関数 <InlineMath math="\log \|T\|_{p \to q}" /> は凸である。すなわち、<InlineMath math="0 < \theta < 1" /> と、<InlineMath math="p < \infty" /> となる 2 点について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \|T\|_{p \to q} &\le \|T\|_{p_0 \to q_0}^{1 - \theta} \\ &\quad \times \|T\|_{p_1 \to q_1}^{\theta} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M_0 = \|T\|_{p_0 \to q_0}" />、<InlineMath math="M_1 = \|T\|_{p_1 \to q_1}" /> が有限のときは、Theorem 1.2-1 そのものである。どちらかが <InlineMath math="\infty" /> のときは、右辺が <InlineMath math="\infty" /> になるので、主張は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補間定理は、<InlineMath math="T" /> が 1 つの作用素である限り、つねに使えます。たとえば、作用素を畳み込みにとれば、次の節で述べるヤングの不等式が出ます。</p>

            <ContentBox type="remark" title="補間の歴史と他の補間法">
                <p>M. リースは 1926 年に、非負の核をもつ作用素について、この型の定理を示しました。G. O. トーリンは 1939 年に、複素関数論を使う、ここでの証明を与え、一般の線形作用素に拡張しました。この方法は、<InlineMath math="T" /> を <InlineMath math="z" /> に依存する作用素の族 <InlineMath math="T_z" /> に置き換える、スタインの解析的補間へと発展しています。一方、<InlineMath math="L^1" /> や <InlineMath math="L^\infty" /> での有界性が成り立たないときは、リース＝トーリンの定理は使えません。弱型の評価（次々節）から補間するマルチンケヴィッチの定理は、そのような場合のための、別の道具です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、複素補間の考え方で、端の評価から途中の評価を導く方法を学びました。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>アダマールの三線定理：帯上の有界な正則関数の大きさは、両端の最大値の対数凸結合で抑えられる（Lemma 1.2-1）。</li>
                    <li>リース＝トーリンの補間定理：端の評価の定数 <InlineMath math="M_0" />、<InlineMath math="M_1" /> から、途中の評価が <InlineMath math="M_0^{1-\theta} M_1^{\theta}" /> で成り立つ（Theorem 1.2-1）。</li>
                    <li><InlineMath math="(1/p, 1/q)" /> 平面で、評価が成り立つ点の集合は、定数の対数について凸である（Corollary 1.2-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
