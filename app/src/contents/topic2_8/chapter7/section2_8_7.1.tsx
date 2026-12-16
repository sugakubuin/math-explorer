import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function SymmetricGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまでの章では、群の一般論を展開するたびに対称群 <InlineMath math="S_3" /> を例として使ってきました。本章では、群論でとくに重要な具体例を詳しく調べます。本節ではまず一般の対称群 <InlineMath math="S_n" /> を扱い、置換を互いに素な巡回置換の積に分解する方法、置換の符号と偶奇性、共役類の決定を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">巡回置換分解</h2>

            <p>
                §1.2 で導入した巡回置換の記法を使うと、多くの置換を簡潔に書けます。置換を巡回置換の積に分解するとき、鍵になるのは「動かす文字が重ならない」という条件です。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (互いに素な巡回置換)">
                <p>置換 <InlineMath math="\sigma \in S_n" /> が動かす文字全体 <InlineMath math="\{i \mid \sigma(i) \neq i\}" /> を <InlineMath math="\sigma" /> の<b>台（support）</b>という。台が交わらない二つの巡回置換を、<b>互いに素（disjoint）</b>な巡回置換という。すなわち <InlineMath math="(a_1\ \cdots\ a_k)" /> と <InlineMath math="(b_1\ \cdots\ b_l)" /> が互いに素であるとは</p>
                <BlockMath math="\{a_1, \ldots, a_k\} \cap \{b_1, \ldots, b_l\} = \emptyset" />
                <p className="mt-2">となることである。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (互いに素な巡回置換の積)">
                <p>(1) <InlineMath math="(1\,2)" /> と <InlineMath math="(3\,4)" /> は互いに素である。<InlineMath math="(1\,2)(3\,4)" /> も <InlineMath math="(3\,4)(1\,2)" /> も、<InlineMath math="1 \mapsto 2" />、<InlineMath math="2 \mapsto 1" />、<InlineMath math="3 \mapsto 4" />、<InlineMath math="4 \mapsto 3" /> と動かすので</p>
                <BlockMath math="(1\,2)(3\,4) = (3\,4)(1\,2)" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) <InlineMath math="(1\,2)" /> と <InlineMath math="(1\,3)" /> は文字 <InlineMath math="1" /> を共有するので互いに素でない。Example 1.2-8 より <InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" />、<InlineMath math="(1\,3)(1\,2) = (1\,2\,3)" /> であり、この二つは可換でない。</p>

            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>置換の矢印図。互いに素な互換の積 <InlineMath math="(1\,2)(3\,4)" /> と、文字を共有する <InlineMath math="(1\,2)(1\,3)" /> と <InlineMath math="(1\,3)(1\,2)" />。</>}>
                <Fig7_1_1 />
            </Figure>

            <p>
                (1) で見た可換性は、一般に成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (互いに素な巡回置換の可換性)">
                <p>互いに素な巡回置換 <InlineMath math="\sigma, \tau" /> について</p>
                <BlockMath math="\sigma\tau = \tau\sigma" />
                <p>が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma, \tau" /> の台をそれぞれ <InlineMath math="A, B" /> とすると <InlineMath math="A \cap B = \emptyset" /> である。巡回置換は台の文字を台の中で巡回させるので、<InlineMath math="\sigma(A) = A" />、<InlineMath math="\tau(B) = B" /> である。文字 <InlineMath math="x" /> について場合分けする。</p>
                <p className="mt-2">(i) <InlineMath math="x \in A" /> のとき：<InlineMath math="x \notin B" /> なので <InlineMath math="\tau(x) = x" /> であり、<InlineMath math="\sigma(x) \in A" /> も <InlineMath math="B" /> に属さないので <InlineMath math="\tau(\sigma(x)) = \sigma(x)" /> である。よって <InlineMath math="\sigma\tau(x) = \sigma(x) = \tau\sigma(x)" /> である。</p>
                <p className="mt-2">(ii) <InlineMath math="x \in B" /> のとき：(i) と同様に <InlineMath math="\sigma\tau(x) = \tau(x) = \tau\sigma(x)" /> である。</p>
                <p className="mt-2">(iii) <InlineMath math="x \notin A \cup B" /> のとき：<InlineMath math="\sigma\tau(x) = x = \tau\sigma(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                次の定理は、任意の置換が互いに素な巡回置換に分解できることを主張します。これは整数の素因数分解に相当する、置換の基本的な表示です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (巡回置換分解)">
                <p>任意の置換 <InlineMath math="\sigma \in S_n" /> は、互いに素な巡回置換の積</p>
                <BlockMath math="\sigma = c_1 c_2 \cdots c_r" />
                <p className="mt-2">に表される。この表し方は、長さ <InlineMath math="1" /> の因子を除けば因子の順序を除いて一意である。これを <InlineMath math="\sigma" /> の<b>巡回置換分解（cycle decomposition）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：文字 <InlineMath math="i, j" /> について、<InlineMath math="j = \sigma^k(i)" /> となる整数 <InlineMath math="k" /> があるとき <InlineMath math="i \sim j" /> と定める。<InlineMath math="k = 0" />、<InlineMath math="-k" />、<InlineMath math="k + l" /> を考えると、<InlineMath math="\sim" /> は反射律・対称律・推移律をみたす同値関係である。</p>
                <p className="mt-2">文字 <InlineMath math="i" /> の同値類を調べる。<InlineMath math="n + 1" /> 個の文字 <InlineMath math="i, \sigma(i), \ldots, \sigma^n(i)" /> のうち二つは等しいので、<InlineMath math="\sigma^a(i) = \sigma^b(i)" />（<InlineMath math="a < b" />）となり、<InlineMath math="\sigma^{b-a}(i) = i" /> である。<InlineMath math="\sigma^m(i) = i" /> となる最小の正の整数を <InlineMath math="m" /> とすると、<InlineMath math="i, \sigma(i), \ldots, \sigma^{m-1}(i)" /> は相異なり（等しいものがあれば <InlineMath math="m" /> の最小性に反する）、任意の <InlineMath math="k" /> について <InlineMath math="\sigma^k(i)" /> は <InlineMath math="k" /> を <InlineMath math="m" /> で割った余り <InlineMath math="q" /> による <InlineMath math="\sigma^q(i)" /> に等しい。よって <InlineMath math="i" /> の同値類は</p>
                <BlockMath math="\{i, \sigma(i), \ldots, \sigma^{m-1}(i)\}" />
                <p className="mt-2">であり、<InlineMath math="\sigma" /> はこの上で巡回置換 <InlineMath math="(i\ \sigma(i)\ \cdots\ \sigma^{m-1}(i))" /> として働く。</p>
                <p className="mt-2">二つ以上の文字を含む同値類を <InlineMath math="O_1, \ldots, O_r" /> とし、それぞれから作った巡回置換を <InlineMath math="c_1, \ldots, c_r" /> とする。同値類は交わらないので、<InlineMath math="c_j" /> は互いに素である。<InlineMath math="x \in O_j" /> なら <InlineMath math="c_j(x) = \sigma(x)" /> であり、他の因子は <InlineMath math="x" /> と <InlineMath math="\sigma(x) \in O_j" /> を動かさないので <InlineMath math="c_1 \cdots c_r(x) = \sigma(x)" /> である。どの <InlineMath math="O_j" /> にも属さない <InlineMath math="x" /> は <InlineMath math="\sigma" /> でも <InlineMath math="c_1 \cdots c_r" /> でも動かない。よって <InlineMath math="\sigma = c_1 \cdots c_r" /> である。</p>
                <p className="mt-2">一意性：<InlineMath math="\sigma = d_1 \cdots d_s" /> を、長さ <InlineMath math="2" /> 以上の互いに素な巡回置換への分解とする。<InlineMath math="d_j" /> が動かす文字 <InlineMath math="x" /> について、他の因子は <InlineMath math="x" /> を含む <InlineMath math="d_j" /> の台を動かさないので、すべての <InlineMath math="k" /> で <InlineMath math="\sigma^k(x) = d_j^k(x)" /> である。よって <InlineMath math="d_j = (x\ \sigma(x)\ \cdots)" /> は <InlineMath math="x" /> の同値類から作った巡回置換に等しく、各因子は <InlineMath math="\sigma" /> から決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                巡回置換分解がわかると、置換の位数がすぐに求まります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (置換の位数)">
                <p>置換 <InlineMath math="\sigma" /> の巡回置換分解に現れる巡回置換の長さを <InlineMath math="k_1, \ldots, k_r" /> とすると</p>
                <BlockMath math="\mathrm{ord}(\sigma) = \mathrm{lcm}(k_1, \ldots, k_r)" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さ <InlineMath math="k" /> の巡回置換 <InlineMath math="c = (a_1\ \cdots\ a_k)" /> について、<InlineMath math="c^m(a_1) = a_1" /> となるのは <InlineMath math="k \mid m" /> のときに限り、<InlineMath math="c^k" /> はすべての <InlineMath math="a_i" /> を固定する。よって <InlineMath math="\mathrm{ord}(c) = k" /> である。</p>
                <p className="mt-2"><InlineMath math="\sigma = c_1 \cdots c_r" /> の因子は互いに可換なので（Proposition 7.1-1）、並べ替えて</p>
                <BlockMath math="\sigma^m = c_1^m c_2^m \cdots c_r^m" />
                <p className="mt-2">である。<InlineMath math="c_j^m" /> は <InlineMath math="c_j" /> の台の中だけで文字を動かし、台どうしは交わらないので、<InlineMath math="\sigma^m = e" /> はすべての <InlineMath math="j" /> で <InlineMath math="c_j^m = e" />、すなわち <InlineMath math="k_j \mid m" /> であることと同値である。Proposition 2.3-1 より <InlineMath math="\mathrm{ord}(\sigma)" /> は、すべての <InlineMath math="k_j" /> で割り切れる最小の正の整数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                2 行記法で与えられた置換を分解してみます。
            </p>

            <ContentBox type="example" title="Example 7.1-2 (巡回置換分解と位数の計算)">
                <BlockMath math="\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\ 3 & 5 & 4 & 1 & 2 \end{pmatrix}" />
                <p className="mt-2">とする。<InlineMath math="1" /> から出発すると <InlineMath math="1 \mapsto 3 \mapsto 4 \mapsto 1" />、残りの <InlineMath math="2" /> から出発すると <InlineMath math="2 \mapsto 5 \mapsto 2" /> なので</p>
                <BlockMath math="\sigma = (1\,3\,4)(2\,5)" />
                <p className="mt-2">である。Proposition 7.1-2 より <InlineMath math="\mathrm{ord}(\sigma) = \mathrm{lcm}(3, 2) = 6" /> である。実際、<InlineMath math="\sigma^2 = (1\,4\,3)" />、<InlineMath math="\sigma^3 = (2\,5)" /> はどちらも <InlineMath math="e" /> でない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">互換と置換の符号</h2>

            <p>
                巡回置換はさらに互換の積に分解できます。したがって、任意の置換は互換の積で表されます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-3 (互換による表示)">
                <p>相異なる文字 <InlineMath math="a_1, \ldots, a_k" />（<InlineMath math="k \geq 2" />）について</p>
                <BlockMath math="(a_1\ a_2\ \cdots\ a_k) = (a_1\ a_k)(a_1\ a_{k-1}) \cdots (a_1\ a_2)" />
                <p className="mt-2">が成り立つ。とくに <InlineMath math="n \geq 2" /> のとき、<InlineMath math="S_n" /> の任意の置換は互換の積で表される。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k = 2" /> では両辺が等しい。<InlineMath math="k \geq 3" /> とし、<InlineMath math="(a_1\ a_k)(a_1\ \cdots\ a_{k-1})" /> を計算する。右の因子を先に施すと、<InlineMath math="i \leq k - 2" /> について <InlineMath math="a_i \mapsto a_{i+1} \mapsto a_{i+1}" />、また <InlineMath math="a_{k-1} \mapsto a_1 \mapsto a_k" />、<InlineMath math="a_k \mapsto a_k \mapsto a_1" /> であり、他の文字は動かない。よって</p>
                <BlockMath math="(a_1\ a_2\ \cdots\ a_k) = (a_1\ a_k)(a_1\ a_2\ \cdots\ a_{k-1})" />
                <p className="mt-2">であり、帰納法の仮定から主張の等式が得られる。</p>
                <p className="mt-2">任意の置換は、Theorem 7.1-1 より巡回置換の積なので互換の積で表される。単位元は <InlineMath math="e = (1\,2)(1\,2)" /> と表せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                互換の積への表し方は一通りではありません。たとえば <InlineMath math="(1\,2\,3) = (1\,3)(1\,2) = (2\,3)(1\,3)" /> です。しかし、現れる互換の個数の偶奇は表し方によらずに決まります。これを示すために、置換の符号を定義します。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 (置換の符号)">
                <p><InlineMath math="\sigma \in S_n" /> について</p>
                <BlockMath math="\mathrm{sgn}(\sigma) = \prod_{1 \leq i < j \leq n} \frac{\sigma(j) - \sigma(i)}{j - i}" />
                <p className="mt-2">を <InlineMath math="\sigma" /> の<b>符号（sign、signature）</b>という。記号 <InlineMath math="\mathrm{sgn}(\sigma)" /> のほか <InlineMath math="\varepsilon(\sigma)" /> も使われる。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.1-3 (<InlineMath math="S_3" /> での符号の計算)</span>}>
                <p>(1) <InlineMath math="\sigma = (1\,2)" /> では <InlineMath math="\sigma(1) = 2" />、<InlineMath math="\sigma(2) = 1" />、<InlineMath math="\sigma(3) = 3" /> なので、組 <InlineMath math="(i, j) = (1, 2), (1, 3), (2, 3)" /> について</p>
                <BlockMath math="\begin{aligned} \mathrm{sgn}((1\,2)) &= \frac{1 - 2}{1} \cdot \frac{3 - 2}{2} \cdot \frac{3 - 1}{1} \\ &= (-1) \cdot \frac{1}{2} \cdot 2 = -1 \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) <InlineMath math="\sigma = (1\,2\,3)" /> では <InlineMath math="\sigma(1) = 2" />、<InlineMath math="\sigma(2) = 3" />、<InlineMath math="\sigma(3) = 1" /> なので</p>
                <BlockMath math="\begin{aligned} \mathrm{sgn}((1\,2\,3)) &= \frac{3 - 2}{1} \cdot \frac{1 - 2}{2} \cdot \frac{1 - 3}{1} \\ &= 1 \cdot \left(-\frac{1}{2}\right) \cdot (-2) = 1 \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                例ではどちらも値が <InlineMath math="\pm 1" /> になりました。一般に、符号は <InlineMath math="\pm 1" /> の値をとる準同型です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (符号は準同型)">
                <p><InlineMath math="\mathrm{sgn}" /> は <InlineMath math="\{\pm 1\}" /> に値をとり、</p>
                <BlockMath math="\mathrm{sgn}(\sigma\tau) = \mathrm{sgn}(\sigma)\,\mathrm{sgn}(\tau) \qquad (\sigma, \tau \in S_n)" />
                <p className="mt-2">をみたす。すなわち <InlineMath math="\mathrm{sgn} : S_n \to \{\pm 1\}" /> は準同型である。さらに、互換の符号は <InlineMath math="-1" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>因子 <InlineMath math="\frac{\sigma(j) - \sigma(i)}{j - i}" /> は <InlineMath math="i" /> と <InlineMath math="j" /> を入れ替えても変わらないので、積は 2 元集合 <InlineMath math="\{i, j\}" /> 全体にわたる積と考えてよい。</p>
                <p className="mt-2">値が <InlineMath math="\pm 1" /> であること：<InlineMath math="\{i, j\}" /> が 2 元集合全体を動くとき、<InlineMath math="\sigma" /> が全単射なので <InlineMath math="\{\sigma(i), \sigma(j)\}" /> も 2 元集合全体をちょうど一度ずつ動く。よって分子の絶対値の積は分母の積に等しく、<InlineMath math="|\mathrm{sgn}(\sigma)| = 1" /> である。</p>
                <p className="mt-2">準同型であること：<InlineMath math="\tau(i) \neq \tau(j)" /> なので</p>
                <BlockMath math="\begin{aligned} \mathrm{sgn}(\sigma\tau) &= \prod_{\{i, j\}} \frac{\sigma(\tau(j)) - \sigma(\tau(i))}{\tau(j) - \tau(i)} \\ &\qquad \cdot \prod_{\{i, j\}} \frac{\tau(j) - \tau(i)}{j - i} \end{aligned}" />
                <p className="mt-2">と書ける。右の積は <InlineMath math="\mathrm{sgn}(\tau)" /> である。左の積では <InlineMath math="\{k, l\} = \{\tau(i), \tau(j)\}" /> が 2 元集合全体を一度ずつ動くので、左の積は <InlineMath math="\mathrm{sgn}(\sigma)" /> に等しい。</p>
                <p className="mt-2">互換の符号：<InlineMath math="(1\,2)" /> では、組 <InlineMath math="(1, 2)" /> の因子が <InlineMath math="-1" /> である。<InlineMath math="j \geq 3" /> について組 <InlineMath math="(1, j)" />、<InlineMath math="(2, j)" /> の因子は <InlineMath math="\frac{j - 2}{j - 1}" />、<InlineMath math="\frac{j - 1}{j - 2}" /> で積は <InlineMath math="1" />、<InlineMath math="3 \leq i < j" /> の組の因子は <InlineMath math="1" /> である。よって <InlineMath math="\mathrm{sgn}((1\,2)) = -1" /> である。一般の互換 <InlineMath math="(a\ b)" /> については、<InlineMath math="\pi(1) = a" />、<InlineMath math="\pi(2) = b" /> となる <InlineMath math="\pi \in S_n" /> をとると、<InlineMath math="\pi(1\,2)\pi^{-1}" /> は <InlineMath math="a \mapsto b" />、<InlineMath math="b \mapsto a" /> で他の文字を固定するので <InlineMath math="(a\ b)" /> に等しい。<InlineMath math="\{\pm 1\}" /> は可換なので</p>
                <BlockMath math="\begin{aligned} \mathrm{sgn}((a\ b)) &= \mathrm{sgn}(\pi)\,\mathrm{sgn}((1\,2))\,\mathrm{sgn}(\pi)^{-1} \\ &= -1 \end{aligned}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理から、互換の個数の偶奇について次の系が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 7.1-1 (互換の個数の偶奇)">
                <p>置換 <InlineMath math="\sigma" /> が <InlineMath math="m" /> 個の互換の積で表されるなら <InlineMath math="\mathrm{sgn}(\sigma) = (-1)^m" /> である。したがって、<InlineMath math="\sigma" /> を互換の積で表すときの個数の偶奇は表し方によらない。また、長さ <InlineMath math="k" /> の巡回置換の符号は <InlineMath math="(-1)^{k-1}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.1-2 より、互換 <InlineMath math="m" /> 個の積の符号は <InlineMath math="(-1)^m" /> である。二通りの表し方の個数を <InlineMath math="m, m'" /> とすると <InlineMath math="(-1)^m = \mathrm{sgn}(\sigma) = (-1)^{m'}" /> なので、<InlineMath math="m" /> と <InlineMath math="m'" /> の偶奇は一致する。長さ <InlineMath math="k" /> の巡回置換は Proposition 7.1-3 より <InlineMath math="k - 1" /> 個の互換の積である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                符号によって、置換は二種類に分かれます。系を使うと、どちらに属するかは巡回置換分解から直ちに判定できます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-3 (偶置換と奇置換)">
                <p><InlineMath math="\mathrm{sgn}(\sigma) = 1" /> となる置換を<b>偶置換（even permutation）</b>、<InlineMath math="\mathrm{sgn}(\sigma) = -1" /> となる置換を<b>奇置換（odd permutation）</b>という。Corollary 7.1-1 より、偶置換は偶数個の互換の積、奇置換は奇数個の互換の積で表される置換である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (偶置換と奇置換の判定)">
                <p>(1) <InlineMath math="(1\,2\,3\,4)" /> は長さ <InlineMath math="4" /> なので符号は <InlineMath math="(-1)^3 = -1" /> であり、奇置換である。</p>
                <p className="mt-2">(2) <InlineMath math="(1\,2\,3)(4\,5)" /> の符号は <InlineMath math="(-1)^2 \cdot (-1)^1 = -1" /> であり、奇置換である。</p>
                <p className="mt-2">(3) <InlineMath math="(1\,2)(3\,4)" /> の符号は <InlineMath math="(-1) \cdot (-1) = 1" /> であり、偶置換である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共役類と巡回型</h2>

            <p>
                §4.1 で、元の共役を定義しました。共役という関係で群を分割すると、群の構造がよく見えるようになります。
            </p>

            <ContentBox type="definition" title="Definition 7.1-4 (共役類と巡回型)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a" /> に共役な元全体</p>
                <BlockMath math="\{gag^{-1} \mid g \in G\}" />
                <p className="mt-2">を <InlineMath math="a" /> の<b>共役類（conjugacy class）</b>という。「共役である」は同値関係（<InlineMath math="e" />、<InlineMath math="g^{-1}" />、積 <InlineMath math="hg" /> を考えればよい）なので、<InlineMath math="G" /> は共役類に分割される。また、置換 <InlineMath math="\sigma \in S_n" /> の巡回置換分解に現れる長さの組を、長さ <InlineMath math="1" /> の因子（固定される文字）も含めて並べたもの（合計は <InlineMath math="n" />）を、<InlineMath math="\sigma" /> の<b>巡回型（cycle type）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.1-5 (<InlineMath math="S_3" /> の共役類)</span>}>
                <p><InlineMath math="S_3" /> の共役類は次の 3 個である。</p>
                <BlockMath math="\begin{aligned} &\{e\}, \quad \{(1\,2), (1\,3), (2\,3)\}, \\ &\{(1\,2\,3), (1\,3\,2)\} \end{aligned}" />
                <p className="mt-2">たとえば <InlineMath math="(1\,2\,3)(1\,2)(1\,2\,3)^{-1} = (2\,3)" />、<InlineMath math="(1\,2)(1\,2\,3)(1\,2)^{-1} = (1\,3\,2)" /> である。共役な元は位数が等しいので、互換と 3-巡回置換が同じ共役類に入ることはない。巡回型はそれぞれ <InlineMath math="(1, 1, 1)" />、<InlineMath math="(2, 1)" />、<InlineMath math="(3)" /> である。</p>

            </ContentBox>

            <p>
                <InlineMath math="S_3" /> では、共役類と巡回型がちょうど対応していました。このことの鍵は、共役が「文字の名前の付け替え」として働くことにあります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-4 (巡回置換の共役)">
                <p><InlineMath math="\sigma \in S_n" /> と巡回置換 <InlineMath math="(a_1\ \cdots\ a_k)" /> について</p>
                <BlockMath math="\sigma\,(a_1\ a_2\ \cdots\ a_k)\,\sigma^{-1} = (\sigma(a_1)\ \sigma(a_2)\ \cdots\ \sigma(a_k))" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c = (a_1\ \cdots\ a_k)" /> とおき、添字は <InlineMath math="k" /> を法として考える。<InlineMath math="\sigma(a_i)" /> に左辺を施すと <InlineMath math="\sigma c \sigma^{-1}(\sigma(a_i)) = \sigma(c(a_i)) = \sigma(a_{i+1})" /> である。<InlineMath math="\{\sigma(a_1), \ldots, \sigma(a_k)\}" /> に属さない <InlineMath math="x" /> については、<InlineMath math="\sigma^{-1}(x)" /> は <InlineMath math="\{a_1, \ldots, a_k\}" /> に属さないので <InlineMath math="c" /> で固定され、左辺は <InlineMath math="x" /> を固定する。これは右辺の巡回置換の作用と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題から、<InlineMath math="S_n" /> の共役類が巡回型で完全に決まることがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-3 (共役と巡回型)">
                <p><InlineMath math="S_n" /> の二つの置換が共役であるための必要十分条件は、巡回型が等しいことである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：<InlineMath math="\sigma = c_1 \cdots c_r" /> を、長さ <InlineMath math="1" /> の因子も含めた巡回置換分解とする。<InlineMath math="\pi \in S_n" /> について</p>
                <BlockMath math="\pi\sigma\pi^{-1} = (\pi c_1 \pi^{-1})(\pi c_2 \pi^{-1}) \cdots (\pi c_r \pi^{-1})" />
                <p className="mt-2">であり、Proposition 7.1-4 より各 <InlineMath math="\pi c_j \pi^{-1}" /> は <InlineMath math="c_j" /> と同じ長さの巡回置換で、台は <InlineMath math="\pi" /> で写した集合なので互いに交わらない。よって <InlineMath math="\pi\sigma\pi^{-1}" /> の巡回型は <InlineMath math="\sigma" /> と等しい。</p>
                <p className="mt-2">十分性：<InlineMath math="\sigma = c_1 \cdots c_r" />、<InlineMath math="\tau = d_1 \cdots d_r" /> を、長さ <InlineMath math="1" /> の因子も含めた巡回置換分解とし、<InlineMath math="c_j" /> と <InlineMath math="d_j" /> の長さが等しくなるように並べる。<InlineMath math="c_1, \ldots, c_r" /> の文字を順に書き並べた列と、<InlineMath math="d_1, \ldots, d_r" /> の文字を順に書き並べた列は、どちらも <InlineMath math="1, \ldots, n" /> をちょうど一度ずつ含む。前者の各位置の文字を後者の同じ位置の文字に写す写像を <InlineMath math="\pi" /> とすると、<InlineMath math="\pi" /> は全単射であり、Proposition 7.1-4 より <InlineMath math="\pi c_j \pi^{-1} = d_j" /> である。よって <InlineMath math="\pi\sigma\pi^{-1} = \tau" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理を使って、<InlineMath math="S_4" /> の共役類を数えます。
            </p>

            <ContentBox type="example" title={<span>Example 7.1-6 (<InlineMath math="S_4" /> の共役類)</span>}>
                <p><InlineMath math="S_4" /> の巡回型は <InlineMath math="4" /> の分割に対応し、各共役類の大きさは次のとおりである。</p>
                <p className="mt-2">(1) <InlineMath math="(1, 1, 1, 1)" />：単位元のみで <InlineMath math="1" /> 個。</p>
                <p className="mt-2">(2) <InlineMath math="(2, 1, 1)" />：互換で、2 文字の選び方 <InlineMath math="\binom{4}{2} = 6" /> 個。</p>
                <p className="mt-2">(3) <InlineMath math="(2, 2)" />：<InlineMath math="(1\,2)(3\,4)" />、<InlineMath math="(1\,3)(2\,4)" />、<InlineMath math="(1\,4)(2\,3)" /> の <InlineMath math="3" /> 個。</p>
                <p className="mt-2">(4) <InlineMath math="(3, 1)" />：3-巡回置換で、3 文字の選び方 <InlineMath math="4" /> 通りと巡回の向き <InlineMath math="2" /> 通りから <InlineMath math="8" /> 個。</p>
                <p className="mt-2">(5) <InlineMath math="(4)" />：4-巡回置換で、<InlineMath math="(1\ a\ b\ c)" /> と書いたときの <InlineMath math="a, b, c" /> の並べ方 <InlineMath math="3! = 6" /> 個。</p>
                <p className="mt-2">合計は <InlineMath math="1 + 6 + 3 + 8 + 6 = 24 = |S_4|" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="S_3" /> の乗積表</h2>

            <p>
                最後に、これまでくり返し使ってきた <InlineMath math="S_3" /> の演算をまとめて表にします。
            </p>

            <ContentBox type="example" title={<span>Example 7.1-7 (<InlineMath math="S_3" /> の乗積表)</span>}>
                <p><InlineMath math="\rho = (1\,2\,3)" />、<InlineMath math="\tau_1 = (1\,2)" />、<InlineMath math="\tau_2 = (1\,3)" />、<InlineMath math="\tau_3 = (2\,3)" /> とおく。行 <InlineMath math="x" />、列 <InlineMath math="y" /> の位置に積 <InlineMath math="xy" />（<InlineMath math="y" /> を先に施す）を書くと、乗積表は次のようになる。</p>
                <BlockMath math="\begin{array}{c|cccccc} & e & \rho & \rho^2 & \tau_1 & \tau_2 & \tau_3 \\ \hline e & e & \rho & \rho^2 & \tau_1 & \tau_2 & \tau_3 \\ \rho & \rho & \rho^2 & e & \tau_2 & \tau_3 & \tau_1 \\ \rho^2 & \rho^2 & e & \rho & \tau_3 & \tau_1 & \tau_2 \\ \tau_1 & \tau_1 & \tau_3 & \tau_2 & e & \rho^2 & \rho \\ \tau_2 & \tau_2 & \tau_1 & \tau_3 & \rho & e & \rho^2 \\ \tau_3 & \tau_3 & \tau_2 & \tau_1 & \rho^2 & \rho & e \end{array}" />
                <p className="mt-2">たとえば <InlineMath math="\rho\tau_1 = (1\,2\,3)(1\,2) = (1\,3) = \tau_2" />、<InlineMath math="\tau_1\rho = (1\,2)(1\,2\,3) = (2\,3) = \tau_3" /> である。表を <InlineMath math="3 \times 3" /> の四つの区画に分けると、左上と右下の区画には <InlineMath math="N = \langle \rho \rangle = \{e, \rho, \rho^2\}" /> の元だけが、右上と左下の区画には剰余類 <InlineMath math="\tau_1 N = \{\tau_1, \tau_2, \tau_3\}" /> の元だけが現れる。これは商群 <InlineMath math="S_3/N" /> が位数 <InlineMath math="2" /> の群であること（Example 4.2-3）を表の上で見たものである。</p>

            </ContentBox>

            <p>
                置換と互換の関係は、身近な遊びの中にも現れます。
            </p>

            <ContentBox type="remark" title="あみだくじと互換">
                <p>あみだくじの横線 1 本は、隣り合う 2 本の縦線の行き先を入れ替える互換 <InlineMath math="(i\ i{+}1)" /> にあたり、あみだくじ全体は横線に対応する互換の積になります。Proposition 7.1-3 の証明を少し工夫すると、任意の互換が隣り合う互換の積で表せることもわかり、どんな並べ替えもあみだくじで実現できることになります。さらに Corollary 7.1-1 より、同じ並べ替えを実現するあみだくじの横線の本数の偶奇は、作り方によらず一定です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「対称群<InlineMath math="S_n" />」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「交代群<InlineMath math="A_n" />」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>任意の置換は互いに素な巡回置換の積に一意に分解でき、その位数は巡回置換の長さの最小公倍数である。</li>
                    <li>任意の置換は互換の積で表され、符号 <InlineMath math="\mathrm{sgn} : S_n \to \{\pm 1\}" /> は準同型で、互換の符号は <InlineMath math="-1" />、長さ <InlineMath math="k" /> の巡回置換の符号は <InlineMath math="(-1)^{k-1}" /> である。</li>
                    <li>符号が <InlineMath math="1" /> の置換を偶置換、<InlineMath math="-1" /> の置換を奇置換という。互換の個数の偶奇は表し方によらない。</li>
                    <li><InlineMath math="\sigma (a_1\ \cdots\ a_k) \sigma^{-1} = (\sigma(a_1)\ \cdots\ \sigma(a_k))" /> であり、<InlineMath math="S_n" /> の共役類は巡回型で決まる。<InlineMath math="S_4" /> の共役類の大きさは <InlineMath math="1, 6, 3, 8, 6" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
