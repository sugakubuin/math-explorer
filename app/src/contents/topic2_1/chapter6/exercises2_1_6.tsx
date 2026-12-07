import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>正方行列 <InlineMath math="A" /> が対角化可能であることの定義を述べ、対角化可能であるための必要十分条件を重複度を用いて述べよ。また、<InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> が対角化可能であるかどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p>正則行列 <InlineMath math="P" /> が存在して <InlineMath math="P^{-1}AP" /> が対角行列になるとき、<InlineMath math="A" /> は対角化可能であるという（Definition 6.1-1）。<InlineMath math="A" /> が対角化可能であるための必要十分条件は、各固有値で幾何的重複度と代数的重複度が等しいことである（Theorem 6.1-1）。</p>
                        <p className="mt-2">与えられた <InlineMath math="A" /> の固有値は <InlineMath math="1" /> だけで、代数的重複度は <InlineMath math="2" /> である。<InlineMath math="A - I = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> の核は <InlineMath math="\mathrm{Span}\{\boldsymbol{e}_1\}" /> なので、幾何的重複度は <InlineMath math="1" /> である。両者が異なるので、<InlineMath math="A" /> は対角化可能でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="P^{-1}AP = D" />（<InlineMath math="D" /> は対角行列）のとき、<InlineMath math="A^k" /> を <InlineMath math="P" />、<InlineMath math="D" /> を用いて表せ。また、<InlineMath math="P^{-1}AP = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}" /> のとき、<InlineMath math="A^k" /> を <InlineMath math="P" /> を用いて表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = PDP^{-1}" /> なので、<InlineMath math="A^k = (PDP^{-1})(PDP^{-1})\cdots(PDP^{-1})" /> において隣り合う <InlineMath math="P^{-1}P" /> が <InlineMath math="I" /> になり</p>
                        <BlockMath math="A^k = PD^kP^{-1}" />
                        <p className="mt-2">である（Proposition 6.2-1）。対角行列のべきは対角成分のべきなので</p>
                        <BlockMath math="A^k = P\begin{pmatrix} 2^k & 0 \\ 0 & 3^k \end{pmatrix}P^{-1}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>冪零行列の定義を述べよ。また、零でない冪零行列は対角化可能でないことを、<InlineMath math="N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> を例に説明せよ。</p>
                    <ExerciseSolution>
                        <p>ある正の整数 <InlineMath math="k" /> について <InlineMath math="N^k = O" /> となる正方行列 <InlineMath math="N" /> を冪零行列という。零でない冪零行列は対角化可能でない（Proposition 6.4-1）。</p>
                        <p className="mt-2">与えられた <InlineMath math="N" /> は <InlineMath math="N^2 = O" /> をみたす。特性多項式は <InlineMath math="t^2" /> なので固有値は <InlineMath math="0" /> だけである。もし <InlineMath math="P^{-1}NP = D" /> と対角化できたとすると、<InlineMath math="D" /> の対角成分は固有値なので <InlineMath math="D = O" /> であり、<InlineMath math="N = PDP^{-1} = O" /> となって <InlineMath math="N \neq O" /> に反する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}" /> を対角化せよ。すなわち、<InlineMath math="P^{-1}AP" /> が対角行列となる正則行列 <InlineMath math="P" /> と、その対角行列を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi_A(t) = (t - 4)(t - 1) + 2 = t^2 - 5t + 6 = (t - 2)(t - 3)" /> なので、固有値は <InlineMath math="2" /> と <InlineMath math="3" /> である。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 2" />：<InlineMath math="(A - 2I)\boldsymbol{x} = \boldsymbol{0}" /> は <InlineMath math="2x - 2y = 0" /> なので、固有ベクトル <InlineMath math="(1, 1)^T" /> をとる。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 3" />：<InlineMath math="(A - 3I)\boldsymbol{x} = \boldsymbol{0}" /> は <InlineMath math="x - 2y = 0" /> なので、固有ベクトル <InlineMath math="(2, 1)^T" /> をとる。</p>
                        <p className="mt-2">固有値が相異なるので対角化可能である（Corollary 6.1-1）。固有ベクトルを並べて（§6.2 備考）</p>
                        <BlockMath math="P = \begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix}, \qquad P^{-1}AP = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>問題 6.4 の <InlineMath math="A = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}" /> について、正の整数 <InlineMath math="n" /> に対する <InlineMath math="A^n" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>問題 6.4 の <InlineMath math="P = \begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix}" /> は <InlineMath math="\det P = -1" /> なので、<InlineMath math="P^{-1} = \begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix}" /> である。Proposition 6.2-1 より</p>
                        <BlockMath math="A^n = \begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 2^n & 0 \\ 0 & 3^n \end{pmatrix}\begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} -2^n + 2 \cdot 3^n & 2^{n+1} - 2 \cdot 3^n \\ -2^n + 3^n & 2^{n+1} - 3^n \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="n = 1" /> とすると <InlineMath math="\begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}" /> となり、<InlineMath math="A" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>次の行列が対角化可能であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}" /></p>
                    <p className="mt-2">(2) <InlineMath math="B = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 1 & 3 \end{pmatrix}" /></p>
                    <ExerciseSolution>
                        <p>どちらも三角行列なので、固有値は <InlineMath math="2" />（代数的重複度 <InlineMath math="2" />）と <InlineMath math="3" />（代数的重複度 <InlineMath math="1" />）である。Theorem 6.1-1 により、固有値 <InlineMath math="2" /> の幾何的重複度を調べればよい。</p>
                        <p className="mt-4">(1) <InlineMath math="A - 2I = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}" /> の階数は <InlineMath math="2" /> なので、核の次元は <InlineMath math="3 - 2 = 1" /> である（Corollary 3.3-2）。幾何的重複度 <InlineMath math="1" /> が代数的重複度 <InlineMath math="2" /> より小さいので、対角化可能でない。</p>
                        <p className="mt-4">(2) <InlineMath math="B - 2I = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}" /> の階数は <InlineMath math="1" /> なので、核の次元は <InlineMath math="2" /> である。すべての固有値で重複度が一致するので、対角化可能である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>数列 <InlineMath math="\{a_n\}" /> を <InlineMath math="a_0 = 0" />、<InlineMath math="a_1 = 1" />、<InlineMath math="a_{n+2} = a_{n+1} + 2a_n" /> で定める。<InlineMath math="\boldsymbol{x}_n = (a_{n+1}, a_n)^T" /> とおき、行列の対角化を用いて一般項 <InlineMath math="a_n" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{x}_{n+1} = A\boldsymbol{x}_n" />、<InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 1 & 0 \end{pmatrix}" /> である。<InlineMath math="\Phi_A(t) = t^2 - t - 2 = (t - 2)(t + 1)" /> なので固有値は <InlineMath math="2" /> と <InlineMath math="-1" /> であり、固有ベクトルとして <InlineMath math="(2, 1)^T" /> と <InlineMath math="(1, -1)^T" /> がとれる。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{x}_0 = (1, 0)^T = \frac{1}{3}(2, 1)^T + \frac{1}{3}(1, -1)^T" /> と固有ベクトルで分解すると</p>
                        <BlockMath math="\boldsymbol{x}_n = A^n\boldsymbol{x}_0 = \frac{2^n}{3}(2, 1)^T + \frac{(-1)^n}{3}(1, -1)^T" />
                        <p className="mt-2">である（Proposition 6.2-1、Example 6.2-4）。第 2 成分を読んで</p>
                        <BlockMath math="a_n = \frac{2^n - (-1)^n}{3}" />
                        <p className="mt-2">である。<InlineMath math="a_2 = 1" />、<InlineMath math="a_3 = 3" /> となり、漸化式と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="6" number={8}>
                    <p>次の2つの行列が可換であることを確かめ、同時対角化する基底を求めよ。</p>
                    <BlockMath math="\begin{aligned} A &= \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}, \\ B &= \begin{pmatrix} 0 & 3 \\ 3 & 0 \end{pmatrix} \end{aligned}" />
                    <ExerciseSolution>
                        <p><InlineMath math="B = 3J" />、<InlineMath math="A = I + 2J" />（<InlineMath math="J" /> は非対角成分が <InlineMath math="1" />、対角成分が <InlineMath math="0" /> の行列）なので <InlineMath math="AB = BA" /> である。</p>
                        <p><InlineMath math="J" /> の固有ベクトルは <InlineMath math="(1, 1)" />（固有値 <InlineMath math="1" />）と <InlineMath math="(1, -1)" />（固有値 <InlineMath math="-1" />）である。この基底で <InlineMath math="A" /> は <InlineMath math="\mathrm{diag}(3, -1)" />、<InlineMath math="B" /> は <InlineMath math="\mathrm{diag}(3, -3)" /> になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={9}>
                    <p>対角化可能な正方行列 <InlineMath math="A" /> の固有値が <InlineMath math="\lambda" /> ただ一つであるならば、<InlineMath math="A = \lambda I" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> は対角化可能なので、正則行列 <InlineMath math="P" /> と対角行列 <InlineMath math="D" /> で <InlineMath math="P^{-1}AP = D" /> となる（Definition 6.1-1）。<InlineMath math="D" /> の対角成分は <InlineMath math="A" /> の固有値であり、固有値は <InlineMath math="\lambda" /> だけなので <InlineMath math="D = \lambda I" /> である。よって</p>
                        <BlockMath math="A = PDP^{-1} = P(\lambda I)P^{-1} = \lambda PP^{-1} = \lambda I" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">特に、<InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> のように固有値が <InlineMath math="1" /> だけで <InlineMath math="A \neq I" /> の行列は、対角化可能でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="A" /> が対角化可能ならば、転置 <InlineMath math="A^T" /> と、正の整数 <InlineMath math="k" /> に対する <InlineMath math="A^k" /> も対角化可能であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P^{-1}AP = D" />（<InlineMath math="D" /> は対角行列）とする（Definition 6.1-1）。</p>
                        <p className="mt-2"><InlineMath math="A^T" /> について：両辺の転置をとると <InlineMath math="P^TA^T(P^{-1})^T = D^T = D" /> である。<InlineMath math="Q = (P^{-1})^T" /> とおくと、<InlineMath math="\det Q = \det(P^{-1}) \neq 0" /> なので <InlineMath math="Q" /> は正則であり、<InlineMath math="Q^{-1} = P^T" /> である。よって <InlineMath math="Q^{-1}A^TQ = D" /> であり、<InlineMath math="A^T" /> は対角化可能である。</p>
                        <p className="mt-2"><InlineMath math="A^k" /> について：<InlineMath math="P^{-1}A^kP = (P^{-1}AP)^k = D^k" /> である（Proposition 6.2-1 と同じ計算）。<InlineMath math="D^k" /> は対角行列なので、<InlineMath math="A^k" /> は対角化可能である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={11}>
                    <p><InlineMath math="A" /> を対角化可能な正方行列とし、その固有値はすべて <InlineMath math="0" /> または <InlineMath math="1" /> であるとする。このとき <InlineMath math="A^2 = A" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P^{-1}AP = D" /> とすると、<InlineMath math="D" /> の対角成分は <InlineMath math="A" /> の固有値なので、各対角成分 <InlineMath math="d" /> は <InlineMath math="0" /> または <InlineMath math="1" /> であり、<InlineMath math="d^2 = d" /> をみたす。よって <InlineMath math="D^2 = D" /> である。Proposition 6.2-1 より</p>
                        <BlockMath math="A^2 = PD^2P^{-1} = PDP^{-1} = A" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">問題 5.10 と合わせると、対角化可能な行列については、<InlineMath math="A^2 = A" /> であることと固有値がすべて <InlineMath math="0" /> または <InlineMath math="1" /> であることが同値になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="6" number={12}>
                    <p><InlineMath math="n" /> 次行列 <InlineMath math="A" /> が相異なる <InlineMath math="n" /> 個の固有値をもち、<InlineMath math="AB = BA" /> であるとする。このとき <InlineMath math="B" /> は <InlineMath math="A" /> と同じ基底で対角化され、さらに <InlineMath math="B = p(A)" /> となる多項式 <InlineMath math="p" /> が存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> の固有値を <InlineMath math="\lambda_1, \ldots, \lambda_n" />、固有ベクトルを <InlineMath math="\mathbf{x}_i" /> とする。各固有空間は1次元である。Lemma 6.3-1 より <InlineMath math="B \mathbf{x}_i" /> は同じ固有空間に入るので、<InlineMath math="B \mathbf{x}_i = \mu_i \mathbf{x}_i" /> となる。よって <InlineMath math="B" /> も基底 <InlineMath math="\mathbf{x}_1, \ldots, \mathbf{x}_n" /> で対角化される。</p>
                        <p>固有値は相異なるので、ラグランジュ補間により <InlineMath math="p(\lambda_i) = \mu_i" /> となる <InlineMath math="n - 1" /> 次以下の多項式 <InlineMath math="p" /> がある。このとき <InlineMath math="p(A) \mathbf{x}_i = p(\lambda_i) \mathbf{x}_i = B \mathbf{x}_i" /> が基底のすべての元で成り立つ。よって <InlineMath math="B = p(A)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
