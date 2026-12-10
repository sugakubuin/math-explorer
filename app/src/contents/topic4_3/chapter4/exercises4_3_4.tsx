import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_3_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="\zeta" /> 関数と <InlineMath math="\wp" /> 関数の関係を述べよ。また <InlineMath math="\zeta(z + \omega_j) - \zeta(z)" /> は何か。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\zeta' = -\wp" /> である。差は定数 <InlineMath math="\eta_j = 2\zeta(\omega_j/2)" /> である（Proposition 4.1-1、Theorem 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>ルジャンドルの関係式を、向きの条件とともに書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Im}(\omega_2/\omega_1) > 0" /> のとき <InlineMath math="\eta_1\omega_2 - \eta_2\omega_1 = 2\pi i" /> である（Theorem 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="\sigma" /> 関数の零点を位数とともに答えよ。</p>
                    <ExerciseSolution>
                        <p>零点は格子点で、すべて1位である（Theorem 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>正方格子 <InlineMath math="\mathbb{Z} + i\mathbb{Z}" /> で、<InlineMath math="\zeta((1+i)/2)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\zeta(z + 1 + i) = \zeta(z) + \eta_1 + \eta_2" /> より、奇関数性を使って <InlineMath math="\zeta((1+i)/2) = (\eta_1 + \eta_2)/2" /> である。<InlineMath math="\eta_1 = \pi" />、<InlineMath math="\eta_2 = -i\pi" /> だから <InlineMath math="\pi(1 - i)/2" /> である（Example 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="\sigma(z + 2\omega_1)" /> を <InlineMath math="\sigma(z)" /> と <InlineMath math="\eta_1, \omega_1" /> で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega = 2\omega_1" /> は <InlineMath math="\omega/2 \in \Lambda" /> を満たすので <InlineMath math="\varepsilon = 1" />、<InlineMath math="\eta = 2\eta_1" /> である。よって</p>
                        <BlockMath math="\sigma(z + 2\omega_1) = e^{2\eta_1(z + \omega_1)}\,\sigma(z)" />
                        <p>である（Proposition 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>楕円関数 <InlineMath math="f = \wp'/(\wp - e_1)" /> を、<InlineMath math="\zeta" /> を使って表せ。</p>
                    <ExerciseSolution>
                        <p>極は <InlineMath math="0" /> と <InlineMath math="\omega_1/2" /> で、ともに1位である。留数は、<InlineMath math="0" /> で <InlineMath math="-2" />、<InlineMath math="\omega_1/2" /> で <InlineMath math="2" /> である。よって</p>
                        <BlockMath math="f = C + 2\zeta(z - \omega_1/2) - 2\zeta(z)" />
                        <p>である。<InlineMath math="f" /> は奇関数である。<InlineMath math="f(-z) = -f(z)" /> に上の式を代入し、<InlineMath math="\zeta(z + \omega_1/2) = \zeta(z - \omega_1/2) + \eta_1" /> を使うと <InlineMath math="C = \eta_1" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="2u \notin \Lambda" /> のとき、<InlineMath math="\wp'(u)" /> を <InlineMath math="\sigma" /> で表せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 4.4-2 の両辺を <InlineMath math="u - v" /> で割って <InlineMath math="v \to u" /> とする。<InlineMath math="\sigma(u - v)/(u - v) \to 1" /> なので</p>
                        <BlockMath math="\wp'(u) = -\frac{\sigma(2u)}{\sigma(u)^4}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="\sigma(2u)/\sigma(u)^4" /> が楕円関数であることを、<InlineMath math="\sigma" /> の擬周期性だけを使って証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega = \omega_j" /> とする。<InlineMath math="2u" /> は <InlineMath math="2\omega_j" /> だけ増えるので、Proposition 4.3-1 より <InlineMath math="\sigma(2u)" /> は <InlineMath math="e^{2\eta_j(2u + \omega_j)}" /> 倍になる。一方 <InlineMath math="\sigma(u)^4" /> は</p>
                        <BlockMath math="\bigl(-e^{\eta_j(u + \omega_j/2)}\bigr)^4 = e^{4\eta_ju + 2\eta_j\omega_j}" />
                        <p>倍になる。2つの因子は等しいので、比は周期 <InlineMath math="\omega_j" /> をもつ。比は有理型だから楕円関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>相異なる <InlineMath math="\mathbb{C}/\Lambda" /> の点 <InlineMath math="a, b" /> に対し、<InlineMath math="a" /> と <InlineMath math="b" /> だけに1位の極をもつ楕円関数の全体と定数を合わせた空間が2次元であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 4.1-2 より、そのような <InlineMath math="f" /> は <InlineMath math="C + r_1\zeta(z - a) + r_2\zeta(z - b)" /> の形で、留数の条件 <InlineMath math="r_1 + r_2 = 0" /> を満たす。逆にこの形の関数は楕円関数である。よって空間は <InlineMath math="1" /> と <InlineMath math="\zeta(z - a) - \zeta(z - b)" /> で張られる。後者は極をもつので定数と1次独立である。したがって次元は <InlineMath math="2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="u + v + w = 0" /> のとき、<InlineMath math="(\zeta(u) + \zeta(v) + \zeta(w))^2 = \wp(u) + \wp(v) + \wp(w)" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Corollary 4.4-2 より、<InlineMath math="w = -u - v" /> と奇関数性を使って</p>
                        <BlockMath math="\zeta(u) + \zeta(v) + \zeta(w) = -\frac12\,\frac{\wp'(u) - \wp'(v)}{\wp(u) - \wp(v)}" />
                        <p>である。右辺の2乗は <InlineMath math="m^2/4" />（<InlineMath math="m" /> は2点を結ぶ直線の傾き）である。直線 <InlineMath math="y = mx + b" /> と曲線の3交点の <InlineMath math="x" /> 座標の和は <InlineMath math="m^2/4" /> で、3点は <InlineMath math="u, v, w" /> に対応する。よって2乗は <InlineMath math="\wp(u) + \wp(v) + \wp(w)" /> に等しい。第3の交点が <InlineMath math="-(u+v)" /> であることは、<InlineMath math="\wp' - m\wp - b" /> の零点の和が <InlineMath math="0" /> であることから従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
