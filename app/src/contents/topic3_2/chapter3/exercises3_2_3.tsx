import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_2_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>次の値を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="e^{1 + i\pi/2}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\mathrm{Log}(-1 - i)" /></p>
                    <p className="mt-2">(3) <InlineMath math="\log(-2)" /> のすべての値</p>
                    <ExerciseSolution>
                        <p>(1) Definition 3.1-1 より <InlineMath math="e^{1 + i\pi/2} = e(\cos(\pi/2) + i\sin(\pi/2)) = ei" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="|-1 - i| = \sqrt{2}" /> であり、<InlineMath math="-1 - i = \sqrt{2}(\cos(-3\pi/4) + i\sin(-3\pi/4))" />、<InlineMath math="-3\pi/4 \in (-\pi, \pi]" /> なので <InlineMath math="\mathrm{Arg}(-1 - i) = -3\pi/4" /> である。Definition 3.3-2 より</p>
                        <BlockMath math="\mathrm{Log}(-1 - i) = \frac{1}{2}\log 2 - \frac{3\pi}{4}i" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(3) <InlineMath math="|-2| = 2" />、<InlineMath math="\mathrm{Arg}(-2) = \pi" /> なので、Definition 3.3-1 より</p>
                        <BlockMath math="\log(-2) = \{\log 2 + i(2k + 1)\pi \mid k \in \mathbb{Z}\}" />
                        <p className="mt-2">である。主値は <InlineMath math="\log 2 + i\pi" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="\cos i" /> と <InlineMath math="\sin(\pi/2 + i)" /> の値を求めよ。（Proposition 3.2-1、Proposition 3.2-2）</p>
                    <ExerciseSolution>
                        <p>Definition 3.2-1 より</p>
                        <BlockMath math="\cos i = \frac{e^{i \cdot i} + e^{-i \cdot i}}{2} = \frac{e^{-1} + e}{2} = \cosh 1" />
                        <p className="mt-2">である（Proposition 3.2-2 (1) の <InlineMath math="\cos iz = \cosh z" /> で <InlineMath math="z = 1" /> としたものと一致する）。加法定理（Proposition 3.2-1 (3)）より</p>
                        <BlockMath math="\sin\left(\frac{\pi}{2} + i\right) = \sin\frac{\pi}{2}\cos i + \cos\frac{\pi}{2}\sin i = \cos i = \cosh 1" />
                        <p className="mt-2">である。<InlineMath math="\cosh 1 \approx 1.543 > 1" /> であり、複素数の範囲では <InlineMath math="\sin" /> や <InlineMath math="\cos" /> の値の絶対値が <InlineMath math="1" /> を超えうる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>べき <InlineMath math="(1 + i)^i" /> のすべての値と主値を求めよ。（Definition 3.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|1 + i| = \sqrt{2}" />、<InlineMath math="\mathrm{Arg}(1 + i) = \pi/4" /> なので、<InlineMath math="\log(1 + i) = \{\frac{1}{2}\log 2 + i(\pi/4 + 2k\pi) \mid k \in \mathbb{Z}\}" /> である。Definition 3.4-1 より <InlineMath math="(1 + i)^i" /> の値は</p>
                        <BlockMath math="\begin{aligned} &e^{i\left(\frac{1}{2}\log 2 + i(\pi/4 + 2k\pi)\right)} \\ &\quad = e^{-\pi/4 - 2k\pi}\left(\cos\left(\frac{\log 2}{2}\right) + i\sin\left(\frac{\log 2}{2}\right)\right) \\ &\qquad (k \in \mathbb{Z}) \end{aligned}" />
                        <p className="mt-2">であり、主値は <InlineMath math="k = 0" /> の <InlineMath math="e^{-\pi/4}(\cos(\frac{1}{2}\log 2) + i\sin(\frac{1}{2}\log 2))" /> である。値は無限個あり、絶対値 <InlineMath math="e^{-\pi/4 - 2k\pi}" /> がすべて異なる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>方程式 <InlineMath math="e^z = 1 + \sqrt{3}\,i" /> の解をすべて求めよ。（Theorem 3.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1 + \sqrt{3}\,i = 2(\cos(\pi/3) + i\sin(\pi/3)) = e^{\log 2 + i\pi/3}" /> である。Theorem 3.1-2 より、<InlineMath math="e^z = e^w" /> であるための必要十分条件は <InlineMath math="z - w \in 2\pi i\mathbb{Z}" /> なので、解は</p>
                        <BlockMath math="z = \log 2 + i\left(\frac{\pi}{3} + 2k\pi\right) \qquad (k \in \mathbb{Z})" />
                        <p className="mt-2">である。これは <InlineMath math="\log(1 + \sqrt{3}\,i)" /> の値全体（Definition 3.3-1）にほかならない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>方程式 <InlineMath math="\cos z = 2" /> の解をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\zeta = e^{iz}" /> とおくと <InlineMath math="\zeta \neq 0" /> であり、Definition 3.2-1 より方程式は <InlineMath math="\zeta + 1/\zeta = 4" />、すなわち <InlineMath math="\zeta^2 - 4\zeta + 1 = 0" /> となる。よって <InlineMath math="\zeta = 2 \pm \sqrt{3}" /> である。いずれも正の実数なので、Theorem 3.1-2 より <InlineMath math="e^{iz} = 2 \pm \sqrt{3}" /> の解は <InlineMath math="iz = \log(2 \pm \sqrt{3}) + 2k\pi i" />、すなわち</p>
                        <BlockMath math="z = 2k\pi - i\log(2 \pm \sqrt{3}) \qquad (k \in \mathbb{Z})" />
                        <p className="mt-2">である。<InlineMath math="(2 + \sqrt{3})(2 - \sqrt{3}) = 1" /> より <InlineMath math="\log(2 - \sqrt{3}) = -\log(2 + \sqrt{3})" /> なので、解は <InlineMath math="z = 2k\pi \pm i\log(2 + \sqrt{3})" />（<InlineMath math="k \in \mathbb{Z}" />）と書ける。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="z = x + iy" /> に対して、次の等式を示せ。（Proposition 3.2-1、Proposition 3.2-2）</p>
                    <p className="mt-2">(1) <InlineMath math="\sin z = \sin x\cosh y + i\cos x\sinh y" /></p>
                    <p className="mt-2">(2) <InlineMath math="|\sin z|^2 = \sin^2 x + \sinh^2 y" /></p>
                    <p className="mt-2">さらに、(2) を用いて <InlineMath math="\sin z = 0" /> となる <InlineMath math="z" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) 加法定理（Proposition 3.2-1 (3)）と Proposition 3.2-2 (1) より</p>
                        <BlockMath math="\sin(x + iy) = \sin x\cos iy + \cos x\sin iy = \sin x\cosh y + i\cos x\sinh y" />
                        <p className="mt-2">である。<InlineMath math="x" />、<InlineMath math="y" /> は実数なので、<InlineMath math="\cosh y" />、<InlineMath math="\sinh y" /> は実数であり、これが実部と虚部への分解である。</p>
                        <p className="mt-4">(2) (1) と <InlineMath math="\cosh^2 y = 1 + \sinh^2 y" />（Proposition 3.2-2 (2)）より</p>
                        <BlockMath math="|\sin z|^2 = \sin^2 x(1 + \sinh^2 y) + \cos^2 x\sinh^2 y = \sin^2 x + \sinh^2 y" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="\sin z = 0" /> となるのは <InlineMath math="\sin^2 x + \sinh^2 y = 0" />、すなわち <InlineMath math="\sin x = 0" /> かつ <InlineMath math="\sinh y = 0" /> のときである。実数の範囲で <InlineMath math="\sinh y = 0" /> は <InlineMath math="y = 0" /> と同値なので、<InlineMath math="z = k\pi" />（<InlineMath math="k \in \mathbb{Z}" />）である。これは Proposition 3.2-1 (5) と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>関数 <InlineMath math="f(z) = \mathrm{Log}(1 + z^2)" /> が正則となる最大の開集合を求め、そこでの導関数を求めよ。（Theorem 3.3-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 3.3-1 より <InlineMath math="\mathrm{Log}" /> は <InlineMath math="\Omega = \mathbb{C} \setminus (-\infty, 0]" /> 上で正則なので、連鎖律（Proposition 2.3-1 (3)）より <InlineMath math="f" /> は <InlineMath math="1 + z^2 \in \Omega" /> となる点の全体 <InlineMath math="V" /> で正則であり、<InlineMath math="f'(z) = 2z/(1 + z^2)" /> である。</p>
                        <p className="mt-2"><InlineMath math="1 + z^2 \in (-\infty, 0]" /> となる <InlineMath math="z" /> を求める。これは <InlineMath math="z^2 \in (-\infty, -1]" /> と同値である。<InlineMath math="z = x + iy" /> とすると <InlineMath math="z^2 = x^2 - y^2 + 2ixy" /> であり、<InlineMath math="z^2" /> が実数なら <InlineMath math="x = 0" /> または <InlineMath math="y = 0" /> である。<InlineMath math="y = 0" /> なら <InlineMath math="z^2 = x^2 \ge 0" /> なので条件を満たさない。<InlineMath math="x = 0" /> なら <InlineMath math="z^2 = -y^2 \le -1" /> は <InlineMath math="|y| \ge 1" /> と同値である。よって</p>
                        <BlockMath math="V = \mathbb{C} \setminus \{iy \mid |y| \ge 1\}" />
                        <p className="mt-2">である。除いた集合は閉集合なので、<InlineMath math="V" /> は開集合である。</p>
                        <p className="mt-2"><InlineMath math="V" /> より大きな開集合では <InlineMath math="f" /> が正則にならないことを示す。<InlineMath math="z_0 = \pm i" /> では <InlineMath math="1 + z_0^2 = 0" /> なので、<InlineMath math="f" /> は定義されない。<InlineMath math="z_0 = iy_0" />（<InlineMath math="|y_0| > 1" />）とし、実数 <InlineMath math="\varepsilon \to 0" /> に対して <InlineMath math="z = z_0 + \varepsilon" /> とおくと</p>
                        <BlockMath math="1 + z^2 = (1 - y_0^2 + \varepsilon^2) + 2iy_0\varepsilon" />
                        <p className="mt-2">である。実部は負の数 <InlineMath math="1 - y_0^2" /> に近づき、虚部の符号は <InlineMath math="\varepsilon > 0" /> と <InlineMath math="\varepsilon < 0" /> で逆になるので、<InlineMath math="\mathrm{Arg}(1 + z^2)" /> は一方では <InlineMath math="\pi" /> に、他方では <InlineMath math="-\pi" /> に近づく（§3.3 備考）。よって <InlineMath math="\mathrm{Im}\, f(z) = \mathrm{Arg}(1 + z^2)" /> は <InlineMath math="z_0" /> で連続でなく、Proposition 2.3-1 (1) より <InlineMath math="f" /> は <InlineMath math="z_0" /> で複素微分可能でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>任意の <InlineMath math="w \in \mathbb{C}" /> に対して、<InlineMath math="\sin z = w" /> を満たす <InlineMath math="z \in \mathbb{C}" /> が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\zeta \neq 0" /> に対して <InlineMath math="(\zeta - 1/\zeta)/(2i) = w" /> は <InlineMath math="\zeta^2 - 2iw\zeta - 1 = 0" /> と同値である。この2次方程式は、判別式の平方根を Theorem 1.3-2（<InlineMath math="n = 2" />）でとれば根の公式により解 <InlineMath math="\zeta_0 \in \mathbb{C}" /> をもつ。2根の積は <InlineMath math="-1" /> なので <InlineMath math="\zeta_0 \neq 0" /> である。</p>
                        <p className="mt-2">Proposition 3.1-1 より <InlineMath math="e^z" /> は帯 <InlineMath math="\{-\pi < \mathrm{Im}\, z \le \pi\}" /> を <InlineMath math="\mathbb{C} \setminus \{0\}" /> の上へ写すので、<InlineMath math="e^{\eta} = \zeta_0" /> となる <InlineMath math="\eta" /> が存在する。<InlineMath math="z = -i\eta" /> とおくと <InlineMath math="iz = \eta" /> であり、Definition 3.2-1 より</p>
                        <BlockMath math="\sin z = \frac{e^{iz} - e^{-iz}}{2i} = \frac{\zeta_0 - 1/\zeta_0}{2i} = w" />
                        <p className="mt-2">である（Theorem 3.1-1 (3) より <InlineMath math="e^{-\eta} = 1/\zeta_0" />）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="\mathbb{C} \setminus \{0\}" /> 上の対数の分枝、すなわち <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上の連続関数 <InlineMath math="L" /> で <InlineMath math="e^{L(z)} = z" /> を満たすものは存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>そのような <InlineMath math="L" /> があったと仮定し、<InlineMath math="[0, 2\pi]" /> 上の連続関数 <InlineMath math="g(\theta) = L(e^{i\theta}) - i\theta" /> を考える。指数法則（Theorem 3.1-1 (2)、(3)）より</p>
                        <BlockMath math="e^{g(\theta)} = e^{L(e^{i\theta})}e^{-i\theta} = e^{i\theta}e^{-i\theta} = 1" />
                        <p className="mt-2">なので、Theorem 3.1-2 より各 <InlineMath math="\theta" /> で <InlineMath math="g(\theta) \in 2\pi i\mathbb{Z}" /> である。よって <InlineMath math="k(\theta) = g(\theta)/(2\pi i)" /> は <InlineMath math="[0, 2\pi]" /> 上の整数値の連続関数である。</p>
                        <p className="mt-2"><InlineMath math="k" /> が定数でなければ、ある <InlineMath math="\theta_1, \theta_2" /> で <InlineMath math="k(\theta_1) < k(\theta_2)" /> となり、中間値の定理より <InlineMath math="k" /> は <InlineMath math="k(\theta_1) + 1/2" /> という整数でない値をとるので矛盾する。よって <InlineMath math="k" /> は定数であり、<InlineMath math="g(0) = g(2\pi)" /> である。ところが <InlineMath math="e^{i \cdot 2\pi} = e^0 = 1" /> なので</p>
                        <BlockMath math="g(2\pi) - g(0) = (L(1) - 2\pi i) - L(1) = -2\pi i \neq 0" />
                        <p className="mt-2">となり、矛盾する。したがってそのような <InlineMath math="L" /> は存在しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="\sin z" /> は帯状領域 <InlineMath math="S = \{z \mid -\pi/2 < \mathrm{Re}\, z < \pi/2\}" /> 上で単射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="A, B \in \mathbb{C}" /> について、加法定理（Proposition 3.2-1 (3)）より</p>
                        <BlockMath math="\sin(A + B) - \sin(A - B) = 2\cos A\sin B" />
                        <p className="mt-2">である。<InlineMath math="z, w \in S" /> が <InlineMath math="\sin z = \sin w" /> を満たすとし、<InlineMath math="A = (z + w)/2" />、<InlineMath math="B = (z - w)/2" /> とおくと <InlineMath math="A + B = z" />、<InlineMath math="A - B = w" /> なので、<InlineMath math="\cos A\sin B = 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="\cos A = 0" /> とすると、Proposition 3.2-1 (5) より <InlineMath math="A = \pi/2 + k\pi" />（<InlineMath math="k \in \mathbb{Z}" />）であり、<InlineMath math="\mathrm{Re}\, A = \pi/2 + k\pi" /> である。一方 <InlineMath math="\mathrm{Re}\, z, \mathrm{Re}\, w \in (-\pi/2, \pi/2)" /> より <InlineMath math="\mathrm{Re}\, A \in (-\pi/2, \pi/2)" /> であり、これは <InlineMath math="\pi/2 + k\pi" /> の形の値をとらないので矛盾する。</p>
                        <p className="mt-2">よって <InlineMath math="\sin B = 0" /> であり、Proposition 3.2-1 (5) より <InlineMath math="B = k\pi" /> である。<InlineMath math="\mathrm{Re}\, B = (\mathrm{Re}\, z - \mathrm{Re}\, w)/2 \in (-\pi/2, \pi/2)" /> なので <InlineMath math="k = 0" />、すなわち <InlineMath math="B = 0" /> であり、<InlineMath math="z = w" /> である。したがって <InlineMath math="\sin z" /> は <InlineMath math="S" /> 上で単射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
