import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_3_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>母数 <InlineMath math="k" /> の第一種完全楕円積分 <InlineMath math="K(k)" /> の定義を述べよ。また <InlineMath math="K(0)" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="K(k) = \int_0^{\pi/2}\frac{d\theta}{\sqrt{1 - k^2\sin^2\theta}}" />
                        <p>である（Definition 1.2-1）。<InlineMath math="k = 0" /> では被積分関数が <InlineMath math="1" /> なので <InlineMath math="K(0) = \pi/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="u = F(\varphi, k)" /> の逆関数を使って <InlineMath math="\mathrm{sn}\,u" /> を定義し、<InlineMath math="\mathrm{sn}" /> の導関数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi = \mathrm{am}\,u" /> を逆関数として <InlineMath math="\mathrm{sn}\,u = \sin\varphi" /> と定める。導関数は <InlineMath math="\mathrm{cn}\,u\,\mathrm{dn}\,u" /> である（Definition 1.4-1、Proposition 1.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>正の数 <InlineMath math="a, b" /> の算術幾何平均 <InlineMath math="M(a, b)" /> を使って、<InlineMath math="K(k)" /> を表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k' = \sqrt{1 - k^2}" /> とすると <InlineMath math="K(k) = \pi/(2M(1, k'))" /> である（Corollary 1.6-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>長半径 <InlineMath math="5" />、短半径 <InlineMath math="3" /> の楕円の周長を、第二種完全楕円積分を使って表せ。</p>
                    <ExerciseSolution>
                        <p>離心率は <InlineMath math="k = \sqrt{1 - 9/25} = 4/5" /> である。周長は <InlineMath math="4 \cdot 5 \cdot E(4/5) = 20E(4/5)" /> である（Example 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="0 < k < 1" /> のとき、積分 <InlineMath math="\displaystyle \int_0^{\pi/2}\sin^2\theta/\sqrt{1 - k^2\sin^2\theta}\,d\theta" /> を <InlineMath math="K(k)" /> と <InlineMath math="E(k)" /> で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta = \sqrt{1 - k^2\sin^2\theta}" /> とすると <InlineMath math="\sin^2\theta = (1 - \Delta^2)/k^2" /> である。したがって</p>
                        <BlockMath math="\int_0^{\pi/2}\frac{\sin^2\theta}{\Delta}\,d\theta = \frac{K - E}{k^2}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="a = 2" />、<InlineMath math="b = 1" /> から算術幾何平均の反復を2回行い、<InlineMath math="M(2, 1)" /> の近似値を求めよ。</p>
                    <ExerciseSolution>
                        <p>1回目は <InlineMath math="a_1 = 1.5" />、<InlineMath math="b_1 = \sqrt2 \approx 1.414214" /> である。2回目は <InlineMath math="a_2 \approx 1.457107" />、<InlineMath math="b_2 = \sqrt{a_1b_1} \approx 1.456475" /> である。よって <InlineMath math="M(2, 1) \approx 1.4568" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>曲線 <InlineMath math="y^2 = 4x^3 - 4x" /> と直線 <InlineMath math="y = 0" /> の交点を求め、アーベルの加法定理が主張する関係を <InlineMath math="\displaystyle \int_O^P dx/y" /> の値 <InlineMath math="u(P)" /> で書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4x(x - 1)(x + 1) = 0" /> より、交点は <InlineMath math="(0,0), (1,0), (-1,0)" /> である。Theorem 1.5-2 より、周期を法として</p>
                        <BlockMath math="u(0,0) + u(1,0) + u(-1,0) \equiv 0" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="0 \le k < 1" /> とする。<InlineMath math="\mathrm{sn}^2u + \mathrm{cn}^2u = 1" /> と <InlineMath math="\mathrm{dn}^2u + k^2\mathrm{sn}^2u = 1" /> を定義から示し、<InlineMath math="y = \mathrm{sn}\,u" /> が <InlineMath math="y'' = -(1+k^2)y + 2k^2y^3" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>第1式は <InlineMath math="\sin^2 + \cos^2 = 1" />、第2式は <InlineMath math="\mathrm{dn}" /> の定義である。<InlineMath math="y' = \mathrm{cn}\,u\,\mathrm{dn}\,u" /> をもう一度微分すると（Proposition 1.4-1）</p>
                        <BlockMath math="\begin{aligned} y'' &= -\mathrm{sn}\,\mathrm{dn}^2 - k^2\,\mathrm{sn}\,\mathrm{cn}^2 \\ &= -y(1 - k^2y^2) - k^2y(1 - y^2) \end{aligned}" />
                        <p>となる。整理すると <InlineMath math="y'' = -(1+k^2)y + 2k^2y^3" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="0 < k < 1" /> とする。<InlineMath math="K(k) = (1 + k_1)K(k_1)" />（<InlineMath math="k_1 = (1-k')/(1+k')" />）を用いて、<InlineMath math="k_n" /> を <InlineMath math="k_0 = k" /> から同じ規則で作ると、<InlineMath math="\displaystyle K(k) = (\pi/2)\prod_{n=1}^{\infty}(1 + k_n)" /> となることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 1.6-2 をくり返すと</p>
                        <BlockMath math="K(k) = K(k_N)\prod_{n=1}^N(1 + k_n)" />
                        <p>である。<InlineMath math="k_1 = k^2/(1+k')^2 \le k^2" /> なので <InlineMath math="k_n \le k^{2^n}" /> となり、<InlineMath math="k_n \to 0" /> である。<InlineMath math="K" /> は <InlineMath math="0" /> で連続だから <InlineMath math="K(k_N) \to \pi/2" /> である。また <InlineMath math="\displaystyle \sum k_n < \infty" /> より無限積は収束する。よって主張が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="P" /> を重根をもたない3次多項式とする。<InlineMath math="\int x^2\,dx/\sqrt{P(x)}" /> は、<InlineMath math="\int x^0\,dx/\sqrt{P}" />、<InlineMath math="\int x\,dx/\sqrt{P}" /> と初等関数の1次結合で表せることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(x) = a_3x^3 + a_2x^2 + a_1x + a_0" />（<InlineMath math="a_3 \ne 0" />）とする。微分すると</p>
                        <BlockMath math="\frac{d}{dx}\sqrt{P} = \frac{3a_3x^2 + 2a_2x + a_1}{2\sqrt{P}}" />
                        <p>である。両辺を積分して <InlineMath math="x^2" /> の項について解くと</p>
                        <BlockMath math="\begin{aligned} \int\frac{x^2}{\sqrt{P}}\,dx &= \frac{2}{3a_3}\sqrt{P} - \frac{2a_2}{3a_3}\int\frac{x}{\sqrt{P}}\,dx \\ &\quad - \frac{a_1}{3a_3}\int\frac{dx}{\sqrt{P}} \end{aligned}" />
                        <p>となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
