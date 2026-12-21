import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_5_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>誤り確率 <InlineMath math="0.2" /> の 2 元対称通信路 <InlineMath math="\mathrm{BSC}(0.2)" /> と、消失確率 <InlineMath math="0.3" /> の 2 元消失通信路 <InlineMath math="\mathrm{BEC}(0.3)" /> の容量を、ビットで求めよ。ただし、<InlineMath math="h(0.2) \approx 0.722" /> とする（Example 3.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{BSC}(p)" /> の容量は <InlineMath math="1 - h(p)" /> なので、<InlineMath math="C = 1 - 0.722 = 0.278" /> ビットである。</p>
                        <p><InlineMath math="\mathrm{BEC}(\alpha)" /> の容量は <InlineMath math="1 - \alpha" /> なので、<InlineMath math="C = 1 - 0.3 = 0.7" /> ビットである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="\mathrm{BSC}(0.1)" /> の出力を、そのまま <InlineMath math="\mathrm{BSC}(0.2)" /> に入力して得られる通信路の誤り確率を求め、その通信路の容量を求めよ。ただし、<InlineMath math="h(0.26) \approx 0.827" /> とする（Proposition 3.1-1）。</p>
                    <ExerciseSolution>
                        <p>誤りの確率は、どちらか一方だけで誤る確率で、次のとおりである。</p>
                        <BlockMath math="0.1 \times 0.8 + 0.9 \times 0.2 = 0.08 + 0.18 = 0.26" />
                        <p>したがって、全体は <InlineMath math="\mathrm{BSC}(0.26)" /> で、容量は <InlineMath math="1 - h(0.26) \approx 1 - 0.827 = 0.173" /> ビットである。それぞれの通信路の容量 <InlineMath math="1 - h(0.1) \approx 0.531" />、<InlineMath math="1 - h(0.2) \approx 0.278" /> より小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>入力、出力ともに <InlineMath math="\{0, 1, 2\}" /> の通信路が、遷移確率 <InlineMath math="p(y \mid x)" /> の行として、<InlineMath math="x = 0" /> では <InlineMath math="(1/2, 1/3, 1/6)" />、<InlineMath math="x = 1" /> では <InlineMath math="(1/6, 1/2, 1/3)" />、<InlineMath math="x = 2" /> では <InlineMath math="(1/3, 1/6, 1/2)" /> であるとする。この通信路が対称であることを確かめ、容量をビットで求めよ。ただし、<InlineMath math="\log_2 3 \approx 1.585" />、<InlineMath math="\log_2 6 \approx 2.585" /> とする（Theorem 3.2-1）。</p>
                    <ExerciseSolution>
                        <p>どの行も、<InlineMath math="(1/2, 1/3, 1/6)" /> を巡回的に並べ替えたものである。どの列も、<InlineMath math="1/2, 1/6, 1/3" /> などを並べ替えたものなので、通信路は対称である。</p>
                        <p>1 つの行のエントロピーは、次のとおりである。</p>
                        <BlockMath math="H(r) = \tfrac{1}{2} \cdot 1 + \tfrac{1}{3} \cdot 1.585 + \tfrac{1}{6} \cdot 2.585 \approx 1.459" />
                        <p>したがって、容量は <InlineMath math="C = \log_2 3 - H(r) \approx 1.585 - 1.459 = 0.126" /> ビットで、一様な入力分布で達成される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="\mathrm{BSC}(0.1)" /> の上で、1 ビットを 5 回繰り返して送る符号（符号語は <InlineMath math="00000" /> と <InlineMath math="11111" />）を、受信語に最もハミング距離の近い符号語を選ぶ規則で復号する。この符号の率と、誤り確率を求めよ（Proposition 3.1-2）。</p>
                    <ExerciseSolution>
                        <p>1 ビットを 5 回で送るので、率は <InlineMath math="1/5" /> である。最も近い符号語を選ぶ規則は、0 と 1 の多数決と同じである。5 回のうち 3 回以上誤ると、復号を誤る。</p>
                        <BlockMath math="\begin{aligned} P_e &= 10 (0.1)^3 (0.9)^2 + 5 (0.1)^4 (0.9) + (0.1)^5 \\ &= 0.0081 + 0.00045 + 0.00001 = 0.00856 \end{aligned}" />
                        <p>誤り確率は約 <InlineMath math="0.0086" /> である。ただし、率 <InlineMath math="1/5 = 0.2" /> は、容量 <InlineMath math="1 - h(0.1) \approx 0.531" /> よりずっと小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>入力 <InlineMath math="\{0, 1\}" />、出力 <InlineMath math="\{0, 1\}" /> の通信路で、<InlineMath math="x = 0" /> は常に <InlineMath math="y = 0" /> となり、<InlineMath math="x = 1" /> は確率 <InlineMath math="1/2" /> で <InlineMath math="y = 1" />、確率 <InlineMath math="1/2" /> で <InlineMath math="y = 0" /> となる。入力が <InlineMath math="P(X = 1) = 2/5" /> のとき、出力分布 <InlineMath math="q^*" /> を求め、各入力の出力分布 <InlineMath math="W_x" /> との KL ダイバージェンス <InlineMath math="D(W_x \,\|\, q^*)" /> がどちらも等しいことから、この入力が容量を達成することと、容量が <InlineMath math="\log_2 (5/4)" /> であることを導け（Theorem 3.2-2）。</p>
                    <ExerciseSolution>
                        <p>出力が 1 になる確率は <InlineMath math="\tfrac{2}{5} \cdot \tfrac{1}{2} = \tfrac{1}{5}" /> なので、<InlineMath math="q^* = (4/5, 1/5)" /> である。</p>
                        <p><InlineMath math="W_0 = (1, 0)" /> なので、<InlineMath math="D(W_0 \,\|\, q^*) = \log_2 \tfrac{5}{4}" /> である。<InlineMath math="W_1 = (1/2, 1/2)" /> では、次のとおりである。</p>
                        <BlockMath math="D(W_1 \,\|\, q^*) = \tfrac{1}{2} \log_2 \tfrac{5}{8} + \tfrac{1}{2} \log_2 \tfrac{5}{2} = \tfrac{1}{2} \log_2 \tfrac{25}{16} = \log_2 \tfrac{5}{4}" />
                        <p>どちらの入力も確率が正で、2 つの値は等しい。Theorem 3.2-2 により、この入力は容量を達成し、<InlineMath math="C = \log_2 (5/4) \approx 0.322" /> ビットである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>容量 <InlineMath math="C" /> の離散無記憶通信路で、率 <InlineMath math="R" /> の長さ <InlineMath math="n" /> の符号の平均誤り確率 <InlineMath math="P_e" /> は、<InlineMath math="P_e \ge 1 - \dfrac{C}{R} - \dfrac{1}{nR}" /> を満たす。<InlineMath math="\mathrm{BSC}(0.11)" />（容量はほぼ <InlineMath math="0.5" /> ビット）の上で、率 <InlineMath math="R = 0.8" />、長さ <InlineMath math="n = 100" /> の符号について、<InlineMath math="P_e" /> の下界を求めよ。また、<InlineMath math="n \to \infty" /> のとき、この下界はどうなるか（Theorem 3.3-3）。</p>
                    <ExerciseSolution>
                        <p>値を代入すると、次のとおりである。</p>
                        <BlockMath math="P_e \ge 1 - \frac{0.5}{0.8} - \frac{1}{100 \times 0.8} = 0.375 - 0.0125 = 0.3625" />
                        <p><InlineMath math="n \to \infty" /> のとき、<InlineMath math="1/(nR) \to 0" /> なので、下界は <InlineMath math="1 - C/R = 0.375" /> に近づく。すなわち、容量を超える率では、符号を長くしても、誤り確率を <InlineMath math="0.375" /> より小さくできない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>(1) 雑音の分散 <InlineMath math="N" />、電力 <InlineMath math="P" /> の加法的ガウス通信路で <InlineMath math="P/N = 15" /> のとき、容量をビットで求めよ。</p>
                    <p>(2) 雑音の分散が <InlineMath math="N_1 = 1" />、<InlineMath math="N_2 = 3" /> の 2 つの並列ガウス通信路に、全電力 <InlineMath math="P = 4" /> を配分するときの、水の注ぎ込みによる電力配分と容量を求めよ。ただし、<InlineMath math="\log_2 3 \approx 1.585" /> とする（Theorem 3.4-1、Theorem 3.4-3）。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="C = \tfrac{1}{2} \log_2 (1 + 15) = \tfrac{1}{2} \cdot 4 = 2" /> ビットである。</p>
                        <p>(2) 水位 <InlineMath math="\nu" /> が <InlineMath math="N_2 = 3" /> 以上であるとして、<InlineMath math="(\nu - 1) + (\nu - 3) = 4" /> を解くと <InlineMath math="\nu = 4" /> を得る。これは <InlineMath math="3" /> 以上なので、仮定と合っている。電力は <InlineMath math="P_1^* = 3" />、<InlineMath math="P_2^* = 1" /> である。</p>
                        <p>容量は、次のとおりである。</p>
                        <BlockMath math="C = \tfrac{1}{2} \log_2 \bigl( 1 + \tfrac{3}{1} \bigr) + \tfrac{1}{2} \log_2 \bigl( 1 + \tfrac{1}{3} \bigr) = 1 + \tfrac{1}{2} (2 - \log_2 3) \approx 1.208" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>通信路 1（入力 <InlineMath math="X" />、出力 <InlineMath math="Y" />、容量 <InlineMath math="C_1" />）の出力 <InlineMath math="Y" /> を、そのまま通信路 2（容量 <InlineMath math="C_2" />）に入力して、出力 <InlineMath math="Z" /> を得る縦続接続を考える。<InlineMath math="X \to Y \to Z" /> はマルコフ連鎖であり、<InlineMath math="Z \to Y \to X" /> もマルコフ連鎖である。縦続接続した通信路の容量 <InlineMath math="C" /> が <InlineMath math="C \le \min(C_1, C_2)" /> を満たすことを、データ処理不等式を使って証明せよ（Theorem 1.3-2）。</p>
                    <ExerciseSolution>
                        <p>任意の入力分布 <InlineMath math="p(x)" /> をとる。<InlineMath math="X \to Y \to Z" /> に、データ処理不等式を使うと、<InlineMath math="I(X; Z) \le I(X; Y)" /> である。右辺は、通信路 1 の相互情報量なので、<InlineMath math="I(X; Y) \le C_1" /> である。</p>
                        <p><InlineMath math="Z \to Y \to X" /> に、データ処理不等式を使うと、<InlineMath math="I(X; Z) \le I(Y; Z)" /> である。右辺は、通信路 2 に、入力 <InlineMath math="Y" /> の分布を与えたときの相互情報量なので、<InlineMath math="I(Y; Z) \le C_2" /> である。</p>
                        <p>したがって、すべての入力分布で <InlineMath math="I(X; Z) \le \min(C_1, C_2)" /> で、最大値をとれば、<InlineMath math="C \le \min(C_1, C_2)" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>2 つの離散無記憶通信路 <InlineMath math="W_1, W_2" />（容量 <InlineMath math="C_1, C_2" />）を同時に 1 回ずつ使う、積通信路 <InlineMath math="p(y_1, y_2 \mid x_1, x_2) = W_1(y_1 \mid x_1)\, W_2(y_2 \mid x_2)" /> の容量が <InlineMath math="C_1 + C_2" /> であることを証明せよ。ただし、<InlineMath math="H(Y_1, Y_2) \le H(Y_1) + H(Y_2)" /> を使ってよい（Definition 3.2-1）。</p>
                    <ExerciseSolution>
                        <p>(上界) 任意の入力分布 <InlineMath math="p(x_1, x_2)" /> について、通信路が独立なので、<InlineMath math="H(Y_1, Y_2 \mid X_1, X_2) = H(Y_1 \mid X_1) + H(Y_2 \mid X_2)" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} I(X_1, X_2; Y_1, Y_2) &= H(Y_1, Y_2) - H(Y_1, Y_2 \mid X_1, X_2) \\ &\le H(Y_1) + H(Y_2) - H(Y_1 \mid X_1) - H(Y_2 \mid X_2) \\ &= I(X_1; Y_1) + I(X_2; Y_2) \le C_1 + C_2 \end{aligned}" />
                        <p>(下界) <InlineMath math="X_1, X_2" /> を独立にとり、各々が <InlineMath math="W_1, W_2" /> の容量を達成する分布に従うとする。このとき、<InlineMath math="Y_1, Y_2" /> も独立で、上の不等式の等号が成り立ち、<InlineMath math="I(X_1, X_2; Y_1, Y_2) = C_1 + C_2" /> である。したがって、積通信路の容量は <InlineMath math="C_1 + C_2" /> に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="Y = X + Z" />（<InlineMath math="Z \sim N(0, N)" /> は <InlineMath math="X" /> と独立、<InlineMath math="E[X^2] \le P" />）のとき、<InlineMath math="I(X; Y) \le \tfrac{1}{2} \log \bigl( 1 + \tfrac{P}{N} \bigr)" /> が成り立つことを証明せよ。ただし、分散が <InlineMath math="\sigma^2" /> 以下の連続確率変数 <InlineMath math="V" /> について <InlineMath math="h(V) \le \tfrac{1}{2} \log (2\pi e \sigma^2)" />（Theorem 1.4-2）、および <InlineMath math="h(Z) = \tfrac{1}{2} \log (2\pi e N)" /> を使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y = X + Z" /> で <InlineMath math="X, Z" /> が独立なので、<InlineMath math="h(Y \mid X) = h(Z) = \tfrac{1}{2} \log (2\pi e N)" /> である。したがって、<InlineMath math="I(X; Y) = h(Y) - h(Z)" /> である。</p>
                        <p><InlineMath math="Y" /> の分散を評価する。<InlineMath math="E[Z] = 0" /> で、<InlineMath math="X, Z" /> は独立なので、<InlineMath math="E[Y^2] = E[X^2] + 2E[X]E[Z] + E[Z^2] = E[X^2] + N \le P + N" /> である。分散は 2 次の積率以下なので、<InlineMath math="\mathrm{Var}(Y) \le P + N" /> である。</p>
                        <p>したがって、<InlineMath math="h(Y) \le \tfrac{1}{2} \log \bigl( 2\pi e (P + N) \bigr)" /> で、次を得る。</p>
                        <BlockMath math="I(X; Y) \le \tfrac{1}{2} \log \bigl( 2\pi e (P + N) \bigr) - \tfrac{1}{2} \log (2\pi e N) = \tfrac{1}{2} \log \Bigl( 1 + \frac{P}{N} \Bigr)" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
