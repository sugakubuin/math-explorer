import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_8_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>不変測度の定義を述べ、積分を用いた同値な条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>確率測度 <InlineMath math="\mu" /> が、すべての可測集合 <InlineMath math="A" /> に対し <InlineMath math="\mu(f^{-1}(A)) = \mu(A)" /> を満たすとき、不変測度という（Definition 8.1-1）。これは、すべての有界可測関数 <InlineMath math="\varphi" /> に対し、<InlineMath math="\int\varphi\circ f\,d\mu = \int\varphi\,d\mu" /> が成り立つことと同値である（Proposition 8.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>エルゴード性の定義を述べ、バーコフのエルゴード定理が、エルゴード的な系で何を主張するかを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^{-1}(A) = A" /> を満たす可測集合 <InlineMath math="A" /> の測度が、常に <InlineMath math="0" /> か <InlineMath math="1" /> であるとき、エルゴード的という（Definition 8.2-1）。エルゴード的なら、<InlineMath math="\varphi\in L^1" /> に対し、ほとんどすべての点で、時間平均 <InlineMath math="\displaystyle \frac1n\sum_{k<n}\varphi(f^k(x))" /> が、空間平均 <InlineMath math="\int\varphi\,d\mu" /> に収束する（Theorem 8.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>ポアンカレの再帰定理を述べよ。また、有限測度の仮定が必要であることを示す例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>有限測度を保存する写像 <InlineMath math="f" /> と可測集合 <InlineMath math="A" /> について、ほとんどすべての <InlineMath math="x\in A" /> は、<InlineMath math="f^n(x)\in A" /> となる <InlineMath math="n" /> を無限個もつ（Theorem 8.3-1）。並進 <InlineMath math="x\mapsto x+1" /> は、<InlineMath math="\mathbb{R}" /> 上のルベーグ測度を保存するが、どの点も元の区間 <InlineMath math="[0,1)" /> に戻らないので、有限測度の仮定は必要である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p>テント写像 <InlineMath math="T(x) = \min(2x,2-2x)" /> が、<InlineMath math="[0,1]" /> 上のルベーグ測度を保存することを示せ。</p>
                    <ExerciseSolution>
                        <p>区間 <InlineMath math="[a,b]\subset[0,1]" /> の逆像は、次の2つの区間の和である。</p>
                        <BlockMath math="T^{-1}([a,b]) = \Bigl[\frac a2,\frac b2\Bigr]\cup\Bigl[1-\frac b2,\,1-\frac a2\Bigr]" />
                        <p>2つの区間は、端点を除いて互いに素で、それぞれの長さは <InlineMath math="(b-a)/2" /> なので、全体の測度は <InlineMath math="b-a" /> である。区間で不変性が成り立つので、区間から生成されるボレル集合でも成り立つ（Definition 8.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>2倍写像のエルゴード性（Proposition 8.2-2）を用いて、ほとんどすべての実数 <InlineMath math="x\in[0,1)" /> の2進展開で、連続する2桁が「11」となる頻度が <InlineMath math="1/4" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi = 1_{[3/4,1)}" /> とおく。<InlineMath math="T^k(x)\in[3/4,1)" /> は、<InlineMath math="x" /> の2進展開の第 <InlineMath math="k+1" /> 桁と第 <InlineMath math="k+2" /> 桁がともに <InlineMath math="1" /> であることと同値である。<InlineMath math="T" /> はエルゴード的なので、Theorem 8.2-1 により、ほとんどすべての <InlineMath math="x" /> で、頻度は <InlineMath math="\int\varphi\,dm = 1/4" /> に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>流れ <InlineMath math="\dot x = -x,\ \dot y = -y" /> が、<InlineMath math="\mathbb{R}^2\setminus\{0\}" /> 上で、密度 <InlineMath math="\rho = 1/(x^2+y^2)" /> の測度を保存することを示せ。ただし、測度 <InlineMath math="\rho\, dx" />（<InlineMath math="\rho > 0" /> は <InlineMath math="C^1" /> 級）が流れの不変測度であることは、<InlineMath math="\operatorname{div}(\rho f) = 0" /> と同値であることを用いてよい（Proposition 8.1-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = (-x,-y)" /> で、<InlineMath math="\operatorname{div}f = -2" /> である。<InlineMath math="\rho = r^{-2}" /> として、<InlineMath math="\nabla\rho\cdot f = -r\partial_r\rho = 2r^{-2}" /> なので、<InlineMath math="\operatorname{div}(\rho f) = \rho\operatorname{div}f+\nabla\rho\cdot f = -2r^{-2}+2r^{-2} = 0" /> である。よって、Proposition 8.1-2 により、<InlineMath math="\rho\,dx\,dy" /> は不変である。ルベーグ測度は、原点へ縮む流れで保存されないが、この測度は保存される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="B = \begin{pmatrix}3&2\\1&1\end{pmatrix}" /> がシンプレクティック行列であることを示し、固有値が <InlineMath math="\lambda,1/\lambda" /> の対であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 1" /> では、シンプレクティック行列は、<InlineMath math="\det = 1" /> の行列である（Example 8.4-1）。<InlineMath math="\det B = 3-2 = 1" /> なので、<InlineMath math="B" /> はシンプレクティックである。固有方程式は <InlineMath math="\lambda^2-4\lambda+1 = 0" /> で、<InlineMath math="\lambda = 2\pm\sqrt3" /> である。<InlineMath math="(2+\sqrt3)(2-\sqrt3) = 1" /> なので、Proposition 8.4-2 (1) と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mu" /> に関してエルゴード的な写像とし、<InlineMath math="\mu(A)>0" /> とする。このとき、ほとんどすべての点の軌道は、<InlineMath math="A" /> を訪れる（すなわち、<InlineMath math="\displaystyle \mu\bigl(\bigcup_{n\ge0}f^{-n}(A)\bigr) = 1" />）ことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle C = \bigcup_{n\ge0}f^{-n}(A)" /> とおく。<InlineMath math="\displaystyle f^{-1}(C) = \bigcup_{n\ge1}f^{-n}(A)\subset C" /> である。<InlineMath math="\displaystyle D = \bigcap_{n\ge0}f^{-n}(C)" /> は、減少する集合の共通部分で、<InlineMath math="\displaystyle f^{-1}(D) = \bigcap_{n\ge1}f^{-n}(C) = D" /> を満たす。各 <InlineMath math="f^{-n}(C)" /> の測度は <InlineMath math="\mu(C)" /> に等しいので、測度の上からの連続性により <InlineMath math="\mu(D) = \mu(C)" /> である。<InlineMath math="C\supset A" /> から <InlineMath math="\mu(C)\ge\mu(A)>0" /> なので、<InlineMath math="\mu(D)>0" /> で、エルゴード性から <InlineMath math="\mu(D) = 1" /> である。よって <InlineMath math="\mu(C) = 1" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="f" /> を、有限測度空間 <InlineMath math="(X,\mu)" /> 上で、<InlineMath math="\mu" /> を保存する写像とし、<InlineMath math="\mu(A)>0" /> とする。このとき、ある <InlineMath math="n\ge1" /> が存在して、<InlineMath math="\mu(A\cap f^{-n}(A))>0" /> となることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N" /> を、<InlineMath math="N\mu(A)>\mu(X)" /> となる自然数とする。集合 <InlineMath math="f^{-k}(A)" />（<InlineMath math="0\le k\le N" />）の測度は、すべて <InlineMath math="\mu(A)" /> で、<InlineMath math="(N+1)\mu(A)>\mu(X)" /> なので、これらが互いに測度 <InlineMath math="0" /> を除いて素であることはない。したがって、ある <InlineMath math="0\le i<j\le N" /> について、<InlineMath math="\mu(f^{-i}(A)\cap f^{-j}(A))>0" /> である。<InlineMath math="f^{-i}(A)\cap f^{-j}(A) = f^{-i}\bigl(A\cap f^{-(j-i)}(A)\bigr)" /> で、<InlineMath math="f" /> が <InlineMath math="\mu" /> を保存するので、<InlineMath math="\mu\bigl(A\cap f^{-(j-i)}(A)\bigr) = \mu(f^{-i}(A)\cap f^{-j}(A))>0" /> である。<InlineMath math="n = j-i\ge1" /> が求めるものである。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>シンプレクティック行列 <InlineMath math="A,B" /> に対し、<InlineMath math="A^{-1}" />、<InlineMath math="A^T" />、<InlineMath math="AB" /> もシンプレクティック行列であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^TJA = J" /> から、<InlineMath math="\det A\ne0" /> で、<InlineMath math="A" /> は可逆である。</p>
                        <p><InlineMath math="A^{-1}" />：<InlineMath math="A^TJA = J" /> の左から <InlineMath math="A^{-T}" />、右から <InlineMath math="A^{-1}" /> をかけて、<InlineMath math="J = (A^{-1})^TJA^{-1}" /> を得る。</p>
                        <p><InlineMath math="A^T" />：上の式の逆行列をとると、<InlineMath math="J^{-1} = AJ^{-1}A^T" /> で、<InlineMath math="J^{-1} = -J" /> から <InlineMath math="J = AJA^T = (A^T)^TJ(A^T)" /> を得る。</p>
                        <p><InlineMath math="AB" />：<InlineMath math="(AB)^TJ(AB) = B^T(A^TJA)B = B^TJB = J" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
