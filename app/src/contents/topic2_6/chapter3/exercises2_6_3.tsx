import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_6_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>区間 <InlineMath math="I" /> 上の <InlineMath math="n" /> 階斉次線形方程式の基本解系の定義を述べよ。また、<InlineMath math="e^x" />、<InlineMath math="e^{-x}" /> が <InlineMath math="y'' - y = 0" /> の <InlineMath math="\mathbb{R}" /> 上の基本解系であることを、ロンスキアンを用いて確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 階斉次線形方程式 <InlineMath math="L[y] = 0" /> の <InlineMath math="n" /> 個の解の組で、<InlineMath math="I" /> 上で一次独立なものを基本解系という（Definition 3.2-2）。</p>
                        <p className="mt-2"><InlineMath math="(e^x)'' = e^x" />、<InlineMath math="(e^{-x})'' = e^{-x}" /> なので、どちらも <InlineMath math="y'' - y = 0" /> の解である。ロンスキアンは</p>
                        <BlockMath math="W[e^x, e^{-x}](x) = \det\begin{pmatrix} e^x & e^{-x} \\ e^x & -e^{-x} \end{pmatrix} = -1 - 1 = -2 \neq 0" />
                        <p className="mt-2">である。Theorem 3.2-1 より <InlineMath math="e^x" />、<InlineMath math="e^{-x}" /> は一次独立であり、基本解系である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="L[y] = y'' + p(x)y' + q(x)y" /> とする。<InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> が <InlineMath math="L[y] = 0" /> の解ならば、任意の定数 <InlineMath math="c_1" />、<InlineMath math="c_2" /> について <InlineMath math="c_1\phi_1 + c_2\phi_2" /> も解であることを示せ（Theorem 3.1-1）。また、非線形方程式 <InlineMath math="y' = y^2" /> では、解 <InlineMath math="\phi(x) = -1/x" />（<InlineMath math="x > 0" />）の2倍 <InlineMath math="2\phi" /> が解でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>導関数の線形性より</p>
                        <BlockMath math="\begin{aligned} L[c_1\phi_1 + c_2\phi_2] &= c_1\phi_1'' + c_2\phi_2'' \\ &\quad + p(c_1\phi_1' + c_2\phi_2') + q(c_1\phi_1 + c_2\phi_2) \\ &= c_1L[\phi_1] + c_2L[\phi_2] = 0 \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="\phi = -1/x" /> については <InlineMath math="\phi' = 1/x^2 = \phi^2" /> なので解である。一方 <InlineMath math="(2\phi)' = 2/x^2" />、<InlineMath math="(2\phi)^2 = 4/x^2" /> であり、両者は一致しないので <InlineMath math="2\phi" /> は解でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>関数 <InlineMath math="1" />、<InlineMath math="x" />、<InlineMath math="x^2" /> のロンスキアン <InlineMath math="W[1, x, x^2]" /> を計算し、これらが <InlineMath math="\mathbb{R}" /> 上で一次独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p>ロンスキー行列は、各関数とその1階、2階導関数を並べたものである（Definition 3.2-1）。</p>
                        <BlockMath math="W[1, x, x^2](x) = \det\begin{pmatrix} 1 & x & x^2 \\ 0 & 1 & 2x \\ 0 & 0 & 2 \end{pmatrix} = 2" />
                        <p className="mt-2">である。上三角行列なので行列式は対角成分の積である。ロンスキアンが 0 でない点があるので、Proposition 3.2-1 より一次独立である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>区間 <InlineMath math="x > 0" /> 上の方程式</p>
                    <BlockMath math="y'' - \frac{2}{x}y' + \frac{2}{x^2}y = 0" />
                    <p className="mt-2">について、<InlineMath math="\phi_1 = x" />、<InlineMath math="\phi_2 = x^2" /> が解であることを確かめ、ロンスキアンを直接計算せよ。また、その結果がアーベルの公式と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\phi_1 = x" /> について <InlineMath math="0 - \frac{2}{x} \cdot 1 + \frac{2}{x^2} \cdot x = 0" /> である。<InlineMath math="\phi_2 = x^2" /> について <InlineMath math="2 - \frac{2}{x} \cdot 2x + \frac{2}{x^2} \cdot x^2 = 2 - 4 + 2 = 0" /> である。ロンスキアンは</p>
                        <BlockMath math="W(x) = \det\begin{pmatrix} x & x^2 \\ 1 & 2x \end{pmatrix} = 2x^2 - x^2 = x^2" />
                        <p className="mt-2">である。アーベルの公式（Theorem 3.2-2）では <InlineMath math="p_1(x) = -2/x" /> なので</p>
                        <BlockMath math="W(x) = W(1)\exp\left(\int_1^x\frac{2}{t}\,dt\right) = 1 \cdot e^{2\ln x} = x^2" />
                        <p className="mt-2">となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>区間 <InlineMath math="(0, \pi)" /> 上の方程式 <InlineMath math="y'' + y = \frac{1}{\sin x}" /> の一般解を定数変化法で求めよ。</p>
                    <ExerciseSolution>
                        <p>斉次方程式 <InlineMath math="y'' + y = 0" /> の基本解系として <InlineMath math="\phi_1 = \cos x" />、<InlineMath math="\phi_2 = \sin x" /> をとると、<InlineMath math="W = \cos^2 x + \sin^2 x = 1" /> である。Theorem 3.3-2 より、<InlineMath math="r = 1/\sin x" /> として</p>
                        <BlockMath math="v_1' = -\frac{\phi_2r}{W} = -1, \quad v_2' = \frac{\phi_1r}{W} = \frac{\cos x}{\sin x}" />
                        <p className="mt-2">をみたす <InlineMath math="v_1 = -x" />、<InlineMath math="v_2 = \ln(\sin x)" /> をとると（<InlineMath math="0 < x < \pi" /> で <InlineMath math="\sin x > 0" />）、特殊解は</p>
                        <BlockMath math="y_p = -x\cos x + \sin x\ln(\sin x)" />
                        <p className="mt-2">である。Theorem 3.3-1 より、一般解は</p>
                        <BlockMath math="y = c_1\cos x + c_2\sin x - x\cos x + \sin x\ln(\sin x)" />
                        <p className="mt-2">である。検算すると、<InlineMath math="y_p' = x\sin x + \cos x\ln(\sin x)" />、<InlineMath math="y_p'' = \sin x + x\cos x - \sin x\ln(\sin x) + \frac{\cos^2 x}{\sin x}" /> であり、<InlineMath math="y_p'' + y_p = \sin x + \frac{\cos^2 x}{\sin x} = \frac{1}{\sin x}" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>区間 <InlineMath math="x > 0" /> 上の方程式 <InlineMath math="y'' - \frac{2}{x^2}y = 0" /> について、次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="x^2" /> と <InlineMath math="1/x" /> が基本解系であることを示せ。</p>
                    <p className="mt-2">(2) 初期条件 <InlineMath math="y(1) = 1" />、<InlineMath math="y'(1) = 0" /> をみたす解を求めよ。また、この解が <InlineMath math="(0, \infty)" /> 全体で定義される理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="(x^2)'' = 2 = \frac{2}{x^2} \cdot x^2" />、<InlineMath math="(x^{-1})'' = 2x^{-3} = \frac{2}{x^2} \cdot x^{-1}" /> なので、どちらも解である。ロンスキアンは</p>
                        <BlockMath math="W(x) = \det\begin{pmatrix} x^2 & x^{-1} \\ 2x & -x^{-2} \end{pmatrix} = -1 - 2 = -3 \neq 0" />
                        <p className="mt-2">なので、Theorem 3.2-1 より一次独立であり、基本解系である。</p>
                        <p className="mt-4">(2) Theorem 3.2-3 より解は <InlineMath math="y = c_1x^2 + c_2/x" /> と書ける。<InlineMath math="y(1) = c_1 + c_2 = 1" />、<InlineMath math="y'(1) = 2c_1 - c_2 = 0" /> より <InlineMath math="c_1 = 1/3" />、<InlineMath math="c_2 = 2/3" /> であり</p>
                        <BlockMath math="y = \frac{x^2}{3} + \frac{2}{3x}" />
                        <p className="mt-2">である。係数 <InlineMath math="-2/x^2" /> は区間 <InlineMath math="(0, \infty)" /> 上で連続なので、Corollary 3.4-2 より初期値問題の解は <InlineMath math="(0, \infty)" /> 全体でただ一つ存在する。<InlineMath math="x = 0" /> は係数の特異点であり、解はそこを越えて延長されない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>次の問いに答えよ。</p>
                    <p className="mt-2">(1) 初期値問題 <InlineMath math="y' = y^2" />、<InlineMath math="y(0) = 1" /> の最大解と最大存在区間を求めよ。</p>
                    <p className="mt-2">(2) 方程式 <InlineMath math="y' = \sin(xy)" /> の最大解は、どんな初期値に対しても <InlineMath math="\mathbb{R}" /> 全体で定義されることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="y = \frac{1}{1 - x}" /> は <InlineMath math="y' = \frac{1}{(1 - x)^2} = y^2" />、<InlineMath math="y(0) = 1" /> をみたし、<InlineMath math="(-\infty, 1)" /> 上で定義される。<InlineMath math="x \to 1 - 0" /> で <InlineMath math="y \to \infty" /> なので、<InlineMath math="x = 1" /> を越えて延長することはできず、左側は <InlineMath math="-\infty" /> まで定義されている。<InlineMath math="f = y^2" /> と <InlineMath math="\partial f/\partial y = 2y" /> は連続なので、Theorem 3.4-1 より最大解はただ一つであり、これが最大解で、最大存在区間は <InlineMath math="(-\infty, 1)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="f(x, y) = \sin(xy)" /> と <InlineMath math="\partial f/\partial y = x\cos(xy)" /> は平面全体で連続である。初期値 <InlineMath math="y(x_0) = y_0" /> の最大解 <InlineMath math="\phi" /> の最大存在区間を <InlineMath math="(\alpha, \beta)" /> とし、<InlineMath math="\beta < \infty" /> と仮定する。<InlineMath math="|\phi'| = |\sin(x\phi)| \leq 1" /> なので、<InlineMath math="x_0 \leq x < \beta" /> で</p>
                        <BlockMath math="|\phi(x) - y_0| \leq |x - x_0| \leq \beta - x_0" />
                        <p className="mt-2">であり、<InlineMath math="\phi" /> は <InlineMath math="[x_0, \beta)" /> 上で有界である。これは Corollary 3.4-1（<InlineMath math="J = \mathbb{R}" />）に反する。よって <InlineMath math="\beta = \infty" /> であり、同様に <InlineMath math="\alpha = -\infty" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="p" />、<InlineMath math="q" /> を区間 <InlineMath math="I" /> 上の連続関数とし、<InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> を <InlineMath math="y'' + p(x)y' + q(x)y = 0" /> の解とする。ある <InlineMath math="x_0 \in I" /> で <InlineMath math="W[\phi_1, \phi_2](x_0) = 0" /> ならば、<InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> は <InlineMath math="I" /> 上で一次従属であることを示せ。（Theorem 3.2-1）</p>
                    <ExerciseSolution>
                        <p>連立1次方程式</p>
                        <BlockMath math="\begin{pmatrix} \phi_1(x_0) & \phi_2(x_0) \\ \phi_1'(x_0) & \phi_2'(x_0) \end{pmatrix}\begin{pmatrix} c_1 \\ c_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}" />
                        <p className="mt-2">の係数行列の行列式は <InlineMath math="W(x_0) = 0" /> なので、自明でない解 <InlineMath math="(c_1, c_2) \neq (0, 0)" /> が存在する。<InlineMath math="\psi = c_1\phi_1 + c_2\phi_2" /> とおくと、Theorem 3.1-1 より <InlineMath math="\psi" /> は解であり、<InlineMath math="\psi(x_0) = 0" />、<InlineMath math="\psi'(x_0) = 0" /> をみたす。一方、恒等的に 0 の関数も同じ初期条件をみたす解である。Corollary 3.4-2 より初期値問題の解はただ一つなので、<InlineMath math="I" /> 上で <InlineMath math="\psi = 0" /> である。すなわち <InlineMath math="c_1\phi_1 + c_2\phi_2 = 0" /> が自明でない係数で成り立ち、<InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> は一次従属である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="p" />、<InlineMath math="q" /> を区間 <InlineMath math="I" /> 上の連続関数とし、<InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> を <InlineMath math="y'' + p(x)y' + q(x)y = 0" /> の解、<InlineMath math="W = \phi_1\phi_2' - \phi_1'\phi_2" /> とする。<InlineMath math="W' = -pW" /> を示し、これを用いて、<InlineMath math="x_0 \in I" /> に対し</p>
                    <BlockMath math="W(x) = W(x_0)\exp\left(-\int_{x_0}^{x}p(t)\,dt\right)" />
                    <p className="mt-2">が成り立つことを示せ。さらに、<InlineMath math="W" /> は <InlineMath math="I" /> 上で恒等的に 0 であるか、どの点でも 0 でないかのいずれかであることを示せ。（Theorem 3.2-2）</p>
                    <ExerciseSolution>
                        <p>積の微分法より、<InlineMath math="W' = \phi_1'\phi_2' + \phi_1\phi_2'' - \phi_1''\phi_2 - \phi_1'\phi_2' = \phi_1\phi_2'' - \phi_1''\phi_2" /> である。<InlineMath math="\phi_k'' = -p\phi_k' - q\phi_k" /> を代入すると</p>
                        <BlockMath math="\begin{aligned} W' &= \phi_1(-p\phi_2' - q\phi_2) - (-p\phi_1' - q\phi_1)\phi_2 \\ &= -p(\phi_1\phi_2' - \phi_1'\phi_2) = -pW \end{aligned}" />
                        <p className="mt-2">となる。<InlineMath math="\displaystyle E(x) = \exp\left(\int_{x_0}^{x}p(t)\,dt\right)" /> とおくと <InlineMath math="E' = pE" /> なので</p>
                        <BlockMath math="(EW)' = pEW + E(-pW) = 0" />
                        <p className="mt-2">であり、<InlineMath math="EW" /> は定数である。<InlineMath math="E(x_0) = 1" /> より <InlineMath math="E(x)W(x) = W(x_0)" /> となり、公式を得る。指数関数は正なので、<InlineMath math="W(x_0) = 0" /> なら <InlineMath math="W" /> は恒等的に 0 であり、<InlineMath math="W(x_0) \neq 0" /> ならどの点でも <InlineMath math="W \neq 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="J" /> を開区間、<InlineMath math="a" />、<InlineMath math="b" /> を <InlineMath math="J" /> 上の連続関数とし、<InlineMath math="x_0 \in J" /> とする。初期値問題 <InlineMath math="y' = a(x)y + b(x)" />、<InlineMath math="y(x_0) = y_0" /> の最大解は <InlineMath math="J" /> 全体で定義されることを、グロンウォールの不等式を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x, y) = a(x)y + b(x)" /> と <InlineMath math="\partial f/\partial y = a(x)" /> は <InlineMath math="J \times \mathbb{R}" /> 上で連続なので、Theorem 3.4-1 より最大解 <InlineMath math="\phi" /> がただ一つ存在する。その最大存在区間を <InlineMath math="(\alpha, \beta)" /> とし、<InlineMath math="\beta < \sup J" /> と仮定する。<InlineMath math="[x_0, \beta]" /> は <InlineMath math="J" /> に含まれる有界閉区間なので、<InlineMath math="\displaystyle A = \max_{[x_0, \beta]}|a|" />、<InlineMath math="\displaystyle B = \max_{[x_0, \beta]}|b|" /> が存在する。<InlineMath math="x_0 \leq x < \beta" /> で</p>
                        <BlockMath math="\begin{aligned} |\phi(x)| &= \left|y_0 + \int_{x_0}^{x}\bigl(a(t)\phi(t) + b(t)\bigr)dt\right| \\ &\leq |y_0| + B(\beta - x_0) + A\int_{x_0}^{x}|\phi(t)|\,dt \end{aligned}" />
                        <p className="mt-2">である。各 <InlineMath math="x_1 \in [x_0, \beta)" /> について <InlineMath math="[x_0, x_1]" /> 上で Lemma 2.3-2 を適用すると</p>
                        <BlockMath math="|\phi(x)| \leq \bigl(|y_0| + B(\beta - x_0)\bigr)e^{A(\beta - x_0)}" />
                        <p className="mt-2">であり、右辺は <InlineMath math="x_1" /> によらない。よって <InlineMath math="\phi" /> は <InlineMath math="[x_0, \beta)" /> 上で有界であり、Corollary 3.4-1 に反する。したがって <InlineMath math="\beta = \sup J" /> であり、左端についても同様に <InlineMath math="\alpha = \inf J" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
