import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_1_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>パラメータ曲面 <InlineMath math="\mathbf{r}(u, v)" />（<InlineMath math="(u, v) \in D" />）の法線ベクトルと面積要素の定義を述べよ。また、<InlineMath math="C^1" /> 級関数のグラフ <InlineMath math="z = f(x, y)" /> の面積要素を <InlineMath math="f" /> の偏導関数で表せ。</p>
                    <ExerciseSolution>
                        <p>法線ベクトルは接ベクトル <InlineMath math="\mathbf{r}_u" />、<InlineMath math="\mathbf{r}_v" /> の外積 <InlineMath math="\mathbf{N} = \mathbf{r}_u \times \mathbf{r}_v" /> であり、<InlineMath math="\mathbf{n} = \mathbf{N}/|\mathbf{N}|" /> を単位法線ベクトルという（Definition 5.1-2）。面積要素は</p>
                        <BlockMath math="dS = |\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv" />
                        <p className="mt-2">であり、これを <InlineMath math="D" /> 上で積分したものが曲面積である（Definition 5.2-1）。</p>
                        <p className="mt-2">グラフ <InlineMath math="z = f(x, y)" /> では <InlineMath math="\mathbf{r}_x \times \mathbf{r}_y = (-f_x, -f_y, 1)" /> なので</p>
                        <BlockMath math="dS = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy" />
                        <p className="mt-2">である（Proposition 5.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>パラメータ曲面 <InlineMath math="\mathbf{r}(u, v) = (u + v,\ u - v,\ uv)" /> の、<InlineMath math="(u, v) = (1, 1)" /> に対応する点における法線ベクトルと接平面の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p>対応する点は <InlineMath math="\mathbf{r}(1, 1) = (2, 0, 1)" /> である。<InlineMath math="\mathbf{r}_u = (1, 1, v)" />、<InlineMath math="\mathbf{r}_v = (1, -1, u)" /> なので、<InlineMath math="(u, v) = (1, 1)" /> では <InlineMath math="\mathbf{r}_u = (1, 1, 1)" />、<InlineMath math="\mathbf{r}_v = (1, -1, 1)" /> である。法線ベクトルは（Definition 5.1-2）</p>
                        <BlockMath math="\begin{aligned} \mathbf{N} &= \mathbf{r}_u \times \mathbf{r}_v \\ &= (1 \cdot 1 - 1 \cdot (-1),\ 1 \cdot 1 - 1 \cdot 1,\ 1 \cdot (-1) - 1 \cdot 1) \\ &= (2, 0, -2) \end{aligned}" />
                        <p className="mt-2">である。接平面は <InlineMath math="2(x - 2) + 0 \cdot y - 2(z - 1) = 0" />、すなわち <InlineMath math="x - z = 1" /> である。</p>
                        <p className="mt-2">検算として、<InlineMath math="x = u + v" />、<InlineMath math="y = u - v" /> より <InlineMath math="uv = (x^2 - y^2)/4" /> なので、この曲面はグラフ <InlineMath math="z = (x^2 - y^2)/4" /> である。点 <InlineMath math="(2, 0)" /> で <InlineMath math="z_x = x/2 = 1" />、<InlineMath math="z_y = -y/2 = 0" /> なので、接平面は <InlineMath math="z = 1 + (x - 2)" /> となり一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>向きつき曲面 <InlineMath math="S" /> を通るベクトル場 <InlineMath math="\mathbf{F}" /> の流束の定義を述べ、<InlineMath math="S" /> の向きを逆にすると流束がどう変わるかを答えよ。また、<InlineMath math="\mathbf{F} = (0, 0, z)" /> が半径 <InlineMath math="R" /> の球面を外向きに通る流束を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S" /> の単位法線を <InlineMath math="\mathbf{n}" /> とするとき、流束は <InlineMath math="\displaystyle \iint_S \mathbf{F} \cdot d\mathbf{S} = \iint_S \mathbf{F} \cdot \mathbf{n}\,dS" /> である（Definition 5.4-2）。向きを逆にすると <InlineMath math="\mathbf{n}" /> が <InlineMath math="-\mathbf{n}" /> になるので、流束は <InlineMath math="-1" /> 倍になる（Proposition 5.4-1 (2)）。</p>
                        <p className="mt-2">球面の外向き単位法線は <InlineMath math="\mathbf{n} = \mathbf{r}/R" /> なので（Example 5.4-1）、<InlineMath math="\mathbf{F} \cdot \mathbf{n} = z^2/R" /> である。Example 5.3-1 より <InlineMath math="\displaystyle \iint_S z^2\,dS = 4\pi R^4/3" /> なので</p>
                        <BlockMath math="\iint_S \mathbf{F} \cdot d\mathbf{S} = \frac{1}{R} \cdot \frac{4\pi R^4}{3} = \frac{4\pi R^3}{3}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>円錐面 <InlineMath math="z = \sqrt{x^2 + y^2}" />（<InlineMath math="0 \le z \le h" />）の面積を、グラフの面積要素と回転面の面積公式の2通りで求めよ。</p>
                    <ExerciseSolution>
                        <p>グラフとして：<InlineMath math="f = \sqrt{x^2 + y^2}" /> は原点以外で <InlineMath math="C^1" /> 級で、<InlineMath math="f_x = x/f" />、<InlineMath math="f_y = y/f" /> なので <InlineMath math="1 + f_x^2 + f_y^2 = 2" /> である。Proposition 5.2-2 より <InlineMath math="dS = \sqrt{2}\,dx\,dy" /> であり、定義域は半径 <InlineMath math="h" /> の円板なので、面積は <InlineMath math="\sqrt{2}\pi h^2" /> である。原点は1点なので、そこで微分可能でないことは積分の値に影響しない。</p>
                        <p className="mt-2">回転面として：<InlineMath math="xz" /> 平面の線分 <InlineMath math="(t, 0, t)" />（<InlineMath math="0 \le t \le h" />）を <InlineMath math="z" /> 軸のまわりに回転した曲面である。<InlineMath math="g = t" />、<InlineMath math="k = t" /> なので <InlineMath math="\sqrt{g'^2 + k'^2} = \sqrt{2}" /> であり、Proposition 5.2-3 より</p>
                        <BlockMath math="A = 2\pi\int_0^h t\sqrt{2}\,dt = \sqrt{2}\pi h^2" />
                        <p className="mt-2">である（<InlineMath math="t = 0" /> で <InlineMath math="g = 0" /> となるが、<InlineMath math="[\delta, h]" /> で計算して <InlineMath math="\delta \to 0" /> とすればよい）。両者は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>半径 <InlineMath math="R" /> の球面のうち、2つの平面 <InlineMath math="z = a" /> と <InlineMath math="z = b" />（<InlineMath math="-R < a < b < R" />）にはさまれた部分（球帯）の面積は <InlineMath math="2\pi R(b - a)" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>球帯は、<InlineMath math="xz" /> 平面の円弧 <InlineMath math="(\sqrt{R^2 - t^2}, 0, t)" />（<InlineMath math="a \le t \le b" />）を <InlineMath math="z" /> 軸のまわりに回転した曲面である。<InlineMath math="g(t) = \sqrt{R^2 - t^2}" />、<InlineMath math="k(t) = t" /> とおくと、<InlineMath math="-R < a \le t \le b < R" /> で <InlineMath math="g > 0" /> であり、<InlineMath math="g, k" /> は <InlineMath math="C^1" /> 級である。</p>
                        <BlockMath math="\begin{aligned} g'(t) &= \frac{-t}{\sqrt{R^2 - t^2}}, \\ g'^2 + k'^2 &= \frac{t^2}{R^2 - t^2} + 1 = \frac{R^2}{R^2 - t^2} \end{aligned}" />
                        <p className="mt-2">なので <InlineMath math="g\sqrt{g'^2 + k'^2} = R" /> である。Proposition 5.2-3 より</p>
                        <BlockMath math="A = 2\pi\int_a^b R\,dt = 2\pi R(b - a)" />
                        <p className="mt-2">である。面積は帯の幅 <InlineMath math="b - a" /> だけで決まり、帯の位置によらない（アルキメデスの定理）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>面密度が一様な円錐殻 <InlineMath math="z = \sqrt{x^2 + y^2}" />（<InlineMath math="0 \le z \le 1" />）の重心を求めよ。</p>
                    <ExerciseSolution>
                        <p>面密度を <InlineMath math="\sigma" /> とする。問題 5.4 より <InlineMath math="dS = \sqrt{2}\,dx\,dy" /> であり、面積は <InlineMath math="\sqrt{2}\pi" /> なので、質量は <InlineMath math="M = \sqrt{2}\pi\sigma" /> である（Definition 5.3-2）。対称性から重心の <InlineMath math="x, y" /> 座標は <InlineMath math="0" /> である。<InlineMath math="z = \rho" />（極座標の動径）なので、Definition 5.3-1 より</p>
                        <BlockMath math="\begin{aligned} \iint_S \sigma z\,dS &= \sigma\int_0^{2\pi}\int_0^1 \rho \cdot \sqrt{2}\,\rho\,d\rho\,d\theta \\ &= \sigma\sqrt{2} \cdot 2\pi \cdot \frac{1}{3} = \frac{2\sqrt{2}\pi\sigma}{3} \end{aligned}" />
                        <p className="mt-2">である。よって <InlineMath math="\bar{z} = (2\sqrt{2}\pi\sigma/3)/(\sqrt{2}\pi\sigma) = 2/3" /> であり、重心は <InlineMath math="(0, 0, 2/3)" /> である。面積の大部分が上の方（<InlineMath math="\rho" /> が大きい所）にあるので、重心は高さの中央より上にある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="\mathbf{F} = (x, y, z)" /> が放物面 <InlineMath math="z = 1 - x^2 - y^2" />（<InlineMath math="z \ge 0" />）を上向きに通る流束を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x, y) = 1 - x^2 - y^2" />、<InlineMath math="D = \{x^2 + y^2 \le 1\}" /> とする。<InlineMath math="f_x = -2x" />、<InlineMath math="f_y = -2y" /> なので、Proposition 5.4-1 (3) の被積分関数は</p>
                        <BlockMath math="\begin{aligned} &-x(-2x) - y(-2y) + (1 - x^2 - y^2) \\ &\quad = 1 + x^2 + y^2 \end{aligned}" />
                        <p className="mt-2">である。極座標で</p>
                        <BlockMath math="\begin{aligned} \iint_S \mathbf{F} \cdot d\mathbf{S} &= \int_0^{2\pi}\int_0^1 (1 + \rho^2)\,\rho\,d\rho\,d\theta \\ &= 2\pi\left(\frac{1}{2} + \frac{1}{4}\right) = \frac{3\pi}{2} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="f" /> を有界閉領域 <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級関数とし、<InlineMath math="S" /> をグラフ <InlineMath math="z = f(x, y)" />（<InlineMath math="(x, y) \in D" />）とする。<InlineMath math="A(S) \ge |D|" /> であり、等号が成り立つのは <InlineMath math="D" /> の内部で <InlineMath math="f_x = f_y = 0" /> のときに限ることを示せ。ここで <InlineMath math="|D|" /> は <InlineMath math="D" /> の面積である。</p>
                    <ExerciseSolution>
                        <p>Proposition 5.2-2 より</p>
                        <BlockMath math="A(S) - |D| = \iint_D \left(\sqrt{1 + f_x^2 + f_y^2} - 1\right)dx\,dy" />
                        <p className="mt-2">である。被積分関数 <InlineMath math="h = \sqrt{1 + f_x^2 + f_y^2} - 1" /> は連続で、<InlineMath math="h \ge 0" /> である。よって <InlineMath math="A(S) \ge |D|" /> である。</p>
                        <p className="mt-2"><InlineMath math="D" /> の内部で <InlineMath math="f_x = f_y = 0" /> ならば <InlineMath math="h = 0" /> なので等号が成り立つ（境界は面積 <InlineMath math="0" /> である）。逆に等号が成り立つとし、内部のある点 <InlineMath math="\mathbf{p}" /> で <InlineMath math="(f_x, f_y) \neq (0, 0)" /> であったとする。このとき <InlineMath math="h(\mathbf{p}) = c > 0" /> であり、<InlineMath math="h" /> の連続性から、<InlineMath math="\mathbf{p}" /> を中心とするある小円板 <InlineMath math="B" /> が <InlineMath math="D" /> に含まれ、その上で <InlineMath math="h > c/2" /> となる。すると</p>
                        <BlockMath math="\iint_D h\,dx\,dy \ge \iint_B h\,dx\,dy \ge \frac{c}{2}|B| > 0" />
                        <p className="mt-2">となり、等号に矛盾する。よって等号が成り立つのは、内部で <InlineMath math="f_x = f_y = 0" /> のときに限る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="\mathbf{r} : D \to \mathbb{R}^3" /> を正則曲面とし、<InlineMath math="\Phi : D' \to D" /> を <InlineMath math="C^1" /> 級の全単射で、<InlineMath math="D'" /> の内部でヤコビ行列式 <InlineMath math="\det J" /> が常に正であるものとする。<InlineMath math="\tilde{\mathbf{r}} = \mathbf{r} \circ \Phi" /> とし、<InlineMath math="S" /> を <InlineMath math="\mathbf{r}_u \times \mathbf{r}_v" /> の向きで向きづける。連続なベクトル場 <InlineMath math="\mathbf{F}" /> について</p>
                    <BlockMath math="\begin{aligned} &\iint_{D'} \mathbf{F}(\tilde{\mathbf{r}}) \cdot (\tilde{\mathbf{r}}_s \times \tilde{\mathbf{r}}_t)\,ds\,dt \\ &\quad = \iint_D \mathbf{F}(\mathbf{r}) \cdot (\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv \end{aligned}" />
                    <p className="mt-2">が成り立つことを示せ。また、<InlineMath math="\det J" /> が常に負の場合は左辺が右辺の <InlineMath math="-1" /> 倍になることを示せ。</p>
                    <ExerciseSolution>
                        <p>Proposition 5.2-1 より <InlineMath math="\tilde{\mathbf{r}}_s \times \tilde{\mathbf{r}}_t = (\det J)\,(\mathbf{r}_u \times \mathbf{r}_v) \circ \Phi" /> である。よって左辺の被積分関数は</p>
                        <BlockMath math="\mathbf{F}(\mathbf{r}(\Phi(s, t))) \cdot (\mathbf{r}_u \times \mathbf{r}_v)(\Phi(s, t))\,\det J(s, t)" />
                        <p className="mt-2">である。<InlineMath math="g(u, v) = \mathbf{F}(\mathbf{r}(u, v)) \cdot (\mathbf{r}_u \times \mathbf{r}_v)(u, v)" /> とおくと、<InlineMath math="g" /> は <InlineMath math="D" /> 上で連続である。</p>
                        <p className="mt-2"><InlineMath math="\det J > 0" /> のとき <InlineMath math="\det J = |\det J|" /> なので、重積分の変数変換公式（微分積分学）より</p>
                        <BlockMath math="\iint_{D'} g(\Phi(s, t))\,|\det J|\,ds\,dt = \iint_D g(u, v)\,du\,dv" />
                        <p className="mt-2">であり、これは示すべき等式である。<InlineMath math="\det J < 0" /> のとき <InlineMath math="\det J = -|\det J|" /> なので、同じ変換公式より左辺は <InlineMath math="\displaystyle -\iint_D g\,du\,dv" /> となる。</p>
                        <p className="mt-2">Proposition 5.4-1 (1) と合わせると、流束は向きを保つ再パラメータ化で不変であり、パラメータの付け替えで法線の向きが反転すると符号が変わる（§5.1 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="xz" /> 平面の正則曲線 <InlineMath math="C" />：<InlineMath math="(g(t), 0, k(t))" />（<InlineMath math="a \le t \le b" />、<InlineMath math="g > 0" />）の長さを <InlineMath math="L" />、一様な線密度をもつ <InlineMath math="C" /> の重心の <InlineMath math="x" /> 座標を <InlineMath math="\bar{x}" /> とする。<InlineMath math="C" /> を <InlineMath math="z" /> 軸のまわりに回転してできる曲面の面積 <InlineMath math="A" /> について</p>
                    <BlockMath math="A = 2\pi\bar{x}L" />
                    <p className="mt-2">が成り立つことを示せ（パップス＝ギュルダンの定理）。また、これを用いてトーラスの面積 <InlineMath math="4\pi^2 Ra" /> を再び導け。</p>
                    <ExerciseSolution>
                        <p>Proposition 5.2-3 より <InlineMath math="\displaystyle A = 2\pi\int_a^b g(t)\sqrt{g'(t)^2 + k'(t)^2}\,dt" /> である。<InlineMath math="C" /> の弧長要素は <InlineMath math="ds = |(g', 0, k')|\,dt = \sqrt{g'^2 + k'^2}\,dt" /> であり（Definition 3.2-1）、<InlineMath math="C" /> 上の点の <InlineMath math="x" /> 座標は <InlineMath math="g(t)" /> なので</p>
                        <BlockMath math="A = 2\pi\int_C x\,ds" />
                        <p className="mt-2">である。一方、一様な線密度 <InlineMath math="\rho" /> をもつ <InlineMath math="C" /> の重心の <InlineMath math="x" /> 座標は、Definition 3.2-2 より</p>
                        <BlockMath math="\bar{x} = \frac{1}{\rho L}\int_C \rho\,x\,ds = \frac{1}{L}\int_C x\,ds" />
                        <p className="mt-2">である。よって <InlineMath math="\displaystyle \int_C x\,ds = \bar{x}L" /> であり、<InlineMath math="A = 2\pi\bar{x}L" /> を得る。</p>
                        <p className="mt-2">トーラス：<InlineMath math="xz" /> 平面の円 <InlineMath math="(R + a\cos t, 0, a\sin t)" />（<InlineMath math="0 < a < R" />）の長さは <InlineMath math="L = 2\pi a" /> であり、対称性からその重心は中心 <InlineMath math="(R, 0, 0)" /> なので <InlineMath math="\bar{x} = R" /> である。よって <InlineMath math="A = 2\pi \cdot R \cdot 2\pi a = 4\pi^2 Ra" /> であり、Example 5.2-4 と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
