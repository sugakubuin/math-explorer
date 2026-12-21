import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function BooleanCircuitsAndPpoly() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">チューリング機械は、すべての長さの入力を、1 つの機械で処理します。これに対して、計算を、論理ゲートをつないだ回路で表す方法があります。回路は、入力の長さを固定して作るので、入力の長さごとに、別の回路を用意します。この「入力の長さごとに別の計算」という考え方は、計算の下界の証明に、とても適しています。回路は、機械よりも、組合せ的に扱いやすい対象だからです。</p>

            <p className="leading-relaxed">この節では、ブール回路を定め、ほとんどすべてのブール関数が、巨大な回路を必要とすることを示します。次に、多項式サイズの回路族で解ける言語のクラス <InlineMath math="P/\mathrm{poly}" /> を定め、P がこれに含まれることを示します。最後に、NP が <InlineMath math="P/\mathrm{poly}" /> に含まれると、多項式階層が崩壊する、というカープ＝リプトンの定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブール回路</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (ブール回路、サイズ、深さ、回路族)">
                <p><b>ブール回路</b>とは、閉路のない有向グラフで、次の節点をもつものである。入力節点 <InlineMath math="x_1, \ldots, x_n" />（入力辺をもたない）、ゲート節点（<InlineMath math="\land" />、<InlineMath math="\lor" /> は入力辺を 2 本、<InlineMath math="\lnot" /> は 1 本もつ）、そして出力節点が 1 つ。入力 <InlineMath math="x \in \{0, 1\}^n" /> を与えると、各ゲートの値が、入力辺の値から順に決まり、出力節点の値を、回路の出力 <InlineMath math="C(x)" /> とする。</p>
                <p>ゲートの個数を<b>サイズ</b>、入力節点から出力節点への最長の経路の長さを<b>深さ</b>という。長さ <InlineMath math="n" /> の入力を受け取る回路 <InlineMath math="C_n" /> を、<InlineMath math="n = 0, 1, 2, \ldots" /> について並べたものを、<b>回路族</b> <InlineMath math="\{C_n\}" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (4 ビットのパリティを計算する回路)">
                <p>2 ビットの排他的論理和は、<InlineMath math="a \oplus b = (a \lor b) \land \lnot(a \land b)" /> と書けるので、4 つのゲート（<InlineMath math="\lor" />、<InlineMath math="\land" />、<InlineMath math="\lnot" />、<InlineMath math="\land" />）で計算できる。4 ビットのパリティ <InlineMath math="x_1 \oplus x_2 \oplus x_3 \oplus x_4" /> は、<InlineMath math="(x_1 \oplus x_2) \oplus (x_3 \oplus x_4)" /> として、3 つの排他的論理和を、木の形に並べればよい。</p>
                <p className="mt-2">サイズは <InlineMath math="3 \times 4 = 12" /> である。排他的論理和 1 つの深さは 3 なので、2 段に重ねた全体の深さは 6 である。入力 <InlineMath math="(1, 1, 0, 1)" /> では、<InlineMath math="x_1 \oplus x_2 = 1 \oplus 1 = 0" />、<InlineMath math="x_3 \oplus x_4 = 0 \oplus 1 = 1" /> で、最後に <InlineMath math="0 \oplus 1 = 1" /> と計算でき、出力は 1（1 が奇数個）である。一般に、<InlineMath math="n" /> ビットのパリティは、サイズ <InlineMath math="O(n)" />、深さ <InlineMath math="O(\log n)" /> の回路で計算できる。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>Example 5.1-1 の、4 ビットのパリティの回路。四角が排他的論理和（4 つのゲートの部品）で、3 つを木の形に並べる。入力 <InlineMath math="(1, 1, 0, 1)" /> のときの各節点の値を、青で書いてある。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">ところが、小さな回路で計算できるブール関数は、実は、ごくわずかしかありません。これを、回路の個数を数えて示します。ブール関数が全部で何個あるか、サイズが小さい回路が全部で何個あるかを、比べるのです。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (シャノンの定理)">
                <p><InlineMath math="n \ge 9" /> とする。入力 <InlineMath math="n" /> ビットのブール関数 <InlineMath math="f : \{0, 1\}^n \to \{0, 1\}" /> のうち、サイズ <InlineMath math="2^n / (4n)" /> 以下の回路で計算できるものの割合は、次の値以下である。</p>
                <BlockMath math="2^{-2^{n-1}}" />
                <p>特に、ほとんどすべてのブール関数は、サイズが <InlineMath math="2^n / (4n)" /> より大きい回路を必要とする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>入力 <InlineMath math="n" /> ビットのブール関数は、全部で <InlineMath math="2^{2^n}" /> 個ある。サイズ <InlineMath math="s" /> 以下の回路の個数を数える。ゲートが足りない回路には、使わないゲートを足して、ちょうど <InlineMath math="s" /> 個にする。ゲートを、<InlineMath math="g_1, \ldots, g_s" /> と、入力辺が、前のゲートや入力節点からだけ来るように並べる。各ゲート <InlineMath math="g_j" /> について、種類（<InlineMath math="\land, \lor, \lnot" /> の 3 通り）と、入力辺の元（<InlineMath math="n + s" /> 個の節点から 2 個）の選び方は、高々 <InlineMath math="3(n + s)^2" /> 通りである。出力のゲートの選び方が <InlineMath math="s" /> 通りなので、サイズ <InlineMath math="s" /> の回路の個数は、次の値以下である。</p>
                <BlockMath math="s \cdot \bigl(3(n + s)^2\bigr)^s" />
                <p className="mt-2"><InlineMath math="s = \lfloor 2^n / (4n) \rfloor" /> とおく。<InlineMath math="n \ge 9" /> では <InlineMath math="s \ge n" /> なので、<InlineMath math="n + s \le 2s" />、<InlineMath math="3(n + s)^2 \le 12 s^2" /> である。対数をとると、次のようになる。</p>
                <BlockMath math="\begin{aligned} \log_2 \bigl(s \cdot (12 s^2)^s\bigr) &= s (2 \log_2 s + \log_2 12) + \log_2 s \\ &\le s \cdot 2n \le \frac{2^n}{4n} \cdot 2n = 2^{n-1} \end{aligned}" />
                <p className="mt-2">ここで、<InlineMath math="s \le 2^n/(4n)" /> から <InlineMath math="2\log_2 s \le 2n - 4 - 2\log_2 n" /> であり、<InlineMath math="n \ge 9" /> のとき、<InlineMath math="\log_2 12 + 2n - 4 - 2\log_2 n + \log_2 s / s \le 2n" /> となることを使った。したがって、サイズ <InlineMath math="s" /> 以下の回路で計算できる関数は、高々 <InlineMath math="2^{2^{n-1}}" /> 個で、全体の <InlineMath math="2^{2^{n-1}} / 2^{2^n} = 2^{-2^{n-1}}" /> 以下の割合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な数で、この定理の大きさを実感します。</p>

            <ContentBox type="example" title="Example 5.1-2 (n = 100 のときの見積もり)">
                <p><InlineMath math="n = 100" /> のとき、<InlineMath math="2^{100} \approx 1.27 \times 10^{30}" /> なので、<InlineMath math="2^n / (4n) \approx 3.2 \times 10^{27}" /> である。100 ビットのブール関数のほとんどは、<InlineMath math="3 \times 10^{27}" /> 個以上のゲートを必要とする。これは、観測可能な宇宙の原子の個数（約 <InlineMath math="10^{80}" />）よりは小さいが、実際に作れる回路の規模を、はるかに超えている。</p>
                <p className="mt-2">サイズが 100 万 <InlineMath math="(s = 10^6)" /> の回路の個数は、<InlineMath math="s \cdot (3(n+s)^2)^s" /> で、対数は、約 <InlineMath math="4.1 \times 10^7" /> ビットである。つまり、サイズ 100 万の回路で計算できる 100 ビットのブール関数は、高々 <InlineMath math="2^{4.1 \times 10^7}" /> 個だが、ブール関数は全部で <InlineMath math="2^{2^{100}}" /> 個ある。両者の比は、想像できないほど小さい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">P/poly</h2>

            <p className="leading-relaxed">回路族を使って、「入力の長さごとに別の計算を許す」クラスを定めます。機械による計算が、1 つのアルゴリズムで、すべての長さの入力を扱うのに対して、回路族は、長さごとに、まったく別の回路を使ってよい点が、強力です。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (クラス P/poly)">
                <p>多項式 <InlineMath math="p" /> と、各 <InlineMath math="C_n" /> のサイズが <InlineMath math="p(n)" /> 以下の回路族 <InlineMath math="\{C_n\}" /> があって、すべての語 <InlineMath math="x" /> について、次が成り立つとき、言語 <InlineMath math="L" /> は <b><InlineMath math="P/\mathrm{poly}" /></b> に属するという。</p>
                <BlockMath math="x \in L \iff C_{|x|}(x) = 1" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (単進法の言語)">
                <p>1 だけからなる語の言語 <InlineMath math="L \subseteq \{1\}^*" />（単進法の言語）は、どんなものでも <InlineMath math="P/\mathrm{poly}" /> に属する。<InlineMath math="1^n \in L" /> ならば、<InlineMath math="C_n" /> を、入力がすべて 1 であるかどうかを調べる回路（<InlineMath math="n - 1" /> 個の <InlineMath math="\land" />）にし、<InlineMath math="1^n \notin L" /> ならば、常に 0 を出力する回路にする。どちらもサイズ <InlineMath math="O(n)" /> である。</p>
                <p className="mt-2">たとえば、<InlineMath math="\{1^n \mid n \text{ 番目のチューリング機械が停止する}\}" /> は、決定不能な言語だが、<InlineMath math="P/\mathrm{poly}" /> に属する。回路族は、各 <InlineMath math="n" /> について、答えを回路に埋め込んでしまうので、<InlineMath math="C_n" /> を求める手続きが、存在しなくてもよい。これが、非一様な計算の強さと、もろさである。</p>
            </ContentBox>

            <p className="leading-relaxed">まず、P に属する言語は、すべて多項式サイズの回路族で解けます。機械の計算のタブロー（Theorem 1.4-1 の証明で使った、計算の履歴の表）を、そのまま回路にします。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (P は P/poly に含まれる)">
                <p><InlineMath math="P \subseteq P/\mathrm{poly}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L \in P" /> とする。Theorem 1.1-1 により、<InlineMath math="L" /> を、時間 <InlineMath math="T(n) = n^k" /> で判定する 1 テープの機械 <InlineMath math="M" /> がある。入力 <InlineMath math="x" />（長さ <InlineMath math="n" />）に対する、<InlineMath math="M" /> の計算のタブローは、<InlineMath math="T(n)" /> 行、<InlineMath math="T(n)" /> 列の表で、各マスは、テープの記号と、ヘッドがあればそのときの状態を表す。各マスは、有限個の値のどれかなので、<InlineMath math="O(1)" /> ビットで書ける。</p>
                <p className="mt-2">回路 <InlineMath math="C_n" /> を、次のように作る。第 1 行の各マスは、入力のビットか、定数である。第 <InlineMath math="t + 1" /> 行のマスの値は、第 <InlineMath math="t" /> 行の、真上と、その左右の、3 つのマスの値だけで決まる（Theorem 1.4-1 の証明の、局所性による）。この関数は、<InlineMath math="M" /> だけで決まる、<InlineMath math="O(1)" /> ビットから <InlineMath math="O(1)" /> ビットへの関数なので、定数サイズの回路で計算できる。最後の行に、受理状態が現れるかどうかを調べる回路をつければ、出力が得られる。</p>
                <p className="mt-2">この回路のサイズは、<InlineMath math="O(T(n)^2) = O(n^{2k})" /> で、多項式である。<InlineMath math="C_n(x) = 1" /> であることは、<InlineMath math="M" /> が <InlineMath math="x" /> を受理することと同値である。よって <InlineMath math="L \in P/\mathrm{poly}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">では、NP も <InlineMath math="P/\mathrm{poly}" /> に含まれるでしょうか。もし含まれるならば、SAT が多項式サイズの回路で解けることになります。これは、P と NP の問題に、直接は決着をつけませんが、多項式階層に、大きな影響を与えます。次の定理は、その影響を述べます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-3 (カープ＝リプトンの定理)">
                <p><InlineMath math="\mathrm{NP} \subseteq P/\mathrm{poly}" /> ならば、<InlineMath math="\mathrm{PH} = \Sigma_2^p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{NP} \subseteq P/\mathrm{poly}" /> とする。<InlineMath math="\Pi_2^p \subseteq \Sigma_2^p" /> を示せば、Proposition 4.4-1 (1) により <InlineMath math="\Sigma_2^p = \Pi_2^p" /> となり、Theorem 4.4-1 により <InlineMath math="\mathrm{PH} = \Sigma_2^p" /> が従う。</p>
                <p className="mt-2"><InlineMath math="L \in \Pi_2^p" /> とし、<InlineMath math="x \in L \iff \forall u\, \exists v\, R(x, u, v)" /> と書く。<InlineMath math="(x, u)" /> に対して、内側の <InlineMath math="\exists v\, R(x, u, v)" /> は NP の述語なので、Theorem 1.4-1 により、多項式時間で、論理式 <InlineMath math="\varphi_{x,u}" /> を作って、<InlineMath math="\exists v\, R(x, u, v) \iff \varphi_{x,u} \in \mathrm{SAT}" /> とできる。<InlineMath math="\varphi_{x,u}" /> の長さは、<InlineMath math="|x|" /> の多項式 <InlineMath math="m" /> 以下である。</p>
                <p className="mt-2"><b>自己還元</b>: 長さ <InlineMath math="m" /> 以下の論理式に対して、SAT の答えを出す回路 <InlineMath math="D" /> があるとする。論理式 <InlineMath math="\varphi" />（変数 <InlineMath math="w_1, \ldots, w_k" />）について、割り当てを、次のように作る。<InlineMath math="w_1 = 0" /> を代入した論理式 <InlineMath math="\varphi|_{w_1 = 0}" /> を <InlineMath math="D" /> に入れ、答えが 1 ならば <InlineMath math="w_1 = 0" />、そうでなければ <InlineMath math="w_1 = 1" /> と決める。決めた値を代入して、<InlineMath math="w_2" /> についても同じことをくり返し、<InlineMath math="w_k" /> まで決める。この割り当てを <InlineMath math="a_D(\varphi)" /> と書く。<InlineMath math="D" /> が正しいとき、<InlineMath math="\varphi" /> が充足可能ならば、<InlineMath math="a_D(\varphi)" /> は <InlineMath math="\varphi" /> を充足する（各段階で、充足可能性が保たれるから）。</p>
                <p className="mt-2"><b>回路の検査</b>: 回路 <InlineMath math="D" /> が、すべての論理式 <InlineMath math="\varphi" />（長さ <InlineMath math="m" /> 以下）について、次の条件 <InlineMath math="\mathrm{Cons}(D, \varphi)" /> をみたすことを考える。<InlineMath math="\varphi" /> に変数がなければ、<InlineMath math="D(\varphi)" /> は <InlineMath math="\varphi" /> の真偽に等しい。<InlineMath math="\varphi" /> に変数 <InlineMath math="w_1" /> があれば、<InlineMath math="D(\varphi) = 1 \iff D(\varphi|_{w_1 = 0}) = 1" /> または <InlineMath math="D(\varphi|_{w_1 = 1}) = 1" /> である。すべての <InlineMath math="\varphi" /> で条件が成り立てば、変数の個数についての帰納法で、<InlineMath math="D" /> は、すべての <InlineMath math="\varphi" /> について、正しく SAT を判定している。</p>
                <p className="mt-2">次の式を考える。<InlineMath math="D" /> は、多項式サイズの回路を表す語を動く。</p>
                <BlockMath math="x \in L \iff \exists D\ \forall u, \varphi\ \Bigl[ \mathrm{Cons}(D, \varphi) \land R\bigl(x, u, a_D(\varphi_{x,u})\bigr) \Bigr]" />
                <p className="mt-2">この式の右辺の述語は多項式時間で判定でき、量化記号は <InlineMath math="\exists, \forall" /> の順なので、右辺は <InlineMath math="\Sigma_2^p" /> の形である。左辺と右辺が同値であることを示す。(<InlineMath math="\Rightarrow" />) <InlineMath math="x \in L" /> とする。仮定 <InlineMath math="\mathrm{NP} \subseteq P/\mathrm{poly}" /> により、SAT を正しく判定する多項式サイズの回路 <InlineMath math="D" /> がある。これは、すべての <InlineMath math="\varphi" /> で <InlineMath math="\mathrm{Cons}" /> をみたす。各 <InlineMath math="u" /> について、<InlineMath math="\varphi_{x,u}" /> は充足可能なので、<InlineMath math="a_D(\varphi_{x,u})" /> がこれを充足し、<InlineMath math="R" /> が成り立つ。(<InlineMath math="\Leftarrow" />) 右辺が成り立つとき、各 <InlineMath math="u" /> について、<InlineMath math="v = a_D(\varphi_{x,u})" /> が、<InlineMath math="R(x, u, v)" /> をみたすので、<InlineMath math="\exists v\, R(x, u, v)" /> が成り立ち、<InlineMath math="x \in L" /> である。以上で、<InlineMath math="\Pi_2^p \subseteq \Sigma_2^p" /> が示された。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の核心である、自己還元による解の構成を、小さな式で動かします。</p>

            <ContentBox type="example" title="Example 5.1-4 (自己還元による解の構成)">
                <p><InlineMath math="\varphi = (w_1 \lor w_2) \land (\lnot w_1 \lor w_3) \land (\lnot w_2 \lor \lnot w_3)" /> に対して、正しい SAT の回路 <InlineMath math="D" /> が与えられたとする。まず <InlineMath math="D(\varphi) = 1" /> で、充足可能である。<InlineMath math="w_1 = 0" /> を代入すると <InlineMath math="w_2 \land (\lnot w_2 \lor \lnot w_3)" /> となり、<InlineMath math="w_2 = 1, w_3 = 0" /> で充足できるので、<InlineMath math="D = 1" /> であり、<InlineMath math="w_1 = 0" /> と決める。</p>
                <p className="mt-2">次に、<InlineMath math="w_2 = 0" /> を代入すると、第 1 の節が <InlineMath math="0 \lor 0" /> で偽になり、<InlineMath math="D = 0" /> なので、<InlineMath math="w_2 = 1" /> と決める。最後に、<InlineMath math="w_3 = 0" /> を代入すると、残りは真になり、<InlineMath math="D = 1" /> なので、<InlineMath math="w_3 = 0" /> と決める。得られた割り当て <InlineMath math="(w_1, w_2, w_3) = (0, 1, 0)" /> は、3 つの節を、それぞれ <InlineMath math="w_2" />、<InlineMath math="\lnot w_1" />、<InlineMath math="\lnot w_3" /> で真にする。回路への質問は、変数の個数と同じ 3 回で済む。</p>
            </ContentBox>

            <p className="leading-relaxed">非一様性と、下界の難しさについて、まとめておきます。</p>

            <ContentBox type="remark" title="一様性と、回路の下界が示しにくい理由">
                <p>回路族は、各 <InlineMath math="n" /> の回路 <InlineMath math="C_n" /> を、求める方法を要求しないので、Example 5.1-3 のように、決定不能な言語まで含んでしまいます。<InlineMath math="C_n" /> を、<InlineMath math="n" /> から多項式時間（または対数空間）で作れる、という条件をつけた回路族を、<b>一様な回路族</b>といい、一様な多項式サイズの回路族で解ける言語のクラスは、ちょうど P に一致します。</p>
                <p className="mt-2">NP のある問題が、多項式サイズの回路で解けない（<InlineMath math="\mathrm{NP} \not\subseteq P/\mathrm{poly}" />）ことが示せれば、<InlineMath math="P \ne \mathrm{NP}" /> が従いますが、そのような証明は、まだありません。Theorem 5.1-1 により、ほとんどすべての関数は大きな回路を必要とするのに、具体的な NP の問題について、示せている下界は、サイズが入力長の線形程度（<InlineMath math="n" /> の数倍）にとどまっています。「ほとんどすべて」の関数が難しいのに、具体的な 1 つの関数が難しいことを示せない、という状況は、「自然な証明」の障壁（§4.3 備考）とも関係しています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、深さを定数に制限した回路に対して、実際に下界を示します。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ブール回路は、ゲートをつないだ非巡回グラフで、サイズと深さをもつ（Definition 5.1-1）。ほとんどすべてのブール関数は、サイズが <InlineMath math="2^n/(4n)" /> を超える回路を必要とする（Theorem 5.1-1）。</li>
                    <li>多項式サイズの回路族で解ける言語のクラスが <InlineMath math="P/\mathrm{poly}" /> で、<InlineMath math="P \subseteq P/\mathrm{poly}" /> である（Definition 5.1-2、Theorem 5.1-2）。</li>
                    <li>カープ＝リプトンの定理：<InlineMath math="\mathrm{NP} \subseteq P/\mathrm{poly}" /> ならば <InlineMath math="\mathrm{PH} = \Sigma_2^p" />。SAT の自己還元で、回路から解を構成する（Theorem 5.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
