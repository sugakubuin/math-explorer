import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_12_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>双曲平行線公理を述べよ。また、上半平面モデルで、直線 <InlineMath math="\ell" /> を虚軸、点を <InlineMath math="P = 2 + i" /> として、<InlineMath math="P" /> を通り <InlineMath math="\ell" /> と交わらない測地線を 2 本挙げ、それらが <InlineMath math="\ell" /> と交わらないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>直線 <InlineMath math="\ell" /> と <InlineMath math="\ell" /> 上にない点 <InlineMath math="P" /> に対し、<InlineMath math="P" /> を通り <InlineMath math="\ell" /> と交わらない直線が少なくとも 2 本存在する、というのが双曲平行線公理である（Axiom 6.1-1）。</p>
                        <p className="mt-4">垂直な半直線 <InlineMath math="\mathrm{Re}\,z = 2" /> は <InlineMath math="P" /> を通り、虚軸 <InlineMath math="\mathrm{Re}\,z = 0" /> と交わらない。</p>
                        <p className="mt-4">中心 <InlineMath math="3" />、半径 <InlineMath math="\sqrt{2}" /> の半円 <InlineMath math="|z - 3| = \sqrt{2}" /> は、<InlineMath math="|2 + i - 3|^2 = 1 + 1 = 2" /> より <InlineMath math="P" /> を通る。実軸との交点は <InlineMath math="3 \pm \sqrt{2}" /> で、どちらも正であるから、半円は虚軸（<InlineMath math="\mathrm{Re}\,z = 0" />）と交わらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>三角形の欠損の定義を述べよ。内角が <InlineMath math="50°, 60°, 40°" /> の三角形 <InlineMath math="ABC" /> の欠損を求めよ。また、辺 <InlineMath math="BC" /> の内点 <InlineMath math="D" /> について <InlineMath math="\delta(ABD) = 12°" /> であるとき、<InlineMath math="\delta(ADC)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>三角形 <InlineMath math="ABC" /> の内角を <InlineMath math="\alpha, \beta, \gamma" /> とするとき、<InlineMath math="\delta(ABC) = 180° - (\alpha + \beta + \gamma)" /> を欠損という（Definition 6.1-2）。</p>
                        <p className="mt-4">与えられた三角形では <InlineMath math="\delta(ABC) = 180° - (50° + 60° + 40°) = 30°" /> である。</p>
                        <p className="mt-4">欠損は加法的で <InlineMath math="\delta(ABC) = \delta(ABD) + \delta(ADC)" /> であるから（Theorem 6.1-1）、<InlineMath math="\delta(ADC) = 30° - 12° = 18°" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>実メビウス変換の定義を述べよ。<InlineMath math="g(z) = \dfrac{2z + 1}{z + 1}" /> が実メビウス変換であることを確かめ、<InlineMath math="g(i)" /> を求めて <InlineMath math="\mathrm{Im}\,g(i) = \dfrac{\mathrm{Im}\,i}{|i + 1|^2}" /> が成り立つことを確かめよ。また、虚軸の像がどのような測地線かを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="ad - bc = 1" /> を満たす実数 <InlineMath math="a, b, c, d" /> による <InlineMath math="z \mapsto \dfrac{az + b}{cz + d}" /> を実メビウス変換という（Definition 6.2-2）。<InlineMath math="g" /> では <InlineMath math="(a, b, c, d) = (2, 1, 1, 1)" /> で、<InlineMath math="ad - bc = 2 - 1 = 1" /> である。</p>
                        <p className="mt-4"><InlineMath math="g(i) = \dfrac{1 + 2i}{1 + i} = \dfrac{(1 + 2i)(1 - i)}{2} = \dfrac{3 + i}{2}" /> であるから、<InlineMath math="\mathrm{Im}\,g(i) = \dfrac{1}{2}" /> で、これは <InlineMath math="\dfrac{1}{|i + 1|^2} = \dfrac{1}{2}" /> に等しい。</p>
                        <p className="mt-4">虚軸は端点 <InlineMath math="0, \infty" /> をもつ測地線で、<InlineMath math="g(0) = 1" />、<InlineMath math="g(\infty) = 2" /> である。したがって（Theorem 6.2-1）、その像は <InlineMath math="1, 2" /> を端点とする測地線、すなわち中心 <InlineMath math="3/2" />、半径 <InlineMath math="1/2" /> の半円である。実際、<InlineMath math="g(i) = (3/2, 1/2)" /> は <InlineMath math="(3/2 - 3/2)^2 + (1/2)^2 = (1/2)^2" /> を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>上半平面モデルの 2 点 <InlineMath math="z = 1 + i" />、<InlineMath math="w = 4 + 5i" /> の双曲距離を求めよ。また、円板モデルの 2 点 <InlineMath math="0" /> と <InlineMath math="3/5" /> の距離を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|z - w|^2 = 9 + 16 = 25" />、<InlineMath math="\mathrm{Im}\,z\,\mathrm{Im}\,w = 5" /> であるから、Theorem 6.3-1 により</p>
                        <BlockMath math="\cosh d = 1 + \frac{25}{2 \cdot 5} = \frac{7}{2}" />
                        <p>である。したがって</p>
                        <BlockMath math="d = \operatorname{arccosh}\frac{7}{2} = \log\frac{7 + 3\sqrt{5}}{2} \approx 1.9248" />
                        <p>である（<InlineMath math="\sqrt{(7/2)^2 - 1} = 3\sqrt{5}/2" />。これは <InlineMath math="2\log\dfrac{3 + \sqrt{5}}{2}" /> に等しい）。</p>
                        <p className="mt-4">円板モデルでは、Proposition 6.3-1 により</p>
                        <BlockMath math="d(0, 3/5) = \log\frac{1 + 3/5}{1 - 3/5} = \log 4 = 2\log 2" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>次の双曲三角形の面積を求めよ。</p>
                    <p className="mt-2">(1) 内角が <InlineMath math="\pi/2, \pi/4, \pi/6" /> の三角形</p>
                    <p>(2) 3 つの内角がすべて <InlineMath math="\pi/n" /> に等しい三角形（<InlineMath math="n \geqq 4" />）。また、<InlineMath math="n = 3" /> のときに、そのような三角形が存在しない理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>面積は <InlineMath math="\pi - (\alpha + \beta + \gamma)" /> である（Theorem 6.3-2）。</p>
                        <p className="mt-4">(1) <InlineMath math="\alpha + \beta + \gamma = \dfrac{\pi}{2} + \dfrac{\pi}{4} + \dfrac{\pi}{6} = \dfrac{11\pi}{12}" /> であるから、面積は <InlineMath math="\pi - \dfrac{11\pi}{12} = \dfrac{\pi}{12}" /> である。</p>
                        <p className="mt-4">(2) 面積は <InlineMath math="\pi - \dfrac{3\pi}{n} = \dfrac{(n - 3)\pi}{n}" /> である。たとえば <InlineMath math="n = 4" /> では <InlineMath math="\pi/4" />、<InlineMath math="n = 6" /> では <InlineMath math="\pi/2" /> である。<InlineMath math="n = 3" /> では面積が <InlineMath math="0" /> になるが、双曲三角形の面積は正であるから（Corollary 6.3-1）、そのような三角形は存在しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>円板モデルの点 <InlineMath math="w = 1/3" /> を、写像 <InlineMath math="\Phi(w) = \dfrac{2w}{1 + |w|^2}" /> でクラインモデルの点に移す。<InlineMath math="\Phi(1/3)" /> を求め、直径上の複比から <InlineMath math="d_K(0, \Phi(1/3))" /> を計算して、円板モデルでの <InlineMath math="d(0, 1/3)" /> に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi(1/3) = \dfrac{2/3}{1 + 1/9} = \dfrac{2/3}{10/9} = \dfrac{3}{5}" /> である。</p>
                        <p className="mt-4">直径の端点を <InlineMath math="A = -1" />、<InlineMath math="B = 1" /> とし、<InlineMath math="P = 0" />、<InlineMath math="Q = 3/5" /> とすると、</p>
                        <BlockMath math="\begin{aligned} (A, B; P, Q) &= \frac{(0 + 1)(\frac{3}{5} - 1)}{(0 - 1)(\frac{3}{5} + 1)} \\ &= \frac{-2/5}{-8/5} \\ &= \frac{1}{4} \end{aligned}" />
                        <p>であるから、<InlineMath math="d_K(0, 3/5) = \dfrac{1}{2}\bigl|\log\dfrac{1}{4}\bigr| = \log 2" /> である（Definition 6.4-1）。</p>
                        <p className="mt-4">一方、円板モデルでは <InlineMath math="d(0, 1/3) = \log\dfrac{1 + 1/3}{1 - 1/3} = \log 2" /> で、2 つの距離は等しい（Proposition 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>辺 <InlineMath math="a = \log 2" />、<InlineMath math="b = \log 3" /> の直角三角形（<InlineMath math="\gamma = 90°" />）について、斜辺 <InlineMath math="c" /> の <InlineMath math="\cosh c" /> を求め、双曲正弦定理を用いて他の 2 つの角 <InlineMath math="\alpha, \beta" /> を求めよ。また、この三角形の面積（ラジアン）を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\cosh a = \dfrac{2 + 1/2}{2} = \dfrac{5}{4}" />、<InlineMath math="\cosh b = \dfrac{3 + 1/3}{2} = \dfrac{5}{3}" /> であるから、双曲ピタゴラスの定理により（Corollary 6.5-1）</p>
                        <BlockMath math="\cosh c = \frac{5}{4} \cdot \frac{5}{3} = \frac{25}{12}" />
                        <p>である。このとき <InlineMath math="\sinh c = \sqrt{\dfrac{625}{144} - 1} = \dfrac{\sqrt{481}}{12}" />、また <InlineMath math="\sinh a = \dfrac{2 - 1/2}{2} = \dfrac{3}{4}" />、<InlineMath math="\sinh b = \dfrac{3 - 1/3}{2} = \dfrac{4}{3}" /> である。</p>
                        <p className="mt-4">双曲正弦定理（Theorem 6.5-2）で <InlineMath math="\sin\gamma = 1" /> より、</p>
                        <BlockMath math="\sin\alpha = \frac{\sinh a}{\sinh c} = \frac{9}{\sqrt{481}}, \qquad \sin\beta = \frac{\sinh b}{\sinh c} = \frac{16}{\sqrt{481}}" />
                        <p>である。したがって <InlineMath math="\alpha \approx 24.23°" />、<InlineMath math="\beta \approx 46.85°" /> である。</p>
                        <p className="mt-4">内角の和は約 <InlineMath math="90° + 24.23° + 46.85° = 161.08°" /> で、欠損は約 <InlineMath math="18.92°" /> である。ラジアンでは面積は <InlineMath math="\pi - \dfrac{\pi}{2} - \alpha - \beta \approx 0.3303" /> である（Theorem 6.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>実数 <InlineMath math="a, b, c, d" />（<InlineMath math="ad - bc = 1" />）に対し <InlineMath math="g(z) = \dfrac{az + b}{cz + d}" /> とおく。<InlineMath math="\mathbb{H}" /> の曲線 <InlineMath math="\gamma" /> について、<InlineMath math="\mathrm{Im}\,g(z) = \dfrac{\mathrm{Im}\,z}{|cz + d|^2}" /> と <InlineMath math="g'(z) = \dfrac{1}{(cz + d)^2}" /> を示し、双曲長が <InlineMath math="L(g \circ \gamma) = L(\gamma)" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>商の微分により</p>
                        <BlockMath math="\begin{aligned} g'(z) &= \frac{a(cz + d) - c(az + b)}{(cz + d)^2} \\ &= \frac{ad - bc}{(cz + d)^2} \\ &= \frac{1}{(cz + d)^2} \end{aligned}" />
                        <p>である。また、</p>
                        <BlockMath math="g(z) = \frac{(az + b)(c\bar{z} + d)}{|cz + d|^2}" />
                        <p>で、分子は <InlineMath math="ac|z|^2 + ad\,z + bc\,\bar{z} + bd" /> である。<InlineMath math="a, b, c, d" /> が実数なので、虚部は <InlineMath math="(ad - bc)\,\mathrm{Im}\,z = \mathrm{Im}\,z" /> となり、<InlineMath math="\mathrm{Im}\,g(z) = \dfrac{\mathrm{Im}\,z}{|cz + d|^2}" /> を得る。</p>
                        <p className="mt-4">曲線 <InlineMath math="\gamma : [0, 1] \to \mathbb{H}" /> に対し、<InlineMath math="(g \circ \gamma)'(t) = g'(\gamma(t))\gamma'(t)" /> であるから</p>
                        <BlockMath math="\begin{aligned} \frac{|(g \circ \gamma)'|}{\mathrm{Im}\,(g \circ \gamma)} &= \frac{|\gamma'|/|c\gamma + d|^2}{\mathrm{Im}\,\gamma/|c\gamma + d|^2} \\ &= \frac{|\gamma'|}{\mathrm{Im}\,\gamma} \end{aligned}" />
                        <p>である。両辺を <InlineMath math="[0, 1]" /> で積分して、<InlineMath math="L(g \circ \gamma) = L(\gamma)" /> を得る（Definition 6.3-1、Theorem 6.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>一辺の長さが <InlineMath math="a" />（<InlineMath math="a > 0" />）の双曲正三角形の内角を <InlineMath math="\alpha" /> とする。<InlineMath math="\cos\alpha = \dfrac{\cosh a}{1 + \cosh a}" /> であることを示し、<InlineMath math="\alpha < \pi/3" /> を導け。</p>
                    <ExerciseSolution>
                        <p>双曲余弦定理（Theorem 6.5-1）で、3 辺をすべて <InlineMath math="a" />、<InlineMath math="\gamma = \alpha" /> とおくと</p>
                        <BlockMath math="\cosh a = \cosh^2 a - \sinh^2 a\cos\alpha" />
                        <p>である。<InlineMath math="\sinh^2 a = \cosh^2 a - 1 = (\cosh a - 1)(\cosh a + 1)" /> を代入して整理すると、</p>
                        <BlockMath math="(\cosh a - 1)(\cosh a + 1)\cos\alpha = \cosh a\,(\cosh a - 1)" />
                        <p>となる。<InlineMath math="a > 0" /> より <InlineMath math="\cosh a > 1" /> であるから、<InlineMath math="\cosh a - 1" /> で割って <InlineMath math="\cos\alpha = \dfrac{\cosh a}{\cosh a + 1}" /> を得る。</p>
                        <p className="mt-4">さらに、</p>
                        <BlockMath math="\cos\alpha = 1 - \frac{1}{1 + \cosh a} > 1 - \frac{1}{2} = \frac{1}{2}" />
                        <p>である（<InlineMath math="1 + \cosh a > 2" />）。<InlineMath math="\cos" /> は <InlineMath math="[0, \pi]" /> で減少するから <InlineMath math="\alpha < \pi/3" /> で、したがって、内角の和 <InlineMath math="3\alpha < \pi" /> は Corollary 6.3-1 と整合する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>円板モデルで、原点から点 <InlineMath math="w" />（<InlineMath math="|w| = r < 1" />）への曲線 <InlineMath math="\gamma : [0, 1] \to \mathbb{D}" /> の双曲長 <InlineMath math="L(\gamma) = \displaystyle\int_0^1 \frac{2|\gamma'(t)|}{1 - |\gamma(t)|^2}\,dt" /> は、<InlineMath math="\log\dfrac{1 + r}{1 - r}" /> 以上であり、線分 <InlineMath math="t \mapsto tw" /> で等号が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\rho(t) = |\gamma(t)|" /> とおく。<InlineMath math="\rho(0) = 0" />、<InlineMath math="\rho(1) = r" /> で、ほとんどすべての <InlineMath math="t" /> で <InlineMath math="|\rho'(t)| \leqq |\gamma'(t)|" /> が成り立つ（<InlineMath math="\gamma \neq 0" /> のとき <InlineMath math="\rho' = \mathrm{Re}(\bar{\gamma}\gamma')/|\gamma|" /> で、コーシー・シュワルツの不等式による）。また <InlineMath math="1 - |\gamma|^2 = 1 - \rho^2 > 0" /> であるから</p>
                        <BlockMath math="L(\gamma) \geqq \int_0^1 \frac{2|\rho'|}{1 - \rho^2}\,dt \geqq \int_0^1 \frac{2\rho'}{1 - \rho^2}\,dt" />
                        <p>である。</p>
                        <p className="mt-4"><InlineMath math="\dfrac{d}{d\rho}\log\dfrac{1 + \rho}{1 - \rho} = \dfrac{1}{1 + \rho} + \dfrac{1}{1 - \rho} = \dfrac{2}{1 - \rho^2}" /> であるから、右辺の積分は</p>
                        <BlockMath math="\Bigl[\log\frac{1 + \rho}{1 - \rho}\Bigr]_{\rho(0)}^{\rho(1)} = \log\frac{1 + r}{1 - r}" />
                        <p>に等しい。よって <InlineMath math="L(\gamma) \geqq \log\dfrac{1 + r}{1 - r}" /> である。</p>
                        <p className="mt-4">線分 <InlineMath math="\gamma(t) = tw" /> では <InlineMath math="|\gamma'| = r" />、<InlineMath math="|\gamma(t)| = tr" /> で、</p>
                        <BlockMath math="L(\gamma) = \int_0^1 \frac{2r}{1 - r^2t^2}\,dt = \log\frac{1 + r}{1 - r}" />
                        <p>となり、等号が成り立つ。したがって <InlineMath math="d(0, w) = \log\dfrac{1 + |w|}{1 - |w|}" /> である（Proposition 6.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
