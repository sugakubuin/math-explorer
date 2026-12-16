import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function DefinitionOfFundamentalGroup() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §2.1 で見たように、道の結合は、結合律も単位元も逆元ももちません。しかし、これらの違いは道を連続的に変形すれば解消できます。この節では、端点を固定した連続変形（道ホモトピー）を定義し、基点を始点とするループの道ホモトピー類全体が群をなすこと、すなわち基本群を構成します。基本群は、空間の「穴」を代数的に検出する最初の道具です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">道ホモトピー</h2>

            <p className="leading-relaxed">
                2 つの道を連続的に変形するとき、道全体の動き方は変えても、始点と終点は動かさないことにします。端点が動くと、すべての道が 1 点につぶれてしまうからです。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (道ホモトピー)">
                <p><InlineMath math="x_0" /> から <InlineMath math="x_1" /> への 2 つの道 <InlineMath math="\alpha, \beta : I \to X" /> が<b>道ホモトピック（path homotopic）</b>であるとは、連続写像 <InlineMath math="F : I \times I \to X" /> で</p>
                <BlockMath math="\begin{aligned} F(t, 0) &= \alpha(t), \quad F(t, 1) = \beta(t) \quad (t \in I), \\ F(0, s) &= x_0, \quad F(1, s) = x_1 \quad (s \in I) \end{aligned}" />
                <p>を満たすものが存在することをいい、<InlineMath math="\alpha \simeq_p \beta" /> と書く。<InlineMath math="F" /> を<b>道ホモトピー</b>（端点を固定したホモトピー）という。道 <InlineMath math="\alpha" /> の道ホモトピー同値類を <InlineMath math="[\alpha]" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (凸集合の中の道ホモトピー)">
                <p><InlineMath math="\mathbb{R}^n" /> の凸集合 <InlineMath math="C" /> の中で、同じ端点をもつ任意の 2 つの道 <InlineMath math="\alpha, \beta" /> は道ホモトピックである。実際、</p>
                <BlockMath math="F(t, s) = (1 - s)\alpha(t) + s\,\beta(t)" />
                <p>は <InlineMath math="C" /> の中にあって連続で、<InlineMath math="F(0, s) = \alpha(0)" />、<InlineMath math="F(1, s) = \alpha(1)" /> を満たす。たとえば <InlineMath math="\mathbb{R}^2" /> の 2 つの道 <InlineMath math="\alpha(t) = (t, 0)" /> と <InlineMath math="\beta(t) = (t, t(1 - t))" /> では、<InlineMath math="F(t, s) = (t,\ s\,t(1 - t))" /> が道ホモトピーを与える。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>Example 2.2-1 の道ホモトピー <InlineMath math="F(t, s) = (t,\ s\,t(1 - t))" />。<InlineMath math="s" /> が <InlineMath math="0" /> から <InlineMath math="1" /> に増えると、端点を止めたまま、線分 <InlineMath math="\alpha" /> が放物線の弧 <InlineMath math="\beta" /> に変形する。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">
                これまでと同様に、道ホモトピーも同値関係です。この確認は、Proposition 1.1-1 と同じ方法ですが、端点の固定を確認する必要があります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (道ホモトピーは同値関係)">
                <p>同じ端点をもつ道の集合の上で、道ホモトピー <InlineMath math="\simeq_p" /> は同値関係である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射律は <InlineMath math="F(t, s) = \alpha(t)" /> による。対称律は、<InlineMath math="F" /> に対して <InlineMath math="F'(t, s) = F(t, 1 - s)" /> を用いる。推移律は、<InlineMath math="F" /> を <InlineMath math="\alpha" /> から <InlineMath math="\beta" /> へ、<InlineMath math="G" /> を <InlineMath math="\beta" /> から <InlineMath math="\gamma" /> への道ホモトピーとして、</p>
                <BlockMath math="K(t, s) = \begin{cases} F(t, 2s) & (0 \leqq s \leqq 1/2), \\ G(t, 2s - 1) & (1/2 \leqq s \leqq 1) \end{cases}" />
                <p>と定める。<InlineMath math="s = 1/2" /> では <InlineMath math="F(t, 1) = \beta(t) = G(t, 0)" /> で一致し、貼り合わせ補題により <InlineMath math="K" /> は連続である。端点については <InlineMath math="K(0, s) = x_0" />、<InlineMath math="K(1, s) = x_1" /> が <InlineMath math="F" />、<InlineMath math="G" /> の性質から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                道の演算が群の公理を満たすことの証明の核心は、「道を進む速さを変えても、道ホモトピー類は変わらない」という次の補題です。
            </p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (再パラメータ化)">
                <p><InlineMath math="\varphi : I \to I" /> を <InlineMath math="\varphi(0) = 0" />、<InlineMath math="\varphi(1) = 1" /> を満たす連続写像とする。このとき、任意の道 <InlineMath math="\alpha" /> に対して、次が成り立つ。</p>
                <BlockMath math="\alpha \circ \varphi \simeq_p \alpha" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F(t, s) = \alpha\bigl((1 - s)\varphi(t) + s\,t\bigr)" /> とおく。<InlineMath math="(1 - s)\varphi(t) + s\,t \in I" /> で、<InlineMath math="F" /> は連続である。<InlineMath math="F(t, 0) = \alpha(\varphi(t))" />、<InlineMath math="F(t, 1) = \alpha(t)" /> で、<InlineMath math="F(0, s) = \alpha(0)" />、<InlineMath math="F(1, s) = \alpha(1)" /> であるから、道ホモトピーである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (速さを変えた道)">
                <p><InlineMath math="\mathbb{R}^2" /> の道 <InlineMath math="\alpha(t) = (t, t^2)" /> と <InlineMath math="\varphi(t) = t^2" /> について、<InlineMath math="\alpha \circ \varphi (t) = (t^2, t^4)" /> は、放物線 <InlineMath math="y = x^2" /> 上を、より遅く出発して進む道である。Lemma 2.2-1 により <InlineMath math="\alpha \circ \varphi \simeq_p \alpha" /> で、道ホモトピーは <InlineMath math="u = (1 - s)t^2 + st" /> として <InlineMath math="F(t, s) = (u, u^2)" /> で与えられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次の命題は、道の結合が道ホモトピー類の間の演算として、群の公理に相当する性質をすべてもつことを示します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (道ホモトピー類の演算)">
                <p>空間 <InlineMath math="X" /> の道 <InlineMath math="\alpha, \beta, \gamma" /> について、結合が定義されるとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="\alpha \simeq_p \alpha'" /> かつ <InlineMath math="\beta \simeq_p \beta'" /> ならば、<InlineMath math="\alpha * \beta \simeq_p \alpha' * \beta'" />。</p>
                <p>(2) 結合律：<InlineMath math="(\alpha * \beta) * \gamma \simeq_p \alpha * (\beta * \gamma)" />。</p>
                <p>(3) 単位律：<InlineMath math="\alpha" /> が <InlineMath math="x_0" /> から <InlineMath math="x_1" /> への道ならば、<InlineMath math="c_{x_0} * \alpha \simeq_p \alpha \simeq_p \alpha * c_{x_1}" />。</p>
                <p>(4) 逆元：<InlineMath math="\alpha * \bar{\alpha} \simeq_p c_{x_0}" /> かつ <InlineMath math="\bar{\alpha} * \alpha \simeq_p c_{x_1}" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F" /> を <InlineMath math="\alpha \simeq_p \alpha'" /> の、<InlineMath math="G" /> を <InlineMath math="\beta \simeq_p \beta'" /> の道ホモトピーとする。</p>
                <BlockMath math="K(t, s) = \begin{cases} F(2t, s) & (0 \leqq t \leqq 1/2), \\ G(2t - 1, s) & (1/2 \leqq t \leqq 1) \end{cases}" />
                <p>は、<InlineMath math="t = 1/2" /> で <InlineMath math="F(1, s) = \alpha(1) = \beta(0) = G(0, s)" /> により一致して連続で、端点が固定された <InlineMath math="\alpha * \beta" /> から <InlineMath math="\alpha' * \beta'" /> への道ホモトピーである。</p>
                <p className="mt-4">(2) 区分線形な <InlineMath math="\varphi : I \to I" /> を、次で定める。</p>
                <BlockMath math="\varphi(t) = \begin{cases} 2t & (0 \leqq t \leqq 1/4), \\ t + 1/4 & (1/4 \leqq t \leqq 1/2), \\ (t + 1)/2 & (1/2 \leqq t \leqq 1) \end{cases}" />
                <p><InlineMath math="\varphi" /> は連続で、<InlineMath math="\varphi(0) = 0" />、<InlineMath math="\varphi(1) = 1" /> を満たす。定義を比べると、<InlineMath math="(\alpha * \beta) * \gamma" /> は、<InlineMath math="[0, 1/4]" /> で <InlineMath math="\alpha(4t)" />、<InlineMath math="[1/4, 1/2]" /> で <InlineMath math="\beta(4t - 1)" />、<InlineMath math="[1/2, 1]" /> で <InlineMath math="\gamma(2t - 1)" /> であり、<InlineMath math="\alpha * (\beta * \gamma)" /> は、<InlineMath math="[0, 1/2]" /> で <InlineMath math="\alpha(2u)" />、<InlineMath math="[1/2, 3/4]" /> で <InlineMath math="\beta(4u - 2)" />、<InlineMath math="[3/4, 1]" /> で <InlineMath math="\gamma(4u - 3)" /> である。<InlineMath math="u = \varphi(t)" /> を代入すると前者に一致するから、<InlineMath math="(\alpha * \beta) * \gamma = (\alpha * (\beta * \gamma)) \circ \varphi" /> である。Lemma 2.2-1 により、これは <InlineMath math="\alpha * (\beta * \gamma)" /> に道ホモトピックである。</p>
                <p className="mt-4">(3) <InlineMath math="\varphi(t) = 0" />（<InlineMath math="t \leqq 1/2" />）、<InlineMath math="\varphi(t) = 2t - 1" />（<InlineMath math="t \geqq 1/2" />）とすると、<InlineMath math="c_{x_0} * \alpha = \alpha \circ \varphi" /> である。同様に、<InlineMath math="\psi(t) = 2t" />（<InlineMath math="t \leqq 1/2" />）、<InlineMath math="\psi(t) = 1" />（<InlineMath math="t \geqq 1/2" />）とすると、<InlineMath math="\alpha * c_{x_1} = \alpha \circ \psi" /> である。Lemma 2.2-1 により、どちらも <InlineMath math="\alpha" /> に道ホモトピックである。</p>
                <p className="mt-4">(4) 次の <InlineMath math="F" /> を考える。</p>
                <BlockMath math="F(t, s) = \begin{cases} \alpha\bigl(2t(1 - s)\bigr) & (0 \leqq t \leqq 1/2), \\ \alpha\bigl((2 - 2t)(1 - s)\bigr) & (1/2 \leqq t \leqq 1) \end{cases}" />
                <p><InlineMath math="t = 1/2" /> では、ともに <InlineMath math="\alpha(1 - s)" /> で一致して連続である。<InlineMath math="s = 0" /> では、<InlineMath math="\bar{\alpha}(2t - 1) = \alpha(2 - 2t)" /> により <InlineMath math="F(\cdot, 0) = \alpha * \bar{\alpha}" /> で、<InlineMath math="s = 1" /> では <InlineMath math="F(\cdot, 1) = c_{x_0}" /> である。また <InlineMath math="F(0, s) = F(1, s) = \alpha(0) = x_0" /> である。したがって <InlineMath math="\alpha * \bar{\alpha} \simeq_p c_{x_0}" />。第 2 式は、<InlineMath math="\bar{\bar{\alpha}} = \alpha" /> に第 1 式を適用して得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本群の定義と群構造</h2>

            <p className="leading-relaxed">
                Proposition 2.2-2 により、道ホモトピー類に対する演算 <InlineMath math="[\alpha][\beta] = [\alpha * \beta]" /> は well-defined で、群の公理をすべて満たします。基点を固定してループだけを考えれば、どの 2 つの元も積をとれるので、群が得られます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-2 (基本群)">
                <p>位相空間 <InlineMath math="X" /> と点 <InlineMath math="x_0 \in X" /> に対し、<InlineMath math="x_0" /> を基点とするループの道ホモトピー類全体の集合に、演算</p>
                <BlockMath math="[\alpha][\beta] = [\alpha * \beta]" />
                <p>を与えたものを、<InlineMath math="X" /> の <InlineMath math="x_0" /> における<b>基本群（fundamental group）</b>といい、<InlineMath math="\pi_1(X, x_0)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (凸集合の基本群は自明)">
                <p><InlineMath math="C" /> を <InlineMath math="\mathbb{R}^n" /> の空でない凸集合とし、<InlineMath math="x_0 \in C" /> とする。<InlineMath math="x_0" /> を基点とする任意のループ <InlineMath math="\alpha" /> は、Example 2.2-1 により、同じ端点をもつ定値ループ <InlineMath math="c_{x_0}" /> に道ホモトピックである。したがって、<InlineMath math="\pi_1(C, x_0)" /> は、単位元だけからなる群（自明群）である。特に <InlineMath math="\pi_1(\mathbb{R}^n, 0) = \{[c_0]\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                基本群の演算が、実際に群の公理を満たすことを、次の定理として述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (基本群は群である)">
                <p><InlineMath math="\pi_1(X, x_0)" /> は、<InlineMath math="[c_{x_0}]" /> を単位元、<InlineMath math="[\bar{\alpha}]" /> を <InlineMath math="[\alpha]" /> の逆元とする群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>演算が well-defined であることは、Proposition 2.2-2 (1) による。結合律は (2)、単位元 <InlineMath math="[c_{x_0}]" /> の性質は (3)、逆元の存在は (4) による。ループの結合はループであるから、演算は <InlineMath math="\pi_1(X, x_0)" /> の中で閉じている。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                基本群は、空間と基点の組に対して決まる群です。連続写像に対しては、群の準同型が対応します。これによって、空間の間の写像の問題を、群の問題に翻訳できます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-3 (誘導準同型)">
                <p>連続写像 <InlineMath math="f : X \to Y" /> が <InlineMath math="f(x_0) = y_0" /> を満たすとき、</p>
                <BlockMath math="f_* : \pi_1(X, x_0) \to \pi_1(Y, y_0), \qquad f_*([\alpha]) = [f \circ \alpha]" />
                <p>は well-defined な群準同型である（<InlineMath math="f_*" /> を <InlineMath math="f" /> の<b>誘導準同型</b>という）。さらに、<InlineMath math="(g \circ f)_* = g_* \circ f_*" />、<InlineMath math="(\mathrm{id}_X)_* = \mathrm{id}" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \circ \alpha" /> は <InlineMath math="y_0" /> を基点とするループである。<InlineMath math="F" /> が <InlineMath math="\alpha \simeq_p \alpha'" /> の道ホモトピーならば、<InlineMath math="f \circ F" /> は <InlineMath math="f \circ \alpha \simeq_p f \circ \alpha'" /> の道ホモトピーで、<InlineMath math="f_*" /> は well-defined である。<InlineMath math="f \circ (\alpha * \beta) = (f \circ \alpha) * (f \circ \beta)" /> であるから、<InlineMath math="f_*" /> は準同型である。後半の 2 つの式は、<InlineMath math="(g \circ f) \circ \alpha = g \circ (f \circ \alpha)" /> と <InlineMath math="\mathrm{id}_X \circ \alpha = \alpha" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-4 (定値写像と同相写像の誘導準同型)">
                <p><InlineMath math="f : X \to Y" /> が定値写像 <InlineMath math="f \equiv y_0" /> ならば、<InlineMath math="f \circ \alpha = c_{y_0}" /> であるから、<InlineMath math="f_*" /> は自明な準同型（すべての元を単位元に送る準同型）である。また、<InlineMath math="h : X \to Y" /> が同相写像で <InlineMath math="h(x_0) = y_0" /> ならば、<InlineMath math="(h^{-1})_* \circ h_* = (h^{-1} \circ h)_* = \mathrm{id}" /> などにより、<InlineMath math="h_*" /> は群の同型で、<InlineMath math="\pi_1(X, x_0) \cong \pi_1(Y, y_0)" /> である。したがって、基本群が同型でない 2 つの空間は、同相でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                誘導準同型の関手性は、レトラクトの存在を、群の準同型の性質に翻訳します。これは、§3.3 のブラウワーの不動点定理で決定的な役割を果たします。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-4 (レトラクトと基本群)">
                <p><InlineMath math="A" /> が <InlineMath math="X" /> のレトラクトで、<InlineMath math="x_0 \in A" />、<InlineMath math="i : A \to X" /> が包含写像、<InlineMath math="r : X \to A" /> がレトラクションであるとき、<InlineMath math="i_* : \pi_1(A, x_0) \to \pi_1(X, x_0)" /> は単射、<InlineMath math="r_* : \pi_1(X, x_0) \to \pi_1(A, x_0)" /> は全射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r \circ i = \mathrm{id}_A" /> であるから、Proposition 2.2-3 により <InlineMath math="r_* \circ i_* = (r \circ i)_* = \mathrm{id}" /> である。したがって、<InlineMath math="i_*" /> は左逆写像をもち単射、<InlineMath math="r_*" /> は右逆写像をもち全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                以上の証明について、補足を述べます。
            </p>

            <ContentBox type="remark" title="基本群の歴史と非可換性">
                <p>基本群は、1895 年にポアンカレが「位相幾何学（Analysis situs）」で導入した最初のホモトピー不変量です（そのため、ポアンカレ群ともよばれます）。ループの結合は、一般には可換ではありません。たとえば、8 の字（2 つの円周を 1 点で貼り合わせた空間）の基本群は、2 つの生成元をもつ非可換な自由群になります（Chapter 4 で扱います）。一方、<InlineMath math="S^1" /> や <InlineMath math="\mathbb{R}^n" /> の基本群は可換です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「基本群の定義」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「基点の変更」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>道ホモトピーは、端点を固定した道の連続変形で、同値関係である（Definition 2.2-1、Proposition 2.2-1）。</li>
                    <li>道ホモトピー類に対しては、結合は結合律・単位律・逆元の性質をもつ（Proposition 2.2-2）。</li>
                    <li>基点 <InlineMath math="x_0" /> のループの道ホモトピー類全体は群 <InlineMath math="\pi_1(X, x_0)" /> をなす（Definition 2.2-2、Theorem 2.2-1）。</li>
                    <li>連続写像 <InlineMath math="f" /> は準同型 <InlineMath math="f_*" /> を誘導し、<InlineMath math="(g \circ f)_* = g_* \circ f_*" /> を満たす（Proposition 2.2-3）。</li>
                    <li>レトラクトの包含写像は、基本群の単射を誘導する（Proposition 2.2-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
