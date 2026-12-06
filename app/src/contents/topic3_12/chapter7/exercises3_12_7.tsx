import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_12_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>単位球面上の点 <InlineMath math="p = (1, 0, 0)" />、<InlineMath math="q = \left(-\dfrac{1}{2}, \dfrac{\sqrt{3}}{2}, 0\right)" /> について、球面距離 <InlineMath math="d(p, q)" /> と、楕円平面での距離 <InlineMath math="d([p], [q])" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p \cdot q = -\dfrac{1}{2}" /> であるから、球面距離は <InlineMath math="d(p, q) = \arccos\left(-\dfrac{1}{2}\right) = \dfrac{2\pi}{3}" /> である（Definition 7.1-1）。</p>
                        <p className="mt-4">楕円平面では <InlineMath math="d([p], [q]) = \arccos|p \cdot q| = \arccos\dfrac{1}{2} = \dfrac{\pi}{3}" /> である（Definition 7.2-1）。これは <InlineMath math="p" /> と <InlineMath math="-q" /> の球面距離に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>内角が <InlineMath math="80°, 70°, 60°" /> の球面三角形の面積を、単位球面で求めよ。また、その面積は球面全体の何分の 1 か答えよ。</p>
                    <ExerciseSolution>
                        <p>内角の和は <InlineMath math="210°" /> で、<InlineMath math="\pi" /> を超える分は <InlineMath math="30° = \dfrac{\pi}{6}" /> である。ジラールの定理（Theorem 7.1-3）により、面積は <InlineMath math="\dfrac{\pi}{6}" /> である。</p>
                        <p className="mt-4">球面全体の面積は <InlineMath math="4\pi" /> であるから、比は <InlineMath math="\dfrac{\pi/6}{4\pi} = \dfrac{1}{24}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>球面三角形で <InlineMath math="a = \dfrac{\pi}{3}" />、<InlineMath math="b = \dfrac{\pi}{2}" />、<InlineMath math="\gamma = \dfrac{\pi}{3}" /> のとき、辺 <InlineMath math="c" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>球面余弦定理（Theorem 7.1-1）により、<InlineMath math="\cos b = 0" />、<InlineMath math="\sin b = 1" /> であるから</p>
                        <BlockMath math="\cos c = 0 + \frac{\sqrt{3}}{2} \cdot 1 \cdot \frac{1}{2} = \frac{\sqrt{3}}{4}" />
                        <p>である。したがって <InlineMath math="c = \arccos\dfrac{\sqrt{3}}{4} \approx 1.123" />（約 <InlineMath math="64.3°" />）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>球面三角形で <InlineMath math="a = \dfrac{\pi}{2}" />、<InlineMath math="b = \dfrac{\pi}{3}" />、<InlineMath math="\gamma = \dfrac{\pi}{2}" /> のとき、<InlineMath math="c, \alpha, \beta" /> を求め、面積を求めよ。</p>
                    <ExerciseSolution>
                        <p>球面余弦定理（Theorem 7.1-1）により <InlineMath math="\cos c = \cos a\cos b + \sin a\sin b\cos\gamma = 0" /> であるから、<InlineMath math="c = \dfrac{\pi}{2}" /> である。</p>
                        <p className="mt-4">球面正弦定理（Theorem 7.1-2）により <InlineMath math="\sin\alpha = \dfrac{\sin a\sin\gamma}{\sin c} = 1" /> で、<InlineMath math="\alpha = \dfrac{\pi}{2}" /> である。</p>
                        <p className="mt-4">角 <InlineMath math="\beta" /> には、余弦定理を <InlineMath math="b" /> について用いる。</p>
                        <BlockMath math="\cos b = \cos a\cos c + \sin a\sin c\cos\beta" />
                        <p>より、<InlineMath math="\dfrac{1}{2} = \cos\beta" /> で、<InlineMath math="\beta = \dfrac{\pi}{3}" /> である。</p>
                        <p className="mt-4">面積は <InlineMath math="\dfrac{\pi}{2} + \dfrac{\pi}{2} + \dfrac{\pi}{3} - \pi = \dfrac{\pi}{3}" /> である（Theorem 7.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>楕円平面の 2 点 <InlineMath math="[p]" />、<InlineMath math="[q]" /> を、<InlineMath math="p = \dfrac{1}{3}(1, 2, 2)" />、<InlineMath math="q = \dfrac{1}{7}(2, 3, 6)" /> とする。</p>
                    <p className="mt-2">(1) <InlineMath math="d([p], [q])" /> を求めよ。</p>
                    <p>(2) <InlineMath math="[p]" /> の極線上の点 <InlineMath math="[r]" /> を 1 つ挙げ、<InlineMath math="d([p], [r]) = \pi/2" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|p| = |q| = 1" /> で、<InlineMath math="p \cdot q = \dfrac{2 + 6 + 12}{21} = \dfrac{20}{21}" /> である。したがって、<InlineMath math="d([p], [q]) = \arccos\dfrac{20}{21} \approx 0.310" /> である（Definition 7.2-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="r = \dfrac{1}{\sqrt{5}}(2, -1, 0)" /> とおくと <InlineMath math="|r| = 1" />、<InlineMath math="p \cdot r = \dfrac{2 - 2 + 0}{3\sqrt{5}} = 0" /> で、<InlineMath math="[r]" /> は <InlineMath math="[p]" /> の極線上にある。このとき <InlineMath math="d([p], [r]) = \arccos 0 = \dfrac{\pi}{2}" /> である（Example 7.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>次の量や性質は、変換群 <InlineMath math="E(2)" />、<InlineMath math="\mathrm{Sim}(2)" />、<InlineMath math="\mathrm{Aff}(2)" />、<InlineMath math="PGL_3(\mathbb{R})" /> のうち、どれの不変量か答えよ。それぞれについて、不変量でない群があれば、その理由となる例を 1 つ挙げよ。</p>
                    <p className="mt-2">(1) 2 点間の距離　(2) 2 直線のなす角　(3) 2 直線が平行であること　(4) 共線 3 点の複比</p>
                    <ExerciseSolution>
                        <p>(1) 距離は <InlineMath math="E(2)" /> の不変量だけである。<InlineMath math="\mathrm{Sim}(2)" /> の元 <InlineMath math="(x, y) \mapsto (2x, 2y)" /> は、距離を 2 倍にする。</p>
                        <p className="mt-4">(2) 角は <InlineMath math="E(2)" /> と <InlineMath math="\mathrm{Sim}(2)" /> の不変量である。<InlineMath math="\mathrm{Aff}(2)" /> の元 <InlineMath math="(x, y) \mapsto (2x, y)" /> は、直線 <InlineMath math="y = x" /> と <InlineMath math="y = -x" />（直交する）を、傾き <InlineMath math="1/2" /> と <InlineMath math="-1/2" /> の直線に移し、これらは直交しない。</p>
                        <p className="mt-4">(3) 平行性は <InlineMath math="E(2)" />、<InlineMath math="\mathrm{Sim}(2)" />、<InlineMath math="\mathrm{Aff}(2)" /> の不変量である（Proposition 7.3-2）。<InlineMath math="PGL_3(\mathbb{R})" /> の元 <InlineMath math="[x : y : z] \mapsto [x : y : x + z]" /> は、平行な直線 <InlineMath math="y = 0" /> と <InlineMath math="y = z" />（<InlineMath math="[1 : 0 : 0]" /> で交わる）を、点 <InlineMath math="[1 : 0 : 1]" /> で交わる 2 直線に移す。この点は平面内にあるから、像は平行でない。</p>
                        <p className="mt-4">(4) 複比は 4 つの群すべての不変量である（Proposition 7.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>地球を半径 <InlineMath math="R = 6371" /> km の球面とみなす。</p>
                    <p className="mt-2">(1) 中心から測地距離 <InlineMath math="r = 1000" /> km の測地円の周長を求め、ユークリッド平面の円の周長 <InlineMath math="2\pi r" /> との差を答えよ。</p>
                    <p>(2) 面積 <InlineMath math="S = 10^6\ \mathrm{km}^2" /> の測地三角形の内角の和は、<InlineMath math="\pi" /> を何度超えるか答えよ。</p>
                    <ExerciseSolution>
                        <p>(1) 半径 <InlineMath math="R" /> の球面では、周長は <InlineMath math="2\pi R\sin\dfrac{r}{R}" /> である（Proposition 7.4-1 を、長さを <InlineMath math="R" /> 倍して用いる）。</p>
                        <BlockMath math="2\pi \cdot 6371 \cdot \sin\frac{1000}{6371} \approx 6257.4 \text{ km}" />
                        <p>一方、<InlineMath math="2\pi \cdot 1000 \approx 6283.2" /> km であるから、差は約 <InlineMath math="25.8" /> km である。</p>
                        <p className="mt-4">(2) 曲率は <InlineMath math="K = 1/R^2" /> であるから、Theorem 7.4-2 により</p>
                        <BlockMath math="\alpha + \beta + \gamma - \pi = KS = \frac{10^6}{6371^2} \approx 0.02464" />
                        <p>である。これは約 <InlineMath math="1.41°" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>単位球面 <InlineMath math="S^2" /> 上で、2 つの半大円（同じ 2 つの対蹠点を結ぶもの）に囲まれ、二面角が <InlineMath math="\alpha" />（<InlineMath math="0 < \alpha \leqq 2\pi" />）の領域（二角形）の面積は <InlineMath math="2\alpha" /> であることを証明せよ。ただし、面積は加法的で、<InlineMath math="O(3)" /> の作用で変わらず、領域が大きいほど大きいものとしてよい。</p>
                    <ExerciseSolution>
                        <p>2 つの対蹠点を結ぶ軸のまわりの回転で、二面角 <InlineMath math="\alpha" /> の二角形の面積を <InlineMath math="A(\alpha)" /> とおく。回転は面積を変えないので、<InlineMath math="A(\alpha)" /> は二角形の位置によらない。</p>
                        <p className="mt-4"><InlineMath math="\alpha, \beta > 0" />（<InlineMath math="\alpha + \beta \leqq 2\pi" />）に対し、二面角 <InlineMath math="\alpha" /> の二角形に、境界を共有する二面角 <InlineMath math="\beta" /> の二角形を並べると、二面角 <InlineMath math="\alpha + \beta" /> の二角形になる。共有する部分は半大円だけで面積は 0 であるから、</p>
                        <BlockMath math="A(\alpha + \beta) = A(\alpha) + A(\beta)" />
                        <p>が成り立つ。さらに <InlineMath math="A" /> は増加関数である。加法的な増加関数は <InlineMath math="A(\alpha) = c\alpha" /> の形である（有理数倍で <InlineMath math="A(m\alpha/n) = (m/n)A(\alpha)" /> が成り立ち、単調性によって実数に拡張される）。</p>
                        <p className="mt-4"><InlineMath math="\alpha = 2\pi" /> では二角形は球面全体で、<InlineMath math="A(2\pi) = 4\pi" /> である。よって <InlineMath math="c = 2" /> で、<InlineMath math="A(\alpha) = 2\alpha" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="A \in O(3)" /> が、楕円平面のすべての点を固定する、すなわちすべての単位ベクトル <InlineMath math="p" /> について <InlineMath math="[Ap] = [p]" /> を満たすならば、<InlineMath math="A = \pm I" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>仮定により、すべての単位ベクトル <InlineMath math="p" /> について <InlineMath math="Ap = \pm p" /> である。したがって、すべての零でないベクトルは <InlineMath math="A" /> の固有ベクトルである。</p>
                        <p className="mt-4">標準基底を <InlineMath math="e_1, e_2, e_3" /> とし、<InlineMath math="Ae_i = \lambda_i e_i" />（<InlineMath math="\lambda_i = \pm 1" />）とおく。<InlineMath math="i \neq j" /> について <InlineMath math="e_i + e_j" /> も固有ベクトルで、固有値を <InlineMath math="\mu" /> とすると</p>
                        <BlockMath math="A(e_i + e_j) = \lambda_i e_i + \lambda_j e_j = \mu(e_i + e_j)" />
                        <p>である。<InlineMath math="e_i, e_j" /> は一次独立であるから、<InlineMath math="\lambda_i = \mu = \lambda_j" /> を得る。したがって <InlineMath math="\lambda_1 = \lambda_2 = \lambda_3 = \lambda" /> で、<InlineMath math="A = \lambda I" />（<InlineMath math="\lambda = \pm 1" />）である。これは、Proposition 7.2-3 の作用の核が <InlineMath math="\{\pm I\}" /> であることの証明である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>辺 <InlineMath math="a, b" /> と挟角 <InlineMath math="\gamma" /> を固定し、半径 <InlineMath math="R" /> の球面で第三辺 <InlineMath math="c = c(R)" /> を考える。<InlineMath math="R \to \infty" /> のとき、<InlineMath math="c(R)^2 \to a^2 + b^2 - 2ab\cos\gamma" /> であることを証明せよ（Theorem 7.4-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon = 1/R" /> とおく。<InlineMath math="c(R)" /> は有界であり（球面距離の三角不等式により <InlineMath math="c \leqq a + b" />、Corollary 7.1-1）、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="\varepsilon c \to 0" /> である。したがって、<InlineMath math="\cos x = 1 - \dfrac{x^2}{2} + O(x^4)" />、<InlineMath math="\sin x = x + O(x^3)" /> を、<InlineMath math="x = \varepsilon a, \varepsilon b, \varepsilon c" /> で用いることができる。</p>
                        <p className="mt-4">Theorem 7.4-1 の球面の式に代入すると、左辺は <InlineMath math="1 - \dfrac{\varepsilon^2c^2}{2} + O(\varepsilon^4)" /> である。右辺は</p>
                        <BlockMath math="\left(1 - \frac{\varepsilon^2a^2}{2}\right)\left(1 - \frac{\varepsilon^2b^2}{2}\right) + \varepsilon^2 ab\cos\gamma + O(\varepsilon^4)" />
                        <p>で、これは <InlineMath math="1 - \dfrac{\varepsilon^2(a^2 + b^2)}{2} + \varepsilon^2ab\cos\gamma + O(\varepsilon^4)" /> に等しい。</p>
                        <p className="mt-4">両辺から 1 を引き、<InlineMath math="-\dfrac{\varepsilon^2}{2}" /> で割ると、</p>
                        <BlockMath math="c^2 = a^2 + b^2 - 2ab\cos\gamma + O(\varepsilon^2)" />
                        <p>を得る。<InlineMath math="\varepsilon \to 0" /> として、主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
