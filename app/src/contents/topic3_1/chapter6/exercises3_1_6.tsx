import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_1_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>ガウスの発散定理を、適用できる立体の条件も含めて述べよ。</p>
                    <ExerciseSolution>
                        <p>有界閉領域 <InlineMath math="V \subset \mathbb{R}^3" /> が <InlineMath math="x, y, z" /> のいずれの方向にも単純であるとする。例えば <InlineMath math="z" /> 方向に単純とは、平面の有界閉領域 <InlineMath math="D" /> と連続関数 <InlineMath math="\varphi_1 \le \varphi_2" /> によって <InlineMath math="V = \{(x, y) \in D,\ \varphi_1(x, y) \le z \le \varphi_2(x, y)\}" /> と表されることである。<InlineMath math="\mathbf{F}" /> を <InlineMath math="V" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場とすると</p>
                        <BlockMath math="\iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} = \iiint_V \mathrm{div}\,\mathbf{F}\,dV" />
                        <p className="mt-2">が成り立つ。左辺は外向き法線に関する流束である（Theorem 6.1-1）。このような立体を有限個つないだ立体でも成り立つ（Theorem 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>原点を通らない向きつき曲面 <InlineMath math="S" /> の、原点から見た立体角の定義を述べよ。また、原点中心の球面のうち天頂角 <InlineMath math="\phi \le \pi/3" /> の部分（外向き）の立体角を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S" /> の単位法線を <InlineMath math="\mathbf{n}" /> とするとき、立体角は</p>
                        <BlockMath math="\Omega = \iint_S \frac{\mathbf{r} \cdot \mathbf{n}}{r^3}\,dS" />
                        <p className="mt-2">である（Definition 6.4-1）。</p>
                        <p className="mt-2">半径 <InlineMath math="R" /> の球面上では <InlineMath math="\mathbf{n} = \mathbf{r}/R" /> なので <InlineMath math="\mathbf{r} \cdot \mathbf{n}/r^3 = 1/R^2" /> であり、<InlineMath math="dS = R^2\sin\phi\,d\phi\,d\theta" /> である。よって</p>
                        <BlockMath math="\Omega = \int_0^{2\pi}\int_0^{\pi/3} \sin\phi\,d\phi\,d\theta = 2\pi\left(1 - \cos\frac{\pi}{3}\right) = \pi" />
                        <p className="mt-2">である（Example 6.4-1 で <InlineMath math="\alpha = \pi/3" /> とした場合）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="\mathbf{F} = (x + y,\ y + z,\ z + x)" /> が単位立方体 <InlineMath math="[0, 1]^3" /> の表面を外向きに通る流束を、発散定理を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p>立方体は標準領域であり（Example 6.2-1）、<InlineMath math="\mathbf{F}" /> は <InlineMath math="\mathbb{R}^3" /> 上の <InlineMath math="C^1" /> 級ベクトル場である。<InlineMath math="\mathrm{div}\,\mathbf{F} = 1 + 1 + 1 = 3" /> なので、Theorem 6.1-1 より</p>
                        <BlockMath math="\iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} = \iiint_V 3\,dV = 3" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="\mathbf{F} = (xy^2,\ yz^2,\ zx^2)" /> が半径 <InlineMath math="R" /> の球面を外向きに通る流束を求めよ。</p>
                    <ExerciseSolution>
                        <p>球は標準領域であり（Example 6.2-1）、<InlineMath math="\mathbf{F}" /> は <InlineMath math="C^1" /> 級である。<InlineMath math="\mathrm{div}\,\mathbf{F} = y^2 + z^2 + x^2 = r^2" /> なので、Theorem 6.1-1 と球座標の体積要素（Example 2.3-2）より</p>
                        <BlockMath math="\begin{aligned} \iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} &= \int_0^{2\pi}\int_0^\pi\int_0^R r^2 \cdot r^2\sin\phi\,dr\,d\phi\,d\theta \\ &= \frac{R^5}{5} \cdot 2 \cdot 2\pi = \frac{4\pi R^5}{5} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>円柱 <InlineMath math="V = \{x^2 + y^2 \le 1,\ 0 \le z \le 2\}" /> と <InlineMath math="F_3 = z^2" /> について、等式</p>
                    <BlockMath math="\iiint_V \frac{\partial F_3}{\partial z}\,dV = \iint_{\partial V} F_3\,n_3\,dS" />
                    <p className="mt-2">の両辺をそれぞれ計算し、一致することを確かめよ。ここで <InlineMath math="\mathbf{n} = (n_1, n_2, n_3)" /> は外向き単位法線である。</p>
                    <ExerciseSolution>
                        <p>左辺：<InlineMath math="\partial F_3/\partial z = 2z" /> なので、底面積 <InlineMath math="\pi" /> を掛けて</p>
                        <BlockMath math="\iiint_V 2z\,dV = \pi\int_0^2 2z\,dz = 4\pi" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">右辺：<InlineMath math="\partial V" /> は上面・底面・側面からなる（Lemma 6.2-1 の証明）。上面 <InlineMath math="z = 2" /> では <InlineMath math="n_3 = 1" />、<InlineMath math="F_3 = 4" /> なので、面積 <InlineMath math="\pi" /> を掛けて <InlineMath math="4\pi" /> である。底面 <InlineMath math="z = 0" /> では <InlineMath math="F_3 = 0" /> なので <InlineMath math="0" /> である。側面では法線が水平なので <InlineMath math="n_3 = 0" /> であり、寄与は <InlineMath math="0" /> である。合計は <InlineMath math="4\pi" /> であり、左辺と一致する（Lemma 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>速度場 <InlineMath math="\mathbf{v}(\mathbf{x}, t) = \left(x/(1 + t),\ 0,\ 0\right)" />（<InlineMath math="t > -1" />）の流れについて、空間的に一様な密度 <InlineMath math="\rho = \rho(t)" /> で <InlineMath math="\rho(0) = \rho_0 > 0" /> をみたし、連続の方程式をみたすものを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\rho" /> は空間変数によらないので、Proposition 1.4-3 (2) より</p>
                        <BlockMath math="\mathrm{div}(\rho\mathbf{v}) = \rho\,\mathrm{div}\,\mathbf{v} = \frac{\rho}{1 + t}" />
                        <p className="mt-2">である。連続の方程式（Theorem 6.3-1）は</p>
                        <BlockMath math="\rho'(t) + \frac{\rho(t)}{1 + t} = 0" />
                        <p className="mt-2">となる。両辺に <InlineMath math="1 + t" /> を掛けると <InlineMath math="((1 + t)\rho)' = (1 + t)\rho' + \rho = 0" /> なので、<InlineMath math="(1 + t)\rho(t)" /> は定数であり、<InlineMath math="t = 0" /> での値は <InlineMath math="\rho_0" /> である。よって</p>
                        <BlockMath math="\rho(t) = \frac{\rho_0}{1 + t}" />
                        <p className="mt-2">である。流れは <InlineMath math="x" /> 方向に引き伸ばされ、体積が <InlineMath math="1 + t" /> に比例して増えるので、密度はそれに反比例して減る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="\mathbf{F} = \mathbf{r}/r^3" /> が次の閉曲面を外向きに通る流束を求めよ。ただし、楕円体から原点中心の小さな開球を除いた立体は、座標平面で8つに切り分けると標準領域に分割できることを用いてよい。</p>
                    <p className="mt-2">(1) 中心 <InlineMath math="(0, 0, 3)" />、半径 <InlineMath math="1" /> の球面</p>
                    <p className="mt-2">(2) 楕円体面 <InlineMath math="x^2/4 + y^2 + z^2 = 1" /></p>
                    <ExerciseSolution>
                        <p>(1) 中心 <InlineMath math="(0, 0, 3)" />、半径 <InlineMath math="1" /> の球は原点を含まず、原点はその境界上にもない。球は標準領域なので、Theorem 6.4-1 (1) より流束は <InlineMath math="0" /> である。</p>
                        <p className="mt-4">(2) 楕円体 <InlineMath math="V = \{x^2/4 + y^2 + z^2 \le 1\}" /> は、例えば <InlineMath math="z" /> 方向には <InlineMath math="D = \{x^2/4 + y^2 \le 1\}" />、<InlineMath math="\varphi_{1,2} = \mp\sqrt{1 - x^2/4 - y^2}" /> で表され、<InlineMath math="x, y" /> 方向も同様なので標準領域である（Definition 6.2-1）。原点は <InlineMath math="V" /> の内部にあり、仮定より <InlineMath math="V" /> から小さな開球を除いた立体も標準領域に分割できる。よって Theorem 6.4-1 (2) より流束は <InlineMath math="4\pi" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="6" number={8}>
                    <p>単位球 <InlineMath math="V" /> の上で、<InlineMath math="\varphi = 1" />、<InlineMath math="\psi = x^2 + y^2 + z^2" /> に対してグリーンの第一恒等式の両辺を計算し、一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nabla \varphi = \boldsymbol{0}" />、<InlineMath math="\Delta \psi = 6" /> なので、左辺は <InlineMath math="6 \cdot 4\pi/3 = 8\pi" /> である。</p>
                        <p>境界の単位球面では <InlineMath math="\partial \psi / \partial n = 2r = 2" /> なので、右辺は <InlineMath math="2 \cdot 4\pi = 8\pi" /> である。両辺は一致する（Theorem 6.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="V" /> を標準領域とし、<InlineMath math="f, g" /> を <InlineMath math="V" /> を含む開集合上の <InlineMath math="C^2" /> 級関数とする。</p>
                    <p className="mt-2">(1) グリーンの第2恒等式</p>
                    <BlockMath math="\iiint_V (f\Delta g - g\Delta f)\,dV = \iint_{\partial V} (f\nabla g - g\nabla f) \cdot d\mathbf{S}" />
                    <p className="mt-2">を示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="f" /> が調和関数ならば <InlineMath math="\displaystyle \iint_{\partial V} \nabla f \cdot d\mathbf{S} = 0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\mathbf{G} = f\nabla g - g\nabla f" /> とおくと、<InlineMath math="f, g" /> は <InlineMath math="C^2" /> 級なので <InlineMath math="\mathbf{G}" /> は <InlineMath math="C^1" /> 級である。Proposition 1.4-3 (2) より</p>
                        <BlockMath math="\begin{aligned} \mathrm{div}(f\nabla g) &= f\Delta g + \nabla f \cdot \nabla g, \\ \mathrm{div}(g\nabla f) &= g\Delta f + \nabla g \cdot \nabla f \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="\mathrm{div}\,\mathbf{G} = f\Delta g - g\Delta f" /> である。発散定理（Theorem 6.1-1）を <InlineMath math="\mathbf{G}" /> に適用すれば (1) を得る。</p>
                        <p className="mt-4">(2) (1) で <InlineMath math="g = 1" /> とおく。<InlineMath math="\nabla g = \mathbf{0}" />、<InlineMath math="\Delta g = 0" /> なので</p>
                        <BlockMath math="\iiint_V (-\Delta f)\,dV = \iint_{\partial V} (-\nabla f) \cdot d\mathbf{S}" />
                        <p className="mt-2">である。<InlineMath math="f" /> は調和関数なので左辺は <InlineMath math="0" /> であり、<InlineMath math="\displaystyle \iint_{\partial V} \nabla f \cdot d\mathbf{S} = 0" /> を得る。調和関数の勾配場は湧き出しをもたないので、閉曲面を通る正味の流出は <InlineMath math="0" /> になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="V" /> を標準領域、<InlineMath math="\mathbf{F}" /> を <InlineMath math="V" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場とし、<InlineMath math="V" /> 上で <InlineMath math="\mathrm{div}\,\mathbf{F} \ge 0" />、<InlineMath math="\partial V" /> の正則な点で <InlineMath math="\mathbf{F} \cdot \mathbf{n} \le 0" />（<InlineMath math="\mathbf{n}" /> は外向き単位法線）であるとする。<InlineMath math="V" /> の内部で <InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>発散定理（Theorem 6.1-1）より</p>
                        <BlockMath math="\iiint_V \mathrm{div}\,\mathbf{F}\,dV = \iint_{\partial V} \mathbf{F} \cdot \mathbf{n}\,dS" />
                        <p className="mt-2">である。左辺は被積分関数が <InlineMath math="0" /> 以上なので <InlineMath math="0" /> 以上であり、右辺は被積分関数が <InlineMath math="0" /> 以下なので <InlineMath math="0" /> 以下である。よって両辺はともに <InlineMath math="0" /> である。</p>
                        <p className="mt-2"><InlineMath math="V" /> の内部のある点 <InlineMath math="\mathbf{p}" /> で <InlineMath math="\mathrm{div}\,\mathbf{F}(\mathbf{p}) = c > 0" /> であったとする。<InlineMath math="\mathrm{div}\,\mathbf{F}" /> は連続なので、ある <InlineMath math="\varepsilon > 0" /> について閉球 <InlineMath math="\bar{B}(\mathbf{p}, \varepsilon)" /> が <InlineMath math="V" /> に含まれ、その上で <InlineMath math="\mathrm{div}\,\mathbf{F} > c/2" /> である。<InlineMath math="V" /> 上で <InlineMath math="\mathrm{div}\,\mathbf{F} \ge 0" /> なので</p>
                        <BlockMath math="\iiint_V \mathrm{div}\,\mathbf{F}\,dV \ge \iiint_{\bar{B}(\mathbf{p}, \varepsilon)} \mathrm{div}\,\mathbf{F}\,dV \ge \frac{c}{2} \cdot \frac{4\pi\varepsilon^3}{3} > 0" />
                        <p className="mt-2">となり、左辺が <InlineMath math="0" /> であることに矛盾する（Lemma 6.3-1 の証明と同じ議論）。よって <InlineMath math="V" /> の内部で <InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={11}>
                    <p>密度 <InlineMath math="\rho" /> の静止した液体の中に、標準領域 <InlineMath math="V" /> の形の物体が完全に沈んでいる。液体の圧力は <InlineMath math="p(x, y, z) = p_0 - \rho gz" />（<InlineMath math="p_0, g" /> は定数）で与えられ、物体の表面の面積要素 <InlineMath math="dS" /> は外向き単位法線 <InlineMath math="\mathbf{n}" /> に対して力 <InlineMath math="-p\,\mathbf{n}\,dS" /> を受ける。物体が受ける力の合計</p>
                    <BlockMath math="\mathbf{B} = -\iint_{\partial V} p\,\mathbf{n}\,dS" />
                    <p className="mt-2">（成分ごとの面積分）は <InlineMath math="(0, 0, \rho g|V|)" /> に等しいことを示せ（アルキメデスの原理）。ここで <InlineMath math="|V|" /> は <InlineMath math="V" /> の体積である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{B}" /> の第 <InlineMath math="i" /> 成分は <InlineMath math="\displaystyle -\iint_{\partial V} p\,n_i\,dS = -\iint_{\partial V} (p\,\mathbf{e}_i) \cdot \mathbf{n}\,dS" /> である。ベクトル場 <InlineMath math="p\,\mathbf{e}_i" /> は <InlineMath math="\mathbb{R}^3" /> 上で <InlineMath math="C^1" /> 級であり、<InlineMath math="\mathrm{div}(p\,\mathbf{e}_i) = \partial p/\partial x_i" /> である。発散定理（Theorem 6.1-1）より</p>
                        <BlockMath math="B_i = -\iiint_V \frac{\partial p}{\partial x_i}\,dV" />
                        <p className="mt-2">である。<InlineMath math="\partial p/\partial x = \partial p/\partial y = 0" /> なので <InlineMath math="B_1 = B_2 = 0" /> であり、<InlineMath math="\partial p/\partial z = -\rho g" /> なので</p>
                        <BlockMath math="B_3 = -\iiint_V (-\rho g)\,dV = \rho g|V|" />
                        <p className="mt-2">である。よって <InlineMath math="\mathbf{B} = (0, 0, \rho g|V|)" /> である。物体は、押しのけた液体の重さ <InlineMath math="\rho g|V|" /> に等しい浮力を上向きに受ける。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="6" number={12}>
                    <p>有界で連結な領域 <InlineMath math="V" /> で、<InlineMath math="C^2" /> 級関数 <InlineMath math="u" /> が <InlineMath math="\Delta u = \lambda u" />（<InlineMath math="\lambda" /> は実数）を満たし、境界で <InlineMath math="u = 0" />、かつ <InlineMath math="u" /> は恒等的には <InlineMath math="0" /> でないとする。このとき <InlineMath math="\lambda < 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>グリーンの第一恒等式で <InlineMath math="\varphi = \psi = u" /> とする。境界で <InlineMath math="u = 0" /> なので右辺は <InlineMath math="0" /> である。</p>
                        <BlockMath math="\lambda \iiint_V u^2\, dV + \iiint_V |\nabla u|^2\, dV = 0" />
                        <p><InlineMath math="u" /> は恒等的に <InlineMath math="0" /> でないので <InlineMath math="\iiint u^2 > 0" /> である。<InlineMath math="\iiint |\nabla u|^2 = 0" /> ならば <InlineMath math="u" /> は定数となり、境界条件から <InlineMath math="u = 0" /> となって矛盾する。よって <InlineMath math="\iiint |\nabla u|^2 > 0" /> であり、次を得る。</p>
                        <BlockMath math="\lambda = - \frac{\iiint_V |\nabla u|^2\, dV}{\iiint_V u^2\, dV} < 0" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
