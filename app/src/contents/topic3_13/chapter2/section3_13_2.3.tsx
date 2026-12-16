import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ChangeOfBasePointAndSimplyConnected() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                基本群 <InlineMath math="\pi_1(X, x_0)" /> の定義には、基点 <InlineMath math="x_0" /> が含まれています。基点を変えると基本群はどう変わるのでしょうか。この節ではまず、弧状連結な空間では、基点を変えても基本群は同型であることを示します。次に、ホモトピックな写像が誘導する準同型の関係を調べ、ホモトピー同値な空間の基本群が同型になることを導きます。最後に、基本群が自明な単連結空間を定義します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基点の変更による同型</h2>

            <p className="leading-relaxed">
                <InlineMath math="x_0" /> から <InlineMath math="x_1" /> への道 <InlineMath math="\gamma" /> があれば、<InlineMath math="x_1" /> を基点とするループ <InlineMath math="\bar{\gamma} * \alpha * \gamma" /> と、<InlineMath math="x_0" /> を基点とする <InlineMath math="\alpha" /> を対応させることができます。道ホモトピー類に対しては結合律が成り立つので（Proposition 2.2-2 (2)）、以下では括弧を省略します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (基点変更の同型)">
                <p><InlineMath math="\gamma" /> を <InlineMath math="x_0" /> から <InlineMath math="x_1" /> への道とするとき、</p>
                <BlockMath math="\begin{aligned} \varphi_\gamma &: \pi_1(X, x_0) \to \pi_1(X, x_1), \\ \varphi_\gamma([\alpha]) &= [\bar{\gamma} * \alpha * \gamma] \end{aligned}" />
                <p>は群の同型写像である。特に、<InlineMath math="X" /> が弧状連結ならば、<InlineMath math="\pi_1(X, x_0)" /> の同型類は基点 <InlineMath math="x_0" /> の取り方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\bar{\gamma} * \alpha * \gamma" /> は <InlineMath math="x_1" /> を基点とするループで、<InlineMath math="\varphi_\gamma" /> は Proposition 2.2-2 (1) により well-defined である。</p>
                <p className="mt-4">準同型性：Proposition 2.2-2 (3)、(4) により <InlineMath math="\gamma * \bar{\gamma} \simeq_p c_{x_0}" /> であるから、</p>
                <BlockMath math="\begin{aligned} \varphi_\gamma([\alpha])\,\varphi_\gamma([\beta]) &= [\bar{\gamma} * \alpha * \gamma * \bar{\gamma} * \beta * \gamma] \\ &= [\bar{\gamma} * \alpha * c_{x_0} * \beta * \gamma] \\ &= [\bar{\gamma} * \alpha * \beta * \gamma] = \varphi_\gamma([\alpha][\beta]) \end{aligned}" />
                <p>である。</p>
                <p className="mt-4">全単射性：<InlineMath math="\bar{\gamma}" /> は <InlineMath math="x_1" /> から <InlineMath math="x_0" /> への道で、<InlineMath math="\varphi_{\bar{\gamma}}([\delta]) = [\gamma * \delta * \bar{\gamma}]" /> である。同様の計算により、<InlineMath math="\varphi_{\bar{\gamma}} \circ \varphi_\gamma = \mathrm{id}" /> かつ <InlineMath math="\varphi_\gamma \circ \varphi_{\bar{\gamma}} = \mathrm{id}" /> が成り立つ。したがって <InlineMath math="\varphi_\gamma" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.3-1 (道の取り方による違いは共役)">
                <p><InlineMath math="\gamma" /> が <InlineMath math="x_0" /> を基点とするループのとき、<InlineMath math="\varphi_\gamma" /> は <InlineMath math="\pi_1(X, x_0)" /> の自己同型で、</p>
                <BlockMath math="\varphi_\gamma(a) = [\gamma]^{-1}\,a\,[\gamma]" />
                <p>（<InlineMath math="a \in \pi_1(X, x_0)" />）と、共役による写像（内部自己同型）になる。同様に、<InlineMath math="x_0" /> から <InlineMath math="x_1" /> への 2 つの道 <InlineMath math="\gamma, \gamma'" /> について、<InlineMath math="u = [\bar{\gamma} * \gamma'] \in \pi_1(X, x_1)" /> とおくと、<InlineMath math="\varphi_{\gamma'}(a) = u^{-1}\varphi_\gamma(a)\,u" /> である。したがって、基本群が可換ならば、<InlineMath math="\varphi_\gamma" /> は道 <InlineMath math="\gamma" /> の取り方によらない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、ホモトピックな 2 つの写像が、基本群の準同型にどう反映されるかを調べます。ホモトピーの途中で基点が動くので、その軌跡の道による基点変更が必要になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (ホモトピックな写像の誘導準同型)">
                <p><InlineMath math="H : X \times I \to Y" /> を連続写像 <InlineMath math="f, g : X \to Y" /> の間のホモトピー、<InlineMath math="x_0 \in X" /> とし、<InlineMath math="h(s) = H(x_0, s)" /> を <InlineMath math="f(x_0)" /> から <InlineMath math="g(x_0)" /> への道とする。このとき、次が成り立つ。</p>
                <BlockMath math="g_* = \varphi_h \circ f_*" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha" /> を <InlineMath math="x_0" /> を基点とするループとし、<InlineMath math="K(t, s) = H(\alpha(t), s)" /> とおく。<InlineMath math="K : I \times I \to Y" /> は連続で、<InlineMath math="K(t, 0) = f(\alpha(t))" />、<InlineMath math="K(t, 1) = g(\alpha(t))" />、<InlineMath math="K(0, s) = K(1, s) = H(x_0, s) = h(s)" /> である。</p>
                <p className="mt-4">正方形 <InlineMath math="I \times I" /> の中に、下辺 <InlineMath math="b(t) = (t, 0)" />、右辺 <InlineMath math="r(s) = (1, s)" />、左辺 <InlineMath math="l(s) = (0, s)" />、上辺 <InlineMath math="u(t) = (t, 1)" /> の 4 つの道をとる。<InlineMath math="b * r" /> と <InlineMath math="l * u" /> は、ともに <InlineMath math="(0, 0)" /> から <InlineMath math="(1, 1)" /> への道で、<InlineMath math="I \times I" /> は凸であるから、Example 2.2-1 により <InlineMath math="b * r \simeq_p l * u" /> である。これに連続写像 <InlineMath math="K" /> を合成して、</p>
                <BlockMath math="(f \circ \alpha) * h \simeq_p h * (g \circ \alpha)" />
                <p>を得る。両辺の左から <InlineMath math="\bar{h}" /> を結合すると、<InlineMath math="\bar{h} * (f \circ \alpha) * h \simeq_p g \circ \alpha" /> となり、これは <InlineMath math="\varphi_h(f_*[\alpha]) = g_*[\alpha]" /> を意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 2.3-1 から、ホモトピー同値な空間の基本群が同型であることが従います。これは、基本群がホモトピー不変であることを意味し、Chapter 1 の変形レトラクトの議論と合わせて、基本群の計算を大幅に簡単にします。
            </p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (ホモトピー同値と基本群)">
                <p><InlineMath math="f : X \to Y" /> がホモトピー同値写像ならば、任意の <InlineMath math="x_0 \in X" /> に対し、次は群の同型写像である。</p>
                <BlockMath math="f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))" />
                <p>特に、ホモトピー同値な弧状連結空間の基本群は同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g : Y \to X" /> を <InlineMath math="f" /> のホモトピー逆写像とする。</p>
                <p className="mt-4">準備：<InlineMath math="x_1 = g(f(x_0))" /> とおく。<InlineMath math="g \circ f \simeq \mathrm{id}_X" /> に Proposition 2.3-1 を適用すると、<InlineMath math="x_1" /> から <InlineMath math="x_0" /> への道 <InlineMath math="h" /> について <InlineMath math="\varphi_h \circ g_* \circ f_* = \mathrm{id}" /> である。<InlineMath math="\varphi_h" /> は全単射であるから、<InlineMath math="g_* \circ f_*" /> は全単射である。したがって、<InlineMath math="f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))" /> は単射で、<InlineMath math="g_* : \pi_1(Y, f(x_0)) \to \pi_1(X, x_1)" /> は全射である。この議論は任意の基点 <InlineMath math="x_0" /> について成り立つ。</p>
                <p className="mt-4">全射性：<InlineMath math="f \circ g \simeq \mathrm{id}_Y" /> に、基点 <InlineMath math="f(x_0)" /> で Proposition 2.3-1 を適用すると、<InlineMath math="f_* \circ g_* : \pi_1(Y, f(x_0)) \to \pi_1(Y, f(x_1))" /> は、全単射 <InlineMath math="\varphi" /> を用いて <InlineMath math="\varphi \circ f_* \circ g_* = \mathrm{id}" /> と表されるから全単射である。したがって、<InlineMath math="f_* : \pi_1(X, x_1) \to \pi_1(Y, f(x_1))" /> は全射である。一方、<InlineMath math="f \circ (\bar{h} * \alpha * h) = \overline{f \circ h} * (f \circ \alpha) * (f \circ h)" /> であるから、<InlineMath math="f_* \circ \varphi_h = \varphi_{f \circ h} \circ f_*" /> が成り立つ。左辺の <InlineMath math="f_*" /> は <InlineMath math="\pi_1(X, x_0)" /> から、右辺の <InlineMath math="f_*" /> は <InlineMath math="\pi_1(X, x_1)" /> からの写像である。右辺は、全射と全単射の合成で全射であり、<InlineMath math="\varphi_h" /> は全単射であるから、<InlineMath math="f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))" /> は全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.3-2 (変形レトラクトの基本群)">
                <p>Example 1.1-4 により、包含写像 <InlineMath math="i : S^1 \to A" /> は円環 <InlineMath math="A = \{1 \leqq |z| \leqq 2\}" /> からのホモトピー同値で、<InlineMath math="i_* : \pi_1(S^1, 1) \to \pi_1(A, 1)" /> は同型である。同様に、Example 1.3-3 により、<InlineMath math="\pi_1(\mathbb{R}^2 \setminus \{0\}, 1) \cong \pi_1(S^1, 1)" /> である。この右辺は、§3.1 で <InlineMath math="\mathbb{Z}" /> と求まる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単連結空間</h2>

            <p className="leading-relaxed">
                基本群が最も単純な場合、すなわち自明な群である空間は、「ループが必ず 1 点に縮められる」空間です。この性質に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (単連結空間)">
                <p>弧状連結で、ある（したがってすべての）<InlineMath math="x_0 \in X" /> について <InlineMath math="\pi_1(X, x_0)" /> が自明群である位相空間 <InlineMath math="X" /> を、<b>単連結（simply connected）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (凸集合の単連結性)">
                <p><InlineMath math="\mathbb{R}^n" /> の空でない凸集合（<InlineMath math="\mathbb{R}^n" />、<InlineMath math="D^n" />、立方体 <InlineMath math="[0, 1]^n" /> など）は、線分で結ばれるから弧状連結で、Example 2.2-3 により基本群が自明であるから、単連結である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                凸でなくても、可縮であれば単連結になります。その確認には、Corollary 2.3-1 が使えます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (可縮空間は単連結)">
                <p>可縮な位相空間は単連結である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> を可縮とする。Proposition 1.2-2 により <InlineMath math="X" /> は弧状連結である。<InlineMath math="X" /> から 1 点空間 <InlineMath math="\{*\}" /> へのホモトピー同値写像に Corollary 2.3-1 を適用すると、<InlineMath math="\pi_1(X, x_0) \cong \pi_1(\{*\}, *)" /> である。1 点空間のループは定値ループだけであるから、右辺は自明群で、<InlineMath math="X" /> は単連結である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                単連結性は、「同じ端点をもつ道は、すべて連続変形で移り合える」という形に言い換えられます。この形は、Chapter 6 と Chapter 7 で被覆空間を調べるときに、繰り返し使います。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-3 (単連結性の同値条件)">
                <p>弧状連結な位相空間 <InlineMath math="X" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="X" /> は単連結である。</p>
                <p>(2) <InlineMath math="X" /> の任意の 2 点 <InlineMath math="x_0, x_1" /> について、<InlineMath math="x_0" /> から <InlineMath math="x_1" /> への任意の 2 つの道は道ホモトピックである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2)：<InlineMath math="\alpha, \beta" /> を <InlineMath math="x_0" /> から <InlineMath math="x_1" /> への道とする。<InlineMath math="\alpha * \bar{\beta}" /> は <InlineMath math="x_0" /> を基点とするループで、<InlineMath math="\pi_1(X, x_0)" /> は自明であるから、<InlineMath math="\alpha * \bar{\beta} \simeq_p c_{x_0}" /> である。Proposition 2.2-2 により</p>
                <BlockMath math="\alpha \simeq_p \alpha * c_{x_1} \simeq_p \alpha * \bar{\beta} * \beta \simeq_p c_{x_0} * \beta \simeq_p \beta" />
                <p>が成り立つ。</p>
                <p className="mt-4">(2) ならば (1)：<InlineMath math="x_0 = x_1" /> として、任意のループ <InlineMath math="\alpha" /> と定値ループ <InlineMath math="c_{x_0}" /> に (2) を適用すると、<InlineMath math="\alpha \simeq_p c_{x_0}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                以上の証明について、補足を述べます。
            </p>

            <ContentBox type="remark" title="単連結性と「穴」">
                <p>直感的には、単連結な空間には「ループが引っかかる 1 次元の穴」がありません。<InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> は、原点という穴をもつため単連結ではなく、基本群は <InlineMath math="\mathbb{Z}" /> になります（§3.1）。一方、<InlineMath math="\mathbb{R}^3 \setminus \{0\}" /> は、ループを原点を避けて動かせるので単連結ですが、「2 次元の穴」をもちます（§5.1）。このような高次元の穴は、基本群では検出できず、高次ホモトピー群やホモロジー群（代数的トポロジー）が必要になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「基点の変更」の内容を、次にまとめます。次の第3章では「円周の基本群と応用」を学びます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>道 <InlineMath math="\gamma" /> による基点変更 <InlineMath math="\varphi_\gamma" /> は同型で、弧状連結空間の基本群は基点によらず同型である（Theorem 2.3-1）。</li>
                    <li>ホモトピックな写像の誘導準同型は、基点変更を除いて一致する（Proposition 2.3-1）。</li>
                    <li>ホモトピー同値写像は、基本群の同型を誘導する（Corollary 2.3-1）。</li>
                    <li>弧状連結で基本群が自明な空間を単連結という。可縮空間は単連結である（Definition 2.3-1、Proposition 2.3-2）。</li>
                    <li>単連結とは、同じ端点をもつ 2 つの道がつねに道ホモトピックなことである（Proposition 2.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
