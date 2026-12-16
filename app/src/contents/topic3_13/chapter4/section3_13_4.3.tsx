import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function AttachingCellsAndCWComplexes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                トーラスや射影平面のように、多角形の辺を貼り合わせて作る空間は、位相幾何学に頻繁に現れます。これらは、点から出発して、線分（1 次元の胞体）と円板（2 次元の胞体）を、順に貼り付けて作られます。この節では、この「胞体の接着」の操作を定式化し、2 次元の胞体を貼り付けると基本群にどのような関係式が加わるかを、ファン・カンペンの定理（§4.2）から導きます。この結果から、基本群を生成元と関係式で表示できるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">胞体の接着と CW 複体</h2>

            <p className="leading-relaxed">
                <InlineMath math="n" /> 次元の閉円板 <InlineMath math="D^n" /> を、その境界の球面 <InlineMath math="S^{n-1}" /> に沿って、空間 <InlineMath math="X" /> に貼り付けます。貼り付け方は、<InlineMath math="S^{n-1}" /> から <InlineMath math="X" /> への連続写像で指定します。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (胞体の接着)">
                <p>位相空間 <InlineMath math="X" /> と連続写像 <InlineMath math="\varphi : S^{n-1} \to X" />（<InlineMath math="n \geqq 1" />）に対し、</p>
                <BlockMath math="X \cup_\varphi D^n = (X \sqcup D^n)\,/\,\bigl(\,u \sim \varphi(u)\ (u \in S^{n-1} = \partial D^n)\,\bigr)" />
                <p>を、<InlineMath math="X" /> に <InlineMath math="n" /> 次元の<b>胞体（cell）</b>を<b>接着</b>して得られる空間という。<InlineMath math="\varphi" /> を<b>接着写像</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (胞体の接着の例)">
                <p><InlineMath math="X = \{x_0\}" /> が 1 点で、<InlineMath math="\varphi" /> が定値写像のとき、<InlineMath math="X \cup_\varphi D^n = D^n / \partial D^n" /> で、これは <InlineMath math="S^n" /> と同相である。<InlineMath math="X = S^1" />、<InlineMath math="\varphi = \mathrm{id}_{S^1}" /> のとき、<InlineMath math="X \cup_\varphi D^2 = D^2" /> である。<InlineMath math="X = S^1" /> に、<InlineMath math="\varphi(z) = z^2" /> で 2 次元の胞体を接着すると、実射影平面 <InlineMath math="\mathbb{R}P^2" /> が得られる（§5.2）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                胞体を次元の低いものから順に接着して作られる空間が、CW 複体です。本節では、有限個の胞体からなるものだけを扱います。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (CW 複体)">
                <p>有限個の点からなる離散空間 <InlineMath math="X^0" /> から出発して、各 <InlineMath math="n \geqq 1" /> について、<InlineMath math="X^n" /> を、<InlineMath math="X^{n-1}" /> に有限個の <InlineMath math="n" /> 次元の胞体を接着して得られる空間とする。こうして得られる空間 <InlineMath math="X = X^d" /> を、次元 <InlineMath math="d" /> の有限<b>CW 複体（CW complex）</b>といい、<InlineMath math="X^n" /> を <InlineMath math="n" />-<b>骨格</b>という。接着された <InlineMath math="n" /> 次元の胞体を <InlineMath math="n" />-胞体（<InlineMath math="e^n" />）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (CW 複体の例)">
                <p><InlineMath math="S^n" /> は、1 個の 0-胞体と 1 個の <InlineMath math="n" />-胞体からなる CW 複体 <InlineMath math="S^n = e^0 \cup e^n" /> である（Example 4.3-1）。<InlineMath math="n" /> 個の円周を 1 点で貼り合わせた空間は、1 個の 0-胞体と <InlineMath math="n" /> 個の 1-胞体からなる。トーラス <InlineMath math="T^2 = S^1 \times S^1" /> は、正方形の向かい合う辺を貼り合わせて得られ、1 個の 0-胞体（4 つの頂点）、2 個の 1-胞体（<InlineMath math="a, b" />）、1 個の 2-胞体（正方形）からなる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2 次元胞体の接着と基本群</h2>

            <p className="leading-relaxed">
                2 次元の胞体を貼り付けるとき、その接着写像 <InlineMath math="\varphi : S^1 \to X" /> は、<InlineMath math="X" /> の中のループとみなせます。貼り付けた円板の中でこのループが 1 点に縮むので、基本群では、このループの類が単位元になります。これを正確に述べるための準備を行います。
            </p>

            <ContentBox type="lemma" title="Lemma 4.3-1 (中心を除いた空間の変形レトラクション)">
                <p><InlineMath math="Y = X \cup_\varphi D^n" /> とし、<InlineMath math="U = X \cup_\varphi (D^n \setminus \{0\})" />（<InlineMath math="Y" /> から胞体の中心 <InlineMath math="0" /> の像を除いた部分）とする。このとき、<InlineMath math="U" /> は <InlineMath math="Y" /> の開集合で、<InlineMath math="X" /> は <InlineMath math="U" /> の変形レトラクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> の商写像による逆像は <InlineMath math="X \sqcup (D^n \setminus \{0\})" /> で、これは <InlineMath math="X \sqcup D^n" /> の開集合であるから、<InlineMath math="U" /> は <InlineMath math="Y" /> の開集合である。</p>
                <BlockMath math="\begin{aligned} H(x, t) &= x \ (x \in X), \\ H(u, t) &= (1 - t)u + t\,\frac{u}{|u|} \ (u \in D^n \setminus \{0\}) \end{aligned}" />
                <p>とおく。<InlineMath math="|u| = 1" /> のとき <InlineMath math="H(u, t) = u" /> であるから、<InlineMath math="H" /> は貼り合わせの同一視と両立して <InlineMath math="U \times I" /> 上の写像を定める。<InlineMath math="I" /> は局所コンパクトハウスドルフ空間であるから、商写像と恒等写像の積も商写像で、<InlineMath math="H" /> は連続である。<InlineMath math="H(\cdot, 0) = \mathrm{id}" />、<InlineMath math="H(\cdot, 1)" /> の像は <InlineMath math="X" />（<InlineMath math="u/|u| \in S^{n-1}" /> は <InlineMath math="\varphi(u/|u|) \in X" /> と同一視される）、<InlineMath math="H(x, t) = x" /> であるから、<InlineMath math="H" /> は変形レトラクションである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Lemma 4.3-1 とファン・カンペンの定理を組み合わせて、2 次元胞体の接着による基本群の変化を決定します。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (2 次元胞体の接着と基本群)">
                <p><InlineMath math="X" /> を弧状連結な位相空間、<InlineMath math="x_0 \in X" />、<InlineMath math="\varphi : S^1 \to X" /> を連続写像とし、<InlineMath math="Y = X \cup_\varphi D^2" /> とおく。<InlineMath math="c" /> を <InlineMath math="X" /> の中の <InlineMath math="x_0" /> から <InlineMath math="\varphi(1)" /> への道、<InlineMath math="e(t) = e^{2\pi i t}" /> とし、</p>
                <BlockMath math="\omega = [\,c * (\varphi \circ e) * \bar{c}\,] \in \pi_1(X, x_0)" />
                <p>とおく。このとき、包含写像が誘導する準同型 <InlineMath math="\pi_1(X, x_0) \to \pi_1(Y, x_0)" /> は全射で、その核は <InlineMath math="\omega" /> を含む最小の正規部分群 <InlineMath math="\langle\!\langle \omega \rangle\!\rangle" /> である。すなわち次が成り立つ。</p>
                <BlockMath math="\pi_1(Y, x_0) \cong \pi_1(X, x_0)\,/\,\langle\!\langle \omega \rangle\!\rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U = X \cup_\varphi (D^2 \setminus \{0\})" />、<InlineMath math="V = D^2 \setminus S^1" />（開円板の像）とおく。<InlineMath math="U, V" /> は <InlineMath math="Y" /> の開集合で、<InlineMath math="Y = U \cup V" /> である。<InlineMath math="U" /> は Lemma 4.3-1 により <InlineMath math="X" /> とホモトピー同値で弧状連結、<InlineMath math="V" /> は凸であるから可縮、<InlineMath math="U \cap V = \{0 < |u| < 1\}" /> は円環でホモトピー同値 <InlineMath math="\simeq S^1" /> であるから弧状連結で、基本群は <InlineMath math="\mathbb{Z}" /> である。</p>
                <p className="mt-4"><InlineMath math="y_0 = (1/2, 0) \in U \cap V" /> を基点とする。<InlineMath math="V" /> は単連結であるから、Theorem 4.2-1 と Example 4.1-4 により、</p>
                <BlockMath math="\pi_1(Y, y_0) \cong \pi_1(U, y_0)\,/\,\langle\!\langle\, i_U(\pi_1(U \cap V, y_0)) \,\rangle\!\rangle" />
                <p>である。<InlineMath math="\pi_1(U \cap V, y_0)" /> は、<InlineMath math="\sigma(t) = \tfrac{1}{2}e^{2\pi i t}" /> の類が生成する（Theorem 3.1-1 と Corollary 2.3-1）から、右辺の正規部分群は <InlineMath math="[\sigma] \in \pi_1(U, y_0)" /> が生成する。</p>
                <p className="mt-4">基点を <InlineMath math="x_0" /> に移す。<InlineMath math="d(t) = ((1 - t/2),\ 0)" /> を、<InlineMath math="1 \in S^1" />（<InlineMath math="\varphi(1)" /> と同一視される）から <InlineMath math="y_0" /> への道とし、<InlineMath math="\delta = c * d" /> を <InlineMath math="U" /> の中の <InlineMath math="x_0" /> から <InlineMath math="y_0" /> への道とする。基点変更の同型（Theorem 2.3-1）は、<InlineMath math="U" /> と <InlineMath math="Y" /> の基本群について、包含写像と可換である。<InlineMath math="r = H(\cdot, 1) : U \to X" /> を Lemma 4.3-1 のレトラクションとすると、包含写像 <InlineMath math="X \to U" /> は基本群の同型 <InlineMath math="\pi_1(X, x_0) \to \pi_1(U, x_0)" /> を誘導し、その逆は <InlineMath math="r_*" /> である（Corollary 2.3-1）。基点を <InlineMath math="x_0" /> に移した <InlineMath math="[\sigma]" /> は <InlineMath math="[\delta * \sigma * \bar{\delta}]" /> で、<InlineMath math="r_*" /> で <InlineMath math="X" /> に送ると、<InlineMath math="r \circ d" /> は定値道（<InlineMath math="\varphi(1)" />）、<InlineMath math="r \circ \sigma = \varphi \circ e" /> であるから、<InlineMath math="[c * (\varphi \circ e) * \bar{c}] = \omega" /> である。したがって、<InlineMath math="\pi_1(Y, x_0)" /> は <InlineMath math="\pi_1(X, x_0)" /> を <InlineMath math="\omega" /> が生成する正規部分群で割った商で、商への写像は包含写像が誘導する準同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (球面と円板)">
                <p><InlineMath math="X = \{x_0\}" /> は 1 点で、<InlineMath math="\varphi" /> は定値写像のとき、<InlineMath math="Y = S^2" /> で、<InlineMath math="\omega" /> は単位元であるから、<InlineMath math="\pi_1(S^2) \cong \pi_1(\{x_0\}) = 1" /> である。Example 4.2-1 と一致する。また、<InlineMath math="X = S^1" />、<InlineMath math="\varphi = \mathrm{id}" /> のとき、<InlineMath math="Y = D^2" /> で、<InlineMath math="\omega" /> は <InlineMath math="\pi_1(S^1) \cong \mathbb{Z}" /> の生成元であるから、<InlineMath math="\pi_1(D^2) = \mathbb{Z} / \mathbb{Z}" /> は自明群で、<InlineMath math="D^2" /> が可縮であることと整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                いくつかの 2 次元胞体を 1 つずつ貼り付ける場合は、Theorem 4.3-1 を繰り返し用います。出発点として、1 点で貼り合わせた円周の束の基本群が必要ですが、これは Example 4.2-2 で求めました。
            </p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (基本群の表示)">
                <p><InlineMath math="X^1" /> を、<InlineMath math="n" /> 個の円周を 1 点 <InlineMath math="x_0" /> で貼り合わせた空間とし、<InlineMath math="a_i" /> を <InlineMath math="i" /> 番目の円周を 1 周するループの類とする（<InlineMath math="\pi_1(X^1, x_0) = F_n = \langle a_1, \ldots, a_n \rangle" />）。<InlineMath math="X^1" /> に、<InlineMath math="\varphi_j(1) = x_0" /> を満たす接着写像 <InlineMath math="\varphi_j : S^1 \to X^1" />（<InlineMath math="j = 1, \ldots, m" />）で <InlineMath math="m" /> 個の 2 次元胞体を接着して得られる空間を <InlineMath math="X" /> とし、<InlineMath math="w_j = [\varphi_j \circ e] \in F_n" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="\pi_1(X, x_0) \cong \langle a_1, \ldots, a_n \mid w_1, \ldots, w_m \rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 4.2-2 により <InlineMath math="\pi_1(X^1, x_0) = F_n" /> である。2 次元胞体を 1 つずつ接着し、各段階で Theorem 4.3-1（<InlineMath math="c" /> は定値道）を適用する。その都度、基本群は <InlineMath math="w_j" /> が生成する正規部分群で割られる。<InlineMath math="m" /> 回の操作の後に、<InlineMath math="F_n" /> を <InlineMath math="w_1, \ldots, w_m" /> が生成する正規部分群で割った商群が得られる。これは、生成元 <InlineMath math="a_1, \ldots, a_n" />、関係 <InlineMath math="w_1, \ldots, w_m" /> による群の表示にほかならない。中間の空間はすべて弧状連結であるから、各段階で定理を適用できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.3-4 (トーラスの基本群)">
                <p>トーラスは、8 の字 <InlineMath math="X^1" /> に、正方形の周を <InlineMath math="a\,b\,a^{-1}b^{-1}" /> の順にたどる接着写像で 2-胞体を貼り付けたものである（<InlineMath math="a, b" /> は 2 つの円周）。Corollary 4.3-1 により、</p>
                <BlockMath math="\pi_1(T^2) \cong \langle a, b \mid aba^{-1}b^{-1} \rangle" />
                <p>である。関係式は <InlineMath math="ab = ba" /> と同値であるから、この群は、<InlineMath math="a, b" /> で生成される可換群で、<InlineMath math="a^m b^n \mapsto (m, n)" /> は同型 <InlineMath math="\pi_1(T^2) \cong \mathbb{Z}^2" /> を与える。これは、§5.2 で積空間の基本群として求める結果と一致する。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>トーラスの 2-胞体。</>}>
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="CW 複体の位置づけ">
                <p>CW 複体は、現代の位相幾何学で最も基本的な空間のクラスです。多様体の多くは CW 複体とホモトピー同値で、基本群は、2 次元以下の胞体だけで決まります（3 次元以上の胞体は基本群を変えません。§5.2 を参照）。また、CW 複体では、ホモロジー群や高次ホモトピー群の計算が、胞体の個数と接着の様子から系統的にできます（代数的トポロジー）。なお、胞体が無限個ある場合は、位相の入れ方（弱位相）に注意が必要で、ここでは有限個の場合に限定しました。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「胞体の接着」を学びました。大切な点を次に整理します。次の第5章では「曲面の基本群」を学びます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>空間に胞体を接着する操作と、胞体を低次元から順に接着して得られる CW 複体を定義した（Definition 4.3-1、Definition 4.3-2）。</li>
                    <li>胞体の中心を除いた空間は、元の空間を変形レトラクトにもつ（Lemma 4.3-1）。</li>
                    <li>2 次元胞体を接着すると、基本群は、接着写像のループが生成する正規部分群で割られる（Theorem 4.3-1）。</li>
                    <li>円周の束に 2 次元胞体を貼り付けた空間の基本群は、生成元と関係式で表示される（Corollary 4.3-1）。トーラスの基本群は <InlineMath math="\mathbb{Z}^2" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
