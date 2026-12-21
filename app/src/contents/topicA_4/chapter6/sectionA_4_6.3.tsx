import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1 } from '../figures/Figures';

export default function PCPTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">NP の検証者は、証明書を、最初から最後まで読みます。ところが、数学の論文の査読では、ふつう、一部分だけを抜き出して読み、全体が正しそうかを、判断します。証明が正しければ、どの部分を読んでも矛盾はなく、証明に誤りがあれば、ランダムに選んだ一部分に、高い確率で誤りが現れるように、証明を書き直すことはできないでしょうか。</p>

            <p className="leading-relaxed">この節では、この考えを定式化した PCP（Probabilistically Checkable Proofs、確率的に検査できる証明）を定めます。NP のどんな問題の証明も、乱数 <InlineMath math="O(\log n)" /> ビットと、証明の定数ビットの読み出しだけで検査できる形に書き直せる、という PCP 定理を述べ、その証明の概略を紹介します。この定理から、§6.1 で予告した、近似の困難性が導かれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">PCP の定義と主張</h2>

            <p className="leading-relaxed">PCP の検証者は、証明 <InlineMath math="\pi" /> を、配列のように、好きな位置だけ読めます。読む位置は、乱数で決めます。読むビット数と、使う乱数のビット数が、計算の資源になります。</p>

            <ContentBox type="definition" title={<span>Definition 6.3-1 (確率的に検査できる証明系、<InlineMath math="\mathrm{PCP}[r(n), q(n)]" />)</span>}>
                <p><b>PCP 検証者</b> <InlineMath math="V" /> は、入力 <InlineMath math="x" />（<InlineMath math="n = |x|" />）と、証明 <InlineMath math="\pi \in \{0, 1\}^*" /> に対して、次のように動く多項式時間の機械である。</p>
                <ol className="list-decimal list-inside space-y-1 mt-1">
                    <li><InlineMath math="r(n)" /> ビットの乱数 <InlineMath math="\rho" /> を、一様に選ぶ。</li>
                    <li><InlineMath math="x" /> と <InlineMath math="\rho" /> だけから、読む位置 <InlineMath math="i_1, \ldots, i_{q(n)}" /> を決め、<InlineMath math="\pi" /> の <InlineMath math="q(n)" /> 個のビット <InlineMath math="\pi_{i_1}, \ldots, \pi_{i_{q(n)}}" /> を読む。</li>
                    <li><InlineMath math="x, \rho" /> と、読んだビットから、受理か拒否かを決める。</li>
                </ol>
                <p className="mt-2">言語 <InlineMath math="L" /> が <InlineMath math="\mathrm{PCP}[r(n), q(n)]" /> に属するとは、そのような <InlineMath math="V" /> があって、次が成り立つことをいう。</p>
                <BlockMath math="\begin{aligned} x \in L &\Rightarrow \exists \pi:\ \Pr_\rho[V^\pi(x) \text{ が受理}] = 1 \\ x \notin L &\Rightarrow \forall \pi:\ \Pr_\rho[V^\pi(x) \text{ が受理}] \le 1/2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (3SAT の自明な検証者：1 つの節だけを調べる。健全性が弱いこと)">
                <p>3CNF 論理式 <InlineMath math="\varphi" /> の、1 つの節だけを調べる検証者を考える。証明 <InlineMath math="\pi" /> は、変数への割り当てとする。検証者は、乱数で節を 1 つ選び、その節に現れる 3 変数の値を <InlineMath math="\pi" /> から読んで、節が充たされているかを確かめる。<InlineMath math="\varphi" /> が充足可能なら、充足する割り当てを <InlineMath math="\pi" /> として、確率 1 で受理される。読むビット数は 3 で、乱数は <InlineMath math="\lceil \log_2 m \rceil" /> ビット（<InlineMath math="m" /> は節の個数）である。</p>
                <p className="mt-2">ところが、健全性が弱い。変数 <InlineMath math="x_1, x_2, x_3" /> の、リテラルの符号の組合せをすべて並べた 8 個の節（<InlineMath math="x_1 \vee x_2 \vee x_3" />、<InlineMath math="x_1 \vee x_2 \vee \neg x_3" />、…、<InlineMath math="\neg x_1 \vee \neg x_2 \vee \neg x_3" />）の連言 <InlineMath math="\varphi_8" /> は、充足不可能である。しかし、割り当て <InlineMath math="(a_1, a_2, a_3)" /> は、符号の組合せが <InlineMath math="a" /> と一致する節 1 つだけを偽にし、残りの 7 個を充たす。たとえば <InlineMath math="\pi = (0, 0, 0)" /> は、<InlineMath math="x_1 \vee x_2 \vee x_3" /> だけを偽にする。この検証者が <InlineMath math="\varphi_8" /> を受理する確率は <InlineMath math="7/8" /> で、<InlineMath math="1/2" /> 以下にならない。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>Example 6.3-1 の検証者。乱数 <InlineMath math="\rho" /> が節（左の 8 通り）を 1 つ決め、証明 <InlineMath math="\pi = (0, 0, 0)" /> の 3 ビットを読んで判定する。偽になる節は <InlineMath math="\rho = 000" /> の 1 つだけで、受理確率は <InlineMath math="7/8" /> である。</>}>
                <Fig6_3_1 />
            </Figure>

            <p className="leading-relaxed">この検証者は、証明をすべて読まなくてよい（3 ビットだけ）のですが、嘘を見破る確率が低すぎます。PCP 定理は、証明を書き直せば、定数個のビットを読むだけで、嘘を、定数の確率で見破れることを主張します。その前に、PCP がどれだけ強いかの、簡単な上界を示します。</p>

            <ContentBox type="proposition" title={<span>Proposition 6.3-1 (<InlineMath math="\mathrm{PCP}[r, q]" /> の非決定性時間による上界)</span>}>
                <BlockMath math="\mathrm{PCP}[r(n), q(n)] \subseteq \mathrm{NTIME}\bigl(2^{O(r(n))} \cdot \mathrm{poly}(n)\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L \in \mathrm{PCP}[r, q]" /> の検証者を <InlineMath math="V" /> とする。読む位置は、<InlineMath math="x" /> と <InlineMath math="\rho" /> だけで決まるので、すべての <InlineMath math="\rho \in \{0, 1\}^{r(n)}" /> について、読む位置を先に計算できる。読まれる位置の総数は、高々 <InlineMath math="2^{r(n)} \cdot q(n)" /> である。非決定性機械は、これらの位置のビットを推測して、表 <InlineMath math="T" /> に書く。次に、すべての <InlineMath math="\rho" /> について、<InlineMath math="V" /> を、<InlineMath math="T" /> を証明として実行し、すべての <InlineMath math="\rho" /> で受理されたときに受理する。</p>
                <p className="mt-2">(<InlineMath math="x \in L" />) 完全性の証明 <InlineMath math="\pi" /> の、読まれる位置を表に書けば、すべて受理される。(<InlineMath math="x \notin L" />) 表 <InlineMath math="T" /> を、残りの位置を適当に埋めて、証明 <InlineMath math="\pi" /> に拡張できる。健全性により、<InlineMath math="\pi" /> を受理する <InlineMath math="\rho" /> は、半分以下なので、拒否される <InlineMath math="\rho" /> が存在し、機械は拒否する。実行時間は、<InlineMath math="2^{r(n)}" /> 通りの <InlineMath math="\rho" /> に対する、多項式時間の計算の和で、<InlineMath math="2^{O(r(n))} \cdot \mathrm{poly}(n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に、<InlineMath math="r(n) = O(\log n)" /> なら、<InlineMath math="\mathrm{PCP}[O(\log n), q(n)] \subseteq \mathrm{NP}" /> です。この逆、つまり NP のすべての問題が、対数ビットの乱数と、定数ビットの読み出しで検査できる、というのが、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (PCP 定理)">
                <BlockMath math="\mathrm{NP} = \mathrm{PCP}[O(\log n),\ O(1)]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>この証明は、概略だけを述べる。細部は、ディヌール（Dinur）による証明を参照されたい。</p>
                <p className="mt-2">(<InlineMath math="\supseteq" />) <InlineMath math="r(n) = O(\log n)" /> なので、Proposition 6.3-1 により、右辺は <InlineMath math="\mathrm{NTIME}(n^{O(1)}) = \mathrm{NP}" /> に含まれる。</p>
                <p className="mt-2">(<InlineMath math="\subseteq" />) 3 彩色問題（NP 完全）を、<b>制約グラフ</b>の問題として表す。制約グラフとは、各辺に、両端の頂点の値（有限個の値のどれか）の組に対する制約がついたグラフで、すべての制約を充たす割り当てがあるかを問う。割り当てが充たさない辺の割合の最小値を、<b>充足されなさ</b> <InlineMath math="\mathrm{UNSAT}(G)" /> と書く。充足可能なら 0 で、不可能なら、少なくとも辺 1 本分の <InlineMath math="1/m" /> 以上である（<InlineMath math="m" /> は辺の本数）。ディヌールの方法は、これを、次の 3 段階を 1 回ずつ施す変換 <InlineMath math="G \mapsto G'" /> のくり返しで、定数 <InlineMath math="\varepsilon_0 > 0" /> 以上に増幅する。</p>
                <ul className="list-disc list-inside space-y-1 mt-1">
                    <li><b>前処理：</b>グラフを、次数が定数で、辺の広がりが良い（拡大グラフ）形にする。<InlineMath math="\mathrm{UNSAT}" /> は、定数倍までしか小さくならない。</li>
                    <li><b>べき乗：</b>頂点の値を、近傍の値の組に置き換えて、近傍が重なる制約を作る。<InlineMath math="\mathrm{UNSAT}" /> が、定数倍に増える（<InlineMath math="\mathrm{UNSAT}(G') \ge \min(c \cdot \mathrm{UNSAT}(G),\ \varepsilon_1)" />）が、値の集合は大きくなる。</li>
                    <li><b>値の集合の縮小：</b>値の集合を、元の大きさに戻す。このとき、各制約を、定数サイズの検査に置き換え、<InlineMath math="\mathrm{UNSAT}" /> は、定数倍までしか小さくならない。</li>
                </ul>
                <p className="mt-2">1 回の変換で、<InlineMath math="\mathrm{UNSAT}" /> は、ある定数倍（1 より大きい）に増えるが、辺の本数は、定数倍にしか増えない。<InlineMath math="O(\log m)" /> 回くり返すと、<InlineMath math="1/m" /> 以上だった <InlineMath math="\mathrm{UNSAT}" /> が、定数 <InlineMath math="\varepsilon_0" /> 以上になり、大きさは多項式のままである。最終的な制約グラフについて、辺を 1 本、一様に選んで、その制約を、定数ビットの読み出しで確かめる検証者が、PCP の検証者である。辺を選ぶのに必要な乱数は、<InlineMath math="O(\log n)" /> ビットで、嘘の証明は、確率 <InlineMath math="\varepsilon_0" /> 以上で見破られる。定数回の独立なくり返しで、見逃す確率を、<InlineMath math="1/2" /> 以下にできる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">近似困難性への応用</h2>

            <p className="leading-relaxed">PCP 定理の大きな応用は、MAX-3SAT のような最適化問題が、<InlineMath math="P \ne \mathrm{NP}" /> のもとで、ある定数より良く近似できないことの証明です。その入り口が、§6.1 で定義したギャップ問題を、MAX-3SAT に対して考えることです。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (ギャップ 3SAT)">
                <p>定数 <InlineMath math="\varepsilon \in (0, 1)" /> に対して、<b>ギャップ 3SAT</b> <InlineMath math="\mathrm{Gap3SAT}_\varepsilon" /> とは、各節が高々 3 個のリテラルからなる CNF 論理式 <InlineMath math="\varphi" />（<InlineMath math="m" /> 個の節）について、次のどちらかが成り立つと約束して、どちらかを答える問題である。</p>
                <BlockMath math="\begin{aligned} \text{(YES)} \quad &\varphi \text{ は充足可能である} \\ \text{(NO)} \quad &\text{どの割り当ても、高々 } (1 - \varepsilon)\,m \text{ 個の節しか充たさない} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (ギャップ 3SAT の入力の例)">
                <p><InlineMath math="\varepsilon = 1/8" /> とする。Example 6.3-1 の 8 個の節からなる <InlineMath math="\varphi_8" /> は、どの割り当ても、ちょうど 7 個の節を充たす。したがって、<InlineMath math="(1 - 1/8) \cdot 8 = 7" /> 個を超える節を充たす割り当てはなく、<InlineMath math="\varphi_8" /> は (NO) の入力である。</p>
                <p className="mt-2">一方、<InlineMath math="\varphi_8" /> から、節 <InlineMath math="\neg x_1 \vee \neg x_2 \vee \neg x_3" /> を取り除いた 7 個の節の連言は、<InlineMath math="(x_1, x_2, x_3) = (1, 1, 1)" /> で充たされるので、(YES) の入力である。<InlineMath math="\mathrm{Gap3SAT}_{1/8}" /> は、この 2 種類を区別する問題で、どちらでもない入力（たとえば、最大で 7.5 個を充たす、という状況）は、約束により現れない。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、PCP 定理と、このギャップ問題が、本質的に同じものであることを示します。PCP の検証者の検査を、3 リテラルの節に書き直すと、証明が誤りなら、定数の割合の節が、偽になります。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ギャップ 3SAT の NP 困難性)">
                <p>PCP 定理（Theorem 6.3-1）が成り立つなら、ある定数 <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="\mathrm{Gap3SAT}_\varepsilon" /> は NP 困難である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>SAT <InlineMath math="\in \mathrm{PCP}[c \log n, q]" />（<InlineMath math="c, q" /> は定数）の検証者を <InlineMath math="V" /> とし、<InlineMath math="q \ge 3" /> としてよい。入力 <InlineMath math="x" /> から、次の論理式 <InlineMath math="\varphi_x" /> を作る。変数は、証明 <InlineMath math="\pi" /> の各ビット <InlineMath math="y_i" /> である（多項式個）。乱数 <InlineMath math="\rho \in \{0, 1\}^{c \log n}" /> ごとに、<InlineMath math="V" /> の判定は、読む <InlineMath math="q" /> 個の変数の関数 <InlineMath math="f_\rho" /> である。<InlineMath math="f_\rho" /> を偽にする <InlineMath math="q" /> ビットの組は高々 <InlineMath math="2^q" /> 個あり、その各々を排除する、<InlineMath math="q" /> 個のリテラルの節を 1 つずつ作ると、<InlineMath math="f_\rho" /> を表す、高々 <InlineMath math="2^q" /> 個の節の CNF ができる。<InlineMath math="k" /> 個のリテラルの節は、補助変数 <InlineMath math="z_1, \ldots, z_{k-3}" /> を使って、<InlineMath math="k - 2" /> 個の 3 リテラルの節に、充足可能性を変えずに書き直せる。たとえば、次のとおりである。</p>
                <BlockMath math="\begin{aligned} (\ell_1 \vee \cdots \vee \ell_k) \Longleftrightarrow\ &(\ell_1 \vee \ell_2 \vee z_1) \wedge (\neg z_1 \vee \ell_3 \vee z_2) \\ &\wedge \cdots \wedge (\neg z_{k-3} \vee \ell_{k-1} \vee \ell_k) \end{aligned}" />
                <p className="mt-2">（右辺が、補助変数の存在量化のもとで、左辺と同値である。）よって、各 <InlineMath math="\rho" /> について、高々 <InlineMath math="K = 2^q (q - 2)" /> 個の 3 リテラルの節の CNF が得られる。<InlineMath math="\varphi_x" /> は、すべての <InlineMath math="\rho" /> の CNF の連言で、節の個数 <InlineMath math="m" /> は、<InlineMath math="n^c K" /> 以下の多項式である。</p>
                <p className="mt-2">(<InlineMath math="x \in \mathrm{SAT}" />) 完全性の証明 <InlineMath math="\pi" /> は、すべての <InlineMath math="f_\rho" /> を真にする。補助変数を適切に定めれば、<InlineMath math="\varphi_x" /> は充たされる。(<InlineMath math="x \notin \mathrm{SAT}" />) 任意の割り当て（証明 <InlineMath math="\pi" /> と補助変数の値）をとる。健全性により、<InlineMath math="f_\rho" /> を偽にする <InlineMath math="\rho" /> は、全体の半分以上、すなわち <InlineMath math="n^c / 2" /> 個以上ある。そのような各 <InlineMath math="\rho" /> について、<InlineMath math="\pi" /> が <InlineMath math="f_\rho" /> を偽にするなら、補助変数をどう選んでも、<InlineMath math="\rho" /> の CNF の 3 リテラルの節のうち、少なくとも 1 つは偽になる。異なる <InlineMath math="\rho" /> の節は異なるので、偽になる節は <InlineMath math="n^c / 2" /> 個以上あり、<InlineMath math="m \le n^c K" /> から、偽の節の割合は、次の値以上である。</p>
                <BlockMath math="\frac{n^c/2}{n^c K} = \frac{1}{2K} =: \varepsilon" />
                <p className="mt-2"><InlineMath math="\varepsilon" /> は、<InlineMath math="q" /> だけで決まる定数である。したがって、<InlineMath math="x \mapsto \varphi_x" /> は、SAT から <InlineMath math="\mathrm{Gap3SAT}_\varepsilon" /> へのギャップ保存還元であり、SAT は NP 完全なので、<InlineMath math="\mathrm{Gap3SAT}_\varepsilon" /> は NP 困難である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果から、MAX-3SAT を、いくらでも最適値に近く近似することは、<InlineMath math="P \ne \mathrm{NP}" /> のもとでは不可能であることが従います。ここで、多項式時間近似スキーム（PTAS）とは、任意の <InlineMath math="\delta > 0" /> について、近似比 <InlineMath math="1 - \delta" /> の多項式時間アルゴリズムを与える、アルゴリズムの族のことです（<InlineMath math="\delta" /> を固定すれば、多項式時間です）。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (MAX-3SAT の近似困難性)">
                <p><InlineMath math="P \ne \mathrm{NP}" /> ならば、MAX-3SAT に、多項式時間近似スキームは存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.3-2 の定数 <InlineMath math="\varepsilon" /> をとる。多項式時間近似スキームがあるとして、<InlineMath math="\delta = \varepsilon/2" /> の場合のアルゴリズム <InlineMath math="A" /> を、<InlineMath math="\mathrm{Gap3SAT}_\varepsilon" /> の入力 <InlineMath math="\varphi" /> に適用する。(YES) のとき、<InlineMath math="\mathrm{OPT} = m" /> なので、<InlineMath math="A" /> の出力は、少なくとも <InlineMath math="(1 - \varepsilon/2)\,m > (1 - \varepsilon)\,m" /> 個の節を充たす。(NO) のとき、どの割り当ても、高々 <InlineMath math="(1 - \varepsilon)\,m" /> 個しか充たさないので、出力もそうである。よって、出力が充たす節の個数が <InlineMath math="(1 - \varepsilon)\,m" /> を超えるかどうかで、(YES) と (NO) を、多項式時間で区別できる。<InlineMath math="\mathrm{Gap3SAT}_\varepsilon" /> は NP 困難なので、<InlineMath math="P = \mathrm{NP}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定数 <InlineMath math="\varepsilon" /> の大きさを、読み出しのビット数が 3 の場合で見積もります。</p>

            <ContentBox type="example" title={<span>Example 6.3-3 (<InlineMath math="q = 3" /> の場合の <InlineMath math="\varepsilon" /> の値の見積もり)</span>}>
                <p>仮に、<InlineMath math="q = 3" /> ビットだけ読む、完全性 1、健全性 <InlineMath math="1/2" /> の検証者が、SAT に対してあるとする。各乱数 <InlineMath math="\rho" /> の判定 <InlineMath math="f_\rho" /> は、3 変数の関数で、偽にする 3 ビットの組は、高々 <InlineMath math="2^3 = 8" /> 個である。節は、3 リテラルなので、書き直しは不要で、<InlineMath math="K = 8" /> となる（Theorem 6.3-2 の <InlineMath math="K = 2^q (q-2)" /> も、<InlineMath math="q = 3" /> で <InlineMath math="8" /> である）。したがって、<InlineMath math="\varepsilon = 1/(2K) = 1/16" /> である。</p>
                <p className="mt-2">このとき、(NO) の入力では、どの割り当ても、全体の <InlineMath math="1/16" /> 以上の節を偽にする。つまり、近似比 <InlineMath math="15/16 = 0.9375" /> を超える近似は、NP 困難である。これは、ランダムな割り当てが達成する <InlineMath math="7/8 = 0.875" /> より、少しだけ大きい値で、実際の最良の値 <InlineMath math="7/8" /> には、まだ届かない。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の結果について、さらに先の結果を、補足としてまとめます。</p>

            <ContentBox type="remark" title="ホーラッドの 7/8 の定理と、クリークの近似困難性">
                <p>Proposition 6.1-1 のランダムな割り当ての <InlineMath math="7/8" /> 近似は、最良であることが知られています。ホーラッド（Håstad）は、任意の <InlineMath math="\delta > 0" /> について、MAX-3SAT を近似比 <InlineMath math="7/8 + \delta" /> で近似することが NP 困難であることを示しました。そのために、3 ビットだけを読み、読んだ 3 ビットの排他的論理和だけで判定する、特別な PCP の検証者を使います。</p>
                <p className="mt-2">PCP 定理は、グラフの問題の近似困難性にも使われます。最大クリーク問題は、任意の <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="n^{1-\varepsilon}" /> 以内の近似が NP 困難であることが知られています（ホーラッド、ズッカーマン）。PCP の検証者の、すべての（乱数、読み出し）の組を頂点とし、矛盾しない組どうしを辺で結んだグラフを作ると、大きなクリークと、受理される証明とが対応するからです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、これまでの計算量理論の枠組みを、暗号と学習の問題に、どう応用できるかを見ます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{PCP}[r, q]" /> は、<InlineMath math="r" /> ビットの乱数で選んだ <InlineMath math="q" /> ビットだけを読んで検証する証明系で、<InlineMath math="\mathrm{PCP}[r, q] \subseteq \mathrm{NTIME}(2^{O(r)} \cdot \mathrm{poly}(n))" /> である（Definition 6.3-1、Proposition 6.3-1）。</li>
                    <li>PCP 定理 <InlineMath math="\mathrm{NP} = \mathrm{PCP}[O(\log n), O(1)]" /> は、制約グラフの充足されなさを増幅するディヌールの方法で証明される（Theorem 6.3-1、証明は概略のみ）。</li>
                    <li>PCP の検査を 3 リテラルの節に書き直すと、ギャップ 3SAT が NP 困難になり、<InlineMath math="P \ne \mathrm{NP}" /> のもとで、MAX-3SAT に多項式時間近似スキームは存在しない（Theorem 6.3-2、Corollary 6.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
