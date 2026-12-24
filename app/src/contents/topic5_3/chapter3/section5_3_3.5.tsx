import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LusternikSchnirelmann() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの定理は、臨界点が 1 つあることを示しました。この節では、臨界点が何個あるかを、位相的な不変量で下から評価します。出発点は、リュステルニク＝シュニレルマンの考え方です。滑らかな関数の臨界点の個数は、定義域の「位相の複雑さ」で下から評価できます。球面上の関数なら、最大点と最小点の 2 つは少なくとも存在します。トーラスなら、さらに鞍点があって 3 つ以上ある、という具合です。</p>

            <p className="leading-relaxed">位相の複雑さを測るのが、<b>範疇</b>（はんちゅう）です。ところが、汎関数が偶関数（<InlineMath math="I(-u) = I(u)" />）のときは、臨界点が <InlineMath math="\pm u" /> の対で現れるので、<InlineMath math="u" /> と <InlineMath math="-u" /> を区別しない、対称性を考慮した不変量が必要になります。それが<b>種数</b>（しゅすう）で、ブラウワーの写像度から得たボルスク＝ウラムの定理（Theorem 2.3-2）が、その値を決めます。この節では、範疇を定義して基本的な性質を示し、次に種数を使って、偶汎関数が無限個の臨界点をもつための条件を証明します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">範疇</h2>

            <ContentBox type="definition" title="Definition 3.5-1 (範疇)">
                <p><InlineMath math="X" /> を位相空間、<InlineMath math="A \subset X" /> を閉集合とする。<InlineMath math="A" /> が <InlineMath math="k" /> 個の閉集合 <InlineMath math="A_1, \ldots, A_k" /> の和で、各 <InlineMath math="A_i" /> が <b><InlineMath math="X" /> の中で可縮</b>であるとき、すなわち、包含写像 <InlineMath math="A_i \hookrightarrow X" /> が定値写像とホモトピックであるとき、そのような最小の <InlineMath math="k" /> を、<InlineMath math="A" /> の <b><InlineMath math="X" /> に関する範疇</b> <InlineMath math="\operatorname{cat}_X(A)" /> という。そのような <InlineMath math="k" /> がなければ <InlineMath math="\operatorname{cat}_X(A) = \infty" /> とし、<InlineMath math="\operatorname{cat}_X(\emptyset) = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (円周の範疇)">
                <p><InlineMath math="X = S^1 = \{x \in \mathbb{R}^2 : |x| = 1\}" /> とし、<InlineMath math="A = S^1" /> とする。上半円と下半円の 2 つの閉集合で <InlineMath math="S^1" /> は覆われ、各半円は <InlineMath math="S^1" /> の中で 1 点に縮められる（弧に沿って端点へ縮める）ので、<InlineMath math="\operatorname{cat}_{S^1}(S^1) \le 2" /> である。</p>
                <p><InlineMath math="\operatorname{cat}_{S^1}(S^1) = 1" /> とすると、<InlineMath math="S^1" /> 自身が <InlineMath math="S^1" /> の中で可縮、すなわち、<InlineMath math="h \in C([0, 1] \times S^1, S^1)" />、<InlineMath math="h(0, x) = x" />、<InlineMath math="h(1, x) = p_0" />（定数）となる <InlineMath math="h" /> がある。円板 <InlineMath math="\overline{B} = \{|x| \le 1\}" /> 上で <InlineMath math="r(sx) = h(1 - s, x)" />（<InlineMath math="x \in S^1" />、<InlineMath math="0 \le s \le 1" />）とおくと、<InlineMath math="s = 0" /> では <InlineMath math="h(1, x) = p_0" /> なので <InlineMath math="r" /> は原点で矛盾なく定まり、<InlineMath math="r" /> は連続で、<InlineMath math="|x| = 1" /> で <InlineMath math="r(x) = h(0, x) = x" /> である。これは、円板から <InlineMath math="S^1" /> の上への恒等写像を保つ連続写像（レトラクション）で、Corollary 1.1-1 に反する。よって <InlineMath math="\operatorname{cat}_{S^1}(S^1) = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">範疇には、次の基本的な性質があります。</p>

            <ContentBox type="lemma" title="Lemma 3.5-1 (範疇の性質)">
                <p><InlineMath math="A, B \subset X" /> を閉集合とする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="A \subset B" /> ならば、<InlineMath math="\operatorname{cat}_X(A) \le \operatorname{cat}_X(B)" /> である。</li>
                    <li><InlineMath math="\operatorname{cat}_X(A \cup B) \le \operatorname{cat}_X(A) + \operatorname{cat}_X(B)" /> である。</li>
                    <li><InlineMath math="\eta \in C([0, 1] \times X, X)" /> が <InlineMath math="\eta(0, \cdot) = \mathrm{id}" /> を満たし、<InlineMath math="\eta(1, A) \subset B" /> ならば、<InlineMath math="\operatorname{cat}_X(A) \le \operatorname{cat}_X(B)" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 つ目: <InlineMath math="B" /> が <InlineMath math="B_1, \ldots, B_k" />（<InlineMath math="X" /> で可縮）で覆われるとき、<InlineMath math="A \cap B_i" /> は閉集合で、<InlineMath math="X" /> の中で可縮（ホモトピーを制限する）で、<InlineMath math="A" /> を覆う。2 つ目: <InlineMath math="A" /> と <InlineMath math="B" /> の被覆を合わせる。</p>
                <p>3 つ目: <InlineMath math="B = B_1 \cup \cdots \cup B_k" />（各 <InlineMath math="B_i" /> は閉集合で <InlineMath math="X" /> で可縮、ホモトピー <InlineMath math="H_i" /> で定値に縮む）とする。<InlineMath math="A_i = \{x \in A : \eta(1, x) \in B_i\}" /> は閉集合で、<InlineMath math="A = \bigcup A_i" /> である。<InlineMath math="A_i" /> の包含写像は、<InlineMath math="\eta" /> により <InlineMath math="\eta(1, \cdot)|_{A_i}" /> とホモトピックで、<InlineMath math="\eta(1, \cdot)|_{A_i}" /> は <InlineMath math="H_i(t, \eta(1, \cdot))" /> により定値写像とホモトピックなので、<InlineMath math="A_i" /> は <InlineMath math="X" /> の中で可縮である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">3 つ目の性質は、変形補題の流れ <InlineMath math="\eta(1, \cdot)" /> で、範疇が減らないことを意味します。ただし、<InlineMath math="X" /> が <InlineMath math="\mathbb{R}^n" /> やバナッハ空間のように可縮であれば、すべての集合が <InlineMath math="X" /> の中で可縮で、<InlineMath math="\operatorname{cat}_X \le 1" /> となり、情報がなくなります。バナッハ空間の上の偶汎関数では、<InlineMath math="u" /> と <InlineMath math="-u" /> の対称性を使う、次の不変量が必要になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">種数</h2>

            <ContentBox type="definition" title="Definition 3.5-2 (種数)">
                <p><InlineMath math="X" /> をバナッハ空間とし、<InlineMath math="A \subset X \setminus \{0\}" /> を閉集合で、<InlineMath math="A = -A" />（対称）とする。連続な奇写像 <InlineMath math="\varphi: A \to \mathbb{R}^k \setminus \{0\}" /> が存在するような最小の <InlineMath math="k" /> を、<InlineMath math="A" /> の<b>種数</b> <InlineMath math="\gamma(A)" /> という。そのような <InlineMath math="k" /> がなければ <InlineMath math="\gamma(A) = \infty" /> とし、<InlineMath math="\gamma(\emptyset) = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-2 (球面と有限集合の種数)">
                <p><InlineMath math="S^{k-1} = \{x \in \mathbb{R}^k : |x| = 1\}" /> とすると、<InlineMath math="\gamma(S^{k-1}) = k" /> である。実際、恒等写像 <InlineMath math="S^{k-1} \to \mathbb{R}^k \setminus \{0\}" /> は奇写像なので、<InlineMath math="\gamma \le k" /> である。<InlineMath math="\gamma \le k - 1" /> とすると、奇写像 <InlineMath math="\varphi: S^{k-1} \to \mathbb{R}^{k-1} \setminus \{0\}" /> がある。Theorem 2.3-2（ボルスク＝ウラム）により、<InlineMath math="\varphi(x) = \varphi(-x)" /> となる <InlineMath math="x" /> があるが、奇写像なので <InlineMath math="\varphi(-x) = -\varphi(x)" /> で、<InlineMath math="\varphi(x) = 0" /> となり矛盾する。</p>
                <p>有限集合 <InlineMath math="\{\pm u_1, \ldots, \pm u_n\}" />（<InlineMath math="u_i \neq \pm u_j" />、<InlineMath math="u_i \neq 0" />）では、<InlineMath math="\varphi(u_i) = 1" />、<InlineMath math="\varphi(-u_i) = -1" /> と定めれば、奇写像 <InlineMath math="\varphi: A \to \mathbb{R} \setminus \{0\}" /> が得られるので、<InlineMath math="\gamma = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">種数は、次の性質をもちます。特に、(3) のコンパクト集合の近傍の議論が、変形補題との組み合わせに使われます。</p>

            <ContentBox type="lemma" title="Lemma 3.5-2 (種数の性質)">
                <p><InlineMath math="A, B \subset X \setminus \{0\}" /> を対称な閉集合とする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="h: A \to B" /> が連続な奇写像ならば、<InlineMath math="\gamma(A) \le \gamma(B)" /> である。特に、<InlineMath math="A \subset B" /> ならば <InlineMath math="\gamma(A) \le \gamma(B)" /> で、<InlineMath math="h" /> が奇写像の同相写像ならば <InlineMath math="\gamma(A) = \gamma(B)" /> である。</li>
                    <li><InlineMath math="\gamma(A \cup B) \le \gamma(A) + \gamma(B)" /> である。</li>
                    <li><InlineMath math="A" /> がコンパクトならば、<InlineMath math="\gamma(A) < \infty" /> で、ある <InlineMath math="\delta > 0" /> について、閉近傍 <InlineMath math="N_\delta(A) = \{u : \operatorname{dist}(u, A) \le \delta\}" /> は <InlineMath math="X \setminus \{0\}" /> に含まれる対称な閉集合で、<InlineMath math="\gamma(N_\delta(A)) = \gamma(A)" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\varphi: B \to \mathbb{R}^k \setminus \{0\}" /> を奇写像とすると、<InlineMath math="\varphi \circ h" /> は <InlineMath math="A" /> から <InlineMath math="\mathbb{R}^k \setminus \{0\}" /> への奇写像なので、<InlineMath math="\gamma(A) \le k" /> である。同相写像の場合は、逆写像にも適用する。</p>
                <p>(2) <InlineMath math="\varphi_A: A \to \mathbb{R}^m \setminus \{0\}" />、<InlineMath math="\varphi_B: B \to \mathbb{R}^n \setminus \{0\}" /> を奇写像とする。<InlineMath math="A \cup B" /> は距離空間で、<InlineMath math="A" /> は閉集合なので、ティーツェの拡張定理（2-5 位相空間論 の Theorem 6.4-1）により、<InlineMath math="\varphi_A" /> は <InlineMath math="A \cup B" /> 上の連続写像 <InlineMath math="E_A" /> に拡張できる。<InlineMath math="\Phi_A(u) = \tfrac12(E_A(u) - E_A(-u))" /> とおくと、<InlineMath math="\Phi_A" /> は奇写像で、<InlineMath math="A" /> 上で <InlineMath math="\varphi_A" /> に一致する（<InlineMath math="\varphi_A" /> が奇写像なので）。<InlineMath math="\Phi_B" /> も同様に作る。<InlineMath math="\Phi = (\Phi_A, \Phi_B): A \cup B \to \mathbb{R}^{m+n}" /> は奇写像で、<InlineMath math="u \in A" /> なら <InlineMath math="\Phi_A(u) \neq 0" />、<InlineMath math="u \in B" /> なら <InlineMath math="\Phi_B(u) \neq 0" /> なので、<InlineMath math="\Phi(u) \neq 0" /> である。よって <InlineMath math="\gamma(A \cup B) \le m + n" /> である。</p>
                <p>(3) <InlineMath math="d_0 = \operatorname{dist}(0, A) > 0" /> で、<InlineMath math="0 < \varepsilon < d_0" /> を取る。<InlineMath math="A" /> はコンパクトなので、<InlineMath math="x_1, \ldots, x_n \in A" /> で、球 <InlineMath math="B(x_i, \varepsilon)" /> が <InlineMath math="A" /> を覆うものがある。<InlineMath math="d_i(u) = \max\{0, \varepsilon - \|u - x_i\|\}" />、<InlineMath math="\varphi_i(u) = d_i(u) - d_i(-u)" /> とおく。<InlineMath math="u \in A \cap B(x_i, \varepsilon)" /> なら <InlineMath math="d_i(u) > 0" /> で、<InlineMath math="-u \in B(x_i, \varepsilon)" /> とすると <InlineMath math="\|2x_i\| < 2\varepsilon" /> となり <InlineMath math="\|x_i\| \ge d_0 > \varepsilon" /> に反するので <InlineMath math="d_i(-u) = 0" /> である。よって <InlineMath math="\varphi_i(u) \neq 0" /> で、<InlineMath math="\varphi = (\varphi_1, \ldots, \varphi_n): A \to \mathbb{R}^n \setminus \{0\}" /> は奇写像であり、<InlineMath math="\gamma(A) \le n < \infty" /> である。</p>
                <p><InlineMath math="m = \gamma(A)" /> とし、奇写像 <InlineMath math="\varphi: A \to \mathbb{R}^m \setminus \{0\}" /> を、(2) と同様に <InlineMath math="X" /> 全体の奇写像 <InlineMath math="\Phi" /> に拡張する。<InlineMath math="\Phi \neq 0" /> は <InlineMath math="A" /> 上で成り立ち、<InlineMath math="A" /> がコンパクトで <InlineMath math="\Phi" /> が連続なので、ある <InlineMath math="\delta \in (0, d_0)" /> について、<InlineMath math="N_\delta(A)" /> 上でも <InlineMath math="\Phi \neq 0" /> である（そうでなければ、<InlineMath math="\Phi(u_n) = 0" />、<InlineMath math="\operatorname{dist}(u_n, A) \to 0" /> の点列の極限が <InlineMath math="A" /> の点で <InlineMath math="\Phi = 0" /> になる）。<InlineMath math="N_\delta(A)" /> は対称な閉集合で、<InlineMath math="0 \notin N_\delta(A)" /> である。<InlineMath math="\Phi|_{N_\delta(A)}" /> から <InlineMath math="\gamma(N_\delta(A)) \le m" /> で、(1) から <InlineMath math="\gamma(N_\delta(A)) \ge \gamma(A) = m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">偶汎関数の臨界点の個数</h2>

            <p className="leading-relaxed">種数を使って、偶汎関数の臨界値の列を定めます。</p>

            <ContentBox type="definition" title="Definition 3.5-3 (種数によるミニマックス値)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="I \in C^1(X, \mathbb{R})" /> を偶関数（<InlineMath math="I(-u) = I(u)" />）とする。<InlineMath math="j \ge 1" /> について、</p>
                <BlockMath math="\Gamma_j = \bigl\{A \subset X \setminus \{0\} : A \text{ はコンパクトで対称、}\ \gamma(A) \ge j\bigr\}" />
                <p>とおき、<InlineMath math="\Gamma_j" /> が空でないとき <InlineMath math="\displaystyle c_j = \inf_{A \in \Gamma_j}\max_{u \in A} I(u)" /> とする（<InlineMath math="\Gamma_j = \emptyset" /> のとき <InlineMath math="c_j = +\infty" />）。<InlineMath math="\Gamma_1 \supset \Gamma_2 \supset \cdots" /> なので、<InlineMath math="c_1 \le c_2 \le \cdots" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-3 (回転対称な二重井戸)">
                <p><InlineMath math="X = \mathbb{R}^2" />、<InlineMath math="I(u) = |u|^4 - |u|^2" /> とする。<InlineMath math="I" /> は偶関数で、<InlineMath math="I(0) = 0" />、<InlineMath math="I(u) \ge -\tfrac14" />（<InlineMath math="|u|^2 = \tfrac12" /> で等号）である。<InlineMath math="\nabla I(u) = (4|u|^2 - 2)u" /> なので、臨界点は <InlineMath math="u = 0" /> と、円周 <InlineMath math="|u| = 1/\sqrt{2}" /> 上の点全体で、臨界値は <InlineMath math="0" /> と <InlineMath math="-\tfrac14" /> である。</p>
                <p><InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> の部分集合 <InlineMath math="A" /> について、恒等写像が奇写像なので <InlineMath math="\gamma(A) \le 2" /> で、<InlineMath math="\Gamma_3 = \emptyset" />、<InlineMath math="c_3 = +\infty" /> である。一方、円周 <InlineMath math="A_0 = \{|u| = 1/\sqrt{2}\}" /> は、<InlineMath math="\gamma(A_0) = 2" /> で、<InlineMath math="\displaystyle \max_{A_0} I = -\tfrac14" /> である。<InlineMath math="c_j \ge \inf I = -\tfrac14" /> なので、<InlineMath math="c_1 = c_2 = -\tfrac14" /> である。値が 2 回重なるので、次の定理のとおり、臨界点集合 <InlineMath math="K_{-1/4}" /> の種数は <InlineMath math="2" /> 以上で、実際、円周全体（無限個）である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、この節の中心です。同じ値が重なったときに、臨界点の個数が増える仕組みを、変形補題の奇写像版（Theorem 3.2-2）で示します。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (偶汎関数の複数の臨界点)">
                <p><InlineMath math="X" /> を可分なバナッハ空間、<InlineMath math="I \in C^1(X, \mathbb{R})" /> が偶関数で、下に有界で、(PS) 条件を満たし、<InlineMath math="I(0) = 0" /> であるとする。ある <InlineMath math="m \ge 1" /> について、コンパクトで対称な <InlineMath math="A \subset X \setminus \{0\}" /> が、次を満たすとする。</p>
                <BlockMath math="\gamma(A) \ge m, \qquad \max_{u \in A} I(u) < 0" />
                <p>このとき、<InlineMath math="I(u) < 0" /> を満たす臨界点 <InlineMath math="u" /> の対 <InlineMath math="\{u, -u\}" /> が、少なくとも <InlineMath math="m" /> 組存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \in \Gamma_m \subset \Gamma_j" />（<InlineMath math="j \le m" />）より、<InlineMath math="\displaystyle c_j \le \max_A I < 0" /> で、<InlineMath math="I" /> が下に有界なので <InlineMath math="c_j \ge \inf I > -\infty" /> である。<InlineMath math="-\infty < c_1 \le \cdots \le c_m < 0" /> である。</p>
                <p><b>主張。</b><InlineMath math="1 \le j \le j + p \le m" /> で、<InlineMath math="c = c_j = c_{j+1} = \cdots = c_{j+p}" /> ならば、臨界点集合 <InlineMath math="K_c" /> の種数について、<InlineMath math="\gamma(K_c) \ge p + 1" /> である（<InlineMath math="p = 0" /> のとき、<InlineMath math="K_c \neq \emptyset" />）。</p>
                <p>主張を示す。<InlineMath math="I(0) = 0 \neq c" /> なので、<InlineMath math="K_c \subset X \setminus \{0\}" /> である。(PS)<InlineMath math="_c" /> により <InlineMath math="K_c" /> はコンパクトで（Lemma 3.2-1）、対称である。<InlineMath math="\gamma(K_c) \le p" /> と仮定する。Lemma 3.5-2 (3) により、<InlineMath math="\delta > 0" /> が存在して、<InlineMath math="\gamma(N_\delta(K_c)) = \gamma(K_c) \le p" /> である（<InlineMath math="K_c = \emptyset" /> なら <InlineMath math="N_\delta = \emptyset" /> とする）。<InlineMath math="N^o = \{u : \operatorname{dist}(u, K_c) < \delta\}" /> は、<InlineMath math="K_c" /> の対称な開近傍である。Theorem 3.2-2 を、<InlineMath math="c" />、<InlineMath math="N^o" />、<InlineMath math="\bar{\varepsilon} = |c|/2" /> に適用して、<InlineMath math="\varepsilon" /> と、奇写像の同相写像からなる <InlineMath math="\eta(1, \cdot)" /> を得る。</p>
                <p><InlineMath math="c = c_{j+p}" /> から、<InlineMath math="\displaystyle \max_A I \le c + \varepsilon" /> となる <InlineMath math="A \in \Gamma_{j+p}" /> がある。<InlineMath math="A_1 = A \setminus N^o" /> とおくと、<InlineMath math="A_1" /> はコンパクトで対称で、<InlineMath math="0 \notin A_1" /> である。<InlineMath math="A \subset N_\delta(K_c) \cup A_1" /> なので、Lemma 3.5-2 (2) から、<InlineMath math="j + p \le \gamma(A) \le \gamma(N_\delta(K_c)) + \gamma(A_1) \le p + \gamma(A_1)" />、すなわち <InlineMath math="\gamma(A_1) \ge j" /> である。<InlineMath math="A_1 \subset I^{c+\varepsilon} \setminus N^o" /> なので、Theorem 3.2-1 により <InlineMath math="\eta(1, A_1) \subset I^{c-\varepsilon}" /> で、<InlineMath math="\eta(1, \cdot)" /> が奇写像の同相写像で <InlineMath math="\eta(1, 0) = 0" /> なので、<InlineMath math="\eta(1, A_1)" /> はコンパクトで対称、<InlineMath math="0 \notin \eta(1, A_1)" />、<InlineMath math="\gamma(\eta(1, A_1)) = \gamma(A_1) \ge j" /> である。よって <InlineMath math="\eta(1, A_1) \in \Gamma_j" /> で、<InlineMath math="c_j \le \max I \le c - \varepsilon < c = c_j" /> となり、矛盾する。</p>
                <p><b>結論。</b><InlineMath math="c_1, \ldots, c_m" /> のどれかが重なるなら、主張から、ある <InlineMath math="K_c" /> の種数が 2 以上になる。有限個の対からなる集合の種数は 1 以下（Example 3.5-2）なので、<InlineMath math="K_c" /> は無限集合で、臨界点の対は無限にある。重ならないなら、<InlineMath math="m" /> 個の相異なる臨界値 <InlineMath math="c_1 < \cdots < c_m" /> があり、それぞれに臨界点 <InlineMath math="u_j" />（<InlineMath math="K_{c_j} \neq \emptyset" />）がある。値が異なるので、<InlineMath math="\{u_j, -u_j\}" /> は <InlineMath math="m" /> 組の相異なる対である。いずれにせよ、<InlineMath math="I < 0" /> の臨界点の対が <InlineMath math="m" /> 組以上ある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、非線形項が劣線形（増え方が 1 次より遅い）の 2 点境界値問題に、この定理を適用します。この場合、<InlineMath math="I" /> が下に有界になります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (劣線形な問題の無限個の解)">
                <p><InlineMath math="0 < p < 1" /> とする。境界値問題</p>
                <BlockMath math="-u'' = |u|^{p-1}u \quad (0 < x < 1), \qquad u(0) = u(1) = 0" />
                <p>は、<InlineMath math="\{u, -u\}" /> の対として、無限個の相異なる <InlineMath math="C^2" /> 級の解をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H = H_0^1(0, 1)" />、<InlineMath math="\|u\| = \|u'\|_{L^2}" />、<InlineMath math="\displaystyle I(u) = \tfrac12\|u\|^2 - \tfrac1{p+1}\int_0^1|u|^{p+1}" /> とおく。<InlineMath math="f(s) = |s|^{p-1}s" /> は連続で、Theorem 3.3-3 の (1) と同様に、<InlineMath math="I \in C^1(H)" /> で、<InlineMath math="I" /> は偶関数、<InlineMath math="I(0) = 0" /> である。<InlineMath math="|u| \le \|u\|" /> なので、<InlineMath math="\int|u|^{p+1} \le \|u\|^{p+1}" /> で、<InlineMath math="I(u) \ge \tfrac12\|u\|^2 - \tfrac1{p+1}\|u\|^{p+1}" /> である。<InlineMath math="p + 1 < 2" /> なので、<InlineMath math="I" /> は下に有界で、<InlineMath math="I(u_n)" /> が有界なら <InlineMath math="\{u_n\}" /> も有界である。有界列から一様収束する部分列が取れ、Theorem 3.3-3 の (4) と同じ計算で、<InlineMath math="\|u_n - u_m\|^2 \to 0" /> となる。よって (PS) 条件が成り立つ。</p>
                <p>任意の <InlineMath math="m \ge 1" /> について、<InlineMath math="Y_m = \operatorname{span}\{e_1, \ldots, e_m\}" />（<InlineMath math="e_j = \sqrt2\sin(j\pi x)" />）とする。<InlineMath math="Y_m" /> は有限次元なので、<InlineMath math="\kappa_m = \min\{\int|u|^{p+1} : u \in Y_m,\ \|u\| = 1\} > 0" /> である。<InlineMath math="\|u\| = \rho" /> の <InlineMath math="u \in Y_m" /> では、<InlineMath math="\int|u|^{p+1} \ge \kappa_m\rho^{p+1}" /> なので、</p>
                <BlockMath math="I(u) \le \frac12\rho^2 - \frac{\kappa_m}{p+1}\rho^{p+1}" />
                <p>である。<InlineMath math="p + 1 < 2" /> なので、<InlineMath math="\rho > 0" /> を十分小さく取れば、右辺は負になる。<InlineMath math="A = \{u \in Y_m : \|u\| = \rho\}" /> は、コンパクトで対称で、<InlineMath math="0 \notin A" /> である。<InlineMath math="u = \sum a_je_j \mapsto (\sqrt{\lambda_j}a_j)_j" /> により、<InlineMath math="A" /> は <InlineMath math="S^{m-1}" /> の <InlineMath math="\rho" /> 倍と奇写像の同相写像で結ばれるので、<InlineMath math="\gamma(A) = m" />（Example 3.5-2、Lemma 3.5-2 (1)）で、<InlineMath math="\displaystyle \max_A I < 0" /> である。Theorem 3.5-1 により、<InlineMath math="I < 0" /> の臨界点の対が <InlineMath math="m" /> 組以上ある。<InlineMath math="m" /> は任意なので、無限個の対がある。</p>
                <p>臨界点は、<InlineMath math="\int u'v' = \int f(u)v" /> を満たす弱解で、Theorem 3.3-3 の (5) と同じ議論で、<InlineMath math="C^2" /> 級の解である。<InlineMath math="I(u) < 0" /> なので、<InlineMath math="u \neq 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の解は、実際にスケーリングで具体的に作れます。</p>

            <ContentBox type="example" title={<span>Example 3.5-4 (<InlineMath math="p = 1/3" /> の解の列)</span>}>
                <p><InlineMath math="p = 1/3" /> とする。<InlineMath math="u_1" /> を、<InlineMath math="(0, 1)" /> で正の解（山が 1 つ）とする。<InlineMath math="\ell \ge 1" /> を整数とし、<InlineMath math="v(x) = \ell^{-3}u_1(\ell x)" />（<InlineMath math="u_1" /> を <InlineMath math="\ell" /> 回、奇拡張して繰り返す）とおくと、<InlineMath math="v'' = -\ell^{-3+2}\,u_1(\ell x)^{1/3} = -v^{1/3}" /> で、<InlineMath math="v(0) = v(1) = 0" /> なので、山が <InlineMath math="\ell" /> 個の解である。<InlineMath math="u_\ell = v" /> とする。</p>
                <p><InlineMath math="u_1" /> を数値で求める。エネルギー保存 <InlineMath math="\tfrac12u'^2 + \tfrac34u^{4/3} = \tfrac34M^{4/3}" />（<InlineMath math="M" /> は最大値）から、<InlineMath math="(0, \tfrac12)" /> での長さは <InlineMath math="M^{1/3}\sqrt{2/3}\,J" />（<InlineMath math="\displaystyle J = \int_0^1(1 - t^{4/3})^{-1/2}dt = 1.7972" />）で、これが <InlineMath math="1/2" /> になる条件から、<InlineMath math="M \approx 0.03956" />、<InlineMath math="u_1'(0) \approx 0.1421" /> である。方程式に <InlineMath math="u" /> をかけて積分すると <InlineMath math="\int u'^2 = \int u^{4/3}" /> なので、<InlineMath math="I(u_1) = (\tfrac12 - \tfrac34)\int u_1^{4/3} = -\tfrac14\int u_1^{4/3}" /> で、数値積分で <InlineMath math="I(u_1) \approx -0.002022" /> である。</p>
                <p>スケーリングにより、<InlineMath math="I(u_\ell) = \ell^{-4}I(u_1)" /> である。たとえば <InlineMath math="I(u_2) = -0.002022/16 \approx -0.0001264" /> で、直接の数値積分とも一致する。値 <InlineMath math="c_\ell = \ell^{-4}I(u_1)" /> は、負で、<InlineMath math="\ell" /> とともに増えて 0 に近づく。これらは相異なる臨界値で、Theorem 3.5-1 の「値が重ならない場合」にあたる。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの結果を、範疇と種数の関係として整理します。</p>

            <ContentBox type="remark" title="範疇と種数の関係">
                <p>範疇は、コンパクトな多様体 <InlineMath math="M" /> 上の <InlineMath math="C^1" /> 級関数の臨界点の個数を、<InlineMath math="\operatorname{cat}(M)" /> 以上と評価します。たとえば、<InlineMath math="\operatorname{cat}(S^n) = 2" />、<InlineMath math="\operatorname{cat}(T^n) = n + 1" />、<InlineMath math="\operatorname{cat}(\mathbb{R}P^n) = n + 1" /> です。証明には、多様体上の勾配流が必要で、ここでは扱いません。この節の種数は、対称性 <InlineMath math="u \mapsto -u" /> をもつ場合に、範疇の代わりをするものです。偶関数 <InlineMath math="I" /> の臨界点の対の個数は、商空間 <InlineMath math="\mathbb{R}P^n" /> の範疇に対応します。</p>
                <p>Theorem 3.5-1 は、<InlineMath math="I" /> が下に有界な場合です。<InlineMath math="I" /> が下に有界でないとき（超線形の場合）には、別のミニマックス値の定義（<InlineMath math="\Gamma_j" /> を、有限次元部分空間との交わりで制御する）が必要で、アンブロセッティ＝ラビノヴィッツの対称峠の定理になります。ここでは扱いません。</p>
                <p>Example 3.5-3 の回転対称な二重井戸が示すように、対称性があると、臨界点が孤立せず、連続族（円周）になることがあります。その場合の「個数」は、種数が 2 であるという情報に置き換わります。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、臨界点理論の存在定理がそろいました。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>範疇 <InlineMath math="\operatorname{cat}_X(A)" /> は、<InlineMath math="A" /> を <InlineMath math="X" /> の中で可縮な閉集合何個で覆えるかの最小数で、<InlineMath math="S^1" /> では <InlineMath math="2" /> である（Example 3.5-1）。単調性、劣加法性（れつかほうせい）、変形で減らないことが成り立つ（Lemma 3.5-1）。</li>
                    <li>種数 <InlineMath math="\gamma(A)" /> は、対称な集合からの奇写像が <InlineMath math="\mathbb{R}^k \setminus \{0\}" /> に入る最小の <InlineMath math="k" /> で、<InlineMath math="\gamma(S^{k-1}) = k" /> はボルスク＝ウラムの定理による（Example 3.5-2）。</li>
                    <li>種数は、奇写像で増えない、劣加法性、コンパクト集合の近傍で変わらない、という性質をもつ（Lemma 3.5-2）。</li>
                    <li>偶汎関数が下に有界で (PS) を満たし、種数が <InlineMath math="m" /> 以上の集合上で負の値をとれば、負の臨界値の臨界点の対が <InlineMath math="m" /> 組以上ある（Theorem 3.5-1）。証明は、変形補題の奇写像版による。</li>
                    <li>劣線形の 2 点境界値問題 <InlineMath math="-u'' = |u|^{p-1}u" />（<InlineMath math="0 < p < 1" />）は、無限個の解をもつ（Theorem 3.5-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
