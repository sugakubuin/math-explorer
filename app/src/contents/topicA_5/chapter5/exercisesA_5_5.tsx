import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_5_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>2 値の確率変数の組 <InlineMath math="(X, Y)" /> の同時分布が <InlineMath math="P(0, 0) = P(1, 1) = 3/8" />、<InlineMath math="P(0, 1) = P(1, 0) = 1/8" /> であるとする。<InlineMath math="X^n" /> と <InlineMath math="Y^n" /> を別々の符号器で圧縮して、まとめて復号するとき、<InlineMath math="(R_1, R_2) = (1, 1)" />、<InlineMath math="(0.9, 0.9)" />、<InlineMath math="(1.0, 0.82)" /> のうち、誤り確率を 0 に近づけられる可能性のある組はどれか。ただし、<InlineMath math="h(1/4) \approx 0.811" />、<InlineMath math="H(X, Y) \approx 1.811" /> とする（Theorem 5.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X, Y" /> の周辺分布は一様で、<InlineMath math="P(X \ne Y) = 1/4" /> なので、<InlineMath math="H(X \mid Y) = H(Y \mid X) = h(1/4) \approx 0.811" /> である。領域は、<InlineMath math="R_1 \ge 0.811" />、<InlineMath math="R_2 \ge 0.811" />、<InlineMath math="R_1 + R_2 \ge 1.811" /> で与えられる。</p>
                        <p><InlineMath math="(1, 1)" /> は、3 つの条件をすべて満たす（和は 2）。<InlineMath math="(0.9, 0.9)" /> は、和が <InlineMath math="1.8 < 1.811" /> なので、満たさない。<InlineMath math="(1.0, 0.82)" /> は、<InlineMath math="1.0 \ge 0.811" />、<InlineMath math="0.82 \ge 0.811" />、和が <InlineMath math="1.82 \ge 1.811" /> なので、満たす。</p>
                        <p>したがって、可能性があるのは、<InlineMath math="(1, 1)" /> と <InlineMath math="(1.0, 0.82)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>2 人の送り手が 2 値の入力 <InlineMath math="X_1, X_2" /> を送り、受け手が <InlineMath math="Y = X_1 \oplus X_2" />（排他的論理和）を受け取る多元接続通信路で、入力を、独立で一様な 2 値にとる。<InlineMath math="I(X_1; Y \mid X_2)" />、<InlineMath math="I(X_2; Y \mid X_1)" />、<InlineMath math="I(X_1, X_2; Y)" /> を求め、容量領域を定める 3 つの不等式 <InlineMath math="R_1 \le I(X_1; Y \mid X_2)" />、<InlineMath math="R_2 \le I(X_2; Y \mid X_1)" />、<InlineMath math="R_1 + R_2 \le I(X_1, X_2; Y)" /> が定める領域を答えよ（Theorem 5.1-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X_2" /> を与えると、<InlineMath math="Y" /> から <InlineMath math="X_1" /> が一意に決まるので、<InlineMath math="I(X_1; Y \mid X_2) = H(X_1) = 1" /> である。同様に <InlineMath math="I(X_2; Y \mid X_1) = 1" /> である。</p>
                        <p><InlineMath math="Y" /> は一様な 1 ビットで、<InlineMath math="(X_1, X_2)" /> から決まるので、<InlineMath math="I(X_1, X_2; Y) = H(Y) = 1" /> である。</p>
                        <p>領域は、<InlineMath math="R_1 \le 1" />、<InlineMath math="R_2 \le 1" />、<InlineMath math="R_1 + R_2 \le 1" /> で、2 点 <InlineMath math="(1, 0)" />、<InlineMath math="(0, 1)" /> と原点を結ぶ三角形になる。2 人合わせても、1 ビットしか送れない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>頂点 <InlineMath math="s, a, b, t" /> と、辺 <InlineMath math="s \to a" />（容量 3）、<InlineMath math="s \to b" />（容量 2）、<InlineMath math="a \to b" />（容量 1）、<InlineMath math="a \to t" />（容量 1）、<InlineMath math="b \to t" />（容量 3）をもつネットワークで、最大フローの値と、最小カットを求めよ（Theorem 5.4-1）。</p>
                    <ExerciseSolution>
                        <p>フローの例として、<InlineMath math="s \to a" /> に 2、<InlineMath math="s \to b" /> に 2、<InlineMath math="a \to t" /> に 1、<InlineMath math="a \to b" /> に 1、<InlineMath math="b \to t" /> に 3 を流す。頂点 <InlineMath math="a" /> では、流入 2、流出 <InlineMath math="1 + 1 = 2" />、頂点 <InlineMath math="b" /> では、流入 <InlineMath math="2 + 1 = 3" />、流出 3 で、保存則を満たす。<InlineMath math="t" /> に入る量は <InlineMath math="1 + 3 = 4" /> である。</p>
                        <p>カット <InlineMath math="S = \{s, a\}" /> から出る辺は、<InlineMath math="s \to b" />（2）、<InlineMath math="a \to b" />（1）、<InlineMath math="a \to t" />（1）で、容量の和は 4 である。弱双対性より、フローの値は 4 以下なので、最大フローは 4、最小カットは <InlineMath math="S = \{s, a\}" />（容量 4）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>雑音の分散 <InlineMath math="N = 1" />、電力 <InlineMath math="P_1 = 3" />、<InlineMath math="P_2 = 1" /> のガウス多元接続通信路で、容量領域が <InlineMath math="R_1 \le \tfrac{1}{2} \log_2 (1 + P_1/N)" />、<InlineMath math="R_2 \le \tfrac{1}{2} \log_2 (1 + P_2/N)" />、<InlineMath math="R_1 + R_2 \le \tfrac{1}{2} \log_2 (1 + (P_1 + P_2)/N)" /> で与えられることを使い、3 つの上界の値と、領域の 2 つの角の点を求めよ。ただし、<InlineMath math="\log_2 5 \approx 2.322" />、<InlineMath math="\log_2 2.5 \approx 1.322" /> とする（Proposition 5.1-1）。</p>
                    <ExerciseSolution>
                        <p>3 つの上界は、<InlineMath math="R_1 \le \tfrac{1}{2} \log_2 4 = 1" />、<InlineMath math="R_2 \le \tfrac{1}{2} \log_2 2 = 0.5" />、<InlineMath math="R_1 + R_2 \le \tfrac{1}{2} \log_2 5 \approx 1.161" /> である。</p>
                        <p>角の点は、<InlineMath math="R_1 = 1" /> のとき <InlineMath math="R_2 = 1.161 - 1 = 0.161" /> で <InlineMath math="(1,\ 0.161)" />、<InlineMath math="R_2 = 0.5" /> のとき <InlineMath math="R_1 = 1.161 - 0.5 = 0.661" /> で <InlineMath math="(0.661,\ 0.5)" /> である。後者は、<InlineMath math="\tfrac{1}{2} \log_2 (1 + 3/2) = \tfrac{1}{2} \cdot 1.322 = 0.661" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="X" /> を一様な 2 値の確率変数とし、<InlineMath math="Y = X \oplus N" />（<InlineMath math="N \sim \mathrm{Bernoulli}(0.1)" /> は <InlineMath math="X" /> と独立）とする。<InlineMath math="Y^n" /> を、符号器 2 が率 <InlineMath math="R_2 = H(Y) = 1" /> で圧縮して復号器に送るとき、<InlineMath math="X^n" /> を送る符号器 1 の最小の率 <InlineMath math="R_1" /> を求め、2 つの源を別々に（互いに相手の情報なしに）圧縮して、独立なものとして復号する場合の合計の率と、比べよ。ただし、<InlineMath math="h(0.1) \approx 0.469" /> とする（Theorem 5.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y" /> も一様なので <InlineMath math="H(Y) = 1" /> である。<InlineMath math="H(X \mid Y) = H(N) = h(0.1) \approx 0.469" /> なので、<InlineMath math="R_1 \ge 0.469" /> で、最小の率は <InlineMath math="R_1 = 0.469" /> である。</p>
                        <p>合計の率は <InlineMath math="0.469 + 1 = 1.469 = H(X, Y)" /> で、領域の条件 <InlineMath math="R_1 + R_2 \ge H(X, Y)" /> と等しい。</p>
                        <p>相手の情報を使わずに、別々に圧縮して、別々に復号する場合は、<InlineMath math="R_1 = H(X) = 1" />、<InlineMath math="R_2 = H(Y) = 1" /> で、合計は 2 である。符号器どうしが連絡しなくても、復号器がまとめて復号すれば、合計を <InlineMath math="2 - 1.469 = 0.531" /> ビット減らせる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>受け手 1 の出力が <InlineMath math="Y_1 = X \oplus N_1" />（<InlineMath math="N_1 \sim \mathrm{Bernoulli}(0.1)" />）、受け手 2 の出力が <InlineMath math="Y_2 = Y_1 \oplus N_2" />（<InlineMath math="N_2 \sim \mathrm{Bernoulli}(0.25)" />）の、物理的に劣化した放送通信路で、<InlineMath math="U" /> を一様な 2 値、<InlineMath math="X = U \oplus V" />（<InlineMath math="V \sim \mathrm{Bernoulli}(0.1)" /> は <InlineMath math="U" /> と独立）とするときの、<InlineMath math="R_2 \le I(U; Y_2)" /> と <InlineMath math="R_1 \le I(X; Y_1 \mid U)" /> の上界をビットで求めよ。ただし、<InlineMath math="h(0.1) \approx 0.469" />、<InlineMath math="h(0.18) \approx 0.680" />、<InlineMath math="h(0.34) \approx 0.925" /> とし、2 値の対称な通信路の誤り確率の合成は、<InlineMath math="a * b = a(1 - b) + (1 - a) b" /> で表されることを使ってよい（Theorem 5.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y_2 = U \oplus V \oplus N_1 \oplus N_2" /> で、雑音 <InlineMath math="V \oplus N_1 \oplus N_2" /> が 1 になる確率は、<InlineMath math="0.1 * 0.1 * 0.25" /> である。<InlineMath math="0.1 * 0.1 = 0.1 \cdot 0.9 + 0.9 \cdot 0.1 = 0.18" /> で、<InlineMath math="0.18 * 0.25 = 0.18 \cdot 0.75 + 0.82 \cdot 0.25 = 0.135 + 0.205 = 0.34" /> である。<InlineMath math="U" /> が一様なので、<InlineMath math="I(U; Y_2) = 1 - h(0.34) \approx 1 - 0.925 = 0.075" /> である。</p>
                        <p><InlineMath math="U" /> を与えると、<InlineMath math="Y_1 = U \oplus (V \oplus N_1)" /> の雑音は、確率 <InlineMath math="0.18" /> で 1 になる。<InlineMath math="X" /> も与えると、雑音 <InlineMath math="N_1" /> だけが残る。したがって、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} I(X; Y_1 \mid U) &= H(Y_1 \mid U) - H(Y_1 \mid X, U) \\ &= h(0.18) - h(0.1) \approx 0.680 - 0.469 = 0.211 \end{aligned}" />
                        <p>すなわち、受け手 2 に約 0.075 ビット、受け手 1 に約 0.211 ビットを、同時に送れる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>バタフライ・ネットワークは、頂点 <InlineMath math="s, u_1, u_2, w, x, t_1, t_2" /> と、容量 1 の辺 <InlineMath math="s \to u_1" />、<InlineMath math="s \to u_2" />、<InlineMath math="u_1 \to t_1" />、<InlineMath math="u_2 \to t_2" />、<InlineMath math="u_1 \to w" />、<InlineMath math="u_2 \to w" />、<InlineMath math="w \to x" />、<InlineMath math="x \to t_1" />、<InlineMath math="x \to t_2" /> をもつ。<InlineMath math="s \to u_1" /> でビット <InlineMath math="a" />、<InlineMath math="s \to u_2" /> でビット <InlineMath math="b" /> を送り、<InlineMath math="u_1, u_2" /> は受け取ったビットを、出ていく辺にそのまま送り、<InlineMath math="w" /> は 2 つの入力の排他的論理和 <InlineMath math="a \oplus b" /> を送る。2 つの受け手 <InlineMath math="t_1, t_2" /> が、それぞれ <InlineMath math="(a, b)" /> を復元できることを示せ（Example 5.4-3）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t_1" /> は、<InlineMath math="u_1 \to t_1" /> から <InlineMath math="a" />、<InlineMath math="x \to t_1" /> から <InlineMath math="a \oplus b" /> を受け取る。したがって、<InlineMath math="b = a \oplus (a \oplus b)" /> で、<InlineMath math="(a, b)" /> を復元できる。</p>
                        <p><InlineMath math="t_2" /> は、<InlineMath math="u_2 \to t_2" /> から <InlineMath math="b" />、<InlineMath math="x \to t_2" /> から <InlineMath math="a \oplus b" /> を受け取り、<InlineMath math="a = b \oplus (a \oplus b)" /> で、<InlineMath math="(a, b)" /> を復元できる。</p>
                        <p>こうして、各辺 1 ビットの容量で、2 ビットを、両方の受け手に同時に届けられる。ルーティングだけでは、これはできない（Proposition 5.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>多元接続通信路で、率の組 <InlineMath math="(R_1, R_2)" /> と <InlineMath math="(R_1', R_2')" /> が、どちらも達成可能であるとき（誤り確率を 0 に近づける符号の列がある）、任意の <InlineMath math="\lambda \in [0, 1]" /> について、<InlineMath math="\lambda (R_1, R_2) + (1 - \lambda)(R_1', R_2')" /> も達成可能であることを証明せよ（時間分割、Definition 5.1-1）。</p>
                    <ExerciseSolution>
                        <p>長さ <InlineMath math="n" /> の符号を、長さ <InlineMath math="n_1 = \lfloor \lambda n \rfloor" /> と <InlineMath math="n_2 = n - n_1" /> に分けて、前半では、率 <InlineMath math="(R_1, R_2)" /> の長さ <InlineMath math="n_1" /> の符号を、後半では、率 <InlineMath math="(R_1', R_2')" /> の長さ <InlineMath math="n_2" /> の符号を使う。各送り手のメッセージは、2 つの部分 <InlineMath math="(W_k^{a}, W_k^{b})" /> の組で、数は <InlineMath math="2^{n_1 R_k} \cdot 2^{n_2 R_k'}" /> である。</p>
                        <p>全体の率は、<InlineMath math="\tfrac{1}{n} (n_1 R_k + n_2 R_k') \to \lambda R_k + (1 - \lambda) R_k'" /> である（<InlineMath math="n \to \infty" />）。通信路が無記憶なので、前半と後半は、互いに独立に働く。メッセージの各部分は独立で一様なので、全体の誤りの確率は、前半の誤りと、後半の誤りの和以下であり、どちらも 0 に収束するので、全体の誤り確率も 0 に収束する。</p>
                        <p>したがって、<InlineMath math="\lambda (R_1, R_2) + (1 - \lambda)(R_1', R_2')" /> は達成可能である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>有限体 <InlineMath math="\mathbb{F}_q" /> の元を成分とする <InlineMath math="2 \times 2" /> 行列 <InlineMath math="M" /> を、4 つの成分を独立で一様にとって作る。<InlineMath math="M" /> が正則である確率が <InlineMath math="(1 - 1/q)(1 - 1/q^2)" /> であることを証明し、これが <InlineMath math="1 - 2/q" /> 以上であることを示せ。さらに、2 つの受け手が、それぞれ別々にこの形の行列を受け取る（各行列は一様、2 つの行列の間の関係は問わない）とき、両方が正則になる確率が <InlineMath math="1 - 4/q" /> 以上であることを示せ（Theorem 5.4-3）。</p>
                    <ExerciseSolution>
                        <p>1 行目が <InlineMath math="(0, 0)" /> でない確率は、<InlineMath math="(q^2 - 1)/q^2 = 1 - 1/q^2" /> である。1 行目を固定したとき、2 行目が、1 行目のスカラー倍（<InlineMath math="q" /> 通り）でない確率は、<InlineMath math="(q^2 - q)/q^2 = 1 - 1/q" /> である。2 つの行が一次独立であることと、正則であることは同値なので、正則である確率は <InlineMath math="(1 - 1/q^2)(1 - 1/q)" /> である。</p>
                        <p>この値は、<InlineMath math="(1 - a)(1 - b) \ge 1 - a - b" /> を使うと、<InlineMath math="1 - 1/q - 1/q^2 \ge 1 - 2/q" /> 以上である。</p>
                        <p>各受け手の行列が正則でない確率は <InlineMath math="2/q" /> 以下なので、少なくとも一方が正則でない確率は、和集合の上界より <InlineMath math="4/q" /> 以下である。したがって、両方が正則になる確率は <InlineMath math="1 - 4/q" /> 以上である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>物理的に劣化した放送通信路で、<InlineMath math="U \to X \to Y_1 \to Y_2" /> がマルコフ連鎖であるとき、<InlineMath math="I(U; Y_2) \le I(X; Y_2)" /> と <InlineMath math="I(X; Y_1 \mid U) \le I(X; Y_1)" /> が成り立つことを証明せよ。これは、容量領域の定理で得られる率が、受け手 2 では <InlineMath math="\max I(X; Y_2)" />、受け手 1 では <InlineMath math="\max I(X; Y_1)" /> を超えないことを意味する（Theorem 5.3-1）。</p>
                    <ExerciseSolution>
                        <p>1 つ目：<InlineMath math="U \to X \to Y_2" /> もマルコフ連鎖なので（<InlineMath math="Y_2" /> は <InlineMath math="Y_1" /> を通して、<InlineMath math="X" /> だけに依存する）、データ処理不等式（Theorem 1.3-2）より、<InlineMath math="I(U; Y_2) \le I(X; Y_2)" /> である。</p>
                        <p>2 つ目：<InlineMath math="I(X; Y_1 \mid U) = H(Y_1 \mid U) - H(Y_1 \mid X, U)" /> である。<InlineMath math="U \to X \to Y_1" /> がマルコフ連鎖なので、<InlineMath math="H(Y_1 \mid X, U) = H(Y_1 \mid X)" /> である。一方、条件付けでエントロピーは増えないので、<InlineMath math="H(Y_1 \mid U) \le H(Y_1)" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="I(X; Y_1 \mid U) \le H(Y_1) - H(Y_1 \mid X) = I(X; Y_1)" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
