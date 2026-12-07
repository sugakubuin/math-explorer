import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_14_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>曲面上の曲線 <InlineMath math="\gamma(t) = \sigma(u^1(t), u^2(t))" /> が測地線であることの定義を述べ、局所座標での方程式を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D\gamma'/dt = 0" />、すなわち加速度 <InlineMath math="\gamma''" /> が、各点で接平面に直交するとき、<InlineMath math="\gamma" /> を測地線という（Definition 6.1-1）。局所座標では、</p>
                        <BlockMath math="\ddot u^k + \Gamma^k_{ij}\,\dot u^i\dot u^j = 0 \qquad (k = 1, 2)" />
                        <p>と同値である（Theorem 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>回転面上の弧長パラメータ付き測地線について、クレローの関係式を述べよ。ただし、軸からの距離を <InlineMath math="\rho" />、測地線と緯線の方向のなす角を <InlineMath math="\psi" /> とする。</p>
                    <ExerciseSolution>
                        <p>測地線に沿って、<InlineMath math="\rho\cos\psi" /> は定数である（Theorem 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>曲面が測地的に完備であることの定義と、ホップ＝リノウの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の測地線が、定義域を <InlineMath math="\mathbb{R}" /> 全体に延長できるとき、曲面は測地的に完備であるという（Definition 6.3-1）。ホップ＝リノウの定理（Theorem 6.3-1）は、連結な正則曲面 <InlineMath math="S" /> について、(1) 測地的完備、(2) 内的距離 <InlineMath math="d" /> に関して完備な距離空間、(3) 有界閉集合がコンパクト、が互いに同値であり、これらが成り立つとき、任意の 2 点を結ぶ、長さが <InlineMath math="d" /> に等しい測地線が存在する、と述べる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>球面座標で、緯線 <InlineMath math="\theta = \theta_0" />、<InlineMath math="\varphi = \omega t" />（<InlineMath math="\omega \ne 0" />）が測地線であるための <InlineMath math="\theta_0" /> の条件を、測地線の方程式から求めよ。</p>
                    <ExerciseSolution>
                        <p>測地線の方程式（Example 6.1-3）は、<InlineMath math="\ddot\theta - \sin\theta\cos\theta\,\dot\varphi^2 = 0" /> と <InlineMath math="\ddot\varphi + 2\cot\theta\,\dot\theta\dot\varphi = 0" /> である。<InlineMath math="\theta = \theta_0" />、<InlineMath math="\varphi = \omega t" /> では、<InlineMath math="\dot\theta = \ddot\theta = 0" />、<InlineMath math="\dot\varphi = \omega" />、<InlineMath math="\ddot\varphi = 0" /> で、第 2 式は成り立つ。第 1 式は、</p>
                        <BlockMath math="-\sin\theta_0\cos\theta_0\,\omega^2 = 0" />
                        <p>となり、<InlineMath math="\omega \ne 0" /> であるから <InlineMath math="\sin\theta_0\cos\theta_0 = 0" /> である。<InlineMath math="0 < \theta_0 < \pi" /> では <InlineMath math="\cos\theta_0 = 0" />、すなわち <InlineMath math="\theta_0 = \pi/2" />（赤道）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>半径 <InlineMath math="r" /> の球面上で、赤道上の点から、赤道と角 <InlineMath math="\pi/6" /> をなす方向に出た測地線が、到達する最大の緯度（赤道からの角）を求めよ。</p>
                    <ExerciseSolution>
                        <p>球面では <InlineMath math="\rho = r\sin\theta" /> で、赤道（<InlineMath math="\theta = \pi/2" />）での <InlineMath math="\psi = \pi/6" /> から、クレローの定数は、</p>
                        <BlockMath math="c = r\sin\tfrac{\pi}{2}\cos\tfrac{\pi}{6} = \frac{\sqrt{3}}{2}\,r" />
                        <p>である（Theorem 6.2-1）。到達する最北点では、測地線は緯線に接する（<InlineMath math="\cos\psi = \pm 1" />）ので、<InlineMath math="r\sin\theta_{\min} = c" /> で、<InlineMath math="\sin\theta_{\min} = \sqrt{3}/2" />、すなわち <InlineMath math="\theta_{\min} = \pi/3" /> である。赤道からの角は <InlineMath math="\pi/2 - \pi/3 = \pi/6" /> で、最大の緯度は <InlineMath math="30^\circ" /> である（Corollary 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>円錐 <InlineMath math="\sigma(u, v) = (u\cos v,\ u\sin v,\ u)" /> 上の 2 点 <InlineMath math="A = \sigma(1, \sqrt{2}\pi/6)" /> と <InlineMath math="B = \sigma(2, \sqrt{2}\pi/2)" /> を結ぶ測地線のうち、平面に展開したとき線分になるものの長さを求めよ（問題 3.6 の局所等長写像を用いてよい）。</p>
                    <ExerciseSolution>
                        <p>問題 3.6 の等長写像 <InlineMath math="f" /> は、円錐を平面の扇形に写す。この写像 <InlineMath math="\sigma_1 \mapsto \sigma_2" /> のもとで、平面の直線は測地線で、Proposition 6.1-2 により、その逆像は円錐の測地線である。<InlineMath math="A, B" /> は、平面上で、極座標で <InlineMath math="(\sqrt{2}, \pi/6)" /> と <InlineMath math="(2\sqrt{2}, \pi/2)" /> の点 <InlineMath math="A', B'" /> に写される（<InlineMath math="\sigma_2" /> の半径は <InlineMath math="\sqrt{2}u" />、角は <InlineMath math="v/\sqrt{2}" />）。余弦定理により、</p>
                        <BlockMath math="|A'B'|^2 = 2 + 8 - 2\cdot\sqrt{2}\cdot 2\sqrt{2}\cos\tfrac{\pi}{3} = 6" />
                        <p>である。等長写像は、曲線の長さを保つ（Proposition 3.3-1）ので、線分 <InlineMath math="A'B'" /> に対応する測地線の長さは <InlineMath math="\sqrt{6}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>平面内の開円板 <InlineMath math="D = \{(x, y) : x^2 + y^2 < 1\}" /> は、測地的に完備でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> は平面の開集合であるから、その測地線は、平面の測地線、すなわち等速直線運動である（Example 6.1-1）。<InlineMath math="\gamma(t) = (t, 0)" />（<InlineMath math="-1 < t < 1" />）は <InlineMath math="D" /> の測地線である。これが、<InlineMath math="\mathbb{R}" /> 全体に延長できたとする。延長も測地線で、測地線の一意性（Theorem 6.1-2）により、<InlineMath math="\gamma(t) = (t, 0)" /> と一致するが、<InlineMath math="\gamma(1) = (1, 0) \notin D" /> で矛盾する。したがって、<InlineMath math="D" /> は完備でない（Definition 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>曲面 <InlineMath math="S" /> 上の測地線 <InlineMath math="\gamma" /> が、ある平面 <InlineMath math="\Pi" /> に含まれ、<InlineMath math="\gamma'' \ne 0" /> であるとする。このとき、<InlineMath math="\gamma" /> の各点で、<InlineMath math="S" /> の単位法ベクトル <InlineMath math="N" /> は、<InlineMath math="\Pi" /> と平行であること（<InlineMath math="N" /> が <InlineMath math="\Pi" /> の方向ベクトルの張る平面に属すること）を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Pi" /> の方向ベクトルの張る平面を <InlineMath math="V" /> とする。<InlineMath math="\gamma" /> が <InlineMath math="\Pi" /> 内の曲線であるから、<InlineMath math="\gamma'(t), \gamma''(t) \in V" /> である。</p>
                        <p className="mt-4"><InlineMath math="\gamma" /> は測地線であるから、<InlineMath math="\gamma''(t)" /> は <InlineMath math="T_{\gamma(t)}S" /> に直交し、<InlineMath math="N" /> に平行である（Definition 6.1-1）。<InlineMath math="\gamma'' \ne 0" /> であるから、<InlineMath math="N = \pm\gamma''/|\gamma''|" /> と書ける。<InlineMath math="\gamma'' \in V" /> であるから、<InlineMath math="N \in V" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>回転面 <InlineMath math="\sigma(u, v) = (h(u)\cos v,\ h(u)\sin v,\ k(u))" />（<InlineMath math="h > 0" />、<InlineMath math="h'^2 + k'^2 = 1" />）について、次を証明せよ。</p>
                    <p>(1) 弧長パラメータ付き測地線で、クレローの定数が <InlineMath math="c = 0" /> のものは、子午線である。</p>
                    <p>(2) <InlineMath math="h'(u_0) = 0" /> を満たす <InlineMath math="u_0" /> に対し、緯線 <InlineMath math="u = u_0" /> に接する測地線は、その緯線自身である。</p>
                    <ExerciseSolution>
                        <p>(1) Theorem 6.2-1 の証明により、<InlineMath math="h^2\dot v = c" /> である。<InlineMath math="c = 0" /> のとき、<InlineMath math="h > 0" /> から <InlineMath math="\dot v = 0" /> で、<InlineMath math="v" /> は定数である。したがって、測地線は <InlineMath math="v = v_0" />、すなわち子午線である。</p>
                        <p className="mt-4">(2) Proposition 6.2-2 により、<InlineMath math="h'(u_0) = 0" /> のとき、緯線 <InlineMath math="u = u_0" />（等速のパラメータ <InlineMath math="v = t/h(u_0)" />、弧長パラメータ）は測地線である。点 <InlineMath math="p" /> でこの緯線に接する測地線は、<InlineMath math="p" /> で同じ位置・同じ速度ベクトルをもつから、Theorem 6.1-2 の一意性により、緯線自身と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>正則曲面 <InlineMath math="S_1, S_2" /> の間に、全単射の等長写像 <InlineMath math="f: S_1 \to S_2" />（逆写像も等長写像）が存在し、<InlineMath math="S_1" /> が測地的に完備であるとする。このとき、<InlineMath math="S_2" /> も測地的に完備であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma: (a, b) \to S_2" /> を、<InlineMath math="S_2" /> の測地線とする。<InlineMath math="f^{-1}: S_2 \to S_1" /> は等長写像であるから、Proposition 6.1-2 により、<InlineMath math="c = f^{-1} \circ \gamma" /> は <InlineMath math="S_1" /> の測地線である。<InlineMath math="S_1" /> は完備であるから、<InlineMath math="c" /> は、測地線として、<InlineMath math="\mathbb{R}" /> 全体に延長できる。これを <InlineMath math="\tilde c: \mathbb{R} \to S_1" /> とする。</p>
                        <p className="mt-4">もう一度 Proposition 6.1-2 を <InlineMath math="f" /> に適用すると、<InlineMath math="f \circ \tilde c" /> は <InlineMath math="S_2" /> の測地線である。<InlineMath math="(a, b)" /> 上では <InlineMath math="f \circ \tilde c = f \circ c = \gamma" /> であるから、<InlineMath math="f \circ \tilde c" /> は <InlineMath math="\gamma" /> を <InlineMath math="\mathbb{R}" /> 全体に延長する測地線である。<InlineMath math="\gamma" /> は任意であるから、<InlineMath math="S_2" /> は完備である（Definition 6.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
