import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_6_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>基本解行列の定義を述べよ。また、<InlineMath math="A = \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}" /> について</p>
                    <BlockMath math="\Phi(x) = \begin{pmatrix} e^x & e^{2x} \\ e^x & 2e^{2x} \end{pmatrix}" />
                    <p className="mt-2">が <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の基本解行列であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>斉次連立系 <InlineMath math="\boldsymbol{y}' = A(x)\boldsymbol{y}" /> の <InlineMath math="n" /> 個の一次独立な解を列に並べた行列値関数を基本解行列という（Definition 6.1-2）。</p>
                        <p className="mt-2">第1列 <InlineMath math="\boldsymbol{\phi}_1 = (e^x, e^x)^\top" />、第2列 <InlineMath math="\boldsymbol{\phi}_2 = (e^{2x}, 2e^{2x})^\top" /> について</p>
                        <BlockMath math="\boldsymbol{\phi}_1' = \begin{pmatrix} e^x \\ e^x \end{pmatrix} = \begin{pmatrix} e^x \\ -2e^x + 3e^x \end{pmatrix} = A\boldsymbol{\phi}_1, \quad \boldsymbol{\phi}_2' = \begin{pmatrix} 2e^{2x} \\ 4e^{2x} \end{pmatrix} = \begin{pmatrix} 2e^{2x} \\ -2e^{2x} + 6e^{2x} \end{pmatrix} = A\boldsymbol{\phi}_2" />
                        <p className="mt-2">であるから、各列は解である。</p>
                        <BlockMath math="\det\Phi(x) = 2e^{3x} - e^{3x} = e^{3x} \neq 0" />
                        <p className="mt-2">なので、Theorem 6.1-2 より列は一次独立であり、<InlineMath math="\Phi" /> は基本解行列である。リウヴィルの公式 <InlineMath math="\det\Phi(x) = \det\Phi(0)e^{(\operatorname{tr}A)x} = e^{3x}" /> とも一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>3階方程式 <InlineMath math="y''' + 2y'' - y' + 3y = e^x" /> を、<InlineMath math="y_1 = y" />、<InlineMath math="y_2 = y'" />、<InlineMath math="y_3 = y''" /> とおいて1階連立線形方程式系 <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y} + \boldsymbol{b}(x)" /> の形に書き換えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = y_3" /> であり、方程式より <InlineMath math="y_3' = y''' = -3y_1 + y_2 - 2y_3 + e^x" /> である。よって</p>
                        <BlockMath math="\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix}' = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -3 & 1 & -2 \end{pmatrix}\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix} + \begin{pmatrix} 0 \\ 0 \\ e^x \end{pmatrix}" />
                        <p className="mt-2">である（Proposition 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>正方行列 <InlineMath math="A" /> の行列指数関数 <InlineMath math="e^{Ax}" /> の定義を述べよ。また、<InlineMath math="N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> について <InlineMath math="e^{Nx}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> と実数 <InlineMath math="x" /> に対し</p>
                        <BlockMath math="e^{Ax} = \sum_{k=0}^{\infty}\frac{x^k}{k!}A^k = I + xA + \frac{x^2}{2!}A^2 + \cdots" />
                        <p className="mt-2">と定める（Definition 6.2-1）。</p>
                        <p className="mt-2"><InlineMath math="N^2 = O" /> なので、<InlineMath math="k \geq 2" /> で <InlineMath math="N^k = O" /> である。よって</p>
                        <BlockMath math="e^{Nx} = I + xN = \begin{pmatrix} 1 & x \\ 0 & 1 \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" /> について、<InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の一般解を求め、初期条件 <InlineMath math="\boldsymbol{y}(0) = (1, 0)^\top" /> をみたす解を求めよ。また <InlineMath math="e^{Ax}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>固有多項式は <InlineMath math="(\lambda - 1)^2 - 4 = (\lambda - 3)(\lambda + 1)" /> であり、固有値は <InlineMath math="3" />、<InlineMath math="-1" /> である。固有ベクトルとして <InlineMath math="\boldsymbol{v}_1 = (1, 1)^\top" />、<InlineMath math="\boldsymbol{v}_2 = (1, -1)^\top" /> がとれる。Theorem 6.2-2 より一般解は</p>
                        <BlockMath math="\boldsymbol{y} = c_1e^{3x}\begin{pmatrix} 1 \\ 1 \end{pmatrix} + c_2e^{-x}\begin{pmatrix} 1 \\ -1 \end{pmatrix}" />
                        <p className="mt-2">である。初期条件より <InlineMath math="c_1 + c_2 = 1" />、<InlineMath math="c_1 - c_2 = 0" /> なので <InlineMath math="c_1 = c_2 = 1/2" /> であり</p>
                        <BlockMath math="\boldsymbol{y} = \frac{1}{2}\begin{pmatrix} e^{3x} + e^{-x} \\ e^{3x} - e^{-x} \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="P = (\boldsymbol{v}_1 \ \boldsymbol{v}_2)" /> とすると <InlineMath math="P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" /> であり、Theorem 6.2-2 より</p>
                        <BlockMath math="e^{Ax} = P\begin{pmatrix} e^{3x} & 0 \\ 0 & e^{-x} \end{pmatrix}P^{-1} = \frac{1}{2}\begin{pmatrix} e^{3x} + e^{-x} & e^{3x} - e^{-x} \\ e^{3x} - e^{-x} & e^{3x} + e^{-x} \end{pmatrix}" />
                        <p className="mt-2">である。その第1列は上で求めた解に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & -2 \\ 1 & -1 \end{pmatrix}" /> について、<InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の実数値の一般解を求めよ。</p>
                    <ExerciseSolution>
                        <p>固有多項式は <InlineMath math="\lambda^2 - (\operatorname{tr}A)\lambda + \det A = \lambda^2 + 1" /> であり、固有値は <InlineMath math="\pm i" /> である。<InlineMath math="\lambda = i" /> の固有ベクトルは <InlineMath math="(1 - i)w_1 - 2w_2 = 0" /> から <InlineMath math="\boldsymbol{w} = (2, 1 - i)^\top" /> ととれ、<InlineMath math="\boldsymbol{p} = (2, 1)^\top" />、<InlineMath math="\boldsymbol{q} = (0, -1)^\top" /> である。Theorem 6.3-1（<InlineMath math="\alpha = 0" />、<InlineMath math="\beta = 1" />）より</p>
                        <BlockMath math="\boldsymbol{y}_1 = \begin{pmatrix} 2\cos x \\ \cos x + \sin x \end{pmatrix}, \quad \boldsymbol{y}_2 = \begin{pmatrix} 2\sin x \\ \sin x - \cos x \end{pmatrix}" />
                        <p className="mt-2">が一次独立な実数解であり、一般解は <InlineMath math="\boldsymbol{y} = c_1\boldsymbol{y}_1 + c_2\boldsymbol{y}_2" /> である。検算すると、<InlineMath math="\boldsymbol{y}_1' = (-2\sin x, \cos x - \sin x)^\top" />、<InlineMath math="A\boldsymbol{y}_1 = (2\cos x - 2\cos x - 2\sin x, 2\cos x - \cos x - \sin x)^\top" /> であり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}" />、<InlineMath math="\boldsymbol{b} = (0, 1)^\top" /> とする。非斉次系 <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y} + \boldsymbol{b}" />、<InlineMath math="\boldsymbol{y}(0) = \boldsymbol{0}" /> の解を定数変化法で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi(x) = \begin{pmatrix} \cos x & \sin x \\ -\sin x & \cos x \end{pmatrix}" /> は、各列が解で <InlineMath math="\det\Phi = 1" /> なので基本解行列である。<InlineMath math="\Phi(t)^{-1} = \begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix}" /> であり、<InlineMath math="\Phi(t)^{-1}\boldsymbol{b} = (-\sin t, \cos t)^\top" /> である。Theorem 6.1-3 より</p>
                        <BlockMath math="\boldsymbol{y}(x) = \Phi(x)\int_0^x\begin{pmatrix} -\sin t \\ \cos t \end{pmatrix}dt = \Phi(x)\begin{pmatrix} \cos x - 1 \\ \sin x \end{pmatrix} = \begin{pmatrix} 1 - \cos x \\ \sin x \end{pmatrix}" />
                        <p className="mt-2">である。検算すると、<InlineMath math="y_1' = \sin x = y_2" />、<InlineMath math="y_2' = \cos x = -y_1 + 1" /> であり、<InlineMath math="\boldsymbol{y}(0) = \boldsymbol{0}" /> をみたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}" /> について、<InlineMath math="e^{Ax}" /> を行列指数関数の定義から求め、初期条件 <InlineMath math="\boldsymbol{y}(0) = (1, 1)^\top" /> をみたす <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = 2I + N" />、<InlineMath math="N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> と書ける。<InlineMath math="2I" /> と <InlineMath math="N" /> は可換で <InlineMath math="N^2 = O" /> なので、二項定理より <InlineMath math="A^k = 2^kI + k2^{k-1}N" /> である。よって</p>
                        <BlockMath math="\begin{aligned} e^{Ax} &= \sum_{k=0}^{\infty}\frac{x^k}{k!}2^kI + \sum_{k=1}^{\infty}\frac{x^k}{(k - 1)!}2^{k-1}N \\ &= e^{2x}I + xe^{2x}N \\ &= e^{2x}\begin{pmatrix} 1 & x \\ 0 & 1 \end{pmatrix} \end{aligned}" />
                        <p className="mt-2">である（Definition 6.2-1）。Theorem 6.2-1 より解は</p>
                        <BlockMath math="\boldsymbol{y} = e^{Ax}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = e^{2x}\begin{pmatrix} 1 + x \\ 1 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="A" /> の固有値は 2 のみで、固有ベクトルは <InlineMath math="(1, 0)^\top" /> の定数倍しかないので、<InlineMath math="A" /> は対角化できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="A(x)" /> を区間 <InlineMath math="I" /> 上の連続な <InlineMath math="2 \times 2" /> 行列値関数とし、<InlineMath math="\Phi(x)" /> を各列が <InlineMath math="\boldsymbol{y}' = A(x)\boldsymbol{y}" /> の解である行列値関数とする。<InlineMath math="(\det\Phi)' = \operatorname{tr}A(x)\det\Phi" /> を示し、これを用いてリウヴィルの公式</p>
                    <BlockMath math="\det\Phi(x) = \det\Phi(x_0)\exp\left(\int_{x_0}^{x}\operatorname{tr}A(t)\,dt\right)" />
                    <p className="mt-2">を示せ。（Theorem 6.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi" /> の第 <InlineMath math="i" /> 行を <InlineMath math="\boldsymbol{r}_i" /> と書くと、<InlineMath math="\Phi' = A\Phi" /> より <InlineMath math="\boldsymbol{r}_1' = a_{11}\boldsymbol{r}_1 + a_{12}\boldsymbol{r}_2" />、<InlineMath math="\boldsymbol{r}_2' = a_{21}\boldsymbol{r}_1 + a_{22}\boldsymbol{r}_2" /> である。<InlineMath math="\det\Phi = \det(\boldsymbol{r}_1, \boldsymbol{r}_2)" />（行を並べた行列式）は各行について線形なので、積の微分法より</p>
                        <BlockMath math="(\det\Phi)' = \det(\boldsymbol{r}_1', \boldsymbol{r}_2) + \det(\boldsymbol{r}_1, \boldsymbol{r}_2')" />
                        <p className="mt-2">である。行列式の多重線形性と、同じ行が二つある行列式が 0 であることから</p>
                        <BlockMath math="\det(\boldsymbol{r}_1', \boldsymbol{r}_2) = a_{11}\det\Phi, \quad \det(\boldsymbol{r}_1, \boldsymbol{r}_2') = a_{22}\det\Phi" />
                        <p className="mt-2">となる。よって <InlineMath math="(\det\Phi)' = (a_{11} + a_{22})\det\Phi = \operatorname{tr}A\det\Phi" /> である。<InlineMath math="\displaystyle E(x) = \exp\left(-\int_{x_0}^{x}\operatorname{tr}A(t)\,dt\right)" /> とおくと <InlineMath math="(E\det\Phi)' = 0" /> なので、<InlineMath math="E(x)\det\Phi(x) = \det\Phi(x_0)" /> となり、公式を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="A" /> を <InlineMath math="n \times n" /> 実行列とする。<InlineMath math="e^{Ax}" /> は行列の初期値問題 <InlineMath math="X' = AX" />、<InlineMath math="X(0) = I" /> のただ一つの解であることを用いて、任意の実数 <InlineMath math="x" />、<InlineMath math="s" /> について</p>
                    <BlockMath math="e^{A(x + s)} = e^{Ax}e^{As}" />
                    <p className="mt-2">が成り立つことを示せ。さらに、<InlineMath math="e^{Ax}" /> は正則で <InlineMath math="(e^{Ax})^{-1} = e^{-Ax}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s" /> を固定し、<InlineMath math="X(x) = e^{A(x + s)}" />、<InlineMath math="Y(x) = e^{Ax}e^{As}" /> とおく。Proposition 6.2-1 (2) と合成関数の微分法より <InlineMath math="X'(x) = Ae^{A(x + s)} = AX(x)" /> である。また <InlineMath math="Y'(x) = Ae^{Ax}e^{As} = AY(x)" /> である。<InlineMath math="X(0) = e^{As} = Y(0)" /> である。</p>
                        <p className="mt-2"><InlineMath math="X" /> と <InlineMath math="Y" /> の第 <InlineMath math="j" /> 列はどちらも <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の解であり、<InlineMath math="x = 0" /> で同じ値をとる。Theorem 3.4-2 より初期値問題の解はただ一つなので、各列が一致し、<InlineMath math="X = Y" /> である。</p>
                        <p className="mt-2"><InlineMath math="s = -x" /> とすると <InlineMath math="I = e^{O} = e^{Ax}e^{-Ax}" /> である。同様に <InlineMath math="e^{-Ax}e^{Ax} = I" /> なので、<InlineMath math="e^{Ax}" /> は正則で逆行列は <InlineMath math="e^{-Ax}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="\alpha, \beta \in \mathbb{R}" /> とし、<InlineMath math="A = \begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}" /> とする。<InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の任意の解について</p>
                    <BlockMath math="|\boldsymbol{y}(x)| = e^{\alpha x}|\boldsymbol{y}(0)|" />
                    <p className="mt-2">が成り立つことを示せ。これを用いて、<InlineMath math="\alpha < 0" /> ならすべての解は <InlineMath math="x \to \infty" /> で <InlineMath math="\boldsymbol{0}" /> に収束し、<InlineMath math="\alpha = 0" /> なら解の軌道は原点を中心とする円周上にあることを示せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 6.2-1 と Proposition 6.3-2 より、<InlineMath math="\boldsymbol{y}(x) = e^{Ax}\boldsymbol{y}(0) = e^{\alpha x}R(\beta x)\boldsymbol{y}(0)" /> である。回転行列 <InlineMath math="R(\theta)" /> は直交行列（<InlineMath math="R(\theta)^\top R(\theta) = I" />）なので、ベクトルの長さを変えない。実際</p>
                        <BlockMath math="|R(\theta)\boldsymbol{c}|^2 = \boldsymbol{c}^\top R(\theta)^\top R(\theta)\boldsymbol{c} = |\boldsymbol{c}|^2" />
                        <p className="mt-2">である。よって <InlineMath math="|\boldsymbol{y}(x)| = e^{\alpha x}|\boldsymbol{y}(0)|" /> である。</p>
                        <p className="mt-2"><InlineMath math="\alpha < 0" /> なら <InlineMath math="e^{\alpha x} \to 0" />（<InlineMath math="x \to \infty" />）なので <InlineMath math="|\boldsymbol{y}(x)| \to 0" /> である。<InlineMath math="\alpha = 0" /> なら <InlineMath math="|\boldsymbol{y}(x)| = |\boldsymbol{y}(0)|" /> がすべての <InlineMath math="x" /> で成り立ち、解の値は半径 <InlineMath math="|\boldsymbol{y}(0)|" /> の円周上にある。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
