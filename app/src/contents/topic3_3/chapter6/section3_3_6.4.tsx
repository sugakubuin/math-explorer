import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FundamentalTheoremOfCalculus() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §6.2 と §6.3 の結果を組み合わせて、ルベーグ積分版の微分積分学の基本定理を証明します。「積分してから微分すると元に戻る」ことはすべての可積分関数で a.e. の意味で成り立ち、「微分してから積分すると元に戻る」ことは、関数が絶対連続であるときにちょうど成り立ちます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不定積分の微分</h2>

            <p className="leading-relaxed">
                リーマン積分では、被積分関数が連続な点で不定積分が微分可能でした。ルベーグ積分では、連続性の代わりにルベーグ点であることを使います。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (微分積分学の第1基本定理（ルベーグ版）)">
                <p><InlineMath math="f \in L^1([a, b])" /> について、<InlineMath math="\displaystyle F(x) = \int_a^x f \, d\lambda" /> は <InlineMath math="[a, b]" /> 上で絶対連続であり、a.e. の <InlineMath math="x" /> で <InlineMath math="F'(x) = f(x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>絶対連続性は Corollary 6.2-1 である。<InlineMath math="f" /> を <InlineMath math="[a, b]" /> の外で <InlineMath math="0" /> として <InlineMath math="L^1(\mathbb{R})" /> の元とみる。ルベーグの微分定理（Theorem 6.3-2）より、a.e. の <InlineMath math="x \in (a, b)" /> は <InlineMath math="f" /> のルベーグ点である。そのような <InlineMath math="x" /> と、<InlineMath math="x + h \in [a, b]" /> となる <InlineMath math="h \neq 0" /> について</p>
                <BlockMath math="\begin{aligned} &\Bigl|\frac{F(x + h) - F(x)}{h} - f(x)\Bigr| \\ &= \Bigl|\frac{1}{h} \int_x^{x + h} (f(y) - f(x)) \, dy\Bigr| \\ &\le \frac{1}{|h|} \int_{x - |h|}^{x + |h|} |f(y) - f(x)| \, dy \end{aligned}" />
                <p>であり、右辺は平均 <InlineMath math="\displaystyle \frac{1}{2|h|}\int_{x-|h|}^{x+|h|} |f(y) - f(x)| \, dy" /> の <InlineMath math="2" /> 倍なので、<InlineMath math="h \to 0" /> で <InlineMath math="0" /> に収束する。よって <InlineMath math="F'(x) = f(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                被積分関数が不連続な点では、不定積分が微分できないことがあります。
            </p>

            <ContentBox type="example" title="Example 6.4-1 (不連続な被積分関数)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f = \mathbf{1}_{[0, 1/2]}" /> の不定積分は <InlineMath math="F(x) = \lambda([0, x] \cap [0, 1/2]) = \min\{x, 1/2\}" /> である。<InlineMath math="x < 1/2" /> では <InlineMath math="F' = 1 = f" />、<InlineMath math="x > 1/2" /> では <InlineMath math="F' = 0 = f" /> である。<InlineMath math="x = 1/2" /> では左微分係数が <InlineMath math="1" />、右微分係数が <InlineMath math="0" /> なので微分可能でない。例外集合 <InlineMath math="\{1/2\}" /> は零集合であり、Theorem 6.4-1 と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">絶対連続関数の復元</h2>

            <p className="leading-relaxed">
                逆向きの主張の鍵は、「導関数が a.e. で <InlineMath math="0" /> の関数は定数か」という問題です。微分積分学では至るところ <InlineMath math="f' = 0" /> ならば定数でしたが、a.e. の場合には絶対連続性が必要になります。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 6.4-1 (導関数が <InlineMath math="0" /> の絶対連続関数)</span>}>
                <p><InlineMath math="f" /> が <InlineMath math="[a, b]" /> 上で絶対連続で、a.e. で <InlineMath math="f' = 0" /> ならば、<InlineMath math="f" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c \in (a, b]" /> として <InlineMath math="f(c) = f(a)" /> を示す。<InlineMath math="E = \{x \in (a, c) \mid f'(x) = 0\}" /> とおくと <InlineMath math="\lambda(E) = c - a" /> である。<InlineMath math="\varepsilon > 0" /> に対し、絶対連続性の定義の <InlineMath math="\delta" /> をとり、<InlineMath math="\eta > 0" /> とする。各 <InlineMath math="x \in E" /> では <InlineMath math="f'(x) = 0" /> なので、いくらでも小さい <InlineMath math="h > 0" /> で <InlineMath math="[x, x + h] \subset (a, c)" />、<InlineMath math="|f(x + h) - f(x)| < \eta h" /> となる。これらの区間は <InlineMath math="E" /> のヴィタリ被覆なので、Lemma 6.3-1 (2) より互いに素な <InlineMath math="[x_k, x_k + h_k]" />（<InlineMath math="k = 1, \dots, N" />、<InlineMath math="x_1 < x_2 < \dots < x_N" />）で、覆い残しの測度が <InlineMath math="\delta" /> 未満のものがとれる。</p>
                <p><InlineMath math="E" /> は <InlineMath math="(a, c)" /> の測度をすべて占めるので、<InlineMath math="[a, c]" /> から選んだ区間を除いた残りの区間</p>
                <BlockMath math="[a, x_1], \ [x_1 + h_1, x_2], \ \dots, \ [x_N + h_N, c]" />
                <p>の長さの和は <InlineMath math="\delta" /> 未満である。よって絶対連続性より、これらの区間での <InlineMath math="f" /> の変化の絶対値の和は <InlineMath math="\varepsilon" /> 未満である。選んだ区間での変化の和は <InlineMath math="\displaystyle \eta \sum_k h_k \le \eta(c - a)" /> 未満である。<InlineMath math="f(c) - f(a)" /> はこれらすべての区間での変化の和なので</p>
                <BlockMath math="|f(c) - f(a)| < \varepsilon + \eta(c - a)" />
                <p>である。<InlineMath math="\varepsilon, \eta" /> は任意なので <InlineMath math="f(c) = f(a)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Lemma 6.4-1 から絶対連続性の仮定を外すと、結論は成り立ちません。
            </p>

            <ContentBox type="example" title="Example 6.4-2 (絶対連続性が必要な例)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f = \mathbf{1}_{[1/2, 1]}" /> は、<InlineMath math="x \neq 1/2" /> で <InlineMath math="f'(x) = 0" /> なので a.e. で <InlineMath math="f' = 0" /> であるが、定数ではない。この <InlineMath math="f" /> は <InlineMath math="x = 1/2" /> で連続でさえないので、絶対連続ではない（Proposition 6.2-1）。連続な反例は §6.5 のカントール関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を合わせると、絶対連続関数がちょうど不定積分として表される関数であることがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (微分積分学の第2基本定理（ルベーグ版）)">
                <p><InlineMath math="F : [a, b] \to \mathbb{R}" /> について、次の2条件は同値である。</p>
                <p>(1) <InlineMath math="F" /> は絶対連続である。</p>
                <p>(2) ある <InlineMath math="f \in L^1([a, b])" /> によって、すべての <InlineMath math="x \in [a, b]" /> で <InlineMath math="\displaystyle F(x) = F(a) + \int_a^x f \, d\lambda" /> と書ける。</p>
                <p>このとき <InlineMath math="F" /> は a.e. で微分可能で、<InlineMath math="f = F'" /> a.e. である。特に <InlineMath math="\displaystyle F(b) - F(a) = \int_a^b F' \, d\lambda" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) から (1)：Theorem 6.4-1 より <InlineMath math="F" /> は絶対連続で、a.e. で <InlineMath math="F' = f" /> である。</p>
                <p>(1) から (2)：絶対連続な <InlineMath math="F" /> は有界変動である（Proposition 6.2-1）ので、Corollary 6.3-2 より a.e. で微分可能で <InlineMath math="F' \in L^1([a, b])" /> である。</p>
                <BlockMath math="G(x) = F(a) + \int_a^x F' \, d\lambda" />
                <p>とおくと、Theorem 6.4-1 より <InlineMath math="G" /> は絶対連続で a.e. で <InlineMath math="G' = F'" /> である。<InlineMath math="F - G" /> は絶対連続関数の差なので絶対連続で、a.e. で導関数が <InlineMath math="0" /> である。Lemma 6.4-1 より <InlineMath math="F - G" /> は定数で、<InlineMath math="x = a" /> での値が <InlineMath math="0" /> なので <InlineMath math="F = G" /> である。よって <InlineMath math="f = F'" /> とすれば (2) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                第2基本定理の応用として、部分積分の公式を絶対連続関数に広げます。
            </p>

            <ContentBox type="example" title="Example 6.4-3 (部分積分公式)">
                <p><InlineMath math="F, G" /> を <InlineMath math="[a, b]" /> 上の絶対連続関数とする。<InlineMath math="F, G" /> は有界なので、<InlineMath math="|F|, |G| \le K" /> として</p>
                <BlockMath math="\begin{aligned} &|F(b_i)G(b_i) - F(a_i)G(a_i)| \\ &\le K|G(b_i) - G(a_i)| + K|F(b_i) - F(a_i)| \end{aligned}" />
                <p>より、積 <InlineMath math="FG" /> も絶対連続である。a.e. で <InlineMath math="(FG)' = F'G + FG'" /> であり、<InlineMath math="F'G" /> と <InlineMath math="FG'" /> は可積分なので、Theorem 6.4-2 より</p>
                <BlockMath math="\int_a^b F G' \, d\lambda = \Bigl[FG\Bigr]_a^b - \int_a^b F' G \, d\lambda" />
                <p>が成り立つ。たとえば <InlineMath math="[0, 1]" /> 上の <InlineMath math="F(x) = \sqrt{x}" />（不定積分なので絶対連続、Example 6.2-4）と <InlineMath math="G(x) = x" /> では、左辺は <InlineMath math="\displaystyle \int_0^1 \sqrt{x} \, dx = 2/3" /> であり、右辺は</p>
                <BlockMath math="1 - \int_0^1 \frac{1}{2\sqrt{x}} \cdot x \, dx = 1 - \frac{1}{3} = \frac{2}{3}" />
                <p>となって一致する。<InlineMath math="F'" /> が <InlineMath math="x = 0" /> の近くで有界でなくても、公式は成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                第2基本定理の意味と、その先の理論への展望をまとめておきます。
            </p>

            <ContentBox type="remark" title="絶対連続性と弱微分">
                <p>Theorem 6.4-2 は、「導関数を積分すると元の関数に戻る」ための必要十分条件が絶対連続性であることを示しています。単調関数や有界変動関数は a.e. で微分可能ですが、導関数の積分で復元できるとは限りません（Example 6.3-6、§6.5）。絶対連続関数 <InlineMath math="F" /> とその導関数 <InlineMath math="F'" /> の関係は、部分積分 <InlineMath math="\int F \varphi' = -\int F' \varphi" />（<InlineMath math="\varphi" /> は端点で <InlineMath math="0" /> となる滑らかな関数）によって特徴づけられます。この関係を導関数の定義とみなしたものが<b>弱微分</b>であり、弱微分が <InlineMath math="L^p" /> に属する関数の空間が<b>ソボレフ空間</b>です。1次元では、弱微分が <InlineMath math="L^1" /> に属する関数はちょうど（a.e. で等しい関数を同一視して）絶対連続関数です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「微分積分学の基本定理（ルベーグ版）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §6.5 では「カントール関数」を扱います。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可積分関数の不定積分は絶対連続で、a.e. でその導関数は元の関数に等しい（第1基本定理）。</li>
                    <li>絶対連続で導関数が a.e. で <InlineMath math="0" /> の関数は定数である。</li>
                    <li>関数が絶対連続であることと、可積分関数の不定積分（と定数の和）であることは同値であり、そのとき <InlineMath math="\displaystyle F(b) - F(a) = \int_a^b F'" /> が成り立つ（第2基本定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
