import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter13() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="13" number={1}>
                    <p>実対称行列のスペクトル分解定理を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 次実対称行列 <InlineMath math="A" /> の相異なる固有値を <InlineMath math="\lambda_1, \ldots, \lambda_k" />、固有空間 <InlineMath math="W(\lambda_i)" /> への直交射影行列を <InlineMath math="P_i" /> とすると</p>
                        <BlockMath math="A = \lambda_1P_1 + \lambda_2P_2 + \cdots + \lambda_kP_k" />
                        <p className="mt-2">が成り立つ。さらに <InlineMath math="P_i^2 = P_i" />、<InlineMath math="P_i^T = P_i" />、<InlineMath math="i \neq j" /> のとき <InlineMath math="P_iP_j = O" />、<InlineMath math="P_1 + \cdots + P_k = I" /> である（Theorem 13.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="13" number={2}>
                    <p>スペクトル分解を用いた行列関数 <InlineMath math="f(A)" /> の定義を述べよ。また、<InlineMath math="A = \mathrm{diag}(1, 2)" /> について <InlineMath math="e^A" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle A = \sum_{i=1}^k \lambda_iP_i" /> をスペクトル分解とし、<InlineMath math="f" /> を固有値の上で定義された関数とする。<InlineMath math="\displaystyle f(A) = \sum_{i=1}^k f(\lambda_i)P_i" /> と定める（Definition 13.3-1）。</p>
                        <p className="mt-2"><InlineMath math="A = 1 \cdot \mathrm{diag}(1, 0) + 2 \cdot \mathrm{diag}(0, 1)" /> がスペクトル分解なので</p>
                        <BlockMath math="e^A = e\,\mathrm{diag}(1, 0) + e^2\,\mathrm{diag}(0, 1) = \begin{pmatrix} e & 0 \\ 0 & e^2 \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="13" number={3}>
                    <p>半正定値行列の平方根の存在と一意性の定理を述べよ。また、<InlineMath math="\begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix}" /> の平方根を答えよ。</p>
                    <ExerciseSolution>
                        <p>半正定値な実対称行列 <InlineMath math="A" /> に対し、<InlineMath math="R^2 = A" /> をみたす半正定値対称行列 <InlineMath math="R" /> がただ一つ存在する。これを <InlineMath math="\sqrt{A}" /> と書く（Theorem 13.4-1）。スペクトル分解 <InlineMath math="A = \sum \lambda_iP_i" /> を用いると <InlineMath math="\sqrt{A} = \sum \sqrt{\lambda_i}P_i" /> である。</p>
                        <p className="mt-2">与えられた行列では <InlineMath math="\sqrt{A} = \mathrm{diag}(2, 3)" /> である。<InlineMath math="\mathrm{diag}(-2, 3)" /> も 2 乗すると <InlineMath math="A" /> になるが、半正定値でないので除かれる（§13.4 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="13" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> のスペクトル分解を求めよ。</p>
                    <ExerciseSolution>
                        <p>固有値は <InlineMath math="3" /> と <InlineMath math="1" /> で、正規化した固有ベクトルは <InlineMath math="\boldsymbol{u}_1 = \frac{1}{\sqrt{2}}(1, 1)^T" />、<InlineMath math="\boldsymbol{u}_2 = \frac{1}{\sqrt{2}}(1, -1)^T" /> である（問題 11.1）。固有空間への直交射影は <InlineMath math="P_i = \boldsymbol{u}_i\boldsymbol{u}_i^T" /> なので（Proposition 8.5-1）</p>
                        <BlockMath math="P_1 = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \qquad P_2 = \frac{1}{2}\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="3P_1 + P_2 = \frac{1}{2}\begin{pmatrix} 4 & 2 \\ 2 & 4 \end{pmatrix} = A" />、<InlineMath math="P_1 + P_2 = I" /> となり、Theorem 13.1-1 が成り立つ（Example 13.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="13" number={5}>
                    <p>問題 13.4 の射影 <InlineMath math="P_1" />、<InlineMath math="P_2" /> を、射影の多項式表示を用いて <InlineMath math="A" /> から直接求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 13.1-2 より、相異なる固有値が <InlineMath math="\lambda_1 = 3" />、<InlineMath math="\lambda_2 = 1" /> のとき</p>
                        <BlockMath math="P_1 = \frac{A - I}{3 - 1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \qquad P_2 = \frac{A - 3I}{1 - 3} = -\frac{1}{2}\begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}" />
                        <p className="mt-2">であり、問題 13.4 の結果と一致する。固有ベクトルを求めずに射影が得られる（Example 13.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="13" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> と実数 <InlineMath math="t" /> について、<InlineMath math="e^{tA}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="tA = 3tP_1 + tP_2" /> がスペクトル分解である（問題 13.4）。Definition 13.3-1 より</p>
                        <BlockMath math="e^{tA} = e^{3t}P_1 + e^tP_2 = \frac{1}{2}\begin{pmatrix} e^{3t} + e^t & e^{3t} - e^t \\ e^{3t} - e^t & e^{3t} + e^t \end{pmatrix}" />
                        <p className="mt-2">である（Example 13.3-1）。<InlineMath math="t = 0" /> で <InlineMath math="I" /> になる。これは連立微分方程式 <InlineMath math="\boldsymbol{x}' = A\boldsymbol{x}" /> の解 <InlineMath math="\boldsymbol{x}(t) = e^{tA}\boldsymbol{x}(0)" /> を与える（§13.3 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="13" number={7}>
                    <p><InlineMath math="A = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}" /> の平方根 <InlineMath math="\sqrt{A}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> の固有値は <InlineMath math="9" />（固有ベクトル <InlineMath math="(1, 1)^T" />）と <InlineMath math="1" />（固有ベクトル <InlineMath math="(1, -1)^T" />）で、ともに正なので <InlineMath math="A" /> は正定値である。射影は問題 13.4 と同じ <InlineMath math="P_1" />、<InlineMath math="P_2" /> である。Theorem 13.4-1 より</p>
                        <BlockMath math="\sqrt{A} = 3P_1 + 1 \cdot P_2 = \frac{1}{2}\begin{pmatrix} 4 & 2 \\ 2 & 4 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" />
                        <p className="mt-2">である。実際 <InlineMath math="\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}^2 = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}" /> である（Example 13.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="13" number={8}>
                    <p>実対称行列 <InlineMath math="A" /> のスペクトル分解を <InlineMath math="\displaystyle A = \sum_{i=1}^k \lambda_iP_i" /> とする。正の整数 <InlineMath math="m" /> について <InlineMath math="\displaystyle A^m = \sum_{i=1}^k \lambda_i^mP_i" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m" /> についての帰納法で示す。<InlineMath math="m = 1" /> はスペクトル分解そのものである。<InlineMath math="m" /> で成り立つとすると</p>
                        <BlockMath math="\begin{aligned} A^{m+1} &= A^mA \\ &= \left(\sum_{i=1}^k \lambda_i^mP_i\right)\left(\sum_{j=1}^k \lambda_jP_j\right) \\ &= \sum_{i,j} \lambda_i^m\lambda_jP_iP_j \end{aligned}" />
                        <p className="mt-2">である。Theorem 13.1-1 より <InlineMath math="i \neq j" /> のとき <InlineMath math="P_iP_j = O" />、<InlineMath math="P_i^2 = P_i" /> なので、<InlineMath math="i = j" /> の項だけが残り</p>
                        <BlockMath math="A^{m+1} = \sum_{i=1}^k \lambda_i^{m+1}P_i" />
                        <p className="mt-2">である。したがって、<InlineMath math="f(t) = t^m" /> に対する Definition 13.3-1 の <InlineMath math="f(A)" /> は、通常の行列のべきと一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="13" number={9}>
                    <p><InlineMath math="A" /> を実対称行列とする。<InlineMath math="e^A" /> は正定値対称行列であり、<InlineMath math="e^Ae^{-A} = I" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p>スペクトル分解 <InlineMath math="\displaystyle A = \sum_{i=1}^k \lambda_iP_i" /> をとる（Theorem 13.1-1）。Definition 13.3-1 より <InlineMath math="\displaystyle e^A = \sum_i e^{\lambda_i}P_i" />、<InlineMath math="\displaystyle e^{-A} = \sum_i e^{-\lambda_i}P_i" /> である。</p>
                        <p className="mt-2">対称性：各 <InlineMath math="P_i" /> は対称なので、<InlineMath math="e^A" /> も対称である。</p>
                        <p className="mt-2">正定値性：<InlineMath math="\boldsymbol{x} \in W(\lambda_j)" /> ならば、<InlineMath math="P_i\boldsymbol{x}" /> は <InlineMath math="i = j" /> のとき <InlineMath math="\boldsymbol{x}" />、<InlineMath math="i \neq j" /> のとき <InlineMath math="\boldsymbol{0}" /> である。よって <InlineMath math="e^A\boldsymbol{x} = e^{\lambda_j}\boldsymbol{x}" /> であり、<InlineMath math="e^A" /> の固有値は <InlineMath math="e^{\lambda_1}, \ldots, e^{\lambda_k}" /> である。これらはすべて正なので、Theorem 12.2-1 より <InlineMath math="e^A" /> は正定値である。</p>
                        <p className="mt-2">逆行列：<InlineMath math="P_iP_j = O" />（<InlineMath math="i \neq j" />）、<InlineMath math="P_i^2 = P_i" /> より</p>
                        <BlockMath math="e^Ae^{-A} = \sum_{i,j} e^{\lambda_i}e^{-\lambda_j}P_iP_j = \sum_i P_i = I" />
                        <p className="mt-2">である（Proposition 13.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="13" number={10}>
                    <p><InlineMath math="A" /> を半正定値な実対称行列とし、<InlineMath math="R = \sqrt{A}" /> とする。任意の <InlineMath math="\boldsymbol{x}" /> について <InlineMath math="\boldsymbol{x}^TA\boldsymbol{x} = \|R\boldsymbol{x}\|^2" /> が成り立つことを示せ。さらに、<InlineMath math="\mathrm{Ker}(A) = \mathrm{Ker}(R)" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R" /> は対称で <InlineMath math="R^2 = A" /> である（Theorem 13.4-1）。よって</p>
                        <BlockMath math="\boldsymbol{x}^TA\boldsymbol{x} = \boldsymbol{x}^TR^TR\boldsymbol{x} = (R\boldsymbol{x})^T(R\boldsymbol{x}) = \|R\boldsymbol{x}\|^2" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="\mathrm{Ker}(R) \subseteq \mathrm{Ker}(A)" />：<InlineMath math="R\boldsymbol{x} = \boldsymbol{0}" /> ならば <InlineMath math="A\boldsymbol{x} = R(R\boldsymbol{x}) = \boldsymbol{0}" /> である。</p>
                        <p className="mt-2"><InlineMath math="\mathrm{Ker}(A) \subseteq \mathrm{Ker}(R)" />：<InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> ならば <InlineMath math="\|R\boldsymbol{x}\|^2 = \boldsymbol{x}^TA\boldsymbol{x} = 0" /> なので、<InlineMath math="R\boldsymbol{x} = \boldsymbol{0}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
