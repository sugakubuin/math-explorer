import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_12_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="\alpha = \sqrt{2} + \sqrt{5}" /> が <InlineMath math="\mathbb{Z}" /> 上整であることを、モニックな関係式を与えて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha^2 = 7 + 2 \sqrt{10}" /> より <InlineMath math="(\alpha^2 - 7)^2 = 40" /> である。よって <InlineMath math="\alpha" /> は次の関係式を満たす。</p>
                        <BlockMath math="\alpha^4 - 14 \alpha^2 + 9 = 0" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="1/2" />、<InlineMath math="(1 + \sqrt{-3})/2" />、<InlineMath math="\sqrt{-3}/2" /> のうち、<InlineMath math="\mathbb{Z}" /> 上整であるものを理由とともに答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Z}" /> は整閉整域なので、最小多項式の係数がすべて整数であるかで判定できる（Corollary 2.2-1）。最小多項式は順に <InlineMath math="X - 1/2" />、<InlineMath math="X^2 - X + 1" />、<InlineMath math="X^2 + 3/4" /> である。よって整なのは <InlineMath math="(1 + \sqrt{-3})/2" /> だけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="\mathbb{Q}(\sqrt{-3})" /> と <InlineMath math="\mathbb{Q}(\sqrt{-1})" /> における <InlineMath math="\mathbb{Z}" /> の整閉包を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d = -3" /> は <InlineMath math="4" /> を法として <InlineMath math="1" /> と合同なので、整閉包は <InlineMath math="\mathbb{Z}[(1 + \sqrt{-3})/2]" /> である。<InlineMath math="d = -1" /> は <InlineMath math="4" /> を法として <InlineMath math="3" /> と合同なので、整閉包は <InlineMath math="\mathbb{Z}[\sqrt{-1}]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="A \subset B" /> を整域の整拡大、<InlineMath math="J \neq 0" /> を <InlineMath math="B" /> のイデアルとする。<InlineMath math="J \cap A \neq 0" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \neq b \in J" /> の整の関係式 <InlineMath math="b^n + a_1 b^{n-1} + \cdots + a_n = 0" /> のうち次数が最小のものをとる。<InlineMath math="a_n = 0" /> なら、整域なので <InlineMath math="b" /> で割って次数が下がる。よって <InlineMath math="a_n \neq 0" /> である。<InlineMath math="a_n = -b (b^{n-1} + \cdots + a_{n-1})" /> は <InlineMath math="J \cap A" /> に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="A \subset B" /> を整拡大とする。<InlineMath math="a \in A" /> が <InlineMath math="B" /> の単元ならば、<InlineMath math="A" /> の単元であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a^{-1} \in B" /> は <InlineMath math="A" /> 上整なので、次の関係式がある。</p>
                        <BlockMath math="a^{-n} + c_1 a^{-(n-1)} + \cdots + c_n = 0" />
                        <p className="mt-2"><InlineMath math="a^{n-1}" /> を掛けると <InlineMath math="a^{-1} = -(c_1 + c_2 a + \cdots + c_n a^{n-1})" /> となる。右辺は <InlineMath math="A" /> の元である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p>体 <InlineMath math="k" /> に対して、<InlineMath math="A = k[t^2, t^3]" /> の商体における整閉包は <InlineMath math="k[t]" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t = t^3/t^2" /> は <InlineMath math="A" /> の商体に属するので、<InlineMath math="A" /> の商体は <InlineMath math="k(t)" /> である。<InlineMath math="t" /> は <InlineMath math="X^2 - t^2" /> の根なので <InlineMath math="k[t]" /> は <InlineMath math="A" /> 上整である。<InlineMath math="k[t]" /> は一意分解整域なので整閉で、<InlineMath math="A" /> 上整な <InlineMath math="k(t)" /> の元は <InlineMath math="k[t]" /> 上整だから <InlineMath math="k[t]" /> に入る。よって整閉包は <InlineMath math="k[t]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p>標数が <InlineMath math="2" /> でない体 <InlineMath math="k" /> で、<InlineMath math="k[x]" /> の自己同型 <InlineMath math="x \mapsto -x" /> が生成する群を <InlineMath math="G" /> とする。<InlineMath math="k[x]^G" /> を求め、<InlineMath math="k[x]^G" /> の素イデアル <InlineMath math="(x^2 - 1)" /> の上にある <InlineMath math="k[x]" /> の素イデアルをすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>不変な多項式は偶数次の項だけからなるので <InlineMath math="k[x]^G = k[x^2]" /> である。<InlineMath math="(x^2 - 1)" /> の上の素イデアルは <InlineMath math="x^2 - 1 = (x - 1)(x + 1)" /> を含むので、<InlineMath math="(x - 1)" /> か <InlineMath math="(x + 1)" /> である。どちらも <InlineMath math="k[x^2]" /> との共通部分は <InlineMath math="(x^2 - 1)" /> なので、2 つとも上にある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="A \subset B" /> を環の拡大、<InlineMath math="C" /> を <InlineMath math="B" /> における <InlineMath math="A" /> の整閉包、<InlineMath math="S" /> を <InlineMath math="A" /> の積閉集合とする。<InlineMath math="S^{-1}C" /> は <InlineMath math="S^{-1}B" /> における <InlineMath math="S^{-1}A" /> の整閉包であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C" /> は <InlineMath math="A" /> 上整なので、<InlineMath math="S^{-1}C" /> は <InlineMath math="S^{-1}A" /> 上整である（Proposition 2.1-1）。逆に <InlineMath math="b/s \in S^{-1}B" /> が <InlineMath math="S^{-1}A" /> 上整とし、次の関係式をとる。</p>
                        <BlockMath math="\Big( \frac{b}{s} \Big)^n + \frac{a_1}{s_1} \Big( \frac{b}{s} \Big)^{n-1} + \cdots + \frac{a_n}{s_n} = 0" />
                        <p className="mt-2"><InlineMath math="t = s_1 \cdots s_n" /> とおき、<InlineMath math="(s t)^n" /> を掛けると、ある <InlineMath math="u \in S" /> で <InlineMath math="u t b" /> が <InlineMath math="A" /> 上のモニックな関係式を満たす。よって <InlineMath math="u t b \in C" /> で、<InlineMath math="b/s = (u t b)/(u t s) \in S^{-1}C" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="B" /> が <InlineMath math="A" /> 上有限生成加群である環の拡大 <InlineMath math="A \subset B" /> では、<InlineMath math="A" /> の各素イデアル <InlineMath math="\mathfrak{p}" /> の上にある <InlineMath math="B" /> の素イデアルは有限個であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S = A \setminus \mathfrak{p}" /> とする。<InlineMath math="\mathfrak{p}" /> の上の素イデアルは、<InlineMath math="R = S^{-1}B/\mathfrak{p} S^{-1}B" /> の素イデアルと 1 対 1 に対応する（Lemma 2.3-1）。<InlineMath math="R" /> は体 <InlineMath math="A_{\mathfrak{p}}/\mathfrak{p} A_{\mathfrak{p}}" /> 上の有限次元ベクトル空間なので、イデアルの降鎖が止まり、アルティン環である。アルティン環の素イデアルは有限個である（Theorem 1.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="A" /> を整閉整域、<InlineMath math="K" /> をその商体とする。モニックな <InlineMath math="f \in A[x]" /> が、モニックな <InlineMath math="g, h \in K[x]" /> によって <InlineMath math="f = g h" /> と分解するならば、<InlineMath math="g, h \in A[x]" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K" /> の拡大体で <InlineMath math="g" /> を 1 次式の積に分解し、根を <InlineMath math="\alpha_1, \ldots, \alpha_r" /> とする。各 <InlineMath math="\alpha_i" /> は <InlineMath math="f" /> の根なので <InlineMath math="A" /> 上整である。<InlineMath math="g" /> の係数は <InlineMath math="\alpha_i" /> の基本対称式（の符号違い）なので、<InlineMath math="A" /> 上整である。係数は <InlineMath math="K" /> に属し <InlineMath math="A" /> は整閉なので、<InlineMath math="g \in A[x]" /> である。<InlineMath math="h" /> も同じである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
