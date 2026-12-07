import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_14_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>正則曲面片 <InlineMath math="\sigma" /> のクリストッフェル記号 <InlineMath math="\Gamma^k_{ij}" /> の定義を述べ、それが第一基本形式 <InlineMath math="g_{ij}" /> だけで書けることを、公式で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Gamma^k_{ij}" /> は、<InlineMath math="\sigma_{ij} = \Gamma^k_{ij}\sigma_k + h_{ij}N" /> で定まる（Definition 5.1-1）。これは、次のように書ける（Theorem 5.1-1）。</p>
                        <BlockMath math="\Gamma^k_{ij} = \frac{1}{2}\,g^{kl}\bigl(\partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij}\bigr)" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>ガウスの驚異の定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>ガウス曲率 <InlineMath math="K" /> は、第一基本形式の係数 <InlineMath math="E, F, G" /> と、その 2 階までの偏微分だけで表される。すなわち、<InlineMath math="K" /> は曲面の内的な量であり、等長写像で保たれる（Theorem 5.3-1、Corollary 5.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>ガウス方程式とコダッチ方程式を述べよ。また、ガウス曲率 <InlineMath math="K" /> を、曲率テンソル <InlineMath math="R_{1212}" /> で表せ。</p>
                    <ExerciseSolution>
                        <p>ガウス方程式は <InlineMath math="R_{pijl} = h_{il}h_{pj} - h_{ij}h_{pl}" />、コダッチ方程式は、</p>
                        <BlockMath math="\partial_l h_{ij} - \partial_j h_{il} = \Gamma^k_{il}h_{kj} - \Gamma^k_{ij}h_{kl}" />
                        <p>である（Theorem 5.2-1）。ガウス曲率は <InlineMath math="K = R_{1212}/(EG - F^2)" /> である（Theorem 5.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>計量 <InlineMath math="ds^2 = du^2 + \cosh^2 u\,dv^2" /> のクリストッフェル記号をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E = 1" />、<InlineMath math="F = 0" />、<InlineMath math="G = \cosh^2 u" /> で、<InlineMath math="E_u = E_v = G_v = 0" />、<InlineMath math="G_u = 2\cosh u\sinh u" /> である。Proposition 5.1-2 により、</p>
                        <BlockMath math="\Gamma^1_{22} = -\frac{G_u}{2E} = -\cosh u\sinh u, \qquad \Gamma^2_{12} = \Gamma^2_{21} = \frac{G_u}{2G} = \tanh u" />
                        <p>で、他は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>計量 <InlineMath math="ds^2 = \dfrac{4(du^2 + dv^2)}{(1 + u^2 + v^2)^2}" /> のガウス曲率を、直交座標系の公式で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E = G = \mu = 4/(1 + r^2)^2" />（<InlineMath math="r^2 = u^2 + v^2" />）、<InlineMath math="F = 0" /> である。<InlineMath math="\sqrt{EG} = \mu" /> で、<InlineMath math="G_u/\sqrt{EG} = \mu_u/\mu = (\log\mu)_u" /> であるから、Theorem 5.3-2 により、</p>
                        <BlockMath math="K = -\frac{1}{2\mu}\bigl((\log\mu)_{uu} + (\log\mu)_{vv}\bigr)" />
                        <p>である。<InlineMath math="\log\mu = \log 4 - 2\log(1 + r^2)" /> で、<InlineMath math="f = \log(1 + r^2)" /> のラプラシアンは、<InlineMath math="f_{rr} + f_r/r = \dfrac{2 - 2r^2}{(1 + r^2)^2} + \dfrac{2}{1 + r^2} = \dfrac{4}{(1 + r^2)^2}" /> である。よって <InlineMath math="(\log\mu)_{uu} + (\log\mu)_{vv} = -\dfrac{8}{(1 + r^2)^2}" /> で、</p>
                        <BlockMath math="K = \frac{(1 + r^2)^2}{8}\cdot\frac{8}{(1 + r^2)^2} = 1" />
                        <p>を得る（球面の立体射影での計量である）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>計量 <InlineMath math="ds^2 = du^2 + u\,dv^2" />（<InlineMath math="u > 0" />）のガウス曲率を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E = 1" />、<InlineMath math="F = 0" />、<InlineMath math="G = u" /> で、<InlineMath math="\sqrt{G} = u^{1/2}" />、<InlineMath math="(\sqrt{G})_{uu} = -\tfrac{1}{4}u^{-3/2}" /> である。Corollary 5.3-3 により、</p>
                        <BlockMath math="K = -\frac{(\sqrt{G})_{uu}}{\sqrt{G}} = \frac{u^{-3/2}/4}{u^{1/2}} = \frac{1}{4u^2}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>平面の極座標 <InlineMath math="\sigma(r, \theta) = (r\cos\theta, r\sin\theta, 0)" /> で、単位円 <InlineMath math="\gamma(t) = \sigma(1, t)" /> に沿った接ベクトル場 <InlineMath math="X = \sigma_\theta" /> の共変微分 <InlineMath math="DX/dt" /> を、クリストッフェル記号を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X = x^k\sigma_k" /> で、<InlineMath math="x^r = 0" />、<InlineMath math="x^\theta = 1" />、<InlineMath math="\dot u^r = 0" />、<InlineMath math="\dot u^\theta = 1" /> である。Proposition 5.1-3 と Example 5.1-1 の値により、</p>
                        <BlockMath math="\frac{DX}{dt} = \Bigl(\Gamma^r_{\theta\theta}\cdot 1\cdot 1\Bigr)\sigma_r + \Bigl(\Gamma^\theta_{\theta\theta}\cdot 1\cdot 1\Bigr)\sigma_\theta = -\sigma_r" />
                        <p>である（<InlineMath math="r = 1" /> で <InlineMath math="\Gamma^r_{\theta\theta} = -r = -1" />、<InlineMath math="\Gamma^\theta_{\theta\theta} = 0" />）。実際、<InlineMath math="X = (-\sin t, \cos t, 0)" /> の微分 <InlineMath math="(-\cos t, -\sin t, 0)" /> は、平面に含まれるから、共変微分に等しく、<InlineMath math="-\sigma_r" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>曲面 <InlineMath math="S" /> 上の曲線 <InlineMath math="\gamma" /> に沿った接ベクトル場 <InlineMath math="X, Y" /> について、次を証明せよ。</p>
                    <BlockMath math="\frac{d}{dt}\langle X, Y \rangle = \Bigl\langle \frac{DX}{dt}, Y \Bigr\rangle + \Bigl\langle X, \frac{DY}{dt} \Bigr\rangle" />
                    <ExerciseSolution>
                        <p>積の微分法により、<InlineMath math="\dfrac{d}{dt}\langle X, Y \rangle = \langle X', Y \rangle + \langle X, Y' \rangle" /> である。<InlineMath math="X'" /> を、接成分 <InlineMath math="DX/dt" /> と法線成分 <InlineMath math="\lambda N" /> に分けると（Definition 5.1-2）、<InlineMath math="Y" /> は接ベクトルであるから、<InlineMath math="\langle N, Y \rangle = 0" /> で、</p>
                        <BlockMath math="\langle X', Y \rangle = \Bigl\langle \frac{DX}{dt}, Y \Bigr\rangle + \lambda\langle N, Y \rangle = \Bigl\langle \frac{DX}{dt}, Y \Bigr\rangle" />
                        <p>である。同様に <InlineMath math="\langle X, Y' \rangle = \langle X, DY/dt \rangle" /> であるから、主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>ガウス方程式から、曲率テンソル <InlineMath math="R_{pijl}" /> は、<InlineMath math="p, i" /> について反対称、<InlineMath math="j, l" /> について反対称であることを証明せよ。さらに、<InlineMath math="R_{1221} = R_{2112} = -R_{1212}" />、<InlineMath math="R_{2121} = R_{1212}" /> で、他の成分は <InlineMath math="0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>ガウス方程式（Theorem 5.2-1）により、<InlineMath math="R_{pijl} = h_{il}h_{pj} - h_{ij}h_{pl}" /> である。<InlineMath math="p" /> と <InlineMath math="i" /> を入れ替えると、</p>
                        <BlockMath math="R_{ipjl} = h_{pl}h_{ij} - h_{pj}h_{il} = -R_{pijl}" />
                        <p>で、<InlineMath math="j" /> と <InlineMath math="l" /> を入れ替えると、<InlineMath math="R_{pilj} = h_{ij}h_{pl} - h_{il}h_{pj} = -R_{pijl}" /> である。</p>
                        <p className="mt-4">したがって、<InlineMath math="p = i" /> または <InlineMath math="j = l" /> のとき <InlineMath math="R_{pijl} = 0" /> である（反対称性から、<InlineMath math="R_{iijl} = -R_{iijl}" />）。残るのは <InlineMath math="(p, i)" /> と <InlineMath math="(j, l)" /> がそれぞれ <InlineMath math="(1, 2)" /> か <InlineMath math="(2, 1)" /> の場合で、<InlineMath math="R_{1221} = -R_{1212}" />、<InlineMath math="R_{2112} = -R_{1212}" />、<InlineMath math="R_{2121} = R_{1212}" /> である。よって、独立な成分は <InlineMath math="R_{1212} = K(EG - F^2)" />（Theorem 5.2-2）だけである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>共形座標（<InlineMath math="E = G = e^{2w}" />、<InlineMath math="F = 0" />、<InlineMath math="w(u, v)" /> は滑らかな関数）で、ガウス曲率が <InlineMath math="K = -e^{-2w}(w_{uu} + w_{vv})" /> で与えられることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{EG} = e^{2w}" /> で、<InlineMath math="G_u = 2w_ue^{2w}" />、<InlineMath math="E_v = 2w_ve^{2w}" /> であるから、</p>
                        <BlockMath math="\frac{G_u}{\sqrt{EG}} = 2w_u, \qquad \frac{E_v}{\sqrt{EG}} = 2w_v" />
                        <p>である。Theorem 5.3-2 に代入すると、</p>
                        <BlockMath math="K = -\frac{1}{2e^{2w}}\bigl(2w_{uu} + 2w_{vv}\bigr) = -e^{-2w}(w_{uu} + w_{vv})" />
                        <p>を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
