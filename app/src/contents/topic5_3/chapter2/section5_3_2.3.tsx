import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BorsukUlamTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">地球の表面で、温度と気圧という 2 つの連続な量を測るとき、地球の正反対の 2 点で、温度も気圧もまったく同じになるものが、必ず存在します。これは、ボルスク＝ウラムの定理の例で、一見すると不動点定理とは関係がなさそうですが、証明には、写像度が使われます。</p>

            <p className="leading-relaxed">この節では、まず、球対称な領域上の奇写像（<InlineMath math="f(-x) = -f(x)" /> をみたす写像）の写像度が、奇数になることを示します。次に、これからボルスク＝ウラムの定理を導き、その帰結として、球面の被覆に関するリュステルニク＝シュニレルマンの定理を証明します。写像度の理論が、組合せ論的な結果にも応用できることを見ます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">奇写像の写像度</h2>

            <p className="leading-relaxed">対称な領域と、奇写像を、次のように定めます。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (対称領域と奇写像)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> が、<InlineMath math="x \in \Omega" /> ならば <InlineMath math="-x \in \Omega" /> を満たすとき、<b>対称</b>であるという。対称な領域 <InlineMath math="\Omega" /> 上の写像 <InlineMath math="f" /> が、次を満たすとき、<b>奇写像</b>という。</p>
                <BlockMath math="f(-x) = -f(x)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (奇写像の例)">
                <p>線形写像 <InlineMath math="f(x) = Ax" /> は奇写像で、<InlineMath math="A" /> が可逆なら、単位球 <InlineMath math="\Omega" /> で <InlineMath math="\deg(f, \Omega, 0) = \operatorname{sgn}\det A = \pm 1" /> である。複素平面上の <InlineMath math="f(z) = z^3" /> も奇写像で、<InlineMath math="f(z) = y" /> の 3 個の解がすべて <InlineMath math="J_f = 9|z|^4 > 0" /> なので、<InlineMath math="y \ne 0" /> の小さい値で <InlineMath math="\deg = 3" /> である。いずれも奇数である。一方、<InlineMath math="f(z) = z^2" /> は、偶写像（<InlineMath math="f(-z) = f(z)" />）で、<InlineMath math="\deg = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">奇写像の写像度が奇数になることを示すには、まず、奇写像を、原点で正則であるように、わずかに動かす必要があります。次の補題が、その準備です。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (奇写像の摂動)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界な対称開集合で <InlineMath math="0 \in \Omega" /> とし、<InlineMath math="g: \mathbb{R}^n \to \mathbb{R}^n" /> を、奇写像で <InlineMath math="C^\infty" /> 級とする。<InlineMath math="n \times n" /> 実行列 <InlineMath math="A" /> に対し、<InlineMath math="g_A(x) = g(x) + Ax" /> とおく。このとき、ほとんどすべての <InlineMath math="A" /> について、次の 2 つが成り立つ。</p>
                <p>(1) <InlineMath math="J_{g_A}(0) \ne 0" /> である。</p>
                <p>(2) <InlineMath math="g_A(x) = 0" /> となる <InlineMath math="x \in \Omega \setminus \{0\}" /> では、すべて <InlineMath math="J_{g_A}(x) \ne 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\det(Dg(0) + A)" /> は、<InlineMath math="A" /> の成分の、恒等的に <InlineMath math="0" /> ではない多項式なので、その零点集合は測度 <InlineMath math="0" /> である。</p>
                <p>(2) <InlineMath math="U_j = \{x \in \Omega : x_j \ne 0\}" /> とおく。<InlineMath math="\displaystyle \Omega \setminus \{0\} = \bigcup_jU_j" /> である。<InlineMath math="(x, \tilde{A}) \in U_j \times \mathbb{R}^{n \times (n-1)}" />（<InlineMath math="\tilde{A}" /> は第 <InlineMath math="j" /> 列を除いた行列）に対し、第 <InlineMath math="j" /> 列を次のように定めた行列を <InlineMath math="A" /> とし、写像 <InlineMath math="\rho_j(x, \tilde{A}) = A" /> を考える。</p>
                <BlockMath math="A_{ij} = -\frac{g_i(x) + \sum_{l \ne j}A_{il}x_l}{x_j}\qquad (i = 1, \dots, n)" />
                <p><InlineMath math="\rho_j" /> は <InlineMath math="C^1" /> 級で、定義域も値域も <InlineMath math="n^2" /> 次元である。<InlineMath math="g(x) + Ax = 0" /> ならば、<InlineMath math="A" /> の第 <InlineMath math="j" /> 列は、この式で与えられる。逆に、この式で第 <InlineMath math="j" /> 列を定めた <InlineMath math="A" /> では <InlineMath math="g(x) + Ax = 0" /> である。</p>
                <p><InlineMath math="\rho_j" /> のヤコビ行列を計算する。第 <InlineMath math="j" /> 列以外の成分は <InlineMath math="\tilde{A}" /> そのものなので、<InlineMath math="x" /> で微分すると <InlineMath math="0" /> で、<InlineMath math="\tilde{A}" /> で微分すると単位行列である。第 <InlineMath math="j" /> 列を <InlineMath math="x_k" /> で微分すると、<InlineMath math="\partial A_{ij}/\partial x_k = -\bigl(\partial_kg_i + A_{ik}\bigr)/x_j" />（<InlineMath math="k \ne j" /> のときは直接、<InlineMath math="k = j" /> のときは <InlineMath math="A_{ij}" /> の式を使って）である。したがって、ヤコビ行列は、ブロックの三角行列で、行列式は <InlineMath math="(-1/x_j)^n\det(Dg(x) + A)" /> に等しい。よって、<InlineMath math="\rho_j(x, \tilde{A}) = A" /> が臨界点であることは、<InlineMath math="\det(Dg(x) + A) = 0" /> と同値である。</p>
                <p>Lemma 2.1-1（サードの定理）を <InlineMath math="\rho_j" /> に適用すると、<InlineMath math="\rho_j" /> の臨界値の集合 <InlineMath math="N_j" /> は、測度が <InlineMath math="0" /> である。<InlineMath math="A \notin N_1 \cup \dots \cup N_n" /> とし、<InlineMath math="x \in \Omega \setminus \{0\}" /> が <InlineMath math="g_A(x) = 0" /> を満たすとする。<InlineMath math="x_j \ne 0" /> となる <InlineMath math="j" /> を選び、<InlineMath math="\tilde{A}" /> を <InlineMath math="A" /> から第 <InlineMath math="j" /> 列を除いたものとすると、<InlineMath math="\rho_j(x, \tilde{A}) = A" /> で、<InlineMath math="A" /> は臨界値ではないので、<InlineMath math="\det(Dg(x) + A) = J_{g_A}(x) \ne 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使って、奇写像の写像度が奇数であることを示します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (ボルスクの奇写像定理)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界な対称開集合で <InlineMath math="0 \in \Omega" /> とし、<InlineMath math="f \in C(\overline{\Omega}; \mathbb{R}^n)" /> を奇写像で、<InlineMath math="0 \notin f(\partial\Omega)" /> を満たすものとする。このとき、<InlineMath math="\deg(f, \Omega, 0)" /> は奇数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle d = \min_{x \in \partial\Omega}|f(x)| > 0" />、<InlineMath math="\displaystyle R = \max_{x \in \overline{\Omega}}|x|" /> とする。<InlineMath math="\Omega" /> が対称なので、<InlineMath math="\overline{\Omega}" /> も対称である。<InlineMath math="f" /> を一様に近似する <InlineMath math="g_0 \in C^\infty(\mathbb{R}^n; \mathbb{R}^n)" /> で、<InlineMath math="\|g_0 - f\|_\infty < d/2" /> のものを取り、<InlineMath math="g(x) = \tfrac{1}{2}(g_0(x) - g_0(-x))" /> とする。<InlineMath math="g" /> は奇写像で、<InlineMath math="f" /> が奇写像であることから、<InlineMath math="|g(x) - f(x)| = \tfrac{1}{2}|(g_0 - f)(x) - (g_0 - f)(-x)| < d/2" /> である。</p>
                <p>Lemma 2.3-1 により、<InlineMath math="\|A\| < d/(4R)" /> で、(1)、(2) を満たす <InlineMath math="A" /> が存在する。<InlineMath math="h = g_A" /> とすると、<InlineMath math="h" /> は奇写像で、<InlineMath math="\|h - f\|_\infty < d/2 + d/4 < d" /> である。したがって、<InlineMath math="0 \notin h(\partial\Omega)" /> で、Definition 2.2-2 により、<InlineMath math="\deg(f, \Omega, 0) = \deg(h, \Omega, 0)" /> である。<InlineMath math="h" /> は奇写像なので、<InlineMath math="h(0) = 0" /> で、<InlineMath math="0" /> は <InlineMath math="h" /> の正則な零点である。<InlineMath math="h(x) = 0" /> ならば <InlineMath math="h(-x) = 0" /> で、<InlineMath math="h" /> が奇写像なので <InlineMath math="Dh" /> は偶関数、すなわち <InlineMath math="Dh(-x) = Dh(x)" /> で、<InlineMath math="J_h(-x) = J_h(x)" /> である。零点 <InlineMath math="x \ne 0" /> は、<InlineMath math="\pm x" /> の対になり、同じ符号 <InlineMath math="\operatorname{sgn}J_h" /> を与える。よって、次の形になり、奇数である。</p>
                <BlockMath math="\deg(h, \Omega, 0) = \operatorname{sgn}J_h(0) + 2\sum_{\text{対}}\operatorname{sgn}J_h(x)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">奇写像定理は、方程式の可解性を、写像の増大度という簡単な条件から示すのに使えます。</p>

            <ContentBox type="example" title="Example 2.3-2 (奇写像の全射性)">
                <p><InlineMath math="f(x_1, x_2) = (x_1^3 + x_2,\ x_2^3 - x_1)" /> は <InlineMath math="\mathbb{R}^2" /> 上の奇写像で、<InlineMath math="\langle f(x), x\rangle = x_1^4 + x_2^4 \ge |x|^4/2" /> なので、<InlineMath math="|x| \to \infty" /> で <InlineMath math="|f(x)| \to \infty" /> である。任意の <InlineMath math="y \in \mathbb{R}^2" /> に対し、<InlineMath math="R" /> を、<InlineMath math="\partial B_R" /> 上で <InlineMath math="|f| > |y|" /> となるように取ると、<InlineMath math="H(t, x) = f(x) - ty" /> は <InlineMath math="\partial B_R" /> 上で <InlineMath math="0" /> にならず、Theorem 2.2-2 (4) と Theorem 2.3-1 により、<InlineMath math="\deg(f, B_R, y) = \deg(f, B_R, 0)" /> は奇数で <InlineMath math="0" /> ではない。したがって、<InlineMath math="f(x) = y" /> は解をもつ。つまり、<InlineMath math="f" /> は全射である。たとえば、<InlineMath math="y = (1, 0)" /> の方程式 <InlineMath math="x_1^3 + x_2 = 1" />、<InlineMath math="x_2^3 - x_1 = 0" /> には、解が存在する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボルスク＝ウラムの定理</h2>

            <p className="leading-relaxed">奇写像定理から、球面から低次元の空間への連続写像についての、次の定理が導かれます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (ボルスク＝ウラムの定理)">
                <p><InlineMath math="S^n = \{x \in \mathbb{R}^{n+1} : |x| = 1\}" /> とし、<InlineMath math="g: S^n \to \mathbb{R}^n" /> を連続とする。このとき、次を満たす <InlineMath math="x \in S^n" /> が存在する。</p>
                <BlockMath math="g(x) = g(-x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての <InlineMath math="x" /> で <InlineMath math="g(x) \ne g(-x)" /> だとして矛盾を導く。<InlineMath math="h(x) = g(x) - g(-x)" /> は、<InlineMath math="S^n" /> 上の連続な奇写像で、どこでも <InlineMath math="0" /> にならない。</p>
                <p><InlineMath math="B^n" /> を <InlineMath math="\mathbb{R}^n" /> の閉単位球とし、<InlineMath math="f(u) = h\bigl(u, \sqrt{1 - |u|^2}\bigr)" />（<InlineMath math="u \in B^n" />、上半球面への持ち上げ）とおく。<InlineMath math="f" /> は連続で、<InlineMath math="B^n" /> のどこでも <InlineMath math="0" /> にならない。<InlineMath math="\partial B^n" /> 上では、<InlineMath math="f(u) = h(u, 0)" /> で、<InlineMath math="h" /> が奇写像なので、<InlineMath math="f(-u) = -f(u)" /> である。<InlineMath math="\tilde{f}(u) = \tfrac{1}{2}(f(u) - f(-u))" /> とおくと、<InlineMath math="\tilde{f}" /> は <InlineMath math="B^n" /> 上の奇写像で、<InlineMath math="\partial B^n" /> 上で <InlineMath math="f" /> に一致する。</p>
                <p>Theorem 2.3-1 により、<InlineMath math="\deg(\tilde{f}, B^n, 0)" /> は奇数で、<InlineMath math="0" /> でない。Theorem 2.2-2 (5) により、<InlineMath math="\deg(f, B^n, 0) = \deg(\tilde{f}, B^n, 0) \ne 0" /> で、(2) により <InlineMath math="f" /> は <InlineMath math="B^n" /> に零点をもつ。これは、<InlineMath math="f" /> がどこでも <InlineMath math="0" /> にならないことに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ボルスク＝ウラムの定理を、最も簡単な場合と、地球の温度と気圧の例で確かめます。</p>

            <ContentBox type="example" title="Example 2.3-3 (赤道の温度)">
                <p><InlineMath math="n = 1" /> の場合、<InlineMath math="S^1" />（地球の赤道）上の連続関数 <InlineMath math="g" />（温度）に対し、<InlineMath math="g(x) = g(-x)" /> となる、正反対の 2 点 <InlineMath math="x" />、<InlineMath math="-x" /> が存在する。これは、中間値の定理から直接分かる。<InlineMath math="h(\theta) = g(\theta) - g(\theta + \pi)" /> は <InlineMath math="h(\theta + \pi) = -h(\theta)" /> を満たすので、<InlineMath math="h(0)" /> と <InlineMath math="h(\pi)" /> は符号が逆（または <InlineMath math="0" />）で、<InlineMath math="[0, \pi]" /> に <InlineMath math="h" /> の零点がある。</p>
                <p><InlineMath math="n = 2" />（地球の表面 <InlineMath math="S^2" />）では、温度と気圧の組 <InlineMath math="g = (T, P): S^2 \to \mathbb{R}^2" /> に対し、Theorem 2.3-2 により、<InlineMath math="T" /> も <InlineMath math="P" /> も等しい正反対の 2 点が存在する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被覆と奇写像への帰結</h2>

            <p className="leading-relaxed">ボルスク＝ウラムの定理から、球面の被覆についての次の定理が従います。</p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (球面から球面への奇写像)">
                <p><InlineMath math="n \ge 1" /> とする。連続な奇写像 <InlineMath math="p: S^n \to S^{n-1}" /> は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在するとして、<InlineMath math="S^{n-1} \subset \mathbb{R}^n" /> とみて、<InlineMath math="p" /> を <InlineMath math="S^n \to \mathbb{R}^n" /> の写像に Theorem 2.3-2 を適用する。<InlineMath math="p(x) = p(-x)" /> となる <InlineMath math="x" /> が存在するが、<InlineMath math="p" /> は奇写像なので <InlineMath math="p(-x) = -p(x)" /> で、<InlineMath math="p(x) = 0" /> となり、<InlineMath math="|p(x)| = 1" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の被覆に関する、リュステルニク＝シュニレルマン＝ボルスクの定理を導きます。</p>

            <ContentBox type="corollary" title="Corollary 2.3-2 (リュステルニク＝シュニレルマン＝ボルスクの被覆定理)">
                <p><InlineMath math="S^n" /> が、<InlineMath math="n + 1" /> 個の閉集合 <InlineMath math="F_1, \dots, F_{n+1}" /> で覆われているとする。このとき、ある <InlineMath math="F_i" /> は、正反対の 2 点 <InlineMath math="x" />、<InlineMath math="-x" /> を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(x) = \bigl(\operatorname{dist}(x, F_1), \dots, \operatorname{dist}(x, F_n)\bigr)" /> とおくと、<InlineMath math="g: S^n \to \mathbb{R}^n" /> は連続である。Theorem 2.3-2 により、<InlineMath math="g(x) = g(-x)" /> となる <InlineMath math="x" /> が存在する。</p>
                <p>ある <InlineMath math="i \le n" /> で <InlineMath math="\operatorname{dist}(x, F_i) = 0" /> ならば、<InlineMath math="x \in F_i" /> で、<InlineMath math="\operatorname{dist}(-x, F_i) = 0" /> から <InlineMath math="-x \in F_i" />（<InlineMath math="F_i" /> は閉集合）となり、<InlineMath math="F_i" /> が <InlineMath math="x" />、<InlineMath math="-x" /> を含む。そうでなければ、<InlineMath math="i \le n" /> では <InlineMath math="x \notin F_i" />、<InlineMath math="-x \notin F_i" /> なので、<InlineMath math="x" /> と <InlineMath math="-x" /> は、どちらも <InlineMath math="F_{n+1}" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">被覆定理を、最も簡単な円周の場合で確かめます。</p>

            <ContentBox type="example" title="Example 2.3-4 (円周の被覆)">
                <p><InlineMath math="S^1" /> を、2 個の閉弧 <InlineMath math="F_1" />、<InlineMath math="F_2" /> で覆う。<InlineMath math="n = 1" /> なので、Corollary 2.3-2 により、どちらかの弧は、正反対の 2 点を含む。したがって、その弧の長さは <InlineMath math="\pi" /> 以上である。たとえば、<InlineMath math="F_1" /> を、角 <InlineMath math="\theta" /> が <InlineMath math="[-\pi/2, \pi/2]" /> の弧、<InlineMath math="F_2" /> を、<InlineMath math="[\pi/2, 3\pi/2]" /> の弧とすると、<InlineMath math="F_1" /> は <InlineMath math="\theta = \pm\pi/2" /> の対を含み、<InlineMath math="F_2" /> も同じ対を含む。</p>
            </ContentBox>

            <p className="leading-relaxed">ボルスク＝ウラムの定理の背景と、他の分野への広がりを整理しておきます。</p>

            <ContentBox type="remark" title="ボルスク＝ウラムの定理の諸形態">
                <p>ボルスク＝ウラムの定理は、ボルスク（Borsuk）が 1933 年に証明しました。実は、ウラム（Ulam）が予想したものです。ここでの証明は、写像度という解析的な道具によるものですが、位相幾何学では、ホモロジーや <InlineMath math="\mathbb{Z}_2" /> 同変な理論を使う証明もあり、組合せ論的な証明（タッカーの補題）もあります。</p>
                <p>帰結として、ハムサンドイッチ定理（任意の 3 つの有界な体積をもつ集合を、1 枚の平面で同時に二等分できる）や、グラフの彩色数に関する、ロヴァーシュ（Lovász）によるクネザー予想の証明があります。これらは、写像度の言葉では、奇写像の写像度の偶奇性の応用です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、奇写像の写像度が奇数であることを証明し、ボルスク＝ウラムの定理と、球面の被覆の定理を導きました。次の節では、写像度を、無限次元の空間に拡張します。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対称領域上の奇写像の写像度は、奇数である（Theorem 2.3-1）。</li>
                    <li>球面から低次元の空間への連続写像は、正反対の 2 点で同じ値をとる（Theorem 2.3-2）。</li>
                    <li>球面から球面への連続な奇写像は存在せず、球面の <InlineMath math="n + 1" /> 個の閉被覆は、正反対の 2 点を含む閉集合をもつ（Corollary 2.3-1、2.3-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
