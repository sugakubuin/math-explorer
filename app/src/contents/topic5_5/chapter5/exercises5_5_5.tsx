import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_5_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>1 次元の KPZ 方程式 <InlineMath math="\partial_th = \partial_x^2h + (\partial_xh)^2 + \xi" />（<InlineMath math="\xi" /> は時空白色雑音）について、パラボリックなスケーリングのもとで、<InlineMath math="\xi" /> のヘルダー＝ベゾフ正則性が <InlineMath math="-\dfrac32 - \varepsilon" /> であることを用いて、<InlineMath math="h" />、<InlineMath math="\partial_xh" /> の正則性（<InlineMath math="\varepsilon" /> の分を除く）を求めよ。また、積 <InlineMath math="(\partial_xh)^2" /> が、通常の意味で定義できない理由を、正則性の和で説明せよ。（Example 5.1-3、Example 5.1-4）</p>
                    <ExerciseSolution>
                        <p>熱方程式 <InlineMath math="\partial_t - \partial_x^2" /> は、パラボリックなスケーリングで 2 次の正則化効果をもつので、<InlineMath math="h" /> の正則性は <InlineMath math="-\dfrac32 + 2 = \dfrac12" />（より正確には、<InlineMath math="\dfrac12 - \varepsilon" />）である。<InlineMath math="\partial_xh" /> の正則性は、さらに 1 を引いて、<InlineMath math="-\dfrac12" />（より正確には、<InlineMath math="-\dfrac12 - \varepsilon" />）である。</p>
                        <p>2 つの分布 <InlineMath math="f \in \mathcal{C}^\alpha" />、<InlineMath math="g \in \mathcal{C}^\beta" /> の積は、<InlineMath math="\alpha + \beta > 0" /> のとき、通常の意味で定義できる。<InlineMath math="(\partial_xh)^2" /> では、<InlineMath math="\alpha = \beta = -\dfrac12 - \varepsilon" /> で、和が <InlineMath math="-1 - 2\varepsilon < 0" /> である。したがって、積は定義できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>中心化されたガウス変数 <InlineMath math="Z \sim N(0, c)" />（<InlineMath math="c > 0" />）について、ウィック冪 <InlineMath math=":Z^2: = Z^2 - c" /> の期待値と分散を求めよ。<InlineMath math="c = 1.4288" /> のとき、分散の値も求めよ。（Definition 5.1-3、Example 5.1-6）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="EZ^2 = c" /> なので、<InlineMath math="E[:Z^2:] = c - c = 0" /> である。分散は、<InlineMath math="E[(Z^2 - c)^2] = EZ^4 - 2cEZ^2 + c^2 = 3c^2 - 2c^2 + c^2 = 2c^2" /> である。</p>
                        <p><InlineMath math="c = 1.4288" /> では、<InlineMath math="2c^2 \approx 2 \times 2.0415 = 4.083" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>平面の閉曲線 <InlineMath math="\gamma" /> に対するレヴィの面積 <InlineMath math="\mathbb{A} = \dfrac12\displaystyle\oint(x\,dy - y\,dx)" /> の意味を述べ、2 辺の長さが <InlineMath math="2" /> と <InlineMath math="3" /> の長方形を、反時計回りに 1 周する経路の面積を求めよ。時計回りの場合の符号も答えよ。（Example 5.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{A}" /> は、閉曲線が囲む領域の、符号つきの面積である。反時計回りに囲む領域は正、時計回りは負である。</p>
                        <p>長方形 <InlineMath math="[0, 2] \times [0, 3]" /> を反時計回りに 1 周すると、<InlineMath math="\mathbb{A} = 2 \times 3 = 6" /> である。時計回りでは、<InlineMath math="-6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>2 次元の <InlineMath math="\Phi^4" /> 方程式で、ウィック定数が <InlineMath math="c_N = \dfrac{1}{2\pi}\ln N + 1.0617" />（<InlineMath math="N" /> は空間の切断の波数）で近似されるとき、<InlineMath math="c_N \ge 3" /> となる最小の <InlineMath math="N" /> のおおよその値を求めよ。<InlineMath math="N = 80" /> のときの <InlineMath math="c_N" /> の値も求めよ。（Example 5.1-6）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N = 80" /> では、<InlineMath math="\ln80 \approx 4.382" /> なので、<InlineMath math="c_{80} \approx \dfrac{4.382}{2\pi} + 1.0617 \approx 0.6974 + 1.0617 = 1.759" /> である。</p>
                        <p><InlineMath math="c_N \ge 3" /> は、<InlineMath math="\ln N \ge (3 - 1.0617) \cdot 2\pi \approx 12.18" />、すなわち <InlineMath math="N \ge e^{12.18} \approx 1.9 \times 10^5" /> と同値である。<InlineMath math="N" /> の増大に対して、<InlineMath math="c_N" /> は対数的にしか増えないが、<InlineMath math="N \to \infty" /> で発散する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="Z \sim N(0, c)" /> について、3 次のウィック冪 <InlineMath math=":Z^3: = Z^3 - 3cZ" /> の期待値と分散を求めよ。<InlineMath math="c = 1.4288" /> のとき、分散の値も求めよ。必要なら、<InlineMath math="EZ^2 = c" />、<InlineMath math="EZ^4 = 3c^2" />、<InlineMath math="EZ^6 = 15c^3" /> を用いてよい。（Proposition 5.5-1、Example 5.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E[:Z^3:] = EZ^3 - 3cEZ = 0" /> である（奇数次モーメントは <InlineMath math="0" />）。分散は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} E\bigl[(Z^3 - 3cZ)^2\bigr] &= EZ^6 - 6cEZ^4 + 9c^2EZ^2 \\ &= 15c^3 - 18c^3 + 9c^3 = 6c^3 \end{aligned}" />
                        <p><InlineMath math="c = 1.4288" /> では、<InlineMath math="c^3 \approx 2.9169" /> なので、<InlineMath math="6c^3 \approx 17.50" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>区間 <InlineMath math="[0, 1]" /> を <InlineMath math="n" /> 等分した分点 <InlineMath math="t_i = i/n" /> について、芽（germ）<InlineMath math="\Xi_{s,t} = s^2(t - s)" /> のリーマン和 <InlineMath math="\displaystyle\sum_{i=0}^{n-1}\Xi_{t_i, t_{i+1}}" /> を求め、その極限が <InlineMath math="\displaystyle\int_0^1s^2\,ds = \dfrac13" /> であることを確かめよ。<InlineMath math="n = 4" /> のときの値と、極限との誤差も求めよ。（Lemma 5.2-1、Example 5.2-5）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Xi_{t_i, t_{i+1}} = \dfrac{i^2}{n^2}\cdot\dfrac1n" /> なので、次を得る。</p>
                        <BlockMath math="\begin{aligned} \sum_{i=0}^{n-1}\frac{i^2}{n^3} &= \frac{1}{n^3}\cdot\frac{(n-1)n(2n-1)}{6} \\ &= \frac{(n-1)(2n-1)}{6n^2} \end{aligned}" />
                        <p><InlineMath math="n \to \infty" /> で、これは <InlineMath math="\dfrac{2n^2}{6n^2} = \dfrac13" /> に近づく。<InlineMath math="n = 4" /> では、<InlineMath math="\dfrac{3 \cdot 7}{6 \cdot 16} = \dfrac{21}{96} = 0.21875" /> で、極限 <InlineMath math="\dfrac13" /> との誤差は <InlineMath math="0.1146" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>1 次元のブラウン運動 <InlineMath math="B" /> の 2 次の反復積分について、伊藤の持ち上げ <InlineMath math="\displaystyle \mathbb{X}^{\mathrm{It\hat o}}_{0,t} = \displaystyle\int_0^tB\,dB = \dfrac{B(t)^2 - t}{2}" /> と、ストラトノビッチの持ち上げ <InlineMath math="\mathbb{X}^{\mathrm{Strat}}_{0,t} = \dfrac{B(t)^2}{2}" /> の差を求めよ。<InlineMath math="t = 2" /> の期待値を、両者について求めよ。（Example 5.2-3）</p>
                    <ExerciseSolution>
                        <p>差は <InlineMath math="\mathbb{X}^{\mathrm{Strat}}_{0,t} - \mathbb{X}^{\mathrm{It\hat o}}_{0,t} = \dfrac t2" />（確定的）である。</p>
                        <p><InlineMath math="EB(t)^2 = t" /> なので、伊藤の持ち上げの期待値は <InlineMath math="\dfrac{t - t}{2} = 0" /> である。ストラトノビッチの持ち上げの期待値は <InlineMath math="\dfrac t2" /> で、<InlineMath math="t = 2" /> では <InlineMath math="1" /> である。したがって、<InlineMath math="t = 2" /> で、伊藤の持ち上げの期待値は <InlineMath math="0" />、ストラトノビッチの持ち上げの期待値は <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>区間 <InlineMath math="[0, T]" /> 上の 2 変数関数 <InlineMath math="J_{s,t}" />（<InlineMath math="0 \le s \le t \le T" />）が、加法性 <InlineMath math="J_{s,t} = J_{s,u} + J_{u,t}" />（<InlineMath math="s \le u \le t" />）を満たし、ある <InlineMath math="C" /> と <InlineMath math="\theta > 1" /> で <InlineMath math="|J_{s,t}| \le C|t - s|^\theta" /> を満たすとする。このとき <InlineMath math="J \equiv 0" /> であることを証明せよ。また、これを用いて、縫い合わせの補題の一意性（芽 <InlineMath math="\Xi" /> に対する加法的な <InlineMath math="I" /> で <InlineMath math="|I_{s,t} - \Xi_{s,t}| \le C'|t - s|^\theta" /> となるものがたかだか 1 つ）を導け。（Lemma 5.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s < t" /> を固定し、<InlineMath math="[s, t]" /> を <InlineMath math="n" /> 等分する。加法性を繰り返し使うと、<InlineMath math="\displaystyle J_{s,t} = \displaystyle\sum_{i=0}^{n-1}J_{t_i, t_{i+1}}" />（<InlineMath math="t_i = s + i(t - s)/n" />）である。したがって、次を得る。</p>
                        <BlockMath math="|J_{s,t}| \le \sum_{i=0}^{n-1}C\Bigl(\frac{t - s}{n}\Bigr)^\theta = C|t - s|^\theta n^{1 - \theta}" />
                        <p><InlineMath math="\theta > 1" /> なので、<InlineMath math="n \to \infty" /> で右辺は <InlineMath math="0" /> に収束する。よって、<InlineMath math="J_{s,t} = 0" /> である。</p>
                        <p>一意性を示す。<InlineMath math="I" />、<InlineMath math="I'" /> がともに加法的で、<InlineMath math="|I_{s,t} - \Xi_{s,t}| \le C'|t - s|^\theta" />、<InlineMath math="|I'_{s,t} - \Xi_{s,t}| \le C'|t - s|^\theta" /> を満たすとする。<InlineMath math="J = I - I'" /> は加法的で、<InlineMath math="|J_{s,t}| \le 2C'|t - s|^\theta" /> である。上の結果により <InlineMath math="J \equiv 0" /> で、<InlineMath math="I = I'" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="X, Y" /> が、ともに分散 <InlineMath math="c" /> の中心化された同時ガウス変数で、共分散 <InlineMath math="\rho = E[XY]" /> をもつとする。ウィック冪 <InlineMath math=":X^2: = X^2 - c" />、<InlineMath math=":Y^2: = Y^2 - c" /> について、<InlineMath math="E\bigl[:X^2::Y^2:\bigr] = 2\rho^2" /> を証明せよ。ここで、同時ガウス変数の 4 次モーメントについての公式 <InlineMath math="E[X^2Y^2] = EX^2\,EY^2 + 2(E[XY])^2" /> を用いてよい。（Definition 5.1-3、Proposition 5.5-1）</p>
                    <ExerciseSolution>
                        <p>展開すると、次を得る。</p>
                        <BlockMath math="E\bigl[(X^2 - c)(Y^2 - c)\bigr] = E[X^2Y^2] - cEX^2 - cEY^2 + c^2" />
                        <p><InlineMath math="EX^2 = EY^2 = c" /> で、公式より <InlineMath math="E[X^2Y^2] = c^2 + 2\rho^2" /> なので、次のようになる。</p>
                        <BlockMath math="E\bigl[:X^2::Y^2:\bigr] = c^2 + 2\rho^2 - c^2 - c^2 + c^2 = 2\rho^2" />
                        <p>特に <InlineMath math="X = Y" />（<InlineMath math="\rho = c" />）では、<InlineMath math="2c^2" /> で、Example 5.5-1 の分散と一致する。また、<InlineMath math="X" /> と <InlineMath math="Y" /> が独立（<InlineMath math="\rho = 0" />）なら、<InlineMath math=":X^2:" /> と <InlineMath math=":Y^2:" /> は無相関（<InlineMath math="E[:X^2::Y^2:] = 0" />）である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="Z \sim N(0, c)" /> と <InlineMath math="\delta \in \mathbb{R}" />（<InlineMath math="c + \delta > 0" />）について、ウィック冪を、定数 <InlineMath math="c" /> に対する <InlineMath math=":Z^3:_c = Z^3 - 3cZ" /> と、定数 <InlineMath math="c' = c + \delta" /> に対する <InlineMath math=":Z^3:_{c'} = Z^3 - 3c'Z" /> で定める。このとき <InlineMath math=":Z^3:_{c'} = :Z^3:_c - 3\delta Z" /> であることを示し、<InlineMath math="E\bigl|:Z^3:_{c'} - :Z^3:_c\bigr|^2 = 9\delta^2c" /> を証明せよ。また、これが、繰り込み定数の取り方の違いが、方程式の線形項（質量項）の違いとして現れることを意味する理由を述べよ。（Example 5.6-4）</p>
                    <ExerciseSolution>
                        <p>定義から、<InlineMath math=":Z^3:_{c'} = Z^3 - 3(c + \delta)Z = (Z^3 - 3cZ) - 3\delta Z = :Z^3:_c - 3\delta Z" /> である。</p>
                        <p>したがって、<InlineMath math=":Z^3:_{c'} - :Z^3:_c = -3\delta Z" /> で、<InlineMath math="E\bigl|{-3\delta Z}\bigr|^2 = 9\delta^2EZ^2 = 9\delta^2c" /> である。</p>
                        <p><InlineMath math="\Phi^4" /> 方程式 <InlineMath math="\partial_tu = \Delta u - :u^3: + \xi" /> で、非線形項 <InlineMath math=":u^3:" /> のウィック定数を <InlineMath math="c" /> から <InlineMath math="c'" /> に変えると、方程式の右辺は、<InlineMath math="-:u^3:" /> の符号により <InlineMath math="+3\delta u" /> だけ変わる（<InlineMath math="u" /> を <InlineMath math="Z" /> とみなしたとき）。これは、<InlineMath math="u" /> に比例する線形項で、質量項の係数の変更に当たる。したがって、定数の取り方の違いは、有限な質量項の違いとして現れる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
