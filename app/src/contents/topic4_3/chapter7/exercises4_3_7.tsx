import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_3_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>母数 <InlineMath math="k" /> のヤコビの楕円関数 <InlineMath math="\mathrm{sn}, \mathrm{cn}, \mathrm{dn}" /> の間の2つの関係式を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{sn}^2u + \mathrm{cn}^2u = 1" /> と <InlineMath math="\mathrm{dn}^2u + k^2\mathrm{sn}^2u = 1" /> である（Theorem 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="\mathrm{sn}" /> の周期格子と極の位置を答えよ。</p>
                    <ExerciseSolution>
                        <p>周期格子は <InlineMath math="4K\mathbb{Z} + 2iK'\mathbb{Z}" />、極は <InlineMath math="iK' + 2K\mathbb{Z} + 2iK'\mathbb{Z}" /> で1位である（Corollary 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="\wp(z)" /> を <InlineMath math="\mathrm{sn}" /> を使って表す公式を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = \sqrt{e_1 - e_2}\,z" /> として <InlineMath math="\wp(z) = e_2 + (e_1 - e_2)/\mathrm{sn}^2(u, k)" /> である。母数は <InlineMath math="k^2 = (e_3 - e_2)/(e_1 - e_2)" /> である（Theorem 7.3-1、Corollary 7.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\mathrm{sn}\,u = 3/5" />、<InlineMath math="k = 5/6" />、<InlineMath math="0 < u < K" /> のとき、<InlineMath math="\mathrm{cn}\,u" /> と <InlineMath math="\mathrm{dn}\,u" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{cn}\,u = \sqrt{1 - 9/25} = 4/5" /> である。<InlineMath math="\mathrm{dn}\,u = \sqrt{1 - (25/36)(9/25)} = \sqrt{3/4} = \sqrt3/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="\mathrm{sn}(2u)" /> を <InlineMath math="\mathrm{sn}\,u, \mathrm{cn}\,u, \mathrm{dn}\,u" /> で表せ。</p>
                    <ExerciseSolution>
                        <p>加法公式で <InlineMath math="u_1 = u_2 = u" /> とすると</p>
                        <BlockMath math="\mathrm{sn}\,2u = \frac{2\,\mathrm{sn}\,u\,\mathrm{cn}\,u\,\mathrm{dn}\,u}{1 - k^2\,\mathrm{sn}^4u}" />
                        <p>である（Theorem 7.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="3" /> 根が <InlineMath math="e_1 = 2" />、<InlineMath math="e_3 = 1" />、<InlineMath math="e_2 = -3" /> の曲線について、母数の2乗 <InlineMath math="k^2" /> を求め、実周期を <InlineMath math="K" /> で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k^2 = (1 - (-3))/(2 - (-3)) = 4/5" /> である。実周期は <InlineMath math="2K/\sqrt{e_1 - e_2} = 2K/\sqrt5" /> である（Example 7.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>方程式 <InlineMath math="x'' + x + 2x^3 = 0" />、<InlineMath math="x(0) = 1" />、<InlineMath math="x'(0) = 0" /> の解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = 1" />、<InlineMath math="b = 2" />、<InlineMath math="A = 1" /> なので <InlineMath math="\Omega^2 = 3" />、<InlineMath math="k^2 = 2/6 = 1/3" /> である。解は <InlineMath math="x = \mathrm{cn}(\sqrt3\,t, 1/\sqrt3)" /> である（Theorem 7.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="\mathrm{sn}(u + iK') = 1/(k\,\mathrm{sn}\,u)" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = 2Kv" /> とすると <InlineMath math="u + iK'" /> は <InlineMath math="v + \tau/2" /> に対応する。Proposition 6.1-1 と準周期性から</p>
                        <BlockMath math="\frac{\theta_1(v + \tau/2)}{\theta_4(v + \tau/2)} = \frac{\theta_4(v)}{\theta_1(v)}" />
                        <p>である。したがって</p>
                        <BlockMath math="\mathrm{sn}(u + iK') = \frac{\theta_3\,\theta_4(v)}{\theta_2\,\theta_1(v)}" />
                        <p>となる。これに <InlineMath math="\mathrm{sn}\,u = \theta_3\theta_1(v)/(\theta_2\theta_4(v))" /> を掛けると <InlineMath math="\theta_3^2/\theta_2^2 = 1/k" /> である。よって主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="\mathrm{sn}^2(K/2) = 1/(1 + k')" /> を、加法公式を使って証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s = \mathrm{sn}(K/2)" />、<InlineMath math="c = \mathrm{cn}(K/2)" />、<InlineMath math="d = \mathrm{dn}(K/2)" /> とする。<InlineMath math="\mathrm{cn}\,K = 0" /> と加法公式より <InlineMath math="c^2 = s^2d^2" /> である。<InlineMath math="c^2 = 1 - s^2" />、<InlineMath math="d^2 = 1 - k^2s^2" /> を代入すると</p>
                        <BlockMath math="k^2s^4 - 2s^2 + 1 = 0" />
                        <p>となる。解は <InlineMath math="s^2 = (1 \pm k')/k^2 = 1/(1 \mp k')" /> である。<InlineMath math="0 < s^2 \le 1" /> より <InlineMath math="s^2 = 1/(1 + k')" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>振り子の方程式 <InlineMath math="\theta'' + \kappa^2\sin\theta = 0" /> で、エネルギーが大きく回転し続ける解（<InlineMath math="\theta'(0) = 2\kappa/k" />、<InlineMath math="\theta(0) = 0" />、<InlineMath math="0 < k < 1" />）は <InlineMath math="\sin(\theta/2) = \mathrm{sn}(\kappa t/k, k)" /> で与えられることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = \kappa t/k" /> とし、<InlineMath math="\theta/2 = \mathrm{am}\,u" /> とおくと <InlineMath math="\sin(\theta/2) = \mathrm{sn}\,u" /> である。<InlineMath math="d(\mathrm{am}\,u)/du = \mathrm{dn}\,u" /> より <InlineMath math="\theta' = (2\kappa/k)\,\mathrm{dn}\,u" /> である。微分すると</p>
                        <BlockMath math="\theta'' = -\frac{2\kappa^2}{k^2}\cdot k^2\,\mathrm{sn}\,u\,\mathrm{cn}\,u = -\kappa^2\sin\theta" />
                        <p>となる。初期条件は <InlineMath math="\mathrm{am}\,0 = 0" />、<InlineMath math="\mathrm{dn}\,0 = 1" /> より満たされる。Lemma 7.4-1 より、これが求める解である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
