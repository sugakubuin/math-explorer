import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AbsoluteContinuity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                関数を導関数の積分として復元するには、連続性や有界変動性よりも強い条件が必要になります（§6.5 のカントール関数がその反例です）。この節では、その条件である絶対連続性を定義し、可積分関数の不定積分が絶対連続であることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">絶対連続関数</h2>

            <p className="leading-relaxed">
                一様連続性は「1つの短い区間での変化が小さい」ことを要求します。絶対連続性は、これを「長さの和が小さい有限個の区間での変化の和が小さい」ことに強めたものです。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (絶対連続関数)">
                <p><InlineMath math="f : [a, b] \to \mathbb{R}" /> が<b>絶対連続（absolutely continuous）</b>であるとは、任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="[a, b]" /> に含まれる互いに素な有限個の開区間 <InlineMath math="(a_1, b_1), \dots, (a_n, b_n)" /> が</p>
                <BlockMath math="\sum_{i=1}^n (b_i - a_i) < \delta" />
                <p>をみたすならば、<InlineMath math="\displaystyle \sum_{i=1}^n |f(b_i) - f(a_i)| < \varepsilon" /> となることをいう。<InlineMath math="[a, b]" /> 上の絶対連続関数全体を <InlineMath math="AC([a, b])" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (リプシッツ関数の絶対連続性)">
                <p><InlineMath math="f(x) = x^2" /> を <InlineMath math="[0, 1]" /> で考える。<InlineMath math="|x^2 - y^2| = |x + y||x - y| \le 2|x - y|" /> なので、<InlineMath math="f" /> はリプシッツ定数 <InlineMath math="2" /> のリプシッツ関数である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta = \varepsilon/2" /> とすると、区間の長さの和が <InlineMath math="\delta" /> 未満ならば</p>
                <BlockMath math="\sum |f(b_i) - f(a_i)| \le 2 \sum (b_i - a_i) < 2\delta = \varepsilon" />
                <p>である。同じ議論で、一般にリプシッツ関数は絶対連続である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                区間が1個の場合を考えれば、絶対連続関数は一様連続です。さらに、絶対連続関数は有界変動でもあります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (絶対連続関数の性質)">
                <p><InlineMath math="f \in AC([a, b])" /> ならば、<InlineMath math="f" /> は一様連続かつ有界変動である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一様連続性は、Definition 6.2-1 で区間が1個の場合である。</p>
                <p>有界変動性を示す。<InlineMath math="\varepsilon = 1" /> に対する <InlineMath math="\delta" /> をとり、<InlineMath math="[a, b]" /> を長さ <InlineMath math="\delta" /> 未満の <InlineMath math="N" /> 個の閉区間 <InlineMath math="[c_{k-1}, c_k]" /> に分ける。<InlineMath math="[c_{k-1}, c_k]" /> の任意の分割の小区間は、互いに素で長さの和が <InlineMath math="\delta" /> 未満なので、<InlineMath math="V(f, P) < 1" /> である。よって <InlineMath math="V_{c_{k-1}}^{c_k}(f) \le 1" /> であり、Proposition 6.1-1 (1) より <InlineMath math="V_a^b(f) \le N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.2-1 の対偶から、有界変動でない関数は絶対連続ではありません。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (一様連続だが絶対連続でない例)">
                <p><InlineMath math="f(x) = x\sin(1/x)" />（<InlineMath math="f(0) = 0" />）は <InlineMath math="[0, 1]" /> 上で連続であり、有界閉区間上の連続関数なので一様連続である。一方、Example 6.1-2 より <InlineMath math="f" /> は有界変動でないので、Proposition 6.2-1 より絶対連続でない。実際、Example 6.1-2 の点 <InlineMath math="x_k" /> で、<InlineMath math="k \ge K" /> の区間 <InlineMath math="(x_{k+1}, x_k)" /> だけを使うと、長さの和は <InlineMath math="x_K" /> 以下でいくらでも小さくできるが、<InlineMath math="f" /> の変化の和はいくらでも大きくできる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分の絶対連続性</h2>

            <p className="leading-relaxed">
                絶対連続性の典型例は不定積分です。その根拠は、可積分関数の積分が「測度の小さい集合の上では小さい」という性質にあります。これは一般の測度空間で成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (積分の絶対連続性)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間、<InlineMath math="f \in L^1(\mu)" /> とする。任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="\mu(E) < \delta" /> ならば <InlineMath math="\displaystyle \int_E |f| \, d\mu < \varepsilon" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_N = \min\{|f|, N\}" /> とおくと <InlineMath math="f_N \uparrow |f|" /> なので、単調収束定理（Theorem 3.3-1）より <InlineMath math="\int f_N \to \int |f| < \infty" /> である。よって</p>
                <BlockMath math="\int_X (|f| - f_N) \, d\mu < \frac{\varepsilon}{2}" />
                <p>となる <InlineMath math="N" /> がとれる。<InlineMath math="\delta = \varepsilon/(2N)" /> とすると、<InlineMath math="\mu(E) < \delta" /> のとき</p>
                <BlockMath math="\begin{aligned} \int_E |f| \, d\mu &= \int_E (|f| - f_N) \, d\mu + \int_E f_N \, d\mu \\ &< \frac{\varepsilon}{2} + N\mu(E) < \varepsilon \end{aligned}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                非有界な関数について、<InlineMath math="\delta" /> を具体的に選んでみます。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-3 (<InlineMath math="\delta" /> の具体的な選び方)</span>}>
                <p><InlineMath math="(0, 1]" /> 上の <InlineMath math="f(x) = 1/\sqrt{x}" /> を考える。<InlineMath math="f" /> は単調減少なので、測度 <InlineMath math="m" /> の集合 <InlineMath math="E" /> 上の積分は <InlineMath math="(0, m]" /> 上で最大になる。実際、<InlineMath math="E \setminus (0, m]" /> 上では <InlineMath math="f \le f(m)" />、<InlineMath math="(0, m] \setminus E" /> 上では <InlineMath math="f \ge f(m)" /> であり、2つの集合の測度は等しいので</p>
                <BlockMath math="\begin{aligned} &\int_E f - \int_{(0, m]} f \\ &\le f(m)\bigl(\lambda(E \setminus (0, m]) - \lambda((0, m] \setminus E)\bigr) \\ &= 0 \end{aligned}" />
                <p>である。よって <InlineMath math="\lambda(E) = m < \delta" /> ならば</p>
                <BlockMath math="\int_E f \, d\lambda \le \int_0^m \frac{dx}{\sqrt{x}} = 2\sqrt{m} < 2\sqrt{\delta}" />
                <p>であり、<InlineMath math="\delta = \varepsilon^2/4" /> とすれば <InlineMath math="\displaystyle \int_E f < \varepsilon" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.2-2 をルベーグ測度と区間の和に適用すると、不定積分の絶対連続性が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (不定積分の絶対連続性)">
                <p><InlineMath math="f \in L^1([a, b])" /> ならば、<InlineMath math="\displaystyle F(x) = \int_a^x f \, d\lambda" /> は <InlineMath math="[a, b]" /> 上で絶対連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> に対して Proposition 6.2-2 の <InlineMath math="\delta" /> をとる。互いに素な開区間 <InlineMath math="(a_i, b_i)" /> の長さの和が <InlineMath math="\delta" /> 未満ならば、<InlineMath math="\displaystyle E = \bigcup_i (a_i, b_i)" /> について <InlineMath math="\lambda(E) < \delta" /> であり</p>
                <BlockMath math="\sum_i |F(b_i) - F(a_i)| = \sum_i \Bigl|\int_{a_i}^{b_i} f\Bigr| \le \int_E |f| < \varepsilon" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.2-1 で見たようにリプシッツ関数は絶対連続ですが、逆は成り立ちません。
            </p>

            <ContentBox type="example" title="Example 6.2-4 (リプシッツでない絶対連続関数)">
                <p><InlineMath math="f(x) = 1/\sqrt{x}" /> は <InlineMath math="[0, 1]" /> 上で可積分であり（<InlineMath math="x = 0" /> での値は任意）、その不定積分は</p>
                <BlockMath math="F(x) = \int_0^x \frac{dt}{\sqrt{t}} = 2\sqrt{x}" />
                <p>である。Corollary 6.2-1 より <InlineMath math="F" /> は絶対連続である。一方 <InlineMath math="(F(h) - F(0))/h = 2/\sqrt{h} \to \infty" />（<InlineMath math="h \to +0" />）なので、<InlineMath math="F" /> はリプシッツ連続ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、関数のクラスの間に包含関係が得られました。
            </p>

            <ContentBox type="remark" title="絶対連続性と連続性・有界変動性の関係">
                <p>リプシッツ関数は絶対連続であり、絶対連続関数は連続かつ有界変動です。Example 6.2-2 は連続でも有界変動でない関数を与えました。では「連続かつ有界変動」ならば絶対連続でしょうか。答えは否であり、§6.5 のカントール関数は連続な単調関数（したがって有界変動）でありながら絶対連続ではありません。この違いが、§6.4 で関数を導関数の積分として復元できるかどうかを分けます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「絶対連続関数」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「ルベーグの微分定理」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>長さの和が小さい有限個の区間での変化の和が小さい関数を絶対連続という。リプシッツ関数は絶対連続であり、絶対連続関数は一様連続かつ有界変動である。</li>
                    <li>可積分関数の積分は、測度の小さい集合の上で小さい（積分の絶対連続性）。</li>
                    <li>可積分関数の不定積分は絶対連続である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
