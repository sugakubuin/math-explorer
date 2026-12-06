import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_1_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>連続なスカラー場 <InlineMath math="f" /> の曲線 <InlineMath math="C" /> に沿った線積分 <InlineMath math="\displaystyle \int_C f\,ds" /> と、連続なベクトル場 <InlineMath math="\mathbf{F}" /> の線積分 <InlineMath math="\displaystyle \int_C \mathbf{F} \cdot d\mathbf{r}" /> の定義を、パラメータ表示 <InlineMath math="\mathbf{r} : [a, b] \to \mathbb{R}^3" /> を用いて述べよ。また、曲線の向きを逆にするとそれぞれの値はどう変わるかを述べよ。</p>
                    <ExerciseSolution>
                        <p>定義はそれぞれ</p>
                        <BlockMath math="\begin{aligned} \int_C f\,ds &= \int_a^b f(\mathbf{r}(t))\,|\mathbf{r}'(t)|\,dt, \\ \int_C \mathbf{F} \cdot d\mathbf{r} &= \int_a^b \mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\,dt \end{aligned}" />
                        <p className="mt-2">である（Definition 3.2-1、Definition 3.3-1）。区分的に滑らかな曲線では、各区間の積分の和をとる。</p>
                        <p className="mt-2">向きを逆にしても、スカラー場の線積分は変わらない（Proposition 3.2-1）。被積分関数に <InlineMath math="|\mathbf{r}'(t)|" /> が含まれ、変数変換の導関数に絶対値がつくためである。一方、ベクトル場の線積分は符号が反転する（Proposition 3.3-1 (2)）。<InlineMath math="\mathbf{r}'(t)" /> には絶対値がつかないためである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>曲線 <InlineMath math="\mathbf{r}(t) = (e^t\cos t, e^t\sin t, e^t)" />（<InlineMath math="0 \le t \le 1" />）の弧長を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{r}'(t) = e^t(\cos t - \sin t,\ \sin t + \cos t,\ 1)" /> である。</p>
                        <BlockMath math="(\cos t - \sin t)^2 + (\sin t + \cos t)^2 = 2(\cos^2 t + \sin^2 t) = 2" />
                        <p className="mt-2">なので <InlineMath math="|\mathbf{r}'(t)|^2 = e^{2t}(2 + 1) = 3e^{2t}" />、すなわち <InlineMath math="|\mathbf{r}'(t)| = \sqrt{3}\,e^t" /> である。Definition 3.1-3 より弧長は</p>
                        <BlockMath math="L = \int_0^1 \sqrt{3}\,e^t\,dt = \sqrt{3}(e - 1)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>ベクトル場のポテンシャルと保存場の定義を述べよ。また <InlineMath math="\mathbf{F} = (y^2 + 2xz,\ 2xy,\ x^2 + 3z^2)" /> のポテンシャルを1つ求めよ。</p>
                    <ExerciseSolution>
                        <p>連続なベクトル場 <InlineMath math="\mathbf{F}" /> に対して、<InlineMath math="C^1" /> 級関数 <InlineMath math="\phi" /> で <InlineMath math="\nabla\phi = \mathbf{F}" /> をみたすものをポテンシャルといい、ポテンシャルをもつベクトル場を保存場という（Definition 3.4-1）。</p>
                        <p className="mt-2"><InlineMath math="\partial\phi/\partial x = y^2 + 2xz" /> を <InlineMath math="x" /> で積分すると <InlineMath math="\phi = xy^2 + x^2 z + g(y, z)" /> の形である。<InlineMath math="\partial\phi/\partial y = 2xy + g_y" /> が <InlineMath math="2xy" /> に等しいので <InlineMath math="g_y = 0" /> である。<InlineMath math="\partial\phi/\partial z = x^2 + g_z" /> が <InlineMath math="x^2 + 3z^2" /> に等しいので <InlineMath math="g_z = 3z^2" /> であり、<InlineMath math="g = z^3" />（定数を除く）である。よって</p>
                        <BlockMath math="\phi = xy^2 + x^2 z + z^3" />
                        <p className="mt-2">がポテンシャルである。実際 <InlineMath math="\nabla\phi = (y^2 + 2xz, 2xy, x^2 + 3z^2)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>3点 <InlineMath math="(0, 0)" />、<InlineMath math="(1, 0)" />、<InlineMath math="(0, 1)" /> を頂点とする三角形の周 <InlineMath math="C" /> に沿って、<InlineMath math="f(x, y) = x + y" /> の線積分 <InlineMath math="\displaystyle \int_C f\,ds" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>3つの辺に分けて計算し、和をとる（Definition 3.2-1）。各辺はどちら向きにパラメータ表示してもよい（Proposition 3.2-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="(0, 0)" /> から <InlineMath math="(1, 0)" />：<InlineMath math="\mathbf{r}(t) = (t, 0)" />、<InlineMath math="|\mathbf{r}'| = 1" /> なので <InlineMath math="\displaystyle \int_0^1 t\,dt = 1/2" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="(1, 0)" /> から <InlineMath math="(0, 1)" />：<InlineMath math="\mathbf{r}(t) = (1 - t, t)" />、<InlineMath math="|\mathbf{r}'| = \sqrt{2}" /> であり、<InlineMath math="f = 1" /> なので <InlineMath math="\displaystyle \int_0^1 \sqrt{2}\,dt = \sqrt{2}" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="(0, 1)" /> から <InlineMath math="(0, 0)" />：<InlineMath math="\mathbf{r}(t) = (0, 1 - t)" />、<InlineMath math="|\mathbf{r}'| = 1" /> なので <InlineMath math="\displaystyle \int_0^1 (1 - t)\,dt = 1/2" /> である。</p>
                        <p className="mt-2">よって <InlineMath math="\displaystyle \int_C f\,ds = 1 + \sqrt{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>螺旋 <InlineMath math="\mathbf{r}(t) = (\cos t, \sin t, t)" />（<InlineMath math="0 \le t \le 2\pi" />）に沿って、ベクトル場 <InlineMath math="\mathbf{F} = (y, z, x)" /> がする仕事を求めよ。また、<InlineMath math="\mathbf{F}" /> が保存場でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{r}'(t) = (-\sin t, \cos t, 1)" />、<InlineMath math="\mathbf{F}(\mathbf{r}(t)) = (\sin t, t, \cos t)" /> なので</p>
                        <BlockMath math="\mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t) = -\sin^2 t + t\cos t + \cos t" />
                        <p className="mt-2">である。<InlineMath math="\displaystyle \int_0^{2\pi} \sin^2 t\,dt = \pi" />、<InlineMath math="\displaystyle \int_0^{2\pi} \cos t\,dt = 0" /> であり、部分積分より <InlineMath math="\displaystyle \int_0^{2\pi} t\cos t\,dt = [t\sin t + \cos t]_0^{2\pi} = 0" /> なので、仕事は（Definition 3.3-2）</p>
                        <BlockMath math="\int_C \mathbf{F} \cdot d\mathbf{r} = -\pi" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="\mathbf{F}" /> は <InlineMath math="C^1" /> 級であり</p>
                        <BlockMath math="\begin{aligned} \mathrm{rot}\,\mathbf{F} &= (0 - 1,\ 0 - 1,\ 0 - 1) \\ &= (-1, -1, -1) \neq \mathbf{0} \end{aligned}" />
                        <p className="mt-2">である。Proposition 3.4-1 より <InlineMath math="C^1" /> 級の保存場の回転は <InlineMath math="\mathbf{0}" /> なので、<InlineMath math="\mathbf{F}" /> は保存場でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\mathbf{F} = (y^2 + 2xz,\ 2xy,\ x^2 + 3z^2)" /> を、<InlineMath math="(0, 0, 0)" /> から <InlineMath math="(1, 1, 1)" /> への次の2つの曲線に沿って積分し、値が等しいことを確かめよ。</p>
                    <p className="mt-2">(1) 線分 <InlineMath math="\mathbf{r}(t) = (t, t, t)" />（<InlineMath math="0 \le t \le 1" />）</p>
                    <p className="mt-2">(2) 曲線 <InlineMath math="\mathbf{r}(t) = (t, t^2, t^3)" />（<InlineMath math="0 \le t \le 1" />）</p>
                    <ExerciseSolution>
                        <p>ポテンシャル <InlineMath math="\phi = xy^2 + x^2 z + z^3" /> が存在するので（問題 3.3）、Theorem 3.4-1 よりどちらの曲線でも値は <InlineMath math="\phi(1, 1, 1) - \phi(0, 0, 0) = 1 + 1 + 1 = 3" /> になるはずである。直接計算で確かめる。</p>
                        <p className="mt-4">(1) <InlineMath math="\mathbf{F}(t, t, t) = (3t^2, 2t^2, 4t^2)" />、<InlineMath math="\mathbf{r}' = (1, 1, 1)" /> なので、被積分関数は <InlineMath math="9t^2" /> であり、積分は <InlineMath math="3" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\mathbf{r} = (t, t^2, t^3)" /> では</p>
                        <BlockMath math="\begin{aligned} \mathbf{F} &= (t^4 + 2t^4,\ 2t^3,\ t^2 + 3t^6) \\ &= (3t^4, 2t^3, t^2 + 3t^6), \\ \mathbf{r}' &= (1, 2t, 3t^2) \end{aligned}" />
                        <p className="mt-2">なので、被積分関数は <InlineMath math="3t^4 + 4t^4 + 3t^4 + 9t^8 = 10t^4 + 9t^8" /> であり、積分は <InlineMath math="2 + 1 = 3" /> である。</p>
                        <p className="mt-2">両者は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>一様な線密度 <InlineMath math="\rho" /> をもつ針金が螺旋 <InlineMath math="\mathbf{r}(t) = (\cos t, \sin t, t)" />（<InlineMath math="0 \le t \le \pi" />）に沿って置かれている。この針金の質量と重心を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|\mathbf{r}'(t)| = |(-\sin t, \cos t, 1)| = \sqrt{2}" /> なので <InlineMath math="ds = \sqrt{2}\,dt" /> である。Definition 3.2-2 より質量は <InlineMath math="\displaystyle M = \int_0^\pi \rho\sqrt{2}\,dt = \sqrt{2}\pi\rho" /> である。重心の各座標は</p>
                        <BlockMath math="\bar{x} = \frac{1}{M}\int_0^\pi \rho\cos t\,\sqrt{2}\,dt = \frac{1}{\pi}[\sin t]_0^\pi = 0" />
                        <BlockMath math="\begin{aligned} \bar{y} &= \frac{1}{\pi}\int_0^\pi \sin t\,dt = \frac{2}{\pi}, \\ \bar{z} &= \frac{1}{\pi}\int_0^\pi t\,dt = \frac{\pi}{2} \end{aligned}" />
                        <p className="mt-2">である。よって重心は <InlineMath math="(0, 2/\pi, \pi/2)" /> である。<InlineMath math="x, y" /> 座標は Example 3.2-3 の半円（<InlineMath math="R = 1" />）の重心と同じであり、<InlineMath math="z" /> 座標は高さの中央である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="U" /> を領域、<InlineMath math="\mathbf{F}" /> を <InlineMath math="U" /> 上の連続なベクトル場とし、<InlineMath math="\phi_1, \phi_2" /> をともに <InlineMath math="\mathbf{F}" /> のポテンシャルとする。ある定数 <InlineMath math="c" /> が存在して <InlineMath math="U" /> 上で <InlineMath math="\phi_1 - \phi_2 = c" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\psi = \phi_1 - \phi_2" /> とおくと、<InlineMath math="\psi" /> は <InlineMath math="C^1" /> 級で <InlineMath math="\nabla\psi = \mathbf{F} - \mathbf{F} = \mathbf{0}" /> である。点 <InlineMath math="\mathbf{x}_0 \in U" /> を固定する。任意の <InlineMath math="\mathbf{x} \in U" /> について、<InlineMath math="U" /> は領域なので <InlineMath math="\mathbf{x}_0" /> から <InlineMath math="\mathbf{x}" /> への <InlineMath math="U" /> 内の区分的に滑らかな曲線 <InlineMath math="C" /> が存在する（Definition 3.4-1）。Theorem 3.4-1 より</p>
                        <BlockMath math="\psi(\mathbf{x}) - \psi(\mathbf{x}_0) = \int_C \nabla\psi \cdot d\mathbf{r} = \int_C \mathbf{0} \cdot d\mathbf{r} = 0" />
                        <p className="mt-2">である。よって <InlineMath math="c = \psi(\mathbf{x}_0)" /> とおくと、すべての <InlineMath math="\mathbf{x} \in U" /> で <InlineMath math="\phi_1(\mathbf{x}) - \phi_2(\mathbf{x}) = c" /> である。</p>
                        <p className="mt-2"><InlineMath math="U" /> が領域であるという仮定は必要である。例えば2つの離れた開球の和集合上では、それぞれの球で異なる定数を加えてもポテンシャルのままである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="\mathbf{F} = \left(-y/(x^2 + y^2),\ x/(x^2 + y^2),\ 0\right)" /> とする。次を示せ。</p>
                    <p className="mt-2">(1) 半空間 <InlineMath math="H = \{(x, y, z) \mid x > 0\}" /> 上で、<InlineMath math="\phi = \arctan(y/x)" /> は <InlineMath math="\mathbf{F}" /> のポテンシャルである。</p>
                    <p className="mt-2">(2) <InlineMath math="z" /> 軸を除いた領域 <InlineMath math="U = \{(x, y, z) \mid (x, y) \neq (0, 0)\}" /> 上では、<InlineMath math="\mathbf{F}" /> はポテンシャルをもたない。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="H" /> 上で <InlineMath math="\phi" /> は <InlineMath math="C^1" /> 級であり、<InlineMath math="(\arctan s)' = 1/(1 + s^2)" /> と連鎖律より</p>
                        <BlockMath math="\begin{aligned} \frac{\partial\phi}{\partial x} &= \frac{1}{1 + y^2/x^2} \cdot \left(-\frac{y}{x^2}\right) \\ &= \frac{-y}{x^2 + y^2}, \\ \frac{\partial\phi}{\partial y} &= \frac{1}{1 + y^2/x^2} \cdot \frac{1}{x} = \frac{x}{x^2 + y^2} \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="\partial\phi/\partial z = 0" /> である。よって <InlineMath math="\nabla\phi = \mathbf{F}" /> であり、<InlineMath math="\phi" /> は <InlineMath math="H" /> 上のポテンシャルである（Definition 3.4-1）。</p>
                        <p className="mt-4">(2) 単位円 <InlineMath math="C" />：<InlineMath math="\mathbf{r}(t) = (\cos t, \sin t, 0)" />（<InlineMath math="0 \le t \le 2\pi" />）は <InlineMath math="U" /> 内の閉曲線であり、<InlineMath math="\mathbf{F}(\mathbf{r}(t)) = (-\sin t, \cos t, 0)" />、<InlineMath math="\mathbf{r}'(t) = (-\sin t, \cos t, 0)" /> なので</p>
                        <BlockMath math="\oint_C \mathbf{F} \cdot d\mathbf{r} = \int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = 2\pi \neq 0" />
                        <p className="mt-2">である。<InlineMath math="U" /> は領域であり、<InlineMath math="\mathbf{F}" /> は <InlineMath math="U" /> 上で連続なので、Theorem 3.4-2 の (b) と (c) の同値性より、<InlineMath math="\mathbf{F}" /> は <InlineMath math="U" /> 上の保存場ではない。すなわちポテンシャルをもたない。</p>
                        <p className="mt-4">(1) と (2) は矛盾しない。<InlineMath math="H" /> 上の閉曲線は <InlineMath math="z" /> 軸のまわりを回れないので、そこでは循環が <InlineMath math="0" /> になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="g" /> を区間 <InlineMath math="(0, \infty)" /> 上の連続関数とし、<InlineMath math="\mathbb{R}^3 \setminus \{\mathbf{0}\}" /> 上の中心力場 <InlineMath math="\mathbf{F}(\mathbf{r}) = g(r)\,\mathbf{r}/r" /> を考える。<InlineMath math="\mathbf{F}" /> は保存場であり、<InlineMath math="\mathbb{R}^3 \setminus \{\mathbf{0}\}" /> 内の任意の区分的に滑らかな閉曲線に沿った <InlineMath math="\mathbf{F}" /> の線積分は <InlineMath math="0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> を <InlineMath math="g" /> の原始関数とする。すなわち、<InlineMath math="r_0 > 0" /> を固定して <InlineMath math="\displaystyle G(s) = \int_{r_0}^s g(\sigma)\,d\sigma" /> とおく。<InlineMath math="g" /> は連続なので、微分積分学の基本定理より <InlineMath math="G" /> は <InlineMath math="C^1" /> 級で <InlineMath math="G' = g" /> である。</p>
                        <p className="mt-2"><InlineMath math="\phi(\mathbf{r}) = G(r)" /> とおく。<InlineMath math="r = |\mathbf{r}|" /> は <InlineMath math="\mathbf{r} \neq \mathbf{0}" /> で <InlineMath math="C^1" /> 級であり <InlineMath math="\nabla r = \mathbf{r}/r" /> なので（Example 1.4-4）、連鎖律より <InlineMath math="\phi" /> は <InlineMath math="C^1" /> 級で</p>
                        <BlockMath math="\nabla\phi = G'(r)\nabla r = g(r)\frac{\mathbf{r}}{r} = \mathbf{F}" />
                        <p className="mt-2">である。よって <InlineMath math="\mathbf{F}" /> は保存場である（Definition 3.4-1）。</p>
                        <p className="mt-2"><InlineMath math="C" /> を <InlineMath math="\mathbb{R}^3 \setminus \{\mathbf{0}\}" /> 内の区分的に滑らかな閉曲線とし、始点と終点を <InlineMath math="\mathbf{a}" /> とする。Theorem 3.4-1 より</p>
                        <BlockMath math="\oint_C \mathbf{F} \cdot d\mathbf{r} = \phi(\mathbf{a}) - \phi(\mathbf{a}) = 0" />
                        <p className="mt-2">である。<InlineMath math="g(r) = -GMm/r^2" /> とすると万有引力になり、Example 3.4-3 の結果が再現される。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
