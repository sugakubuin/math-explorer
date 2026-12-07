import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_16_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>モナド <InlineMath math="(T, \eta, \mu)" /> の結合律と単位律を式で書け。</p>
                    <ExerciseSolution>
                        <p>各対象 <InlineMath math="A" /> について次が成り立つことである（Definition 7.1-1）。</p>
                        <BlockMath math="\begin{aligned} \mu_A \circ T\mu_A &= \mu_A \circ \mu_{TA}, \\ \mu_A \circ T\eta_A &= \mathrm{id}_{TA}, \\ \mu_A \circ \eta_{TA} &= \mathrm{id}_{TA} \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>随伴 <InlineMath math="F \dashv G" /> から定まるモナドの自己関手、単位、乗法を答えよ。</p>
                    <ExerciseSolution>
                        <p>自己関手は <InlineMath math="GF" />、単位は随伴の単位 <InlineMath math="\eta" />、乗法は <InlineMath math="\mu_A = G\varepsilon_{FA}" /> である（Theorem 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>クライスリ圏の射と合成の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> から <InlineMath math="B" /> への射は、<InlineMath math="\mathcal{C}" /> の射 <InlineMath math="f \colon A \to TB" /> である。<InlineMath math="g \colon B \to TC" /> との合成は <InlineMath math="\mu_C \circ Tg \circ f" />、恒等射は <InlineMath math="\eta_A" /> である（Definition 7.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\mathbf{Set}" /> の自己関手 <InlineMath math="T X = X \sqcup \{\bot\}" /> を考える。<InlineMath math="\eta_X(x) = x" />、<InlineMath math="\mu_X" /> を2つの <InlineMath math="\bot" /> をともに <InlineMath math="\bot" /> に送り、<InlineMath math="X" /> の元は変えない写像とする。これがモナドであることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>写像 <InlineMath math="f" /> について <InlineMath math="Tf" /> は <InlineMath math="\bot" /> を <InlineMath math="\bot" /> に送るので、<InlineMath math="\eta" /> と <InlineMath math="\mu" /> は自然である。<InlineMath math="TTX" /> は <InlineMath math="X" /> に2つの点 <InlineMath math="\bot_1, \bot_2" /> を加えた集合で、<InlineMath math="\mu_X" /> はこれらを <InlineMath math="\bot" /> に送る。結合律：<InlineMath math="TTTX" /> の追加の3点は、どちらの順でも <InlineMath math="\bot" /> になり、<InlineMath math="X" /> の元は変わらない。単位律：<InlineMath math="T\eta_X" /> と <InlineMath math="\eta_{TX}" /> は <InlineMath math="x" /> を <InlineMath math="x" /> に、<InlineMath math="\bot" /> をいずれかの追加の点に送るので、<InlineMath math="\mu_X" /> を合成すると恒等写像になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>前問のモナドのクライスリ圏の射 <InlineMath math="X \to Y" /> は何か。合成を説明せよ。</p>
                    <ExerciseSolution>
                        <p>射は写像 <InlineMath math="f \colon X \to Y \sqcup \{\bot\}" />、すなわち <InlineMath math="X" /> から <InlineMath math="Y" /> への部分写像（値が定義されない点を <InlineMath math="\bot" /> とする）である。<InlineMath math="g \bullet f" /> は、<InlineMath math="f(x) = \bot" /> ならば <InlineMath math="\bot" />、そうでなければ <InlineMath math="g(f(x))" /> である。これは部分写像の合成である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>べき集合モナドの代数 <InlineMath math="a \colon \mathcal{P}(\{0, 1\}) \to \{0, 1\}" /> で、<InlineMath math="a(\{0, 1\}) = 1" /> となるものを1つ求め、順序の言葉で説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a(S) = \max S" />（<InlineMath math="a(\emptyset) = 0" />）とする。<InlineMath math="a(\{x\}) = x" /> なので第1の条件が成り立つ。<InlineMath math="\displaystyle a(\bigcup \mathcal{S})" /> と <InlineMath math="a(\{a(S) \mid S \in \mathcal{S}\})" /> は、ともに <InlineMath math="\mathcal{S}" /> に現れるすべての元の最大値（なければ <InlineMath math="0" />）なので、第2の条件も成り立つ。これは順序 <InlineMath math="0 \leq 1" /> の上限をとる演算である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>閉包作用素 <InlineMath math="c \colon P \to P" /> をモナドとみるとき、代数は何か。</p>
                    <ExerciseSolution>
                        <p>代数は元 <InlineMath math="p" /> と射 <InlineMath math="c(p) \to p" />、すなわち <InlineMath math="c(p) \leq p" /> となる元である。<InlineMath math="p \leq c(p)" /> は常に成り立つので、反対称律により <InlineMath math="c(p) = p" /> となる。よって代数は閉じた元（不動点）である（Definition 7.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="T" /> 代数 <InlineMath math="(A, a)" /> について、<InlineMath math="a \colon (TA, \mu_A) \to (A, a)" /> は代数の準同型であり、<InlineMath math="\mathcal{C}" /> の分裂エピ射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>準同型の条件は <InlineMath math="a \circ \mu_A = a \circ Ta" /> であり、これは代数の第2の条件そのものである。また代数の第1の条件 <InlineMath math="a \circ \eta_A = \mathrm{id}_A" /> は、<InlineMath math="\eta_A" /> が <InlineMath math="a" /> の右逆であることを示す。よって <InlineMath math="a" /> は <InlineMath math="\mathcal{C}" /> の分裂エピ射である。したがって、すべての代数は自由代数の商である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>モナド <InlineMath math="(T, \eta, \mu)" /> の <InlineMath math="\mu" /> が自然同型ならば、任意の代数 <InlineMath math="(A, a)" /> について <InlineMath math="a" /> は同型射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>単位律 <InlineMath math="\mu_A \circ T\eta_A = \mathrm{id} = \mu_A \circ \eta_{TA}" /> と <InlineMath math="\mu_A" /> の可逆性から、<InlineMath math="T\eta_A = \eta_{TA} = \mu_A^{-1}" /> である。代数について <InlineMath math="a\, \eta_A = \mathrm{id}_A" /> が成り立つ。逆向きを示す。<InlineMath math="\eta" /> の自然性により次が成り立つ。</p>
                        <BlockMath math="\eta_A \circ a = Ta \circ \eta_{TA}" />
                        <p>右辺は <InlineMath math="Ta \circ T\eta_A = T(a \eta_A) = \mathrm{id}_{TA}" /> である。よって <InlineMath math="\eta_A" /> は <InlineMath math="a" /> の逆射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>随伴 <InlineMath math="F \dashv G" /> の定めるモナドを <InlineMath math="T" /> とする。<InlineMath math="\mathcal{D}" /> の対象 <InlineMath math="D" /> に <InlineMath math="KD = (GD, G\varepsilon_D)" /> を対応させ、射 <InlineMath math="h" /> に <InlineMath math="Gh" /> を対応させると、関手 <InlineMath math="K \colon \mathcal{D} \to \mathcal{C}^T" /> が定まり、<InlineMath math="U^T K = G" /> かつ <InlineMath math="K F = F^T" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(GD, G\varepsilon_D)" /> が代数であることを確かめる。第1の条件 <InlineMath math="G\varepsilon_D\, \eta_{GD} = \mathrm{id}" /> は三角恒等式である。第2の条件は、<InlineMath math="\varepsilon" /> の自然性 <InlineMath math="\varepsilon_D\, \varepsilon_{FGD} = \varepsilon_D\, FG\varepsilon_D" /> に <InlineMath math="G" /> を施したものである。</p>
                        <p><InlineMath math="h \colon D \to D'" /> について、<InlineMath math="\varepsilon" /> の自然性 <InlineMath math="h\, \varepsilon_D = \varepsilon_{D'}\, FGh" /> に <InlineMath math="G" /> を施すと、<InlineMath math="Gh" /> が準同型であることがわかる。<InlineMath math="G" /> が関手なので <InlineMath math="K" /> も関手であり、<InlineMath math="U^T K = G" /> は定義から明らかである。また <InlineMath math="KFA = (GFA, G\varepsilon_{FA}) = (TA, \mu_A)" />、<InlineMath math="KFf = GFf = Tf" /> なので <InlineMath math="KF = F^T" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
