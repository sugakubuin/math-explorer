import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InvariantSetsAndOmegaLimit() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">長い時間がたった後の軌道の姿を調べるには、時間発展で不変な集合と、軌道が集まる先の集合が基本になります。微分方程式（平面上の流れ）の場合の <InlineMath math="\omega" /> 極限集合は、ポアンカレ＝ベンディクソンの定理の中で扱われました。本節では、一般のコンパクト距離空間上の離散・連続力学系に対して、これらを定式化し直します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不変集合と極限集合</h2>
            <p className="leading-relaxed">まず、時間発展で保たれる集合を定義します。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (不変集合)">
                <p>力学系 <InlineMath math="(X,\varphi)" /> の部分集合 <InlineMath math="A\subset X" /> が<b>前向き不変（forward invariant）</b>であるとは、すべての <InlineMath math="t\ge0" /> に対して <InlineMath math="\varphi^t(A)\subset A" /> となることをいう。すべての <InlineMath math="t\ge0" /> に対して <InlineMath math="\varphi^t(A) = A" /> となるとき、<InlineMath math="A" /> は<b>不変集合（invariant set）</b>であるという。<InlineMath math="T" /> が群のとき、すべての <InlineMath math="t\in T" /> に対して <InlineMath math="\varphi^t(A) = A" /> となることを不変という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (不変集合の例)">
                <p>固定点 <InlineMath math="\{p\}" />、周期軌道、および軌道 <InlineMath math="O(x)" /> は不変集合である。Example 1.1-1 の倍写像 <InlineMath math="f(x) = 2x \bmod 1" /> では、集合 <InlineMath math="\{1/3,2/3\}" /> は不変である。区間 <InlineMath math="[0,1/2)" /> は不変ではなく、<InlineMath math="f([0,1/2)) = [0,1)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、軌道が無限の時間に近づく先を定義します。</p>

            <ContentBox type="definition" title={<span>Definition 1.3-2 (<InlineMath math="\omega" /> 極限集合)</span>}>
                <p>距離空間 <InlineMath math="X" /> 上の力学系 <InlineMath math="\varphi" /> と <InlineMath math="x\in X" /> に対し、次の集合を <InlineMath math="x" /> の <b><InlineMath math="\omega" /> 極限集合（<InlineMath math="\omega" />-limit set）</b>という。</p>
                <BlockMath math="\omega(x) = \bigcap_{s\ge0}\overline{\{\varphi^t(x) : t\ge s\}}" />
                <p>同値に、<InlineMath math="y\in\omega(x)" /> は、<InlineMath math="t_k\to\infty" /> となる列があって <InlineMath math="\varphi^{t_k}(x)\to y" /> となることである。<InlineMath math="T" /> が群のとき、<InlineMath math="t\to-\infty" /> に対する同様の集合を <b><InlineMath math="\alpha" /> 極限集合</b>といい <InlineMath math="\alpha(x)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (極限集合の例)">
                <p>吸引的な固定点 <InlineMath math="p" /> の吸引域の点 <InlineMath math="x" /> では、<InlineMath math="\omega(x) = \{p\}" /> である。周期 <InlineMath math="n" /> の周期軌道上の点では、<InlineMath math="\omega(x)" /> はその周期軌道全体である。無理数回転 <InlineMath math="R_\alpha" /> では、軌道が <InlineMath math="S^1" /> で稠密なので、任意の <InlineMath math="x" /> について <InlineMath math="\omega(x) = S^1" /> である（Example 1.4-1）。</p>
            </ContentBox>
            <p className="leading-relaxed">コンパクト性のもとで、<InlineMath math="\omega" /> 極限集合は次の基本的な性質をもちます。</p>

            <ContentBox type="proposition" title={<span>Proposition 1.3-1 (<InlineMath math="\omega" /> 極限集合の基本性質)</span>}>
                <p><InlineMath math="X" /> がコンパクト距離空間、<InlineMath math="\varphi" /> が <InlineMath math="T = \mathbb{Z}_{\ge0}" /> または <InlineMath math="\mathbb{R}_{\ge0}" /> の力学系であるとする。任意の <InlineMath math="x\in X" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\omega(x)" /> は空でないコンパクト集合である。</p>
                <p>(2) 任意の <InlineMath math="t\in T" /> に対し <InlineMath math="\varphi^t(\omega(x)) = \omega(x)" /> である。</p>
                <p>(3) <InlineMath math="T = \mathbb{R}_{\ge0}" /> ならば、<InlineMath math="\omega(x)" /> は連結である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F_s = \overline{\{\varphi^t(x) : t\ge s\}}" /> は空でないコンパクト集合の減少列で、有限交叉性をもつので、共通部分 <InlineMath math="\omega(x)" /> は空でなく、閉集合なのでコンパクトである。</p>
                <p>(2) <InlineMath math="y\in\omega(x)" /> を <InlineMath math="\varphi^{t_k}(x)\to y" />（<InlineMath math="t_k\to\infty" />）とすると、<InlineMath math="\varphi^t" /> の連続性から <InlineMath math="\varphi^{t_k+t}(x)\to\varphi^t(y)" /> であるから、<InlineMath math="\varphi^t(y)\in\omega(x)" /> となる。よって <InlineMath math="\varphi^t(\omega(x))\subset\omega(x)" /> である。逆に、<InlineMath math="t_k>t" /> として <InlineMath math="\varphi^{t_k-t}(x)" /> を考えると、<InlineMath math="X" /> のコンパクト性から部分列が <InlineMath math="z" /> に収束する。<InlineMath math="z\in\omega(x)" /> で、<InlineMath math="\varphi^t(z) = \lim\varphi^{t_k}(x) = y" /> である。よって <InlineMath math="y\in\varphi^t(\omega(x))" /> となる。</p>
                <p>(3) <InlineMath math="\omega(x)" /> が、互いに素な空でない閉集合 <InlineMath math="A,B" /> の和に分かれると仮定する。<InlineMath math="d(A,B) = 3\delta>0" /> とおく。軌道は <InlineMath math="A" /> の <InlineMath math="\delta" /> 近傍にも <InlineMath math="B" /> の <InlineMath math="\delta" /> 近傍にも、いくらでも大きな時刻で入る。<InlineMath math="t\mapsto\varphi^t(x)" /> の連続性から、そのたびに <InlineMath math="d(\varphi^t(x),A) = \delta" /> となる時刻が見つかるので、<InlineMath math="s_k\to\infty" /> となる列 <InlineMath math="s_k" /> で <InlineMath math="d(\varphi^{s_k}(x),A) = \delta" /> かつ <InlineMath math="d(\varphi^{s_k}(x),B)\ge2\delta" /> を満たすものがとれる。コンパクト性により <InlineMath math="\varphi^{s_k}(x)" /> の部分列は <InlineMath math="\omega(x)" /> の点に収束するが、その点は <InlineMath math="A" /> から距離 <InlineMath math="\delta" />、<InlineMath math="B" /> から距離 <InlineMath math="2\delta" /> 以上にあり、<InlineMath math="A\cup B" /> に属さない。これは矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(3) は離散時間では一般に成り立ちません。次の例がその反例になります。</p>

            <ContentBox type="example" title={<span>Example 1.3-3 (連結でない <InlineMath math="\omega" /> 極限集合)</span>}>
                <p><InlineMath math="X = \{0,1\}" /> 上の写像 <InlineMath math="f(0) = 1,\ f(1) = 0" /> では、<InlineMath math="\omega(0) = \{0,1\}" /> は連結でない。ここで、離散時間では軌道が連続的に動かないので、(3) の証明が使えない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極小集合</h2>
            <p className="leading-relaxed">不変集合のうち、それ以上小さい不変閉集合を含まないものを、軌道の最終的な居場所の最小単位として扱います。</p>

            <ContentBox type="definition" title="Definition 1.3-3 (極小集合)">
                <p>空でない閉不変集合 <InlineMath math="M" /> が<b>極小集合（minimal set）</b>であるとは、<InlineMath math="M" /> の空でない閉不変部分集合が <InlineMath math="M" /> 自身に限ることをいう。力学系 <InlineMath math="X" /> 自身が極小集合であるとき、その力学系は<b>極小（minimal）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (極小集合の例)">
                <p>固定点と周期軌道は極小集合である。無理数回転 <InlineMath math="R_\alpha" />（<InlineMath math="\alpha\notin\mathbb{Q}" />）は、<InlineMath math="S^1" /> 全体が極小集合である（Example 1.4-1）。一方、倍写像では <InlineMath math="S^1" /> は極小でなく、固定点 <InlineMath math="\{0\}" /> が閉不変な真部分集合になる。</p>
            </ContentBox>
            <p className="leading-relaxed">極小集合が必ず存在することは、ツォルンの補題から従います。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (バーコフの極小集合の存在定理)">
                <p><InlineMath math="X" /> がコンパクト距離空間、<InlineMath math="\varphi" /> が力学系で、<InlineMath math="A\ne\emptyset" /> が閉不変集合であるとする。このとき <InlineMath math="A" /> は、極小集合を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> に含まれる空でない閉不変集合の全体を、包含関係で順序づける。全順序部分集合（鎖）<InlineMath math="\{A_i\}" /> について、共通部分 <InlineMath math="\displaystyle \bigcap_iA_i" /> は、コンパクト集合の有限交叉性から空でなく、閉で、かつ不変である（像と共通部分の可換性は、各 <InlineMath math="\varphi^t" /> の連続性と <InlineMath math="A_i" /> のコンパクト性による）。したがって鎖は下に有界で、ツォルンの補題から極小元が存在し、それは極小集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、コンパクト空間上の力学系には、必ず極小な不変集合があることがわかります。</p>

            <ContentBox type="remark" title="不変集合の列としての長時間挙動">
                <p>軌道の最終的な居場所は、<InlineMath math="\omega" /> 極限集合 <InlineMath math="\omega(x)" /> で、これは閉不変集合（Proposition 1.3-1）です。極小集合は、その中の最小のものです。軌道の <InlineMath math="\omega" /> 極限集合が極小集合になるとは限らないことに注意が必要です。たとえば、サドル点 <InlineMath math="p" /> から出て <InlineMath math="p" /> に戻る軌道（ホモクリニック軌道）と <InlineMath math="p" /> からなる閉曲線 <InlineMath math="\Gamma" /> に、外側から巻きつく軌道では <InlineMath math="\omega(x) = \Gamma" /> です。しかし <InlineMath math="\Gamma" /> は閉不変な真部分集合 <InlineMath math="\{p\}" /> を含むので、極小ではありません。第6章で、このような構造を調べます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>不変集合は、時間発展で保たれる集合である（Definition 1.3-1）。</li>
                    <li>コンパクト空間上で、<InlineMath math="\omega" /> 極限集合は空でないコンパクトな不変集合であり、連続時間では連結である（Proposition 1.3-1）。</li>
                    <li>極小集合は、閉不変な真部分集合をもたない集合で、閉不変集合には必ず極小集合が含まれる（Theorem 1.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
