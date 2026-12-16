import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionTorusAndProjectiveSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、基本群を実際に計算します。まず、2 つの空間の直積の基本群が、それぞれの基本群の直積になることを示し、トーラス（円周の直積）の基本群を求めます。次に、対蹠点を同一視して得られる射影空間 <InlineMath math="\mathbb{R}P^n" /> の基本群を、胞体の接着（§4.3）を用いて決定します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直積空間とトーラスの基本群</h2>

            <p className="leading-relaxed">
                直積空間 <InlineMath math="X \times Y" /> の道は、<InlineMath math="X" /> の道と <InlineMath math="Y" /> の道の組とみなせます。道ホモトピーについても同様で、これが次の定理の証明の鍵です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (直積空間の基本群)">
                <p><InlineMath math="X, Y" /> を位相空間とし、<InlineMath math="x_0 \in X" />、<InlineMath math="y_0 \in Y" /> とする。射影を <InlineMath math="p : X \times Y \to X" />、<InlineMath math="q : X \times Y \to Y" /> とすると、</p>
                <BlockMath math="\begin{aligned} \Phi : \pi_1(X \times Y, (x_0, y_0)) &\to \pi_1(X, x_0) \times \pi_1(Y, y_0), \\ [h] &\mapsto ([p \circ h], [q \circ h]) \end{aligned}" />
                <p>は群の同型写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi" /> は <InlineMath math="p_*" /> と <InlineMath math="q_*" /> を並べたものであるから、Proposition 2.2-3 により、well-defined な準同型である。</p>
                <p className="mt-4"><b>全射性。</b> <InlineMath math="[f] \in \pi_1(X, x_0)" />、<InlineMath math="[g] \in \pi_1(Y, y_0)" /> に対し、<InlineMath math="h(t) = (f(t), g(t))" /> は <InlineMath math="(x_0, y_0)" /> を基点とするループで、<InlineMath math="p \circ h = f" />、<InlineMath math="q \circ h = g" /> であるから、<InlineMath math="\Phi([h]) = ([f], [g])" /> である。</p>
                <p className="mt-4"><b>単射性。</b> <InlineMath math="\Phi([h]) = 1" /> とする。<InlineMath math="p \circ h \simeq_p c_{x_0}" /> と <InlineMath math="q \circ h \simeq_p c_{y_0}" /> の道ホモトピーを、それぞれ <InlineMath math="F : I \times I \to X" />、<InlineMath math="G : I \times I \to Y" /> とおく。このとき、<InlineMath math="K(t, s) = (F(t, s), G(t, s))" /> は連続で、<InlineMath math="K(t, 0) = h(t)" />、<InlineMath math="K(t, 1) = (x_0, y_0)" />、<InlineMath math="K(0, s) = K(1, s) = (x_0, y_0)" /> を満たす。したがって <InlineMath math="h \simeq_p c_{(x_0, y_0)}" /> で、<InlineMath math="[h] = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-1 (トーラスの基本群)">
                <p>トーラス <InlineMath math="T^2 = S^1 \times S^1" /> について、Theorem 3.1-1 と Theorem 5.2-1 により、<InlineMath math="\pi_1(T^2) \cong \mathbb{Z} \times \mathbb{Z} = \mathbb{Z}^2" /> である。生成元は、一方の円周を 1 周するループ <InlineMath math="a(t) = (e^{2\pi i t}, 1)" /> と、もう一方を 1 周するループ <InlineMath math="b(t) = (1, e^{2\pi i t})" /> の類で、<InlineMath math="[a] \mapsto (1, 0)" />、<InlineMath math="[b] \mapsto (0, 1)" /> と対応する。これは Example 4.3-4 の結果と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 5.2-1 を繰り返し用いると、高次元のトーラスの基本群も得られます。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 5.2-1 (<InlineMath math="n" /> 次元トーラスの基本群)</span>}>
                <p><InlineMath math="n" /> 次元トーラス <InlineMath math="T^n = (S^1)^n" /> について、次が成り立つ。</p>
                <BlockMath math="\pi_1(T^n) \cong \mathbb{Z}^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法による。<InlineMath math="n = 1" /> は Theorem 3.1-1 である。<InlineMath math="T^n = T^{n-1} \times S^1" /> であるから、Theorem 5.2-1 と帰納法の仮定により、<InlineMath math="\pi_1(T^n) \cong \mathbb{Z}^{n-1} \times \mathbb{Z} = \mathbb{Z}^n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (円柱と円環)">
                <p>円柱 <InlineMath math="S^1 \times [0, 1]" /> は、<InlineMath math="[0, 1]" /> が可縮であるから、<InlineMath math="S^1" /> とホモトピー同値である。実際、Theorem 5.2-1 により、<InlineMath math="\pi_1(S^1 \times [0, 1]) \cong \mathbb{Z} \times 1 = \mathbb{Z}" /> である。一方、トーラス <InlineMath math="T^2" /> は <InlineMath math="\mathbb{Z}^2" /> であるから、円柱とトーラスは、ホモトピー同値でない（Corollary 2.3-1）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影空間の基本群</h2>

            <p className="leading-relaxed">
                球面の対蹠点を同一視した空間が射影空間です。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (実射影空間)">
                <p><InlineMath math="S^n" /> の点 <InlineMath math="x" /> と <InlineMath math="-x" /> を同一視して得られる商空間</p>
                <BlockMath math="\mathbb{R}P^n = S^n / (x \sim -x)" />
                <p>を、<InlineMath math="n" /> 次元の<b>実射影空間（real projective space）</b>といい、<InlineMath math="\mathbb{R}P^n" />、<InlineMath math="P^n(\mathbb{R})" /> と書く。<InlineMath math="n = 2" /> のときは<b>射影平面</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (射影空間の例)">
                <p><InlineMath math="\mathbb{R}P^1" /> は、円周 <InlineMath math="S^1" /> の対蹠点を同一視した空間であり、<InlineMath math="z \mapsto z^2" /> が <InlineMath math="\mathbb{R}P^1" /> から <InlineMath math="S^1" /> への連続な全単射を与える。コンパクト空間からハウスドルフ空間への連続な全単射は同相写像であるから、<InlineMath math="\mathbb{R}P^1 \cong S^1" /> である。<InlineMath math="\mathbb{R}P^0" /> は 1 点である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{R}P^n" /> は、<InlineMath math="\mathbb{R}P^{n-1}" /> に <InlineMath math="n" /> 次元の胞体を 1 つ接着した空間として得られます。これが、基本群の計算の出発点です。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 5.2-1 (<InlineMath math="\mathbb{R}P^n" /> の胞体分割)</span>}>
                <p><InlineMath math="n \geqq 1" /> とし、<InlineMath math="q : S^{n-1} \to \mathbb{R}P^{n-1}" /> を商写像とする。このとき、<InlineMath math="\mathbb{R}P^n \cong \mathbb{R}P^{n-1} \cup_q D^n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D = \{x \in S^n : x_{n+1} \geqq 0\}" /> を閉じた上半球とし、<InlineMath math="(x_1, \ldots, x_n)" /> への射影により <InlineMath math="D \cong D^n" /> とみなす。<InlineMath math="S^n" /> の各点 <InlineMath math="x" /> について、<InlineMath math="x" /> か <InlineMath math="-x" /> が <InlineMath math="D" /> に属するから、合成 <InlineMath math="D \hookrightarrow S^n \to \mathbb{R}P^n" /> は全射である。この写像で同一視される <InlineMath math="D" /> の相異なる 2 点は、赤道 <InlineMath math="\partial D = S^{n-1}" /> 上の対蹠点の組に限る。したがって、<InlineMath math="D" /> から導かれる写像</p>
                <BlockMath math="\mathbb{R}P^{n-1} \cup_q D^n \to \mathbb{R}P^n" />
                <p>は、連続な全単射である。左辺はコンパクト（コンパクト空間 <InlineMath math="\mathbb{R}P^{n-1} \sqcup D^n" /> の商空間）で、右辺はハウスドルフ空間であるから、これは同相写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                胞体を接着するときの基本群の変化は、胞体の次元によって異なります。2 次元の場合は Theorem 4.3-1 で扱いました。3 次元以上の胞体は、基本群を変えません。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (3 次元以上の胞体の接着)">
                <p><InlineMath math="X" /> を弧状連結な空間、<InlineMath math="\varphi : S^{n-1} \to X" />（<InlineMath math="n \geqq 3" />）とし、<InlineMath math="Y = X \cup_\varphi D^n" /> とする。このとき、包含写像 <InlineMath math="X \to Y" /> は、基本群の同型を導く。</p>
                <BlockMath math="\pi_1(Y) \cong \pi_1(X)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.3-1 の証明と同様に、<InlineMath math="U = X \cup_\varphi (D^n \setminus \{0\})" />、<InlineMath math="V = D^n \setminus S^{n-1}" /> とおく。Lemma 4.3-1 により <InlineMath math="U \simeq X" /> で、<InlineMath math="U" /> は弧状連結である。<InlineMath math="V" /> は開球で凸であるから可縮である。<InlineMath math="U \cap V = \{0 < |u| < 1\}" /> は <InlineMath math="S^{n-1}" /> とホモトピー同値（Lemma 5.1-1）で、<InlineMath math="n - 1 \geqq 2" /> であるから、Theorem 5.1-1 により単連結である。</p>
                <p className="mt-4">したがって、Theorem 4.2-1 により、<InlineMath math="\pi_1(Y) \cong \pi_1(U) *_{1} \pi_1(V) = \pi_1(U) *_{1} 1" /> である。自明な部分群の上の融合積は、生成元と関係がともに <InlineMath math="\pi_1(U)" /> のものだけであるから、<InlineMath math="\pi_1(U)" /> と同型である。この同型は、包含写像 <InlineMath math="U \to Y" /> が導く。さらに <InlineMath math="\pi_1(X) \cong \pi_1(U)" />（Lemma 4.3-1 と Corollary 2.3-1）であるから、<InlineMath math="X \to Y" /> は同型を導く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Lemma 5.2-1、Theorem 4.3-1、Proposition 5.2-1 を組み合わせて、射影空間の基本群を求めます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (射影空間の基本群)">
                <p><InlineMath math="n \geqq 2" /> のとき、次が成り立つ。</p>
                <BlockMath math="\pi_1(\mathbb{R}P^n) \cong \mathbb{Z}/2\mathbb{Z}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 2" /> の場合を示す。Lemma 5.2-1 と Example 5.2-3 により、<InlineMath math="\mathbb{R}P^2 \cong S^1 \cup_\varphi D^2" /> で、接着写像は <InlineMath math="\varphi(z) = z^2" />（<InlineMath math="\mathbb{R}P^1 \cong S^1" /> の同一視による）である。<InlineMath math="S^1" /> は弧状連結で、<InlineMath math="\varphi(1) = 1" /> であるから、Theorem 4.3-1 を <InlineMath math="c" /> を定値道として適用でき、</p>
                <BlockMath math="\omega = [\varphi \circ e] = [t \mapsto e^{4\pi i t}] = 2 \in \pi_1(S^1, 1) \cong \mathbb{Z}" />
                <p>である（巻き数 2、Theorem 3.1-1）。したがって <InlineMath math="\pi_1(\mathbb{R}P^2) \cong \mathbb{Z}/\langle\!\langle 2 \rangle\!\rangle = \mathbb{Z}/2\mathbb{Z}" /> である。</p>
                <p className="mt-4"><InlineMath math="n \geqq 3" /> のときは、Lemma 5.2-1 により <InlineMath math="\mathbb{R}P^n" /> は <InlineMath math="\mathbb{R}P^{n-1}" /> に <InlineMath math="n" /> 次元の胞体を接着した空間である。<InlineMath math="\mathbb{R}P^{n-1}" /> は <InlineMath math="S^{n-1}" /> の像であるから弧状連結で、Proposition 5.2-1 により <InlineMath math="\pi_1(\mathbb{R}P^n) \cong \pi_1(\mathbb{R}P^{n-1})" /> である。これを繰り返して <InlineMath math="\pi_1(\mathbb{R}P^n) \cong \pi_1(\mathbb{R}P^2) \cong \mathbb{Z}/2\mathbb{Z}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (射影空間と球面の比較)">
                <p><InlineMath math="n \geqq 2" /> のとき、<InlineMath math="\pi_1(S^n) = 1" /> であるが <InlineMath math="\pi_1(\mathbb{R}P^n) \cong \mathbb{Z}/2\mathbb{Z}" /> であるから、<InlineMath math="\mathbb{R}P^n" /> は <InlineMath math="S^n" /> とホモトピー同値でない。また <InlineMath math="\mathbb{R}P^2" /> は、<InlineMath math="\pi_1" /> が有限群であるから、トーラス（<InlineMath math="\mathbb{Z}^2" />）ともホモトピー同値でない。商写像 <InlineMath math="S^n \to \mathbb{R}P^n" /> は、基本群が自明な空間から <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> をもつ空間への 2 重の被覆で、この様子は Chapter 6、7 で扱う。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="胞体の次元と基本群">
                <p>Theorem 4.3-1 と Proposition 5.2-1 から、CW 複体の基本群は、2 次元以下の胞体（2-骨格）だけで決まることがわかります。1-胞体は生成元を、2-胞体は関係式を与え、3 次元以上の胞体は、基本群に影響しません。これは、基本群が「1 次元の穴」だけを見る不変量であることの現れです。<InlineMath math="\mathbb{R}P^n" /> の高次の胞体は、基本群ではなく、ホモロジー群を通して現れます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「トーラスと射影空間」を学びました。大切な点を次に整理します。続く §5.3 では「閉曲面の基本群」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>直積空間の基本群は、基本群の直積である（Theorem 5.2-1）。特に <InlineMath math="\pi_1(T^n) \cong \mathbb{Z}^n" /> である（Corollary 5.2-1）。</li>
                    <li><InlineMath math="\mathbb{R}P^n" /> は <InlineMath math="\mathbb{R}P^{n-1}" /> に <InlineMath math="n" /> 次元の胞体を接着した空間である（Lemma 5.2-1）。</li>
                    <li>3 次元以上の胞体の接着は、基本群を変えない（Proposition 5.2-1）。</li>
                    <li><InlineMath math="n \geqq 2" /> のとき、<InlineMath math="\pi_1(\mathbb{R}P^n) \cong \mathbb{Z}/2\mathbb{Z}" /> である（Theorem 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
