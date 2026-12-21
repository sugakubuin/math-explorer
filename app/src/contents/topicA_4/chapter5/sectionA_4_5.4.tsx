import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_4_1 } from '../figures/Figures';

export default function RemovingRandomness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">乱数を使うアルゴリズムは、本当に乱数が必要なのでしょうか。もし、BPP の問題がすべて、決定的な多項式時間で解けるならば、乱数は、計算の能力を、増やしていないことになります。この節では、乱数を取り除く（脱乱数化する）ための 3 つの方法を、順に調べます。</p>

            <p className="leading-relaxed">1 つ目は、短い乱数の種から、乱数のように見える長い列を作る、擬似乱数生成器です。もし、十分良い生成器があれば、種をすべて試すだけで、BPP が P に入ります。2 つ目は、条件付き期待値の方法で、確率的な存在の証明を、決定的なアルゴリズムに直すものです。3 つ目は、全部の乱数ビットが、独立でなくても、対ごとに独立であれば足りる場面で、少ない乱数から、そうした列を作る方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">擬似乱数生成器</h2>

            <p className="leading-relaxed">擬似乱数生成器は、短い乱数の列（種）を、長い列に引き伸ばす関数です。ただし、その出力は、本当の乱数と、「計算の限られた観測者には、区別できない」ものである必要があります。観測者として、サイズが制限された回路を考えます。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (擬似乱数生成器)">
                <p>関数 <InlineMath math="G : \{0, 1\}^{\ell} \to \{0, 1\}^m" />（<InlineMath math="\ell < m" />）と、<InlineMath math="m" /> 入力の回路 <InlineMath math="C" /> と、<InlineMath math="\varepsilon > 0" /> について、次が成り立つとき、<InlineMath math="G" /> は <InlineMath math="C" /> を <InlineMath math="\varepsilon" />-<b>ごまかす</b>という。</p>
                <BlockMath math="\Bigl|\Pr_{s \in \{0,1\}^{\ell}}\bigl[C(G(s)) = 1\bigr] - \Pr_{y \in \{0,1\}^{m}}\bigl[C(y) = 1\bigr]\Bigr| < \varepsilon" />
                <p>サイズ <InlineMath math="s_0" /> 以下のすべての回路を <InlineMath math="\varepsilon" />-ごまかす <InlineMath math="G" /> を、サイズ <InlineMath math="s_0" /> に対する <b>擬似乱数生成器</b>という。ただし、<InlineMath math="s, y" /> は一様に選ぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (出力を 2 回くり返す生成器)">
                <p>種の長さ <InlineMath math="\ell = 4" />、出力の長さ <InlineMath math="m = 8" /> の関数 <InlineMath math="G(s) = ss" />（種を 2 回くり返す）を考える。回路 <InlineMath math="C(y)" /> を、「前半 4 ビットと後半 4 ビットが等しいか」を調べる回路とすると、サイズは小さい（排他的論理和の否定 4 個と、4 入力の AND 1 個）。<InlineMath math="C(G(s)) = 1" /> がすべての <InlineMath math="s" /> で成り立つので、確率は 1 である。</p>
                <p className="mt-2">一方、一様な <InlineMath math="y \in \{0, 1\}^8" /> では、前半と後半が一致する確率は <InlineMath math="2^{-4} = 1/16" /> である。確率の差は <InlineMath math="1 - 1/16 = 15/16" /> で、<InlineMath math="1/10" /> より大きい。よって、この <InlineMath math="G" /> は、小さな回路 <InlineMath math="C" /> に、出力と乱数を見分けられてしまうので、擬似乱数生成器ではない。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>Example 5.4-1 の生成器 <InlineMath math="G(s) = ss" /> と、見分ける回路 <InlineMath math="C" />。<InlineMath math="C" /> は、前半と後半が等しいときだけ 1 を出力するので、<InlineMath math="G" /> の出力では確率 1、一様な乱数では確率 <InlineMath math="1/16" /> で 1 を出力する。</>}>
                <Fig5_4_1 />
            </Figure>

            <p className="leading-relaxed">良い擬似乱数生成器があれば、BPP の機械から乱数を取り除けます。種の長さが、出力の長さの対数なら、種をすべて試す時間は、多項式で済むからです。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (擬似乱数生成器と P = BPP)">
                <p>任意の定数 <InlineMath math="c" /> について、次の生成器があるとする。種の長さ <InlineMath math="\ell = O(\log m)" /> の関数 <InlineMath math="G_m : \{0, 1\}^{\ell} \to \{0, 1\}^m" /> で、サイズ <InlineMath math="m^c" /> 以下の回路を <InlineMath math="1/10" />-ごまかし、<InlineMath math="m" /> の多項式時間で計算できるもの。このとき、<InlineMath math="P = \mathrm{BPP}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P \subseteq \mathrm{BPP}" /> は Proposition 5.3-1 による。<InlineMath math="L \in \mathrm{BPP}" /> とし、<InlineMath math="L" /> を判定する確率的機械 <InlineMath math="M(x, r)" /> の乱数列の長さを <InlineMath math="m = p(n)" /> とする（<InlineMath math="m \ge n" /> としてよい）。入力 <InlineMath math="x" /> を固定した回路 <InlineMath math="C_x(r) = M(x, r)" /> は、Theorem 5.1-2 の構成により、サイズが <InlineMath math="n" /> の多項式の回路になる。したがって、ある定数 <InlineMath math="c" /> で、サイズが <InlineMath math="m^c" /> 以下である。</p>
                <p className="mt-2">決定性の機械 <InlineMath math="D" /> を、次のように作る。入力 <InlineMath math="x" /> に対して、すべての種 <InlineMath math="s \in \{0, 1\}^{\ell}" /> について、<InlineMath math="M(x, G_m(s))" /> を実行し、受理した種の割合が <InlineMath math="1/2" /> 以上ならば受理する。<InlineMath math="x \in L" /> ならば、<InlineMath math="\Pr_r[C_x(r) = 1] \ge 2/3" /> で、<InlineMath math="G_m" /> が <InlineMath math="C_x" /> を <InlineMath math="1/10" />-ごまかすので、<InlineMath math="\Pr_s[C_x(G_m(s)) = 1] > 2/3 - 1/10 > 1/2" /> である。<InlineMath math="x \notin L" /> ならば、同様に <InlineMath math="\Pr_s[C_x(G_m(s)) = 1] < 1/3 + 1/10 < 1/2" /> である。よって、<InlineMath math="D" /> は <InlineMath math="L" /> を正しく判定する。種の個数は <InlineMath math="2^{\ell} = m^{O(1)}" /> で、各種に対して、<InlineMath math="G_m" /> の計算と <InlineMath math="M" /> の実行が多項式時間なので、<InlineMath math="D" /> は多項式時間である。よって <InlineMath math="L \in P" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このような生成器が、そもそも存在するかを、調べます。数え上げで、存在だけは、示せます。そのために、硬貨投げ（ベルヌーイ試行）の平均が、期待値から大きくずれる確率を、指数的に小さく押さえる、チェルノフ＝ヘフディングの不等式を使います。</p>

            <ContentBox type="lemma" title="Lemma 5.4-1 (チェルノフ＝ヘフディングの不等式)">
                <p><InlineMath math="X_1, \ldots, X_N" /> を、独立な確率変数で、各 <InlineMath math="X_i" /> は、確率 <InlineMath math="\mu" /> で 1、確率 <InlineMath math="1 - \mu" /> で 0 とする。任意の <InlineMath math="\delta > 0" /> について、次が成り立つ。</p>
                <BlockMath math="\Pr\Bigl[\Bigl|\frac{1}{N}\sum_{i=1}^{N} X_i - \mu\Bigr| \ge \delta\Bigr] \le 2 e^{-2\delta^2 N}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_i = X_i - \mu" /> とおく。実数 <InlineMath math="\lambda > 0" /> について、<InlineMath math="e^x" /> が単調増加であることから、次が成り立つ（マルコフの不等式）。</p>
                <BlockMath math="\Pr\Bigl[\sum_i Y_i \ge \delta N\Bigr] = \Pr\Bigl[e^{\lambda \sum Y_i} \ge e^{\lambda \delta N}\Bigr] \le e^{-\lambda \delta N}\, \mathrm{E}\Bigl[e^{\lambda \sum Y_i}\Bigr]" />
                <p className="mt-2">ここで、<InlineMath math="Y_i" /> が独立なので、<InlineMath math="\displaystyle \mathrm{E}[e^{\lambda \sum Y_i}] = \prod_i \mathrm{E}[e^{\lambda Y_i}] = f(\lambda)^N" /> である。ただし <InlineMath math="f(\lambda) = (1 - \mu)e^{-\lambda \mu} + \mu e^{\lambda (1 - \mu)}" /> とした。<InlineMath math="f(\lambda) \le e^{\lambda^2/8}" /> を示す。<InlineMath math="\varphi(\lambda) = \ln f(\lambda)" /> とおくと、<InlineMath math="\varphi(0) = 0" />、<InlineMath math="\varphi'(0) = \mathrm{E}[Y] = 0" /> である。さらに、<InlineMath math="\varphi''(\lambda)" /> は、確率 <InlineMath math="e^{\lambda Y}/f(\lambda)" /> に比例して重みをつけた分布での <InlineMath math="Y" /> の分散で、<InlineMath math="Y" /> のとる値は、幅 1 の区間 <InlineMath math="[-\mu, 1 - \mu]" /> にあるので、<InlineMath math="\varphi''(\lambda) \le 1/4" /> である。テイラーの定理により、<InlineMath math="\varphi(\lambda) \le \lambda^2/8" /> が従う。</p>
                <p className="mt-2">したがって、<InlineMath math="\Pr[\sum Y_i \ge \delta N] \le \exp(-\lambda \delta N + N \lambda^2/8)" /> で、<InlineMath math="\lambda = 4\delta" /> とすると、指数は <InlineMath math="-4\delta^2 N + 2\delta^2 N = -2\delta^2 N" /> になる。<InlineMath math="-Y_i" /> についても同様なので、両側を合わせて <InlineMath math="2 e^{-2\delta^2 N}" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この不等式と、サイズ <InlineMath math="s" /> の回路の個数の評価（Theorem 5.1-1 の証明と同じ）を合わせると、確率の議論で、擬似乱数生成器の存在が示せます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (擬似乱数生成器の存在)">
                <p><InlineMath math="s \ge \max(m, 16)" /> とする。種の長さ <InlineMath math="\ell = \lceil \log_2 (200\, s \log_2 s) \rceil" /> の関数 <InlineMath math="G : \{0, 1\}^{\ell} \to \{0, 1\}^m" /> で、サイズ <InlineMath math="s" /> 以下のすべての <InlineMath math="m" /> 入力の回路を、<InlineMath math="1/10" />-ごまかすものが存在する。特に、<InlineMath math="s = m^c" /> のとき、種の長さは <InlineMath math="O(\log m)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N = 2^{\ell}" /> とし、<InlineMath math="G(s)" /> の値 <InlineMath math="g_1, \ldots, g_N \in \{0, 1\}^m" /> を、独立に、一様にランダムに選ぶ。サイズ <InlineMath math="s" /> 以下の回路 <InlineMath math="C" /> を 1 つ固定し、<InlineMath math="\mu_C = \Pr_y[C(y) = 1]" /> とおく。確率変数 <InlineMath math="X_i = C(g_i)" /> は、確率 <InlineMath math="\mu_C" /> で 1 をとる、独立な 0 または 1 の値である。<InlineMath math="G" /> が <InlineMath math="C" /> を <InlineMath math="1/10" />-ごまかさないのは、<InlineMath math="|\frac{1}{N}\sum X_i - \mu_C| \ge 1/10" /> のときで、Lemma 5.4-1 により、その確率は <InlineMath math="2e^{-2N/100} = 2e^{-N/50}" /> 以下である。</p>
                <p className="mt-2">サイズ <InlineMath math="s" /> 以下の <InlineMath math="m" /> 入力の回路の個数は、Theorem 5.1-1 の証明の評価により、<InlineMath math="s \cdot (3(m + s)^2)^s \le s(12 s^2)^s \le 2^{3 s \log_2 s}" /> である（<InlineMath math="s \ge 16" /> を使う）。合併上界により、<InlineMath math="G" /> が、どれかの回路を <InlineMath math="1/10" />-ごまかさない確率は、<InlineMath math="2^{3 s \log_2 s} \cdot 2 e^{-N/50}" /> 以下である。<InlineMath math="N \ge 200\, s \log_2 s" /> ならば、<InlineMath math="N/50 \ge 4 s \log_2 s" /> で、<InlineMath math="e^{-4 s \log_2 s} \le 2^{-5.7 s \log_2 s}" /> なので、この確率は <InlineMath math="2^{3 s \log_2 s + 1 - 5.7 s \log_2 s} < 1" /> である。したがって、すべての回路を <InlineMath math="1/10" />-ごまかす <InlineMath math="G" /> が存在する（平均の原理、Proposition 5.2-1 (3) の確率版）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ただし、この定理が示すのは、生成器の存在だけです。この生成器を、多項式時間で計算できるかどうかは、別の問題です。ここで、次の、ニサンとウィグダーソンの定理が登場します。計算の難しい関数があれば、その関数の値を並べて、擬似乱数を作れる、というものです。この証明は、その概略を述べるにとどめます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (ニサン＝ウィグダーソンの定理)">
                <p>ある定数 <InlineMath math="\varepsilon > 0" /> と、時間 <InlineMath math="2^{O(n)}" /> で計算できる関数 <InlineMath math="f : \{0, 1\}^* \to \{0, 1\}" /> があって、すべての <InlineMath math="n" /> について、サイズ <InlineMath math="2^{\varepsilon n}" /> 以下のどの回路も、入力の <InlineMath math="1/2 + 2^{-\varepsilon n}" /> 以上の割合では <InlineMath math="f" /> を正しく計算できないならば、<InlineMath math="P = \mathrm{BPP}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) 次の 2 つを使う。</p>
                <p>(1) <b>組合せデザイン</b>: <InlineMath math="\{1, \ldots, \ell\}" /> の部分集合の族 <InlineMath math="S_1, \ldots, S_m" /> で、各 <InlineMath math="|S_i| = n" />、<InlineMath math="i \ne j" /> について <InlineMath math="|S_i \cap S_j| \le \log_2 m" /> となるものが、<InlineMath math="n = O(\log m)" /> に対して、<InlineMath math="\ell = O(\log m)" /> でとれ、多項式時間で作れる。</p>
                <p>(2) <b>生成器</b>: 種 <InlineMath math="s \in \{0, 1\}^{\ell}" /> に対して、<InlineMath math="G(s) = (f(s|_{S_1}), \ldots, f(s|_{S_m}))" /> と定める（<InlineMath math="s|_{S_i}" /> は、<InlineMath math="s" /> の <InlineMath math="S_i" /> に属する座標を並べた、長さ <InlineMath math="n" /> の語）。<InlineMath math="f" /> は <InlineMath math="2^{O(n)} = m^{O(1)}" /> 時間で計算できるので、<InlineMath math="G" /> は多項式時間で計算できる。</p>
                <p className="mt-2"><InlineMath math="G" /> が回路 <InlineMath math="C" /> を <InlineMath math="1/10" /> より大きく見分けられたとする。<b>ハイブリッド論法</b>により、<InlineMath math="G(s)" /> の最初の <InlineMath math="i - 1" /> ビットだけを本物の出力にし、残りを乱数にした、中間の分布を考える。隣り合う 2 つの分布の間で、<InlineMath math="C" /> が、少なくとも <InlineMath math="1/(10m)" /> の差をつける <InlineMath math="i" /> がある。この差から、<InlineMath math="C" /> と乱数を使って、<InlineMath math="i" /> 番目のビット <InlineMath math="f(s|_{S_i})" /> を、前の <InlineMath math="i - 1" /> ビットから予測する回路が作れる。前の各ビット <InlineMath math="f(s|_{S_j})" /> は、<InlineMath math="S_i" /> と共有する高々 <InlineMath math="\log_2 m" /> 個の座標にしか依存せず、その座標のすべての値について、あらかじめ表にしておける（表の大きさは <InlineMath math="m \cdot 2^{\log_2 m} = m^2" />）。乱数を固定して、この予測回路から、サイズが <InlineMath math="m^{O(1)} < 2^{\varepsilon n}" /> の回路で、<InlineMath math="f" /> を <InlineMath math="1/2 + 1/(10m)" /> 以上の割合で計算するものが得られる。これは仮定に反する。よって <InlineMath math="G" /> は、サイズ <InlineMath math="m^c" /> の回路を <InlineMath math="1/10" />-ごまかす擬似乱数生成器であり、Proposition 5.4-1 により、<InlineMath math="P = \mathrm{BPP}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">条件付き期待値と対ごとの独立</h2>

            <p className="leading-relaxed">確率的な方法は、「期待値が <InlineMath math="c" /> なら、<InlineMath math="c" /> 以上の値をとる場合がある」という、存在の証明にも使われます。この存在を、実際に見つける決定的なアルゴリズムが、条件付き期待値の方法です。例として、グラフの最大カットを使います。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (カットと条件付き期待値の方法)">
                <p><InlineMath math="m" /> 本の辺をもつグラフには、頂点を 2 つの組に分けて、組をまたぐ辺（カットの辺）が <InlineMath math="m/2" /> 本以上になるものがある。そのような分け方を、決定的に、多項式時間で求められる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各頂点を、独立に、確率 <InlineMath math="1/2" /> で 2 つの組のどちらかに入れる。辺 <InlineMath math="\{u, v\}" /> が組をまたぐ確率は <InlineMath math="1/2" /> なので、期待値の線形性により、カットの辺の本数の期待値は <InlineMath math="m/2" /> である。平均の原理により、<InlineMath math="m/2" /> 本以上のカットがある。</p>
                <p className="mt-2">これを、決定的に求める。頂点 <InlineMath math="v_1, \ldots, v_n" /> を、順に、組 A または B に決める。<InlineMath math="v_1, \ldots, v_{k}" /> を決めたとき、残りの頂点をランダムに決めた場合の、カットの本数の期待値（条件付き期待値）は、「両端が決まっている辺で、組をまたぐものの本数」に、「少なくとも片方の端が未定の辺の本数の半分」を足したもので、簡単に計算できる。<InlineMath math="v_{k+1}" /> が A と B のどちらに入るかで、条件付き期待値は、2 つの値をとり、元の条件付き期待値は、その 2 つの平均である。したがって、2 つのうち、大きいほうを選べば、条件付き期待値は、減らない。はじめの値が <InlineMath math="m/2" /> なので、すべての頂点を決めたときの、実際のカットの本数は、<InlineMath math="m/2" /> 以上である。各段階の計算は多項式時間なので、全体も多項式時間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">5 頂点のグラフで、手順を実行します。</p>

            <ContentBox type="example" title="Example 5.4-2 (条件付き期待値の方法の実行)">
                <p>グラフの辺を <InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}, \{4,5\}, \{5,1\}, \{1,3\}" />（<InlineMath math="m = 6" />）とする。はじめの期待値は <InlineMath math="3" /> である。頂点を 1, 2, 3, 4, 5 の順に決める。</p>
                <p className="mt-2">頂点 1 を A に入れる（対称なので、どちらでもよい）。次に頂点 2: B に入れると、辺 <InlineMath math="\{1,2\}" /> がまたぎ、残りの 5 本の期待値 <InlineMath math="5/2" /> を足して <InlineMath math="1 + 2.5 = 3.5" />、A に入れると <InlineMath math="0 + 2.5 = 2.5" /> なので、B を選ぶ。頂点 3: A に入れると、<InlineMath math="\{2,3\}" /> がまたぎ、<InlineMath math="\{1,3\}" /> はまたがず、決まった辺のカットは 2 本、未定の 3 本の半分は <InlineMath math="1.5" /> で、合計 <InlineMath math="3.5" />。B に入れても同じ <InlineMath math="3.5" /> なので、A を選ぶ。頂点 4: B に入れると <InlineMath math="\{3,4\}" /> がまたぎ、カットは 3 本、未定の 2 本の半分で <InlineMath math="1" />、合計 <InlineMath math="4" />。A に入れると <InlineMath math="2 + 1 = 3" /> なので、B を選ぶ。頂点 5: 辺 <InlineMath math="\{4,5\}" /> と <InlineMath math="\{5,1\}" /> のうち、A に入れると <InlineMath math="\{4,5\}" /> がまたぎ、B に入れると <InlineMath math="\{5,1\}" /> がまたぐので、どちらも合計 <InlineMath math="4" />。A を選ぶ。</p>
                <p className="mt-2">結果は、A = <InlineMath math="\{1, 3, 5\}" />、B = <InlineMath math="\{2, 4\}" /> で、カットの辺は <InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}, \{4,5\}" /> の 4 本である。<InlineMath math="4 \ge 3 = m/2" /> で、期待値は、<InlineMath math="3 \to 3.5 \to 3.5 \to 4 \to 4" /> と、減らずに増えた。</p>
            </ContentBox>

            <p className="leading-relaxed">最後の方法は、乱数のビットを、すべて独立にとる必要がなければ、少ない乱数で足りる、という考え方です。2 つずつの組だけが独立であればよい場面は、多くあります。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (対ごとに独立な確率変数)">
                <p>確率変数 <InlineMath math="X_1, \ldots, X_k" />（有限集合 <InlineMath math="F" /> の値をとる）が、<b>対ごとに独立</b>であるとは、異なる任意の <InlineMath math="i, j" /> と、任意の <InlineMath math="u, v \in F" /> について、次が成り立つことをいう。</p>
                <BlockMath math="\Pr[X_i = u,\ X_j = v] = \Pr[X_i = u] \cdot \Pr[X_j = v]" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.4-3 (<InlineMath math="\mathbb{F}_5" /> の乱数 2 個から作る 5 個の値)</span>}>
                <p><InlineMath math="\mathbb{F}_5 = \{0, 1, 2, 3, 4\}" /> の、独立で一様な乱数 <InlineMath math="a, b" /> から、<InlineMath math="X_i = ai + b \bmod 5" />（<InlineMath math="i = 0, 1, 2, 3, 4" />）を作る。<InlineMath math="(a, b) = (2, 3)" /> のとき、<InlineMath math="(X_0, \ldots, X_4) = (3, 0, 2, 4, 1)" /> である。</p>
                <p className="mt-2">たとえば、<InlineMath math="(X_1, X_2)" /> について、<InlineMath math="X_1 = a + b = u" />、<InlineMath math="X_2 = 2a + b = v" /> から、<InlineMath math="a = v - u" />、<InlineMath math="b = u - a" /> と一意に決まるので、<InlineMath math="25" /> 通りの <InlineMath math="(a, b)" /> が、25 通りの <InlineMath math="(u, v)" /> に、ちょうど 1 つずつ対応する。したがって、<InlineMath math="\Pr[X_1 = u, X_2 = v] = 1/25 = (1/5)(1/5)" /> で、<InlineMath math="X_1" /> と <InlineMath math="X_2" /> は独立である。全部で 5 個の値が、2 個の乱数（<InlineMath math="25" /> 通り）で作れた。</p>
            </ContentBox>

            <p className="leading-relaxed">この例は、一般の素数で成り立ちます。<InlineMath math="p" /> 個の値を、わずか 2 個の乱数で、作れるのです。</p>

            <ContentBox type="proposition" title="Proposition 5.4-3 (1 次式による対ごとの独立)">
                <p><InlineMath math="p" /> を素数、<InlineMath math="a, b" /> を <InlineMath math="\mathbb{F}_p" /> の、独立で一様な乱数とする。<InlineMath math="X_i = ai + b" />（<InlineMath math="i \in \mathbb{F}_p" />）は、対ごとに独立で、それぞれ <InlineMath math="\mathbb{F}_p" /> 上で一様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>異なる <InlineMath math="i, j \in \mathbb{F}_p" /> と、<InlineMath math="u, v \in \mathbb{F}_p" /> について、連立 1 次方程式 <InlineMath math="ai + b = u" />、<InlineMath math="aj + b = v" /> を考える。係数の行列式は <InlineMath math="i - j \ne 0" /> で、<InlineMath math="\mathbb{F}_p" /> は体なので、解 <InlineMath math="(a, b)" /> がちょうど 1 つ存在する。<InlineMath math="(a, b)" /> は <InlineMath math="p^2" /> 通りで、どれも確率 <InlineMath math="1/p^2" /> なので、<InlineMath math="\Pr[X_i = u, X_j = v] = 1/p^2" /> である。<InlineMath math="v" /> について足すと <InlineMath math="\Pr[X_i = u] = p \cdot 1/p^2 = 1/p" /> で、一様である。したがって、<InlineMath math="\Pr[X_i = u, X_j = v] = (1/p)(1/p) = \Pr[X_i = u] \Pr[X_j = v]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">乱数を除去する研究の見通しを、まとめます。</p>

            <ContentBox type="remark" title="脱乱数化の展望と、BPP と回路の下界">
                <p>Theorem 5.4-2 は、「計算の難しい関数があれば、乱数は要らない」という形で、計算の難しさと乱数の関係を述べます。インパリアッツォとウィグダーソンは、最悪の場合に大きな回路を必要とする関数が、指数時間で計算できるだけで、<InlineMath math="P = \mathrm{BPP}" /> が従うことを示しました。平均的な難しさに引き上げる部分が、誤り訂正符号を使う、もう 1 つの工夫です。したがって、<InlineMath math="P = \mathrm{BPP}" /> は、回路の下界が示されれば、従います。</p>
                <p className="mt-2">逆に、BPP のある問題（多項式恒等性検定）が、決定的に解けるならば、回路の下界が従うことも知られています。つまり、乱数の除去と、回路の下界は、ほぼ同じ難しさの問題です。対ごとに独立な乱数は、§5.3 の増幅や、ハッシュ関数による重複の除去など、乱数を少なく使う場面で、広く使われています。</p>
            </ContentBox>

            <p className="leading-relaxed">第 5 章は、これで終わりです。最後の第 6 章では、近似、対話、証明の検証という、より進んだ計算の形を調べます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>擬似乱数生成器は、短い種から、小さな回路には乱数と見分けられない列を作る関数で、種の長さが対数なら <InlineMath math="P = \mathrm{BPP}" /> が従う（Definition 5.4-1、Proposition 5.4-1）。そのような生成器は、数え上げで存在し（Theorem 5.4-1）、計算の難しい関数があれば、多項式時間で作れる（Theorem 5.4-2、概略）。</li>
                    <li>条件付き期待値の方法で、期待値の議論による存在を、決定的に求められる（Proposition 5.4-2）。</li>
                    <li>1 次式 <InlineMath math="ai + b" /> は、2 個の乱数から、<InlineMath math="p" /> 個の対ごとに独立で一様な値を作る（Proposition 5.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
