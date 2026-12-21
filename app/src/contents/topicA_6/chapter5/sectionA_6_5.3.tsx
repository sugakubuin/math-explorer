import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BCHBound() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">BCH 符号を、設計距離 <InlineMath math="\delta" /> で作ったとき、実際の最小距離が <InlineMath math="\delta" /> 以上になることを保証するのが、BCH 限界です。ハミング限界やシングルトン限界が、符号のパラメータ全体に対する制約だったのに対し、BCH 限界は、具体的な符号の最小距離を、根の並び方だけから下から評価する定理です。</p>

            <p className="leading-relaxed">証明で使うのは、ヴァンデルモンドの行列式です。線形代数学で学んだ行列式の性質から出発して、この行列式の値を求め、相異なる元から作った行列が正則になることを示します。この道具は、次の節以降の復号の理論でも、くり返し登場します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヴァンデルモンドの行列式と BCH 限界</h2>

            <p className="leading-relaxed">ヴァンデルモンドの行列式は、可換環の元 <InlineMath math="x_1, \ldots, x_r" /> から作った、各列が <InlineMath math="1, x_j, x_j^2, \ldots" /> の冪になっている行列の行列式です。値は、差の積で簡単に書けます。</p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (ヴァンデルモンドの行列式)">
                <p>体 <InlineMath math="K" /> の元 <InlineMath math="x_1, \ldots, x_r" /> に対し、次が成り立つ。</p>
                <BlockMath math="\det \begin{pmatrix} 1 & 1 & \cdots & 1 \\ x_1 & x_2 & \cdots & x_r \\ \vdots & \vdots & & \vdots \\ x_1^{r-1} & x_2^{r-1} & \cdots & x_r^{r-1} \end{pmatrix} = \prod_{1 \le i < j \le r} (x_j - x_i)" />
                <p>特に、<InlineMath math="x_1, \ldots, x_r" /> が互いに異なれば、行列式は 0 でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r" /> についての帰納法で示す。<InlineMath math="r = 1" /> では、行列式は 1 で、空の積に等しい。<InlineMath math="r \ge 2" /> とし、<InlineMath math="x_r" /> を変数 <InlineMath math="x" /> に置き換えた行列式 <InlineMath math="D(x)" /> を考える。最後の列で余因子展開すると、<InlineMath math="D(x)" /> は <InlineMath math="x" /> の高々 <InlineMath math="r - 1" /> 次の多項式で、<InlineMath math="x^{r-1}" /> の係数は、左上の <InlineMath math="(r-1) \times (r-1)" /> の小行列式 <InlineMath math="V_{r-1}" /> である。</p>
                <p className="mt-2"><InlineMath math="x = x_i" />（<InlineMath math="i < r" />）を代入すると、最後の列が <InlineMath math="i" /> 列目に等しくなるので、<InlineMath math="D(x_i) = 0" /> である。したがって、<InlineMath math="x_1, \ldots, x_{r-1}" /> が根であり、</p>
                <BlockMath math="D(x) = V_{r-1} \prod_{i=1}^{r-1} (x - x_i)" />
                <p>が成り立つ（これらの根が相異ならない場合は、両辺とも 0 である）。<InlineMath math="x = x_r" /> とし、帰納法の仮定を <InlineMath math="V_{r-1}" /> に使うと、主張が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-1 (3 × 3 のヴァンデルモンド行列式)">
                <p><InlineMath math="r = 3" /> のとき、行列式は次のとおりである。</p>
                <BlockMath math="\det \begin{pmatrix} 1 & 1 & 1 \\ x_1 & x_2 & x_3 \\ x_1^2 & x_2^2 & x_3^2 \end{pmatrix} = (x_2 - x_1)(x_3 - x_1)(x_3 - x_2)" />
                <p>実数で <InlineMath math="(x_1, x_2, x_3) = (1, 2, 3)" /> とすると、<InlineMath math="1 \cdot 2 \cdot 1 = 2" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathbb{F}_8" /> で <InlineMath math="(x_1, x_2, x_3) = (1, \alpha, \alpha^2)" /> とすると、標数 2 なので差は和に等しく、<InlineMath math="(\alpha + 1)(\alpha^2 + 1)(\alpha^2 + \alpha) = \alpha^3 \cdot \alpha^6 \cdot \alpha^4 = \alpha^{13} = \alpha^6" /> で、0 でない（Example 5.1-1 の表を使った）。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、BCH 限界を示す準備ができました。最小距離が <InlineMath math="\delta" /> 未満の符号語があったとすると、その非零の位置が少ないために、ヴァンデルモンド型の連立方程式が立ち、符号語が 0 になる、という矛盾が出ます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (BCH 限界)">
                <p>長さ <InlineMath math="n" /> の巡回符号 <InlineMath math="C" /> の根が、<InlineMath math="\delta - 1" /> 個の連続する冪 <InlineMath math="\alpha^b, \alpha^{b+1}, \ldots, \alpha^{b+\delta-2}" /> を含むならば、次が成り立つ。</p>
                <BlockMath math="d(C) \ge \delta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>0 でない符号語 <InlineMath math="c" /> で、重み <InlineMath math="w \le \delta - 1" /> のものがあると仮定する。<InlineMath math="c" /> の非零の位置を <InlineMath math="i_1, \ldots, i_w" /> とし、<InlineMath math="X_j = \alpha^{i_j}" /> とおく。<InlineMath math="c(\alpha^{b+l}) = 0" /> が <InlineMath math="l = 0, 1, \ldots, \delta - 2" /> で成り立つので、特に <InlineMath math="l = 0, \ldots, w - 1" /> について、</p>
                <BlockMath math="\sum_{j=1}^{w} c_{i_j}\, X_j^{b+l} = 0" />
                <p>が成り立つ。これは、未知数 <InlineMath math="c_{i_1}, \ldots, c_{i_w}" /> の <InlineMath math="w" /> 本の連立 1 次方程式で、係数行列は、第 <InlineMath math="j" /> 列に <InlineMath math="X_j^b" /> がかかったヴァンデルモンド行列である。その行列式は、</p>
                <BlockMath math="\prod_{j=1}^{w} X_j^{\,b} \prod_{j < k} (X_k - X_j)" />
                <p>である（Lemma 5.3-1）。<InlineMath math="\alpha" /> の位数が <InlineMath math="n" /> で、<InlineMath math="i_j" /> は相異なるので、<InlineMath math="X_j" /> は互いに異なり、0 でない。したがって、行列式は 0 でなく、解は <InlineMath math="c_{i_1} = \cdots = c_{i_w} = 0" /> のみである。これは、これらが非零であることに矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-2 ([15, 7] BCH 符号の最小距離)">
                <p>Example 5.2-1 の符号は、根 <InlineMath math="\alpha, \alpha^2, \alpha^3, \alpha^4" /> を含み、連続する 4 個なので、<InlineMath math="\delta = 5" /> で、Theorem 5.3-1 により <InlineMath math="d \ge 5" /> である。</p>
                <p className="mt-2">一方、<InlineMath math="g(x) = x^8 + x^7 + x^6 + x^4 + 1" /> は、重み 5 の符号語である。したがって <InlineMath math="d \le 5" /> で、<InlineMath math="d = 5" /> が決まる。この符号は、2 個の誤りを訂正できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">設計距離と実際の最小距離</h2>

            <p className="leading-relaxed">BCH 限界の根は、番号が 1 ずつ増える必要はなく、一定の間隔でもかまいません。ただし、間隔が <InlineMath math="n" /> と互いに素である必要があります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (BCH 限界の一般化)">
                <p><InlineMath math="\gcd(l, n) = 1" /> とする。巡回符号 <InlineMath math="C" /> の根が、<InlineMath math="\delta - 1" /> 個の冪 <InlineMath math="\alpha^b, \alpha^{b+l}, \ldots, \alpha^{b+(\delta-2)l}" /> を含むならば、<InlineMath math="d(C) \ge \delta" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.3-1 と同様に、重み <InlineMath math="w \le \delta - 1" /> の 0 でない符号語 <InlineMath math="c" /> があると仮定し、非零の位置を <InlineMath math="i_1, \ldots, i_w" />、<InlineMath math="X_j = \alpha^{i_j}" /> とおく。<InlineMath math="c(\alpha^{b+jl}) = 0" /> が <InlineMath math="j = 0, \ldots, w - 1" /> で成り立つので、<InlineMath math="Y_j = X_j^{\,l}" /> とおいて、次の連立方程式が得られる。</p>
                <BlockMath math="\sum_{k=1}^{w} c_{i_k}\, X_k^{\,b}\, Y_k^{\,j} = 0 \qquad (j = 0, \ldots, w - 1)" />
                <p><InlineMath math="Y_k = Y_{k'}" /> ならば、<InlineMath math="\alpha^{l(i_k - i_{k'})} = 1" /> で、<InlineMath math="n \mid l(i_k - i_{k'})" /> である。<InlineMath math="\gcd(l, n) = 1" /> なので <InlineMath math="n \mid i_k - i_{k'}" /> となり、<InlineMath math="k = k'" /> である。よって、<InlineMath math="Y_1, \ldots, Y_w" /> は互いに異なる非零の元で、Lemma 5.3-1 により係数行列は正則である。したがって <InlineMath math="c_{i_k} = 0" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-3 (n = 7 で間隔 l = 3)">
                <p><InlineMath math="n = 7" />、<InlineMath math="q = 2" /> で、根の集合を <InlineMath math="Z = \{0, 3, 5, 6\}" />（円分類 <InlineMath math="C_0 \cup C_3" />）とする。生成多項式は <InlineMath math="g = (x + 1)(x^3 + x^2 + 1) = x^4 + x^2 + x + 1" /> で、次元は <InlineMath math="7 - 4 = 3" /> である。</p>
                <p className="mt-2">根 <InlineMath math="\alpha^0, \alpha^3, \alpha^6" /> は、<InlineMath math="b = 0" />、<InlineMath math="l = 3" /> の等間隔の 3 個である。<InlineMath math="\gcd(3, 7) = 1" /> なので、Theorem 5.3-2 により <InlineMath math="d \ge 4" /> である。また、<InlineMath math="g" /> の重みは 4 で、<InlineMath math="d = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">BCH 限界は、あくまで下界で、実際の最小距離が設計距離より大きくなることもあります。</p>

            <ContentBox type="example" title="Example 5.3-4 (設計距離より最小距離が大きい例)">
                <p>2 元で <InlineMath math="n = 15" />、<InlineMath math="b = 1" />、<InlineMath math="\delta = 4" /> の BCH 符号を考える。根は <InlineMath math="\alpha, \alpha^2, \alpha^3" /> で、<InlineMath math="g = \operatorname{lcm}(m_\alpha, m_{\alpha^2}, m_{\alpha^3}) = m_\alpha m_{\alpha^3}" /> である。これは <InlineMath math="\delta = 5" /> の符号と同じ多項式で、Example 5.3-2 により <InlineMath math="d = 5" /> である。</p>
                <p className="mt-2">したがって、設計距離 4 に対し、実際の最小距離は 5 で、<InlineMath math="d > \delta" /> である。これは、<InlineMath math="\alpha^2" /> が <InlineMath math="\alpha" /> の共役で、<InlineMath math="\alpha^4" /> も自動的に根になるからである。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="BCH 限界の限界">
                <p>BCH 限界は、符号語の重みについての下界を与えますが、必ずしも最良ではありません。<InlineMath math="d > \delta" /> となる符号があることは、Example 5.3-4 で見たとおりです。</p>
                <p>長さが大きい BCH 符号の最小距離を、正確に求めるのは、一般には難しい問題です。そのため、設計距離を目安として、符号を選ぶのが普通です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、連続する根から最小距離の下界を導きました。次の節では、受信語から誤りの位置と値を取り出すための、シンドロームと誤り位置多項式を調べます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>相異なる元 <InlineMath math="x_1, \ldots, x_r" /> のヴァンデルモンド行列式は 0 でない（Lemma 5.3-1）。</li>
                    <li>連続する <InlineMath math="\delta - 1" /> 個の根をもつ巡回符号の最小距離は <InlineMath math="\delta" /> 以上である（Theorem 5.3-1）。</li>
                    <li>間隔 <InlineMath math="l" /> が <InlineMath math="n" /> と互いに素なら、同じ主張が成り立つ（Theorem 5.3-2）。実際の最小距離は <InlineMath math="\delta" /> より大きいこともある（Example 5.3-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
