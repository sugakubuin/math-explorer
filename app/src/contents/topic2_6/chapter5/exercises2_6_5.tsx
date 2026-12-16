import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_6_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>方程式 <InlineMath math="y'' - 3y' + 2y = e^{3x}" /> の特殊解を一つ求め、一般解を書け。</p>
                    <ExerciseSolution>
                        <p>特性多項式は <InlineMath math="p(\lambda) = \lambda^2 - 3\lambda + 2 = (\lambda - 1)(\lambda - 2)" /> であり、<InlineMath math="p(3) = 9 - 9 + 2 = 2 \neq 0" /> である。Proposition 5.1-1 より</p>
                        <BlockMath math="y_p = \frac{e^{3x}}{p(3)} = \frac{e^{3x}}{2}" />
                        <p className="mt-2">は特殊解である。斉次方程式の一般解は <InlineMath math="c_1e^x + c_2e^{2x}" /> なので（Theorem 4.1-1）、Theorem 3.3-1 より一般解は</p>
                        <BlockMath math="y = c_1e^x + c_2e^{2x} + \frac{e^{3x}}{2}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>次の方程式に未定係数法を用いるとき、特殊解をどのような形で仮定すればよいか答えよ（係数は求めなくてよい）。</p>
                    <p className="mt-2">(1) <InlineMath math="y'' - 2y' + y = xe^x" /></p>
                    <p className="mt-2">(2) <InlineMath math="y'' + y = x^2" /></p>
                    <p className="mt-2">(3) <InlineMath math="y'' + 4y = \cos 2x" /></p>
                    <ExerciseSolution>
                        <p>Theorem 5.1-1 より、右辺が <InlineMath math="P(x)e^{\mu x}" />（<InlineMath math="P" /> は <InlineMath math="d" /> 次多項式）で <InlineMath math="\mu" /> が特性根の <InlineMath math="s" /> 重根なら、特殊解は <InlineMath math="x^sQ(x)e^{\mu x}" />（<InlineMath math="Q" /> は <InlineMath math="d" /> 次多項式）の形にとれる。</p>
                        <p className="mt-4">(1) 特性多項式は <InlineMath math="(\lambda - 1)^2" /> であり、<InlineMath math="\mu = 1" /> は2重根、<InlineMath math="d = 1" /> である。よって <InlineMath math="y_p = x^2(Ax + B)e^x" /> と仮定する。</p>
                        <p className="mt-4">(2) <InlineMath math="\mu = 0" /> は <InlineMath math="\lambda^2 + 1" /> の根でなく、<InlineMath math="d = 2" /> である。よって <InlineMath math="y_p = Ax^2 + Bx + C" /> と仮定する。</p>
                        <p className="mt-4">(3) <InlineMath math="\cos 2x" /> は <InlineMath math="e^{2ix}" /> の実部であり、<InlineMath math="\mu = 2i" /> は <InlineMath math="\lambda^2 + 4" /> の単根である。よって <InlineMath math="y_p = x(A\cos 2x + B\sin 2x)" /> と仮定する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>初期値問題のグリーン関数の定義を述べよ。また、方程式 <InlineMath math="y'' = r(x)" /> のグリーン関数を求め、<InlineMath math="y(0) = y'(0) = 0" /> をみたす解の積分表示を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y'' + p(x)y' + q(x)y = 0" /> の基本解系 <InlineMath math="\{\phi_1, \phi_2\}" /> とロンスキアン <InlineMath math="W" /> を用いて、<InlineMath math="t \leq x" /> で <InlineMath math="G(x, t) = \frac{\phi_1(t)\phi_2(x) - \phi_1(x)\phi_2(t)}{W(t)}" />、<InlineMath math="t > x" /> で <InlineMath math="G(x, t) = 0" /> と定めた関数を、初期値問題のグリーン関数という（Definition 5.4-1）。</p>
                        <p className="mt-2"><InlineMath math="y'' = 0" /> の基本解系として <InlineMath math="\phi_1 = 1" />、<InlineMath math="\phi_2 = x" /> をとると <InlineMath math="W = 1" /> である。よって <InlineMath math="t \leq x" /> で</p>
                        <BlockMath math="G(x, t) = 1 \cdot x - 1 \cdot t = x - t" />
                        <p className="mt-2">である。Theorem 5.4-1 より、<InlineMath math="x \geq 0" /> で</p>
                        <BlockMath math="y(x) = \int_0^x (x - t)\,r(t)\,dt" />
                        <p className="mt-2">が求める解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>方程式 <InlineMath math="y'' + y' - 2y = 4x^2" /> の一般解を求めよ。</p>
                    <ExerciseSolution>
                        <p>特性多項式 <InlineMath math="\lambda^2 + \lambda - 2 = (\lambda - 1)(\lambda + 2)" /> の根は <InlineMath math="1, -2" /> である。右辺は <InlineMath math="\mu = 0" />、<InlineMath math="d = 2" /> であり、<InlineMath math="0" /> は根でないので、Theorem 5.1-1 より <InlineMath math="y_p = Ax^2 + Bx + C" /> とおく。<InlineMath math="y_p' = 2Ax + B" />、<InlineMath math="y_p'' = 2A" /> を代入すると</p>
                        <BlockMath math="-2Ax^2 + (2A - 2B)x + (2A + B - 2C) = 4x^2" />
                        <p className="mt-2">である。係数を比べて <InlineMath math="-2A = 4" />、<InlineMath math="2A - 2B = 0" />、<InlineMath math="2A + B - 2C = 0" /> より、<InlineMath math="A = -2" />、<InlineMath math="B = -2" />、<InlineMath math="C = -3" /> である。よって一般解は</p>
                        <BlockMath math="y = c_1e^x + c_2e^{-2x} - 2x^2 - 2x - 3" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>初期値問題 <InlineMath math="y'' + 4y = \sin 2x" />、<InlineMath math="y(0) = 0" />、<InlineMath math="y'(0) = 0" /> を解け。また、解が有界でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mu = 2i" /> は特性多項式 <InlineMath math="\lambda^2 + 4" /> の単根なので、Theorem 5.1-1 にならって <InlineMath math="y_p = xw" />、<InlineMath math="w = A\cos 2x + B\sin 2x" /> とおく。<InlineMath math="w'' = -4w" /> なので</p>
                        <BlockMath math="\begin{aligned} y_p'' + 4y_p &= (2w' + xw'') + 4xw \\ &= 2w' = -4A\sin 2x + 4B\cos 2x \end{aligned}" />
                        <p className="mt-2">である。これが <InlineMath math="\sin 2x" /> に等しいので <InlineMath math="A = -1/4" />、<InlineMath math="B = 0" /> であり、<InlineMath math="y_p = -\frac{x}{4}\cos 2x" /> である。一般解は</p>
                        <BlockMath math="y = c_1\cos 2x + c_2\sin 2x - \frac{x}{4}\cos 2x" />
                        <p className="mt-2">である。<InlineMath math="y(0) = c_1 = 0" /> であり、<InlineMath math="y'(0) = 2c_2 - 1/4 = 0" /> より <InlineMath math="c_2 = 1/8" /> である。よって</p>
                        <BlockMath math="y = \frac{1}{8}\sin 2x - \frac{x}{4}\cos 2x" />
                        <p className="mt-2">である。<InlineMath math="x_k = k\pi" />（<InlineMath math="k" /> は正の整数）では <InlineMath math="y(x_k) = -k\pi/4" /> であり、<InlineMath math="|y(x_k)| \to \infty" /> なので有界でない。これは共鳴の現象である（§5.1 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>区間 <InlineMath math="x > 0" /> 上の方程式 <InlineMath math="y'' - 2y' + y = \frac{e^x}{x}" /> の一般解を、定数変化法の一般公式を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p>斉次方程式の基本解系は <InlineMath math="\phi_1 = e^x" />、<InlineMath math="\phi_2 = xe^x" /> であり（Theorem 4.2-2）、ロンスキアンは</p>
                        <BlockMath math="W = \det\begin{pmatrix} e^x & xe^x \\ e^x & (x + 1)e^x \end{pmatrix} = e^{2x}" />
                        <p className="mt-2">である。<InlineMath math="q = e^x/x" /> として、Theorem 5.3-1 の <InlineMath math="W_1" />、<InlineMath math="W_2" /> は</p>
                        <BlockMath math="W_1 = \det\begin{pmatrix} 0 & xe^x \\ q & (x + 1)e^x \end{pmatrix} = -e^{2x}, \quad W_2 = \det\begin{pmatrix} e^x & 0 \\ e^x & q \end{pmatrix} = \frac{e^{2x}}{x}" />
                        <p className="mt-2">である。<InlineMath math="v_1' = W_1/W = -1" />、<InlineMath math="v_2' = W_2/W = 1/x" /> より <InlineMath math="v_1 = -x" />、<InlineMath math="v_2 = \ln x" /> ととれ、特殊解は <InlineMath math="y_p = -xe^x + xe^x\ln x" /> である。第1項は斉次方程式の解なので、一般解は</p>
                        <BlockMath math="y = (c_1 + c_2x)e^x + xe^x\ln x" />
                        <p className="mt-2">である。検算すると、Lemma 4.2-1 より <InlineMath math="(D - 1)^2(e^x \cdot x\ln x) = e^x(x\ln x)'' = e^x/x" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>方程式 <InlineMath math="y'' + 3y' + 2y = r(x)" /> のグリーン関数を求めよ。また、それを用いて <InlineMath math="r(x) = 1" />、<InlineMath math="y(0) = y'(0) = 0" /> の解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g" /> を <InlineMath math="y'' + 3y' + 2y = 0" />、<InlineMath math="g(0) = 0" />、<InlineMath math="g'(0) = 1" /> の解とする。特性根は <InlineMath math="-1, -2" /> なので <InlineMath math="g = c_1e^{-x} + c_2e^{-2x}" /> とおくと、<InlineMath math="c_1 + c_2 = 0" />、<InlineMath math="-c_1 - 2c_2 = 1" /> より <InlineMath math="c_1 = 1" />、<InlineMath math="c_2 = -1" /> であり、<InlineMath math="g(x) = e^{-x} - e^{-2x}" /> である。Proposition 5.4-1 より、<InlineMath math="t \leq x" /> で</p>
                        <BlockMath math="G(x, t) = g(x - t) = e^{-(x - t)} - e^{-2(x - t)}" />
                        <p className="mt-2">である。Theorem 5.4-1 より</p>
                        <BlockMath math="\begin{aligned} y(x) &= \int_0^x\bigl(e^{-(x - t)} - e^{-2(x - t)}\bigr)dt \\ &= (1 - e^{-x}) - \frac{1 - e^{-2x}}{2} \\ &= \frac{1}{2} - e^{-x} + \frac{1}{2}e^{-2x} \end{aligned}" />
                        <p className="mt-2">である。検算すると、<InlineMath math="y' = e^{-x} - e^{-2x}" />、<InlineMath math="y'' = -e^{-x} + 2e^{-2x}" /> より <InlineMath math="y'' + 3y' + 2y = 1" /> であり、<InlineMath math="y(0) = y'(0) = 0" /> をみたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={8}>
                    <p>微分演算子法を用いて、<InlineMath math="y'' - 4y' + 4y = e^{2x}" /> の特殊解を1つ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(t) = (t - 2)^2" /> なので、<InlineMath math="\alpha = 2" />、<InlineMath math="m = 2" />、<InlineMath math="Q = 1" /> である。Theorem 5.2-1 より、次は特殊解である。</p>
                        <BlockMath math="y = \frac{x^2 e^{2x}}{2}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="p" /> を実数係数の多項式、<InlineMath math="\mu" /> を実数とし、<InlineMath math="p(\mu) = 0" />、<InlineMath math="p'(\mu) \neq 0" /> とする（<InlineMath math="\mu" /> は単根）。このとき</p>
                    <BlockMath math="y_p = \frac{xe^{\mu x}}{p'(\mu)}" />
                    <p className="mt-2">は <InlineMath math="p(D)y = e^{\mu x}" /> の特殊解であることを示せ。</p>
                    <ExerciseSolution>
                        <p>多項式 <InlineMath math="p" /> の次数を <InlineMath math="n" /> とすると、テイラーの公式（多項式では剰余項がない）より</p>
                        <BlockMath math="p(s + \mu) = \sum_{k=0}^{n}\frac{p^{(k)}(\mu)}{k!}s^k" />
                        <p className="mt-2">が成り立つ。Lemma 4.2-1 より</p>
                        <BlockMath math="\begin{aligned} p(D)\bigl(xe^{\mu x}\bigr) &= e^{\mu x}p(D + \mu)x \\ &= e^{\mu x}\sum_{k=0}^{n}\frac{p^{(k)}(\mu)}{k!}D^kx \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="D^0x = x" />、<InlineMath math="D^1x = 1" />、<InlineMath math="k \geq 2" /> で <InlineMath math="D^kx = 0" /> なので</p>
                        <BlockMath math="p(D)\bigl(xe^{\mu x}\bigr) = e^{\mu x}\bigl(p(\mu)x + p'(\mu)\bigr) = p'(\mu)e^{\mu x}" />
                        <p className="mt-2">となる。両辺を <InlineMath math="p'(\mu) \neq 0" /> で割れば、<InlineMath math="p(D)y_p = e^{\mu x}" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="p" />、<InlineMath math="q" /> を定数とし、<InlineMath math="g" /> を <InlineMath math="y'' + py' + qy = 0" />、<InlineMath math="g(0) = 0" />、<InlineMath math="g'(0) = 1" /> の解とする。初期値問題のグリーン関数について、<InlineMath math="t \leq x" /> で <InlineMath math="G(x, t) = g(x - t)" /> が成り立つことを示せ。（Proposition 5.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{\phi_1, \phi_2\}" /> を基本解系、<InlineMath math="W" /> をそのロンスキアンとし、<InlineMath math="t" /> を固定する。<InlineMath math="u(x) = G(x, t) = \frac{\phi_1(t)\phi_2(x) - \phi_1(x)\phi_2(t)}{W(t)}" /> は <InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> の定数係数の線形結合なので、Theorem 3.1-1 より斉次方程式の解である。また</p>
                        <BlockMath math="\begin{aligned} u(t) &= \frac{\phi_1(t)\phi_2(t) - \phi_1(t)\phi_2(t)}{W(t)} = 0, \\ u'(t) &= \frac{\phi_1(t)\phi_2'(t) - \phi_1'(t)\phi_2(t)}{W(t)} = 1 \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">一方、<InlineMath math="w(x) = g(x - t)" /> とおくと、係数が定数なので <InlineMath math="w'' + pw' + qw = g''(x - t) + pg'(x - t) + qg(x - t) = 0" /> であり、<InlineMath math="w(t) = g(0) = 0" />、<InlineMath math="w'(t) = g'(0) = 1" /> である。<InlineMath math="u" /> と <InlineMath math="w" /> は同じ初期条件をみたす斉次方程式の解なので、Corollary 3.4-2 より一致する。よって <InlineMath math="t \leq x" /> で <InlineMath math="G(x, t) = g(x - t)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={11}>
                    <p><InlineMath math="\omega > 0" /> とする。次を示せ。</p>
                    <p className="mt-2">(1) 初期値問題 <InlineMath math="y'' + \omega^2y = \cos\omega x" />、<InlineMath math="y(0) = y'(0) = 0" /> の解は <InlineMath math="y = \frac{x\sin\omega x}{2\omega}" /> であり、有界でない。</p>
                    <p className="mt-2">(2) <InlineMath math="\nu > 0" />、<InlineMath math="\nu \neq \omega" /> ならば、<InlineMath math="y'' + \omega^2y = \cos\nu x" /> のすべての解は <InlineMath math="\mathbb{R}" /> 上で有界である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="y = \frac{x\sin\omega x}{2\omega}" /> とすると</p>
                        <BlockMath math="y' = \frac{\sin\omega x}{2\omega} + \frac{x\cos\omega x}{2}, \quad y'' = \cos\omega x - \frac{\omega x\sin\omega x}{2}" />
                        <p className="mt-2">であり、<InlineMath math="y'' + \omega^2y = \cos\omega x" /> をみたす。<InlineMath math="y(0) = 0" />、<InlineMath math="y'(0) = 0" /> である。Corollary 3.4-2 より初期値問題の解はただ一つなので、これが解である。<InlineMath math="x_k = (2k + 1/2)\pi/\omega" />（<InlineMath math="k" /> は正の整数）では <InlineMath math="\sin\omega x_k = 1" /> なので <InlineMath math="y(x_k) = x_k/(2\omega) \to \infty" /> であり、有界でない。</p>
                        <p className="mt-4">(2) 特性多項式 <InlineMath math="p(\lambda) = \lambda^2 + \omega^2" /> について <InlineMath math="p(i\nu) = \omega^2 - \nu^2 \neq 0" /> である。Proposition 5.1-1 より <InlineMath math="e^{i\nu x}/(\omega^2 - \nu^2)" /> は <InlineMath math="p(D)y = e^{i\nu x}" /> の解であり、係数が実数なので実部をとると（Proposition 4.3-1 と同じ議論）</p>
                        <BlockMath math="y_p = \frac{\cos\nu x}{\omega^2 - \nu^2}" />
                        <p className="mt-2">は <InlineMath math="p(D)y = \cos\nu x" /> の解である。Theorem 3.3-1 より、すべての解は <InlineMath math="y = c_1\cos\omega x + c_2\sin\omega x + y_p" /> と書ける。</p>
                        <BlockMath math="|y(x)| \leq |c_1| + |c_2| + \frac{1}{|\omega^2 - \nu^2|}" />
                        <p className="mt-2">であるから、すべての解は有界である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={12}>
                    <p><InlineMath math="P(i \omega) \neq 0" />（<InlineMath math="\omega" /> は実数、<InlineMath math="P" /> は実係数多項式）とする。<InlineMath math="P(D) y = \cos \omega x" /> は次の形の解をもつことを証明せよ。ここで <InlineMath math="P(i\omega) = \rho e^{i\theta}" />（<InlineMath math="\rho > 0" />）である。</p>
                    <BlockMath math="y = \frac{1}{\rho} \cos (\omega x - \theta)" />
                    <ExerciseSolution>
                        <p>Theorem 5.2-1 を <InlineMath math="\alpha = i\omega" />、<InlineMath math="m = 0" /> で使うと、<InlineMath math="z = e^{i\omega x} / P(i\omega)" /> は <InlineMath math="P(D) z = e^{i \omega x}" /> の解である。</p>
                        <p><InlineMath math="P" /> は実係数なので、実部をとる操作は <InlineMath math="P(D)" /> と交換する。よって <InlineMath math="y = \mathrm{Re}\, z" /> は <InlineMath math="P(D) y = \cos \omega x" /> を満たす。極形式を代入すると <InlineMath math="z = e^{i(\omega x - \theta)} / \rho" /> なので、実部は主張の式になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
