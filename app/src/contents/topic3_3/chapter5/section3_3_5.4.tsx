import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FubiniTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                トネリの定理は非負値関数についての定理でした。符号が変わる関数では <InlineMath math="\infty - \infty" /> が現れるおそれがあるため、可積分性を仮定する必要があります。この節では、可積分関数の反復積分についてのフビニの定理を示し、仮定を外すと結論が成り立たない例を調べます。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> と <InlineMath math="(Y, \mathcal{B}, \nu)" /> を <InlineMath math="\sigma" />-有限な測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フビニの定理</h2>

            <p className="leading-relaxed">
                可積分関数の切り口は、すべての <InlineMath math="x" /> で可積分とは限りません。そこで「ほとんどすべての <InlineMath math="x" /> で」という形で主張します。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (フビニの定理)">
                <p><InlineMath math="f" /> を <InlineMath math="\mu \otimes \nu" /> について可積分な <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> 可測関数とする。このとき次が成り立つ。</p>
                <p>(1) <InlineMath math="\mu" />-a.e. の <InlineMath math="x" /> について、<InlineMath math="f(x, \cdot)" /> は <InlineMath math="\nu" /> について可積分である。</p>
                <p>(2) (1) の <InlineMath math="x" /> で <InlineMath math="\displaystyle F(x) = \int_Y f(x, y) \, d\nu" />、それ以外の <InlineMath math="x" /> で <InlineMath math="F(x) = 0" /> と定めると、<InlineMath math="F" /> は <InlineMath math="\mu" /> について可積分である。</p>
                <p>(3) 次が成り立つ。</p>
                <BlockMath math="\int_X F \, d\mu = \int_{X \times Y} f \, d(\mu \otimes \nu)" />
                <p><InlineMath math="X" /> と <InlineMath math="Y" /> の役割を入れ替えても同様であり、特に2つの反復積分は等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|f|" /> にトネリの定理（Theorem 5.3-1）を適用すると、<InlineMath math="\displaystyle G(x) = \int_Y |f(x, y)| \, d\nu" /> は可測で</p>
                <BlockMath math="\int_X G \, d\mu = \int |f| \, d(\mu \otimes \nu) < \infty" />
                <p>である。よって <InlineMath math="N = \{G = \infty\}" /> は可測で、<InlineMath math="\mu(N) = 0" /> である（Corollary 3.2-1）。<InlineMath math="x \notin N" /> ならば <InlineMath math="f(x, \cdot)" /> は可積分なので、(1) が成り立つ。</p>
                <p>正部分と負部分 <InlineMath math="f^\pm" /> にトネリの定理を適用すると、<InlineMath math="\displaystyle G^\pm(x) = \int_Y f^\pm(x, y) \, d\nu" /> は非負値可測関数で</p>
                <BlockMath math="\int_X G^\pm \, d\mu = \int f^\pm \, d(\mu \otimes \nu) < \infty" />
                <p>である。<InlineMath math="x \notin N" /> では <InlineMath math="G^\pm(x) \le G(x) < \infty" /> であり</p>
                <BlockMath math="F = (G^+ - G^-) \, \mathbf{1}_{N^c}" />
                <p>と書ける。<InlineMath math="G^\pm \mathbf{1}_{N^c}" /> は可積分なので <InlineMath math="F" /> は可積分であり、(2) が成り立つ。<InlineMath math="\mu(N) = 0" /> より</p>
                <BlockMath math="\begin{aligned} \int_X F \, d\mu &= \int_X G^+ \, d\mu - \int_X G^- \, d\mu \\ &= \int f^+ \, d(\mu \otimes \nu) - \int f^- \, d(\mu \otimes \nu) \\ &= \int f \, d(\mu \otimes \nu) \end{aligned}" />
                <p>となり、(3) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                フビニの定理を使うときは、まず絶対値の積分が有限であることをトネリの定理で確かめ、次に順序を交換します。この手順で、ガウス積分の値を求めます。
            </p>

            <ContentBox type="example" title="Example 5.4-1 (ガウス積分の計算)">
                <p><InlineMath math="(0, \infty)^2" /> 上で <InlineMath math="f(x, y) = x e^{-x^2(1 + y^2)}" /> を考え、<InlineMath math="\displaystyle I = \int_0^\infty e^{-x^2} \, dx" /> とおく。まず <InlineMath math="x" /> で積分すると</p>
                <BlockMath math="\int_0^\infty x e^{-x^2(1 + y^2)} \, dx = \frac{1}{2(1 + y^2)}" />
                <p>なので、<InlineMath math="f = |f|" /> の反復積分は</p>
                <BlockMath math="\int_0^\infty \frac{dy}{2(1 + y^2)} = \frac{1}{2} \cdot \frac{\pi}{2} = \frac{\pi}{4} < \infty" />
                <p>である。トネリの定理より <InlineMath math="f" /> は可積分であり、フビニの定理より順序を交換できる。<InlineMath math="y" /> で先に積分すると、<InlineMath math="x > 0" /> を固定して <InlineMath math="u = xy" /> と置換して</p>
                <BlockMath math="\int_0^\infty x e^{-x^2} e^{-x^2 y^2} \, dy = e^{-x^2} \int_0^\infty e^{-u^2} \, du = I e^{-x^2}" />
                <p>となる。これを <InlineMath math="x" /> で積分すると <InlineMath math="I^2" /> なので、<InlineMath math="I^2 = \pi/4" /> であり、<InlineMath math="I > 0" /> より</p>
                <BlockMath math="\int_0^\infty e^{-x^2} \, dx = \frac{\sqrt{\pi}}{2}" />
                <p>を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">仮定の必要性</h2>

            <p className="leading-relaxed">
                可積分性の仮定を外すと、2つの反復積分がともに有限であっても一致しないことがあります。
            </p>

            <ContentBox type="example" title="Example 5.4-2 (可積分でない場合の失敗)">
                <p><InlineMath math="[0, 1]^2" /> 上で（原点を除き）<InlineMath math="f(x, y) = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}" /> とする。<InlineMath math="x > 0" /> を固定すると</p>
                <BlockMath math="\frac{\partial}{\partial y} \frac{y}{x^2 + y^2} = \frac{x^2 - y^2}{(x^2 + y^2)^2}" />
                <p>なので、<InlineMath math="\displaystyle \int_0^1 f(x, y) \, dy = \dfrac{1}{x^2 + 1}" /> である。よって</p>
                <BlockMath math="\int_0^1 \Bigl(\int_0^1 f \, dy\Bigr) dx = \int_0^1 \frac{dx}{1 + x^2} = \frac{\pi}{4}" />
                <p>である。<InlineMath math="f(y, x) = -f(x, y)" /> なので、逆の順序の反復積分は <InlineMath math="-\pi/4" /> となり、一致しない。</p>
                <p>実際 <InlineMath math="f" /> は可積分でない。<InlineMath math="0 < y < x" /> の部分では <InlineMath math="f > 0" /> であり、トネリの定理より</p>
                <BlockMath math="\begin{aligned} \int_{\{y < x\}} |f| &= \int_0^1 \Bigl[\frac{y}{x^2 + y^2}\Bigr]_{y=0}^{y=x} dx \\ &= \int_0^1 \frac{dx}{2x} = \infty \end{aligned}" />
                <p>となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (離散の反例)">
                <p><InlineMath math="\mathbb{N} \times \mathbb{N}" />（<InlineMath math="\mathbb{N} = \{1, 2, \dots\}" />、どちらも数え上げ測度）上で、<InlineMath math="a_{n, n} = 1" />、<InlineMath math="a_{n, n+1} = -1" />、それ以外を <InlineMath math="0" /> とする。第 <InlineMath math="n" /> 行の和は <InlineMath math="a_{n, n} + a_{n, n+1} = 0" /> なので、行和の和は <InlineMath math="0" /> である。第 <InlineMath math="m" /> 列の和は、<InlineMath math="m = 1" /> のとき <InlineMath math="a_{1, 1} = 1" />、<InlineMath math="m \ge 2" /> のとき <InlineMath math="a_{m, m} + a_{m-1, m} = 0" /> なので、列和の和は <InlineMath math="1" /> である。</p>
                <BlockMath math="\sum_n \sum_m a_{n, m} = 0 \neq 1 = \sum_m \sum_n a_{n, m}" />
                <p>このとき <InlineMath math="\displaystyle \sum_{n, m} |a_{n, m}| = \infty" /> であり、<InlineMath math="(a_{n, m})" /> は数え上げ測度の直積について可積分でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                応用では、ルベーグ測度のような完備な測度を扱います。直積測度は一般に完備でないので、その完備化に対してもフビニの定理が成り立つことを確かめておきます。ただし結論は少し弱くなり、切り口の可測性も「ほとんどすべての <InlineMath math="x" /> で」となります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (完備化された直積測度でのフビニの定理)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> と <InlineMath math="(Y, \mathcal{B}, \nu)" /> を完備な <InlineMath math="\sigma" />-有限測度空間とし、<InlineMath math="\mu \otimes \nu" /> の完備化を <InlineMath math="(X \times Y, \overline{\mathcal{A} \otimes \mathcal{B}}, \overline{\mu \otimes \nu})" /> とする。<InlineMath math="f" /> がこの完備化について可積分ならば、<InlineMath math="\mu" />-a.e. の <InlineMath math="x" /> について <InlineMath math="f(x, \cdot)" /> は <InlineMath math="\mathcal{B}" /> 可測かつ <InlineMath math="\nu" /> について可積分であり、a.e. で定まる関数 <InlineMath math="\displaystyle x \mapsto \int_Y f(x, y) \, d\nu" /> は <InlineMath math="\mu" /> について可積分で</p>
                <BlockMath math="\int_X \Bigl(\int_Y f \, d\nu\Bigr) d\mu = \int f \, d(\overline{\mu \otimes \nu})" />
                <p>が成り立つ。<InlineMath math="X" /> と <InlineMath math="Y" /> の役割を入れ替えても同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> 可測な関数 <InlineMath math="h" /> と、<InlineMath math="(\mu \otimes \nu)(N') = 0" /> となる <InlineMath math="N' \in \mathcal{A} \otimes \mathcal{B}" /> で、<InlineMath math="N'" /> の外で <InlineMath math="f = h" /> となるものが存在することを示す。完備化の可測集合は <InlineMath math="E = F \cup M" />（<InlineMath math="F \in \mathcal{A} \otimes \mathcal{B}" />、<InlineMath math="M" /> は零集合の部分集合）と書ける（Theorem 1.6-1）ので、<InlineMath math="\mathbf{1}_E" /> は直積可測な零集合の外で <InlineMath math="\mathbf{1}_F" /> に等しい。<InlineMath math="f" /> に各点収束する単関数列 <InlineMath math="s_k" />（Corollary 2.3-1）の各項に現れる有限個の集合をこのように取り替えると、直積可測な単関数 <InlineMath math="t_k" /> と直積可測な零集合 <InlineMath math="N_k" /> で、<InlineMath math="N_k" /> の外で <InlineMath math="s_k = t_k" /> となるものが得られる。<InlineMath math="\displaystyle N' = \bigcup_k N_k" />、<InlineMath math="\displaystyle h = (\limsup_k t_k) \mathbf{1}_{(N')^c}" /> とすればよい（Theorem 2.2-1）。</p>
                <p>(2) <InlineMath math="h" /> は <InlineMath math="\mu \otimes \nu" /> について可積分で、積分は <InlineMath math="f" /> の積分に等しい。Theorem 5.2-1 より <InlineMath math="\displaystyle \int_X \nu(N'_x) \, d\mu = 0" /> なので、Corollary 3.2-1 より <InlineMath math="\mu" />-a.e. の <InlineMath math="x" /> で <InlineMath math="\nu(N'_x) = 0" /> である。そのような <InlineMath math="x" /> では、<InlineMath math="f(x, \cdot)" /> は零集合 <InlineMath math="N'_x" /> の外で可測関数 <InlineMath math="h(x, \cdot)" /> に等しいので、<InlineMath math="\nu" /> の完備性より <InlineMath math="\mathcal{B}" /> 可測であり（Proposition 2.2-3）、積分も等しい。</p>
                <p>(3) <InlineMath math="h" /> にフビニの定理（Theorem 5.4-1）を適用する。<InlineMath math="\mu" />-a.e. の <InlineMath math="x" /> で <InlineMath math="\displaystyle \int_Y f(x, y) \, d\nu = \int_Y h(x, y) \, d\nu" /> であり、右辺は <InlineMath math="x" /> の可積分関数である。<InlineMath math="\mu" /> の完備性より左辺も可測であり（Proposition 2.2-3）、積分は <InlineMath math="\int h \, d(\mu \otimes \nu) = \int f \, d(\overline{\mu \otimes \nu})" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 5.4-2 の「a.e. の <InlineMath math="x" /> で切り口が可測」という弱い結論は、これ以上改善できません。
            </p>

            <ContentBox type="example" title="Example 5.4-4 (切り口が非可測になる例)">
                <p><InlineMath math="\mu = \nu" /> を <InlineMath math="\mathcal{L}" /> 上のルベーグ測度とし、<InlineMath math="V \subset [0, 1]" /> をヴィタリ集合（Theorem 1.5-1）、<InlineMath math="E = \{0\} \times V" /> とする。<InlineMath math="E" /> は直線 <InlineMath math="\{0\} \times \mathbb{R}" /> に含まれ</p>
                <BlockMath math="(\lambda \otimes \lambda)(\{0\} \times \mathbb{R}) = \lambda(\{0\}) \, \lambda(\mathbb{R}) = 0 \cdot \infty = 0" />
                <p>なので、<InlineMath math="E" /> は零集合の部分集合として完備化で可測であり、測度 <InlineMath math="0" /> である。一方、切り口 <InlineMath math="E_0 = V" /> は非可測であり、<InlineMath math="x \neq 0" /> の切り口は <InlineMath math="E_x = \emptyset" /> である。よって切り口が可測になるのは <InlineMath math="x \neq 0" /> のときだけであり、「a.e. の <InlineMath math="x" /> で」という制限は外せない。また Proposition 5.1-2 より <InlineMath math="E \notin \mathcal{L} \otimes \mathcal{L}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容を、実際に積分の順序を交換するときの手順としてまとめておきます。
            </p>

            <ContentBox type="remark" title="トネリの定理による可積分性の確認の手順">
                <p>符号の変わる関数 <InlineMath math="f" /> の反復積分の順序を交換するときは、次の順に進めます。まず <InlineMath math="f" /> の可測性（連続関数ならばボレル可測）を確かめます。次に <InlineMath math="|f|" /> の反復積分を、計算しやすい順序で求めます。トネリの定理により、どちらの順序で計算してもよく、その値が有限ならば <InlineMath math="f" /> は可積分です。最後にフビニの定理を適用して順序を交換します。Example 5.4-2 と Example 5.4-3 は、2番目の確認を省くと誤った結論に至ることを示しています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「フビニの定理」の内容を、次にまとめます。続く §5.5 では「<InlineMath math="n" />次元ルベーグ測度」に進みます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>直積測度について可積分な関数は、a.e. の <InlineMath math="x" /> で切り口が可積分であり、反復積分はどちらの順序でも直積測度による積分に等しい（フビニの定理）。</li>
                    <li>可積分性がないと、反復積分が有限でも一致しないことがある。可積分性は <InlineMath math="|f|" /> にトネリの定理を使って確かめる。</li>
                    <li>完備化した直積測度でもフビニの定理は成り立つが、切り口の可測性は a.e. の <InlineMath math="x" /> でしか保証されない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
