import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_4_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>半径 <InlineMath math="2" /> の 3 次元球面 <InlineMath math="(S^3, 4g_0)" />（<InlineMath math="g_0" /> は単位球面の計量）から出発するリッチフローを求め、<InlineMath math="t = 0.5" /> での半径、スカラー曲率、体積の初期値に対する比を求めよ。また、特異時刻 <InlineMath math="T" /> を求めよ。（Example 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Ric}(4g_0) = 2g_0" /> で、<InlineMath math="g(t) = c(t)g_0" /> とすると、<InlineMath math="c' = -2\cdot2 = -4" />、<InlineMath math="c(0) = 4" /> なので、<InlineMath math="c(t) = 4 - 4t" /> である。したがって、<InlineMath math="g(t) = (4 - 4t)g_0" /> で、特異時刻は <InlineMath math="c = 0" /> となる <InlineMath math="T = 1" /> である。</p>
                        <p><InlineMath math="t = 0.5" /> では <InlineMath math="c = 2" /> で、半径は <InlineMath math="\sqrt2 = 1.4142" />、スカラー曲率は <InlineMath math="\dfrac{6}{c} = 3" />（初期値は <InlineMath math="\dfrac64 = 1.5" />）である。体積は <InlineMath math="c^{3/2}" /> に比例するので、初期値との比は <InlineMath math="\Bigl(\dfrac24\Bigr)^{3/2} = 0.3536" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="\mathbb{R}^3" /> の標準計量で、余ベクトル <InlineMath math="\xi = (0, 0, 1)" /> と <InlineMath math="\eta = (1, 0, 0)" /> に対し、対称テンソル <InlineMath math="h = \xi\otimes\eta + \eta\otimes\xi" /> を、リッチフローの線形化のシンボル <InlineMath math="\sigma_\xi(h)_{ij} = |\xi|^2h_{ij} + \xi_i\xi_j\,\mathrm{tr}\,h - \xi_i\xi^kh_{kj} - \xi_j\xi^kh_{ki}" /> に代入して、<InlineMath math="\sigma_\xi(h) = 0" /> であることを確かめよ。（Proposition 6.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h" /> の成分は、<InlineMath math="h_{13} = h_{31} = 1" /> で、他は <InlineMath math="0" /> である。<InlineMath math="\mathrm{tr}\,h = 0" />、<InlineMath math="|\xi|^2 = 1" /> である。<InlineMath math="\xi^kh_{kj} = h_{3j}" /> は、<InlineMath math="j = 1" /> のとき <InlineMath math="1" />、他は <InlineMath math="0" /> で、<InlineMath math="\xi_i\xi^kh_{kj}" /> は、<InlineMath math="(i, j) = (3, 1)" /> 成分だけが <InlineMath math="1" /> の行列である。その転置 <InlineMath math="\xi_j\xi^kh_{ki}" /> は、<InlineMath math="(1, 3)" /> 成分だけが <InlineMath math="1" /> の行列である。</p>
                        <p>したがって、<InlineMath math="\sigma_\xi(h) = h + 0 - E_{31} - E_{13} = h - h = 0" /> である（<InlineMath math="E_{ij}" /> は <InlineMath math="(i, j)" /> 成分だけが <InlineMath math="1" /> の行列）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>単位球面 <InlineMath math="S^3" /> のリッチフロー <InlineMath math="g(t) = (1 - 4t)g_0" /> で、<InlineMath math="|\mathrm{Rm}|_{g(t)} = \dfrac{\sqrt{12}}{1 - 4t}" /> である。<InlineMath math="t = 0.2" /> での値を求め、<InlineMath math="(T - t)|\mathrm{Rm}|" /> が時刻によらない値になることを示して、タイプ I の特異点であることを確かめよ。（Example 6.2-4、Example 6.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t = 0.2" /> では <InlineMath math="1 - 4t = 0.2" /> で、<InlineMath math="|\mathrm{Rm}| = \dfrac{3.4641}{0.2} = 17.32" /> である。</p>
                        <p><InlineMath math="T = \dfrac14" /> で、<InlineMath math="T - t = \dfrac{1 - 4t}{4}" /> なので、次を得る。</p>
                        <BlockMath math="(T - t)|\mathrm{Rm}| = \frac{1 - 4t}{4}\cdot\frac{\sqrt{12}}{1 - 4t} = \frac{\sqrt{12}}{4} = 0.8660" />
                        <p>これは <InlineMath math="t" /> によらない有限の値なので、上限が有限で、タイプ I の特異点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="S^2\times S^1" />（<InlineMath math="S^2" /> は単位球面、<InlineMath math="S^1" /> は円周）のリッチフロー <InlineMath math="g(t) = (1 - 2t)g_{S^2} + g_{S^1}" /> で、スカラー曲率の発展方程式 <InlineMath math="\partial_ts = \Delta s + 2|\mathrm{Ric}|^2" /> を確かめよ。また、<InlineMath math="t = 0.2" /> での <InlineMath math="\partial_ts" /> の値を求めよ。（Theorem 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c = 1 - 2t" /> とおくと、<InlineMath math="s = \dfrac2c" /> で、空間的に一定なので <InlineMath math="\Delta s = 0" /> である。<InlineMath math="\partial_ts = \dfrac{2\cdot2}{c^2} = \dfrac{4}{c^2}" /> である。</p>
                        <p>リッチ曲率は、<InlineMath math="g(t)" /> に関して、<InlineMath math="S^2" /> 方向の固有値が <InlineMath math="\dfrac1c" />（2 個）、<InlineMath math="S^1" /> 方向が <InlineMath math="0" /> なので、<InlineMath math="|\mathrm{Ric}|^2 = \dfrac{2}{c^2}" /> で、<InlineMath math="2|\mathrm{Ric}|^2 = \dfrac{4}{c^2}" /> である。したがって、<InlineMath math="\partial_ts = \Delta s + 2|\mathrm{Ric}|^2" /> が成り立つ。</p>
                        <p><InlineMath math="t = 0.2" /> では <InlineMath math="c = 0.6" /> で、<InlineMath math="\partial_ts = \dfrac{4}{0.36} = 11.11" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>スカラー曲率の下限の評価 <InlineMath math="T\le\dfrac{n}{2s_{\min}(0)}" /> を、半径 <InlineMath math="2" /> の 3 次元球面 <InlineMath math="(S^3, 4g_0)" /> と、<InlineMath math="S^2(2)\times S^1" />（<InlineMath math="S^2" /> の半径 <InlineMath math="2" />、<InlineMath math="S^1" /> は円周）について適用し、実際の特異時刻と比較せよ。（Theorem 6.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(S^3, 4g_0)" /> では、<InlineMath math="s = \dfrac64 = 1.5" /> で、<InlineMath math="T\le\dfrac{3}{2\cdot1.5} = 1" /> である。実際は、<InlineMath math="g(t) = (4 - 4t)g_0" /> で、特異時刻は <InlineMath math="T = 1" /> で、等号が成り立つ。</p>
                        <p><InlineMath math="S^2(2)\times S^1" /> では、<InlineMath math="S^2" /> の半径 <InlineMath math="2" /> の部分は <InlineMath math="s = \dfrac{2}{4} = \dfrac12" /> で、評価は <InlineMath math="T\le\dfrac{3}{2\cdot0.5} = 3" /> である。実際は、<InlineMath math="S^2" /> の因子が <InlineMath math="c' = -2" />、<InlineMath math="c(0) = 4" /> で縮み、<InlineMath math="T = 2" /> である。したがって、<InlineMath math="2\le3" /> で、不等式が成り立つ（等号ではない）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>円筒 <InlineMath math="S^3\times\mathbb{R}" />（<InlineMath math="S^3" /> は単位球面）で、<InlineMath math="f = z^2" />（<InlineMath math="z" /> は <InlineMath math="\mathbb{R}" /> の座標）が、<InlineMath math="\lambda = 2" /> の勾配縮小ソリトンの関数であることを確かめよ。さらに、<InlineMath math="\sigma = 1 - 4t" /> として、ベクトル場 <InlineMath math="\dfrac1\sigma\nabla f" /> が生成する微分同相の族 <InlineMath math="\varphi_t" />（<InlineMath math="\varphi_0 = \mathrm{id}" />）を求め、<InlineMath math="g(t) = \sigma\varphi_t^*g_0" />（<InlineMath math="g_0" /> は積計量）が、<InlineMath math="(1 - 4t)g_{S^3} + dz^2" /> に一致することを示せ。（Definition 6.4-2、Proposition 6.4-2）</p>
                    <ExerciseSolution>
                        <p>円筒のリッチ曲率は、<InlineMath math="\mathrm{Ric} = 2g_{S^3}\oplus0" /> で、<InlineMath math="\nabla^2f = 2\,dz^2" /> なので、<InlineMath math="\mathrm{Ric} + \nabla^2f = 2g_{S^3} + 2\,dz^2 = 2g_0" /> である。したがって、<InlineMath math="\lambda = 2" /> のソリトンである。</p>
                        <p>ベクトル場 <InlineMath math="\dfrac{1}{\sigma}\nabla f = \dfrac{2z}{1 - 4t}\partial_z" />（<InlineMath math="\sigma = 1 - 4t" />）が生成する流れは、<InlineMath math="\dfrac{dz}{dt} = \dfrac{2z}{1 - 4t}" /> で、解は <InlineMath math="z(t) = \dfrac{z_0}{\sqrt{1 - 4t}}" /> である。これを <InlineMath math="\varphi_t(z) = \dfrac{z}{\sqrt{1 - 4t}}" /> とすると、<InlineMath math="\varphi_t^*dz^2 = \dfrac{dz^2}{1 - 4t}" /> で、<InlineMath math="S^3" /> 方向は不変である。</p>
                        <p>したがって、<InlineMath math="g(t) = (1 - 4t)\bigl(g_{S^3} + \dfrac{dz^2}{1 - 4t}\bigr) = (1 - 4t)g_{S^3} + dz^2" /> である。これは、Proposition 6.4-1 で <InlineMath math="n = 4" />、<InlineMath math="r_0 = 1" /> とした解と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>単位球面 <InlineMath math="S^2" /> で、<InlineMath math="\tau = \dfrac12" />、<InlineMath math="f" /> は定数とするとき、ペレルマンの <InlineMath math="\mathcal{W}" /> エントロピーを求めよ。ただし、<InlineMath math="f" /> は正規化条件 <InlineMath math="\displaystyle\int(4\pi\tau)^{-n/2}e^{-f}d\mu = 1" /> を満たすものとする。また、<InlineMath math="\mathrm{Ric} + \nabla^2f = \dfrac{1}{2\tau}g" /> が成り立つことを確かめよ。（Definition 6.4-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 2" />、<InlineMath math="\tau = \dfrac12" /> で、<InlineMath math="4\pi\tau = 2\pi" />、体積は <InlineMath math="4\pi" /> である。<InlineMath math="f" /> が定数なので、正規化条件は <InlineMath math="e^{-f}\cdot\dfrac{4\pi}{2\pi} = 1" /> で、<InlineMath math="e^{-f} = \dfrac12" />、すなわち <InlineMath math="f = \log2 = 0.6931" /> である。</p>
                        <p><InlineMath math="s = 2" />、<InlineMath math="\nabla f = 0" /> なので、<InlineMath math="\mathcal{W} = \tau s + f - n = 1 + 0.6931 - 2 = -0.3069" /> である。</p>
                        <p><InlineMath math="\mathrm{Ric} = g" />、<InlineMath math="\nabla^2f = 0" /> で、<InlineMath math="\dfrac{1}{2\tau} = 1" /> なので、<InlineMath math="\mathrm{Ric} + \nabla^2f = g = \dfrac{1}{2\tau}g" /> が成り立つ。これは、<InlineMath math="S^2" /> が、<InlineMath math="\tau = \dfrac12" /> の縮小ソリトンであること（Theorem 6.4-2 の等号の場合）を示す。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>閉じた曲面 <InlineMath math="M" /> 上のリッチフローで、全スカラー曲率 <InlineMath math="\displaystyle\int_Ms\,d\mu" /> が、時間によらず一定であることを証明せよ。（Theorem 6.1-1）</p>
                    <ExerciseSolution>
                        <p>2 次元では、<InlineMath math="\mathrm{Ric} = \dfrac s2g" /> なので、<InlineMath math="|\mathrm{Ric}|^2 = \dfrac{s^2}{4}\cdot2 = \dfrac{s^2}{2}" /> である。Theorem 6.1-1 により、<InlineMath math="\partial_ts = \Delta s + 2|\mathrm{Ric}|^2 = \Delta s + s^2" /> で、<InlineMath math="\partial_td\mu = -s\,d\mu" /> である。</p>
                        <p>したがって、次を得る。</p>
                        <BlockMath math="\frac{d}{dt}\int_Ms\,d\mu = \int_M\bigl(\Delta s + s^2 - s^2\bigr)d\mu = \int_M\Delta s\,d\mu = 0" />
                        <p>最後の等号は、閉じた多様体上の発散の積分が <InlineMath math="0" /> であることによる。（これは、ガウス＝ボンネの定理 <InlineMath math="\int s\,d\mu = 4\pi\chi(M)" /> と整合する。）</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>計量の族 <InlineMath math="g(t)" /> について、体積要素 <InlineMath math="d\mu = \sqrt{\det g}\,dx" /> の時間変化が、<InlineMath math="\partial_td\mu = \dfrac12\mathrm{tr}_g(\partial_tg)\,d\mu" /> であることを、ヤコビの公式 <InlineMath math="\partial_t\det g = \det g\cdot\mathrm{tr}(g^{-1}\partial_tg)" /> から導け。リッチフローでは、これが <InlineMath math="\partial_td\mu = -s\,d\mu" /> になることを示せ。（Theorem 6.1-1）</p>
                    <ExerciseSolution>
                        <p>局所座標で、<InlineMath math="\partial_t\sqrt{\det g} = \dfrac{\partial_t\det g}{2\sqrt{\det g}} = \dfrac12\sqrt{\det g}\,\mathrm{tr}(g^{-1}\partial_tg)" /> である。<InlineMath math="\mathrm{tr}(g^{-1}\partial_tg) = \mathrm{tr}_g(\partial_tg)" /> なので、<InlineMath math="\partial_td\mu = \dfrac12\mathrm{tr}_g(\partial_tg)\,d\mu" /> である。</p>
                        <p>リッチフローでは、<InlineMath math="\partial_tg = -2\mathrm{Ric}" /> で、<InlineMath math="\mathrm{tr}_g\mathrm{Ric} = s" /> なので、<InlineMath math="\partial_td\mu = \dfrac12(-2s)\,d\mu = -s\,d\mu" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>計量の族 <InlineMath math="\hat g(\tau)" /> が、正規化されたリッチフロー <InlineMath math="\partial_\tau\hat g = -2\mathrm{Ric}(\hat g) + \dfrac2n\hat r\hat g" />（<InlineMath math="\hat r = \dfrac{\int s\,d\mu}{\int d\mu}" />）を満たすとき、体積が一定であることを証明せよ。ただし、体積要素の変化の公式 <InlineMath math="\partial_\tau d\mu = \dfrac12\mathrm{tr}_{\hat g}(\partial_\tau\hat g)\,d\mu" /> を用いてよい。（Definition 6.1-2）</p>
                    <ExerciseSolution>
                        <p>体積要素の変化の公式 <InlineMath math="\partial_\tau d\mu = \frac12\mathrm{tr}_{\hat g}(\partial_\tau\hat g)\,d\mu" /> から、次を得る。</p>
                        <BlockMath math="\partial_\tau d\mu = \frac12\mathrm{tr}_{\hat g}\Bigl(-2\mathrm{Ric} + \frac2n\hat r\hat g\Bigr)d\mu = (-s + \hat r)\,d\mu" />
                        <p>ここで、<InlineMath math="\mathrm{tr}_{\hat g}\hat g = n" /> を使った。したがって、体積 <InlineMath math="V = \displaystyle\int d\mu" /> の微分は、<InlineMath math="V' = -\displaystyle\int s\,d\mu + \hat rV" /> である。<InlineMath math="\hat r" /> の定義から、<InlineMath math="\hat rV = \displaystyle\int s\,d\mu" /> なので、<InlineMath math="V' = 0" /> である。体積は一定である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
