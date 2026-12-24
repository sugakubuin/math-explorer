import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_4_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>極小曲面の方程式（グラフ <InlineMath math="z = u(x, y)" /> について）は、次で与えられる。</p>
                    <BlockMath math="(1 + u_y^2)u_{xx} - 2u_xu_yu_{xy} + (1 + u_x^2)u_{yy} = 0" />
                    <p>開正方形 <InlineMath math="(-\pi/2, \pi/2)^2" /> 上の関数 <InlineMath math="u(x, y) = \log\cos y - \log\cos x" />（シェルクの曲面）が、この方程式を満たすことを確かめよ。（Theorem 3.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_x = \tan x" />、<InlineMath math="u_y = -\tan y" /> なので、<InlineMath math="u_{xx} = \dfrac{1}{\cos^2x}" />、<InlineMath math="u_{yy} = -\dfrac{1}{\cos^2y}" />、<InlineMath math="u_{xy} = 0" /> である。<InlineMath math="1 + \tan^2y = \dfrac{1}{\cos^2y}" />、<InlineMath math="1 + \tan^2x = \dfrac{1}{\cos^2x}" /> を使うと、左辺は次のようになる。</p>
                        <BlockMath math="\frac{1}{\cos^2y}\cdot\frac{1}{\cos^2x} + \frac{1}{\cos^2x}\cdot\Bigl(-\frac{1}{\cos^2y}\Bigr) = 0" />
                        <p>したがって、<InlineMath math="u" /> は極小曲面の方程式を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>カテノイド <InlineMath math="r = \cosh z" /> の <InlineMath math="|z|\le1" /> の部分の面積を求めよ。また、その縁（<InlineMath math="z = \pm1" />、半径 <InlineMath math="\cosh1" /> の 2 つの円）を縁とする 2 枚の円板の面積の和と比較せよ。（Example 3.2-1）</p>
                    <ExerciseSolution>
                        <p>回転面の面積は、<InlineMath math="\displaystyle\int2\pi r\sqrt{1 + r'^2}\,dz = \int2\pi\cosh z\cdot\cosh z\,dz" /> である（<InlineMath math="r' = \sinh z" />、<InlineMath math="1 + \sinh^2z = \cosh^2z" />）。したがって、次を得る。</p>
                        <BlockMath math="\text{面積} = 2\pi\int_{-1}^1\cosh^2z\,dz = 2\pi\Bigl(1 + \frac{\sinh2}{2}\Bigr) = 17.68" />
                        <p>円板 1 枚の面積は <InlineMath math="\pi\cosh^21 = 7.480" /> で、2 枚で <InlineMath math="14.96" /> である。カテノイドの面積 <InlineMath math="17.68" /> の方が大きく、このカテノイドは、同じ縁をもつ 2 枚の円板より面積が大きい。したがって、面積最小の曲面ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>区間 <InlineMath math="[0, 1]" /> から出発して、各段階で、残っている各区間の長さ <InlineMath math="\ell" /> を、両端の長さ <InlineMath math="\ell/4" /> の 2 つの区間に置き換える（中央の半分を取り除く）ことで得られる集合 <InlineMath math="C" /> について、<InlineMath math="m" /> 段階目の区間の個数と長さの合計を求めよ。また、<InlineMath math="C" /> のハウスドルフ次元が <InlineMath math="\dfrac12" /> であることの根拠を、<InlineMath math="s = \dfrac12" /> 次の和 <InlineMath math="\sum\ell^s" /> により説明せよ。（Example 3.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m" /> 段階目には、長さ <InlineMath math="4^{-m}" /> の区間が <InlineMath math="2^m" /> 個残る。長さの合計は <InlineMath math="2^m\cdot4^{-m} = 2^{-m}" /> で、<InlineMath math="m = 3" /> では <InlineMath math="\dfrac18 = 0.125" /> で、<InlineMath math="m\to\infty" /> で <InlineMath math="0" /> に近づく。</p>
                        <p><InlineMath math="s" /> 次の和は、<InlineMath math="2^m\cdot(4^{-m})^s = 2^m\cdot2^{-2ms} = 2^{m(1 - 2s)}" /> で、<InlineMath math="s = \dfrac12" /> のとき、すべての <InlineMath math="m" /> で <InlineMath math="1" /> になる。<InlineMath math="s>\dfrac12" /> では <InlineMath math="0" /> に、<InlineMath math="s<\dfrac12" /> では無限大に向かうので、次元は <InlineMath math="\dfrac12" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>半径 <InlineMath math="1" /> の 2 つの同軸の円を、<InlineMath math="z = \pm0.4" /> の平面におく。2 つの円を縁とするカテノイド <InlineMath math="r = a\cosh(z/a)" /> が満たす方程式 <InlineMath math="a\cosh(0.4/a) = 1" /> の解は、<InlineMath math="a_1 = 0.9108" /> と <InlineMath math="a_2 = 0.1580" /> である。<InlineMath math="|z|\le0.4" /> の部分の面積を、それぞれ求め、2 枚の円板の面積の和 <InlineMath math="2\pi" /> と比較せよ。（Example 3.3-4）</p>
                    <ExerciseSolution>
                        <p>面積は、<InlineMath math="\displaystyle\int_{-0.4}^{0.4}2\pi a\cosh^2\frac za\,dz = 2\pi a^2\Bigl(\frac{0.4}{a} + \frac{\sinh(0.8/a)}{2}\Bigr)" /> である（<InlineMath math="\cosh^2" /> の原始関数 <InlineMath math="\dfrac z2 + \dfrac{\sinh2z}{4}" /> による）。</p>
                        <p><InlineMath math="a_1 = 0.9108" /> では、<InlineMath math="a_1^2 = 0.8294" />、<InlineMath math="\dfrac{0.4}{a_1} = 0.4392" />、<InlineMath math="\sinh\dfrac{0.8}{a_1} = \sinh0.8784 = 0.9958" /> なので、面積は <InlineMath math="2\pi\cdot0.8294\cdot(0.4392 + 0.4979) = 4.884" /> である。</p>
                        <p><InlineMath math="a_2 = 0.1580" /> では、<InlineMath math="a_2^2 = 0.02495" />、<InlineMath math="\dfrac{0.4}{a_2} = 2.532" />、<InlineMath math="\sinh\dfrac{0.8}{a_2} = \sinh5.064 = 79.15" /> で、面積は <InlineMath math="2\pi\cdot0.02495\cdot(2.532 + 39.57) = 6.601" /> である。</p>
                        <p>円板の面積の和は <InlineMath math="2\pi = 6.283" /> なので、<InlineMath math="a_1" /> のカテノイド（<InlineMath math="4.884" />）は円板より小さく、<InlineMath math="a_2" /> のカテノイド（<InlineMath math="6.601" />）は円板より大きい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>カテノイド <InlineMath math="r = \cosh z" /> の、試験関数 <InlineMath math="f(z) = \dfrac{1}{\cosh^2z}" />（<InlineMath math="z" /> のみの関数）について、二次形式 <InlineMath math="\displaystyle\int_{-\infty}^\infty\Bigl(f'^2 - \frac{2f^2}{\cosh^2z}\Bigr)dz" /> の値を求め、負であることを示せ。必要なら、<InlineMath math="\displaystyle\int_{-\infty}^\infty\frac{dz}{\cosh^4z} = \frac43" />、<InlineMath math="\displaystyle\int_{-\infty}^\infty\frac{dz}{\cosh^6z} = \frac{16}{15}" /> を用いてよい。（Theorem 3.2-1、Example 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f' = -\dfrac{2\sinh z}{\cosh^3z}" /> なので、<InlineMath math="f'^2 = \dfrac{4\sinh^2z}{\cosh^6z} = 4\Bigl(\dfrac{1}{\cosh^4z} - \dfrac{1}{\cosh^6z}\Bigr)" /> である（<InlineMath math="\sinh^2 = \cosh^2 - 1" />）。積分すると、<InlineMath math="4\Bigl(\dfrac43 - \dfrac{16}{15}\Bigr) = \dfrac{16}{15}" /> である。</p>
                        <p><InlineMath math="\dfrac{2f^2}{\cosh^2z} = \dfrac{2}{\cosh^6z}" /> の積分は <InlineMath math="\dfrac{32}{15}" /> である。したがって、次を得る。</p>
                        <BlockMath math="\int\Bigl(f'^2 - \frac{2f^2}{\cosh^2z}\Bigr)dz = \frac{16}{15} - \frac{32}{15} = -\frac{16}{15} < 0" />
                        <p>この負の値は、カテノイドが不安定であることを示す。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>単位円板 <InlineMath math="D = \{x^2 + y^2\le1\}" /> 上のグラフ <InlineMath math="z = \dfrac{x^2}{2}" /> の面積を、積分で表し、数値を求めよ。また、このグラフの縁（<InlineMath math="\partial D" /> の上の曲線）と同じ曲線を縁とし、これより面積の小さい曲面があるかどうかについて、何がいえるか答えよ。ただし、数値積分は <InlineMath math="\displaystyle\int_{-1}^1\sqrt{1 - x^4}\,dx = 1.7481" /> を用いてよい。（Theorem 3.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = \dfrac{x^2}{2}" /> では <InlineMath math="u_x = x" />、<InlineMath math="u_y = 0" /> で、面積は <InlineMath math="\displaystyle\iint_D\sqrt{1 + x^2}\,dxdy" /> である。<InlineMath math="y" /> について積分すると、<InlineMath math="\displaystyle\int_{-1}^12\sqrt{1 - x^2}\sqrt{1 + x^2}\,dx = 2\int_{-1}^1\sqrt{1 - x^4}\,dx = 3.496" /> である。</p>
                        <p>底面の円板の面積 <InlineMath math="\pi = 3.142" /> より大きい（<InlineMath math="\sqrt{1 + |\nabla u|^2}\ge1" />）。このグラフ <InlineMath math="u = x^2/2" /> は、極小曲面の方程式を満たさない（<InlineMath math="u_{xx} = 1" />、<InlineMath math="u_{yy} = 0" />、<InlineMath math="u_y = 0" /> で、左辺は <InlineMath math="1 \ne 0" />）ので、面積の第一変分が <InlineMath math="0" /> でなく、同じ縁をもつ曲面で、面積のより小さいものが存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>カテノイド <InlineMath math="r = \cosh z" /> の、原点を中心とする半径 <InlineMath math="R" /> の球 <InlineMath math="B_R" /> に含まれる部分の面積の比 <InlineMath math="\dfrac{\mathrm{Area}(\Sigma\cap B_R)}{\pi R^2}" /> を、<InlineMath math="R = 3" /> で求めよ。ここで、<InlineMath math="\Sigma\cap B_R" /> は、<InlineMath math="\cosh^2z + z^2\le R^2" /> を満たす部分で、<InlineMath math="|z|\le z_0" />（<InlineMath math="\cosh^2z_0 + z_0^2 = 9" /> の解は <InlineMath math="z_0 = 1.5867" />）である。この値が、単調性公式の下限 <InlineMath math="1" /> 以上であることを確かめよ。（Theorem 3.1-2）</p>
                    <ExerciseSolution>
                        <p>面積は、<InlineMath math="\displaystyle 2\pi\displaystyle\int_{-z_0}^{z_0}\cosh^2z\,dz = 2\pi\Bigl(z_0 + \frac{\sinh2z_0}{2}\Bigr)" /> である。<InlineMath math="z_0 = 1.5867" /> では、<InlineMath math="\sinh(3.1734) = 11.92" /> なので、面積は <InlineMath math="2\pi(1.5867 + 5.962) = 47.43" /> である。</p>
                        <p><InlineMath math="\pi R^2 = 9\pi = 28.27" /> なので、比は <InlineMath math="\dfrac{47.43}{28.27} = 1.677" /> で、<InlineMath math="1" /> 以上である。単調性公式は、原点を通る極小曲面について、この比が <InlineMath math="R" /> について単調に増加し、<InlineMath math="R\to0" /> で <InlineMath math="1" /> に近づくこと（平面の場合は常に <InlineMath math="1" />）を主張するので、<InlineMath math="1" /> 以上であることと整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>関数 <InlineMath math="u" /> が <InlineMath math="C^2" /> 級のとき、<InlineMath math="\displaystyle\mathrm{div}\Bigl(\frac{\nabla u}{\sqrt{1 + |\nabla u|^2}}\Bigr) = 0" /> が、極小曲面の方程式 <InlineMath math="(1 + u_y^2)u_{xx} - 2u_xu_yu_{xy} + (1 + u_x^2)u_{yy} = 0" /> と同値であることを、2 変数の場合に証明せよ。（Theorem 3.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W = \sqrt{1 + u_x^2 + u_y^2}" /> とおくと、<InlineMath math="W_x = \dfrac{u_xu_{xx} + u_yu_{xy}}{W}" />、<InlineMath math="W_y = \dfrac{u_xu_{xy} + u_yu_{yy}}{W}" /> である。発散を計算すると、次のようになる。</p>
                        <BlockMath math="\partial_x\frac{u_x}{W} + \partial_y\frac{u_y}{W} = \frac{u_{xx} + u_{yy}}{W} - \frac{u_xW_x + u_yW_y}{W^2}" />
                        <p>第 2 項の分子は、<InlineMath math="\dfrac{u_x^2u_{xx} + 2u_xu_yu_{xy} + u_y^2u_{yy}}{W}" /> なので、全体を <InlineMath math="W^3" /> でまとめて、次を得る。</p>
                        <BlockMath math="\frac{(1 + u_x^2 + u_y^2)(u_{xx} + u_{yy}) - u_x^2u_{xx} - 2u_xu_yu_{xy} - u_y^2u_{yy}}{W^3}" />
                        <p>分子を整理すると、<InlineMath math="(1 + u_y^2)u_{xx} - 2u_xu_yu_{xy} + (1 + u_x^2)u_{yy}" /> である。<InlineMath math="W^3 > 0" /> なので、発散が <InlineMath math="0" /> であることと、極小曲面の方程式が成り立つことは同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="\mathbb{R}^3" /> 内の極小曲面 <InlineMath math="\Sigma" /> で、安定性の二次形式を <InlineMath math="\displaystyle Q(f) = \displaystyle\int_\Sigma(|\nabla f|^2 - |A|^2f^2)" /> とする。<InlineMath math="\Sigma" /> 上に、<InlineMath math="-\Delta\phi = |A|^2\phi" /> を満たす正の関数 <InlineMath math="\phi" /> があるとき、台がコンパクトな任意の関数 <InlineMath math="f" /> について、<InlineMath math="\displaystyle Q(f) = \displaystyle\int_\Sigma\phi^2\Bigl|\nabla\frac f\phi\Bigr|^2\ge0" /> であることを示せ。（Theorem 3.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="w = f/\phi" /> とおくと、<InlineMath math="f = \phi w" /> で、<InlineMath math="|\nabla f|^2 = \phi^2|\nabla w|^2 + 2\phi w\nabla\phi\cdot\nabla w + w^2|\nabla\phi|^2" /> である。</p>
                        <p>中央の項は、<InlineMath math="2\phi w\nabla\phi\cdot\nabla w = \phi\nabla\phi\cdot\nabla(w^2)" /> で、台がコンパクトなので、部分積分により、次を得る。</p>
                        <BlockMath math="\int\phi\nabla\phi\cdot\nabla(w^2) = -\int w^2\,\mathrm{div}(\phi\nabla\phi) = -\int w^2\bigl(|\nabla\phi|^2 + \phi\Delta\phi\bigr)" />
                        <p>これを代入すると、<InlineMath math="|\nabla\phi|^2" /> の項が打ち消し合い、<InlineMath math="\displaystyle\int|\nabla f|^2 = \int\phi^2|\nabla w|^2 - \int w^2\phi\Delta\phi" /> となる。<InlineMath math="\Delta\phi = -|A|^2\phi" /> なので、<InlineMath math="-\displaystyle\int w^2\phi\Delta\phi = \int|A|^2\phi^2w^2 = \int|A|^2f^2" /> である。したがって、<InlineMath math="Q(f) = \displaystyle\int\phi^2|\nabla w|^2\ge0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="\mathbb{R}^3" /> 内の極小曲面 <InlineMath math="\Sigma" /> について、座標関数 <InlineMath math="x^i|_\Sigma" /> が <InlineMath math="\Sigma" /> 上で調和（<InlineMath math="\Delta_\Sigma x^i = 0" />）であることを認めて、<InlineMath math="\mathbb{R}^3" /> 内に、コンパクトで境界のない（閉じた）極小曲面が存在しないことを証明せよ。（4-7 微分幾何II の Proposition 6.3-2）</p>
                    <ExerciseSolution>
                        <p>コンパクトで境界のない、連結な極小曲面 <InlineMath math="\Sigma\subset\mathbb{R}^3" /> があると仮定する（連結成分の 1 つをとればよい）。座標関数 <InlineMath math="x^i|_\Sigma" /> は調和なので、<InlineMath math="\displaystyle\int_\Sigma|\nabla x^i|^2 = -\int_\Sigma x^i\Delta_\Sigma x^i = 0" />（<InlineMath math="\Sigma" /> は閉じているので、境界項がない）で、<InlineMath math="x^i|_\Sigma" /> は定数である（<InlineMath math="i = 1, 2, 3" />）。したがって、<InlineMath math="\Sigma" /> は 1 点になる。</p>
                        <p>これは、<InlineMath math="\Sigma" /> が曲面（2 次元多様体）であることに反する。したがって、閉じた極小曲面は存在しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
