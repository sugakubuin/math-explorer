import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_7_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>測地線 <InlineMath math="\gamma : [0,b] \to M" /> のエネルギーの第2変分公式と、指数形式の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>固定端点の変分で、変分ベクトル場を <InlineMath math="V" /> とすると、次が成り立つ（Theorem 5.1-1）。</p>
                        <BlockMath math="\frac{d^2}{ds^2}\Big|_{s=0}E(c_s) = \int_0^b\Bigl(|V'|^2 - g\bigl(R(V,\gamma')\gamma',V\bigr)\Bigr)dt" />
                        <p>右辺の2次形式を、一般の <InlineMath math="V,W \in \mathcal{V}_0" /> に拡張した <InlineMath math="I(V,W) = \int(g(V',W') - g(R(V,\gamma')\gamma',W))dt" /> が指数形式である（Definition 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>ボンネ＝マイヤーの定理とシンジの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>ボンネ＝マイヤー：完備で連結な <InlineMath math="n" /> 次元リーマン多様体で <InlineMath math="\mathrm{Ric} \ge (n-1)\kappa > 0" /> ならば、直径は <InlineMath math="\pi/\sqrt\kappa" /> 以下で、コンパクトである（Theorem 5.2-1）。このとき基本群は有限である（Corollary 5.2-1）。</p>
                        <p>シンジ：偶数次元で、コンパクトで向き付け可能な連結リーマン多様体の断面曲率がすべて正ならば、単連結である（Theorem 5.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>カルタン＝アダマールの定理の主張を述べ、その帰結として、断面曲率が非正のコンパクト多様体の基本群について、何がいえるか答えよ。</p>
                    <ExerciseSolution>
                        <p>完備で連結で <InlineMath math="K \le 0" /> のリーマン多様体では、<InlineMath math="\exp_p : T_pM \to M" /> が被覆写像で、単連結ならば <InlineMath math="M \cong \mathbb{R}^n" /> である（Theorem 5.3-1）。コンパクトな場合、普遍被覆が <InlineMath math="\mathbb{R}^n" /> でコンパクトでないので、基本群は無限群である（Corollary 5.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>単位球面 <InlineMath math="S^2" /> の、長さ <InlineMath math="b = 3\pi/2" /> の大円の弧 <InlineMath math="\gamma" /> に沿って、<InlineMath math="V = \sin(\pi t/b)\,E" />（<InlineMath math="E" /> は <InlineMath math="\gamma'" /> に直交する平行な単位ベクトル場）の指数形式 <InlineMath math="I(V,V)" /> を求めよ。この結果から、<InlineMath math="\gamma" /> について何がいえるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V' = (\pi/b)\cos(\pi t/b)E" /> で、<InlineMath math="g(R(V,\gamma')\gamma',V) = \sin^2(\pi t/b)" /> である。</p>
                        <BlockMath math="\begin{aligned} I(V,V) &= \int_0^b\Bigl(\frac{\pi^2}{b^2}\cos^2\frac{\pi t}{b} - \sin^2\frac{\pi t}{b}\Bigr)dt \\ &= \frac b2\Bigl(\frac{\pi^2}{b^2} - 1\Bigr) = \frac{3\pi}{4}\Bigl(\frac49 - 1\Bigr) = -\frac{5\pi}{12} \end{aligned}" />
                        <p>負なので、Proposition 5.1-2 より、<InlineMath math="\gamma" /> は最短でない。実際、<InlineMath math="\gamma(\pi)" /> が共役点（Example 4.4-2）で、<InlineMath math="\pi < b" /> である（Corollary 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>積 <InlineMath math="S^2\times\mathbb{R}" />（積計量）は完備で、<InlineMath math="\mathrm{Ric} \ge 0" /> であるが、コンパクトでないことを確かめよ。また、ボンネ＝マイヤーの定理「<InlineMath math="n \ge 2" /> 次元の完備で連結なリーマン多様体が、定数 <InlineMath math="\kappa > 0" /> に対してすべての単位ベクトル <InlineMath math="v" /> で <InlineMath math="\mathrm{Ric}(v,v) \ge (n-1)\kappa" /> を満たすならば、コンパクトである」（Theorem 5.2-1）の仮定を、<InlineMath math="S^2\times\mathbb{R}" /> がどの <InlineMath math="\kappa > 0" /> でも満たさない理由を説明せよ。</p>
                    <ExerciseSolution>
                        <p>積多様体は、各因子が完備なので完備で、<InlineMath math="\mathbb{R}" /> の因子のため、コンパクトでない。Ric は <InlineMath math="g_{S^2} \oplus 0" /> なので <InlineMath math="\mathrm{Ric} \ge 0" /> である（問題 4.5）。<InlineMath math="\mathbb{R}" /> 方向の単位ベクトル <InlineMath math="\partial_t" /> に対して <InlineMath math="\mathrm{Ric}(\partial_t,\partial_t) = 0" /> で、これは <InlineMath math="(n-1)\kappa = 2\kappa > 0" /> 以上ではない。したがって、定理の仮定は成り立たず、定理は適用できない。実際、<InlineMath math="S^2\times\mathbb{R}" /> はコンパクトでない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>単位球面 <InlineMath math="S^2" /> の赤道 <InlineMath math="\gamma(t) = (\pi/2,t)" />（<InlineMath math="0 \le t \le 2\pi" />）に沿って、閉曲線の変分 <InlineMath math="H(s,t) = \exp_{\gamma(t)}(sN)" />（<InlineMath math="N = \partial_\theta" />）のエネルギーの2階微分を、第2変分公式 <InlineMath math="\displaystyle \frac{d^2}{ds^2}\Big|_{s=0}E = \int_0^{2\pi}\bigl(|V'|^2 - g(R(V,\gamma')\gamma',V)\bigr)dt" />（閉曲線では境界項が消える。Theorem 5.1-1）で計算せよ。さらに、赤道を緯線 <InlineMath math="c_s(t) = (\pi/2 - s,\ t)" /> に変形すると <InlineMath math="E(c_s) = \pi\cos^2 s" /> となること（Example 3.2-3）と比較せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N = \partial_\theta" /> は、赤道に沿って平行な単位ベクトル場である（<InlineMath math="\nabla_{\partial_\phi}\partial_\theta = \cot\theta\,\partial_\phi = 0" />）。変分ベクトル場は <InlineMath math="V = N" /> で、<InlineMath math="V' = 0" />、<InlineMath math="g(R(V,\gamma')\gamma',V) = K = 1" /> である。閉曲線の場合も、境界項が端点で打ち消し合うので、Theorem 5.1-1 と同じ議論で第2変分公式が成り立ち、次を得る。</p>
                        <BlockMath math="E''(0) = \int_0^{2\pi}(0 - 1)\,dt = -2\pi" />
                        <p>これは、Example 3.2-3 の <InlineMath math="E(c_s) = \pi\cos^2s" /> の2階微分 <InlineMath math="-2\pi" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>モデル空間の球の体積 <InlineMath math="V_\kappa^n(r)" />（Definition 5.5-2）について、<InlineMath math="V_1^3(r)" /> と <InlineMath math="V_{-1}^2(r)" /> を求めよ。また、<InlineMath math="V_1^3(r) / (4\pi r^3/3) \to 1" />（<InlineMath math="r \to 0" />）を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{vol}(S^2) = 4\pi" />、<InlineMath math="\displaystyle \int_0^r\sin^2s\,ds = (r - \sin r\cos r)/2" /> なので、<InlineMath math="V_1^3(r) = 2\pi(r - \sin r\cos r)" /> である。<InlineMath math="\mathrm{vol}(S^1) = 2\pi" />、<InlineMath math="\displaystyle \int_0^r\sinh s\,ds = \cosh r - 1" /> なので、<InlineMath math="V_{-1}^2(r) = 2\pi(\cosh r - 1)" /> である。</p>
                        <p><InlineMath math="\sin r\cos r = \tfrac12\sin2r = r - \tfrac23r^3 + O(r^5)" /> より、<InlineMath math="V_1^3(r) = 2\pi\bigl(\tfrac23r^3 + O(r^5)\bigr) = \tfrac{4\pi}{3}r^3 + O(r^5)" /> で、比は <InlineMath math="1" /> に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>ハダマール多様体（完備で単連結な <InlineMath math="K \le 0" /> の多様体）<InlineMath math="M" /> で、任意の2点 <InlineMath math="p,q" /> を結ぶ測地線はちょうど1本であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 5.3-1 より、<InlineMath math="\exp_p : T_pM \to M" /> は微分同相である。<InlineMath math="p" /> から <InlineMath math="q" /> への測地線 <InlineMath math="\gamma : [0,1] \to M" /> は、初速度 <InlineMath math="v = \gamma'(0)" /> によって <InlineMath math="\gamma(t) = \exp_p(tv)" /> で、<InlineMath math="\exp_p(v) = \gamma(1) = q" /> を満たす。<InlineMath math="\exp_p" /> は全単射なので、この条件を満たす <InlineMath math="v = \exp_p^{-1}(q)" /> はただ1つである。逆に、<InlineMath math="v = \exp_p^{-1}(q)" /> に対する <InlineMath math="t \mapsto \exp_p(tv)" /> は <InlineMath math="p" /> と <InlineMath math="q" /> を結ぶ測地線なので、測地線はちょうど1本である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>奇数 <InlineMath math="m" /> に対し、<InlineMath math="A \in SO(m)" /> は固有値 <InlineMath math="1" /> をもつ（<InlineMath math="Av = v" /> となる <InlineMath math="v \ne 0" /> がある）ことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^TA = I" />、<InlineMath math="\det A = 1" /> より</p>
                        <BlockMath math="\det(A - I) = \det\bigl(A - AA^T\bigr) = \det A\cdot\det\bigl(I - A^T\bigr) = \det(I - A)" />
                        <p>である（<InlineMath math="\det B^T = \det B" />）。一方、<InlineMath math="m" /> が奇数なので、<InlineMath math="\det(I - A) = (-1)^m\det(A - I) = -\det(A - I)" /> である。したがって <InlineMath math="\det(A - I) = 0" /> で、<InlineMath math="A - I" /> は特異で、<InlineMath math="Av = v" /> となる <InlineMath math="v \ne 0" /> が存在する。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>完備で <InlineMath math="K \le 0" /> のリーマン多様体で、すべての <InlineMath math="v,w \in T_pM" /> に対し <InlineMath math="|d(\exp_p)_v(w)| \ge |w|" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v = 0" /> では <InlineMath math="d(\exp_p)_0 = \mathrm{id}" /> で明らかである。<InlineMath math="v \ne 0" /> とし、<InlineMath math="u = v/|v|" />、<InlineMath math="w = av + w_\perp" />（<InlineMath math="w_\perp \perp v" />）と分ける。</p>
                        <p>Lemma 3.3-1（ガウスの補題）より、<InlineMath math="d(\exp_p)_v(v)" /> と <InlineMath math="d(\exp_p)_v(w_\perp)" /> は直交し、<InlineMath math="|d(\exp_p)_v(av)|^2 = a^2|v|^2" /> なので</p>
                        <BlockMath math="|d(\exp_p)_v(w)|^2 = a^2|v|^2 + |d(\exp_p)_v(w_\perp)|^2" />
                        <p>である。<InlineMath math="\gamma(t) = \exp_p(tu)" />（単位速さ）に沿って、<InlineMath math="J(t) = d(\exp_p)_{tu}(t\,w_\perp)" /> は、Proposition 4.4-2 より、<InlineMath math="J(0) = 0" />、<InlineMath math="J'(0) = w_\perp" /> のヤコビ場で、<InlineMath math="J'(0) \perp \gamma'(0)" /> である。Theorem 5.5-1（<InlineMath math="\kappa = 0" />）より <InlineMath math="|J(t)| \ge t|w_\perp|" /> である。<InlineMath math="t = |v|" /> では、<InlineMath math="|v|u = v" /> より <InlineMath math="J(|v|) = d(\exp_p)_v(|v|\,w_\perp) = |v|\,d(\exp_p)_v(w_\perp)" /> なので、<InlineMath math="|v|\,|d(\exp_p)_v(w_\perp)| \ge |v|\,|w_\perp|" /> で、<InlineMath math="|d(\exp_p)_v(w_\perp)| \ge |w_\perp|" /> を得る。したがって <InlineMath math="|d(\exp_p)_v(w)|^2 \ge a^2|v|^2 + |w_\perp|^2 = |w|^2" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
