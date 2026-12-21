import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_7_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>素数 <InlineMath math="p = 17" /> を使い、鍵 <InlineMath math="(a, b) \in \mathbb{F}_{17}^2" /> に対して、メッセージ <InlineMath math="m \in \mathbb{F}_{17}" /> のタグを <InlineMath math="t = am + b \bmod 17" /> とする。鍵 <InlineMath math="(a, b) = (5, 3)" /> のとき、<InlineMath math="m = 4" /> と <InlineMath math="m = 9" /> のタグを求めよ。また、メッセージ <InlineMath math="m" /> とタグ <InlineMath math="t" /> の組が正しいかどうかを、受信者が判定する方法を述べよ。（Example 3.1-3）</p>
                    <ExerciseSolution>
                        <p>タグは次のとおりである。</p>
                        <BlockMath math="\begin{aligned} m = 4:\quad & 5 \cdot 4 + 3 = 23 \equiv 6, \\ m = 9:\quad & 5 \cdot 9 + 3 = 48 \equiv 14 \pmod{17} \end{aligned}" />
                        <p>受信者は、同じ鍵 <InlineMath math="(a, b)" /> を持っているので、受け取った <InlineMath math="m" /> から <InlineMath math="am + b \bmod 17" /> を計算し、受け取った <InlineMath math="t" /> と等しければ受理し、等しくなければ拒否する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>ハッシュ関数 <InlineMath math="H" /> の、原像計算困難性、第二原像計算困難性、衝突困難性を、それぞれ定義せよ。（Definition 3.3-2）</p>
                    <ExerciseSolution>
                        <p>確率的多項式時間のどの攻撃者に対しても、成功確率が無視できる関数であるとき、次のように呼ぶ。</p>
                        <p>原像計算困難性: 一様に選んだ <InlineMath math="x" /> の出力 <InlineMath math="y = H(x)" /> が与えられたとき、<InlineMath math="H(x') = y" /> となる <InlineMath math="x'" /> を見つけられない。</p>
                        <p>第二原像計算困難性: 一様に選んだ <InlineMath math="x" /> が与えられたとき、<InlineMath math="x' \ne x" /> かつ <InlineMath math="H(x') = H(x)" /> となる <InlineMath math="x'" /> を見つけられない。</p>
                        <p>衝突困難性: <InlineMath math="x \ne x'" /> かつ <InlineMath math="H(x) = H(x')" /> となる組 <InlineMath math="(x, x')" /> を見つけられない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>出力が 64 ビットのハッシュ関数について、誕生日攻撃で衝突が 1/2 を超える確率で見つかるまでに必要な試行回数のおよその値を求めよ。出力の候補数を <InlineMath math="N" /> とするとき、試行回数が <InlineMath math="q \approx 1.18\sqrt{N}" /> を超えると衝突確率が 1/2 を超えることを用いてよい。（Corollary 3.4-1）</p>
                    <ExerciseSolution>
                        <p>出力の候補数は <InlineMath math="N = 2^{64}" /> なので、<InlineMath math="\sqrt{N} = 2^{32} \approx 4.29 \times 10^9" /> である。</p>
                        <BlockMath math="q \approx 1.18 \times 4.29 \times 10^9 \approx 5.1 \times 10^9" />
                        <p>したがって、約 51 億回の試行で、衝突が 1/2 を超える確率で見つかる。全数探索の <InlineMath math="2^{64}" /> 回に比べて、はるかに少ない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>メッセージ <InlineMath math="m \in \{0, 1\}^n" /> に対して <InlineMath math="\mathrm{Mac}_k(m) = k \oplus m" /> でタグを作る MAC は、偽造できることを示せ。具体的には、メッセージ <InlineMath math="0^n" /> のタグを 1 回問い合わせて、任意の別のメッセージ <InlineMath math="m'" /> のタグを偽造する方法を述べよ。（Example 3.1-2）</p>
                    <ExerciseSolution>
                        <p>メッセージ <InlineMath math="0^n" /> のタグを問い合わせると、<InlineMath math="t_0 = k \oplus 0^n = k" /> が返る。つまり、鍵そのものが得られる。</p>
                        <p>任意のメッセージ <InlineMath math="m' \ne 0^n" /> に対して、<InlineMath math="t' = t_0 \oplus m' = k \oplus m'" /> を計算すれば、これは <InlineMath math="m'" /> の正しいタグである。問い合わせていない <InlineMath math="m'" /> のタグを作れたので、この MAC は偽造不可能でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>1 ブロックのメッセージ <InlineMath math="x" /> に対する CBC-MAC を <InlineMath math="F_k(x)" />（ブロック暗号 <InlineMath math="F_k" /> の出力）とする。2 ブロックのメッセージ <InlineMath math="(x_1, x_2)" /> に対する CBC-MAC は <InlineMath math="F_k(x_2 \oplus F_k(x_1))" /> である。攻撃者が 2 つの 1 ブロックのメッセージ <InlineMath math="m, m'" /> とそのタグ <InlineMath math="t = F_k(m)" />、<InlineMath math="t' = F_k(m')" /> を知っているとき、問い合わせずに、2 ブロックのメッセージ <InlineMath math="(m,\ m' \oplus t)" /> の正しいタグを求めよ。（Proposition 3.2-1）</p>
                    <ExerciseSolution>
                        <p>メッセージ <InlineMath math="(m,\ m' \oplus t)" /> の CBC-MAC は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} & F_k\bigl( (m' \oplus t) \oplus F_k(m) \bigr) \\ &= F_k\bigl( (m' \oplus t) \oplus t \bigr) = F_k(m') = t' \end{aligned}" />
                        <p>したがって、タグは <InlineMath math="t'" /> である。このように、可変長の CBC-MAC は、既知のタグを組み合わせて新しいメッセージのタグを偽造できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>圧縮関数 <InlineMath math="h(c, x) = 5c + x \bmod 17" />、初期値 <InlineMath math="IV = 0" /> のマークル・ダンガード構成で、3 ブロックのメッセージ <InlineMath math="(6, 2, 9)" /> のハッシュ値を求めよ。ただし、メッセージの後ろに、長さ（ブロック数 3）を表す 1 ブロックを加えて、全部で 4 ブロックを順に処理する。（Definition 3.5-1）</p>
                    <ExerciseSolution>
                        <p>状態を <InlineMath math="z_0 = IV = 0" /> とし、<InlineMath math="z_i = h(z_{i-1}, x_i)" /> を順に計算する。</p>
                        <BlockMath math="\begin{aligned} z_1 &= 5 \cdot 0 + 6 = 6, \\ z_2 &= 5 \cdot 6 + 2 = 32 \equiv 15, \\ z_3 &= 5 \cdot 15 + 9 = 84 \equiv 16, \\ z_4 &= 5 \cdot 16 + 3 = 83 \equiv 15 \pmod{17} \end{aligned}" />
                        <p>最後の長さのブロックまで処理した状態が、ハッシュ値である。したがって、<InlineMath math="H(6, 2, 9) = 15" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>1 年が 365 日で、誕生日が一様に分布するとき、30 人のうちに誕生日が一致する人がいる確率を、小数第 3 位まで求めよ。また、評価式 <InlineMath math="1 - e^{-q(q-1)/(2N)}" />（<InlineMath math="q = 30,\ N = 365" />）の値と比べよ。（Theorem 3.4-1）</p>
                    <ExerciseSolution>
                        <p>誰も一致しない確率は、次のとおりである。</p>
                        <BlockMath math="\prod_{i=0}^{29} \left( 1 - \frac{i}{365} \right) \approx 0.2937" />
                        <p>したがって、一致する人がいる確率は <InlineMath math="1 - 0.2937 \approx 0.706" /> である。</p>
                        <p>評価式では、<InlineMath math="q(q-1)/(2N) = 870/730 \approx 1.192" /> なので、次の値を得る。</p>
                        <BlockMath math="1 - e^{-1.192} \approx 1 - 0.3037 = 0.696" />
                        <p>評価式は厳密な確率 0.706 よりわずかに小さい。これは、評価式が確率の下からの評価を与えるという Theorem 3.4-1 と合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>ハッシュ関数 <InlineMath math="H" /> が衝突困難ならば、第二原像計算困難であることを証明せよ。すなわち、第二原像を見つける確率的多項式時間の攻撃者 <InlineMath math="A" /> から、衝突を見つける攻撃者 <InlineMath math="B" /> を作り、<InlineMath math="B" /> の成功確率が <InlineMath math="A" /> の成功確率に等しいことを示せ。（Theorem 3.3-1）</p>
                    <ExerciseSolution>
                        <p>攻撃者 <InlineMath math="B" /> を次のように作る。定義域から一様に <InlineMath math="x" /> を選び、<InlineMath math="A" /> に <InlineMath math="x" /> を与えて、出力 <InlineMath math="x'" /> を得る。<InlineMath math="B" /> は組 <InlineMath math="(x, x')" /> を出力する。</p>
                        <p><InlineMath math="A" /> に与える <InlineMath math="x" /> は、第二原像計算困難性のゲームと同じく、定義域の一様な元である。したがって、<InlineMath math="A" /> は確率 <InlineMath math="\varepsilon" /> で、<InlineMath math="x' \ne x" /> かつ <InlineMath math="H(x') = H(x)" /> となる <InlineMath math="x'" /> を出力する。</p>
                        <p>このとき、<InlineMath math="(x, x')" /> は衝突である。すなわち、<InlineMath math="B" /> は確率 <InlineMath math="\varepsilon" /> で衝突を見つける。<InlineMath math="B" /> も確率的多項式時間である。</p>
                        <p><InlineMath math="H" /> が衝突困難なら <InlineMath math="\varepsilon" /> は無視できる関数なので、<InlineMath math="H" /> は第二原像計算困難である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>素数 <InlineMath math="p" /> に対し、鍵 <InlineMath math="(a, b)" /> を <InlineMath math="\mathbb{F}_p^2" /> から一様に選び、メッセージ <InlineMath math="m \in \mathbb{F}_p" /> のタグを <InlineMath math="t = am + b" /> とする。攻撃者が、ある 1 つのメッセージ <InlineMath math="m" /> のタグ <InlineMath math="t" /> を見た後で、別のメッセージ <InlineMath math="m' \ne m" /> と値 <InlineMath math="t'" /> を出力する。<InlineMath math="t'" /> が <InlineMath math="m'" /> の正しいタグである確率は、攻撃者の戦略によらず、高々 <InlineMath math="1/p" /> であることを証明せよ。（Theorem 3.1-1）</p>
                    <ExerciseSolution>
                        <p>攻撃者が見たのは <InlineMath math="(m, t)" /> で、鍵は <InlineMath math="t = am + b" /> を満たす。この条件を満たす鍵 <InlineMath math="(a, b)" /> は、各 <InlineMath math="a \in \mathbb{F}_p" /> に対して <InlineMath math="b = t - am" /> がただ 1 つ決まるので、ちょうど <InlineMath math="p" /> 個ある。鍵は一様に選ばれているので、観測後の条件付き分布では、この <InlineMath math="p" /> 個が等確率で、<InlineMath math="a" /> は <InlineMath math="\mathbb{F}_p" /> の一様な元である。</p>
                        <p>このとき、<InlineMath math="m'" /> の正しいタグは、次のとおりである。</p>
                        <BlockMath math="t^* = am' + b = (am + b) + a(m' - m) = t + a(m' - m)" />
                        <p><InlineMath math="m' \ne m" /> で <InlineMath math="p" /> は素数なので、<InlineMath math="m' - m" /> は <InlineMath math="\mathbb{F}_p" /> で逆元をもつ。したがって、<InlineMath math="a \mapsto t + a(m' - m)" /> は全単射で、<InlineMath math="a" /> が一様なら <InlineMath math="t^*" /> も <InlineMath math="\mathbb{F}_p" /> の一様な元である。攻撃者が出力した <InlineMath math="t'" /> は、観測 <InlineMath math="(m, t)" /> だけから決まる（乱択でもよい）ので、<InlineMath math="t^* = t'" /> となる確率は <InlineMath math="1/p" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>メッセージ <InlineMath math="m" /> を、ブロック <InlineMath math="x_1, \dots, x_t" />（末尾に長さを表すブロックを付けた後のもの）に分け、圧縮関数 <InlineMath math="h" /> と初期値 <InlineMath math="IV" /> で、<InlineMath math="z_0 = IV" />、<InlineMath math="z_i = h(z_{i-1}, x_i)" />、<InlineMath math="H(m) = z_t" /> と定める（マークル・ダンガード構成）。攻撃者が、<InlineMath math="H(m)" /> と、<InlineMath math="m" /> の長さだけを知っているとき、<InlineMath math="m" /> を知らなくても、<InlineMath math="m" /> の後ろに適当な文字列を付け足したメッセージのハッシュ値を計算できることを証明せよ。（Proposition 3.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m" /> の長さから、攻撃者は、<InlineMath math="m" /> の後ろに付く最後のブロック列（パディングと長さのブロック）を計算できる。<InlineMath math="m" /> を含む、パディングまでのブロック列を <InlineMath math="x_1, \dots, x_t" /> とする。</p>
                        <p>攻撃者は、適当なブロック列 <InlineMath math="y_1, \dots, y_s" /> を選び、メッセージ <InlineMath math="m^* = m \,\|\, \mathrm{pad}(m) \,\|\, y_1 \cdots y_s" /> のハッシュ値を求めたい。<InlineMath math="m^*" /> を処理するブロック列は、先頭の <InlineMath math="t" /> 個が <InlineMath math="x_1, \dots, x_t" /> で、その後に <InlineMath math="y_1, \dots, y_s" /> と、<InlineMath math="m^*" /> の長さを表すブロック <InlineMath math="y_{s+1}" /> が続く。長さは <InlineMath math="m" /> の長さと <InlineMath math="s" /> から攻撃者が計算できる。</p>
                        <p>先頭の <InlineMath math="t" /> 個を処理した後の状態は <InlineMath math="z_t = H(m)" /> である。これは攻撃者が知っている。したがって、攻撃者は <InlineMath math="z_t" /> から始めて、次のように計算できる。</p>
                        <BlockMath math="z_{t+j} = h(z_{t+j-1}, y_j) \qquad (j = 1, \dots, s + 1)" />
                        <p>最後の状態 <InlineMath math="z_{t+s+1} = H(m^*)" /> が得られる。この計算に、<InlineMath math="m" /> の中身は使っていない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
