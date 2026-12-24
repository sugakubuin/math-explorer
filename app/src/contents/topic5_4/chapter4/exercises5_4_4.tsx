import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_4_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>リーマン多様体の間の写像 <InlineMath math="f" /> のエネルギーを <InlineMath math="E(f) = \dfrac12\displaystyle\int|df|^2\,d\mathrm{vol}" /> と定める。単位球面 <InlineMath math="S^2" /> の恒等写像 <InlineMath math="\mathrm{id}: S^2\to S^2" /> のエネルギーを求めよ。（Definition 4.1-1）</p>
                    <ExerciseSolution>
                        <p>恒等写像の微分は、各点で恒等写像なので、<InlineMath math="|d\,\mathrm{id}|^2 = \mathrm{tr}_g\,g = 2" /> である。したがって、<InlineMath math="E(\mathrm{id}) = \dfrac12\cdot2\cdot\mathrm{Area}(S^2) = 4\pi" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>円周 <InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> から、同じ円周への写像 <InlineMath math="f_k(\theta) = k\theta" />（<InlineMath math="k" /> は整数）のエネルギーを求め、<InlineMath math="k = 3" /> の値を求めよ。また、<InlineMath math="f_k" /> が調和写像であることを、テンション場から確かめよ。（Definition 4.1-1、Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|df_k|^2 = k^2" /> で、<InlineMath math="\displaystyle E(f_k) = \dfrac12\displaystyle\int_0^{2\pi}k^2\,d\theta = \pi k^2" /> である。<InlineMath math="k = 3" /> では <InlineMath math="9\pi" /> である。</p>
                        <p>円周から円周への写像のテンション場は、<InlineMath math="\tau(f) = f''" /> （ただし円周の座標 <InlineMath math="\theta" /> に関する成分として）である。<InlineMath math="f_k'' = 0" /> なので、<InlineMath math="\tau(f_k) = 0" /> で、<InlineMath math="f_k" /> は調和写像（測地線 <InlineMath math="\theta\mapsto k\theta" /> を等速でたどる写像）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="\mathbb{R}^2" /> から <InlineMath math="\mathbb{R}^2" /> への写像 <InlineMath math="f(x, y) = (x^2 - y^2, 2xy)" />（複素数で <InlineMath math="z\mapsto z^2" />）が調和写像であることを示し、単位円板 <InlineMath math="D" /> 上のエネルギーを求めよ。（Definition 4.1-1）</p>
                    <ExerciseSolution>
                        <p>平坦な空間の間の写像では、テンション場は、各成分のラプラシアンである。<InlineMath math="\Delta(x^2 - y^2) = 2 - 2 = 0" />、<InlineMath math="\Delta(2xy) = 0" /> なので、<InlineMath math="f" /> は調和写像である。</p>
                        <p><InlineMath math="df = \begin{pmatrix}2x & -2y\\2y & 2x\end{pmatrix}" /> で、<InlineMath math="|df|^2 = 8(x^2 + y^2)" /> である。したがって、次を得る。</p>
                        <BlockMath math="E(f|_D) = \frac12\int_D8r^2\,dA = 4\int_0^{2\pi}\int_0^1r^3\,dr\,d\varphi = 2\pi" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>単位球面 <InlineMath math="S^2" /> から、平坦なトーラス <InlineMath math="T^2 = \mathbb{R}^2/\mathbb{Z}^2" /> への調和写像は、定数写像に限ることを示せ。（Theorem 4.1-1、Theorem 4.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^2" /> は単連結なので、写像 <InlineMath math="f: S^2\to T^2" /> は、普遍被覆 <InlineMath math="\mathbb{R}^2\to T^2" /> への持ち上げ <InlineMath math="F: S^2\to\mathbb{R}^2" /> をもつ。被覆写像は局所等長なので、テンション場は保たれ、<InlineMath math="F" /> も調和写像である。</p>
                        <p><InlineMath math="F = (F_1, F_2)" /> の各成分は、<InlineMath math="\Delta F_i = 0" /> を満たす、<InlineMath math="S^2" /> 上の調和関数である。閉じた多様体上では、<InlineMath math="\displaystyle\int|\nabla F_i|^2 = -\int F_i\Delta F_i = 0" /> なので、<InlineMath math="F_i" /> は定数である。したがって、<InlineMath math="F" /> も <InlineMath math="f" /> も定数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>単位球面 <InlineMath math="S^2" /> の高さ関数 <InlineMath math="z: S^2\to\mathbb{R}" /> のエネルギーと、テンション場を求め、調和写像かどうかを答えよ。ただし、<InlineMath math="|\nabla z|^2 = 1 - z^2" /> と、<InlineMath math="\Delta z = -2z" /> を使ってよい。（Definition 4.1-1、Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p>エネルギーは、<InlineMath math="E(z) = \dfrac12\displaystyle\int(1 - z^2)\,dA = \dfrac12\Bigl(4\pi - \dfrac{4\pi}{3}\Bigr) = \dfrac{4\pi}{3} = 4.189" /> である。</p>
                        <p><InlineMath math="\mathbb{R}" /> への写像のテンション場は、<InlineMath math="\tau(z) = \Delta z = -2z" /> で、恒等的には <InlineMath math="0" /> でない。したがって、<InlineMath math="z" /> は調和写像でない。実際、閉じた多様体から <InlineMath math="\mathbb{R}" /> への調和写像は定数に限るので、非定数の <InlineMath math="z" /> は調和でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>単位球面 <InlineMath math="S^2" /> を、ステレオ射影の複素座標 <InlineMath math="z" /> をもつ複素平面と無限遠点の和とみなし、写像 <InlineMath math="f_a(z) = z|z|^{a-1}" />（<InlineMath math="a>0" />、極座標で <InlineMath math="(r, \theta)\mapsto(r^a, \theta)" />）を考える。このエネルギーは <InlineMath math="E(f_a) = 2\pi\Bigl(a + \dfrac1a\Bigr)" /> である（認めてよい）。<InlineMath math="a = 2" /> と <InlineMath math="a = 3" /> でのエネルギーを求め、すべての <InlineMath math="a" /> について、<InlineMath math="E(f_a)\ge4\pi" /> であり、等号は <InlineMath math="a = 1" /> のときに限ることを示せ。また、<InlineMath math="a\ne1" /> で <InlineMath math="f_a" /> が正則でも反正則でもないことと、この結果の関係を述べよ。（Proposition 4.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = 2" /> では <InlineMath math="E = 2\pi\cdot2.5 = 5\pi = 15.71" />、<InlineMath math="a = 3" /> では <InlineMath math="E = 2\pi\cdot\dfrac{10}{3} = \dfrac{20\pi}{3} = 20.94" /> である。</p>
                        <p><InlineMath math="a + \dfrac1a - 2 = \dfrac{(a - 1)^2}{a}\ge0" /> なので、<InlineMath math="E(f_a) = 2\pi\Bigl(2 + \dfrac{(a-1)^2}{a}\Bigr)\ge4\pi" /> で、等号は <InlineMath math="a = 1" /> のときに限る。<InlineMath math="f_a" /> の次数は <InlineMath math="1" /> で、<InlineMath math="4\pi = |\deg f_a|\cdot\mathrm{Area}(S^2)" /> なので、これは、Proposition 4.4-2 の下限である。この下限に等号が成り立つのは、<InlineMath math="f_a" /> が正則または反正則のときに限り、<InlineMath math="a\ne1" /> の <InlineMath math="f_a" /> は、そのどちらでもない（<InlineMath math="f_z" />、<InlineMath math="f_{\bar z}" /> がともに <InlineMath math="0" /> でない）ので、エネルギーが下限より大きい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>複素座標 <InlineMath math="z = x + iy" /> をもつ平面から <InlineMath math="\mathbb{R}^2" /> への写像 <InlineMath math="f" /> について、ホップ微分 <InlineMath math="\Phi = \langle f_z, f_z\rangle dz^2" />（<InlineMath math="f_z = \dfrac12(f_x - if_y)" /> で、内積は <InlineMath math="\mathbb{C}" /> 双線形に拡張したもの）を、<InlineMath math="f(x, y) = (x, 0)" /> と、<InlineMath math="f(x, y) = (x^2 - y^2, 2xy)" /> について計算せよ。どちらが共形写像かを答えよ。（Theorem 4.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = (x, 0)" /> では、<InlineMath math="f_x = (1, 0)" />、<InlineMath math="f_y = (0, 0)" /> なので、<InlineMath math="f_z = \dfrac12(1, 0)" /> で、<InlineMath math="\langle f_z, f_z\rangle = \dfrac14" /> である。したがって、<InlineMath math="\Phi = \dfrac14dz^2\ne0" /> である。</p>
                        <p><InlineMath math="f = (x^2 - y^2, 2xy)" /> では、<InlineMath math="f_x = (2x, 2y)" />、<InlineMath math="f_y = (-2y, 2x)" /> なので、<InlineMath math="f_z = \dfrac12\bigl((2x, 2y) - i(-2y, 2x)\bigr) = (x + iy, y - ix) = (z, -iz)" /> である。<InlineMath math="\langle f_z, f_z\rangle = z^2 + (-iz)^2 = z^2 - z^2 = 0" /> で、<InlineMath math="\Phi = 0" /> である。</p>
                        <p>2 次元では、ホップ微分が <InlineMath math="0" /> であることと、共形（または定数）であることは同値で、<InlineMath math="f = (x^2 - y^2, 2xy)" />（<InlineMath math="z\mapsto z^2" />）が共形写像（正則写像）である。<InlineMath math="f = (x, 0)" /> は、共形でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>向きづけられた <InlineMath math="n" /> 次元リーマン多様体 <InlineMath math="(M, g)" /> 上で、計量を <InlineMath math="\tilde g = \lambda g" />（<InlineMath math="\lambda>0" /> は関数）に変えるとき、<InlineMath math="|df|_{\tilde g}^2\,d\mathrm{vol}_{\tilde g} = \lambda^{(n-2)/2}|df|_g^2\,d\mathrm{vol}_g" /> であることを示せ。特に、<InlineMath math="n = 2" /> のとき、写像のエネルギーは、定義域の計量の共形変換で不変である。（Theorem 4.4-1）</p>
                    <ExerciseSolution>
                        <p>写像の微分 <InlineMath math="df" /> の <InlineMath math="|df|^2 = g^{ij}h_{ab}\partial_if^a\partial_jf^b" />（<InlineMath math="h" /> は値域の計量）は、<InlineMath math="g" /> の逆行列について 1 次なので、<InlineMath math="\tilde g = \lambda g" /> の逆行列 <InlineMath math="\tilde g^{ij} = \lambda^{-1}g^{ij}" /> により、<InlineMath math="|df|_{\tilde g}^2 = \lambda^{-1}|df|_g^2" /> である。</p>
                        <p>体積要素は、<InlineMath math="d\mathrm{vol}_{\tilde g} = \sqrt{\det\tilde g}\,dx = \lambda^{n/2}\sqrt{\det g}\,dx = \lambda^{n/2}d\mathrm{vol}_g" /> である。両者を掛けて、<InlineMath math="|df|_{\tilde g}^2\,d\mathrm{vol}_{\tilde g} = \lambda^{(n-2)/2}|df|_g^2\,d\mathrm{vol}_g" /> を得る。<InlineMath math="n = 2" /> では、<InlineMath math="\lambda^0 = 1" /> なので、エネルギー <InlineMath math="\dfrac12\displaystyle\int|df|^2d\mathrm{vol}" /> は、<InlineMath math="\lambda" /> によらない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>向きづけられた閉じた曲面の間の滑らかな写像 <InlineMath math="f: M\to N" /> について、<InlineMath math="E(f)\ge|\deg f|\cdot\mathrm{Area}(N)" /> を示せ。また、等号が成り立つのは、<InlineMath math="f" /> が（向きを保つか反転する）共形写像のときに限ることを示せ。ただし、<InlineMath math="\displaystyle\int_M\det(df)\,d\mathrm{vol}_M = \deg f\cdot\mathrm{Area}(N)" /> は認めてよい。（Proposition 4.4-2）</p>
                    <ExerciseSolution>
                        <p>各点で、<InlineMath math="df: T_pM\to T_{f(p)}N" /> の特異値を <InlineMath math="\sigma_1\ge\sigma_2\ge0" /> とすると、<InlineMath math="|df|^2 = \sigma_1^2 + \sigma_2^2" />、<InlineMath math="|\det df| = \sigma_1\sigma_2" /> である。算術幾何平均の不等式（<InlineMath math="(\sigma_1 - \sigma_2)^2\ge0" />）から、次を得る。</p>
                        <BlockMath math="\frac12|df|^2 = \frac{\sigma_1^2 + \sigma_2^2}{2}\ge\sigma_1\sigma_2 = |\det df|" />
                        <p>両辺を <InlineMath math="M" /> 上で積分すると、<InlineMath math="\displaystyle E(f)\ge\displaystyle\int_M|\det df|\ge\Bigl|\int_M\det df\Bigr| = |\deg f|\cdot\mathrm{Area}(N)" /> である。</p>
                        <p>等号が成り立つには、第 1 の不等式が、ほとんどすべての点で等号、すなわち <InlineMath math="\sigma_1 = \sigma_2" />（<InlineMath math="df" /> が共形）でなければならない。逆に、<InlineMath math="f" /> が共形で、向きを保つ（または反転する）ならば、<InlineMath math="\det df" /> の符号が一定で、2 番目の不等式も等号になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>写像の熱流 <InlineMath math="\partial_tf_t = \tau(f_t)" /> の解について、エネルギー <InlineMath math="E(f_t)" /> が、<InlineMath math="\dfrac{d}{dt}E(f_t) = -\displaystyle\int|\tau(f_t)|^2d\mathrm{vol}" /> に従って、単調に減少することを示せ。ただし、変分 <InlineMath math="f_{t,\varepsilon}" />（<InlineMath math="\partial_\varepsilon f|_{\varepsilon=0} = V" />）に対する第一変分公式 <InlineMath math="\dfrac{d}{d\varepsilon}E = -\displaystyle\int\langle\tau(f), V\rangle d\mathrm{vol}" /> は認めてよい。さらに、<InlineMath math="E(f_t)" /> が有界で、熱流が <InlineMath math="t\in[0, \infty)" /> で存在するならば、<InlineMath math="\displaystyle\int_0^\infty\int_M|\tau(f_t)|^2\,d\mathrm{vol}\,dt<\infty" /> であることを示せ。（Theorem 4.3-2）</p>
                    <ExerciseSolution>
                        <p>時刻 <InlineMath math="t" /> を、第一変分公式の変分パラメータ <InlineMath math="\varepsilon" /> とみなすと、<InlineMath math="V = \partial_tf_t = \tau(f_t)" /> である。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned}\frac{d}{dt}E(f_t) &= -\int_M\langle\tau(f_t), \tau(f_t)\rangle\,d\mathrm{vol}\\ &= -\int_M|\tau(f_t)|^2\,d\mathrm{vol}\le0\end{aligned}" />
                        <p><InlineMath math="E(f_t)" /> は単調に減少し、<InlineMath math="E\ge0" /> なので有界である。<InlineMath math="0" /> から <InlineMath math="T" /> まで積分すると、<InlineMath math="\displaystyle E(f_0) - E(f_T) = \displaystyle\int_0^T\int_M|\tau(f_t)|^2" /> で、<InlineMath math="E(f_T)\ge0" /> から、右辺は <InlineMath math="E(f_0)" /> 以下である。<InlineMath math="T\to\infty" /> とすると、<InlineMath math="\displaystyle\int_0^\infty\int_M|\tau(f_t)|^2\le E(f_0)<\infty" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
