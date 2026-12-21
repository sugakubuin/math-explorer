import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1, Fig2_4_2 } from '../figures/Figures';

export default function CoNPAndIntermediateProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">NP は、「はい」の答えに、短くて検証しやすい証拠がある問題のクラスでした。では、「いいえ」の答えのほうに、短い証拠があるような問題は、どう扱えばよいでしょうか。充足可能性問題で、「充足可能である」ことの証拠は、充足する割り当て 1 つです。しかし、「充足不可能である」ことの証拠は、すべての割り当てが失敗することで、短い証拠が知られていません。この非対称性を、補集合のクラス co-NP で整理します。</p>

            <p className="leading-relaxed">この節の後半では、NP 完全であるとも、P に属するとも知られていない、2 つの問題を扱います。グラフ同型問題と、素因数分解です。素因数分解は、「はい」にも「いいえ」にも短い証拠がある、すなわち NP と co-NP の両方に属することが示せます。そのため、NP 完全でないと信じられている問題の代表例になっています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">補問題のクラス</h2>

            <p className="leading-relaxed">言語 <InlineMath math="L \subseteq \Sigma^*" /> に対して、<InlineMath math="L" /> に属さない語の全体を、<InlineMath math="L" /> の補集合 <InlineMath math="\overline{L} = \Sigma^* \setminus L" /> といいます。判定問題でいえば、答えの「はい」と「いいえ」を入れ替えた問題です。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (補言語、クラス co-NP)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> に対して、<InlineMath math="\overline{L} = \Sigma^* \setminus L" /> を <InlineMath math="L" /> の<b>補言語</b>という。補言語が NP に属する言語の全体を、<b>co-NP</b> と書く。</p>
                <BlockMath math="\text{co-NP} = \{\, L \mid \overline{L} \in \mathrm{NP} \,\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (UNSAT と TAUT)">
                <p>SAT の補言語を <b>UNSAT</b> と書く。UNSAT は、充足不可能な論理式の全体と、論理式を表さない語の全体を合わせたものである。論理式を表さない語かどうかは、多項式時間で判定できるので、SAT <InlineMath math="\in" /> NP から、UNSAT <InlineMath math="\in" /> co-NP である。</p>
                <p className="mt-2">論理式 <InlineMath math="\varphi" /> が、すべての割り当てで真であるとき、<InlineMath math="\varphi" /> を<b>恒真</b>（トートロジー）という。恒真な論理式の全体を <b>TAUT</b> とする。TAUT の補言語は、真偽を偽にする割り当てがある論理式と、論理式でない語の全体で、偽にする割り当てを証明書にすれば、多項式時間で検証できる。よって TAUT <InlineMath math="\in" /> co-NP である。具体的には、<InlineMath math="\varphi = (x_1 \lor \lnot x_2) \land x_2" /> は、割り当て <InlineMath math="(x_1, x_2) = (0, 1)" /> で偽になる。これが <InlineMath math="\varphi \notin \mathrm{TAUT}" /> の証明書である。</p>
            </ContentBox>

            <p className="leading-relaxed">co-NP と、P と NP の関係を、次の命題にまとめます。P が補集合で閉じていることから、P は NP と co-NP の共通部分に入ります。また、NP 完全な問題が co-NP に属すると、2 つのクラスが一致してしまいます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (co-NP と P、NP)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="P \subseteq \mathrm{NP} \cap \text{co-NP}" /> である。</p>
                <p>(2) NP 完全な言語が co-NP に属するならば、<InlineMath math="\mathrm{NP} = \text{co-NP}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="L \in P" /> とし、<InlineMath math="L" /> を判定する多項式時間の決定機械を <InlineMath math="M" /> とする。<InlineMath math="M" /> の受理状態と拒否状態を入れ替えた機械は、<InlineMath math="\overline{L}" /> を同じ時間で判定するので、<InlineMath math="\overline{L} \in P \subseteq \mathrm{NP}" /> である。よって <InlineMath math="L \in \text{co-NP}" /> である。また <InlineMath math="P \subseteq \mathrm{NP}" /> は既知である。</p>
                <p className="mt-2">(2) 言語 <InlineMath math="L" /> が NP 完全で、<InlineMath math="L \in \text{co-NP}" /> とする。まず <InlineMath math="\mathrm{NP} \subseteq \text{co-NP}" /> を示す。<InlineMath math="A \in \mathrm{NP}" /> とすると、<InlineMath math="A \le_p L" /> なので、多項式時間で計算できる関数 <InlineMath math="f" /> があって、すべての <InlineMath math="x" /> について <InlineMath math="x \in A \iff f(x) \in L" /> である。これは <InlineMath math="x \in \overline{A} \iff f(x) \in \overline{L}" /> とも書けるので、<InlineMath math="\overline{A} \le_p \overline{L}" /> である。<InlineMath math="\overline{L} \in \mathrm{NP}" /> だから、Proposition 1.3-1 (3) により、<InlineMath math="\overline{A} \in \mathrm{NP}" /> となり、<InlineMath math="A \in \text{co-NP}" /> である。</p>
                <p className="mt-2">次に <InlineMath math="\text{co-NP} \subseteq \mathrm{NP}" /> を示す。<InlineMath math="B \in \text{co-NP}" /> とすると、<InlineMath math="\overline{B} \in \mathrm{NP}" /> であり、上で示したことから <InlineMath math="\overline{B} \in \text{co-NP}" /> である。よって <InlineMath math="\overline{\overline{B}} = B \in \mathrm{NP}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">NP 完全性と同じように、co-NP の中で最も難しい問題を考えられます。恒真性の判定が、その代表です。</p>

            <ContentBox type="example" title="Example 2.4-2 (TAUT は co-NP 完全)">
                <p>任意の <InlineMath math="A \in \text{co-NP}" /> について、<InlineMath math="\overline{A} \in \mathrm{NP}" /> なので、Theorem 1.4-1 により、多項式時間で計算できる関数 <InlineMath math="x \mapsto \varphi_x" /> があって、<InlineMath math="x \in \overline{A} \iff \varphi_x \in \mathrm{SAT}" /> である。ここで、<InlineMath math="\lnot \varphi_x" /> を作ると、<InlineMath math="x \in A \iff \varphi_x \notin \mathrm{SAT} \iff \lnot \varphi_x \in \mathrm{TAUT}" /> となる。よって <InlineMath math="A \le_p \mathrm{TAUT}" /> であり、TAUT <InlineMath math="\in" /> co-NP と合わせて、TAUT は co-NP の中で最も難しい（co-NP 完全）。</p>
                <p className="mt-2">具体例として、<InlineMath math="\varphi = (x_1 \lor x_2) \land (\lnot x_1 \lor x_2) \land (x_1 \lor \lnot x_2) \land (\lnot x_1 \lor \lnot x_2)" /> は、4 通りの割り当てのそれぞれが 1 つの節を偽にするので、充足不可能である。ド・モルガンの法則で <InlineMath math="\lnot \varphi" /> を作ると、次のようになる。</p>
                <BlockMath math="\begin{aligned} \lnot \varphi &= (\lnot x_1 \land \lnot x_2) \lor (x_1 \land \lnot x_2) \\ &\quad \lor (\lnot x_1 \land x_2) \lor (x_1 \land x_2) \end{aligned}" />
                <p className="mt-2">4 つの項が 4 通りの割り当てを 1 つずつ表すので、どの割り当てでも <InlineMath math="\lnot \varphi" /> は真であり、<InlineMath math="\lnot \varphi \in \mathrm{TAUT}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラフ同型問題と素因数分解</h2>

            <p className="leading-relaxed">NP 完全でも P でもないと予想される問題として、よく知られているのがグラフ同型問題です。2 つのグラフが、頂点の名前の付け替えを除いて、同じ形をしているかどうかを問います。グラフの定義は、Definition 1.2-1 のとおりです。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (グラフ同型問題 GI)">
                <p>2 つのグラフ <InlineMath math="G_1 = (V_1, E_1)" /> と <InlineMath math="G_2 = (V_2, E_2)" /> が<b>同型</b>であるとは、全単射 <InlineMath math="\pi : V_1 \to V_2" /> で、すべての <InlineMath math="u, v \in V_1" /> について、次をみたすものが存在することをいう。</p>
                <BlockMath math="\{u, v\} \in E_1 \iff \{\pi(u), \pi(v)\} \in E_2" />
                <p>2 つのグラフが与えられたとき、同型かどうかを問う問題を、<b>グラフ同型問題（GI）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (同型なグラフと、同型でないグラフ)">
                <p><InlineMath math="G_1" /> を、頂点 <InlineMath math="1, \ldots, 5" /> と、辺 <InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}, \{4,5\}, \{5,1\}, \{1,3\}" /> からなるグラフとする。<InlineMath math="G_2" /> を、頂点 <InlineMath math="a, b, c, d, e" /> と、辺 <InlineMath math="\{c,a\}, \{a,d\}, \{d,b\}, \{b,e\}, \{e,c\}, \{c,d\}" /> からなるグラフとする。全単射 <InlineMath math="\pi" /> を、次で定める。</p>
                <BlockMath math="\pi(1) = c,\ \pi(2) = a,\ \pi(3) = d,\ \pi(4) = b,\ \pi(5) = e" />
                <p className="mt-2"><InlineMath math="G_1" /> の 6 本の辺は、<InlineMath math="\pi" /> でそれぞれ <InlineMath math="\{c,a\}, \{a,d\}, \{d,b\}, \{b,e\}, \{e,c\}, \{c,d\}" /> に移る。これは <InlineMath math="G_2" /> の辺の全体と一致するので、<InlineMath math="G_1" /> と <InlineMath math="G_2" /> は同型である。</p>
                <p className="mt-2">次に、<InlineMath math="G_3" /> を、頂点 <InlineMath math="1, \ldots, 5" /> と、辺 <InlineMath math="\{1,2\}, \{2,3\}, \{1,3\}, \{3,4\}, \{4,5\}, \{3,5\}" /> からなるグラフとする（頂点 3 で 2 つの三角形が接する形）。辺の本数はどちらも 6 だが、次数（頂点に接する辺の本数）が違う。<InlineMath math="G_1" /> の次数は 3, 3, 2, 2, 2 で、<InlineMath math="G_3" /> の次数は、頂点 3 が 4、他が 2 である。同型写像は次数を保つので、<InlineMath math="G_1" /> と <InlineMath math="G_3" /> は同型でない。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>Example 2.4-3 の 3 つのグラフ。<InlineMath math="G_1" /> と <InlineMath math="G_2" /> は、<InlineMath math="\pi" /> で頂点を同じ色に対応させると、辺がすべて一致する。<InlineMath math="G_3" /> は、頂点 3 の次数が 4 で、<InlineMath math="G_1" /> と同型でない。</>}>
                <Fig2_4_1 />
            </Figure>

            <p className="leading-relaxed">もう 1 つは、整数の素因数分解です。素因数分解そのものは、関数を求める問題ですが、答えが「はい」「いいえ」の問題として、次の形にします。</p>

            <ContentBox type="definition" title="Definition 2.4-3 (素因数分解の判定版 FACT)">
                <p>2 進法で書かれた正の整数 <InlineMath math="N" /> と <InlineMath math="k" /> が与えられたとき、次をみたす整数 <InlineMath math="d" /> が存在するかどうかを問う問題を、素因数分解の判定版（<b>FACT</b>）という。</p>
                <BlockMath math="d \mid N, \qquad 1 < d \le k" />
                <p>この条件は、<InlineMath math="N" /> の最小の素因数が <InlineMath math="k" /> 以下であることと同値である。このような <InlineMath math="d" /> が存在する入力 <InlineMath math="(N, k)" /> の全体を、言語 FACT とみなす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-4 (N = 91 の場合)">
                <p><InlineMath math="N = 91 = 7 \times 13" /> である。<InlineMath math="k = 7" /> のとき、<InlineMath math="d = 7" /> が条件をみたすので、<InlineMath math="(91, 7) \in \mathrm{FACT}" /> である。<InlineMath math="k = 6" /> のとき、<InlineMath math="d = 2, 3, 4, 5, 6" /> はどれも 91 を割り切らない（<InlineMath math="91 = 2 \cdot 45 + 1 = 3 \cdot 30 + 1 = 4 \cdot 22 + 3 = 5 \cdot 18 + 1 = 6 \cdot 15 + 1" />）ので、<InlineMath math="(91, 6) \notin \mathrm{FACT}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">GI と FACT が NP に属することを示します。GI は、同型写像が、そのまま短い証拠になります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (GI は NP に属する)">
                <p>GI は NP に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2 つのグラフの頂点数を <InlineMath math="n" /> とする。証明書を、全単射 <InlineMath math="\pi" />（<InlineMath math="n" /> 個の頂点の対応）とする。検証者は、<InlineMath math="\pi" /> が全単射であることと、すべての頂点の対 <InlineMath math="\{u, v\}" /> について、<InlineMath math="\{u, v\} \in E_1" /> と <InlineMath math="\{\pi(u), \pi(v)\} \in E_2" /> が同値であることを調べる。これは <InlineMath math="O(n^2)" /> 回の確認で済み、多項式時間である。同型であるときに限って、このような証明書が存在するので、GI <InlineMath math="\in" /> NP である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">FACT の場合は、「<InlineMath math="N" /> に小さな約数がある」ことには、約数そのものが証明書になります。一方、「小さな約数がない」ことを示すには、<InlineMath math="N" /> のすべての素因数を示し、それらが本当に素数であることを保証する必要があります。この「素数であることの証明書」を、プラットが作りました。次の命題は、素数の全体が NP に属することを示します。</p>

            <ContentBox type="proposition" title="Proposition 2.4-3 (素数判定の言語 PRIMES は NP に属する)">
                <p>素数を 2 進法で書いた語の全体を、言語 PRIMES とする。PRIMES は NP に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>素数の判定は、次の主張に基づく。</p>
                <p className="mt-2"><b>主張</b>: 3 以上の整数 <InlineMath math="p" /> が素数であることは、次の条件をみたす整数 <InlineMath math="g" /> が存在することと同値である。ただし <InlineMath math="p - 1" /> の素因数分解を <InlineMath math="p - 1 = q_1^{e_1} \cdots q_r^{e_r}" />（<InlineMath math="q_1, \ldots, q_r" /> は相異なる素数）とする。</p>
                <BlockMath math="g^{p-1} \equiv 1, \qquad g^{(p-1)/q_i} \not\equiv 1 \pmod p \quad (i = 1, \ldots, r)" />
                <p className="mt-2">(<InlineMath math="p" /> が素数のとき) 2-7 整数論I の Theorem 7.1-1 により、<InlineMath math="p" /> を法とする原始根 <InlineMath math="g" /> が存在し、<InlineMath math="g" /> の位数は <InlineMath math="p - 1" /> である。位数の定義から <InlineMath math="g^{p-1} \equiv 1" /> で、<InlineMath math="p - 1" /> より小さい正の整数 <InlineMath math="(p-1)/q_i" /> では <InlineMath math="g^{(p-1)/q_i} \not\equiv 1" /> である。</p>
                <p className="mt-2">(条件をみたす <InlineMath math="g" /> があるとき) <InlineMath math="g" /> の <InlineMath math="p" /> を法とする位数を <InlineMath math="h" /> とする。<InlineMath math="g^{p-1} \equiv 1" /> から、2-7 整数論I の Proposition 7.1-1 (1) により <InlineMath math="h \mid p - 1" /> である（<InlineMath math="g^{p-1} \equiv 1" /> から <InlineMath math="\gcd(g, p) = 1" /> も従う）。<InlineMath math="h \ne p - 1" /> とすると、<InlineMath math="(p-1)/h > 1" /> は、ある素数 <InlineMath math="q_i" /> で割り切れるので、<InlineMath math="h \mid (p-1)/q_i" /> となり、<InlineMath math="g^{(p-1)/q_i} \equiv 1" /> が従う。これは条件に反する。よって <InlineMath math="h = p - 1" /> である。2-7 整数論I の Proposition 7.1-1 (1) により <InlineMath math="h \mid \phi(p)" /> なので <InlineMath math="p - 1 \le \phi(p)" /> であり、<InlineMath math="\phi(p) \le p - 1" /> と合わせて <InlineMath math="\phi(p) = p - 1" /> となる。2-7 整数論I の Proposition 6.1-1 (2) により、<InlineMath math="p" /> は素数である。</p>
                <p className="mt-2"><b>証明書</b>: 素数 <InlineMath math="p" /> に対するプラットの証明書を、再帰的に定める。<InlineMath math="p = 2" /> の証明書は空とする。<InlineMath math="p \ge 3" /> のとき、証明書は、上の主張の <InlineMath math="g" />、<InlineMath math="p - 1" /> の素因数分解 <InlineMath math="q_1^{e_1} \cdots q_r^{e_r}" />、および各 <InlineMath math="q_i" /> のプラットの証明書の組である。</p>
                <p className="mt-2"><b>検証</b>: 検証者は、各 <InlineMath math="q_i^{e_i}" /> の積が <InlineMath math="p - 1" /> であることと、主張の条件を、くり返し二乗法による冪乗で確かめ、さらに各 <InlineMath math="q_i" /> の証明書を再帰的に検証する。各 <InlineMath math="q_i" /> が素数であることは、再帰的な検証で保証されるので、積が <InlineMath math="p - 1" /> であれば、書かれた分解は <InlineMath math="p - 1" /> の素因数分解そのものである（素因数分解の一意性による）。よって、<InlineMath math="p" /> が合成数ならば、主張により、条件をみたす <InlineMath math="g" /> がないので、どんな証明書もこの検証を通らない。</p>
                <p className="mt-2"><b>証明書の大きさ</b>: 素数 <InlineMath math="p" /> の証明書に現れる素数の個数（<InlineMath math="p" /> 自身を含み、素数 2 は数えない）を <InlineMath math="N(p)" /> とすると、<InlineMath math="N(p) \le 2\log_2 p - 1" /> である。<InlineMath math="p = 2" /> のときは <InlineMath math="N(2) = 0" /> で成り立つ。<InlineMath math="p \ge 3" /> のとき、<InlineMath math="p - 1" /> は偶数なので <InlineMath math="q_1 = 2" /> としてよく、帰納法の仮定から、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} N(p) &= 1 + \sum_{i=2}^{r} N(q_i) \\ &\le 1 + \sum_{i=2}^{r} \bigl(2\log_2 q_i - 1\bigr) \\ &= 1 + 2\log_2 \prod_{i=2}^{r} q_i - (r - 1) \end{aligned}" />
                <p className="mt-2"><InlineMath math="q_2, \ldots, q_r" /> は相異なる奇素数で、積は <InlineMath math="(p-1)/2" /> を超えないので、<InlineMath math="N(p) \le 1 + 2\log_2 \frac{p-1}{2} - (r - 1) = 2\log_2 (p - 1) - r \le 2\log_2 p - 1" /> である。各素数に対する証明書の部分は <InlineMath math="O(\log p)" /> ビットなので、証明書全体は <InlineMath math="O(\log^2 p)" /> ビットで、<InlineMath math="p" /> の長さの多項式である。各素数での検証は、高々 <InlineMath math="\log_2 p" /> 回の冪乗と掛け算で、多項式時間で済み、素数は <InlineMath math="O(\log p)" /> 個なので、検証も多項式時間である。よって PRIMES <InlineMath math="\in" /> NP である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">プラットの証明書を、<InlineMath math="p = 23" /> で実際に作ります。<InlineMath math="p - 1 = 22 = 2 \cdot 11" /> から始めて、11 の証明書、さらに 5 の証明書へと、素数が小さくなる方向にたどります。</p>

            <ContentBox type="example" title="Example 2.4-5 (p = 23 のプラットの証明書)">
                <p><InlineMath math="p = 23" /> では、<InlineMath math="p - 1 = 22 = 2 \cdot 11" /> であり、<InlineMath math="g = 5" /> をとる。<InlineMath math="5^2 = 25 \equiv 2" />、<InlineMath math="5^4 \equiv 4" />、<InlineMath math="5^8 \equiv 16" /> なので、<InlineMath math="5^{11} = 5^8 \cdot 5^2 \cdot 5 \equiv 16 \cdot 2 \cdot 5 = 160 \equiv -1 \pmod{23}" /> である。よって次が成り立つ。</p>
                <BlockMath math="5^{22} \equiv 1, \quad 5^{22/2} = 5^{11} \equiv -1 \not\equiv 1, \quad 5^{22/11} = 5^2 \equiv 2 \not\equiv 1" />
                <p className="mt-2">次に、素因数 11 の証明書を作る。<InlineMath math="11 - 1 = 10 = 2 \cdot 5" /> で、<InlineMath math="g = 2" /> をとると、<InlineMath math="2^{10} = 1024 = 93 \cdot 11 + 1 \equiv 1" />、<InlineMath math="2^{10/2} = 2^5 = 32 \equiv 10 \not\equiv 1" />、<InlineMath math="2^{10/5} = 2^2 = 4 \not\equiv 1 \pmod{11}" /> である。最後に、素因数 5 の証明書を作る。<InlineMath math="5 - 1 = 4 = 2^2" /> で、<InlineMath math="g = 2" /> をとると、<InlineMath math="2^4 = 16 \equiv 1" />、<InlineMath math="2^{4/2} = 2^2 = 4 \not\equiv 1 \pmod 5" /> である。これで、<InlineMath math="23 \to 11 \to 5" /> の証明書が完成する（素数 2 の証明書は空）。</p>
            </ContentBox>

            <Figure label="Figure 2.4-2" caption={<>Example 2.4-5 の証明書の木。各素数に、原始根 <InlineMath math="g" /> と <InlineMath math="p - 1" /> の素因数分解が付き、素因数の 11 と 5 の証明書が下につながる。素数 2 の証明書は空である。</>}>
                <Fig2_4_2 />
            </Figure>

            <p className="leading-relaxed">これで、FACT の補問題にも、短い証拠が作れます。素因数分解の一意性（算術の基本定理）から、「最小の素因数が <InlineMath math="k" /> より大きい」ことは、すべての素因数と、それぞれの素数の証明書を示せば、確かめられるからです。</p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (FACT は NP と co-NP に属する)">
                <p>FACT は <InlineMath math="\mathrm{NP} \cap \text{co-NP}" /> に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(NP に属すること) 証明書を、条件 <InlineMath math="d \mid N" /> かつ <InlineMath math="1 < d \le k" /> をみたす <InlineMath math="d" /> とする。<InlineMath math="N" /> を <InlineMath math="d" /> で割って余りが 0 であることを確かめるのは、多項式時間である。</p>
                <p className="mt-2">(co-NP に属すること) FACT の補言語は、形式が正しくない語と、<InlineMath math="N" /> に <InlineMath math="k" /> 以下の 1 より大きい約数がない <InlineMath math="(N, k)" /> の全体である。前者は多項式時間で判定できるので、後者について、NP に属することを示す。証明書を、<InlineMath math="N" /> の素因数分解 <InlineMath math="N = p_1^{e_1} \cdots p_s^{e_s}" />（<InlineMath math="N = 1" /> のときは空）と、各 <InlineMath math="p_i" /> のプラットの証明書とする。検証者は、積が <InlineMath math="N" /> に等しいことと、各 <InlineMath math="p_i" /> の証明書（Proposition 2.4-3）を確かめ、最後に、すべての <InlineMath math="p_i" /> が <InlineMath math="k" /> より大きいことを確かめる。</p>
                <p className="mt-2">この検証を通るとき、2-7 整数論I の Theorem 3.2-2 により、<InlineMath math="N" /> の素因数分解は一意なので、<InlineMath math="N" /> の素因数は <InlineMath math="p_1, \ldots, p_s" /> だけである。約数 <InlineMath math="d > 1" /> は素因数をもち、その素因数は <InlineMath math="d" /> 以下で <InlineMath math="k" /> より大きいので、<InlineMath math="d > k" /> である。よって <InlineMath math="(N, k) \notin \mathrm{FACT}" /> である。逆に、<InlineMath math="(N, k) \notin \mathrm{FACT}" /> ならば、真の素因数分解とその証明書が、検証を通る。素因数の個数（重複を含めて）は <InlineMath math="\log_2 N" /> 以下で、各証明書は <InlineMath math="\log N" /> の多項式の大きさなので、証明書全体と検証は、多項式時間で済む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">GI と FACT について、わかっていることを整理します。</p>

            <ContentBox type="remark" title="NP 完全とは知られていない問題">
                <p>FACT は NP と co-NP の両方に属します。もし FACT が NP 完全だったとすると、Proposition 2.4-1 (2) により、NP と co-NP が一致してしまいます。この一致は、P と NP が異なることと同じくらい、起きないと予想されているので、FACT は NP 完全でないと考えられています。しかし、多項式時間のアルゴリズムも、知られていません。素数であるかどうかの判定（PRIMES）は、2002 年に、アグラワル、カヤル、サクセナが、多項式時間のアルゴリズムを与えて、P に属することが示されました。一方、素因数分解を量子計算機で行えば、ショアのアルゴリズムで多項式時間になることが知られています。</p>
                <p className="mt-2">GI も、NP 完全であるとは知られていません。2015 年にバーバイは、準多項式時間（<InlineMath math="2^{(\log n)^{O(1)}}" /> 時間）のアルゴリズムを発表しました。さらに、GI が NP 完全ならば、多項式階層が第 2 段で潰れる（§4.4）ことが知られていて、このことも、GI が NP 完全でないことを示唆します。P と NP が異なるとき、NP 完全でも P でもない問題が存在すること（ラドナーの定理）は、§4.2 で示します。</p>
            </ContentBox>

            <p className="leading-relaxed">第 3 章では、時間ではなく、使う記憶領域の大きさに注目して、問題を分類します。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>補言語が NP に属する言語の全体を co-NP という。<InlineMath math="P \subseteq \mathrm{NP} \cap \text{co-NP}" /> で、NP 完全な言語が co-NP に属すると NP と co-NP が一致する（Proposition 2.4-1）。</li>
                    <li>UNSAT と TAUT は co-NP の問題で、TAUT は co-NP 完全である（Example 2.4-1、Example 2.4-2）。</li>
                    <li>GI は同型写像を証明書として NP に属する（Proposition 2.4-2）。素数の全体は、プラットの証明書により NP に属し（Proposition 2.4-3）、FACT は <InlineMath math="\mathrm{NP} \cap \text{co-NP}" /> に属する（Corollary 2.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
