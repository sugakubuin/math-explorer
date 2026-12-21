import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_4_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>頂点 <InlineMath math="1, \ldots, 6" /> が、辺 <InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}, \{4,5\}, \{5,6\}" /> でつながった道のグラフに、次の手順（辺を 1 つ選び、両端を被覆に加え、その端点に接する辺を取り除く、をくり返す）を、辺 <InlineMath math="\{1,2\}, \{3,4\}, \{5,6\}" /> の順に適用する。出力の大きさと、最適値、その比を求めよ（Example 6.1-1、Theorem 6.1-1）。</p>
                    <ExerciseSolution>
                        <p>辺 <InlineMath math="\{1,2\}" /> を選ぶと、<InlineMath math="\{1,2\}, \{2,3\}" /> が取り除かれ、次に <InlineMath math="\{3,4\}" /> を選ぶと、<InlineMath math="\{3,4\}, \{4,5\}" /> が取り除かれ、最後に <InlineMath math="\{5,6\}" /> を選ぶ。出力は <InlineMath math="C = \{1,2,3,4,5,6\}" /> で、大きさは 6 である。</p>
                        <p>最適な被覆は <InlineMath math="\{2, 4, 5\}" /> である（辺 <InlineMath math="\{1,2\}, \{2,3\}" /> は 2 で、<InlineMath math="\{3,4\}, \{4,5\}" /> は 4 で、<InlineMath math="\{5,6\}" /> は 5 で覆われる）。選んだ 3 本の辺は端点を共有せず、どの被覆も、各辺の端点を少なくとも 1 つ含むので、最適値は 3 以上である。よって最適値は 3 で、比は <InlineMath math="6/3 = 2" /> で、保証 2 に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>各節が相異なる 3 変数のリテラルからなる 3CNF 論理式で、節の個数が (a) <InlineMath math="m = 16" />、(b) <InlineMath math="m = 10" /> のとき、ランダムな割り当てが充たす節の個数の期待値を求め、少なくともその期待値以上の個数を充たす割り当てが存在することから、充たせる節の個数の下界を整数で述べよ（Proposition 6.1-1）。</p>
                    <ExerciseSolution>
                        <p>期待値は <InlineMath math="7m/8" /> である。(a) では <InlineMath math="7 \times 16/8 = 14" /> で、少なくとも 14 個の節を充たす割り当てが存在する。</p>
                        <p>(b) では <InlineMath math="7 \times 10/8 = 8.75" /> である。個数は整数で、期待値以上となる割り当てが存在する（すべての割り当てで個数が 8.75 未満、つまり 8 以下なら、期待値も 8 以下になり矛盾する）。よって、少なくとも 9 個の節を充たす割り当てが存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>巡回セールスマン問題へのハミルトン閉路問題からの還元（<InlineMath math="n" /> 頂点のグラフ <InlineMath math="G" /> に対し、完全グラフの辺の重みを、<InlineMath math="G" /> の辺なら 1、そうでなければ <InlineMath math="\rho n + 1" /> とする）で、<InlineMath math="n = 6" />、<InlineMath math="\rho = 4" /> とする。非辺の重みと、しきい値 <InlineMath math="\rho n" /> を求めよ。グラフにハミルトン閉路があるときの最適値と、ないときの最適値の下界を求め、両者が <InlineMath math="\rho n" /> をはさむことを確かめよ（Theorem 6.1-2）。</p>
                    <ExerciseSolution>
                        <p>非辺の重みは <InlineMath math="\rho n + 1 = 25" />、しきい値は <InlineMath math="\rho n = 24" /> である。</p>
                        <p>ハミルトン閉路があれば、6 本の辺がすべて重み 1 の巡回路があり、最適値は 6 である。ないとき、どの巡回路も、少なくとも 1 本の非辺を使うので、重みは <InlineMath math="5 \times 1 + 25 = 30" /> 以上で、<InlineMath math="(\rho + 1)n = 30" /> に等しい。<InlineMath math="6 \le 24 < 30" /> なので、両者はしきい値 24 をはさむ。近似比 4 の近似アルゴリズムの出力は、前者で <InlineMath math="4 \times 6 = 24" /> 以下、後者で 30 以上なので、出力が 24 以下かどうかで区別できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="\mathbb{F}_5" /> 上の多項式 <InlineMath math="p(x_1, x_2) = x_1 + 2x_2 + x_1 x_2" /> について、和 <InlineMath math="\displaystyle\sum_{b_1, b_2 \in \{0,1\}} p(b_1, b_2)" /> を求め、総和検査プロトコル（Lemma 6.2-1）を、<InlineMath math="r_1 = 2" />、<InlineMath math="r_2 = 3" /> として実行せよ。また、証明者が誤った値 3 を主張して、<InlineMath math="g_1'(z) = z + 1" />、<InlineMath math="g_2'(z) = 4" />（定数）を送るとき、検証者が受理する <InlineMath math="r_2" /> の値を求めよ（<InlineMath math="r_1 = 2" />）。</p>
                    <ExerciseSolution>
                        <p>4 通りの値は、<InlineMath math="p(0,0) = 0" />、<InlineMath math="p(0,1) = 2" />、<InlineMath math="p(1,0) = 1" />、<InlineMath math="p(1,1) = 1 + 2 + 1 = 4" /> で、和は <InlineMath math="7 \equiv 2 \pmod 5" /> である。</p>
                        <p>第 1 ラウンド：<InlineMath math="g_1(z) = p(z, 0) + p(z, 1) = z + (z + 2 + z) = 3z + 2" /> で、<InlineMath math="g_1(0) + g_1(1) = 2 + 5 = 7 \equiv 2" /> は主張と一致する。<InlineMath math="r_1 = 2" /> で <InlineMath math="v_1 = g_1(2) = 8 \equiv 3" /> である。第 2 ラウンド：<InlineMath math="g_2(z) = p(2, z) = 2 + 4z" /> で、<InlineMath math="g_2(0) + g_2(1) = 2 + 6 = 8 \equiv 3 = v_1" /> である。<InlineMath math="r_2 = 3" /> で、<InlineMath math="g_2(3) = 14 \equiv 4" /> と、検証者が計算した <InlineMath math="p(2, 3) = 2 + 6 + 6 = 14 \equiv 4" /> が一致し、受理する。</p>
                        <p className="mt-2">誤った主張 3 に対して：<InlineMath math="g_1'(0) + g_1'(1) = 1 + 2 = 3" /> で通る。<InlineMath math="v_1' = g_1'(2) = 3" /> となり、<InlineMath math="g_2'(0) + g_2'(1) = 4 + 4 = 8 \equiv 3 = v_1'" /> も通る。最後の確かめは <InlineMath math="g_2'(r_2) = 4" /> と <InlineMath math="p(2, r_2) = 2 + 4r_2" /> の一致で、<InlineMath math="4 r_2 \equiv 2" /> から <InlineMath math="r_2 \equiv 2 \cdot 4^{-1} = 2 \cdot 4 = 8 \equiv 3" /> である。したがって、<InlineMath math="r_2 = 3" /> のときだけ受理され、確率は <InlineMath math="1/5" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>GNI のプロトコル（Example 6.2-1）で、<InlineMath math="G_0" /> を辺 <InlineMath math="\{1,2\}, \{1,3\}, \{1,4\}" /> の星形、<InlineMath math="G_1" /> を辺 <InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}" /> の道とする。検証者が <InlineMath math="b = 1" />、置換 <InlineMath math="\pi: 1 \mapsto 2,\ 2 \mapsto 4,\ 3 \mapsto 1,\ 4 \mapsto 3" /> を選んだとき、<InlineMath math="H = \pi(G_1)" /> の辺を求め、証明者がどう答えるか述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi" /> で、<InlineMath math="G_1" /> の辺 <InlineMath math="\{1,2\}" /> は <InlineMath math="\{2, 4\}" /> に、<InlineMath math="\{2,3\}" /> は <InlineMath math="\{4, 1\}" /> に、<InlineMath math="\{3,4\}" /> は <InlineMath math="\{1, 3\}" /> に移る。<InlineMath math="H" /> の辺は <InlineMath math="\{2,4\}, \{1,4\}, \{1,3\}" /> で、頂点 2, 4, 1, 3 の順につながる道である。</p>
                        <p>各頂点の次数は、頂点 2 が 1、頂点 4 が 2、頂点 1 が 2、頂点 3 が 1 で、次数 3 の頂点がない。星形 <InlineMath math="G_0" /> は次数 3 の頂点（中心）をもつので、<InlineMath math="H \not\cong G_0" /> である。証明者は <InlineMath math="H \cong G_1" /> と判断して、<InlineMath math="b' = 1" /> を返す。<InlineMath math="b' = b" /> なので、検証者は受理する（<InlineMath math="G_0 \not\cong G_1" /> のとき、正直な証明者はいつも当てる）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>言語 <InlineMath math="L" /> の PCP 検証者が、乱数 <InlineMath math="r = 10" /> ビットを使い、証明から <InlineMath math="q = 4" /> ビットを読む。すべての乱数について検証者の読む位置を先に求め、読まれるビットを非決定的に推測し、すべての乱数で受理されるかを調べる、という方法で <InlineMath math="L" /> を判定する。推測するビット数の上界と、検証者を何回走らせるかを答えよ。<InlineMath math="r = 3 \log_2 n" /> のとき、走らせる回数は <InlineMath math="n" /> の何乗か（Proposition 6.3-1）。</p>
                    <ExerciseSolution>
                        <p>乱数 <InlineMath math="\rho" /> は <InlineMath math="2^{10} = 1024" /> 通りで、各 <InlineMath math="\rho" /> で 4 ビットを読むので、読まれる位置は、高々 <InlineMath math="1024 \times 4 = 4096" /> 個である。非決定性機械は、これらのビットを高々 4096 ビット推測し、検証者を、すべての <InlineMath math="\rho" /> について、計 1024 回走らせて、すべて受理されれば受理する。</p>
                        <p><InlineMath math="r = 3 \log_2 n" /> なら、<InlineMath math="2^r = n^3" /> 回で、推測するビット数は高々 <InlineMath math="4 n^3" /> である。1 回の検証者の実行は多項式時間なので、全体も多項式時間で、<InlineMath math="L \in \mathrm{NP}" /> が従う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>仮説の集合 <InlineMath math="H" /> が <InlineMath math="|H| = 2^{20}" /> 個で、目標概念を含む。一貫した仮説を出力する学習者が、誤差 <InlineMath math="\varepsilon = 0.05" />、信頼度の誤り <InlineMath math="\delta = 0.01" /> で PAC 学習をするために、Theorem 6.4-1 が保証する例の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>必要な個数は、<InlineMath math="m \ge (1/\varepsilon)(\ln |H| + \ln(1/\delta))" /> である。<InlineMath math="\ln |H| = 20 \ln 2 \approx 13.863" />、<InlineMath math="\ln(1/\delta) = \ln 100 \approx 4.605" /> なので、次のとおりである。</p>
                        <BlockMath math="m \ge 20 \times (13.863 + 4.605) = 20 \times 18.468 \approx 369.4" />
                        <p>したがって、370 個の例で足りる。仮説の個数 <InlineMath math="2^{20}" />（約 100 万）に対して、例の個数は 370 個程度で、仮説の個数の対数に比例して増えるだけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>PCP 検証者 <InlineMath math="V" /> が、乱数 <InlineMath math="r" /> ビット、読み出し <InlineMath math="q" /> ビットで、完全性 1、健全性 <InlineMath math="1/2" /> をもつとする。<InlineMath math="V" /> を、独立な乱数で <InlineMath math="k" /> 回走らせ、すべてで受理したときに受理する新しい検証者 <InlineMath math="V_k" /> を考える。<InlineMath math="V_k" /> が、乱数 <InlineMath math="kr" /> ビット、読み出し <InlineMath math="kq" /> ビットで、完全性 1、健全性 <InlineMath math="2^{-k}" /> をもつことを証明せよ（Definition 6.3-1）。</p>
                    <ExerciseSolution>
                        <p>乱数と読み出しのビット数は、<InlineMath math="k" /> 倍になるだけで、定義から明らかである（読む位置は、各回の乱数と入力だけで決まるので、非適応性も保たれる）。</p>
                        <p>(完全性) <InlineMath math="x \in L" /> のとき、<InlineMath math="V" /> の完全性の証明 <InlineMath math="\pi" /> は、すべての乱数で <InlineMath math="V" /> に受理される。同じ <InlineMath math="\pi" /> を <InlineMath math="V_k" /> に与えれば、<InlineMath math="k" /> 回すべてで受理されるので、確率 1 で受理される。</p>
                        <p className="mt-2">(健全性) <InlineMath math="x \notin L" /> とし、任意の証明 <InlineMath math="\pi" /> をとる（<InlineMath math="k" /> 回の実行で同じ <InlineMath math="\pi" /> を使う）。各回の乱数 <InlineMath math="\rho_1, \ldots, \rho_k" /> は独立で、各回が <InlineMath math="\pi" /> を受理する確率は <InlineMath math="V" /> の健全性により <InlineMath math="1/2" /> 以下である。<InlineMath math="V_k" /> が受理するのは、<InlineMath math="k" /> 回すべてが受理するときなので、確率は次のとおりである。</p>
                        <BlockMath math="\prod_{i=1}^{k} \Pr_{\rho_i}[V^\pi(x; \rho_i) \text{ が受理}] \le (1/2)^k = 2^{-k}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>無視できる関数 <InlineMath math="\mu_1, \mu_2" /> と、多項式 <InlineMath math="p" /> について、<InlineMath math="\mu_1 + \mu_2" /> と <InlineMath math="p \cdot \mu_1" /> が、無視できる関数であることを証明せよ（Definition 6.4-1）。</p>
                    <ExerciseSolution>
                        <p>定数 <InlineMath math="c" /> を任意にとる。</p>
                        <p>(和) <InlineMath math="\mu_1, \mu_2" /> が無視できるので、定数 <InlineMath math="c + 1" /> について、十分大きな <InlineMath math="n" /> で <InlineMath math="\mu_i(n) < n^{-(c+1)}" /> である。このとき、<InlineMath math="n \ge 2" /> なら、次が成り立つ。</p>
                        <BlockMath math="\mu_1(n) + \mu_2(n) < 2\, n^{-(c+1)} \le n \cdot n^{-(c+1)} = n^{-c}" />
                        <p className="mt-2">(多項式倍) <InlineMath math="p(n) \le n^d" />（<InlineMath math="n" /> が十分大きいとき）となる定数 <InlineMath math="d" /> をとる。<InlineMath math="\mu_1" /> が無視できるので、定数 <InlineMath math="c + d" /> について、十分大きな <InlineMath math="n" /> で <InlineMath math="\mu_1(n) < n^{-(c+d)}" /> である。したがって、<InlineMath math="p(n)\,\mu_1(n) < n^d \cdot n^{-(c+d)} = n^{-c}" /> となる。</p>
                        <p>どちらも、任意の <InlineMath math="c" /> について、十分大きな <InlineMath math="n" /> で <InlineMath math="n^{-c}" /> 未満となるので、無視できる関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>Theorem 6.2-2（<InlineMath math="\mathrm{IP} = \mathrm{PSPACE}" />）と、<InlineMath math="\mathrm{NP} \subseteq \mathrm{PSPACE}" /> を認めて、IP が補集合で閉じること、および <InlineMath math="\text{co-NP} \subseteq \mathrm{IP}" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L \in \mathrm{IP}" /> とする。Theorem 6.2-2 により <InlineMath math="L \in \mathrm{PSPACE}" /> で、<InlineMath math="L" /> を、多項式空間で判定する決定性機械 <InlineMath math="M" /> がある。<InlineMath math="M" /> の受理と拒否を入れ替えた機械は、同じ空間で停止して <InlineMath math="\overline{L}" /> を判定する（多項式空間の機械は、コンフィギュレーションの個数が高々 <InlineMath math="2^{\mathrm{poly}}" /> 個で、必ず停止するようにできる）。よって <InlineMath math="\overline{L} \in \mathrm{PSPACE} = \mathrm{IP}" /> で、IP は補集合で閉じる。</p>
                        <p className="mt-2"><InlineMath math="L \in \text{co-NP}" /> とする。<InlineMath math="\overline{L} \in \mathrm{NP} \subseteq \mathrm{PSPACE} = \mathrm{IP}" /> である。IP は補集合で閉じるので、<InlineMath math="L = \overline{\overline{L}} \in \mathrm{IP}" /> である。よって <InlineMath math="\text{co-NP} \subseteq \mathrm{IP}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
