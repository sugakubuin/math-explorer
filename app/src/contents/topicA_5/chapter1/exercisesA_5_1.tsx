import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_5_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>確率変数 <InlineMath math="X" /> が値 <InlineMath math="1, 2, 3, 4" /> を、それぞれ確率 <InlineMath math="1/2,\ 1/4,\ 1/8,\ 1/8" /> でとるとき、シャノンエントロピー <InlineMath math="H(X)" /> をビット（対数の底 2）で求めよ。</p>
                    <ExerciseSolution>
                        <p>定義より、次のとおりである。</p>
                        <BlockMath math="H(X) = \tfrac{1}{2} \cdot 1 + \tfrac{1}{4} \cdot 2 + \tfrac{1}{8} \cdot 3 + \tfrac{1}{8} \cdot 3 = 1.75" />
                        <p>したがって、<InlineMath math="H(X) = 1.75" /> ビットである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>2 値の確率分布 <InlineMath math="p = (1/2, 1/2)" /> と <InlineMath math="q = (1/4, 3/4)" /> について、KL ダイバージェンス <InlineMath math="D(p \,\|\, q)" /> と <InlineMath math="D(q \,\|\, p)" /> をビットで求め、両者が一致しないことを確かめよ。ただし、<InlineMath math="\log_2 3 \approx 1.585" /> とする。</p>
                    <ExerciseSolution>
                        <p>定義より、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} D(p \,\|\, q) &= \tfrac{1}{2} \log_2 \tfrac{1/2}{1/4} + \tfrac{1}{2} \log_2 \tfrac{1/2}{3/4} \\ &= \tfrac{1}{2} \cdot 1 + \tfrac{1}{2} (1 - \log_2 3) \approx 0.2075 \end{aligned}" />
                        <BlockMath math="\begin{aligned} D(q \,\|\, p) &= \tfrac{1}{4} \log_2 \tfrac{1/4}{1/2} + \tfrac{3}{4} \log_2 \tfrac{3/4}{1/2} \\ &= -\tfrac{1}{4} + \tfrac{3}{4} (\log_2 3 - 1) \approx 0.1887 \end{aligned}" />
                        <p><InlineMath math="0.2075 \ne 0.1887" /> なので、KL ダイバージェンスは対称ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>2 つの 2 値確率変数 <InlineMath math="X, Y" /> の同時分布が、次のとおりであるとする。</p>
                    <BlockMath math="P(0, 0) = P(1, 1) = \tfrac{3}{8}, \qquad P(0, 1) = P(1, 0) = \tfrac{1}{8}" />
                    <p><InlineMath math="H(X)" />、<InlineMath math="H(X, Y)" />、<InlineMath math="I(X; Y)" /> をビットで求めよ。ただし、<InlineMath math="\log_2 3 \approx 1.585" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> の周辺分布は <InlineMath math="(1/2, 1/2)" /> なので、<InlineMath math="H(X) = 1" /> である。同時分布のエントロピーは、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} H(X, Y) &= 2 \cdot \tfrac{3}{8} \log_2 \tfrac{8}{3} + 2 \cdot \tfrac{1}{8} \log_2 8 \\ &= \tfrac{3}{4} (3 - 1.585) + \tfrac{3}{4} \approx 1.811 \end{aligned}" />
                        <p><InlineMath math="Y" /> の周辺分布も <InlineMath math="(1/2, 1/2)" /> なので、<InlineMath math="I(X; Y) = H(X) + H(Y) - H(X, Y) \approx 2 - 1.811 = 0.189" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="X" /> を <InlineMath math="\{0, 1, 2\}" /> の上の一様分布に従う確率変数とし、<InlineMath math="Y = X \bmod 2" /> とする。<InlineMath math="H(X)" />、<InlineMath math="H(Y)" />、<InlineMath math="H(X \mid Y)" /> を求め、<InlineMath math="H(X) = H(Y) + H(X \mid Y)" /> を確かめよ（Theorem 1.1-1）。ただし、<InlineMath math="\log_2 3 \approx 1.585" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H(X) = \log_2 3 \approx 1.585" /> である。<InlineMath math="Y = 0" /> となるのは <InlineMath math="X \in \{0, 2\}" />（確率 <InlineMath math="2/3" />）、<InlineMath math="Y = 1" /> となるのは <InlineMath math="X = 1" />（確率 <InlineMath math="1/3" />）なので、次のとおりである。</p>
                        <BlockMath math="H(Y) = \tfrac{2}{3} \log_2 \tfrac{3}{2} + \tfrac{1}{3} \log_2 3 = \log_2 3 - \tfrac{2}{3} \approx 0.918" />
                        <p>条件付きエントロピーは、<InlineMath math="Y = 0" /> のとき <InlineMath math="X" /> は 2 値で等確率（1 ビット）、<InlineMath math="Y = 1" /> のとき <InlineMath math="X" /> は確定（0 ビット）なので、<InlineMath math="H(X \mid Y) = \tfrac{2}{3} \cdot 1 + \tfrac{1}{3} \cdot 0 = \tfrac{2}{3}" /> である。</p>
                        <p>したがって、<InlineMath math="H(Y) + H(X \mid Y) = \log_2 3 - \tfrac{2}{3} + \tfrac{2}{3} = \log_2 3 = H(X)" /> で、連鎖律が確かめられた。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>8 個の値をとる確率変数 <InlineMath math="X" /> を、観測 <InlineMath math="Y" /> から推定する。推定値 <InlineMath math="\hat{X}" /> の誤りの確率が <InlineMath math="P_e = 0.1" /> であるとする。ファノの不等式 <InlineMath math="H(X \mid Y) \le h(P_e) + P_e \log_2 (|\mathcal{X}| - 1)" /> を使って、<InlineMath math="H(X \mid Y)" /> の上界をビットで求めよ。さらに <InlineMath math="X" /> が一様分布に従うとき、<InlineMath math="I(X; Y)" /> の下界を求めよ。ただし、<InlineMath math="h(0.1) \approx 0.469" />、<InlineMath math="\log_2 7 \approx 2.807" /> とする（Theorem 1.3-3）。</p>
                    <ExerciseSolution>
                        <p>不等式に <InlineMath math="|\mathcal{X}| = 8" /> を代入すると、次のとおりである。</p>
                        <BlockMath math="H(X \mid Y) \le 0.469 + 0.1 \times 2.807 \approx 0.750" />
                        <p><InlineMath math="X" /> が一様なら <InlineMath math="H(X) = \log_2 8 = 3" /> なので、<InlineMath math="I(X; Y) = H(X) - H(X \mid Y) \ge 3 - 0.750 = 2.250" /> ビットである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>一様な 1 ビット <InlineMath math="X" /> を、誤り確率 <InlineMath math="0.1" /> の 2 値対称通信路に通して <InlineMath math="Y" /> を得て、さらに同じ通信路に通して <InlineMath math="Z" /> を得る（雑音は互いに独立）。<InlineMath math="I(X; Y)" /> と <InlineMath math="I(X; Z)" /> をビットで求め、<InlineMath math="I(X; Z) \le I(X; Y)" /> を確かめよ。ただし、<InlineMath math="h(0.1) \approx 0.469" />、<InlineMath math="h(0.18) \approx 0.680" /> とする（Theorem 1.3-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y = X \oplus N" /> で、<InlineMath math="N \sim \mathrm{Bern}(0.1)" /> は <InlineMath math="X" /> と独立である。<InlineMath math="X" /> が一様なので <InlineMath math="Y" /> も一様で、<InlineMath math="H(Y \mid X) = h(0.1)" /> より、次を得る。</p>
                        <BlockMath math="I(X; Y) = H(Y) - H(Y \mid X) = 1 - h(0.1) \approx 0.531" />
                        <p><InlineMath math="Z = X \oplus N \oplus N'" /> で、<InlineMath math="N \oplus N'" /> が 1 になる確率は <InlineMath math="0.1 \cdot 0.9 + 0.9 \cdot 0.1 = 0.18" /> である。同様にして、次のとおりである。</p>
                        <BlockMath math="I(X; Z) = 1 - h(0.18) \approx 0.320" />
                        <p><InlineMath math="0.320 \le 0.531" /> なので、不等式が確かめられた。雑音を 1 段加えるごとに、<InlineMath math="X" /> についての情報は減る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="X" /> を区間 <InlineMath math="[0, 4]" /> の上の一様分布に従う確率変数とする。微分エントロピー <InlineMath math="h(X)" /> をビットで求めよ。また、<InlineMath math="Y = X/2 + 3" /> の微分エントロピーを求めよ。さらに、区間 <InlineMath math="[0, 1/2]" /> の上の一様分布の微分エントロピーを求め、微分エントロピーが負になりうることを確かめよ（Proposition 1.4-1）。</p>
                    <ExerciseSolution>
                        <p>密度は <InlineMath math="1/4" /> なので、<InlineMath math="\displaystyle h(X) = -\int_0^4 \tfrac{1}{4} \log_2 \tfrac{1}{4}\, dx = \log_2 4 = 2" /> ビットである。</p>
                        <p><InlineMath math="Y = X/2 + 3" /> は区間 <InlineMath math="[3, 5]" /> の上の一様分布（密度 <InlineMath math="1/2" />）なので、<InlineMath math="h(Y) = \log_2 2 = 1" /> である。これは、Proposition 1.4-1 と同じ形の関係式 <InlineMath math="h(aX + b) = h(X) + \log_2 |a|" /> で <InlineMath math="a = 1/2" /> とした値 <InlineMath math="2 - 1 = 1" /> と一致する。</p>
                        <p>区間 <InlineMath math="[0, 1/2]" /> の上の一様分布は、密度が 2 なので、<InlineMath math="h = \log_2 (1/2) = -1" /> ビットである。長さが 1 より小さい区間の一様分布では、微分エントロピーが負になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>離散確率変数 <InlineMath math="X, Y" /> について、<InlineMath math="H(X, Y) \le H(X) + H(Y)" /> が成り立ち、等号が成り立つのは <InlineMath math="X" /> と <InlineMath math="Y" /> が独立のときに限ることを証明せよ。ただし、KL ダイバージェンスについて、<InlineMath math="D(p \,\|\, q) \ge 0" /> で、等号は <InlineMath math="p = q" /> のときに限る、という事実を使ってよい（Theorem 1.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X, Y" /> の同時分布を <InlineMath math="p(x, y)" />、周辺分布を <InlineMath math="p_X, p_Y" /> とし、積分布 <InlineMath math="q(x, y) = p_X(x) p_Y(y)" /> を考える。<InlineMath math="p(x, y) > 0" /> の範囲で、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} D(p \,\|\, q) &= \sum_{x, y} p(x, y) \log \frac{p(x, y)}{p_X(x)\, p_Y(y)} \\ &= -H(X, Y) + H(X) + H(Y) \end{aligned}" />
                        <p>ここで、<InlineMath math="\displaystyle \sum_{x, y} p(x, y) \log p_X(x) = \sum_x p_X(x) \log p_X(x) = -H(X)" />（<InlineMath math="Y" /> の方も同様）を使った。Theorem 1.2-1 より、<InlineMath math="D(p \,\|\, q) \ge 0" /> なので、<InlineMath math="H(X, Y) \le H(X) + H(Y)" /> である。等号が成り立つのは <InlineMath math="D(p \,\|\, q) = 0" />、すなわち <InlineMath math="p = q" />（同時分布が周辺分布の積に等しい、つまり独立）のときに限る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>離散確率変数 <InlineMath math="X, Y, Z" /> について、<InlineMath math="H(X \mid Y, Z) \le H(X \mid Y)" /> が成り立つことを証明せよ。ただし、条件付き相互情報量を <InlineMath math="I(X; Z \mid Y) = H(X \mid Y) - H(X \mid Y, Z)" /> で定め、同時分布を <InlineMath math="p(x, y, z)" /> としたとき、<InlineMath math="D(p \,\|\, q) \ge 0" /> という事実を使ってよい（Definition 1.3-1）。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="y" /> について、条件付き分布 <InlineMath math="p(x, z \mid y)" /> と、積 <InlineMath math="p(x \mid y)\, p(z \mid y)" /> の KL ダイバージェンスを、<InlineMath math="D_y" /> とおく。<InlineMath math="p(x, z \mid y) = p(x \mid y, z)\, p(z \mid y)" /> なので、次が成り立つ。</p>
                        <BlockMath math="D_y = \sum_{x, z} p(x, z \mid y) \log \frac{p(x \mid y, z)}{p(x \mid y)}" />
                        <p>これを <InlineMath math="p(y)" /> で重み付けして和をとると、次のようになる。</p>
                        <BlockMath math="\sum_y p(y)\, D_y = -H(X \mid Y, Z) + H(X \mid Y) = I(X; Z \mid Y)" />
                        <p>各 <InlineMath math="D_y \ge 0" /> なので、<InlineMath math="I(X; Z \mid Y) \ge 0" />、すなわち <InlineMath math="H(X \mid Y, Z) \le H(X \mid Y)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>有限集合上の確率分布 <InlineMath math="p = (p_1, \ldots, p_m)" />（すべて <InlineMath math="p_i > 0" />）について、<InlineMath math="\displaystyle H(p) \ge -\log \sum_{i=1}^{m} p_i^2" /> が成り立つことを証明せよ。ただし、<InlineMath math="D(p \,\|\, q) \ge 0" /> という事実を使ってよい（Theorem 1.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle S = \sum_j p_j^2" /> とおき、<InlineMath math="q_i = p_i^2/S" /> と定める。<InlineMath math="q_i > 0" /> で、<InlineMath math="\displaystyle \sum_i q_i = 1" /> なので、<InlineMath math="q" /> は確率分布である。</p>
                        <p>Theorem 1.2-1 より、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} 0 \le D(p \,\|\, q) &= \sum_i p_i \log \frac{p_i S}{p_i^2} \\ &= \sum_i p_i (\log S - \log p_i) = \log S + H(p) \end{aligned}" />
                        <p>したがって、<InlineMath math="H(p) \ge -\log S" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
