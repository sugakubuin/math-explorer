import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9e } from '../figures/Figures';

export default function Subdifferential() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">凸関数は、必ずしも微分可能ではありません。たとえば <InlineMath math="|x|" /> は、原点で折れ曲がっていて、接線が 1 本に定まりません。しかし、原点では、グラフの下側から支える直線が、傾き <InlineMath math="-1" /> から <InlineMath math="1" /> までの、無数に存在します。このような、グラフを下から支える超平面の傾きが、劣勾配です。</p>

            <p className="leading-relaxed">この節では、劣勾配と劣微分を定義し、微分可能な関数では、勾配ただ 1 つになることを示します。次に、有限な値をとる凸関数には、各点で劣勾配が存在することを証明します。その証明には、点と閉凸集合を超平面で分離する定理を使うので、それを先に証明します。最後に、劣微分の計算規則を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">劣勾配と劣微分</h2>

            <p className="leading-relaxed">Theorem 5.2-2 の一階の条件は、微分可能な凸関数で、接平面がグラフの下にあることを述べていました。この不等式の形を、微分できない場合に拡張します。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (劣勾配と劣微分)">
                <p>凸関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> と点 <InlineMath math="x" /> に対し、すべての <InlineMath math="y" /> で次を満たす <InlineMath math="g \in \mathbb{R}^n" /> を、<InlineMath math="x" /> における <InlineMath math="f" /> の<b>劣勾配</b>（subgradient）という。</p>
                <BlockMath math="f(y) \ge f(x) + g^{\top} (y - x)" />
                <p><InlineMath math="x" /> における劣勾配全体の集合を、<InlineMath math="f" /> の <InlineMath math="x" /> における<b>劣微分</b>（subdifferential）といい、<InlineMath math="\partial f(x)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (絶対値関数の劣微分)">
                <p><InlineMath math="f(x) = |x|" /> について、<InlineMath math="x > 0" /> では、劣勾配は <InlineMath math="g = 1" /> だけで、<InlineMath math="x < 0" /> では <InlineMath math="g = -1" /> だけである。<InlineMath math="x = 0" /> では、<InlineMath math="g" /> が劣勾配であるとは、すべての <InlineMath math="y" /> で <InlineMath math="|y| \ge g y" /> が成り立つことで、<InlineMath math="y = \pm 1" /> から <InlineMath math="-1 \le g \le 1" /> が必要で、これは十分でもある。したがって、次のとおりである。</p>
                <BlockMath math="\partial f(x) = \begin{cases} \{1\} & (x > 0) \\ [-1, 1] & (x = 0) \\ \{-1\} & (x < 0) \end{cases}" />
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>絶対値関数 <InlineMath math="f(x) = |x|" /> の原点での劣勾配。傾き <InlineMath math="g \in [-1, 1]" /> の直線は、すべて、グラフの下側にある。</>}>
                <FigA9e />
            </Figure>

            <p className="leading-relaxed">微分可能な点では、劣勾配は、勾配ただ 1 つです。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (微分可能な点での劣微分)">
                <p>凸関数 <InlineMath math="f" /> が点 <InlineMath math="x" /> で微分可能ならば、次が成り立つ。</p>
                <BlockMath math="\partial f(x) = \{ \nabla f(x) \}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-2 により、<InlineMath math="\nabla f(x) \in \partial f(x)" /> である。逆に、<InlineMath math="g \in \partial f(x)" /> とすると、任意の <InlineMath math="d" /> と <InlineMath math="t > 0" /> で <InlineMath math="f(x + t d) - f(x) \ge t g^{\top} d" /> である。<InlineMath math="t" /> で割って <InlineMath math="t \to 0+" /> とすると、<InlineMath math="\nabla f(x)^{\top} d \ge g^{\top} d" /> を得る。<InlineMath math="d" /> を <InlineMath math="-d" /> にとり替えれば逆向きの不等式も得るので、すべての <InlineMath math="d" /> で <InlineMath math="(\nabla f(x) - g)^{\top} d = 0" /> で、<InlineMath math="g = \nabla f(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">劣勾配の存在</h2>

            <p className="leading-relaxed">凸関数が、すべての点で劣勾配をもつことを示します。その証明に使う、閉凸集合の外にある点を、超平面で分離する定理を、先に証明します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (点と閉凸集合の分離)">
                <p><InlineMath math="C \subseteq \mathbb{R}^n" /> を空でない閉凸集合、<InlineMath math="z \notin C" /> とする。このとき、ある <InlineMath math="a \in \mathbb{R}^n" /> で、すべての <InlineMath math="y \in C" /> について次が成り立つ。</p>
                <BlockMath math="a^{\top} y > a^{\top} z" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="C" /> の点で、<InlineMath math="z" /> に最も近いものが存在する。実際、<InlineMath math="C" /> の 1 点 <InlineMath math="y_0" /> をとり、<InlineMath math="C \cap \{ y \mid \|y - z\| \le \|y_0 - z\| \}" /> は空でない有界閉集合で、連続関数 <InlineMath math="y \mapsto \|y - z\|" /> は、そこで最小値をとる。これを <InlineMath math="p" /> とする。</p>
                <p className="mt-2">任意の <InlineMath math="y \in C" /> と <InlineMath math="t \in (0, 1]" /> に対し、<InlineMath math="p + t (y - p) \in C" /> なので、<InlineMath math="\|p + t(y - p) - z\|^2 \ge \|p - z\|^2" /> である。これを展開して整理すると、次を得る。</p>
                <BlockMath math="2 t \, (p - z)^{\top} (y - p) + t^2 \|y - p\|^2 \ge 0" />
                <p className="mt-2"><InlineMath math="t" /> で割って <InlineMath math="t \to 0+" /> とすると、<InlineMath math="(p - z)^{\top} (y - p) \ge 0" /> を得る。<InlineMath math="a = p - z \ne 0" /> とおくと、<InlineMath math="a^{\top} y \ge a^{\top} p = a^{\top} z + \|a\|^2 > a^{\top} z" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">もう 1 つ、有限な値をとる凸関数が連続であることを示しておきます。エピグラフが閉集合になるために必要です。</p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (凸関数の連続性)">
                <p>凸関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> は、連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="x_0" /> と <InlineMath math="r > 0" /> をとり、立方体 <InlineMath math="Q = \{ x \mid \|x - x_0\|_{\infty} \le r \}" /> の <InlineMath math="2^n" /> 個の頂点での <InlineMath math="f" /> の最大値を <InlineMath math="M" /> とする。<InlineMath math="Q" /> の点は、頂点の凸結合なので、凸性の不等式を繰り返し使って（Proposition 5.1-1 (1) の証明と同様の帰納法で）、<InlineMath math="Q" /> 上で <InlineMath math="f \le M" /> である。</p>
                <p className="mt-2"><InlineMath math="x = x_0 + h" />、<InlineMath math="0 < \|h\|_{\infty} \le r" /> に対し、<InlineMath math="t = \|h\|_{\infty} / r \in (0, 1]" /> とする。<InlineMath math="x = (1 - t) x_0 + t (x_0 + h / t)" /> で、<InlineMath math="x_0 + h/t \in Q" /> なので、<InlineMath math="f(x) \le (1 - t) f(x_0) + t M" />、すなわち <InlineMath math="f(x) - f(x_0) \le t (M - f(x_0))" /> である。また、<InlineMath math="x_0 = \tfrac{1}{1 + t} x + \tfrac{t}{1 + t} (x_0 - h/t)" /> から、<InlineMath math="f(x_0) \le \tfrac{1}{1 + t} f(x) + \tfrac{t}{1 + t} M" /> で、<InlineMath math="f(x) - f(x_0) \ge - t (M - f(x_0))" /> である。したがって、<InlineMath math="|f(x) - f(x_0)| \le t (M - f(x_0)) \to 0" /> である（<InlineMath math="h \to 0" /> のとき）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この 2 つを使って、劣勾配の存在を証明します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (劣勾配の存在)">
                <p>凸関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> と、任意の点 <InlineMath math="x" /> に対し、劣微分 <InlineMath math="\partial f(x)" /> は、空でない閉凸集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉凸集合であることは、劣勾配の定義が <InlineMath math="g" /> についての（各 <InlineMath math="y" /> ごとの）1 次不等式なので、それらの共通部分として従う。空でないことを示す。</p>
                <p className="mt-2">Lemma 5.3-1 により <InlineMath math="f" /> は連続なので、<InlineMath math="\operatorname{epi} f" /> は閉集合で、Proposition 5.1-2 により凸である。<InlineMath math="z_k = (x, f(x) - 1/k)" /> は <InlineMath math="\operatorname{epi} f" /> に属さないので、Theorem 5.3-1 により、<InlineMath math="\|(g_k, \tau_k)\| = 1" /> となる <InlineMath math="(g_k, \tau_k)" /> で、すべての <InlineMath math="(y, s) \in \operatorname{epi} f" /> について、次が成り立つものがある。</p>
                <BlockMath math="g_k^{\top} x + \tau_k (f(x) - 1/k) < g_k^{\top} y + \tau_k s" />
                <p className="mt-2">単位球面はコンパクトなので、部分列をとって <InlineMath math="(g_k, \tau_k) \to (g, \tau)" />（<InlineMath math="\|(g, \tau)\| = 1" />）とでき、極限で次を得る。</p>
                <BlockMath math="g^{\top} x + \tau f(x) \le g^{\top} y + \tau s \quad ((y, s) \in \operatorname{epi} f)" />
                <p className="mt-2"><InlineMath math="s" /> を限りなく大きくとれるので、<InlineMath math="\tau \ge 0" /> である。もし <InlineMath math="\tau = 0" /> ならば、<InlineMath math="g^{\top} x \le g^{\top} y" /> がすべての <InlineMath math="y" /> で成り立つので、<InlineMath math="y = x - g" /> として <InlineMath math="g = 0" /> となり、<InlineMath math="\|(g, \tau)\| = 1" /> に反する。したがって <InlineMath math="\tau > 0" /> で、<InlineMath math="s = f(y)" /> として <InlineMath math="\tau" /> で割ると、<InlineMath math="f(y) \ge f(x) + (-g / \tau)^{\top} (y - x)" /> を得る。すなわち、<InlineMath math="-g / \tau \in \partial f(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1 ノルム <InlineMath math="\|x\|_1" /> は、各成分の絶対値の和で、成分ごとに独立なので、劣微分は、成分ごとの劣微分の直積になります。</p>

            <ContentBox type="example" title="Example 5.3-2 (1 ノルムの劣微分)">
                <p><InlineMath math="f(x) = \|x\|_1" /> について、<InlineMath math="g \in \partial f(x)" /> であることは、すべての <InlineMath math="y" /> で <InlineMath math="\displaystyle\sum_i (|y_i| - |x_i| - g_i (y_i - x_i)) \ge 0" /> が成り立つことである。<InlineMath math="y" /> の第 <InlineMath math="i" /> 成分だけを変えれば、各項が 0 以上であることが必要で、逆に各項が 0 以上ならば成り立つ。したがって、Example 5.3-1 により、<InlineMath math="g_i = \operatorname{sign}(x_i)" />（<InlineMath math="x_i \ne 0" />）、<InlineMath math="g_i \in [-1, 1]" />（<InlineMath math="x_i = 0" />）である。たとえば <InlineMath math="x = (2, 0)" /> では、<InlineMath math="\partial f(x) = \{1\} \times [-1, 1]" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">劣微分の計算規則</h2>

            <p className="leading-relaxed">劣微分は、微分と同様の計算規則をもちます。ここでは、後で使う、2 つの包含関係を示します。</p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (劣微分の計算規則)">
                <p><InlineMath math="f_1, f_2, \ldots, f_k : \mathbb{R}^n \to \mathbb{R}" /> を凸関数とする。</p>
                <p>(1) <InlineMath math="\partial f_1(x) + \partial f_2(x) \subseteq \partial (f_1 + f_2)(x)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f = \max \{ f_1, \ldots, f_k \}" /> とし、<InlineMath math="f_i(x) = f(x)" /> となる <InlineMath math="i" /> を、<InlineMath math="x" /> での<b>有効な</b>添字という。有効な <InlineMath math="i" /> について、<InlineMath math="\partial f_i(x) \subseteq \partial f(x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="g_1 \in \partial f_1(x)" />、<InlineMath math="g_2 \in \partial f_2(x)" /> とすると、各 <InlineMath math="y" /> で <InlineMath math="f_1(y) \ge f_1(x) + g_1^{\top} (y - x)" />、<InlineMath math="f_2(y) \ge f_2(x) + g_2^{\top} (y - x)" /> である。辺々を足せば、<InlineMath math="g_1 + g_2 \in \partial (f_1 + f_2)(x)" /> を得る。</p>
                <p className="mt-2">(2) 有効な <InlineMath math="i" /> と <InlineMath math="g \in \partial f_i(x)" /> に対し、<InlineMath math="f(y) \ge f_i(y) \ge f_i(x) + g^{\top} (y - x) = f(x) + g^{\top} (y - x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最大値関数の劣勾配を、具体的に求めます。</p>

            <ContentBox type="example" title="Example 5.3-3 (最大値関数の劣勾配)">
                <p><InlineMath math="f(x) = \max \{ x_1, x_2 \}" /> の、原点での劣微分を考える。<InlineMath math="f_1 = x_1" />、<InlineMath math="f_2 = x_2" /> の両方が有効で、<InlineMath math="\partial f_1(0) = \{ e_1 \}" />、<InlineMath math="\partial f_2(0) = \{ e_2 \}" /> である。Proposition 5.3-2 (2) により、<InlineMath math="e_1, e_2 \in \partial f(0)" /> で、<InlineMath math="\partial f(0)" /> は凸集合なので、線分 <InlineMath math="\{ \theta e_1 + (1 - \theta) e_2 \}" /> もすべて劣勾配である。たとえば <InlineMath math="g = (1/2, 1/2)" /> について、<InlineMath math="\max \{ y_1, y_2 \} \ge (y_1 + y_2)/2" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">劣勾配の使い道と、実際に劣微分が等号で求まる条件について、補足します。</p>

            <ContentBox type="remark" title="劣勾配法と劣微分の等号">
                <p>Proposition 5.3-2 の包含は、一般には、等号が成り立ちます（正則性の条件のもとで、和については定義域の内部が共通であること、最大値については、有効な <InlineMath math="f_i" /> の劣微分の凸包になること）。等号の証明には、分離定理の一般形が必要で、ここでは扱いません。微分できない凸関数の最小化には、勾配の代わりに劣勾配を使う劣勾配法が、第7章の最後で紹介する確率的勾配降下法の源流になっています。ただし、劣勾配の方向に動いても、関数値が増えることがあるので、勾配法のように、毎回減ることは保証されません。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、劣微分を使って、凸最適化問題の最適性の条件を述べます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>劣勾配は、グラフを下から支える超平面の傾きで、劣微分は、その全体である。微分可能な点では、勾配ただ 1 つになる。</li>
                    <li>有限な値をとる凸関数は、連続で、各点で、劣微分は空でない閉凸集合である。証明には、点と閉凸集合の分離定理を使う。</li>
                    <li>劣微分の和と最大値について、包含関係の計算規則がある。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
