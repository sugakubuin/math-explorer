import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_8_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>分岐値の定義を述べ、平衡点の分岐が起こるための必要条件を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mu_0" /> の任意の近傍に、点 <InlineMath math="p_0" /> の近傍で、位相同値でない2つの系を与えるパラメータの値があるとき、<InlineMath math="\mu_0" /> を分岐値という（Definition 5.1-1）。平衡点の分岐は、<InlineMath math="D_xf" /> が虚軸上に固有値をもつ非双曲型の平衡点でのみ起こる（Proposition 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>サドル・ノード分岐、横断分岐、熊手分岐の標準形を書き、それぞれの分岐の特徴を述べよ。</p>
                    <ExerciseSolution>
                        <p>サドル・ノード分岐は <InlineMath math="\dot x = \mu-x^2" /> で、平衡点が対生成・対消滅する。横断分岐は <InlineMath math="\dot x = \mu x-x^2" /> で、2つの平衡点 <InlineMath math="0,\mu" /> が衝突して安定性を入れ替える。熊手分岐は <InlineMath math="\dot x = \mu x\mp x^3" /> で、対称な系で、<InlineMath math="x = 0" /> から対称な2つの平衡点が分かれ出る（Theorem 5.2-1、Theorem 5.2-2、Theorem 5.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>ホップ分岐の3つの条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>(H1) 固有値 <InlineMath math="\alpha(\mu)\pm i\omega(\mu)" /> が、<InlineMath math="\alpha(0) = 0,\ \omega(0)>0" /> を満たす。(H2) 横断性 <InlineMath math="\alpha'(0)\ne0" />。(H3) 第1リャプノフ係数 <InlineMath math="\ell_1\ne0" />（Definition 5.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\dot x = \mu+x^2+x^3" /> について、サドル・ノード分岐の条件 <InlineMath math="f(0,0) = 0" />、<InlineMath math="f_x(0,0) = 0" />、<InlineMath math="a = f_{xx}(0,0) \ne 0" />、<InlineMath math="b = f_\mu(0,0) \ne 0" /> を確かめよ（Theorem 5.2-1）。さらに、原点の近くで平衡点が存在する <InlineMath math="\mu" /> の符号と、各平衡点の安定性を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(0,0) = 0,\ f_x(0,0) = 0,\ a = f_{xx}(0,0) = 2\ne0,\ b = f_\mu = 1\ne0" /> で条件を満たす。<InlineMath math="ab\mu<0" /> すなわち <InlineMath math="\mu<0" /> のとき平衡点が2つあり、<InlineMath math="x\approx\pm\sqrt{-\mu}" /> である。<InlineMath math="f_x = 2x+3x^2" /> は、<InlineMath math="x\approx+\sqrt{-\mu}" /> で正（不安定）、<InlineMath math="x\approx-\sqrt{-\mu}" /> で負（安定）である。<InlineMath math="\mu>0" /> では、原点の近くに平衡点がない（<InlineMath math="x\approx-1" /> の付近には、<InlineMath math="\mu" /> によらず実根がある）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\dot x = \mu x-x^2" /> について、横断分岐の近似式 <InlineMath math="x^*(\mu) = -\dfrac{2c}{a}\mu + o(\mu)" />（すべての <InlineMath math="\mu" /> で <InlineMath math="f(0,\mu) = 0" /> であり、<InlineMath math="f_x(0,0) = 0" />、<InlineMath math="a = f_{xx}(0,0)\ne0" />、<InlineMath math="c = f_{x\mu}(0,0)\ne0" /> のとき成り立つ。Theorem 5.2-2）を用いて <InlineMath math="x^*(\mu)" /> を求め、それが正確な平衡点であることを確かめ、<InlineMath math="x = 0" /> と <InlineMath math="x^*" /> の安定性を調べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = f_{xx}(0,0) = -2,\ c = f_{x\mu}(0,0) = 1" /> より <InlineMath math="x^*(\mu) = -(2c/a)\mu = \mu" /> である。実際 <InlineMath math="\mu x-x^2 = x(\mu-x)" /> の零点は <InlineMath math="0" /> と <InlineMath math="\mu" /> である。<InlineMath math="f_x = \mu-2x" /> で、<InlineMath math="f_x(0) = \mu" />、<InlineMath math="f_x(\mu) = -\mu" /> である。<InlineMath math="\mu<0" /> では <InlineMath math="x = 0" /> が安定、<InlineMath math="x = \mu" /> が不安定で、<InlineMath math="\mu>0" /> では逆になり、安定性が入れ替わる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="\dot x = \mu x+x^3-x^5" /> の平衡点を求め、分岐図の概形（<InlineMath math="x\ge0" /> の部分）を説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = 0" /> のほか、<InlineMath math="s = x^2" /> とおくと <InlineMath math="\mu+s-s^2 = 0" />、すなわち <InlineMath math="s_\pm = (1\pm\sqrt{1+4\mu})/2" /> が、<InlineMath math="\mu\ge-1/4" /> で実数である。<InlineMath math="s>0" /> となるのは、<InlineMath math="s_+" /> は <InlineMath math="\mu\ge-1/4" /> で常に、<InlineMath math="s_-" /> は <InlineMath math="-1/4\le\mu<0" /> である。</p>
                        <p>安定性は <InlineMath math="f_x = \mu+3s-5s^2" /> で、<InlineMath math="\mu = s^2-s" /> を代入して <InlineMath math="f_x = 2s(1-2s)" /> である。<InlineMath math="s_+>1/2" /> では <InlineMath math="f_x<0" />（安定）、<InlineMath math="s_-<1/2" /> では <InlineMath math="f_x>0" />（不安定）である。したがって、<InlineMath math="\mu = 0" /> で劣臨界の熊手分岐により不安定な枝 <InlineMath math="s_-" /> が <InlineMath math="x = 0" /> から分かれ、<InlineMath math="\mu = -1/4" /> で、安定な枝 <InlineMath math="s_+" /> と不安定な枝 <InlineMath math="s_-" /> がサドル・ノード分岐で対生成する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="\dot x = \mu x-y+x(x^2+y^2),\ \dot y = x+\mu y+y(x^2+y^2)" /> が、<InlineMath math="\mu = 0" /> でホップ分岐を起こすことを確かめ、周期軌道の半径と安定性を求めよ。</p>
                    <ExerciseSolution>
                        <p>線形化の固有値は <InlineMath math="\mu\pm i" /> で、<InlineMath math="\alpha(\mu) = \mu,\ \omega = 1" /> なので (H1)(H2) を満たす。<InlineMath math="z = x+iy" /> とおくと <InlineMath math="\dot z = (\mu+i)z+z|z|^2" /> で、これは標準形で <InlineMath math="c_1 = 1,\ \ell_1 = 1>0" /> である。極座標で <InlineMath math="\dot r = \mu r+r^3,\ \dot\theta = 1" /> である。<InlineMath math="\mu<0" /> で周期軌道 <InlineMath math="r = \sqrt{-\mu}" /> が存在し、Proposition 5.3-1 により不安定（劣臨界）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>1次元の系 <InlineMath math="\dot x = f(x,\mu)" /> で、<InlineMath math="f(0,0) = 0" /> かつ <InlineMath math="f_x(0,0)\ne0" /> ならば、<InlineMath math="(0,0)" /> は分岐点でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>陰関数定理により、<InlineMath math="\mu" /> が <InlineMath math="0" /> に近いとき、<InlineMath math="0" /> の近傍に <InlineMath math="f(x,\mu) = 0" /> の解 <InlineMath math="p(\mu)" /> がただ1つ存在する。<InlineMath math="f_x" /> の連続性から、<InlineMath math="f_x(p(\mu),\mu)" /> の符号は <InlineMath math="f_x(0,0)" /> と等しい。1次元の流れの局所的な構造は、平衡点の位置と、その両側での <InlineMath math="f" /> の符号で決まる。<InlineMath math="p(\mu)" /> 以外に零点がなく、<InlineMath math="f_x(p(\mu),\mu)" /> の符号が一定なので、近傍の両側での符号の配置は <InlineMath math="\mu" /> によらない。よって、近傍の流れは、<InlineMath math="p(\mu)" /> を <InlineMath math="0" /> に写す平行移動で、すべて位相同値であり、<InlineMath math="(0,0)" /> は分岐点でない。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="\mu>0" /> のとき、<InlineMath math="\dot x = \mu x-x^3" /> の <InlineMath math="x_0>0" /> を初期値とする解が、<InlineMath math="t\to\infty" /> で <InlineMath math="\sqrt\mu" /> に収束することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x>0" /> の範囲で <InlineMath math="w = x^{-2}" /> とおくと、<InlineMath math="\dot w = -2x^{-3}\dot x = -2\mu w+2" /> となり、線形方程式である。解は次のとおりである。</p>
                        <BlockMath math="w(t) = \frac1\mu+\Bigl(w_0-\frac1\mu\Bigr)e^{-2\mu t}" />
                        <p><InlineMath math="\mu>0" /> なので、<InlineMath math="t\to\infty" /> で <InlineMath math="w(t)\to1/\mu" /> である。また、<InlineMath math="w(t)" /> は、常に <InlineMath math="1/\mu" /> と <InlineMath math="w_0" /> の間にあるので、正であり、解は <InlineMath math="x>0" /> に留まり、全時間で存在する。よって <InlineMath math="x = w^{-1/2}\to\sqrt\mu" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>任意の3次式 <InlineMath math="x^3+ax^2+bx+c" /> が、平行移動 <InlineMath math="x = \xi-a/3" /> によって <InlineMath math="\xi^3+\lambda_1\xi+\lambda_0" /> の形になること、およびこの <InlineMath math="\lambda_1,\lambda_0" /> を <InlineMath math="a,b,c" /> で表せ。また、<InlineMath math="\dot x = -(x^3+ax^2+bx+c)" /> の平衡点の個数が <InlineMath math="\Delta = 4(a^2/3-b)^3-27\lambda_0^2" /> の符号で決まることを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = \xi-a/3" /> を代入して展開する。</p>
                        <BlockMath math="\begin{aligned} \xi^3 &+ \Bigl(b-\frac{a^2}{3}\Bigr)\xi \\ &+ \Bigl(c-\frac{ab}{3}+\frac{2a^3}{27}\Bigr) \end{aligned}" />
                        <p>となり、<InlineMath math="\xi^2" /> の項は消える。したがって <InlineMath math="\lambda_1 = b-a^2/3,\ \lambda_0 = c-ab/3+2a^3/27" /> とおくと、<InlineMath math="\xi^3+\lambda_1\xi+\lambda_0" /> の形である。平衡点は、この多項式の実根で、平行移動で、個数は保たれる。判別式は <InlineMath math="-4\lambda_1^3-27\lambda_0^2" /> で、<InlineMath math="\lambda_1 = -(a^2/3-b)" /> なので <InlineMath math="-4\lambda_1^3 = 4(a^2/3-b)^3" /> で、<InlineMath math="\Delta" /> に一致する。これが正なら3つ、負なら1つの実根をもつ（Proposition 5.4-1 の証明と同じ）。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
