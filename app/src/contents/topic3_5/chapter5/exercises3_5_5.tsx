import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_5_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>固有値問題 <InlineMath math="X'' + \lambda X = 0" />、<InlineMath math="X'(0) = X'(L) = 0" />（ノイマン条件）の固有値と固有関数をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda = -\kappa^2 < 0" /> では <InlineMath math="X = A\cosh\kappa x + B\sinh\kappa x" /> で、<InlineMath math="X'(0) = \kappa B = 0" />、<InlineMath math="X'(L) = \kappa A\sinh\kappa L = 0" /> から <InlineMath math="A = B = 0" /> である。<InlineMath math="\lambda = 0" /> では <InlineMath math="X = A + Bx" /> で <InlineMath math="B = 0" />、定数 <InlineMath math="X = 1" /> が固有関数である。<InlineMath math="\lambda = \mu^2 > 0" /> では <InlineMath math="X = A\cos\mu x + B\sin\mu x" /> で、<InlineMath math="X'(0) = 0" /> から <InlineMath math="B = 0" />、<InlineMath math="X'(L) = -A\mu\sin\mu L = 0" /> から <InlineMath math="\mu = n\pi/L" /> である。よって固有値は <InlineMath math="(n\pi/L)^2" />（<InlineMath math="n = 0, 1, 2, \ldots" />）、固有関数は <InlineMath math="\cos(n\pi x/L)" /> である（Proposition 5.1-1 と同様の場合分け）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>方程式 <InlineMath math="y'' + 2y' + \lambda y = 0" /> をシュトゥルム＝リウヴィル形 <InlineMath math="(py')' + qy + \lambda wy = 0" /> に直し、<InlineMath math="p, q, w" /> を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a_2 = 1" />、<InlineMath math="a_1 = 2" /> なので、Proposition 5.2-1 の積分因子は <InlineMath math="\mu = e^{\int 2\,dx} = e^{2x}" /> である。掛けると</p>
                        <BlockMath math="(e^{2x}y')' + \lambda e^{2x}y = 0" />
                        <p>となる。実際 <InlineMath math="(e^{2x}y')' = e^{2x}(y'' + 2y')" /> である。よって <InlineMath math="p = e^{2x}" />、<InlineMath math="q = 0" />、<InlineMath math="w = e^{2x}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>熱方程式 <InlineMath math="u_t = u_{xx}" />（<InlineMath math="0 < x < \pi" />）、<InlineMath math="u(0, t) = u(\pi, t) = 0" />、<InlineMath math="u(x, 0) = 3\sin x - \sin 4x" /> の解を求めよ。</p>
                    <ExerciseSolution>
                        <p>積の解 <InlineMath math="e^{-n^2t}\sin nx" />（Example 5.1-1）の重ね合わせで、初期値がすでに有限個の固有関数の和なので</p>
                        <BlockMath math="u(x, t) = 3e^{-t}\sin x - e^{-16t}\sin 4x" />
                        <p>である。方程式・境界条件・初期条件を満たすことは直接確かめられる。第 2 項は第 1 項よりはるかに速く減衰する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>固有値問題 <InlineMath math="X'' + \lambda X = 0" />、<InlineMath math="X(0) = 0" />、<InlineMath math="X'(L) = 0" /> の固有値と固有関数をすべて求めよ。また固有関数の直交性を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda < 0" /> では <InlineMath math="X = B\sinh\kappa x" />、<InlineMath math="X'(L) = B\kappa\cosh\kappa L = 0" /> から <InlineMath math="B = 0" /> である。<InlineMath math="\lambda = 0" /> では <InlineMath math="X = Bx" />、<InlineMath math="X'(L) = B = 0" /> である。<InlineMath math="\lambda = \mu^2 > 0" /> では <InlineMath math="X = B\sin\mu x" /> で、<InlineMath math="X'(L) = B\mu\cos\mu L = 0" /> から <InlineMath math="\mu L = (2n - 1)\pi/2" /> である。よって</p>
                        <BlockMath math="\lambda_n = \Big(\frac{(2n - 1)\pi}{2L}\Big)^2, \qquad X_n = \sin\frac{(2n - 1)\pi x}{2L}" />
                        <p>（<InlineMath math="n = 1, 2, \ldots" />）である。積和公式から、<InlineMath math="m \neq n" /> のとき</p>
                        <BlockMath math="\begin{aligned} &\int_0^LX_mX_n\,dx \\ &= \frac{1}{2}\int_0^L\Big(\cos\frac{(m - n)\pi x}{L} - \cos\frac{(m + n - 1)\pi x}{L}\Big)dx \\ &= 0 \end{aligned}" />
                        <p>であり、Theorem 5.3-2 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>区間 <InlineMath math="[1, e]" /> での SL 問題 <InlineMath math="(x^2y')' + \lambda y = 0" />、<InlineMath math="y(1) = y(e) = 0" /> の固有値と固有関数をすべて求めよ。また、固有関数の直交性を置換 <InlineMath math="s = \ln x" /> で確かめよ。</p>
                    <ExerciseSolution>
                        <p>方程式は <InlineMath math="x^2y'' + 2xy' + \lambda y = 0" />（オイラー方程式）なので、<InlineMath math="y = x^r" /> とおくと <InlineMath math="r^2 + r + \lambda = 0" /> である。<InlineMath math="\lambda < 1/4" /> では相異なる実根 <InlineMath math="r_1, r_2" /> で <InlineMath math="y = Ax^{r_1} + Bx^{r_2}" />、境界条件から <InlineMath math="A + B = 0" />、<InlineMath math="A(e^{r_1} - e^{r_2}) = 0" /> なので <InlineMath math="A = B = 0" /> である。<InlineMath math="\lambda = 1/4" /> では <InlineMath math="y = x^{-1/2}(A + B\ln x)" /> で同様に 0 である。<InlineMath math="\lambda > 1/4" /> では <InlineMath math="\mu = \sqrt{\lambda - 1/4}" /> として <InlineMath math="y = x^{-1/2}(A\cos(\mu\ln x) + B\sin(\mu\ln x))" /> で、<InlineMath math="y(1) = 0" /> から <InlineMath math="A = 0" />、<InlineMath math="y(e) = 0" /> から <InlineMath math="\mu = n\pi" /> である。よって</p>
                        <BlockMath math="\lambda_n = \frac{1}{4} + n^2\pi^2, \qquad y_n = \frac{\sin(n\pi\ln x)}{\sqrt{x}}" />
                        <p>である。重みは <InlineMath math="w = 1" /> で、<InlineMath math="s = \ln x" />、<InlineMath math="dx/x = ds" /> とおくと</p>
                        <BlockMath math="\int_1^ey_my_n\,dx = \int_0^1\sin m\pi s\sin n\pi s\,ds = 0 \quad (m \neq n)" />
                        <p>である。<InlineMath math="q = 0" /> なので固有値が正であることも Theorem 5.3-3 と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="f = 1" /> を <InlineMath math="(0, 1)" /> で <InlineMath math="\sin n\pi x" /> により展開し、パーセヴァルの等式を使って <InlineMath math="\displaystyle \sum_{k=0}^\infty\frac{1}{(2k+1)^2} = \frac{\pi^2}{8}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|\sin n\pi x\|^2 = 1/2" /> で、<InlineMath math="\displaystyle \int_0^1\sin n\pi x\,dx = (1 - (-1)^n)/(n\pi)" /> なので、係数は <InlineMath math="c_n = 4/(n\pi)" />（<InlineMath math="n" /> 奇数）、0（<InlineMath math="n" /> 偶数）である。パーセヴァルの等式（Theorem 5.4-1）から</p>
                        <BlockMath math="\sum_{n:\text{odd}}\frac{16}{n^2\pi^2}\cdot\frac{1}{2} = \int_0^11^2\,dx = 1" />
                        <p>なので、<InlineMath math="\displaystyle \sum_{n:\text{odd}}1/n^2 = \pi^2/8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>熱方程式 <InlineMath math="u_t = u_{xx}" />（<InlineMath math="0 < x < 1" />）、<InlineMath math="u(0, t) = u(1, t) = 0" />、<InlineMath math="u(x, 0) = x" /> の級数解を求めよ。また、長時間後の解の主要項を求め、<InlineMath math="u(1/2, 0.1)" /> の近似値を第 1 項から求めよ。</p>
                    <ExerciseSolution>
                        <p>Example 5.4-1 の係数 <InlineMath math="c_n = 2(-1)^{n+1}/(n\pi)" /> を使うと</p>
                        <BlockMath math="u(x, t) = \sum_{n=1}^{\infty}\frac{2(-1)^{n+1}}{n\pi}e^{-n^2\pi^2t}\sin n\pi x" />
                        <p>である。<InlineMath math="n \ge 2" /> の項は <InlineMath math="e^{-4\pi^2t}" /> 以下の速さで減衰するので、長時間後は第 1 項 <InlineMath math="\frac{2}{\pi}e^{-\pi^2t}\sin\pi x" /> が支配的である。<InlineMath math="u(1/2, 0.1)" /> の第 1 項は <InlineMath math="\frac{2}{\pi}e^{-0.1\pi^2} \approx 0.6366 \times 0.3727 \approx 0.2373" /> である。<InlineMath math="n = 2" /> の項は <InlineMath math="\sin\pi = 0" /> で消え、<InlineMath math="n = 3" /> の項は約 <InlineMath math="-3 \times 10^{-5}" /> なので、この近似は 4 桁程度正しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="h > 0" /> とする。固有値問題 <InlineMath math="y'' + \lambda y = 0" />、<InlineMath math="y(0) = 0" />、<InlineMath math="y'(1) + hy(1) = 0" /> の固有値はすべて正であることを証明せよ。また、固有値 <InlineMath math="\mu^2" />（<InlineMath math="\mu > 0" />）は方程式 <InlineMath math="\tan\mu = -\mu/h" /> の正の根で与えられることを示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（エネルギー等式）</b> 固有値は実数で、実数値の固有関数 <InlineMath math="y \not\equiv 0" /> がとれる（Theorem 5.3-1）。方程式に <InlineMath math="y" /> を掛けて <InlineMath math="[0, 1]" /> で積分し、部分積分すると</p>
                        <BlockMath math="\lambda\int_0^1y^2\,dx = -\Big[yy'\Big]_0^1 + \int_0^1y'^2\,dx" />
                        <p>である。<InlineMath math="y(0) = 0" />、<InlineMath math="y'(1) = -hy(1)" /> から <InlineMath math="-[yy']_0^1 = hy(1)^2" /> なので</p>
                        <BlockMath math="\lambda\int_0^1y^2\,dx = hy(1)^2 + \int_0^1y'^2\,dx" />
                        <p>である。</p>
                        <p><b>Step 2（正値性）</b> 右辺の 2 項は 0 以上である。もし両方 0 なら <InlineMath math="y' \equiv 0" /> で、<InlineMath math="y(0) = 0" /> から <InlineMath math="y \equiv 0" /> となり矛盾する。よって右辺は正であり、<InlineMath math="\int y^2 > 0" /> から <InlineMath math="\lambda > 0" /> である。</p>
                        <p><b>Step 3（固有値の方程式）</b> <InlineMath math="\lambda = \mu^2" />（<InlineMath math="\mu > 0" />）とすると、<InlineMath math="y(0) = 0" /> から <InlineMath math="y = B\sin\mu x" />（<InlineMath math="B \neq 0" />）である。右端の条件は <InlineMath math="\mu\cos\mu + h\sin\mu = 0" /> である。<InlineMath math="\cos\mu = 0" /> なら <InlineMath math="\sin\mu = \pm 1" /> で条件を満たさないので <InlineMath math="\cos\mu \neq 0" /> であり、条件は <InlineMath math="\tan\mu = -\mu/h" /> と同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="n" /> を正の整数、<InlineMath math="f" /> を <InlineMath math="[0, 1]" /> 上の連続関数とする。境界値問題 <InlineMath math="u'' + n^2\pi^2u = f" />、<InlineMath math="u(0) = u(1) = 0" /> が <InlineMath math="C^2" /> 解を持つならば <InlineMath math="\displaystyle \int_0^1f(x)\sin n\pi x\,dx = 0" /> であることを証明せよ。また、そのとき解は一意でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（グリーンの公式）</b> <InlineMath math="\phi = \sin n\pi x" /> とおくと <InlineMath math="\phi'' + n^2\pi^2\phi = 0" />、<InlineMath math="\phi(0) = \phi(1) = 0" /> である。<InlineMath math="\ell[y] = y'' + n^2\pi^2y" /> について Theorem 5.2-1（<InlineMath math="p = 1" />、<InlineMath math="q = n^2\pi^2" />）を使うと</p>
                        <BlockMath math="\int_0^1(\ell[u]\phi - u\ell[\phi])\,dx = \Big[u'\phi - u\phi'\Big]_0^1" />
                        <p>である。</p>
                        <p><b>Step 2（必要条件）</b> <InlineMath math="u, \phi" /> はともに両端で 0 なので右辺は 0 である。左辺は <InlineMath math="\ell[u] = f" />、<InlineMath math="\ell[\phi] = 0" /> から <InlineMath math="\displaystyle \int_0^1f\phi\,dx" /> に等しい。よって <InlineMath math="\displaystyle \int_0^1f(x)\sin n\pi x\,dx = 0" /> である。</p>
                        <p><b>Step 3（非一意性）</b> <InlineMath math="u" /> が解なら、任意の定数 <InlineMath math="C" /> について <InlineMath math="u + C\sin n\pi x" /> も方程式と境界条件を満たす（<InlineMath math="\ell" /> の線形性）。よって解は一意でない（Example 5.4-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>正則な SL 問題 <InlineMath math="(py')' + qy + \lambda wy = 0" />（<InlineMath math="p \in C^1" />、<InlineMath math="p > 0" />、<InlineMath math="q, w" /> 連続）で、ディリクレ条件 <InlineMath math="y(a) = y(b) = 0" /> を考える。任意の固有関数 <InlineMath math="\phi" /> について、(1) <InlineMath math="\phi'(a) \neq 0" /> かつ <InlineMath math="\phi'(b) \neq 0" /> であること、(2) <InlineMath math="\phi" /> の <InlineMath math="[a, b]" /> 内の零点は有限個であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（解の一意性）</b> 方程式は <InlineMath math="y'' = -(p'y' + qy + \lambda wy)/p" /> と書ける 2 階線形 ODE で、係数は連続である。よって、ある点 <InlineMath math="x_0" /> で <InlineMath math="y(x_0) = y'(x_0) = 0" /> を満たす解は恒等的に 0 である。</p>
                        <p><b>Step 2（(1) の証明）</b> <InlineMath math="\phi(a) = 0" /> なので、もし <InlineMath math="\phi'(a) = 0" /> なら Step 1 から <InlineMath math="\phi \equiv 0" /> となり、固有関数であることに反する。<InlineMath math="x = b" /> でも同様である。</p>
                        <p><b>Step 3（(2) の証明）</b> 零点が無限個あると仮定する。<InlineMath math="[a, b]" /> はコンパクトなので、相異なる零点の列 <InlineMath math="x_k" /> が点 <InlineMath math="x^*" /> に収束する。<InlineMath math="\phi" /> の連続性から <InlineMath math="\phi(x^*) = 0" /> である。また <InlineMath math="(\phi(x_k) - \phi(x^*))/(x_k - x^*) = 0" /> なので、<InlineMath math="k \to \infty" /> として <InlineMath math="\phi'(x^*) = 0" /> である。Step 1 から <InlineMath math="\phi \equiv 0" /> となり矛盾する。よって零点は有限個である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
