import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TonelliTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                Theorem 5.2-1 は、集合の測度を切り口の測度の積分として計算できることを示しました。これを関数に広げると、直積空間上の積分を「まず <InlineMath math="y" /> で積分し、次に <InlineMath math="x" /> で積分する」反復積分で計算でき、しかも順序を入れ替えてよいことがわかります。この節では非負値関数の場合のトネリの定理を示します。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> と <InlineMath math="(Y, \mathcal{B}, \nu)" /> を <InlineMath math="\sigma" />-有限な測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トネリの定理</h2>

            <p className="leading-relaxed">
                非負値関数では、積分の値として <InlineMath math="\infty" /> を許すので、可積分性を仮定する必要がありません。可測性さえあれば、反復積分はいつでも定義でき、どちらの順序でも直積測度による積分に等しくなります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (トネリの定理)">
                <p><InlineMath math="f : X \times Y \to [0, \infty]" /> を <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> 可測関数とする。このとき、関数</p>
                <BlockMath math="x \mapsto \int_Y f(x, y) \, d\nu(y), \quad y \mapsto \int_X f(x, y) \, d\mu(x)" />
                <p>はそれぞれ <InlineMath math="\mathcal{A}" /> 可測、<InlineMath math="\mathcal{B}" /> 可測であり、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \int_{X \times Y} f \, d(\mu \otimes \nu) &= \int_X \Bigl(\int_Y f \, d\nu\Bigr) d\mu \\ &= \int_Y \Bigl(\int_X f \, d\mu\Bigr) d\nu \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>内側の積分は、切り口 <InlineMath math="f(x, \cdot)" /> が可測である（Proposition 5.1-2）ので定義できる。<InlineMath math="\displaystyle \int_X (\int_Y f \, d\nu) d\mu" /> の側を示す。もう一方も同様である。</p>
                <p>(1) 特性関数の場合。<InlineMath math="f = \mathbf{1}_E" />（<InlineMath math="E \in \mathcal{A} \otimes \mathcal{B}" />）ならば <InlineMath math="f(x, \cdot) = \mathbf{1}_{E_x}" /> なので、<InlineMath math="\displaystyle \int_Y f(x, y) \, d\nu = \nu(E_x)" /> である。これは Lemma 5.2-1 より可測であり、主張の等式は Theorem 5.2-1 そのものである。</p>
                <p>(2) 非負値単関数の場合。<InlineMath math="\displaystyle f = \sum_{k} a_k \mathbf{1}_{E_k}" />（<InlineMath math="a_k \ge 0" />）とすると、積分の加法性（Corollary 3.3-1）より内側の積分は (1) の関数の非負係数の線形結合であり、可測である。外側の積分でも加法性を使えば、等式は (1) から従う。</p>
                <p>(3) 一般の場合。非負値単関数の増大列 <InlineMath math="s_n \uparrow f" /> をとる（Theorem 2.3-1）。各 <InlineMath math="x" /> について <InlineMath math="s_n(x, \cdot) \uparrow f(x, \cdot)" /> なので、単調収束定理（Theorem 3.3-1）より</p>
                <BlockMath math="\int_Y s_n(x, y) \, d\nu \uparrow \int_Y f(x, y) \, d\nu" />
                <p>である。左辺は (2) より <InlineMath math="x" /> の可測関数なので、その極限である右辺も可測である（Theorem 2.2-1）。さらに左辺は <InlineMath math="n" /> について増大するので、もう一度単調収束定理を使うと</p>
                <BlockMath math="\begin{aligned} \int_X \Bigl(\int_Y f \, d\nu\Bigr) d\mu &= \lim_n \int_X \Bigl(\int_Y s_n \, d\nu\Bigr) d\mu \\ &= \lim_n \int s_n \, d(\mu \otimes \nu) \\ &= \int f \, d(\mu \otimes \nu) \end{aligned}" />
                <p>となる。2行目は (2)、3行目は単調収束定理による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                積分の順序を入れ替えると、内側の積分が初等的に計算できるようになることがあります。
            </p>

            <ContentBox type="example" title="Example 5.3-1 (積分順序の交換による計算)">
                <p>反復積分 <InlineMath math="\displaystyle I = \int_0^1 \bigl(\int_y^1 e^{x^2} \, dx\bigr) dy" /> を考える。<InlineMath math="e^{x^2}" /> の原始関数は初等関数で書けないので、このままでは内側の積分を計算できない。そこで <InlineMath math="T = \{(x, y) \mid 0 \le y \le x \le 1\}" /> とし、非負値ボレル関数 <InlineMath math="f(x, y) = e^{x^2} \mathbf{1}_T(x, y)" /> を考える。<InlineMath math="T" /> は閉集合なのでボレル集合である。トネリの定理より、順序を入れ替えて</p>
                <BlockMath math="\begin{aligned} I &= \int_0^1 \Bigl(\int_0^x dy\Bigr) e^{x^2} \, dx = \int_0^1 x e^{x^2} \, dx \\ &= \Bigl[\frac{1}{2} e^{x^2}\Bigr]_0^1 = \frac{e - 1}{2} \end{aligned}" />
                <p>を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トネリの定理の応用</h2>

            <p className="leading-relaxed">
                一方の測度空間を数え上げ測度にすると、トネリの定理は「級数と積分の交換」を表します。数え上げ測度は可算集合の上では <InlineMath math="\sigma" />-有限なので、定理を適用できます。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (級数と積分の交換)">
                <p><InlineMath math="X = \{1, 2, 3, \dots\}" /> に数え上げ測度、<InlineMath math="Y = (0, \infty)" /> にルベーグ測度を考え、<InlineMath math="f(n, x) = x e^{-nx} \ge 0" /> とする。<InlineMath math="x" /> での積分を先に行うと、部分積分により</p>
                <BlockMath math="\int_0^\infty x e^{-nx} \, dx = \frac{1}{n^2}" />
                <p>なので、反復積分は <InlineMath math="\displaystyle \sum_{n \ge 1} 1/n^2" /> である。<InlineMath math="n" /> での和を先にとると、<InlineMath math="x > 0" /> で <InlineMath math="e^{-x} < 1" /> なので等比級数の和より</p>
                <BlockMath math="\sum_{n=1}^\infty x e^{-nx} = \frac{x e^{-x}}{1 - e^{-x}} = \frac{x}{e^x - 1}" />
                <p>である。トネリの定理より、2つの反復積分は等しく</p>
                <BlockMath math="\int_0^\infty \frac{x}{e^x - 1} \, dx = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}" />
                <p>を得る。これは項別積分（Corollary 3.3-2）と同じ内容であり、項別積分はトネリの定理の特別な場合とみなせる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                トネリの定理から、積分を「高さ <InlineMath math="t" /> で水平に切った集合の測度」の積分として表す公式が得られます。リーマン積分が縦に切って面積を測るのに対し、こちらは横に切って測る見方で、ルベーグ積分の考え方をよく表しています。
            </p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (層別表示（レイヤーケーキ表示）)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を <InlineMath math="\sigma" />-有限な測度空間、<InlineMath math="f : X \to [0, \infty]" /> を可測関数とすると</p>
                <BlockMath math="\int_X f \, d\mu = \int_0^\infty \mu(\{f > t\}) \, dt" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[0, \infty)" /> にルベーグ測度を考え、<InlineMath math="E = \{(x, t) \in X \times [0, \infty) \mid t < f(x)\}" /> とおく。<InlineMath math="t < f(x)" /> となるのは、<InlineMath math="t < r < f(x)" /> となる有理数 <InlineMath math="r" /> が存在するときなので</p>
                <BlockMath math="E = \bigcup_{r \in \mathbb{Q}, \, r > 0} \{f > r\} \times [0, r)" />
                <p>であり、<InlineMath math="E" /> は可測長方形の可算和として直積可測である。各 <InlineMath math="x" /> について <InlineMath math="E_x = [0, f(x))" /> なので</p>
                <BlockMath math="\int_0^\infty \mathbf{1}_E(x, t) \, dt = \lambda([0, f(x))) = f(x)" />
                <p>であり、各 <InlineMath math="t" /> について <InlineMath math="E^t = \{f > t\}" /> なので <InlineMath math="\displaystyle \int_X \mathbf{1}_E(x, t) \, d\mu = \mu(\{f > t\})" /> である。<InlineMath math="\mathbf{1}_E" /> にトネリの定理を適用すると、2つの反復積分が等しいことから主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                単調減少な関数で、層別表示の両辺を計算して比べます。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (層別表示の計算)">
                <p><InlineMath math="[0, \infty)" /> 上の <InlineMath math="f(x) = e^{-x}" /> を考える。<InlineMath math="0 < t < 1" /> のとき、<InlineMath math="e^{-x} > t" /> は <InlineMath math="x < -\log t" /> と同値なので</p>
                <BlockMath math="\lambda(\{f > t\}) = \lambda([0, -\log t)) = -\log t" />
                <p>である。<InlineMath math="t \ge 1" /> のときは <InlineMath math="f \le 1" /> より <InlineMath math="\{f > t\} = \emptyset" /> である。よって層別表示の右辺は</p>
                <BlockMath math="\int_0^1 (-\log t) \, dt = \Bigl[t - t \log t\Bigr]_0^1 = 1" />
                <p>となる（<InlineMath math="t \log t \to 0" />（<InlineMath math="t \to +0" />）を用いた）。左辺は <InlineMath math="\displaystyle \int_0^\infty e^{-x} \, dx = 1" /> であり、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                トネリの定理が非負性だけを仮定していることは、次節で重要な役割を果たします。
            </p>

            <ContentBox type="remark" title="非負性だけで順序交換ができることの意義">
                <p>トネリの定理は、関数が非負で可測でありさえすれば、値が <InlineMath math="\infty" /> になる場合も含めて積分の順序を交換してよいことを保証します。このため、一般の関数 <InlineMath math="f" /> が直積測度について可積分かどうかは、<InlineMath math="|f|" /> の反復積分を計算しやすい順序で求めれば判定できます。§5.4 のフビニの定理は可積分性を仮定するので、その仮定の確認にトネリの定理を使うのが標準的な手順です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「トネリの定理」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「フビニの定理」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\sigma" />-有限な測度空間の直積上の非負値可測関数について、反復積分は可測関数の積分として定まり、どちらの順序でも直積測度による積分に等しい（トネリの定理）。</li>
                    <li>証明は、特性関数、単関数、一般の非負値関数の順に、単調収束定理で拡張する。</li>
                    <li>数え上げ測度との直積は級数と積分の交換を与え、<InlineMath math="\displaystyle \int f \, d\mu = \int_0^\infty \mu(\{f > t\}) \, dt" />（層別表示）も従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
