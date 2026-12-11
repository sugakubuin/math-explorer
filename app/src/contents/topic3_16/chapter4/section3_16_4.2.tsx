import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function YonedaLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節では、hom 関手からの自然同型が1つの元で決まることを見ました。実は、同型でない自然変換についても同じことが成り立ちます。これが<b>米田の補題（Yoneda lemma）</b>です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">米田の補題の主張と証明</h2>
            <p className="leading-relaxed">関手 <InlineMath math="F" /> と <InlineMath math="G" /> の間の自然変換の全体を <InlineMath math="\mathrm{Nat}(F, G)" /> と書きます。一般の関手では、自然変換はすべての対象にわたる無数の成分をもち、全体を把握するのは困難です。始域が hom 関手の場合には、状況が一変します。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (米田の補題)">
                <p>圏 <InlineMath math="\mathcal{C}" /> の対象 <InlineMath math="A" /> と関手 <InlineMath math="F \colon \mathcal{C} \to \mathbf{Set}" /> に対し、次の写像は全単射である。</p>
                <BlockMath math="\begin{aligned} \Phi_{A, F} \colon \mathrm{Nat}(h^A, F) &\to F A, \\ \theta &\mapsto \theta_A(\mathrm{id}_A) \end{aligned}" />
                <p>ここで <InlineMath math="h^A = \mathrm{Hom}(A, -)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in F A" /> に対し、<InlineMath math="\Psi(u)_X(f) = (F f)(u)" /> と定める。Proposition 4.1-1 の前半により、<InlineMath math="\Psi(u)" /> は自然変換である。</p>
                <p><InlineMath math="\Phi \Psi = \mathrm{id}" />：<InlineMath math="\Phi(\Psi u) = F(\mathrm{id}_A)(u) = u" /> である。</p>
                <p><InlineMath math="\Psi \Phi = \mathrm{id}" />：<InlineMath math="\theta \in \mathrm{Nat}(h^A, F)" /> と <InlineMath math="f \colon A \to X" /> をとる。<InlineMath math="f" /> についての自然性の四角形は次のとおりである。</p>
                <BlockMath math="\begin{CD} \mathrm{Hom}(A, A) @>{f_{\ast}}>> \mathrm{Hom}(A, X) \\ @V{\theta_A}VV @VV{\theta_X}V \\ F A @>>{F f}> F X \end{CD}" />
                <p>左上の <InlineMath math="\mathrm{id}_A" /> を2通りに運ぶと <InlineMath math="\theta_X(f) = F f(\theta_A(\mathrm{id}_A))" /> となる。右辺は <InlineMath math="\Psi(\Phi \theta)_X(f)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>米田の補題の自然性の四角形。</>}>
                <Fig4_2_1 />
            </Figure>
            <p className="leading-relaxed">証明の要点は、成分 <InlineMath math="\theta_X(f)" /> がすべて、<InlineMath math="\theta_A(\mathrm{id}_A)" /> という1つの元から計算できることです。</p>

            <ContentBox type="example" title="Example 4.2-1 (群の忘却関手の自己変換)">
                <p><InlineMath math="U \colon \mathbf{Grp} \to \mathbf{Set}" /> から自分自身への自然変換を決定する。<InlineMath math="U \cong h^{\mathbb{Z}}" /> なので、米田の補題により、そのような変換は <InlineMath math="U\mathbb{Z} = \mathbb{Z}" /> の元 <InlineMath math="n" /> と対応する。<InlineMath math="n" /> に対応する変換は、群 <InlineMath math="G" /> の元 <InlineMath math="x = f(1)" /> を <InlineMath math="f(n) = x^n" /> に送る。つまり、すべての群で整合的に定義できる1変数の操作は、<InlineMath math="n" /> 乗しかない。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="F" /> も hom 関手である場合を取り出しておきます。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (hom 関手の間の自然変換)">
                <p>対象 <InlineMath math="A, B" /> に対し、次の全単射がある。</p>
                <BlockMath math="\mathrm{Nat}(h^A, h^B) \cong \mathrm{Hom}(B, A)" />
                <p><InlineMath math="g \colon B \to A" /> に対応する自然変換は、成分 <InlineMath math="f \mapsto f g" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.2-1 を <InlineMath math="F = h^B" /> に適用すると、<InlineMath math="F A = \mathrm{Hom}(B, A)" /> である。逆写像 <InlineMath math="\Psi" /> は <InlineMath math="g" /> を <InlineMath math="f \mapsto (h^B f)(g) = f g" /> に送る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">向きが逆になることに注意してください。射 <InlineMath math="B \to A" /> が、変換 <InlineMath math="h^A \Rightarrow h^B" /> を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">米田の補題の自然性</h2>
            <p className="leading-relaxed">全単射 <InlineMath math="\Phi_{A, F}" /> は、<InlineMath math="A" /> と <InlineMath math="F" /> を動かしたときにも整合的です。これを正確に述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (米田の補題の自然性)">
                <p><InlineMath math="a \colon A \to B" /> と自然変換 <InlineMath math="\tau \colon F \Rightarrow G" /> に対し、<InlineMath math="a^{\sharp} \colon h^B \Rightarrow h^A" /> を成分 <InlineMath math="f \mapsto f a" /> の変換とする。任意の <InlineMath math="\theta \in \mathrm{Nat}(h^A, F)" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\Phi_{B, G}(\tau\, \theta\, a^{\sharp}) \\ &\quad = (G a)\bigl(\tau_A(\Phi_{A, F}\, \theta)\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺は <InlineMath math="(\tau \theta a^{\sharp})_B(\mathrm{id}_B) = \tau_B(\theta_B(a))" /> である。Theorem 4.2-1 の証明から <InlineMath math="\theta_B(a) = F a(\Phi \theta)" /> である。<InlineMath math="\tau" /> の自然性により <InlineMath math="\tau_B\, F a = G a\, \tau_A" /> なので、右辺を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この等式は、<InlineMath math="\Phi" /> が <InlineMath math="(A, F)" /> について自然同型であることを述べています。<InlineMath math="\mathcal{C}" /> が小圏のときは、2つの関手 <InlineMath math="\mathcal{C} \times [\mathcal{C}, \mathbf{Set}] \to \mathbf{Set}" />、すなわち <InlineMath math="(A, F) \mapsto \mathrm{Nat}(h^A, F)" /> と <InlineMath math="(A, F) \mapsto F A" /> の間の自然同型になります。</p>

            <ContentBox type="example" title="Example 4.2-2 (群の作用の場合)">
                <p>群 <InlineMath math="G" /> について <InlineMath math="\mathcal{C} = \mathbf{B}G" /> とする。関手 <InlineMath math="F \colon \mathbf{B}G \to \mathbf{Set}" /> は左 <InlineMath math="G" /> 集合 <InlineMath math="S" /> であり、<InlineMath math="h^{\ast}" /> は <InlineMath math="G" /> 自身への左からの積である。米田の補題は、<InlineMath math="G" /> 写像 <InlineMath math="G \to S" /> が <InlineMath math="1" /> の行き先 <InlineMath math="s" /> で決まり、<InlineMath math="s" /> は任意にとれることを述べる。対応する写像は <InlineMath math="g \mapsto g s" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">米田の補題の応用は、どれもこの「<InlineMath math="\mathrm{id}" /> の行き先を見る」という一手に基づいています。</p>

            <ContentBox type="remark" title="大きな圏での注意">
                <p><InlineMath math="\mathcal{C}" /> が大きな圏のとき、自然変換は成分を無数にもつので、その全体が集合になるかは自明ではありません。米田の補題は、<InlineMath math="\mathrm{Nat}(h^A, F)" /> が集合 <InlineMath math="F A" /> と対応することを示すので、この場合は集合とみなせます。補題の名は、米田信夫にちなみます。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、米田の補題から、圏全体を関手圏に埋め込めることを導きます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>hom 関手からの自然変換は、<InlineMath math="\mathrm{id}_A" /> の行き先で決まる。</li>
                    <li><InlineMath math="\mathrm{Nat}(h^A, F)" /> と <InlineMath math="F A" /> は全単射で対応する。</li>
                    <li><InlineMath math="\mathrm{Nat}(h^A, h^B)" /> は <InlineMath math="\mathrm{Hom}(B, A)" /> と対応し、向きが逆になる。</li>
                    <li>この対応は <InlineMath math="A" /> と <InlineMath math="F" /> の両方について自然である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
