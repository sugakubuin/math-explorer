import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_1 } from '../figures/Figures';

export default function KleisliAndEilenbergMoore() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、モナド <InlineMath math="(T, \eta, \mu)" /> から2つの圏を作ります。クライスリ圏は「<InlineMath math="T" /> に値をもつ射」を合成する圏、アイレンベルク＝ムーア圏は「<InlineMath math="T" /> の計算を実行できる対象」の圏です。どちらの随伴も、もとのモナドを復元します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クライスリ圏</h2>
            <p className="leading-relaxed"><InlineMath math="A" /> から <InlineMath math="B" /> への射の代わりに、<InlineMath math="A" /> から <InlineMath math="T B" /> への射を考えます。これらは直接には合成できませんが、乗法 <InlineMath math="\mu" /> を使えば合成できます。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (クライスリ圏)">
                <p>モナド <InlineMath math="T" /> の<b>クライスリ圏（Kleisli category）</b> <InlineMath math="\mathcal{C}_T" /> を次で定める。対象は <InlineMath math="\mathcal{C}" /> と同じで、射 <InlineMath math="A \to B" /> は <InlineMath math="\mathcal{C}" /> の射 <InlineMath math="f \colon A \to T B" /> とする。<InlineMath math="f" /> と <InlineMath math="g \colon B \to T C" /> の合成は次のとおりとする。</p>
                <BlockMath math="g \bullet f = \mu_C \circ T g \circ f" />
                <p>恒等射は <InlineMath math="\eta_A \colon A \to T A" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (関係の圏)">
                <p>べき集合モナドでは、射 <InlineMath math="f \colon A \to \mathcal{P}(B)" /> は関係 <InlineMath math="R = \{(a, b) \mid b \in f(a)\}" /> と対応する。合成は <InlineMath math="\displaystyle (g \bullet f)(a) = \bigcup_{b \in f(a)} g(b)" /> であり、関係の合成になる。恒等射は <InlineMath math="a \mapsto \{a\}" />、すなわち対角関係である。よって <InlineMath math="\mathbf{Set}_{\mathcal{P}}" /> は集合と関係の圏である。</p>
            </ContentBox>
            <p className="leading-relaxed">これが圏になることは、モナドの公理がそのまま保証します。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (クライスリ圏は圏)">
                <p><InlineMath math="\mathcal{C}_T" /> の合成は結合律を満たし、<InlineMath math="\eta" /> は恒等射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単位律。<InlineMath math="f \colon A \to T B" /> について、<InlineMath math="\eta" /> の自然性と単位律により次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \eta_B \bullet f &= \mu_B\, T\eta_B\, f = f, \\ f \bullet \eta_A &= \mu_B\, T f\, \eta_A \\ &= \mu_B\, \eta_{TB}\, f = f \end{aligned}" />
                <p>結合律。<InlineMath math="g \colon B \to TC" />、<InlineMath math="h \colon C \to TD" /> とする。<InlineMath math="\mu" /> の自然性と結合律により次が成り立つ。</p>
                <BlockMath math="\begin{aligned} (h \bullet g) \bullet f &= \mu\, T(\mu\, T h\, g)\, f \\ &= \mu\, \mu\, T^2 h\, T g\, f \\ &= \mu\, T h\, \mu\, T g\, f \\ &= h \bullet (g \bullet f) \end{aligned}" />
                <p>2行目では <InlineMath math="\mu_D T\mu_D = \mu_D \mu_{TD}" />、3行目では <InlineMath math="\mu_{TD} T^2 h = T h\, \mu_C" /> を使った。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アイレンベルク＝ムーア圏</h2>
            <p className="leading-relaxed">次に、<InlineMath math="T A" /> の元を実際に <InlineMath math="A" /> の元として「計算する」方法を備えた対象を考えます。</p>

            <ContentBox type="definition" title="Definition 7.3-2 (モナドの代数)">
                <p>モナド <InlineMath math="T" /> の<b>代数（algebra、<InlineMath math="T" /> 代数）</b>とは、対象 <InlineMath math="A" /> と射 <InlineMath math="a \colon T A \to A" /> の組で、次を満たすものである。</p>
                <BlockMath math="\begin{aligned} a \circ \eta_A &= \mathrm{id}_A, \\ a \circ \mu_A &= a \circ T a \end{aligned}" />
                <p>代数の<b>準同型（homomorphism）</b> <InlineMath math="(A, a) \to (B, b)" /> とは、<InlineMath math="f a = b\, T f" /> を満たす射 <InlineMath math="f \colon A \to B" /> である。代数と準同型のなす圏を<b>アイレンベルク＝ムーア圏（Eilenberg–Moore category）</b> <InlineMath math="\mathcal{C}^T" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (列のモナドの代数はモノイド)">
                <p>列のモナドの代数 <InlineMath math="a \colon A^{\ast} \to A" /> をとる。<InlineMath math="x y = a((x, y))" />、<InlineMath math="e = a(())" /> とおく。第2の式を列の列 <InlineMath math="((x, y), (z))" /> に適用すると、<InlineMath math="a((xy, z)) = a((x, y, z))" /> となる。ここで <InlineMath math="a((z)) = z" /> を使った。同様に <InlineMath math="((x), (y, z))" /> から <InlineMath math="a((x, yz)) = a((x, y, z))" /> を得るので、<InlineMath math="(xy)z = x(yz)" /> である。<InlineMath math="((), (x))" /> と <InlineMath math="((x), ())" /> から <InlineMath math="e x = x = x e" /> を得る。逆にモノイドは、列を掛け合わせる写像により代数になる。</p>
            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>モナドの代数の条件。一般の場合を示した。</>}>
                <Fig7_3_1 />
            </Figure>
            <p className="leading-relaxed">準同型の条件は、モノイド準同型の条件と一致します。よって、列のモナドのアイレンベルク＝ムーア圏は <InlineMath math="\mathbf{Mon}" /> と同型です。</p>
            <p className="leading-relaxed"><InlineMath math="\mu" /> 自身が、<InlineMath math="T A" /> の上の代数の構造を与えます。これを使うと、どのモナドも随伴から得られることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (自由代数の随伴)">
                <p><InlineMath math="F^T A = (TA, \mu_A)" />、<InlineMath math="F^T f = T f" /> と定め、<InlineMath math="U^T(A, a) = A" /> とする。次が成り立つ。</p>
                <p>(1) <InlineMath math="F^T \dashv U^T" /> である。</p>
                <p>(2) この随伴の定めるモナドは <InlineMath math="(T, \eta, \mu)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) モナドの公理により <InlineMath math="(TA, \mu_A)" /> は代数であり、<InlineMath math="\mu" /> の自然性により <InlineMath math="T f" /> は準同型である。代数 <InlineMath math="(B, b)" /> と射 <InlineMath math="g \colon A \to B" /> に対し、<InlineMath math="\overline{g} = b\, T g" /> とおく。<InlineMath math="b\, Tb = b\, \mu_B" /> と <InlineMath math="\mu" /> の自然性から、<InlineMath math="\overline{g}" /> は準同型である。また <InlineMath math="\overline{g}\, \eta_A = b\, \eta_B\, g = g" /> である。準同型 <InlineMath math="h" /> が <InlineMath math="h \eta_A = g" /> を満たせば、次のようになる。</p>
                <BlockMath math="h = h\, \mu_A\, T\eta_A = b\, T h\, T\eta_A = b\, T g" />
                <p>よって <InlineMath math="\eta_A" /> は普遍射であり、Theorem 6.1-2 により随伴が得られる。</p>
                <p>(2) <InlineMath math="U^T F^T = T" /> で、単位は <InlineMath math="\eta" /> である。余単位は <InlineMath math="\overline{\mathrm{id}_B} = b" /> なので、<InlineMath math="F^T A" /> の成分は <InlineMath math="\mu_A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2つの圏の関係も明らかになります。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (クライスリ圏は自由代数の圏)">
                <p>次の関手 <InlineMath math="K \colon \mathcal{C}_T \to \mathcal{C}^T" /> は充満忠実である。</p>
                <BlockMath math="\begin{aligned} K A &= (T A, \mu_A), \\ K f &= \mu_B \circ T f \end{aligned}" />
                <p>したがって <InlineMath math="\mathcal{C}_T" /> は、自由代数全体のなす <InlineMath math="\mathcal{C}^T" /> の充満部分圏と圏同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K f" /> は、Theorem 7.3-1 の <InlineMath math="\overline{f}" />（<InlineMath math="B" /> を <InlineMath math="TB" /> とした場合）なので、準同型である。<InlineMath math="K \eta_A = \mu_A T\eta_A = \mathrm{id}" /> である。また、<InlineMath math="K g \circ K f" /> と <InlineMath math="K(g \bullet f)" /> はともに準同型 <InlineMath math="F^T A \to F^T C" /> であり、<InlineMath math="\eta_A" /> との合成はどちらも <InlineMath math="g \bullet f" /> になる。普遍性により両者は等しい。</p>
                <p><InlineMath math="K" /> の射の対応は、随伴の全単射 <InlineMath math="\mathrm{Hom}(A, TB) \cong \mathrm{Hom}_{\mathcal{C}^T}(F^T A, F^T B)" /> なので、充満忠実である。後半は Theorem 3.3-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">こうしてクライスリ圏からも、<InlineMath math="\mathcal{C}" /> との間の随伴が得られます。</p>

            <ContentBox type="example" title="Example 7.3-3 (自由代数でない代数)">
                <p>ベクトル空間のモナドでは、代数はベクトル空間であり、すべての空間は基底をもつので自由代数である。一方、アーベル群のモナドでは、<InlineMath math="\mathbb{Z}/2" /> は代数だが自由でない。この場合、<InlineMath math="\mathcal{C}_T" /> は <InlineMath math="\mathcal{C}^T" /> より真に小さい。</p>
            </ContentBox>
            <p className="leading-relaxed">代数の圏がもとの圏をどこまで復元するかは、次の言葉で表されます。</p>

            <ContentBox type="remark" title="モナディックな関手">
                <p>随伴 <InlineMath math="F \dashv G" /> から作ったモナドの代数の圏が、もとの <InlineMath math="\mathcal{D}" /> と同値になるとき、<InlineMath math="G" /> をモナディックであるといいます。群、環、加群の忘却関手はモナディックです。モナディックかどうかを判定するベックの定理が知られていますが、本コースでは扱いません。</p>
            </ContentBox>
            <p className="leading-relaxed">次章では、加群の圏の性質を公理化したアーベル圏を学びます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クライスリ圏の射は <InlineMath math="A \to TB" /> で、合成は <InlineMath math="\mu" /> を使う。</li>
                    <li><InlineMath math="T" /> 代数は、<InlineMath math="TA" /> の元を <InlineMath math="A" /> で計算する射をもつ対象である。</li>
                    <li>どのモナドも、自由代数の随伴から得られる。</li>
                    <li>クライスリ圏は、自由代数の圏と同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
