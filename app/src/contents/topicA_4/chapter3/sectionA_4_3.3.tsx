import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function PSPACECompleteProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">NP 完全な問題の代表は、SAT でした。SAT は、「ある割り当てが存在して、論理式が真になる」と問います。ここに、「すべての割り当てについて」という量化を加え、「存在する」と「すべての」を、交互に何度も入れた問題を考えると、PSPACE の中で最も難しい問題が得られます。それが、量化ブール式の真偽判定 TQBF です。</p>

            <p className="leading-relaxed">この節では、TQBF が PSPACE に属し、さらに、PSPACE のどの問題も、TQBF に多項式時間で還元できることを示します。後者の証明は、前の節のサヴィッチの定理と、同じ分割統治の考え方に基づきます。ただし今回は、再帰を、論理式の中の量化記号で表現します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量化ブール式</h2>

            <p className="leading-relaxed">量化ブール式とは、ブール変数に対する量化記号 <InlineMath math="\exists" />（存在する）、<InlineMath math="\forall" />（すべての）を、論理式の前に並べたものです。変数がすべて量化されていれば、式は、真か偽かのどちらかになります。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (量化ブール式 QBF、TQBF、PSPACE 困難と PSPACE 完全)">
                <p>変数 <InlineMath math="x_1, \ldots, x_k" /> と、各 <InlineMath math="Q_i \in \{\exists, \forall\}" /> について、次の形の式を<b>量化ブール式（QBF）</b>という。ただし、<InlineMath math="\varphi" /> は、変数 <InlineMath math="x_1, \ldots, x_k" /> だけをもつ、量化記号を含まないブール式である。</p>
                <BlockMath math="Q_1 x_1\, Q_2 x_2 \cdots Q_k x_k\ \varphi(x_1, \ldots, x_k)" />
                <p>この式が真であるとは、<InlineMath math="Q_1 = \exists" /> のとき、ある <InlineMath math="x_1 \in \{0, 1\}" /> について、残りの式が真になることをいい、<InlineMath math="Q_1 = \forall" /> のとき、<InlineMath math="x_1 = 0" /> と <InlineMath math="x_1 = 1" /> の両方について、残りの式が真になることをいう（<InlineMath math="Q_2, \ldots" /> についても同様）。真である量化ブール式の全体を言語 <b>TQBF</b> という。</p>
                <p>言語 <InlineMath math="L" /> が <b>PSPACE 困難</b>であるとは、すべての <InlineMath math="A \in \mathrm{PSPACE}" /> について <InlineMath math="A \le_p L" /> となることをいい、PSPACE 困難で、かつ <InlineMath math="L \in \mathrm{PSPACE}" /> であるとき、<b>PSPACE 完全</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (量化記号の順序と真偽)">
                <p>式 <InlineMath math="\varphi(x, y) = (x \land y) \lor (\lnot x \land \lnot y)" />（<InlineMath math="x" /> と <InlineMath math="y" /> が等しいとき真）を考える。</p>
                <BlockMath math="\forall x\, \exists y\ \varphi(x, y), \qquad \exists y\, \forall x\ \varphi(x, y)" />
                <p className="mt-2">左の式は真である。どの <InlineMath math="x" /> に対しても、<InlineMath math="y = x" /> と選べば、<InlineMath math="\varphi" /> が真になるからである。右の式は偽である。どの <InlineMath math="y" /> を選んでも、<InlineMath math="x = 1 - y" /> のとき <InlineMath math="\varphi" /> が偽になるからである。量化記号の順序を変えると、真偽が変わる。</p>
            </ContentBox>

            <p className="leading-relaxed">TQBF が PSPACE に属することは、定義に従って、変数を 1 つずつ決めて再帰的に評価すれば、すぐに分かります。再帰の深さは変数の個数で、各階層に 1 ビットを保存するだけです。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (TQBF は PSPACE に属する)">
                <p>TQBF <InlineMath math="\in" /> PSPACE である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>入力の量化ブール式 <InlineMath math="\Phi = Q_1 x_1 \cdots Q_k x_k\, \varphi" /> に対して、次の再帰的な手続き <InlineMath math="\mathrm{Eval}(i, a_1, \ldots, a_{i-1})" /> を実行する。<InlineMath math="i = k + 1" /> のときは、<InlineMath math="x_j = a_j" /> を <InlineMath math="\varphi" /> に代入して真偽を計算して返す。<InlineMath math="i \le k" /> のときは、<InlineMath math="a_i = 0" /> と <InlineMath math="a_i = 1" /> のそれぞれで <InlineMath math="\mathrm{Eval}(i + 1, a_1, \ldots, a_i)" /> を呼び出す。<InlineMath math="Q_i = \exists" /> ならば、片方でも真なら真を、<InlineMath math="Q_i = \forall" /> ならば、両方が真のときだけ真を返す。</p>
                <p className="mt-2">正しさは、定義そのものである。空間を調べる。再帰の深さは <InlineMath math="k" /> 以下で、各階層に、決めた値 <InlineMath math="a_i" /> と、最初の呼び出しの結果の 1 ビットを置く。<InlineMath math="\varphi" /> の評価には、部分式の値を、入力の長さ <InlineMath math="n" /> の多項式の領域で持てば足りる。2 つの呼び出しは、順に行い、領域を使い回す。したがって、全体の空間は <InlineMath math="O(n)" /> に <InlineMath math="O(k)" /> を足した、<InlineMath math="n" /> の多項式である。よって TQBF <InlineMath math="\in" /> PSPACE である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">再帰の動きを、小さな式で確かめます。評価の過程は、「存在」の節点では、子の少なくとも 1 つが真、「すべて」の節点では、子のすべてが真、という木で表せます。</p>

            <ContentBox type="example" title="Example 3.3-2 (再帰の木による評価)">
                <p>式 <InlineMath math="\Phi = \forall x\, \exists y\ (x \lor y) \land (\lnot x \lor \lnot y)" /> を評価する。<InlineMath math="x = 0" /> のとき、<InlineMath math="y = 0" /> では <InlineMath math="(0 \lor 0) = 0" /> で偽、<InlineMath math="y = 1" /> では <InlineMath math="(0 \lor 1) \land (1 \lor 0) = 1" /> で真なので、<InlineMath math="\exists y" /> の節点は真である。<InlineMath math="x = 1" /> のとき、<InlineMath math="y = 0" /> では <InlineMath math="(1 \lor 0) \land (0 \lor 1) = 1" /> で真なので、<InlineMath math="\exists y" /> の節点は真である。<InlineMath math="\forall x" /> の節点は、2 つの子がともに真なので、<InlineMath math="\Phi" /> は真である（<InlineMath math="y = 1 - x" /> と選べばよい）。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>Example 3.3-2 の再帰の木。丸で囲んだ節点が <InlineMath math="\forall" />（子がすべて真のとき真）、四角で囲んだ節点が <InlineMath math="\exists" />（子の少なくとも 1 つが真のとき真）である。葉に、<InlineMath math="(x, y)" /> の値と、<InlineMath math="\varphi" /> の値が書かれている。</>}>
                <Fig3_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">TQBF の PSPACE 完全性</h2>

            <p className="leading-relaxed">PSPACE 困難性の証明では、空間 <InlineMath math="s" /> の機械の計算を、量化ブール式で書き表します。サヴィッチの定理の再帰「<InlineMath math="a" /> から <InlineMath math="b" /> へ、長さ <InlineMath math="2^t" /> 以下で行けるか」は、「中間のコンフィギュレーション <InlineMath math="m" /> が存在して、前半と後半がどちらも長さ <InlineMath math="2^{t-1}" /> 以下で行ける」と書けます。ところが、ここで前半と後半を、そのまま 2 回書くと、式の大きさが毎回 2 倍になって、爆発します。これを避けるのが、全称記号の使い方です。</p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (計算を表す量化ブール式)">
                <p>空間 <InlineMath math="s = s(n)" /> の決定性機械 <InlineMath math="M" /> と、入力 <InlineMath math="w" />（長さ <InlineMath math="n" />）を固定する。コンフィギュレーションを表す <InlineMath math="O(s)" /> 個のブール変数の組を <InlineMath math="c, c'" /> とする。各 <InlineMath math="t \ge 0" /> に対して、量化ブール式 <InlineMath math="\psi_t(c, c')" />（<InlineMath math="c, c'" /> は自由変数）で、次をみたすものが、多項式時間で作れる。</p>
                <BlockMath math="\psi_t(c, c') \text{ が真} \iff c \text{ から } c' \text{ へ、高々 } 2^t \text{ ステップで移れる}" />
                <p>しかも、<InlineMath math="\psi_t" /> の大きさは <InlineMath math="O(s(t + n))" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t = 0" /> のとき、<InlineMath math="\psi_0(c, c')" /> を、「<InlineMath math="c = c'" />、または、<InlineMath math="c" /> から <InlineMath math="c'" /> へ 1 ステップで移れる」という、量化記号のない式とする。コンフィギュレーションを、状態、入力ヘッドの位置、作業テープの内容と作業ヘッドの位置を、ビット列にしたものとする。1 ステップで移れる条件は、Theorem 1.4-1 の証明と同じく、作業テープの各マスが、近くの 3 マスと状態で決まる、という局所的な条件の論理積である。入力テープの記号 <InlineMath math="w_p" /> は、入力ヘッドの位置 <InlineMath math="p" /> ごとの場合分けで書き込めるので、<InlineMath math="\psi_0" /> の大きさは <InlineMath math="O(s \cdot n)" /> である。</p>
                <p className="mt-2"><InlineMath math="t \ge 1" /> のとき、次の式を作る。ここで、<InlineMath math="m" /> は、コンフィギュレーションを表す <InlineMath math="O(s)" /> 個の変数の組で、<InlineMath math="(x, y) = (c, m)" /> は、各ビットが等しいという <InlineMath math="O(s)" /> 個の等式の論理積を表す。</p>
                <BlockMath math="\begin{aligned} \psi_t(c, c') = \exists m\, \forall x\, \forall y\, \Bigl[ &\bigl((x, y) = (c, m) \\ &\quad \lor (x, y) = (m, c')\bigr) \\ &\to \psi_{t-1}(x, y) \Bigr] \end{aligned}" />
                <p className="mt-2">この式は、<InlineMath math="c" /> と <InlineMath math="c'" /> の中間にコンフィギュレーション <InlineMath math="m" /> が存在して、前半 <InlineMath math="(c, m)" /> と後半 <InlineMath math="(m, c')" /> の対のどちらについても <InlineMath math="\psi_{t-1}" /> が成り立つ、という意味である。「<InlineMath math="\psi_{t-1}" /> を 2 回書く」代わりに、すべての対 <InlineMath math="(x, y)" /> について、それが前半か後半の対のときに <InlineMath math="\psi_{t-1}(x, y)" /> が真、と書くことで、<InlineMath math="\psi_{t-1}" /> は 1 回しか現れない。したがって、大きさは <InlineMath math="|\psi_t| = |\psi_{t-1}| + O(s)" /> で、<InlineMath math="|\psi_t| = |\psi_0| + O(st) = O(s(t + n))" /> である。</p>
                <p className="mt-2">意味の正しさは、<InlineMath math="t" /> についての帰納法で示せる。<InlineMath math="c" /> から <InlineMath math="c'" /> へ <InlineMath math="2^t" /> ステップ以下で移れるなら、経路の中間点を <InlineMath math="m" /> とすればよい。逆に、<InlineMath math="\psi_t" /> が真で、<InlineMath math="m" /> が存在するなら、<InlineMath math="(x, y) = (c, m)" /> と <InlineMath math="(m, c')" /> の場合に、帰納法の仮定から、2 つの経路がつながる。なお、<InlineMath math="\psi_{t-1}" /> の中の量化記号は、変数の名前が重ならないようにつけ替えれば、<InlineMath math="\lor" /> の一方にしか現れないため、式の先頭に出せる。したがって、<InlineMath math="\psi_t" /> は、量化記号が先頭に並ぶ形にできる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を、PSPACE の機械に適用すると、TQBF が PSPACE 完全であることが従います。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (TQBF は PSPACE 完全)">
                <p>TQBF は PSPACE 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>TQBF <InlineMath math="\in" /> PSPACE は Proposition 3.3-1 で示した。PSPACE 困難性を示す。<InlineMath math="A \in \mathrm{PSPACE}" /> とし、<InlineMath math="A" /> を、空間 <InlineMath math="s(n) = n^k" /> で判定する決定性機械を <InlineMath math="M" /> とする。入力 <InlineMath math="w" />（長さ <InlineMath math="n" />）に対して、<InlineMath math="M" /> のコンフィギュレーションの個数は、Definition 3.1-3 により <InlineMath math="2^{c s(n)}" /> 以下なので、<InlineMath math="t = \lceil c s(n) \rceil" /> とすれば、計算は <InlineMath math="2^t" /> ステップ以内に停止する。</p>
                <p className="mt-2">Lemma 3.3-1 の式 <InlineMath math="\psi_t(c, c')" /> の <InlineMath math="c" /> に、初期のコンフィギュレーション <InlineMath math="c_{\mathrm{start}}" /> を、<InlineMath math="c'" /> に、受理のコンフィギュレーション <InlineMath math="c_{\mathrm{acc}}" /> を代入した式 <InlineMath math="\psi_t(c_{\mathrm{start}}, c_{\mathrm{acc}})" /> を、<InlineMath math="f(w)" /> とする。量化記号がすべて先頭に並んでいて、自由変数がないので、<InlineMath math="f(w)" /> は量化ブール式である。Lemma 3.3-1 により、<InlineMath math="f(w)" /> が真であることは、<InlineMath math="M" /> が <InlineMath math="w" /> を受理することと同値で、<InlineMath math="w \in A \iff f(w) \in \mathrm{TQBF}" /> である。<InlineMath math="f(w)" /> の大きさは <InlineMath math="O(s(t + n)) = O(n^{2k})" /> で、多項式時間で作れる。よって <InlineMath math="A \le_p \mathrm{TQBF}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">NP 完全な問題の場合（Theorem 1.3-1 (1)）と同じように、PSPACE 完全な問題が P に入るかどうかは、P と PSPACE が等しいかどうかと、同値です。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (TQBF と P = PSPACE)">
                <p>次の 2 つは同値である。</p>
                <BlockMath math="\mathrm{TQBF} \in P \iff P = \mathrm{PSPACE}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇒) TQBF <InlineMath math="\in P" /> とする。任意の <InlineMath math="A \in \mathrm{PSPACE}" /> について、Theorem 3.3-1 により <InlineMath math="A \le_p \mathrm{TQBF}" /> なので、Proposition 1.3-1 (2) により <InlineMath math="A \in P" /> である。よって <InlineMath math="\mathrm{PSPACE} \subseteq P" /> で、Corollary 3.1-1 と合わせて <InlineMath math="P = \mathrm{PSPACE}" /> である。</p>
                <p className="mt-2">(⇐) <InlineMath math="P = \mathrm{PSPACE}" /> とする。Proposition 3.3-1 により、TQBF <InlineMath math="\in \mathrm{PSPACE} = P" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">量化ブール式は、「先手が選び、後手が選び、先手が選び……」という、2 人のゲームの形をしています。この対応を、小さなゲームで確かめます。</p>

            <ContentBox type="example" title="Example 3.3-3 (2 人ゲームと量化ブール式)">
                <p>2 人のプレイヤー A、B が、A、B、A の順に、1 ビットずつ <InlineMath math="x_1, x_2, x_3" /> を選ぶ。最後に <InlineMath math="x_2 = x_3" /> であれば A の勝ち、そうでなければ B の勝ちとする。A に必勝の戦略があることは、次の量化ブール式が真であることと同値である。</p>
                <BlockMath math="\exists x_1\, \forall x_2\, \exists x_3\ (x_2 \leftrightarrow x_3)" />
                <p className="mt-2">この式は、どの <InlineMath math="x_2" /> に対しても <InlineMath math="x_3 = x_2" /> と選べるので、真である。実際、A は、B の手を最後にまねればよい。A の最後の手が、B の手のあとにあるからである。順序を変えて、A、B の順に 2 手のゲームにすると、<InlineMath math="\exists x_3\, \forall x_2\ (x_2 \leftrightarrow x_3)" /> となって偽になり、B に必勝の戦略ができる（A の手をまねればよい）。</p>
            </ContentBox>

            <p className="leading-relaxed">この対応が、PSPACE 完全性を、「ゲームの必勝法の判定の難しさ」という言葉で語れる理由です。</p>

            <ContentBox type="remark" title="ゲームと PSPACE 完全性">
                <p>2 人完全情報ゲームで、「先手に必勝法があるか」は、先手の手と後手の手を交互に量化した、量化ブール式の真偽に対応します。盤面の大きさ <InlineMath math="n" /> を変数として一般化したゲームの必勝法の判定は、多項式の長さで必ず終わるならば、PSPACE に属し、PSPACE 完全になるものも多くあります。有名な例として、地名しりとりを一般化した、ジェネラライズド・ジオグラフィ（グラフ上で、通った頂点を再び通れないしりとり）や、ヘックスが知られています。</p>
                <p className="mt-2">ここで、PSPACE に属するのは、手数が多項式で抑えられるゲームの場合です。ゲームが指数長にわたって続きうる場合（たとえば盤面の繰り返しが許されるチェスやチェッカーの一般化）は、必勝法の判定が EXP 完全になることが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、空間が対数のクラス NL に注目し、有向グラフの到達可能性が、NL の中で最も難しい問題であることを示します。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>量化ブール式の真偽判定 TQBF は、量化記号を交互に並べた式の真偽を問う問題で、PSPACE に属する（Proposition 3.3-1）。</li>
                    <li>空間 <InlineMath math="s" /> の計算を、量化ブール式 <InlineMath math="\psi_t" /> で、大きさ <InlineMath math="O(s(t + n))" /> で書ける。全称記号で 2 つの再帰呼び出しを 1 つにまとめるのが、大きさの爆発を避ける鍵である（Lemma 3.3-1）。</li>
                    <li>TQBF は PSPACE 完全で（Theorem 3.3-1）、TQBF <InlineMath math="\in P" /> であることと <InlineMath math="P = \mathrm{PSPACE}" /> は同値である（Corollary 3.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
