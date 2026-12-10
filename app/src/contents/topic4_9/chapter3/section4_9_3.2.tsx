import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HomotopyInvarianceOfHomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">空間を連続的に変形しても、穴の個数は変わりません。この直観を、ホモロジー群について正確に述べたのが、ホモトピー不変性です。ホモトピックな2つの写像は、ホモロジー群に同じ準同型を導きます。この性質により、ホモトピー同値な空間が、同型なホモロジー群をもつことがわかり、ホモロジー群の計算が、ずっと楽になります。証明の鍵は、柱体 <InlineMath math="\Delta^n \times [0,1]" /> を単体に分割して作る、鎖ホモトピーです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鎖ホモトピー</h2>

            <p className="leading-relaxed">ホモトピーの代数版として、鎖写像の間の鎖ホモトピーを導入します。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (鎖ホモトピー)">
                <p>チェイン複体の鎖写像 <InlineMath math="\varphi, \psi : C_* \to D_*" /> に対し、準同型の族 <InlineMath math="P : C_n \to D_{n+1}" /> が、次を満たすとき、<InlineMath math="P" /> を <InlineMath math="\varphi" /> と <InlineMath math="\psi" /> の間の<b>鎖ホモトピー（chain homotopy）</b>といい、<InlineMath math="\varphi" /> と <InlineMath math="\psi" /> は<b>鎖ホモトピック（chain homotopic）</b>であるという。</p>
                <BlockMath math="\partial P + P \partial = \psi - \varphi" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (鎖ホモトピーの例)">
                <p>Proposition 2.4-1 の証明の錐の操作 <InlineMath math="c" /> は、<InlineMath math="k \ge 1" /> で <InlineMath math="\partial c + c \partial = \mathrm{id}" /> を満たす。したがって、恒等写像と、0写像との間の鎖ホモトピー（正の次数の部分）を与えている。</p>
            </ContentBox>

            <p className="leading-relaxed">鎖ホモトピーがあると、ホモロジー群の準同型が一致します。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (鎖ホモトピックな写像のホモロジー)">
                <p>鎖ホモトピックな鎖写像 <InlineMath math="\varphi, \psi" /> は、ホモロジー群に同じ準同型を導く。</p>
                <BlockMath math="\varphi_* = \psi_* : H_n(C_*) \to H_n(D_*)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z \in Z_n(C)" /> とする。<InlineMath math="\partial z = 0" /> なので、<InlineMath math="\psi(z) - \varphi(z) = \partial P z + P \partial z = \partial (Pz)" /> で、<InlineMath math="\psi(z) - \varphi(z) \in B_n(D)" /> である。したがって、<InlineMath math="[\psi(z)] = [\varphi(z)]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">柱体作用素とホモトピー不変性</h2>

            <p className="leading-relaxed">ホモトピー <InlineMath math="F : X \times [0,1] \to Y" /> から、<InlineMath math="f = F(\cdot, 0)" /> と <InlineMath math="g = F(\cdot, 1)" /> の間の鎖ホモトピーを作ります。特異単体 <InlineMath math="\sigma : \Delta^n \to X" /> に対し、柱体 <InlineMath math="\Delta^n \times [0,1]" /> を、<InlineMath math="(n+1)" /> 次元単体に分割して、各単体を <InlineMath math="F \circ (\sigma \times \mathrm{id})" /> で <InlineMath math="Y" /> に写します。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (ホモトピー不変性)">
                <p>連続写像 <InlineMath math="f, g : X \to Y" /> がホモトピックならば、すべての <InlineMath math="n" /> で、次が成り立つ。</p>
                <BlockMath math="f_* = g_* : H_n(X) \to H_n(Y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F : X \times [0,1] \to Y" /> をホモトピーとし、<InlineMath math="F(x, 0) = f(x)" />、<InlineMath math="F(x, 1) = g(x)" /> とする。柱体 <InlineMath math="\Delta^n \times [0,1]" /> の頂点を、<InlineMath math="v_i = (e_i, 0)" />、<InlineMath math="w_i = (e_i, 1)" /> とおく。頂点の列 <InlineMath math="[v_0, \ldots, v_i, w_i, \ldots, w_n]" />（<InlineMath math="i = 0, \ldots, n" />）が張るアフィン単体は、柱体を <InlineMath math="n + 1" /> 個の <InlineMath math="(n+1)" /> 次元単体に分割する。<InlineMath math="P : C_n(X) \to C_{n+1}(Y)" /> を、次で定める。</p>
                <BlockMath math="P(\sigma) = \sum_{i=0}^n (-1)^i\, F \circ (\sigma \times \mathrm{id}) \big|_{[v_0, \ldots, v_i, w_i, \ldots, w_n]}" />
                <p>次の等式を示す。</p>
                <BlockMath math="\partial P + P \partial = g_\# - f_\#" />
                <p>記号を簡単にするため、<InlineMath math="F(\sigma \times \mathrm{id})" /> を省略して、頂点の列だけを書く。<InlineMath math="[v_0, \ldots, v_i, w_i, \ldots, w_n]" /> の面を考える。<InlineMath math="v_j" />（<InlineMath math="j \le i" />）を除く面は、符号 <InlineMath math="(-1)^j" />、<InlineMath math="w_j" />（<InlineMath math="j \ge i" />）を除く面は、並びの位置が <InlineMath math="j + 1" /> 番目なので、符号 <InlineMath math="(-1)^{j+1}" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \partial P \sigma &= \sum_{j \le i} (-1)^{i+j} [v_0, \ldots, \hat{v}_j, \ldots, v_i, w_i, \ldots, w_n] \\ &\quad + \sum_{j \ge i} (-1)^{i+j+1} [v_0, \ldots, v_i, w_i, \ldots, \hat{w}_j, \ldots, w_n] \end{aligned}" />
                <p><InlineMath math="j = i" /> の項は、第1の和では <InlineMath math="[v_0, \ldots, v_{i-1}, w_i, \ldots, w_n]" />（符号 <InlineMath math="+" />）、第2の和では <InlineMath math="[v_0, \ldots, v_i, w_{i+1}, \ldots, w_n]" />（符号 <InlineMath math="-" />）で、<InlineMath math="i" /> についての第2の項と、<InlineMath math="i + 1" /> についての第1の項は、打ち消し合う。残るのは、第1の和の <InlineMath math="i = 0" /> の項 <InlineMath math="[w_0, \ldots, w_n]" />（これは <InlineMath math="g \circ \sigma" /> である）と、第2の和の <InlineMath math="i = n" /> の項 <InlineMath math="-[v_0, \ldots, v_n]" />（<InlineMath math="-f \circ \sigma" />）である。</p>
                <p>残りの項（<InlineMath math="j < i" /> の第1の和と、<InlineMath math="j > i" /> の第2の和）は、<InlineMath math="-P \partial \sigma" /> に等しい。実際、<InlineMath math="P(\sigma \circ \delta^j)" /> の項は、<InlineMath math="\delta^j \times \mathrm{id}" /> が、頂点の添字 <InlineMath math="j" /> 以上を1つずつずらすので、<InlineMath math="j > i'" /> のとき <InlineMath math="[v_0, \ldots, v_{i'}, w_{i'}, \ldots, \hat{w}_j, \ldots, w_n]" />、<InlineMath math="j \le i'" /> のとき <InlineMath math="[v_0, \ldots, \hat{v}_j, \ldots, v_{i'+1}, w_{i'+1}, \ldots, w_n]" /> となり、符号を比べると、<InlineMath math="\partial P" /> の対応する項と逆になる。以上から、等式が成り立つ。</p>
                <p>Proposition 3.2-1 より、<InlineMath math="f_* = g_*" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、ホモトピー同値な空間のホモロジー群が一致することがわかります。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (ホモトピー同値とホモロジー)">
                <p><InlineMath math="f : X \to Y" /> がホモトピー同値ならば、すべての <InlineMath math="n" /> で <InlineMath math="f_* : H_n(X) \to H_n(Y)" /> は同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g : Y \to X" /> を、<InlineMath math="g \circ f \simeq \mathrm{id}_X" />、<InlineMath math="f \circ g \simeq \mathrm{id}_Y" /> を満たす写像とする。Theorem 3.2-1 と、Proposition 3.1-2 の関手性より、<InlineMath math="g_* f_* = (gf)_* = (\mathrm{id}_X)_* = \mathrm{id}" /> で、同様に <InlineMath math="f_* g_* = \mathrm{id}" /> である。よって <InlineMath math="f_*" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可縮空間と変形レトラクト</h2>

            <p className="leading-relaxed">Theorem 3.2-2 の最も基本的な応用は、可縮空間のホモロジー群です。可縮空間は、1点とホモトピー同値です（3-13 位相幾何学 の Definition 1.2-1）。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (可縮空間のホモロジー)">
                <p><InlineMath math="X" /> が可縮ならば、<InlineMath math="H_0(X) \cong \mathbb{Z}" />、<InlineMath math="H_n(X) = 0" />（<InlineMath math="n \ge 1" />）、すなわち <InlineMath math="\tilde{H}_n(X) = 0" />（すべての <InlineMath math="n" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可縮空間は、1点とホモトピー同値なので、Theorem 3.2-2 と Example 3.1-3 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な空間で、この結果を使ってみます。</p>

            <ContentBox type="example" title="Example 3.2-2 (可縮空間とホモトピー同値の例)">
                <p>(1) ユークリッド空間 <InlineMath math="\mathbb{R}^n" />、閉球体 <InlineMath math="D^n" />、凸集合は可縮なので、<InlineMath math="\tilde{H}_* = 0" /> である。</p>
                <p>(2) <InlineMath math="\mathbb{R}^n \setminus \{0\}" /> は、<InlineMath math="S^{n-1}" /> を変形レトラクトとしてもつ（<InlineMath math="x \mapsto x/|x|" />）ので、<InlineMath math="H_k(\mathbb{R}^n \setminus \{0\}) \cong H_k(S^{n-1})" /> である。</p>
                <p>(3) メビウスの帯は、中心線の円周に変形レトラクトするので、ホモロジー群は <InlineMath math="H_*(S^1)" /> と同じである。</p>
            </ContentBox>

            <p className="leading-relaxed">部分空間とのホモロジー群の関係についても、変形レトラクトとレトラクトに分けて述べておきます（レトラクトは、3-13 位相幾何学 の Definition 1.3-1、変形レトラクトは Definition 1.3-2 です）。</p>

            <ContentBox type="proposition" title="Proposition 3.2-3 (レトラクトとホモロジー)">
                <p><InlineMath math="A \subset X" /> とし、<InlineMath math="i : A \to X" /> を包含写像とする。</p>
                <p>(1) <InlineMath math="A" /> が <InlineMath math="X" /> の変形レトラクトならば、<InlineMath math="i_* : H_n(A) \to H_n(X)" /> は同型である。</p>
                <p>(2) <InlineMath math="A" /> が <InlineMath math="X" /> のレトラクトならば、<InlineMath math="i_*" /> は単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 変形レトラクトは、ホモトピー同値なので、Theorem 3.2-2 から従う（3-13 位相幾何学 の Proposition 1.3-2）。</p>
                <p>(2) レトラクション <InlineMath math="r : X \to A" /> は <InlineMath math="r \circ i = \mathrm{id}_A" /> を満たすので、<InlineMath math="r_* i_* = \mathrm{id}" /> である。したがって、<InlineMath math="i_*" /> は単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホモトピー不変性の意味について、補足します。</p>

            <ContentBox type="remark" title="ホモトピー不変性の意味と限界">
                <p>ホモトピー不変性により、ホモロジー群は、空間の「ホモトピー型」だけを見ていることになります。たとえば、円板からその中心を除いた空間と円周は、ホモロジー群が同じです。逆に、ホモロジー群が異なれば、2つの空間はホモトピー同値でなく、特に同相でもありません。この原理で、第3章以降では、球面の次元を区別する（<InlineMath math="S^m \not\simeq S^n" />、<InlineMath math="m \ne n" />）など、位相的な区別を行います。一方、ホモロジー群が同型でも、空間がホモトピー同値とは限りません。基本群のような、より繊細な不変量が必要になる例も知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>鎖ホモトピックな鎖写像は、ホモロジー群に同じ準同型を導く（Proposition 3.2-1）。</li>
                    <li>柱体を単体に分割して作る柱体作用素は、ホモトピックな写像の間の鎖ホモトピーである（Theorem 3.2-1）。</li>
                    <li>ホモトピー同値は、ホモロジー群の同型を導く（Theorem 3.2-2）。</li>
                    <li>可縮空間のホモロジーは、1点と同じである（Proposition 3.2-2）。</li>
                    <li>変形レトラクトは、ホモロジー群を変えず、レトラクトは、ホモロジー群の単射を導く（Proposition 3.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
