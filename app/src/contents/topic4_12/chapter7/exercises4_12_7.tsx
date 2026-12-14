import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_12_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p><InlineMath math="\mathbb{Z}_5" /> における <InlineMath math="-1" /> の <InlineMath math="5" /> 進展開を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4 (1 + 5 + \cdots + 5^{n-1}) = 5^n - 1" /> なので、次が成り立つ。</p>
                        <BlockMath math="-1 = 4 + 4 \cdot 5 + 4 \cdot 5^2 + \cdots" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="k[[x]]" /> で、<InlineMath math="1 - x" /> の逆元と、<InlineMath math="1 + x + x^2" /> の逆元の <InlineMath math="x^3" /> の項までを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(1 - x)^{-1} = 1 + x + x^2 + \cdots" /> である。<InlineMath math="1 + x + x^2 = (1 - x^3)/(1 - x)" /> なので、逆元は <InlineMath math="(1 - x)(1 + x^3 + \cdots)" /> で、<InlineMath math="x^3" /> までは <InlineMath math="1 - x + x^3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="\mathbb{Z}_7" /> に <InlineMath math="2" /> の平方根があることを示し、<InlineMath math="7^2" /> を法とした近似値を 1 つ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = x^2 - 2" /> は <InlineMath math="f(3) = 7 \equiv 0" />、<InlineMath math="f'(3) = 6 \not\equiv 0 \pmod{7}" /> なので、ヘンゼルの補題により根がある。<InlineMath math="a = 3 + 7 t" /> とおくと <InlineMath math="a^2 \equiv 9 + 42 t \pmod{49}" /> なので、<InlineMath math="6 t \equiv -1 \pmod{7}" /> より <InlineMath math="t = 1" /> である。実際 <InlineMath math="10^2 = 100 \equiv 2 \pmod{49}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="I" /> 進完備な環 <InlineMath math="A" /> では、<InlineMath math="a \in I" /> に対して <InlineMath math="1 - a" /> が単元であることを示せ。</p>
                    <ExerciseSolution>
                        <p>部分和 <InlineMath math="s_n = 1 + a + \cdots + a^{n-1}" /> は、<InlineMath math="s_m - s_n \in I^n" />（<InlineMath math="m \geq n" />）なのでコーシー列で、完備性により極限 <InlineMath math="s" /> をもつ。<InlineMath math="(1 - a) s_n = 1 - a^n" /> の極限をとると <InlineMath math="(1 - a) s = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={5}>
                    <p>ネーター環 <InlineMath math="A" /> とイデアル <InlineMath math="J" /> に対して、<InlineMath math="\widehat{A/J} \cong \hat{A}/J \hat{A}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>完全列 <InlineMath math="0 \to J \to A \to A/J \to 0" /> の完備化は完全である（Theorem 7.4-3）。また <InlineMath math="\hat{J}" /> の像は <InlineMath math="J \hat{A}" /> である（Corollary 7.4-1）。よって <InlineMath math="\widehat{A/J} \cong \hat{A}/J \hat{A}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="\mathbb{Z}" /> の <InlineMath math="(6)" /> 進完備化は <InlineMath math="\mathbb{Z}_2 \times \mathbb{Z}_3" /> に同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p>中国剰余定理により <InlineMath math="\mathbb{Z}/6^n \cong \mathbb{Z}/2^n \times \mathbb{Z}/3^n" /> で、この同型は <InlineMath math="n" /> を変える射影と両立する。逆極限をとると同型 <InlineMath math="\hat{\mathbb{Z}}_{(6)} \cong \mathbb{Z}_2 \times \mathbb{Z}_3" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="p" /> を素数とする。<InlineMath math="\mathbb{Z}_p" /> の元 <InlineMath math="x" /> が単元であることと、展開 <InlineMath math="x = a_0 + a_1 p + \cdots" /> の <InlineMath math="a_0" /> が <InlineMath math="0" /> でないことは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a_0 \neq 0" /> は <InlineMath math="x \notin p \mathbb{Z}_p" /> と同値である。<InlineMath math="\mathbb{Z}_p" /> は極大イデアル <InlineMath math="p \mathbb{Z}_p" /> をもつ局所環なので（Proposition 7.2-1）、単元は <InlineMath math="p \mathbb{Z}_p" /> に入らない元の全体である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="(A, \mathfrak{m})" /> をネーター局所環とする。任意のイデアル <InlineMath math="I" /> について、次が成り立つことを示せ。</p>
                    <BlockMath math="\bigcap_{n} (I + \mathfrak{m}^n) = I" />
                    <ExerciseSolution>
                        <p><InlineMath math="B = A/I" /> はネーター局所環か零環である。零環なら主張は明らかである。そうでなければ、クルルの交叉定理により <InlineMath math="\displaystyle \bigcap (\mathfrak{m} B)^n = 0" /> である（Theorem 7.4-2）。左辺の元の <InlineMath math="B" /> での像は <InlineMath math="\displaystyle \bigcap (\mathfrak{m} B)^n" /> に属するので <InlineMath math="0" /> で、元は <InlineMath math="I" /> に属する。逆の包含は明らかである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="A" /> が <InlineMath math="I" /> 進完備で、<InlineMath math="\bar{e} \in A/I" /> が冪等元ならば、<InlineMath math="\bar{e}" /> に写る <InlineMath math="A" /> の冪等元があることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e_1" /> を <InlineMath math="\bar{e}" /> の持ち上げとし、<InlineMath math="e_{n+1} = 3 e_n^2 - 2 e_n^3" /> とする。<InlineMath math="d_n = e_n^2 - e_n" /> とおくと、次の 2 つの恒等式が成り立つ。</p>
                        <BlockMath math="e_{n+1} - e_n = d_n (1 - 2 e_n)" />
                        <BlockMath math="d_{n+1} = d_n^2 (4 d_n - 3)" />
                        <p className="mt-2"><InlineMath math="d_1 \in I" /> なので、帰納的に <InlineMath math="d_n \in I^n" /> である。よって <InlineMath math="(e_n)" /> はコーシー列で、<InlineMath math="e_n \equiv e_1 \pmod{I}" /> である。極限 <InlineMath math="e" /> は <InlineMath math="\displaystyle e^2 - e = \lim d_n = 0" /> を満たす。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="A" /> をネーター環、<InlineMath math="\hat{A}" /> をその <InlineMath math="I" /> 進完備化とする。<InlineMath math="x \in A" /> が <InlineMath math="A" /> の零因子でなければ、<InlineMath math="x" /> は <InlineMath math="\hat{A}" /> の零因子でもないことを示せ。</p>
                    <ExerciseSolution>
                        <p>仮定により、<InlineMath math="x" /> 倍写像 <InlineMath math="A \to A" /> は単射である。<InlineMath math="\hat{A}" /> は <InlineMath math="A" /> 上平坦なので（Corollary 7.4-1）、<InlineMath math="\hat{A}" /> をテンソルした写像 <InlineMath math="\hat{A} \to \hat{A}" /> も単射である。これは <InlineMath math="x" /> 倍写像である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
