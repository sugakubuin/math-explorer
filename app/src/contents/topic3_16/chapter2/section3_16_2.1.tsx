import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function DefinitionOfFunctors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">圏の中では、対象と対象を射で結びました。次は、圏と圏を結びます。圏の構造は合成と恒等射なので、これらを保つ対応を考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関手の定義</h2>
            <p className="leading-relaxed">基本群を対応させる操作は、空間を群に変えるだけでなく、連続写像を群準同型に変えます。対象と射の両方を運ぶこの性質を定義にします。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (関手)">
                <p>圏 <InlineMath math="\mathcal{C}" /> から圏 <InlineMath math="\mathcal{D}" /> への<b>関手（functor）</b> <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> とは、各対象 <InlineMath math="A" /> に対象 <InlineMath math="F(A)" />（<InlineMath math="FA" /> とも書く）を、各射 <InlineMath math="f \colon A \to B" /> に射 <InlineMath math="F(f) \colon F(A) \to F(B)" />（<InlineMath math="Ff" /> とも書く）を対応させ、次を満たすものである。</p>
                <BlockMath math="\begin{aligned} F(g \circ f) &= F(g) \circ F(f), \\ F(\mathrm{id}_A) &= \mathrm{id}_{F(A)} \end{aligned}" />
                <p><InlineMath math="\mathcal{C}^{\mathrm{op}}" /> から <InlineMath math="\mathcal{D}" /> への関手を、<InlineMath math="\mathcal{C}" /> から <InlineMath math="\mathcal{D}" /> への<b>反変関手（contravariant functor）</b>という。これと区別して、上の <InlineMath math="F" /> を<b>共変関手（covariant functor）</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (基本的な関手)">
                <ul className="list-disc list-inside space-y-1">
                    <li><b>恒等関手</b> <InlineMath math="\mathrm{Id}_{\mathcal{C}}" />：対象と射を変えない。</li>
                    <li><b>定値関手</b> <InlineMath math="\Delta_D" />：<InlineMath math="\mathcal{D}" /> の対象 <InlineMath math="D" /> を固定し、すべての対象を <InlineMath math="D" /> に、すべての射を <InlineMath math="\mathrm{id}_D" /> に送る。</li>
                    <li>前順序集合の定める圏の間の関手は、単調写像である。</li>
                    <li><InlineMath math="\mathbf{B}M" /> から <InlineMath math="\mathbf{B}N" /> への関手は、モノイド準同型 <InlineMath math="M \to N" /> である。</li>
                </ul>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>関手が対象と射を移す様子。一般の場合を示した。</>}>
                <Fig2_1_1 />
            </Figure>
            <p className="leading-relaxed">反変関手 <InlineMath math="F" /> は、射の向きを逆にします。すなわち <InlineMath math="f \colon A \to B" /> に <InlineMath math="F(f) \colon F(B) \to F(A)" /> を対応させ、<InlineMath math="F(g \circ f) = F(f) \circ F(g)" /> を満たします。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (関手は同型を保つ)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> について、<InlineMath math="f \colon A \to B" /> が同型射ならば <InlineMath math="F(f)" /> も同型射であり、次が成り立つ。</p>
                <BlockMath math="F(f)^{-1} = F(f^{-1})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F(f^{-1}) F(f) = F(f^{-1} f) = F(\mathrm{id}_A) = \mathrm{id}_{FA}" /> である。同様に <InlineMath math="F(f) F(f^{-1}) = \mathrm{id}_{FB}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この単純な命題が、不変量の理論の根拠です。<InlineMath math="FA \not\cong FB" /> を確かめれば、<InlineMath math="A \not\cong B" /> がわかります。一方、モノ射やエピ射は保たれるとは限りません。</p>

            <ContentBox type="example" title="Example 2.1-2 (エピ射を保たない関手)">
                <p>環に台集合を対応させる関手 <InlineMath math="U \colon \mathbf{Ring} \to \mathbf{Set}" /> を考える。包含 <InlineMath math="\mathbb{Z} \to \mathbb{Q}" /> は <InlineMath math="\mathbf{Ring}" /> のエピ射だが（Example 1.3-3）、<InlineMath math="U" /> で送った写像は全射でないので、<InlineMath math="\mathbf{Set}" /> のエピ射ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">関手どうしは合成できます。<InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" />、<InlineMath math="G \colon \mathcal{D} \to \mathcal{E}" /> に対し、<InlineMath math="(GF)(A) = G(FA)" />、<InlineMath math="(GF)(f) = G(Ff)" /> と定めれば、<InlineMath math="GF" /> は関手です。そのため、小圏と関手は圏 <InlineMath math="\mathbf{Cat}" /> をなします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">hom 関手</h2>
            <p className="leading-relaxed">どんな圏にも、射の集合を使って <InlineMath math="\mathbf{Set}" /> への関手が作れます。Chapter 4 以降の主役です。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (hom 関手)">
                <p>圏 <InlineMath math="\mathcal{C}" /> の対象 <InlineMath math="A" /> に対し、<b>共変 hom 関手（covariant hom functor）</b> <InlineMath math="h^A = \mathrm{Hom}(A, -) \colon \mathcal{C} \to \mathbf{Set}" /> は、<InlineMath math="X" /> を <InlineMath math="\mathrm{Hom}(A, X)" /> に、<InlineMath math="f \colon X \to Y" /> を次の写像に送る。</p>
                <BlockMath math="f_{\ast} \colon \mathrm{Hom}(A, X) \to \mathrm{Hom}(A, Y),\ u \mapsto f u" />
                <p><b>反変 hom 関手（contravariant hom functor）</b> <InlineMath math="h_A = \mathrm{Hom}(-, A) \colon \mathcal{C}^{\mathrm{op}} \to \mathbf{Set}" /> は、<InlineMath math="X" /> を <InlineMath math="\mathrm{Hom}(X, A)" /> に、<InlineMath math="f \colon X \to Y" /> を次の写像に送る。</p>
                <BlockMath math="f^{\ast} \colon \mathrm{Hom}(Y, A) \to \mathrm{Hom}(X, A),\ v \mapsto v f" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (1点集合と2点集合の hom 関手)">
                <p><InlineMath math="\mathbf{Set}" /> で <InlineMath math="A = \{\ast\}" /> とすると、<InlineMath math="\mathrm{Hom}(\{\ast\}, X)" /> の元は <InlineMath math="X" /> の元を1つ指す写像なので、<InlineMath math="h^A(X)" /> は <InlineMath math="X" /> と同一視できる。<InlineMath math="A = \{0, 1\}" /> とすると、<InlineMath math="h_A(X) = \mathrm{Hom}(X, \{0, 1\})" /> の元は部分集合の特性関数であり、<InlineMath math="f^{\ast}" /> は逆像をとる操作にあたる。</p>
            </ContentBox>
            <p className="leading-relaxed">hom 関手が関手の条件を満たすことは、圏の公理そのものです。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (hom の関手性)">
                <p>次の対応は関手 <InlineMath math="\mathcal{C}^{\mathrm{op}} \times \mathcal{C} \to \mathbf{Set}" /> を定める。対象 <InlineMath math="(A, X)" /> を <InlineMath math="\mathrm{Hom}(A, X)" /> に送り、<InlineMath math="a \colon A' \to A" /> と <InlineMath math="f \colon X \to X'" /> の組を次の写像に送る。</p>
                <BlockMath math="u \mapsto f \circ u \circ a" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = \mathrm{id}_A" />、<InlineMath math="f = \mathrm{id}_X" /> のとき、この写像は単位律により恒等写像である。続けて <InlineMath math="a' \colon A'' \to A'" />、<InlineMath math="f' \colon X' \to X''" /> に対応する写像を施すと、<InlineMath math="u" /> は次の元に移る。</p>
                <BlockMath math="f' (f u a) a' = (f' f)\, u\, (a a')" />
                <p>右辺は、合成した射の組に対応する写像の値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特に一方の変数を固定すると、<InlineMath math="h^A" /> と <InlineMath math="h_X" /> が関手であることがわかります。2つの圏の積から出る関手を<b>双関手（bifunctor）</b>と呼びます。</p>

            <ContentBox type="remark" title="反変関手の書き方">
                <p>反変関手を「<InlineMath math="\mathcal{C}^{\mathrm{op}} \to \mathcal{D}" /> の共変関手」と書くことで、関手の定義は一つで済みます。ある圏の言明を反変関手に適用するときは、どちらの圏の射の向きで書いているかに注意してください。代数幾何では、可換環の圏の反対圏が、アフィンスキームの圏と対応します（代数幾何）。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、これまで学んだ数学に現れる関手を具体的に調べます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>関手は、合成と恒等射を保つ対象と射の対応である。</li>
                    <li>反変関手は <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> からの関手である。</li>
                    <li>関手は同型射を保つが、モノ射やエピ射を保つとは限らない。</li>
                    <li><InlineMath math="\mathrm{Hom}(-, -)" /> は第1変数について反変、第2変数について共変である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
