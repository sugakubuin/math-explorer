import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function SPolynomialsAndBuchbergerCriterion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">グレブナー基底の定義は、無限個の元の先頭項を含む <InlineMath math="\langle \mathrm{LT}(I) \rangle" /> を使っているので、そのままでは、与えられた生成系がグレブナー基底であるかどうかを、有限回の計算で判定できません。この節では、判定を有限回の計算に帰着させます。</p>

            <p className="leading-relaxed">鍵になるのは、2 つの多項式の先頭項を、打ち消し合うように組み合わせた <InlineMath math="S" /> 多項式です。生成系の元の一次結合では、先頭項が打ち消し合うと、生成系の先頭項では捉えられない新しい先頭項が現れます。そのような新しい先頭項が現れる原因は、すべて <InlineMath math="S" /> 多項式に集約されます。これを使って、ブッフベルガーの判定法を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="S" /> 多項式</h2>

            <p className="leading-relaxed">2 つの多項式 <InlineMath math="f, g" /> の先頭単項式の最小公倍単項式（各変数の指数が、2 つの指数の大きい方である単項式）を使って、先頭項を揃えて引きます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (S 多項式)">
                <p>0 でない多項式 <InlineMath math="f, g" /> について、<InlineMath math="x^\gamma" /> を <InlineMath math="\mathrm{LM}(f)" /> と <InlineMath math="\mathrm{LM}(g)" /> の最小公倍単項式とする。</p>
                <BlockMath math="S(f, g) = \frac{x^\gamma}{\mathrm{LT}(f)}\, f - \frac{x^\gamma}{\mathrm{LT}(g)}\, g" />
                <p>を、<InlineMath math="f" /> と <InlineMath math="g" /> の <b><InlineMath math="S" /> 多項式（<InlineMath math="S" />-polynomial）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (S 多項式の計算)">
                <p><InlineMath math="f = x^3 - 2xy" />、<InlineMath math="g = x^2 y - 2y^2 + x" /> を、全次数辞書式順序 <InlineMath math="x > y" /> で考える。<InlineMath math="\mathrm{LT}(f) = x^3" />、<InlineMath math="\mathrm{LT}(g) = x^2 y" /> で、最小公倍単項式は <InlineMath math="x^3 y" /> である。</p>
                <BlockMath math="\begin{aligned} S(f, g) &= y f - x g \\ &= (x^3 y - 2xy^2) \\ &\quad - (x^3 y - 2xy^2 + x^2) \\ &= -x^2 \end{aligned}" />
                <p>となり、先頭項 <InlineMath math="x^3 y" /> が打ち消されて、先頭項が <InlineMath math="-x^2" /> の元が生じる。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>Example 2.2-1 の <InlineMath math="y f" />（左）と <InlineMath math="x g" />（中）の項の指数。共通の項 <InlineMath math="x^3 y" />、<InlineMath math="xy^2" /> が打ち消し合い、右の <InlineMath math="S(f, g) = -x^2" /> だけが残る。</>}>
                <Fig2_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブッフベルガーの判定法</h2>

            <p className="leading-relaxed">グレブナー基底であるための条件は、すべての <InlineMath math="S" /> 多項式が、基底を使って、小さい項だけで表せる、というものです。この「小さい項だけで表せる」ことを、標準表示と呼びます。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (標準表示)">
                <p><InlineMath math="G = \{g_1, \ldots, g_t\}" /> を 0 でない多項式の有限集合とし、<InlineMath math="x^\gamma" /> を単項式とする。多項式 <InlineMath math="h" /> が、<InlineMath math="G" /> に関して <InlineMath math="x^\gamma" /> より小さい<b>標準表示</b>を持つとは、</p>
                <BlockMath math="h = a_1 g_1 + \cdots + a_t g_t" />
                <p>と書けて、<InlineMath math="a_i g_i \ne 0" /> のすべての <InlineMath math="i" /> について <InlineMath math="\mathrm{LM}(a_i g_i) < x^\gamma" /> であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (標準表示の例)">
                <p><InlineMath math="G = \{g_1, g_2, g_3\} = \{x^2,\ xy,\ y^2 - x/2\}" /> で、全次数辞書式順序 <InlineMath math="x > y" /> を使う。<InlineMath math="g_1 = x^2" /> と <InlineMath math="g_3" /> の最小公倍単項式は <InlineMath math="x^2 y^2" /> で、</p>
                <BlockMath math="S(g_1, g_3) = y^2 g_1 - x^2 g_3 = \frac{x^3}{2}" />
                <p>である。<InlineMath math="x^3/2 = (x/2)\, g_1" /> と書け、<InlineMath math="\mathrm{LM}((x/2) g_1) = x^3" /> は <InlineMath math="x^2 y^2" /> より小さい（全次数 3 と 4）。したがって、<InlineMath math="S(g_1, g_3)" /> は、<InlineMath math="G" /> に関して <InlineMath math="x^2 y^2" /> より小さい標準表示を持つ。</p>
            </ContentBox>

            <p className="leading-relaxed">判定法の証明に使う補題を先に示します。同じ多重次数 <InlineMath math="\delta" /> を持つ多項式の一次結合で、先頭項が打ち消し合うとき、その結果は <InlineMath math="S" /> 多項式の一次結合になります。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (相殺補題)">
                <p>多項式 <InlineMath math="p_1, \ldots, p_s" /> がすべて同じ多重次数 <InlineMath math="\delta" /> を持ち、<InlineMath math="c_1, \ldots, c_s \in K" /> について <InlineMath math="\mathrm{multideg}(c_1 p_1 + \cdots + c_s p_s) < \delta" /> とする。このとき、<InlineMath math="c_1 p_1 + \cdots + c_s p_s" /> は、<InlineMath math="S(p_j, p_k)" /> の一次結合で書け、各 <InlineMath math="S(p_j, p_k)" /> の多重次数は <InlineMath math="\delta" /> より小さい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d_i = \mathrm{LC}(p_i)" /> とし、<InlineMath math="P_i = p_i / d_i" />（先頭係数が 1）とおく。<InlineMath math="x^\delta" /> の係数を比べると、<InlineMath math="c_1 d_1 + \cdots + c_s d_s = 0" /> である。部分和 <InlineMath math="e_j = c_1 d_1 + \cdots + c_j d_j" /> を使うと、</p>
                <BlockMath math="\begin{aligned} \sum_{i=1}^{s} c_i p_i &= \sum_{i=1}^{s} c_i d_i P_i \\ &= \sum_{j=1}^{s-1} e_j (P_j - P_{j+1}) \end{aligned}" />
                <p>と書ける（<InlineMath math="e_s = 0" /> を使った）。ここで、<InlineMath math="p_j" /> と <InlineMath math="p_k" /> の先頭単項式はどちらも <InlineMath math="x^\delta" /> なので、最小公倍単項式も <InlineMath math="x^\delta" /> で、<InlineMath math="S(p_j, p_k) = P_j - P_k" /> である。この先頭単項式 <InlineMath math="x^\delta" /> は、先頭係数 1 どうしで打ち消されるので、多重次数が <InlineMath math="\delta" /> より小さい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いよいよ判定法です。グレブナー基底であることは、基底の元のすべての組の <InlineMath math="S" /> 多項式が、基底で割って 0 になる（あるいは標準表示を持つ）ことと同値です。有限個の組を調べるだけで判定できます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (ブッフベルガーの判定法)">
                <p><InlineMath math="G = \{g_1, \ldots, g_t\}" /> を 0 でない多項式の有限集合、<InlineMath math="I = \langle G \rangle" /> とする。次の 3 条件は同値である。</p>
                <p>(a) <InlineMath math="G" /> は <InlineMath math="I" /> のグレブナー基底である。</p>
                <p className="mt-2">(b) すべての <InlineMath math="i \ne j" /> について、<InlineMath math="S(g_i, g_j)" /> を <InlineMath math="(g_1, \ldots, g_t)" /> で割った余りは 0 である。</p>
                <p className="mt-2">(c) すべての <InlineMath math="i \ne j" /> について、<InlineMath math="S(g_i, g_j)" /> は、<InlineMath math="G" /> に関して、<InlineMath math="\mathrm{LM}(g_i)" /> と <InlineMath math="\mathrm{LM}(g_j)" /> の最小公倍単項式より小さい標準表示を持つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(a) ならば (b)：<InlineMath math="S(g_i, g_j) \in I" /> なので、Corollary 2.1-1 より、余りは 0 である。</p>
                <p className="mt-2">(b) ならば (c)：<InlineMath math="S = S(g_i, g_j)" /> を割ると <InlineMath math="S = \sum a_l g_l" /> で、割り算アルゴリズムにより <InlineMath math="\mathrm{LM}(a_l g_l) \le \mathrm{LM}(S)" /> である。<InlineMath math="S" /> では先頭項が打ち消されているので、<InlineMath math="\mathrm{LM}(S)" /> は最小公倍単項式より小さい。</p>
                <p className="mt-2">(c) ならば (a)：<InlineMath math="f \in I" /> を 0 でない元とする。<InlineMath math="f = \sum h_i g_i" /> と書き、<InlineMath math="\displaystyle \delta = \max_i \mathrm{multideg}(h_i g_i)" /> が最小になる表示を選ぶ。<InlineMath math="\mathrm{multideg}(f) \le \delta" /> である。等号が成り立てば、<InlineMath math="\mathrm{LT}(f)" /> は <InlineMath math="\mathrm{multideg}(h_i g_i) = \delta" /> となる <InlineMath math="i" /> について、<InlineMath math="\mathrm{LT}(h_i)\,\mathrm{LT}(g_i)" /> を足したものなので、<InlineMath math="\langle \mathrm{LT}(G) \rangle" /> に属する。</p>
                <p className="mt-2"><InlineMath math="\mathrm{multideg}(f) < \delta" /> と仮定して矛盾を導く。このとき、<InlineMath math="\mathrm{multideg}(h_i g_i) = \delta" /> となる <InlineMath math="i" /> について、<InlineMath math="\sum \mathrm{LT}(h_i)\, g_i" /> は、先頭項が打ち消されて多重次数が <InlineMath math="\delta" /> より小さい。Lemma 2.2-1 により、これは <InlineMath math="S(\mathrm{LT}(h_j) g_j, \mathrm{LT}(h_k) g_k)" /> の一次結合である。<InlineMath math="g_j" /> と <InlineMath math="g_k" /> の先頭単項式の最小公倍単項式を <InlineMath math="x^{\gamma_{jk}}" /> とすると、<InlineMath math="x^{\gamma_{jk}}" /> は <InlineMath math="x^\delta" /> を割り切り、</p>
                <BlockMath math="S(\mathrm{LT}(h_j) g_j,\, \mathrm{LT}(h_k) g_k) = x^{\delta - \gamma_{jk}}\, S(g_j, g_k)" />
                <p>が成り立つ。(c) により <InlineMath math="S(g_j, g_k) = \sum a_{jkl} g_l" /> で、すべての <InlineMath math="\mathrm{LM}(a_{jkl} g_l) < x^{\gamma_{jk}}" /> である。<InlineMath math="x^{\delta - \gamma_{jk}}" /> を掛けると、<InlineMath math="x^{\delta - \gamma_{jk}} S(g_j, g_k)" /> は、<InlineMath math="g_l" /> の倍数の和で、各項の先頭単項式が <InlineMath math="x^\delta" /> より小さい。これを元の表示に代入すると、<InlineMath math="\delta" /> が真に小さい表示が得られる。これは <InlineMath math="\delta" /> の最小性に反する。したがって、いつでも <InlineMath math="\mathrm{LT}(f) \in \langle \mathrm{LT}(G) \rangle" /> で、<InlineMath math="G" /> はグレブナー基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">判定法を使って、前の節で仮定した、<InlineMath math="G = \{x^2, xy, y^2 - x/2\}" /> が、本当にグレブナー基底であることを確かめましょう。3 つの組を調べるだけです。</p>

            <ContentBox type="example" title="Example 2.2-3 (グレブナー基底であることの確認)">
                <p>全次数辞書式順序 <InlineMath math="x > y" /> で、<InlineMath math="g_1 = x^2" />、<InlineMath math="g_2 = xy" />、<InlineMath math="g_3 = y^2 - x/2" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="S(g_1, g_2) = y g_1 - x g_2 = x^2 y - x^2 y = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="S(g_1, g_3) = y^2 g_1 - x^2 g_3 = x^3/2 = (x/2)\, g_1" /> で、余りは 0 である。</p>
                <p className="mt-2">(3) <InlineMath math="S(g_2, g_3) = y g_2 - x g_3 = x^2/2 = (1/2)\, g_1" /> で、余りは 0 である。</p>
                <p className="mt-2">3 組すべてで余りが 0 なので、Theorem 2.2-1 により、<InlineMath math="G" /> は <InlineMath math="\langle G \rangle" /> のグレブナー基底である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">判定の簡略化</h2>

            <p className="leading-relaxed">基底の元が <InlineMath math="t" /> 個のとき、調べる組は <InlineMath math="t(t-1)/2" /> 個で、元が増えると組の数は急速に増えます。実は、先頭単項式が互いに素な組は、調べなくてよいことが分かります。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (先頭単項式が互いに素な場合)">
                <p>0 でない多項式 <InlineMath math="f, g" /> の先頭単項式が互いに素ならば、<InlineMath math="S(f, g)" /> は、<InlineMath math="\{f, g\}" /> に関して、最小公倍単項式より小さい標準表示を持つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定数倍しても <InlineMath math="S" /> 多項式の標準表示の有無は変わらないので、<InlineMath math="f, g" /> の先頭係数を 1 とし、<InlineMath math="f = x^\alpha + p" />、<InlineMath math="g = x^\beta + q" />（<InlineMath math="\mathrm{LM}(p) < x^\alpha" />、<InlineMath math="\mathrm{LM}(q) < x^\beta" />）と書く。先頭単項式が互いに素なので、最小公倍単項式は <InlineMath math="x^{\alpha + \beta}" /> で、</p>
                <BlockMath math="\begin{aligned} S(f, g) &= x^\beta f - x^\alpha g \\ &= (g - q) f - (f - p) g \\ &= p\, g - q\, f \end{aligned}" />
                <p>である。<InlineMath math="\mathrm{LM}(p g) = \mathrm{LM}(p)\, x^\beta < x^{\alpha + \beta}" />、<InlineMath math="\mathrm{LM}(q f) = \mathrm{LM}(q)\, x^\alpha < x^{\alpha + \beta}" /> なので、<InlineMath math="p g - q f" /> は求める標準表示である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 2.2-4 (互いに素な先頭単項式)">
                <p>辞書式順序 <InlineMath math="x > y > z" /> で、<InlineMath math="G = \{x^2 - y,\ z^2 - 1\}" /> を考える。先頭単項式 <InlineMath math="x^2" /> と <InlineMath math="z^2" /> は互いに素である。Proposition 2.2-1 により、唯一の組 <InlineMath math="S(x^2 - y, z^2 - 1)" /> は標準表示を持つので、Theorem 2.2-1 により、<InlineMath math="G" /> は <InlineMath math="\langle x^2 - y, z^2 - 1 \rangle" /> のグレブナー基底である。</p>
            </ContentBox>

            <p className="leading-relaxed">実際の計算では、これ以外にも、不要な組を省く判定法が使われます。次の備考で触れます。</p>

            <ContentBox type="remark" title="Remark (連鎖判定法)">
                <p>互いに素な場合のほかに、連鎖判定法があります。<InlineMath math="\mathrm{LM}(g_k)" /> が <InlineMath math="\mathrm{LM}(g_i)" /> と <InlineMath math="\mathrm{LM}(g_j)" /> の最小公倍単項式を割り切り、組 <InlineMath math="(i, k)" /> と <InlineMath math="(k, j)" /> の <InlineMath math="S" /> 多項式がすでに標準表示を持つなら、組 <InlineMath math="(i, j)" /> は調べなくてよい、という判定法です。これらの判定法は、ブッフベルガーのアルゴリズムの計算量を、大きく減らします。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、判定法で余りが 0 にならなかった場合に、その余りを基底に加えていくことで、グレブナー基底を計算するアルゴリズムを学びます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="S(f, g)" /> は、先頭項を最小公倍単項式で打ち消し合わせた多項式で、新しい先頭項の発生源である。</li>
                    <li>相殺補題：先頭項が打ち消し合う一次結合は、<InlineMath math="S" /> 多項式の一次結合になる。</li>
                    <li>ブッフベルガーの判定法：<InlineMath math="G" /> がグレブナー基底であることと、すべての組の <InlineMath math="S" /> 多項式を <InlineMath math="G" /> で割った余りが 0 であることは同値。</li>
                    <li>先頭単項式が互いに素な組は、調べなくてよい。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
