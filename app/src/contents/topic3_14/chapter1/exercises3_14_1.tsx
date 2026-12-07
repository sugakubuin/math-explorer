import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_14_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>空間曲線が正則であることの定義と、弧長パラメータの定義を述べよ。また、曲線 <InlineMath math="\alpha(t) = (t^2, t^3, 0)" /> が正則でない点を求めよ。</p>
                    <ExerciseSolution>
                        <p>区間 <InlineMath math="I" /> 上の <InlineMath math="C^\infty" /> 級曲線 <InlineMath math="\alpha: I \to \mathbb{R}^3" /> が<b>正則</b>であるとは、すべての <InlineMath math="t \in I" /> で <InlineMath math="\alpha'(t) \ne 0" /> が成り立つことである（Definition 1.1-1）。また、すべての <InlineMath math="s" /> で <InlineMath math="|\alpha'(s)| = 1" /> となるパラメータ <InlineMath math="s" /> を、<b>弧長パラメータ</b>という（Definition 1.1-3、Theorem 1.1-1）。</p>
                        <p className="mt-4"><InlineMath math="\alpha'(t) = (2t, 3t^2, 0)" /> であり、<InlineMath math="\alpha'(t) = 0" /> となるのは <InlineMath math="t = 0" /> のときだけである。したがって、<InlineMath math="\alpha" /> は <InlineMath math="t = 0" /> で正則でない（原点にある尖点である）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>弧長パラメータ付きの曲線 <InlineMath math="\alpha(s)" />（曲率が正）について、曲率 <InlineMath math="\kappa" />、主法線ベクトル <InlineMath math="N" />、従法線ベクトル <InlineMath math="B" />、捩率 <InlineMath math="\tau" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>単位接ベクトルを <InlineMath math="T = \alpha'" /> とする。<InlineMath math="\kappa = |T'|" />（Definition 1.2-1）、<InlineMath math="N = T'/\kappa" />（Definition 1.2-2）である。さらに、<InlineMath math="B = T \times N" />（Definition 1.3-1）で、<InlineMath math="B' = -\tau N" /> を満たす実数値関数 <InlineMath math="\tau" /> を捩率という（Definition 1.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>区間上の滑らかな関数 <InlineMath math="\kappa(s) > 0" /> と <InlineMath math="\tau(s)" /> が与えられたとき、これらを曲率・捩率にもつ弧長パラメータ付き曲線について、何がいえるか。曲線の基本定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>曲率が <InlineMath math="\kappa" />、捩率が <InlineMath math="\tau" /> である弧長パラメータ付き曲線 <InlineMath math="\alpha: I \to \mathbb{R}^3" /> が存在し、剛体運動 <InlineMath math="x \mapsto Ax + v" />（<InlineMath math="A \in SO(3)" />）を除いて一意である。すなわち、そのような 2 つの曲線 <InlineMath math="\alpha, \beta" /> に対し、剛体運動 <InlineMath math="\Phi" /> で <InlineMath math="\beta = \Phi \circ \alpha" /> となるものが存在する（Theorem 1.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>曲線 <InlineMath math="\alpha(t) = (e^t\cos t,\ e^t\sin t,\ 0)" /> を考える。<InlineMath math="t = 0" /> からの弧長 <InlineMath math="s(t)" /> を求め、<InlineMath math="\alpha" /> を弧長パラメータ <InlineMath math="s" /> で表したとき、<InlineMath math="t" /> を <InlineMath math="s" /> の式で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha'(t) = e^t(\cos t - \sin t,\ \sin t + \cos t,\ 0)" /> であるから、</p>
                        <BlockMath math="|\alpha'(t)|^2 = e^{2t}\bigl((\cos t - \sin t)^2 + (\sin t + \cos t)^2\bigr) = 2e^{2t}" />
                        <p>で、<InlineMath math="|\alpha'(t)| = \sqrt{2}\,e^t > 0" /> である。よって <InlineMath math="\alpha" /> は正則で、弧長は（Definition 1.1-3）</p>
                        <BlockMath math="s(t) = \int_0^t\sqrt{2}\,e^u\,du = \sqrt{2}\,(e^t - 1)" />
                        <p>である。これを <InlineMath math="t" /> について解くと、<InlineMath math="e^t = 1 + s/\sqrt{2}" /> で、<InlineMath math="t = \log\bigl(1 + s/\sqrt{2}\bigr)" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>常螺旋 <InlineMath math="\alpha(t) = (3\cos t,\ 3\sin t,\ 4t)" /> の曲率 <InlineMath math="\kappa" /> と捩率 <InlineMath math="\tau" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha' = (-3\sin t,\ 3\cos t,\ 4)" />、<InlineMath math="\alpha'' = (-3\cos t,\ -3\sin t,\ 0)" />、<InlineMath math="\alpha''' = (3\sin t,\ -3\cos t,\ 0)" /> である。外積を計算すると、</p>
                        <BlockMath math="\alpha' \times \alpha'' = (12\sin t,\ -12\cos t,\ 9)" />
                        <p>で、<InlineMath math="|\alpha' \times \alpha''| = \sqrt{144 + 81} = 15" />、<InlineMath math="|\alpha'| = 5" /> である。Theorem 1.2-1 より、</p>
                        <BlockMath math="\kappa = \frac{|\alpha' \times \alpha''|}{|\alpha'|^3} = \frac{15}{125} = \frac{3}{25}" />
                        <p>を得る。また、<InlineMath math="\langle \alpha' \times \alpha'', \alpha''' \rangle = 36\sin^2 t + 36\cos^2 t = 36" /> であるから、Proposition 1.3-3 を一般のパラメータに適用した式 <InlineMath math="\tau = \langle \alpha' \times \alpha'', \alpha''' \rangle/|\alpha' \times \alpha''|^2" /> により、</p>
                        <BlockMath math="\tau = \frac{36}{225} = \frac{4}{25}" />
                        <p>である。これは、Example 1.2-2 と Example 1.3-2 の値 <InlineMath math="a/c^2,\ b/c^2" />（<InlineMath math="a = 3, b = 4, c = 5" />）に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>曲線 <InlineMath math="\alpha(t) = (t,\ t^2,\ t^3)" /> の、<InlineMath math="t = 0" /> における曲率と捩率を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha' = (1, 2t, 3t^2)" />、<InlineMath math="\alpha'' = (0, 2, 6t)" />、<InlineMath math="\alpha''' = (0, 0, 6)" /> である。外積は <InlineMath math="\alpha' \times \alpha'' = (6t^2,\ -6t,\ 2)" /> で、<InlineMath math="t = 0" /> では <InlineMath math="\alpha' = (1, 0, 0)" />、<InlineMath math="\alpha' \times \alpha'' = (0, 0, 2)" /> である。</p>
                        <BlockMath math="\kappa(0) = \frac{|(0, 0, 2)|}{|(1, 0, 0)|^3} = 2" />
                        <p>また、<InlineMath math="\langle \alpha' \times \alpha'', \alpha''' \rangle = 12" /> であるから、</p>
                        <BlockMath math="\tau(0) = \frac{12}{|\alpha' \times \alpha''|^2} = \frac{12}{4} = 3" />
                        <p>である（Theorem 1.2-1、Proposition 1.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>曲線 <InlineMath math="\alpha(t) = (\cos t,\ \sin t,\ \cos t)" /> の捩率が <InlineMath math="0" /> であることを示し、<InlineMath math="\alpha" /> が含まれる平面を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha' = (-\sin t, \cos t, -\sin t)" />、<InlineMath math="\alpha'' = (-\cos t, -\sin t, -\cos t)" />、<InlineMath math="\alpha''' = (\sin t, -\cos t, \sin t) = -\alpha'" /> である。<InlineMath math="\alpha' \times \alpha'' \ne 0" />（<InlineMath math="\alpha', \alpha''" /> は 1 次独立）であるから、曲率は正で、</p>
                        <BlockMath math="\langle \alpha' \times \alpha'', \alpha''' \rangle = -\langle \alpha' \times \alpha'', \alpha' \rangle = 0" />
                        <p>より、<InlineMath math="\tau = 0" /> である（Proposition 1.3-3）。Proposition 1.3-4 により、<InlineMath math="\alpha" /> は平面曲線で、成分を見ると、すべての点で <InlineMath math="x = z" /> が成り立つ。したがって、含まれる平面は <InlineMath math="x = z" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="1" number={8}>
                    <p>単純閉曲線とは限らない平面閉曲線 <InlineMath math="\alpha(t) = (\cos 3t, \sin 3t)" />（<InlineMath math="0 \leq t \leq 2\pi" />）の回転指数と全曲率を求めよ。</p>
                    <ExerciseSolution>
                        <p>曲線は単位円を反時計回りに3周する。単位接ベクトルの角度は <InlineMath math="\theta = 3t + \pi/2" /> なので、1周期で <InlineMath math="6\pi" /> 増える。Definition 1.6-1 より回転指数は <InlineMath math="3" /> である。</p>
                        <p><InlineMath math="\kappa_s > 0" /> なので、全曲率は <InlineMath math="\int \kappa\, ds = 6\pi" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={9}>
                    <p>弧長パラメータ付きの曲線 <InlineMath math="\alpha(s)" /> の曲率が正の定数 <InlineMath math="k" />、捩率が <InlineMath math="0" /> であるとき、<InlineMath math="\alpha" /> は、半径 <InlineMath math="1/k" /> の円周に含まれることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c(s) = \alpha(s) + \dfrac{1}{k}N(s)" /> とおく。フルネ＝セレの公式（Theorem 1.4-1）により、<InlineMath math="T' = kN" />、<InlineMath math="N' = -kT + \tau B = -kT" /> であるから、</p>
                        <BlockMath math="c' = T + \frac{1}{k}N' = T - T = 0" />
                        <p>である。したがって <InlineMath math="c" /> は定ベクトルで、</p>
                        <BlockMath math="|\alpha(s) - c| = \frac{1}{k}|N(s)| = \frac{1}{k}" />
                        <p>が成り立つ。すなわち <InlineMath math="\alpha" /> は、中心 <InlineMath math="c" />、半径 <InlineMath math="1/k" /> の球面に含まれる。さらに、<InlineMath math="\tau = 0" /> より Proposition 1.3-4 から <InlineMath math="\alpha" /> は、ある平面に含まれる。また、<InlineMath math="\langle \alpha - c, B \rangle = \langle -N/k, B \rangle = 0" /> で <InlineMath math="B" /> は定ベクトルであるから、その平面は <InlineMath math="c" /> を通る。球面と、中心を通る平面の交わりは、半径 <InlineMath math="1/k" /> の円周である。したがって <InlineMath math="\alpha" /> は、この円周に含まれる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>弧長パラメータ付きの曲線 <InlineMath math="\alpha(s)" />（<InlineMath math="\kappa > 0" />）について、次の等式を証明せよ。</p>
                    <BlockMath math="|\alpha'''|^2 = \kappa'^2 + \kappa^2(\kappa^2 + \tau^2)" />
                    <ExerciseSolution>
                        <p>フルネ＝セレの公式（Theorem 1.4-1）により、<InlineMath math="\alpha'' = T' = \kappa N" /> で、</p>
                        <BlockMath math="\alpha''' = \kappa' N + \kappa N' = -\kappa^2 T + \kappa' N + \kappa\tau B" />
                        <p>である。<InlineMath math="\{T, N, B\}" /> は正規直交基底（Proposition 1.3-1）であるから、</p>
                        <BlockMath math="|\alpha'''|^2 = \kappa^4 + \kappa'^2 + \kappa^2\tau^2 = \kappa'^2 + \kappa^2(\kappa^2 + \tau^2)" />
                        <p>を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={11}>
                    <p>弧長パラメータ付きの曲線 <InlineMath math="\alpha(s)" /> の曲率 <InlineMath math="\kappa > 0" /> と捩率 <InlineMath math="\tau" /> がともに定数であるとき、<InlineMath math="\omega = \tau T + \kappa B" /> は定ベクトルで、接ベクトル <InlineMath math="T" /> は <InlineMath math="\omega" /> と一定の角をなすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>フルネ＝セレの公式（Theorem 1.4-1）により、<InlineMath math="T' = \kappa N" />、<InlineMath math="B' = -\tau N" /> であるから、<InlineMath math="\kappa, \tau" /> が定数のとき、</p>
                        <BlockMath math="\omega' = \tau T' + \kappa B' = \tau\kappa N - \kappa\tau N = 0" />
                        <p>である。よって <InlineMath math="\omega" /> は定ベクトルである。また <InlineMath math="\{T, N, B\}" /> が正規直交であるから、<InlineMath math="|\omega|^2 = \tau^2 + \kappa^2 > 0" /> で、</p>
                        <BlockMath math="\langle T, \omega \rangle = \tau" />
                        <p>は定数である。<InlineMath math="T" /> と <InlineMath math="\omega" /> のなす角 <InlineMath math="\theta" /> は、<InlineMath math="\cos\theta = \tau/\sqrt{\kappa^2 + \tau^2}" /> を満たし、一定である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="1" number={12}>
                    <p>空間の正則な閉曲線の曲率が、いたるところ <InlineMath math="\kappa \leq 1/R" />（<InlineMath math="R > 0" />）を満たすならば、曲線の長さは <InlineMath math="2\pi R" /> 以上であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>フェンヒェルの定理（Theorem 1.6-2）より <InlineMath math="\displaystyle \int_0^L \kappa\, ds \geq 2\pi" /> である。仮定 <InlineMath math="\kappa \leq 1/R" /> を使うと、次が成り立つ。</p>
                        <BlockMath math="2\pi \leq \int_0^L \kappa\, ds \leq \frac{L}{R}" />
                        <p>よって <InlineMath math="L \geq 2\pi R" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
