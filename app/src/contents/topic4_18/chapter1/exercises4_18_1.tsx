import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_18_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>距離空間上の確率測度の列が弱収束することと、確率測度の族が緊密であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mu_n" /> が <InlineMath math="\mu" /> に弱収束するとは、すべての有界連続関数 <InlineMath math="f" /> で <InlineMath math="\displaystyle \int f \, d\mu_n \to \int f \, d\mu" /> となることである（Definition 1.1-1）。</p>
                        <p className="mt-2">族 <InlineMath math="\Pi" /> が緊密であるとは、任意の <InlineMath math="\varepsilon > 0" /> に対してコンパクト集合 <InlineMath math="K" /> があり、すべての <InlineMath math="\mu \in \Pi" /> で <InlineMath math="\mu(K) > 1 - \varepsilon" /> となることである（Definition 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p>実数直線上の <InlineMath math="\mu_n = \delta_{1/n}" /> は <InlineMath math="\delta_0" /> に弱収束する。閉集合 <InlineMath math="\{ 0 \}" /> と開集合 <InlineMath math="(0, \infty)" /> について、上極限と下極限を求め、極限の測度の値と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mu_n(\{ 0 \}) = 0" /> だから上極限は <InlineMath math="0" /> で、<InlineMath math="\delta_0(\{ 0 \}) = 1" /> 以下である。<InlineMath math="\mu_n((0, \infty)) = 1" /> だから下極限は <InlineMath math="1" /> で、<InlineMath math="\delta_0((0,\infty)) = 0" /> 以上である。どちらの不等式も、等号は成り立たない（Theorem 1.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>実数直線で、<InlineMath math="\delta_0" /> と <InlineMath math="\delta_{0.3}" /> のプロホロフ距離と、2次のワッサーシュタイン距離を求めよ。</p>
                    <ExerciseSolution>
                        <p>プロホロフ距離は <InlineMath math="\min(0.3, 1) = 0.3" /> である（Example 1.3-1）。カップリングは点 <InlineMath math="(0, 0.3)" /> に集中するものしかないので、<InlineMath math="W_2 = 0.3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="\mu_n" /> を区間 <InlineMath math="[0, 1/n]" /> の一様分布とする。定義にしたがって <InlineMath math="\mu_n" /> が <InlineMath math="\delta_0" /> に弱収束することを示せ。</p>
                    <ExerciseSolution>
                        <p>有界連続関数 <InlineMath math="f" /> について</p>
                        <BlockMath math="\int f \, d\mu_n - f(0) = \int_0^1 \big( f(u/n) - f(0) \big) \, du" />
                        <p className="mt-2">である。各 <InlineMath math="u" /> で被積分関数は <InlineMath math="0" /> に収束し、有界なので、有界収束定理より右辺は <InlineMath math="0" /> に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\mu_n = (1 - \frac1n) \delta_0 + \frac1n \delta_n" /> とする。弱収束の極限と緊密性を調べ、<InlineMath math="W_1(\mu_n, \delta_0)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>有界連続関数について <InlineMath math="\displaystyle \int f \, d\mu_n = f(0) + (f(n) - f(0))/n \to f(0)" /> だから、<InlineMath math="\mu_n \Rightarrow \delta_0" /> である。収束する列なので緊密である（Theorem 1.2-2）。</p>
                        <p className="mt-2"><InlineMath math="\delta_0" /> とのカップリングは一方を <InlineMath math="0" /> に固定するものだけだから、<InlineMath math="W_1 = n \cdot \frac1n = 1" /> である。弱収束しても、ワッサーシュタイン距離は <InlineMath math="0" /> に収束しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p>実数値確率変数が <InlineMath math="X_n \xrightarrow{d} X" /> で <InlineMath math="P(X = 0) = 0" /> とする。<InlineMath math="X_n^2 \xrightarrow{d} X^2" /> と <InlineMath math="1/X_n \xrightarrow{d} 1/X" /> を示せ。ただし <InlineMath math="X_n = 0" /> のときは <InlineMath math="1/X_n = 0" /> と定める。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h(x) = x^2" /> は連続だから、連続写像定理より前半が従う（Theorem 1.1-2）。</p>
                        <p className="mt-2"><InlineMath math="g(x) = 1/x" />（<InlineMath math="x \neq 0" />）、<InlineMath math="g(0) = 0" /> の不連続点は <InlineMath math="0" /> だけである。<InlineMath math="P(X = 0) = 0" /> より、不連続点の測度は <InlineMath math="0" /> なので、同じ定理より後半が従う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p>正規分布 <InlineMath math="N(m_n, 1)" /> の族が緊密であるための条件は、<InlineMath math="\{ m_n \}" /> が有界であることだと示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|m_n| \leq c" /> ならば、<InlineMath math="Z" /> を標準正規変数として <InlineMath math="P(|m_n + Z| > M) \leq P(|Z| > M - c)" /> で、<InlineMath math="M" /> を大きくすれば一様に小さい。</p>
                        <p className="mt-2"><InlineMath math="m_n" /> が有界でないとする。部分列で <InlineMath math="m_n \to \infty" /> としてよい（負の場合も同じ）。任意の <InlineMath math="M" /> で、大きい <InlineMath math="n" /> では <InlineMath math="P(m_n + Z > M) \geq 1/2" /> となるので、緊密でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>実数直線上の確率測度の列が <InlineMath math="\mu_n \Rightarrow \mu" /> で、<InlineMath math="\displaystyle \sup_n \int x^2 \, \mu_n(dx) = C < \infty" /> とする。このとき <InlineMath math="\displaystyle \int x \, \mu_n(dx) \to \int x \, \mu(dx)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h_M(x) = \max(-M, \min(x, M))" /> は有界連続だから <InlineMath math="\displaystyle \int h_M \, d\mu_n \to \int h_M \, d\mu" /> である。また <InlineMath math="|x - h_M(x)| \leq |x| 1_{\{|x| > M\}} \leq x^2/M" /> より</p>
                        <BlockMath math="\Big| \int x \, d\mu_n - \int h_M \, d\mu_n \Big| \leq \frac{C}{M}" />
                        <p className="mt-2">である。<InlineMath math="\min(x^2, k)" /> の積分の収束と <InlineMath math="k \to \infty" /> より <InlineMath math="\displaystyle \int x^2 \, d\mu \leq C" /> なので、<InlineMath math="\mu" /> についても同じ評価が成り立つ。よって差の上極限は <InlineMath math="2C/M" /> 以下で、<InlineMath math="M" /> は任意だから結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="S" /> を完備可分な距離空間とし、<InlineMath math="\mu_n \Rightarrow \mu" />、<InlineMath math="\nu_n \Rightarrow \nu" /> とする。積測度について <InlineMath math="\mu_n \times \nu_n \Rightarrow \mu \times \nu" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>スコロホッドの表現定理より、分布が <InlineMath math="\mu_n" />、<InlineMath math="\mu" /> で <InlineMath math="X_n \to X" /> a.s. となる確率変数と、分布が <InlineMath math="\nu_n" />、<InlineMath math="\nu" /> で <InlineMath math="Y_n \to Y" /> a.s. となる確率変数がある（Theorem 1.4-1）。2つを積の確率空間の上で考えると、<InlineMath math="(X_n, Y_n)" /> の分布は <InlineMath math="\mu_n \times \nu_n" />、<InlineMath math="(X, Y)" /> の分布は <InlineMath math="\mu \times \nu" /> で、<InlineMath math="(X_n, Y_n) \to (X, Y)" /> a.s. である。</p>
                        <p className="mt-2"><InlineMath math="S \times S" /> 上の有界連続関数 <InlineMath math="f" /> について、有界収束定理より <InlineMath math="E f(X_n, Y_n) \to E f(X, Y)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="\mu_n \Rightarrow \mu" /> とし、<InlineMath math="f : S \to [0, \infty)" /> を下半連続関数とする。このとき次を示せ。</p>
                    <BlockMath math="\liminf_n \int f \, d\mu_n \geq \int f \, d\mu" />
                    <ExerciseSolution>
                        <p>層別表示より <InlineMath math="\displaystyle \int f \, d\mu_n = \int_0^{\infty} \mu_n(f > t) \, dt" /> である。下半連続性より <InlineMath math="\{ f > t \}" /> は開集合なので、<InlineMath math="\displaystyle \liminf_n \mu_n(f > t) \geq \mu(f > t)" /> である（Theorem 1.1-1）。ファトゥの補題より</p>
                        <BlockMath math="\begin{aligned} \liminf_n \int_0^{\infty} \mu_n(f > t) \, dt &\geq \int_0^{\infty} \mu(f > t) \, dt \\ &= \int f \, d\mu \end{aligned}" />
                        <p className="mt-2">を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
