import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function BorsukUlamTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                地球上のある場所と、その正反対の場所（対蹠点）で、気温と気圧がちょうど等しくなる場所は存在するでしょうか。ボルスク＝ウラムの定理は、気温と気圧が連続に変化する限り、そのような場所が必ず存在することを主張します。この節では、前節までの巻き数の理論を使って、この定理の 2 次元の場合を証明し、その応用として、平面の 2 つの図形を 1 本の直線で同時に二等分できるというハム・サンドイッチ定理を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">奇写像と巻き数</h2>

            <p className="leading-relaxed">
                定理の証明では、対蹠点で符号が逆になる写像を使います。
            </p>

            <ContentBox type="definition" title="Definition 3.4-1 (奇写像)">
                <p>球面 <InlineMath math="S^m \subset \mathbb{R}^{m+1}" /> から <InlineMath math="\mathbb{R}^k" /> への写像 <InlineMath math="h" /> が<b>奇写像（odd map）</b>であるとは、すべての <InlineMath math="x \in S^m" /> について</p>
                <BlockMath math="h(-x) = -h(x)" />
                <p>が成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (奇写像の例)">
                <p><InlineMath math="S^1 \subset \mathbb{C}" /> から <InlineMath math="S^1" /> への写像 <InlineMath math="h(z) = z^k" /> は、<InlineMath math="k" /> が奇数のとき奇写像（<InlineMath math="(-z)^k = -z^k" />）で、<InlineMath math="k" /> が偶数のとき奇写像でない（<InlineMath math="(-z)^k = z^k" />）。共役をとる写像 <InlineMath math="h(z) = \bar{z}" /> も奇写像である。<InlineMath math="t \mapsto h(e^{2\pi i t})" /> の巻き数は、<InlineMath math="h(z) = z^k" /> では <InlineMath math="k" />、<InlineMath math="h(z) = \bar{z}" /> では <InlineMath math="-1" /> で、奇写像の場合（<InlineMath math="k" /> が奇数の <InlineMath math="z^k" /> と <InlineMath math="\bar{z}" />）は、いずれも奇数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 3.4-1 で見た、奇写像の巻き数が奇数になるという現象は、一般に成り立ちます。これが定理の鍵となる補題です。
            </p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (奇写像の巻き数は奇数)">
                <p><InlineMath math="h : S^1 \to S^1" /> が連続な奇写像ならば、閉じた道 <InlineMath math="\gamma(t) = h(e^{2\pi i t})" /> の巻き数 <InlineMath math="\deg \gamma" /> は奇数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma(1) = h(1) = \gamma(0)" /> であるから、<InlineMath math="\gamma" /> は閉じた道である。<InlineMath math="\tilde{\gamma}" /> を <InlineMath math="\gamma" /> の持ち上げとし、<InlineMath math="0 \leqq t \leqq 1/2" /> で <InlineMath math="d(t) = \tilde{\gamma}(t + 1/2) - \tilde{\gamma}(t)" /> とおく。<InlineMath math="h" /> が奇写像であるから、</p>
                <BlockMath math="\gamma\left(t + \tfrac{1}{2}\right) = h(-e^{2\pi i t}) = -h(e^{2\pi i t}) = -\gamma(t)" />
                <p>であり、<InlineMath math="p(d(t)) = \gamma(t + 1/2)/\gamma(t) = -1" /> となる。したがって <InlineMath math="d(t) \in \mathbb{Z} + 1/2" /> で、<InlineMath math="d" /> は連続であるから、ある整数 <InlineMath math="k" /> について <InlineMath math="d(t) = k + 1/2" /> で一定である。</p>
                <BlockMath math="\deg \gamma = \tilde{\gamma}(1) - \tilde{\gamma}(0) = d(1/2) + d(0) = 2k + 1" />
                <p>であるから、<InlineMath math="\deg \gamma" /> は奇数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                一方、円周上の写像が円板全体に連続に拡張できるならば、その巻き数は <InlineMath math="0" /> になります。拡張された写像で円板を縮めれば、円周上の閉じた道が 1 点につぶれるからです。
            </p>

            <ContentBox type="lemma" title="Lemma 3.4-2 (拡張できる写像の巻き数は 0)">
                <p><InlineMath math="h : S^1 \to S^1" /> が、連続写像 <InlineMath math="H : D^2 \to S^1" /> に拡張できる（<InlineMath math="H|_{S^1} = h" />）ならば、<InlineMath math="\gamma(t) = h(e^{2\pi i t})" /> の巻き数は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F(t, s) = H(s\,e^{2\pi i t})" /> は <InlineMath math="I \times I" /> から <InlineMath math="S^1 \subset \mathbb{C} \setminus \{0\}" /> への連続写像で、<InlineMath math="F(0, s) = H(s) = F(1, s)" /> を満たす。<InlineMath math="F(\cdot, 0)" /> は定数 <InlineMath math="H(0)" />、<InlineMath math="F(\cdot, 1) = \gamma" /> であるから、Lemma 3.2-1 により <InlineMath math="\deg \gamma = n(\gamma) = n(F(\cdot, 0)) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-2 (恒等写像は拡張できない)">
                <p><InlineMath math="h = \mathrm{id}_{S^1}" /> の巻き数は <InlineMath math="1" /> であるから、Lemma 3.4-2 により <InlineMath math="h" /> は <InlineMath math="D^2" /> から <InlineMath math="S^1" /> への連続写像に拡張できない。これは、Lemma 3.3-1（円板から円周へのレトラクションは存在しない）の別証明を与える。一方、<InlineMath math="h(z) = z^3" /> も、巻き数が <InlineMath math="3 \neq 0" /> であるから拡張できないが、定値写像 <InlineMath math="h \equiv 1" /> は巻き数 <InlineMath math="0" /> で、定値写像に拡張できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボルスク＝ウラムの定理</h2>

            <p className="leading-relaxed">
                2 つの補題から、「奇写像であり、かつ円板に拡張できる」という 2 つの性質が両立しないことがわかります。これを球面の上半球に適用します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (ボルスク＝ウラムの定理（2 次元）)">
                <p>連続写像 <InlineMath math="f : S^2 \to \mathbb{R}^2" /> に対し、次を満たす点 <InlineMath math="x \in S^2" /> が存在する。</p>
                <BlockMath math="f(x) = f(-x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての <InlineMath math="x" /> で <InlineMath math="f(x) \neq f(-x)" /> と仮定する。</p>
                <BlockMath math="g(x) = \frac{f(x) - f(-x)}{|f(x) - f(-x)|}" />
                <p>は <InlineMath math="S^2" /> から <InlineMath math="S^1" /> への連続写像で、<InlineMath math="g(-x) = -g(x)" /> を満たす。</p>
                <p className="mt-4">赤道 <InlineMath math="\{(w, 0) : w \in S^1\}" /> への制限 <InlineMath math="h(w) = g(w, 0)" /> は、<InlineMath math="S^1" /> から <InlineMath math="S^1" /> への連続な奇写像であるから、Lemma 3.4-1 により、巻き数は奇数である。一方、連続写像 <InlineMath math="k : D^2 \to S^2" />、<InlineMath math="k(u, v) = (u, v, \sqrt{1 - u^2 - v^2})" /> を用いると、<InlineMath math="H = g \circ k : D^2 \to S^1" /> は連続で、<InlineMath math="|(u, v)| = 1" /> では <InlineMath math="H(u, v) = h(u, v)" /> である。したがって <InlineMath math="h" /> は円板に拡張できて、Lemma 3.4-2 により、巻き数は <InlineMath math="0" /> である。これは巻き数が奇数であることに矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (ボルスク＝ウラムの定理の例と応用)">
                <p><InlineMath math="f(x, y, z) = (x, y)" /> のとき、<InlineMath math="f(p) = f(-p)" /> となるのは <InlineMath math="x = y = 0" /> のときで、北極と南極 <InlineMath math="(0, 0, \pm 1)" /> である。<InlineMath math="f(x, y, z) = (x + z^2,\ yz)" /> のとき、<InlineMath math="f(-p) = (-x + z^2,\ yz)" /> であるから、<InlineMath math="f(p) = f(-p)" /> は <InlineMath math="x = 0" /> と同値で、大円 <InlineMath math="\{x = 0\}" /> 全体が条件を満たす。</p>
                <p>地球を <InlineMath math="S^2" /> とみなし、各点の気温と気圧の組を <InlineMath math="f : S^2 \to \mathbb{R}^2" /> とみなす。気温と気圧が連続に変化するならば、Theorem 3.4-1 により、気温と気圧が対蹠点でも同時に等しい点が、必ず存在する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハム・サンドイッチ定理</h2>

            <p className="leading-relaxed">
                ボルスク＝ウラムの定理の応用として、パンとハムを 1 回の包丁で同時に二等分できることを示します。平面の 2 つの図形（パンとハムの断面）を、1 本の直線で同時に二等分する、という定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (ハム・サンドイッチ定理（2 次元）)">
                <p>面積が有限で正の、2 つの可測集合 <InlineMath math="A_1, A_2 \subset \mathbb{R}^2" /> に対し、直線 <InlineMath math="L" /> で、<InlineMath math="L" /> の両側で、<InlineMath math="A_1" /> と <InlineMath math="A_2" /> の面積を、ともに二等分するものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu" /> を面積（ルベーグ測度）とする。<InlineMath math="u = (u_1, u_2, u_3) \in S^2" /> に対し、</p>
                <BlockMath math="H_u = \{x \in \mathbb{R}^2 : u_1x_1 + u_2x_2 < u_3\}, \qquad f_i(u) = \mu(A_i \cap H_u)" />
                <p>とおく。<InlineMath math="(u_1, u_2) \neq (0, 0)" /> のとき、<InlineMath math="H_u" /> は直線 <InlineMath math="\{u_1x_1 + u_2x_2 = u_3\}" /> の片側の半平面である。<InlineMath math="u = (0, 0, 1)" /> のとき <InlineMath math="H_u = \mathbb{R}^2" />、<InlineMath math="u = (0, 0, -1)" /> のとき <InlineMath math="H_u = \varnothing" /> である。</p>
                <p className="mt-4">連続性：<InlineMath math="u^{(k)} \to u" /> とする。<InlineMath math="(u_1, u_2) \neq (0, 0)" /> のとき、直線の外の点 <InlineMath math="x" /> では、十分大きな <InlineMath math="k" /> で <InlineMath math="x \in H_{u^{(k)}}" /> と <InlineMath math="x \in H_u" /> が同値で、直線は面積 <InlineMath math="0" /> であるから、<InlineMath math="1_{H_{u^{(k)}}} \to 1_{H_u}" /> は、ほとんどすべての点で成り立つ。<InlineMath math="u = (0, 0, \pm 1)" /> のときは、すべての <InlineMath math="x" /> で成り立つ。<InlineMath math="1_{A_i}" /> は可積分であるから、有界収束定理（優収束定理）により <InlineMath math="f_i(u^{(k)}) \to f_i(u)" /> で、<InlineMath math="f_i" /> は連続である。</p>
                <p className="mt-4">奇性：<InlineMath math="H_{-u} = \{u_1x_1 + u_2x_2 > u_3\}" /> であるから、<InlineMath math="(u_1, u_2) \neq (0, 0)" /> のとき、<InlineMath math="H_u" /> と <InlineMath math="H_{-u}" /> は、面積 <InlineMath math="0" /> の直線を除いて <InlineMath math="\mathbb{R}^2" /> を二分し、<InlineMath math="f_i(u) + f_i(-u) = \mu(A_i)" /> である。<InlineMath math="u = (0, 0, \pm 1)" /> でも、同じ式が成り立つ（<InlineMath math="H_u" /> と <InlineMath math="H_{-u}" /> の一方が <InlineMath math="\mathbb{R}^2" />、他方が空集合）。したがって、<InlineMath math="g_i(u) = f_i(u) - \mu(A_i)/2" /> は <InlineMath math="g_i(-u) = -g_i(u)" /> を満たす。</p>
                <p className="mt-4"><InlineMath math="g = (g_1, g_2) : S^2 \to \mathbb{R}^2" /> は連続であるから、Theorem 3.4-1 により <InlineMath math="g(u) = g(-u) = -g(u)" /> となる <InlineMath math="u" /> が存在し、<InlineMath math="g(u) = 0" />、すなわち <InlineMath math="f_i(u) = \mu(A_i)/2" />（<InlineMath math="i = 1, 2" />）である。<InlineMath math="u = (0, 0, \pm 1)" /> とすると、<InlineMath math="f_i(u) \in \{0, \mu(A_i)\}" /> が <InlineMath math="\mu(A_i)/2 > 0" /> に等しくなれず矛盾するから、<InlineMath math="(u_1, u_2) \neq (0, 0)" /> である。したがって直線 <InlineMath math="L = \{u_1x_1 + u_2x_2 = u_3\}" /> が、<InlineMath math="A_1, A_2" /> の面積を、ともに二等分する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-4 (2 つの円板の二等分)">
                <p><InlineMath math="A_1" /> を中心 <InlineMath math="(0, 0)" />、<InlineMath math="A_2" /> を中心 <InlineMath math="(4, 0)" />、ともに半径 <InlineMath math="1" /> の円板とする。中心を通る直線 <InlineMath math="y = 0" /> は、各円板を面積 <InlineMath math="\pi/2" /> ずつの 2 つの半円板に分けるから、<InlineMath math="A_1, A_2" /> を同時に二等分する。これは、<InlineMath math="u = (0, 1, 0)" />（<InlineMath math="H_u = \{y < 0\}" />）に対応し、<InlineMath math="f_1(u) = f_2(u) = \pi/2" /> である。一方、直線 <InlineMath math="x = 2" /> は、各円板の全体を一方の側に置くから、どちらも二等分しない。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>2 つの円板 <InlineMath math="A_1,A_2" /> と、直線 <InlineMath math="y=0" />、<InlineMath math="x=2" />。</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="ボルスク＝ウラムの定理の一般化と意義">
                <p>ボルスク＝ウラムの定理は、一般に、連続写像 <InlineMath math="S^n \to \mathbb{R}^n" /> について成り立ちます。<InlineMath math="n \geqq 3" /> の場合は、基本群ではなく、ホモロジー群や写像度（代数的トポロジー）を用います。この定理の <InlineMath math="n" /> 次元版から、<InlineMath math="\mathbb{R}^n" /> の <InlineMath math="n" /> 個の可測集合を、1 枚の超平面で同時に二等分できる、一般のハム・サンドイッチ定理が従います。名前は、<InlineMath math="n = 3" /> のとき、パン 2 枚とハムを 1 回の包丁で同時に二等分できる、という主張に由来します。また、これらの定理は、ネックレスの公平な分割など、組合せ論の問題にも応用されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「ボルスク＝ウラムの定理」を学びました。大切な点を次に整理します。続く §3.5 では「ジョルダン曲線定理」に進みます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円周から円周への連続な奇写像の巻き数は奇数である（Lemma 3.4-1）。円板に拡張できる写像の巻き数は <InlineMath math="0" /> である（Lemma 3.4-2）。</li>
                    <li>連続写像 <InlineMath math="S^2 \to \mathbb{R}^2" /> は、対蹠点で同じ値をとる点をもつ（Theorem 3.4-1）。</li>
                    <li>この定理から、平面の面積が有限で正の 2 つの図形は、1 本の直線で同時に二等分できる（Theorem 3.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
