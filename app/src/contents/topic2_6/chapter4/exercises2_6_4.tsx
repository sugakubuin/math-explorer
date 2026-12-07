import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_6_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>定数係数の斉次線形方程式の特性多項式の定義を述べよ。また、<InlineMath math="y''' - 6y'' + 11y' - 6y = 0" /> の特性根を求め、一般解を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y^{(n)} + a_{n-1}y^{(n-1)} + \cdots + a_0y = 0" />（<InlineMath math="a_k" /> は定数）に対し、多項式 <InlineMath math="p(\lambda) = \lambda^n + a_{n-1}\lambda^{n-1} + \cdots + a_0" /> を特性多項式といい、<InlineMath math="p(\lambda) = 0" /> の根を特性根という（Definition 4.1-2）。</p>
                        <p className="mt-2">この方程式の特性多項式は</p>
                        <BlockMath math="\begin{aligned} p(\lambda) &= \lambda^3 - 6\lambda^2 + 11\lambda - 6 \\ &= (\lambda - 1)(\lambda - 2)(\lambda - 3) \end{aligned}" />
                        <p className="mt-2">であり、特性根は <InlineMath math="1, 2, 3" /> である。相異なる実数根なので、Theorem 4.1-1 より一般解は</p>
                        <BlockMath math="y = c_1e^x + c_2e^{2x} + c_3e^{3x}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>方程式 <InlineMath math="y'' + 4y' + 4y = 0" /> の一般解を求めよ。</p>
                    <ExerciseSolution>
                        <p>特性多項式は <InlineMath math="\lambda^2 + 4\lambda + 4 = (\lambda + 2)^2" /> であり、<InlineMath math="-2" /> は2重根である。Theorem 4.2-1 より <InlineMath math="e^{-2x}" /> と <InlineMath math="xe^{-2x}" /> は解であり、Theorem 4.2-2 よりこれらは基本解系をなす。よって一般解は</p>
                        <BlockMath math="y = (c_1 + c_2x)e^{-2x}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>方程式 <InlineMath math="y'' + 2y' + 5y = 0" /> の実数値の一般解を求めよ。</p>
                    <ExerciseSolution>
                        <p>特性多項式は <InlineMath math="\lambda^2 + 2\lambda + 5" /> であり、根は</p>
                        <BlockMath math="\lambda = \frac{-2 \pm \sqrt{4 - 20}}{2} = -1 \pm 2i" />
                        <p className="mt-2">である。Theorem 4.3-1 より <InlineMath math="e^{-x}\cos 2x" />、<InlineMath math="e^{-x}\sin 2x" /> が実数値の基本解系であり、一般解は</p>
                        <BlockMath math="y = e^{-x}(c_1\cos 2x + c_2\sin 2x)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>初期値問題 <InlineMath math="y'' - 2y' + 2y = 0" />、<InlineMath math="y(0) = 1" />、<InlineMath math="y'(0) = 0" /> を解け。</p>
                    <ExerciseSolution>
                        <p>特性多項式 <InlineMath math="\lambda^2 - 2\lambda + 2" /> の根は <InlineMath math="1 \pm i" /> なので、Theorem 4.3-1 より一般解は <InlineMath math="y = e^x(c_1\cos x + c_2\sin x)" /> である。微分すると</p>
                        <BlockMath math="y' = e^x\bigl((c_1 + c_2)\cos x + (c_2 - c_1)\sin x\bigr)" />
                        <p className="mt-2">である。<InlineMath math="y(0) = c_1 = 1" />、<InlineMath math="y'(0) = c_1 + c_2 = 0" /> より <InlineMath math="c_2 = -1" /> であり、解は</p>
                        <BlockMath math="y = e^x(\cos x - \sin x)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>次の方程式の実数値の一般解を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="y^{(4)} - y = 0" /></p>
                    <p className="mt-2">(2) <InlineMath math="y^{(4)} + 2y'' + y = 0" /></p>
                    <ExerciseSolution>
                        <p>(1) 特性多項式は <InlineMath math="\lambda^4 - 1 = (\lambda - 1)(\lambda + 1)(\lambda^2 + 1)" /> であり、根は <InlineMath math="1, -1, \pm i" /> である。Theorem 4.4-1 より一般解は</p>
                        <BlockMath math="y = c_1e^x + c_2e^{-x} + c_3\cos x + c_4\sin x" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) 特性多項式は <InlineMath math="\lambda^4 + 2\lambda^2 + 1 = (\lambda^2 + 1)^2" /> であり、<InlineMath math="\pm i" /> がそれぞれ2重根である。Theorem 4.3-2 より <InlineMath math="\cos x" />、<InlineMath math="\sin x" />、<InlineMath math="x\cos x" />、<InlineMath math="x\sin x" /> が基本解系であり（Theorem 4.4-1）、一般解は</p>
                        <BlockMath math="y = (c_1 + c_2x)\cos x + (c_3 + c_4x)\sin x" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>微分作用素を <InlineMath math="D = d/dx" /> と書く。次を、直接の計算と指数シフト公式の両方で確かめよ。</p>
                    <p className="mt-2">(1) <InlineMath math="(D - 2)^2(xe^{2x}) = 0" /></p>
                    <p className="mt-2">(2) <InlineMath math="(D - 2)^3(x^2e^{2x}) = 0" /></p>
                    <ExerciseSolution>
                        <p>（直接の計算）(1) <InlineMath math="(D - 2)(xe^{2x}) = e^{2x} + 2xe^{2x} - 2xe^{2x} = e^{2x}" /> であり、<InlineMath math="(D - 2)e^{2x} = 2e^{2x} - 2e^{2x} = 0" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="(D - 2)(x^2e^{2x}) = 2xe^{2x} + 2x^2e^{2x} - 2x^2e^{2x} = 2xe^{2x}" /> であり、(1) の計算から <InlineMath math="(D - 2)^2(2xe^{2x}) = 0" /> である。</p>
                        <p className="mt-2">（指数シフト公式）Lemma 4.2-1 で <InlineMath math="\lambda = 2" /> とすると、<InlineMath math="p(\mu) = (\mu - 2)^k" /> に対し <InlineMath math="p(\mu + 2) = \mu^k" /> なので</p>
                        <BlockMath math="(D - 2)^k\bigl(u\,e^{2x}\bigr) = e^{2x}D^ku" />
                        <p className="mt-2">である。(1) は <InlineMath math="e^{2x}D^2x = 0" />、(2) は <InlineMath math="e^{2x}D^3x^2 = 0" /> となり、どちらも成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="xe^{-x}" /> と <InlineMath math="\sin 2x" /> をともに解にもつ、実数係数の定数係数斉次線形方程式で、階数が最小のものを一つ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="xe^{-x}" /> が解であるためには、<InlineMath math="-1" /> が特性多項式の2重以上の根でなければならない（Theorem 4.4-1 の基本解系の形）。<InlineMath math="\sin 2x = (e^{2ix} - e^{-2ix})/(2i)" /> が解であるためには <InlineMath math="\pm 2i" /> が根でなければならない。係数が実数なので、<InlineMath math="2i" /> が根なら共役 <InlineMath math="-2i" /> も根である。よって特性多項式は <InlineMath math="(\lambda + 1)^2(\lambda^2 + 4)" /> で割り切れ、階数は 4 以上である。</p>
                        <BlockMath math="(\lambda + 1)^2(\lambda^2 + 4) = \lambda^4 + 2\lambda^3 + 5\lambda^2 + 8\lambda + 4" />
                        <p className="mt-2">なので、方程式</p>
                        <BlockMath math="y^{(4)} + 2y''' + 5y'' + 8y' + 4y = 0" />
                        <p className="mt-2">が求めるものである。実際、Theorem 4.4-1 より一般解は <InlineMath math="(c_1 + c_2x)e^{-x} + c_3\cos 2x + c_4\sin 2x" /> であり、<InlineMath math="xe^{-x}" /> と <InlineMath math="\sin 2x" /> を含む。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="x > 0" /> で、方程式 <InlineMath math="x^2 y'' - x y' - 3y = 0" /> の一般解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = x^{\lambda}" /> を代入すると <InlineMath math="\lambda(\lambda - 1) - \lambda - 3 = 0" />、すなわち <InlineMath math="\lambda^2 - 2\lambda - 3 = 0" /> を得る。解は <InlineMath math="\lambda = 3, -1" /> である。</p>
                        <p>Theorem 4.5-1 (1) より、一般解は <InlineMath math="y = C_1 x^3 + C_2 x^{-1}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="\lambda_1, \ldots, \lambda_n" /> を相異なる実数とする。関数 <InlineMath math="e^{\lambda_1x}, \ldots, e^{\lambda_nx}" /> が <InlineMath math="\mathbb{R}" /> 上で一次独立であることを、<InlineMath math="n" /> に関する帰納法で示せ。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 1" /> のとき、<InlineMath math="c_1e^{\lambda_1x} = 0" /> なら <InlineMath math="e^{\lambda_1x} > 0" /> より <InlineMath math="c_1 = 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="n - 1" /> 個の場合に成り立つとし、すべての <InlineMath math="x" /> で</p>
                        <BlockMath math="c_1e^{\lambda_1x} + \cdots + c_ne^{\lambda_nx} = 0" />
                        <p className="mt-2">とする。両辺に <InlineMath math="e^{-\lambda_nx}" /> を掛けると <InlineMath math="\displaystyle \sum_{k=1}^{n-1}c_ke^{(\lambda_k - \lambda_n)x} + c_n = 0" /> であり、これを微分すると</p>
                        <BlockMath math="\sum_{k=1}^{n-1}c_k(\lambda_k - \lambda_n)e^{(\lambda_k - \lambda_n)x} = 0" />
                        <p className="mt-2">となる。<InlineMath math="\lambda_k - \lambda_n" />（<InlineMath math="k = 1, \ldots, n - 1" />）は相異なるので、帰納法の仮定より <InlineMath math="c_k(\lambda_k - \lambda_n) = 0" /> である。<InlineMath math="\lambda_k \neq \lambda_n" /> より <InlineMath math="c_1 = \cdots = c_{n-1} = 0" /> であり、最初の式から <InlineMath math="c_ne^{\lambda_nx} = 0" />、すなわち <InlineMath math="c_n = 0" /> である。よって一次独立である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="\gamma > 0" />、<InlineMath math="\omega > 0" /> を定数とする。減衰振動の方程式 <InlineMath math="y'' + 2\gamma y' + \omega^2y = 0" /> のすべての解は、<InlineMath math="x \to \infty" /> で 0 に収束することを示せ。</p>
                    <ExerciseSolution>
                        <p>特性多項式 <InlineMath math="\lambda^2 + 2\gamma\lambda + \omega^2" /> の根は <InlineMath math="\lambda = -\gamma \pm \sqrt{\gamma^2 - \omega^2}" /> である。</p>
                        <p className="mt-2">（<InlineMath math="\gamma > \omega" /> のとき）根は相異なる実数 <InlineMath math="\lambda_\pm = -\gamma \pm \sqrt{\gamma^2 - \omega^2}" /> である。<InlineMath math="\sqrt{\gamma^2 - \omega^2} < \gamma" /> なので、どちらも負である。一般解 <InlineMath math="c_1e^{\lambda_+x} + c_2e^{\lambda_-x}" /> は 0 に収束する。</p>
                        <p className="mt-2">（<InlineMath math="\gamma = \omega" /> のとき）<InlineMath math="-\gamma" /> が2重根であり、一般解は <InlineMath math="(c_1 + c_2x)e^{-\gamma x}" /> である（Theorem 4.2-2）。<InlineMath math="xe^{-\gamma x} \to 0" /> なので、0 に収束する。</p>
                        <p className="mt-2">（<InlineMath math="\gamma < \omega" /> のとき）根は <InlineMath math="-\gamma \pm i\nu" />（<InlineMath math="\nu = \sqrt{\omega^2 - \gamma^2} > 0" />）であり、一般解は <InlineMath math="e^{-\gamma x}(c_1\cos\nu x + c_2\sin\nu x)" /> である（Theorem 4.3-1）。</p>
                        <BlockMath math="|y(x)| \leq (|c_1| + |c_2|)e^{-\gamma x} \to 0" />
                        <p className="mt-2">である。いずれの場合もすべての解が 0 に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={11}>
                    <p>実数係数の多項式 <InlineMath math="p" /> に対し、複素数値関数 <InlineMath math="\phi = u + iv" />（<InlineMath math="u, v" /> は実数値）が <InlineMath math="p(D)\phi = 0" /> をみたすならば、<InlineMath math="u" />、<InlineMath math="v" /> も <InlineMath math="p(D)y = 0" /> の解であることを示せ（Proposition 4.3-1）。さらに <InlineMath math="\alpha, \beta \in \mathbb{R}" />、<InlineMath math="\beta \neq 0" /> のとき、<InlineMath math="u = e^{\alpha x}\cos\beta x" />、<InlineMath math="v = e^{\alpha x}\sin\beta x" /> について <InlineMath math="W[u, v] = \beta e^{2\alpha x}" /> を示し、両者が一次独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p>複素数値関数の微分は実部と虚部をそれぞれ微分したものなので、<InlineMath math="D^k\phi = D^ku + iD^kv" /> である。<InlineMath math="p" /> の係数は実数なので</p>
                        <BlockMath math="p(D)\phi = p(D)u + i\,p(D)v" />
                        <p className="mt-2">であり、<InlineMath math="p(D)u" />、<InlineMath math="p(D)v" /> は実数値である。これが 0 なので、実部と虚部を比べて <InlineMath math="p(D)u = 0" />、<InlineMath math="p(D)v = 0" /> を得る。</p>
                        <p className="mt-2">次に、<InlineMath math="u' = e^{\alpha x}(\alpha\cos\beta x - \beta\sin\beta x)" />、<InlineMath math="v' = e^{\alpha x}(\alpha\sin\beta x + \beta\cos\beta x)" /> なので</p>
                        <BlockMath math="\begin{aligned} W[u, v] &= uv' - u'v \\ &= e^{2\alpha x}\bigl(\cos\beta x(\alpha\sin\beta x + \beta\cos\beta x) - \sin\beta x(\alpha\cos\beta x - \beta\sin\beta x)\bigr) \\ &= \beta e^{2\alpha x} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="\beta \neq 0" /> よりどの点でも <InlineMath math="W \neq 0" /> であり、Proposition 3.2-1 より <InlineMath math="u" />、<InlineMath math="v" /> は一次独立である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={12}>
                    <p><InlineMath math="x^2 y'' + a x y' + b y = 0" />（<InlineMath math="a, b" /> は実数）の <InlineMath math="x > 0" /> におけるすべての解が、<InlineMath math="x \to +0" /> で <InlineMath math="0" /> に収束するための必要十分条件は、<InlineMath math="a < 1" /> かつ <InlineMath math="b > 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>特性方程式 <InlineMath math="\lambda^2 + (a-1)\lambda + b = 0" /> の解を <InlineMath math="\lambda_1, \lambda_2" /> とする。Theorem 4.5-1 の3つの形のそれぞれで、すべての解が <InlineMath math="0" /> に収束することは、両方の解の実部が正であることと同値である。</p>
                        <p>実際、実部が正ならば <InlineMath math="x^{\mathrm{Re}\, \lambda}" /> は、<InlineMath math="\log x" /> を掛けても <InlineMath math="0" /> に収束する。実部が <InlineMath math="0" /> 以下の解があれば、<InlineMath math="x^{\lambda}" />（虚数のときは <InlineMath math="x^{\alpha} \cos(\beta \log x)" />）は <InlineMath math="0" /> に収束しない。</p>
                        <p>2次方程式の2解の実部がともに正である条件は、解の和が正かつ積が正であることである。和は <InlineMath math="1 - a" />、積は <InlineMath math="b" /> なので、<InlineMath math="a < 1" /> かつ <InlineMath math="b > 0" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
