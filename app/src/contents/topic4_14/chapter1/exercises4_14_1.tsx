import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_14_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="V" /> を基底 <InlineMath math="e_1, e_2, e_3" /> をもつベクトル空間とする。対称代数の2次の部分 <InlineMath math="S(V)_2" /> の基底を書き、<InlineMath math="\dim S(V)_4" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>基底は <InlineMath math="2" /> 次の単項式</p>
                        <BlockMath math="\begin{aligned} &e_1^2, \ e_2^2, \ e_3^2, \\ &e_1 e_2, \ e_1 e_3, \ e_2 e_3 \end{aligned}" />
                        <p className="mt-2">である。次元の公式から <InlineMath math="\displaystyle \dim S(V)_4 = \binom{6}{4} = 15" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p>2変数の対称式 <InlineMath math="x_1^3 + x_2^3" /> を、基本対称式 <InlineMath math="s_1 = x_1 + x_2" />、<InlineMath math="s_2 = x_1 x_2" /> の多項式で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s_1^3 = x_1^3 + x_2^3 + 3 x_1 x_2 (x_1 + x_2)" /> だから</p>
                        <BlockMath math="x_1^3 + x_2^3 = s_1^3 - 3 s_1 s_2" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p><InlineMath math="\dim V = 4" /> のとき、<InlineMath math="\dim S(V)_2" /> と <InlineMath math="\dim \Lambda^2 V" /> を求め、その差が何に対応するかを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \dim S(V)_2 = \binom{5}{2} = 10" />、<InlineMath math="\displaystyle \dim \Lambda^2 V = \binom{4}{2} = 6" /> である。差の <InlineMath math="4" /> は、同じ基底ベクトルを2回使う単項式 <InlineMath math="e_i^2" /> の個数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="V = K^2" /> の標準基底を <InlineMath math="e_1, e_2" /> とし、線形形式 <InlineMath math="\varphi" /> を <InlineMath math="\varphi(e_1) = 2" />、<InlineMath math="\varphi(e_2) = 1" /> で定める。<InlineMath math="\varphi" /> を延長する代数準同型 <InlineMath math="F : S(V) \to K" /> について、<InlineMath math="F((e_1 - e_2)^3)" /> を求めよ。また、<InlineMath math="(e_1 - e_2)^3" /> を単項式で展開して値を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> は代数準同型だから <InlineMath math="F((e_1 - e_2)^3) = (2 - 1)^3 = 1" /> である。展開すると</p>
                        <BlockMath math="\begin{aligned} (e_1 - e_2)^3 &= e_1^3 - 3 e_1^2 e_2 \\ &\quad + 3 e_1 e_2^2 - e_2^3 \end{aligned}" />
                        <p className="mt-2">であり、値は <InlineMath math="8 - 12 + 6 - 1 = 1" /> となって一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="V = K^2" /> の線形写像 <InlineMath math="g" /> を <InlineMath math="g e_1 = e_1 + e_2" />、<InlineMath math="g e_2 = e_2" /> で定める。<InlineMath math="g" /> が誘導する <InlineMath math="S(g)" /> について <InlineMath math="S(g)(e_1^2)" /> と <InlineMath math="S(g)(e_1 e_2)" /> を求め、<InlineMath math="\Lambda^2 g (e_1 \wedge e_2)" /> と比較せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S(g)" /> は代数準同型なので</p>
                        <BlockMath math="\begin{aligned} S(g)(e_1^2) &= e_1^2 + 2 e_1 e_2 + e_2^2, \\ S(g)(e_1 e_2) &= e_1 e_2 + e_2^2 \end{aligned}" />
                        <p className="mt-2">である。一方</p>
                        <BlockMath math="\Lambda^2 g (e_1 \wedge e_2) = (e_1 + e_2) \wedge e_2 = e_1 \wedge e_2" />
                        <p className="mt-2">であり、<InlineMath math="\det g = 1" /> 倍になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p>3変数の対称式 <InlineMath math="f = x_1^2 x_2^2 + x_1^2 x_3^2 + x_2^2 x_3^2" /> を、基本対称式で表せ。</p>
                    <ExerciseSolution>
                        <p>先頭単項式は <InlineMath math="x_1^2 x_2^2" /> なので、指数 <InlineMath math="(2, 2, 0)" /> に対応して <InlineMath math="s_2^2" /> を引く。</p>
                        <BlockMath math="s_2^2 = f + 2 x_1 x_2 x_3 (x_1 + x_2 + x_3)" />
                        <p className="mt-2">だから</p>
                        <BlockMath math="f = s_2^2 - 2 s_1 s_3" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="t^3 - 2 t^2 + 3 t - 4" /> の3つの根を <InlineMath math="\alpha, \beta, \gamma" /> とする（重複を込める）。根を求めずに、<InlineMath math="\alpha^2 + \beta^2 + \gamma^2" /> と <InlineMath math="\alpha^3 + \beta^3 + \gamma^3" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>根と係数の関係から <InlineMath math="s_1 = 2" />、<InlineMath math="s_2 = 3" />、<InlineMath math="s_3 = 4" /> である。</p>
                        <BlockMath math="\begin{aligned} \alpha^2 + \beta^2 + \gamma^2 &= s_1^2 - 2 s_2 \\ &= 4 - 6 = -2 \end{aligned}" />
                        <BlockMath math="\begin{aligned} \alpha^3 + \beta^3 + \gamma^3 &= s_1^3 - 3 s_1 s_2 + 3 s_3 \\ &= 8 - 18 + 12 = 2 \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="V, W" /> を有限次元ベクトル空間とする。すべての <InlineMath math="k \geq 0" /> について次が成り立つことを示せ。</p>
                    <BlockMath math="\begin{aligned} &\dim S(V \oplus W)_k \\ &= \sum_{i=0}^{k} \dim S(V)_i \, \dim S(W)_{k-i} \end{aligned}" />
                    <ExerciseSolution>
                        <p><InlineMath math="V" /> の基底を <InlineMath math="e_1, \ldots, e_m" />、<InlineMath math="W" /> の基底を <InlineMath math="f_1, \ldots, f_n" /> とする。これらを合わせると <InlineMath math="V \oplus W" /> の基底になるので、<InlineMath math="S(V \oplus W)_k" /> の基底は <InlineMath math="k" /> 次の単項式 <InlineMath math="e^a f^b" />（<InlineMath math="|a| + |b| = k" />）の全体である。ここで <InlineMath math="|a|" /> は指数の和である。</p>
                        <p className="mt-2"><InlineMath math="|a| = i" /> と固定すると、<InlineMath math="e^a" /> は <InlineMath math="S(V)_i" /> の基底を、<InlineMath math="f^b" /> は <InlineMath math="S(W)_{k-i}" /> の基底を独立に動く。したがってその個数は <InlineMath math="\dim S(V)_i \dim S(W)_{k-i}" /> である。<InlineMath math="i = 0, \ldots, k" /> について足せば主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="K" /> の標数が <InlineMath math="0" /> のとき、<InlineMath math="S(V)_k" /> は <InlineMath math="k" /> 乗の元 <InlineMath math="v^k" />（<InlineMath math="v \in V" />）全体で張られることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v_1, \ldots, v_k \in V" /> に対して、次の等式を示せばよい。</p>
                        <BlockMath math="\begin{aligned} &k! \, v_1 \cdots v_k \\ &= \sum_{I} (-1)^{k - |I|} \Big( \sum_{i \in I} v_i \Big)^k \end{aligned}" />
                        <p className="mt-2">ここで <InlineMath math="I" /> は <InlineMath math="\{1, \ldots, k\}" /> の部分集合全体を動く。</p>
                        <p className="mt-2">右辺の <InlineMath math="I" /> の項を展開すると、写像 <InlineMath math="\sigma : \{1, \ldots, k\} \to I" /> にわたる積 <InlineMath math="v_{\sigma(1)} \cdots v_{\sigma(k)}" /> の和になる。像が <InlineMath math="J" /> である <InlineMath math="\sigma" /> の係数の総和は <InlineMath math="J" /> を含む <InlineMath math="I" /> にわたる <InlineMath math="(-1)^{k-|I|}" /> の和である。<InlineMath math="J" /> が全体でなければ、二項定理によりこの和は <InlineMath math="(1-1)^{k - |J|} = 0" /> である。<InlineMath math="J" /> が全体のとき、和は <InlineMath math="1" /> で、そのような <InlineMath math="\sigma" /> は <InlineMath math="k!" /> 個の置換である。<InlineMath math="S(V)" /> は可換なので、各置換の積は <InlineMath math="v_1 \cdots v_k" /> に等しい。</p>
                        <p className="mt-2"><InlineMath math="S(V)_k" /> は <InlineMath math="v_1 \cdots v_k" /> の形の元で張られ、<InlineMath math="k!" /> は可逆なので、主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="K" /> の標数は <InlineMath math="2" /> でないとする。<InlineMath math="f \in K[x_1, \ldots, x_n]" /> が、すべての互換 <InlineMath math="\tau" /> で <InlineMath math="\tau f = -f" /> を満たすとする。<InlineMath math="\displaystyle \Delta = \prod_{i < j} (x_i - x_j)" /> とおくとき、対称式 <InlineMath math="g" /> があって <InlineMath math="f = \Delta g" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="i < j" /> とする。互換 <InlineMath math="(i\,j)" /> の条件で <InlineMath math="x_i = x_j" /> を代入すると、<InlineMath math="f|_{x_i = x_j} = -f|_{x_i = x_j}" /> となる。標数が <InlineMath math="2" /> でないので <InlineMath math="f|_{x_i = x_j} = 0" /> である。<InlineMath math="f" /> を <InlineMath math="x_i" /> の多項式とみて因数定理を使うと、<InlineMath math="x_i - x_j" /> は <InlineMath math="f" /> を割る。</p>
                        <p className="mt-2"><InlineMath math="x_i - x_j" />（<InlineMath math="i < j" />）は1次式なので既約で、互いに定数倍でない。多項式環は一意分解整域だから、積 <InlineMath math="\Delta" /> が <InlineMath math="f" /> を割り、<InlineMath math="f = \Delta g" /> と書ける。</p>
                        <p className="mt-2">隣り合う添字の互換は、<InlineMath math="\Delta" /> の因子のうち <InlineMath math="x_i - x_{i+1}" /> の符号を変え、残りの因子を並べ替えるだけなので、<InlineMath math="\tau \Delta = -\Delta" /> である。よって <InlineMath math="\tau (\Delta g) = -\Delta g" /> から <InlineMath math="\tau g = g" /> となる。隣り合う互換は <InlineMath math="S_n" /> を生成するので、<InlineMath math="g" /> は対称式である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
