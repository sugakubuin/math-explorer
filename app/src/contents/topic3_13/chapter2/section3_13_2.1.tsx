import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function PathsAndLoops() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                Chapter 1 では、写像の連続変形を考えました。本章では、点の動きである「道」を連続変形して、空間のつながり方を群として捉える基本群を構成します。この節では、その準備として、道とループ、およびそれらの演算（結合と逆道）を定義します。この演算は、そのままでは群の公理を満たしませんが、§2.2 で道を連続変形で同一視すると、群になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">道の定義と結合</h2>

            <p className="leading-relaxed">
                空間 <InlineMath math="X" /> の中で、点が時間とともに連続的に動く様子を、区間 <InlineMath math="I = [0, 1]" /> からの連続写像として捉えます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (道)">
                <p>位相空間 <InlineMath math="X" /> の<b>道（path）</b>とは、連続写像 <InlineMath math="\gamma : I \to X" /> のことである。<InlineMath math="\gamma(0)" /> を<b>始点</b>、<InlineMath math="\gamma(1)" /> を<b>終点</b>という。始点が <InlineMath math="x_0" />、終点が <InlineMath math="x_1" /> の道を、<InlineMath math="x_0" /> から <InlineMath math="x_1" /> への道という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (線分と円周の道)">
                <p><InlineMath math="\mathbb{R}^n" /> の 2 点 <InlineMath math="a, b" /> に対し、<InlineMath math="\gamma(t) = (1 - t)a + t\,b" /> は <InlineMath math="a" /> から <InlineMath math="b" /> への道（線分）である。また、<InlineMath math="S^1" /> の中の <InlineMath math="\gamma(t) = e^{2\pi i t}" /> は、始点 <InlineMath math="\gamma(0) = 1" />、終点 <InlineMath math="\gamma(1) = 1" /> の道で、<InlineMath math="S^1" /> を反時計回りに 1 周する。<InlineMath math="t = 1/4" /> では <InlineMath math="\gamma(1/4) = i" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                終点で止まらずに、次の道へ続けて進めるように、道をつなぐ演算を定めます。このとき、2 本の道を 1 本の道にするので、速さが 2 倍になります。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (道の結合)">
                <p>道 <InlineMath math="\alpha, \beta : I \to X" /> が <InlineMath math="\alpha(1) = \beta(0)" /> を満たすとき、<InlineMath math="\alpha" /> と <InlineMath math="\beta" /> の<b>結合（concatenation）</b><InlineMath math="\alpha * \beta : I \to X" /> を、次で定める。</p>
                <BlockMath math="(\alpha * \beta)(t) = \begin{cases} \alpha(2t) & (0 \leqq t \leqq 1/2), \\ \beta(2t - 1) & (1/2 \leqq t \leqq 1) \end{cases}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (2 本の線分の結合)">
                <p><InlineMath math="\mathbb{R}^2" /> の道 <InlineMath math="\alpha(t) = (t, 0)" />（<InlineMath math="(0, 0)" /> から <InlineMath math="(1, 0)" />）と <InlineMath math="\beta(t) = (1, t)" />（<InlineMath math="(1, 0)" /> から <InlineMath math="(1, 1)" />）は <InlineMath math="\alpha(1) = \beta(0)" /> を満たす。結合は</p>
                <BlockMath math="(\alpha * \beta)(t) = \begin{cases} (2t, 0) & (0 \leqq t \leqq 1/2), \\ (1, 2t - 1) & (1/2 \leqq t \leqq 1) \end{cases}" />
                <p>で、たとえば <InlineMath math="(\alpha * \beta)(1/4) = (1/2, 0)" />、<InlineMath math="(\alpha * \beta)(1/2) = (1, 0)" />、<InlineMath math="(\alpha * \beta)(3/4) = (1, 1/2)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>Example 2.1-2 の結合 <InlineMath math="\alpha * \beta" />。前半の時間 <InlineMath math="0 \leqq t \leqq 1/2" /> で <InlineMath math="\alpha" /> を、後半で <InlineMath math="\beta" /> を 2 倍の速さでたどる。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed">図のように、<InlineMath math="\alpha * \beta" /> は、時刻 <InlineMath math="1/2" /> でちょうど <InlineMath math="\alpha" /> の終点に着き、そこから <InlineMath math="\beta" /> に乗り換えます。</p>

            <p className="leading-relaxed">
                結合した写像が確かに道であること、すなわち連続であることを確認します。つなぎ目 <InlineMath math="t = 1/2" /> での連続性が要点です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (道の結合は道)">
                <p><InlineMath math="\alpha, \beta" /> が <InlineMath math="\alpha(1) = \beta(0)" /> を満たす道ならば、<InlineMath math="\alpha * \beta" /> は <InlineMath math="\alpha(0)" /> から <InlineMath math="\beta(1)" /> への道である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[0, 1/2]" /> と <InlineMath math="[1/2, 1]" /> は <InlineMath math="I" /> の閉集合で、<InlineMath math="I" /> を覆う。<InlineMath math="[0, 1/2]" /> 上で <InlineMath math="\alpha * \beta = \alpha(2t)" /> は連続、<InlineMath math="[1/2, 1]" /> 上で <InlineMath math="\alpha * \beta = \beta(2t - 1)" /> も連続で、共通部分 <InlineMath math="t = 1/2" /> では <InlineMath math="\alpha(1) = \beta(0)" /> によって両者の値が一致する。貼り合わせ補題により <InlineMath math="\alpha * \beta" /> は <InlineMath math="I" /> 上で連続である。始点は <InlineMath math="\alpha(0)" />、終点は <InlineMath math="\beta(1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ループと基点</h2>

            <p className="leading-relaxed">
                始点と終点が一致する道は、どの道とも結合できます。基本群の元になるのは、このような道です。
            </p>

            <ContentBox type="definition" title="Definition 2.1-3 (ループ)">
                <p>道 <InlineMath math="\gamma : I \to X" /> が <InlineMath math="\gamma(0) = \gamma(1) = x_0" /> を満たすとき、<InlineMath math="\gamma" /> を<b>ループ（loop）</b>、<InlineMath math="x_0" /> をその<b>基点（base point）</b>という。すべての <InlineMath math="t" /> で値が <InlineMath math="x_0" /> である道を<b>定値ループ</b>といい、<InlineMath math="c_{x_0}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (ループの例)">
                <p><InlineMath math="S^1" /> の中の <InlineMath math="\gamma_n(t) = e^{2\pi i n t}" />（<InlineMath math="n \in \mathbb{Z}" />）は、基点 <InlineMath math="1" /> のループで、<InlineMath math="n > 0" /> のとき反時計回りに <InlineMath math="n" /> 周、<InlineMath math="n < 0" /> のとき時計回りに <InlineMath math="|n|" /> 周する（<InlineMath math="\gamma_0 = c_1" />）。<InlineMath math="\mathbb{R}^2" /> の中の <InlineMath math="\sigma(t) = (\sin 2\pi t,\ \sin 4\pi t)" /> は、基点 <InlineMath math="(0, 0)" /> の 8 の字形のループである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                道には、向きを逆にした道を考えることができます。これは、群の逆元に対応する操作になります。
            </p>

            <ContentBox type="definition" title="Definition 2.1-4 (逆道)">
                <p>道 <InlineMath math="\gamma : I \to X" /> に対し、</p>
                <BlockMath math="\bar{\gamma}(t) = \gamma(1 - t)" />
                <p>で定まる道 <InlineMath math="\bar{\gamma}" /> を、<InlineMath math="\gamma" /> の<b>逆道（inverse path）</b>という。<InlineMath math="\bar{\gamma}" /> は <InlineMath math="\gamma(1)" /> から <InlineMath math="\gamma(0)" /> への道である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (行って戻る道)">
                <p><InlineMath math="\gamma(t) = e^{2\pi i t}" /> の逆道は <InlineMath math="\bar{\gamma}(t) = e^{2\pi i (1 - t)} = e^{-2\pi i t}" /> で、時計回りに 1 周するループである。結合 <InlineMath math="\gamma * \bar{\gamma}" /> は、</p>
                <BlockMath math="(\gamma * \bar{\gamma})(t) = \begin{cases} e^{4\pi i t} & (0 \leqq t \leqq 1/2), \\ e^{-2\pi i (2t - 1)} & (1/2 \leqq t \leqq 1) \end{cases}" />
                <p>であり、反時計回りに 1 周してから、同じ経路を逆にたどって基点に戻る。たとえば <InlineMath math="t = 1/4" /> と <InlineMath math="t = 3/4" /> で、ともに <InlineMath math="-1" /> を通る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-5 (道の結合は結合律を満たさない)">
                <p><InlineMath math="\alpha, \beta, \gamma" /> を、つながる道とすると、</p>
                <BlockMath math="\begin{aligned} ((\alpha * \beta) * \gamma)(1/2) &= (\alpha * \beta)(1) = \beta(1), \\ (\alpha * (\beta * \gamma))(1/2) &= \alpha(1) = \beta(0) \end{aligned}" />
                <p>である。<InlineMath math="\beta(0) \neq \beta(1)" /> のとき、2 つの道は <InlineMath math="t = 1/2" /> での値が異なるから、等しくない。同様に、定値ループ <InlineMath math="c_{x_0}" /> を前置した <InlineMath math="c_{x_0} * \gamma" /> も、<InlineMath math="\gamma" /> と等しくない（<InlineMath math="c_{x_0} * \gamma" /> は <InlineMath math="0 \leqq t \leqq 1/2" /> で定値であるが、<InlineMath math="\gamma" /> はその区間で定値でないとする）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="道の演算を群にするために">
                <p>Example 2.1-5 が示すように、道の結合は「道そのもの」の演算としては、結合律・単位元・逆元のいずれも成り立ちません。しかし、これらの違いは「道のスピードの違い」や「行って戻る無駄な動き」にすぎず、連続変形で解消できます。そこで、次の節で端点を固定した連続変形（道ホモトピー）を導入し、道ホモトピー類の間の演算としては、これらがすべて成り立つことを示します。これによって、ループのホモトピー類が群になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「道とループ」を学びました。大切な点を次に整理します。続く §2.2 では「基本群の定義」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>道は連続写像 <InlineMath math="I \to X" />、ループは始点と終点が一致する道である（Definition 2.1-1、Definition 2.1-3）。</li>
                    <li>道の結合 <InlineMath math="\alpha * \beta" /> は、2 倍の速さでつなぐ演算で、連続である（Definition 2.1-2、Proposition 2.1-1）。</li>
                    <li>逆道 <InlineMath math="\bar{\gamma}(t) = \gamma(1 - t)" /> は、向きを逆にした道である（Definition 2.1-4）。</li>
                    <li>道の結合は、そのままでは結合律・単位元・逆元の条件を満たさない（Example 2.1-5）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
