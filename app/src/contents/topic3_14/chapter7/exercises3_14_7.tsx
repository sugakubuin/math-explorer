import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_14_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>向きづけられた曲面上の弧長パラメータ付き曲線 <InlineMath math="\gamma" /> の測地曲率 <InlineMath math="k_g" /> を定義し、<InlineMath math="\gamma" /> が測地線であるための条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>単位法ベクトルを <InlineMath math="N" /> として、<InlineMath math="k_g = \langle \gamma'', N \times \gamma' \rangle" /> である（Definition 7.1-1）。<InlineMath math="\gamma" /> が測地線であることは、<InlineMath math="k_g \equiv 0" /> と同値である（Proposition 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>単純領域 <InlineMath math="R" /> に対する局所版ガウス＝ボンネの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>境界を正の向きにたどり、頂点での外角を <InlineMath math="\theta_i" />、境界の測地曲率を <InlineMath math="k_g" /> とすると、</p>
                        <BlockMath math="\iint_R K\,dA + \int_{\partial R}k_g\,ds + \sum_i\theta_i = 2\pi" />
                        <p>が成り立つ（Theorem 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>閉曲面のオイラー標数の定義と、大域版ガウス＝ボンネの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>三角形分割の頂点・辺・三角形の個数を <InlineMath math="V, E, F" /> として、<InlineMath math="\chi(M) = V - E + F" /> である（Definition 7.3-1）。向きづけられたコンパクトな正則曲面 <InlineMath math="M" /> では、</p>
                        <BlockMath math="\iint_M K\,dA = 2\pi\,\chi(M)" />
                        <p>が成り立つ（Theorem 7.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>単位球面上の緯線 <InlineMath math="\theta = \pi/3" />（東向き、外向きの法ベクトル）の、測地曲率 <InlineMath math="k_g" />、法曲率 <InlineMath math="k_n" />、空間曲線としての曲率 <InlineMath math="\kappa" /> を求め、<InlineMath math="\kappa^2 = k_g^2 + k_n^2" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>Example 7.1-1 の公式で <InlineMath math="r = 1" />、<InlineMath math="\theta_0 = \pi/3" /> とすると、</p>
                        <BlockMath math="k_g = \cot\tfrac{\pi}{3} = \frac{1}{\sqrt{3}}, \qquad k_n = -1" />
                        <p>である。緯線は、半径 <InlineMath math="\sin\tfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}" /> の円であるから、<InlineMath math="\kappa = \dfrac{2}{\sqrt{3}}" /> である。</p>
                        <BlockMath math="k_g^2 + k_n^2 = \frac{1}{3} + 1 = \frac{4}{3} = \kappa^2" />
                        <p>で、Proposition 7.1-1 (2) が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>半径 <InlineMath math="r" /> の球面上の測地三角形の内角が、<InlineMath math="\pi/2, \pi/2, \pi/3" /> であるとき、その面積を求めよ。</p>
                    <ExerciseSolution>
                        <p>ジラールの定理（Theorem 7.1-2）により、</p>
                        <BlockMath math="A = r^2\Bigl(\frac{\pi}{2} + \frac{\pi}{2} + \frac{\pi}{3} - \pi\Bigr) = \frac{\pi r^2}{3}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>単位球面の極冠 <InlineMath math="R = \{\theta \le \pi/6\}" />（境界は、領域を左に見て東向きにたどる緯線 <InlineMath math="\theta = \pi/6" />）について、<InlineMath math="\displaystyle\iint_R K\,dA" /> と <InlineMath math="\displaystyle\int_{\partial R}k_g\,ds" /> を求め、局所版ガウス＝ボンネの定理を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K = 1" /> で、極冠の面積は <InlineMath math="\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi/6}\sin\theta\,d\theta\,d\varphi = 2\pi\Bigl(1 - \frac{\sqrt{3}}{2}\Bigr)" /> であるから、</p>
                        <BlockMath math="\iint_R K\,dA = 2\pi - \sqrt{3}\,\pi" />
                        <p>である。境界の緯線は、<InlineMath math="k_g = \cot\tfrac{\pi}{6} = \sqrt{3}" />（Example 7.1-1）で、長さは <InlineMath math="2\pi\sin\tfrac{\pi}{6} = \pi" /> であるから、</p>
                        <BlockMath math="\int_{\partial R}k_g\,ds = \sqrt{3}\,\pi" />
                        <p>である。頂点はないので、和は <InlineMath math="(2\pi - \sqrt{3}\,\pi) + \sqrt{3}\,\pi = 2\pi" /> となり、Theorem 7.2-1 が確かめられた。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>向きづけられた閉曲面 <InlineMath math="M" /> で、<InlineMath math="\displaystyle\iint_M K\,dA = -8\pi" /> であるとき、<InlineMath math="M" /> のオイラー標数と種数を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 7.3-1 により、<InlineMath math="2\pi\chi(M) = -8\pi" /> で、<InlineMath math="\chi(M) = -4" /> である。向きづけられた閉曲面では <InlineMath math="\chi = 2 - 2g" /> であるから、<InlineMath math="2 - 2g = -4" /> より、種数は <InlineMath math="g = 3" /> である（Corollary 7.3-1 (1)）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>弧長パラメータ付き曲線 <InlineMath math="\gamma(s)" /> の測地曲率を <InlineMath math="k_g" /> とする。(1) 曲面の向き（<InlineMath math="N" />）を逆にすると、<InlineMath math="k_g" /> の符号が変わること、(2) 曲線の向き（<InlineMath math="\tilde\gamma(s) = \gamma(-s)" />）を逆にすると、<InlineMath math="k_g" /> の符号が変わること、を証明せよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="N" /> を <InlineMath math="-N" /> に取り替えると、<InlineMath math="N \times \gamma'" /> は <InlineMath math="-N \times \gamma'" /> になる。<InlineMath math="\gamma''" /> は変わらないから、<InlineMath math="k_g = \langle \gamma'', N \times \gamma' \rangle" /> は <InlineMath math="-k_g" /> になる（Definition 7.1-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="\tilde\gamma'(s) = -\gamma'(-s)" />、<InlineMath math="\tilde\gamma''(s) = \gamma''(-s)" /> であるから、</p>
                        <BlockMath math="\tilde k_g(s) = \langle \gamma''(-s),\ N \times (-\gamma'(-s)) \rangle = -k_g(-s)" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>半径 <InlineMath math="r" /> の球面上の、<InlineMath math="n" /> 本の測地線の弧で囲まれた単純領域 <InlineMath math="R" />（内角 <InlineMath math="\phi_1, \dots, \phi_n" />）の面積は、</p>
                    <BlockMath math="A(R) = r^2\Bigl(\sum_{i=1}^n\phi_i - (n - 2)\pi\Bigr)" />
                    <p>で与えられることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>球面のガウス曲率は <InlineMath math="K = 1/r^2" /> で一定である（Example 4.3-1）。測地線の弧で囲まれた単純領域に Corollary 7.2-1 を適用すると、</p>
                        <BlockMath math="\iint_R K\,dA = \frac{A(R)}{r^2} = \sum_{i=1}^n\phi_i - (n - 2)\pi" />
                        <p>である。両辺に <InlineMath math="r^2" /> をかければ、主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>球面と同相な、向きづけられた閉曲面 <InlineMath math="M" /> で、ガウス曲率が定数 <InlineMath math="K_0" /> であるものについて、<InlineMath math="K_0 > 0" /> で、面積が <InlineMath math="4\pi/K_0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> は球面と同相であるから、<InlineMath math="\chi(M) = 2" /> である。Theorem 7.3-1 により、</p>
                        <BlockMath math="\iint_M K_0\,dA = K_0\,A(M) = 2\pi\cdot 2 = 4\pi" />
                        <p>である。面積 <InlineMath math="A(M) > 0" /> であるから、<InlineMath math="K_0 = 4\pi/A(M) > 0" /> で、<InlineMath math="A(M) = 4\pi/K_0" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
