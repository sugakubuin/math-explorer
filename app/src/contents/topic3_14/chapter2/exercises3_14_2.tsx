import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_14_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>曲面片 <InlineMath math="\sigma(u, v)" /> が正則であることの定義を述べ、それと同値な 2 つの条件を挙げよ。</p>
                    <ExerciseSolution>
                        <p>曲面片 <InlineMath math="\sigma: U \to \mathbb{R}^3" /> が点 <InlineMath math="(u, v)" /> で<b>正則</b>であるとは、<InlineMath math="\sigma_u \times \sigma_v \ne 0" /> が成り立つことである（Definition 2.1-2）。これは、<InlineMath math="\sigma_u, \sigma_v" /> が 1 次独立であること、および、ヤコビ行列 <InlineMath math="D\sigma = (\sigma_u\ \sigma_v)" /> の階数が <InlineMath math="2" /> であることと同値である（Proposition 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>正則曲面 <InlineMath math="S" /> の点 <InlineMath math="p" /> における接平面 <InlineMath math="T_pS" /> と、局所座標 <InlineMath math="\sigma(u, v)" /> に対する単位法ベクトル <InlineMath math="N" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p" /> を通る <InlineMath math="S" /> 上の曲線 <InlineMath math="\gamma" />（<InlineMath math="\gamma(0) = p" />）の速度ベクトル <InlineMath math="\gamma'(0)" /> を接ベクトルといい、その全体を接平面 <InlineMath math="T_pS" /> とする（Definition 2.2-1）。<InlineMath math="T_pS = \mathrm{span}\{\sigma_u, \sigma_v\}" /> である（Proposition 2.2-1）。単位法ベクトルは、</p>
                        <BlockMath math="N = \frac{\sigma_u \times \sigma_v}{|\sigma_u \times \sigma_v|}" />
                        <p>である（Definition 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>正則曲面の局所座標 <InlineMath math="\sigma" /> を、パラメータ変換 <InlineMath math="\varphi" /> で <InlineMath math="\rho = \sigma \circ \varphi" /> と取り替えたとき、<InlineMath math="\rho_{\tilde u} \times \rho_{\tilde v}" /> は <InlineMath math="\sigma_u \times \sigma_v" /> とどのような関係にあるか。また、単位法ベクトルはどのように変わるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\rho_{\tilde u} \times \rho_{\tilde v} = (\det D\varphi)\,(\sigma_u \times \sigma_v) \circ \varphi" /> である（Proposition 2.3-1）。したがって、単位法ベクトルは <InlineMath math="N_\rho = \mathrm{sgn}(\det D\varphi)\,N_\sigma" /> で、向きを保つ変換（<InlineMath math="\det D\varphi > 0" />）では変わらず、向きを反転する変換（<InlineMath math="\det D\varphi < 0" />）では符号が反転する（Theorem 2.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>円錐 <InlineMath math="\sigma(u, v) = (u\cos v,\ u\sin v,\ u)" /> の正則でない点を求めよ。また、<InlineMath math="u > 0" /> での単位法ベクトルを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma_u = (\cos v, \sin v, 1)" />、<InlineMath math="\sigma_v = (-u\sin v, u\cos v, 0)" /> で、</p>
                        <BlockMath math="\sigma_u \times \sigma_v = (-u\cos v,\ -u\sin v,\ u)" />
                        <p>である。これが <InlineMath math="0" /> になるのは <InlineMath math="u = 0" /> のとき（頂点）だけであるから、正則でない点は <InlineMath math="u = 0" /> である（Definition 2.1-2）。<InlineMath math="u > 0" /> では <InlineMath math="|\sigma_u \times \sigma_v| = \sqrt{2}\,u" /> で、</p>
                        <BlockMath math="N = \frac{1}{\sqrt{2}}(-\cos v,\ -\sin v,\ 1)" />
                        <p>である（Definition 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>曲面 <InlineMath math="z = x^2 - y^2" /> の点 <InlineMath math="(1, 1, 0)" /> における、単位法ベクトルと接平面の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p>グラフ <InlineMath math="f(u, v) = u^2 - v^2" /> で、<InlineMath math="f_u = 2u" />、<InlineMath math="f_v = -2v" /> である。点 <InlineMath math="(1, 1)" /> では <InlineMath math="f_u = 2" />、<InlineMath math="f_v = -2" /> で、Example 2.2-3 のグラフの単位法ベクトルの公式により、</p>
                        <BlockMath math="N = \frac{(-f_u, -f_v, 1)}{\sqrt{1 + f_u^2 + f_v^2}} = \frac{(-2,\ 2,\ 1)}{3}" />
                        <p>である。接平面は、<InlineMath math="N" /> に直交し、点 <InlineMath math="(1, 1, 0)" /> を通る平面であるから、</p>
                        <BlockMath math="-2(x - 1) + 2(y - 1) + z = 0" />
                        <p>すなわち <InlineMath math="z = 2x - 2y" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>トーラス <InlineMath math="\sigma(u, v) = \bigl((R + r\cos u)\cos v,\ (R + r\cos u)\sin v,\ r\sin u\bigr)" />（<InlineMath math="R > r > 0" />）の単位法ベクトルを求め、点 <InlineMath math="\sigma(0, 0) = (R + r, 0, 0)" /> における接平面の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma_u = r(-\sin u\cos v, -\sin u\sin v, \cos u)" />、<InlineMath math="\sigma_v = (R + r\cos u)(-\sin v, \cos v, 0)" /> である。外積を計算すると、</p>
                        <BlockMath math="\sigma_u \times \sigma_v = -r(R + r\cos u)\,(\cos u\cos v,\ \cos u\sin v,\ \sin u)" />
                        <p>で、<InlineMath math="|\sigma_u \times \sigma_v| = r(R + r\cos u)" />（Example 2.1-3）であるから、</p>
                        <BlockMath math="N = -(\cos u\cos v,\ \cos u\sin v,\ \sin u)" />
                        <p>（円の中心に向かう向き）である。点 <InlineMath math="(R + r, 0, 0)" />（<InlineMath math="u = v = 0" />）では <InlineMath math="N = (-1, 0, 0)" /> で、接平面は、<InlineMath math="N" /> に直交し、この点を通るから、平面 <InlineMath math="x = R + r" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>放物面 <InlineMath math="\sigma(u, v) = (u, v, u^2 + v^2)" /> を、極座標 <InlineMath math="\rho(r, \theta) = (r\cos\theta,\ r\sin\theta,\ r^2)" />（<InlineMath math="r > 0" />）で表す。<InlineMath math="\rho_r \times \rho_\theta" /> を直接計算して、外積の変換則を確かめ、この変換が向きを保つか判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\rho_r = (\cos\theta, \sin\theta, 2r)" />、<InlineMath math="\rho_\theta = (-r\sin\theta, r\cos\theta, 0)" /> であるから、</p>
                        <BlockMath math="\rho_r \times \rho_\theta = (-2r^2\cos\theta,\ -2r^2\sin\theta,\ r)" />
                        <p>である。一方、<InlineMath math="\varphi(r, \theta) = (r\cos\theta, r\sin\theta)" /> の <InlineMath math="\det D\varphi = r" /> で、<InlineMath math="\sigma_u \times \sigma_v = (-2u, -2v, 1)" />（Example 2.1-5）に <InlineMath math="(u, v) = (r\cos\theta, r\sin\theta)" /> を代入すると、</p>
                        <BlockMath math="r\,(\sigma_u \times \sigma_v) \circ \varphi = (-2r^2\cos\theta,\ -2r^2\sin\theta,\ r)" />
                        <p>となり、Proposition 2.3-1 の変換則が成り立つ。<InlineMath math="\det D\varphi = r > 0" /> であるから、この変換は向きを保ち、Theorem 2.3-2 により、<InlineMath math="N_\rho = N_\sigma" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>滑らかな関数 <InlineMath math="h(u) > 0" />、<InlineMath math="k(u)" /> が、すべての <InlineMath math="u" /> で <InlineMath math="(h'(u), k'(u)) \ne (0, 0)" /> を満たすとき、回転面 <InlineMath math="\sigma(u, v) = (h(u)\cos v,\ h(u)\sin v,\ k(u))" /> は正則曲面片であることを証明せよ。また、<InlineMath math="|\sigma_u \times \sigma_v|" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma_u = (h'\cos v, h'\sin v, k')" />、<InlineMath math="\sigma_v = (-h\sin v, h\cos v, 0)" /> である。内積は、</p>
                        <BlockMath math="\langle \sigma_u, \sigma_v \rangle = -h'h\cos v\sin v + h'h\sin v\cos v = 0" />
                        <p>で、<InlineMath math="|\sigma_u|^2 = h'^2 + k'^2" />、<InlineMath math="|\sigma_v|^2 = h^2" /> である。ラグランジュの恒等式（Proposition 2.1-1 の証明）により、</p>
                        <BlockMath math="|\sigma_u \times \sigma_v|^2 = |\sigma_u|^2|\sigma_v|^2 - \langle \sigma_u, \sigma_v \rangle^2 = h^2(h'^2 + k'^2)" />
                        <p>である。<InlineMath math="h > 0" /> かつ <InlineMath math="h'^2 + k'^2 > 0" /> であるから、<InlineMath math="\sigma_u \times \sigma_v \ne 0" /> で、<InlineMath math="\sigma" /> は正則である（Definition 2.1-2）。また、<InlineMath math="|\sigma_u \times \sigma_v| = h\sqrt{h'^2 + k'^2}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>円錐 <InlineMath math="\sigma(u, v) = (u\cos v,\ u\sin v,\ u)" /> の <InlineMath math="u > 0" /> の部分について、各母線 <InlineMath math="v = v_0" /> に沿って、接平面が変わらないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>問題 2.4 の計算により、<InlineMath math="u > 0" /> で単位法ベクトルは <InlineMath math="N = \dfrac{1}{\sqrt{2}}(-\cos v, -\sin v, 1)" /> で、<InlineMath math="u" /> によらない。したがって、母線 <InlineMath math="v = v_0" /> 上の点 <InlineMath math="\sigma(u, v_0)" /> では、<InlineMath math="N" /> は一定のベクトル <InlineMath math="N_0" /> である。</p>
                        <p className="mt-4">接平面は <InlineMath math="\{x : \langle x - p, N_0 \rangle = 0\}" /> で、母線上の点 <InlineMath math="p = \sigma(u, v_0) = u\,(\cos v_0, \sin v_0, 1)" /> では、<InlineMath math="\langle p, N_0 \rangle = \dfrac{u}{\sqrt{2}}(-\cos^2 v_0 - \sin^2 v_0 + 1) = 0" /> である。よって、この平面は <InlineMath math="\{x : \langle x, N_0 \rangle = 0\}" /> と書け、<InlineMath math="u" /> によらない。すなわち、母線に沿って接平面は一定である（Proposition 2.2-1、Definition 2.2-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>単位球面の上半球面を、グラフ <InlineMath math="\sigma(u, v) = (u, v, \sqrt{1 - u^2 - v^2})" /> と、球面座標 <InlineMath math="\rho(\theta, \varphi) = (\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)" />（<InlineMath math="0 < \theta < \pi/2" />）で表す。両者の単位法ベクトルが、ともに外向きの <InlineMath math="N(x) = x" /> に等しいことを示し、これが、パラメータ変換が向きを保つこととどう整合するか説明せよ。</p>
                    <ExerciseSolution>
                        <p>グラフでは <InlineMath math="f = \sqrt{1 - u^2 - v^2}" /> で、<InlineMath math="f_u = -u/f" />、<InlineMath math="f_v = -v/f" /> である。<InlineMath math="1 + f_u^2 + f_v^2 = (f^2 + u^2 + v^2)/f^2 = 1/f^2" /> であるから、Example 2.2-3 により、</p>
                        <BlockMath math="N_\sigma = f\,\Bigl(\frac{u}{f},\ \frac{v}{f},\ 1\Bigr) = (u, v, f) = \sigma" />
                        <p>である。球面座標では、Example 2.1-2 により、<InlineMath math="\rho_\theta \times \rho_\varphi = \sin\theta\,\rho" /> で、<InlineMath math="\sin\theta > 0" /> であるから、<InlineMath math="N_\rho = \rho" /> である。したがって、対応する点で、<InlineMath math="N_\sigma = N_\rho" /> である。</p>
                        <p className="mt-4">Example 2.3-2 のパラメータ変換 <InlineMath math="(u, v) = (\sin\theta\cos\varphi, \sin\theta\sin\varphi)" /> のヤコビ行列式は <InlineMath math="\sin\theta\cos\theta > 0" />（<InlineMath math="0 < \theta < \pi/2" />）で、変換は向きを保つ。Theorem 2.3-2 により、<InlineMath math="N_\rho = N_\sigma" /> となるはずで、上の直接計算の結果と整合する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
