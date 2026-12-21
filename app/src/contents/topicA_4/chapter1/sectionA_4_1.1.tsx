import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function TimeComplexityAndClassP() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">オートマトン理論では、ある問題が計算で解けるかどうかを、「決定可能か、そうでないか」という二分法で調べました。しかし、決定可能な問題の中にも、現実には解けないものがあります。入力の長さが 100 の問題を解くのに、宇宙の年齢よりも長い時間がかかるのなら、その問題は、理論上は解けても、実際には解けません。計算複雑性理論は、「解けるか」ではなく、「どれだけの資源を使って解けるか」を問う理論です。</p>

            <p className="leading-relaxed">この節では、最も基本的な資源である時間を扱います。入力の長さ <InlineMath math="n" /> の関数として計算の手間を表すために、漸近記法（ぜんきんきほう）を用意します。次に、チューリング機械の時間計算量を定義し、機械の細かい仕様（テープの本数など）が、時間をどれだけ変えるかを調べます。最後に、多項式時間で解ける問題のクラス <InlineMath math="P" /> を定め、それが、機械の仕様の選び方に左右されない、頑健な概念であることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸近記法と時間計算量</h2>

            <p className="leading-relaxed">計算の手間を、ステップ数で厳密に書くと、機械の定義の些細な違い（状態の数や、ヘッドの動かし方）で、数が少しずつ変わってしまいます。そこで、入力が大きいときの増え方だけに注目し、定数倍や小さな項を無視します。そのための記号が、次のランダウの記号（Landau symbol）です。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (漸近記法)">
                <p><InlineMath math="f, g : \mathbb{N} \to [0, \infty)" /> とする。ある定数 <InlineMath math="c > 0" /> と <InlineMath math="n_0" /> が存在して、<InlineMath math="n \ge n_0" /> であるすべての <InlineMath math="n" /> について</p>
                <BlockMath math="f(n) \le c\, g(n)" />
                <p>が成り立つとき、<InlineMath math="f(n) = O(g(n))" /> と書く（<b>ビッグオー（big-O）</b>）。不等号の向きを逆にして <InlineMath math="f(n) \ge c\, g(n)" /> が成り立つとき <InlineMath math="f(n) = \Omega(g(n))" /> と書き、両方が成り立つとき <InlineMath math="f(n) = \Theta(g(n))" /> と書く。また、任意の <InlineMath math="\varepsilon > 0" /> に対し、ある <InlineMath math="n_0" /> が存在して、<InlineMath math="n \ge n_0" /> であるすべての <InlineMath math="n" /> について</p>
                <BlockMath math="f(n) \le \varepsilon\, g(n)" />
                <p>が成り立つとき、<InlineMath math="f(n) = o(g(n))" /> と書く（<b>スモールオー（small-o）</b>）。ある定数 <InlineMath math="k" /> について <InlineMath math="f(n) = O(n^k)" /> であることを、<InlineMath math="f(n) = n^{O(1)}" /> または <InlineMath math="f(n) = \mathrm{poly}(n)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (漸近記法の確認)">
                <p>(1) <InlineMath math="n \ge 1" /> のとき <InlineMath math="3n^2 \le 3n^2 + 5n + 2 \le 3n^2 + 5n^2 + 2n^2 = 10 n^2" /> である。したがって、<InlineMath math="c = 3" /> と <InlineMath math="c = 10" />、<InlineMath math="n_0 = 1" /> により、<InlineMath math="3n^2 + 5n + 2 = \Theta(n^2)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="n^3 = O(n^2)" /> が成り立つとすると、ある <InlineMath math="c" />、<InlineMath math="n_0" /> について、<InlineMath math="n \ge n_0" /> のとき <InlineMath math="n^3 \le c n^2" />、すなわち <InlineMath math="n \le c" /> となるが、<InlineMath math="n" /> はいくらでも大きくとれるので矛盾する。よって <InlineMath math="n^3 \ne O(n^2)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="n > 100" /> のとき、2 項定理より <InlineMath math="2^n \ge \binom{n}{101} \ge \dfrac{(n - 100)^{101}}{101!}" /> である。したがって次が成り立ち、右辺は <InlineMath math="n \to \infty" /> のとき 0 に収束する。よって <InlineMath math="n^{100} = o(2^n)" /> である。</p>
                <BlockMath math="\frac{n^{100}}{2^n} \le \frac{101!\, n^{100}}{(n-100)^{101}}" />
                <p className="mt-2">(4) <InlineMath math="\log_2 n = \dfrac{\ln 10}{\ln 2}\log_{10} n" /> なので、対数の底を変えても定数倍が変わるだけである。したがって、<InlineMath math="O(\log n)" /> のように書くとき、底は指定しなくてよい。</p>
            </ContentBox>

            <p className="leading-relaxed">漸近記法が使えるようになったので、チューリング機械の計算の手間を測ります。入力の長さ <InlineMath math="n" /> に対して、機械が停止するまでに動くステップ数の、最悪の場合を考えます。ここで扱う機械は、A-3 オートマトン理論 の Definition 4.1-3 の多テープ機械（決定性）です。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (時間計算量)">
                <p>決定機械 <InlineMath math="M" />（どの入力でも停止するチューリング機械）に対し、長さ <InlineMath math="n" /> の入力での最大のステップ数を、<InlineMath math="M" /> の<b>時間計算量（time complexity）</b>という。これは <InlineMath math="n" /> の関数で、<InlineMath math="t_M(n)" /> と書く。</p>
                <BlockMath math="t_M(n) = \max_{|w| = n} \mathrm{steps}_M(w)" />
                <p>ここで <InlineMath math="\mathrm{steps}_M(w)" /> は、<InlineMath math="M" /> が入力 <InlineMath math="w" /> で停止するまでのステップ数である。</p>
                <p><InlineMath math="t : \mathbb{N} \to \mathbb{N}" /> に対し、<InlineMath math="t_M(n) = O(t(n))" /> となる多テープの決定機械 <InlineMath math="M" /> で決定できる言語の全体を、<InlineMath math="\mathrm{TIME}(t(n))" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (0^n 1^n を判定する時間)">
                <p>語の長さを <InlineMath math="N" /> とする。A-3 オートマトン理論 の Example 4.1-1 の 1 テープ機械は、左端の 0 に <InlineMath math="X" />、対応する 1 に <InlineMath math="Y" /> を書く往復をくり返す。1 回の往復では、ヘッドが入力の上を 1 往復するだけなので、高々 <InlineMath math="2N + 2" /> ステップである。往復は、0 の個数（高々 <InlineMath math="N" />）より多くはならないので、全体で <InlineMath math="O(N^2)" /> 時間である。</p>
                <p className="mt-2">一方、A-3 オートマトン理論 の Example 4.1-4 の 2 テープ機械は、0 を第 2 テープに写し、第 2 テープを逆向きに読みながら 1 と照合するので、各テープのヘッドが、入力を高々数回通るだけである。よって <InlineMath math="O(N)" /> 時間であり、<InlineMath math="\{0^n 1^n\} \in \mathrm{TIME}(n)" /> である。同じ言語でも、機械の仕様によって、ステップ数の次数が変わる。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>多項式と指数関数の増え方。<InlineMath math="n^2" />、<InlineMath math="n^3" />、<InlineMath math="2^n" /> を比べると、<InlineMath math="n" /> が小さいうちは <InlineMath math="2^n" /> が小さいが、<InlineMath math="n = 10" /> を超えると <InlineMath math="n^3" /> を追い抜き、急に増える。</>}>
                <Fig1_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テープの数とクラス <InlineMath math="P" /></h2>

            <p className="leading-relaxed">Example 1.1-2 では、テープを増やすと、同じ言語がより速く判定できました。A-3 オートマトン理論 の Theorem 4.1-2 は、多テープ機械が 1 テープ機械で模倣できることを示しましたが、そのときの時間の増え方には触れませんでした。次の定理は、模倣による時間の増加を、定量的に評価します。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (多テープ機械の 1 テープ機械による模倣)">
                <p><InlineMath math="t(n) \ge n" /> とする。<InlineMath math="k" /> テープの決定機械 <InlineMath math="M" /> が <InlineMath math="t(n)" /> 時間で言語 <InlineMath math="L" /> を決定するならば、<InlineMath math="L" /> を <InlineMath math="O(t(n)^2)" /> 時間で決定する 1 テープの機械が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>A-3 オートマトン理論 の Theorem 4.1-2 の構成を使い、模倣の時間を数える。1 テープの機械 <InlineMath math="S" /> は、<InlineMath math="M" /> の <InlineMath math="k" /> 本のテープの内容を、区切り記号 <InlineMath math="\#" /> でつないで 1 本に書き、各テープのヘッドの位置に印をつける。</p>
                <p className="mt-2"><InlineMath math="M" /> は、<InlineMath math="t(n)" /> ステップのあいだに、各テープで高々 <InlineMath math="t(n)" /> マスしか動けず、入力の長さは <InlineMath math="n \le t(n)" /> なので、各テープの使用領域は <InlineMath math="O(t(n))" /> マスである。したがって、<InlineMath math="S" /> のテープの使用領域は <InlineMath math="O(t(n))" /> マスである。最初に、入力の後ろに区切り記号と空のテープ <InlineMath math="k - 1" /> 本分を書く作業は、<InlineMath math="O(n)" /> ステップである。</p>
                <p className="mt-2"><InlineMath math="M" /> の 1 ステップの模倣は、使用領域を左から右へ走査して、印のついた <InlineMath math="k" /> 個の記号を集め、もう一度走査して、記号の書き換えと印の移動を行う作業である。使用領域が広がるときは、右側の内容を 1 マスずつずらすが、それも 1 回の走査と同程度である。したがって、1 ステップの模倣は <InlineMath math="O(t(n))" /> ステップである。<InlineMath math="M" /> の <InlineMath math="t(n)" /> ステップを模倣するので、全体では <InlineMath math="O(t(n)) \cdot t(n) = O(t(n)^2)" /> ステップである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、テープの本数を変えると、時間の次数が変わることはあっても、多項式であることは変わらないことが分かります。具体的な数値で確かめます。</p>

            <ContentBox type="example" title="Example 1.1-3 (2 テープから 1 テープへ)">
                <p>Example 1.1-2 の 2 テープ機械は <InlineMath math="O(N)" /> 時間である。Theorem 1.1-1 により、この機械を模倣する 1 テープ機械は <InlineMath math="O(N^2)" /> 時間である。たとえば <InlineMath math="N = 1000" /> のとき、2 テープ機械は約 <InlineMath math="10^3" /> ステップ、模倣の機械は高々 <InlineMath math="10^6" /> に定数を掛けたステップで動く。ステップ数は増えるが、<InlineMath math="N" /> の多項式であることは変わらない。</p>
            </ContentBox>

            <p className="leading-relaxed">テープの本数によって変わる量は、多項式の次数だけです。そこで、次数の違いを無視して、「ある多項式で抑えられる時間」で解ける問題を、効率的に解ける問題の目安とします。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (クラス P)">
                <p>多項式時間で決定できる言語の全体を、<b>クラス <InlineMath math="P" /></b> という。</p>
                <BlockMath math="P = \bigcup_{k \ge 1} \mathrm{TIME}(n^k)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (P に属する言語)">
                <p>(1) 正規言語は <InlineMath math="P" /> に属する。DFA の遷移を、入力の語を左から右へ 1 回読みながら実行すればよい。語の長さを <InlineMath math="N" /> とすると、<InlineMath math="N + 1" /> ステップで停止する。</p>
                <p className="mt-2">(2) <InlineMath math="\{0^n 1^n : n \ge 1\}" /> は、Example 1.1-2 により <InlineMath math="O(N)" /> 時間（2 テープ）で決定できるので、<InlineMath math="P" /> に属する。1 テープ機械を使っても、<InlineMath math="O(N^2)" /> 時間なので、結論は変わらない。Theorem 1.1-1 により、<InlineMath math="P" /> の定義で、機械を 1 テープに限っても、多テープを許しても、同じクラスが得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式時間の例と閉包性</h2>

            <p className="leading-relaxed">以降では、整数は 2 進法で書かれた語として入力されるものとします。このとき、入力の長さ <InlineMath math="n" /> は、数の桁数であり、数そのものの大きさではありません。最初の例は、2 つの整数の最大公約数を求めるユークリッドの互除法です。この方法は、整数論で扱いますが、ここでは、必要なステップ数を評価して、多項式時間であることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (ユークリッドの互除法の計算量)">
                <p><InlineMath math="a > b \ge 1" /> に対し、ユークリッドの互除法が終わるまでの割り算の回数は、高々 <InlineMath math="2\log_2 a + 2" /> 回である。したがって、<InlineMath math="\gcd(a, b) = 1" /> かどうかの判定は、多項式時間でできる。すなわち、次の言語は <InlineMath math="P" /> に属する。</p>
                <BlockMath math="\mathrm{RELPRIME} = \{\langle a, b \rangle : \gcd(a, b) = 1\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r_0 = a" />、<InlineMath math="r_1 = b" />、<InlineMath math="r_{i+1} = r_{i-1} \bmod r_i" /> とする。<InlineMath math="r_{i+2} < r_i / 2" /> が成り立つことを示す。<InlineMath math="r_{i+1} \le r_i / 2" /> ならば、<InlineMath math="r_{i+2} < r_{i+1} \le r_i / 2" /> である。<InlineMath math="r_{i+1} > r_i / 2" /> ならば、<InlineMath math="r_i / r_{i+1} < 2" /> なので、商は 1 であり、<InlineMath math="r_{i+2} = r_i - r_{i+1} < r_i / 2" /> である。</p>
                <p className="mt-2">したがって、<InlineMath math="r_{2j} < a / 2^j" /> である。<InlineMath math="r_{2j} \ge 1" /> である間は終わらないので、<InlineMath math="2^j < a" />、すなわち <InlineMath math="j < \log_2 a" /> が必要であり、割り算の回数は高々 <InlineMath math="2\log_2 a + 2" /> 回である。入力 <InlineMath math="a, b" /> のビット数を <InlineMath math="n" /> とすると、回数は <InlineMath math="O(n)" /> であり、各割り算は、筆算の方法で <InlineMath math="O(n^2)" /> ステップでできる。よって全体で <InlineMath math="O(n^3)" /> 時間であり、RELPRIME の判定は、最大公約数を求めて 1 と比べればよいので、多項式時間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">互除法の割り算の回数を、具体的な数で確かめます。</p>

            <ContentBox type="example" title="Example 1.1-5 (gcd(1071, 462) の計算)">
                <p>互除法を実行すると、次のとおりである。</p>
                <BlockMath math="\begin{aligned} 1071 &= 2 \cdot 462 + 147, \\ 462 &= 3 \cdot 147 + 21, \\ 147 &= 7 \cdot 21 + 0 \end{aligned}" />
                <p className="mt-2">よって <InlineMath math="\gcd(1071, 462) = 21" /> であり、割り算は 3 回で終わる。Proposition 1.1-1 の上界は <InlineMath math="2\log_2 1071 + 2 \approx 22.1" /> 回なので、実際の回数は上界よりずっと少ない。また、<InlineMath math="21 \ne 1" /> なので、<InlineMath math="\langle 1071, 462 \rangle \notin \mathrm{RELPRIME}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、クラス <InlineMath math="P" /> が、言語に対する基本的な演算で閉じていることを示します。これらの性質は、効率的に解ける問題を組み合わせて、より複雑な問題を効率的に解く際に、常に使われます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (P の閉包性)">
                <p><InlineMath math="L_1, L_2 \in P" /> ならば、補集合 <InlineMath math="\overline{L_1}" />、合併 <InlineMath math="L_1 \cup L_2" />、共通部分 <InlineMath math="L_1 \cap L_2" />、連接 <InlineMath math="L_1 L_2" />、クリーネ閉包 <InlineMath math="L_1^*" /> は、すべて <InlineMath math="P" /> に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L_1, L_2" /> を決定する機械 <InlineMath math="M_1, M_2" /> の時間を、それぞれ <InlineMath math="n^a, n^b" /> の定数倍とする。<InlineMath math="c = \max\{a, b\}" /> とおく。</p>
                <p className="mt-2">補集合は、<InlineMath math="M_1" /> の受理状態と拒否状態を入れかえればよい。合併と共通部分は、入力を別のテープに写し（<InlineMath math="O(n)" /> ステップ）、<InlineMath math="M_1" /> と <InlineMath math="M_2" /> を順に実行して、結果を <InlineMath math="\lor" />、<InlineMath math="\land" /> で合わせる。時間は <InlineMath math="O(n^c)" /> である。</p>
                <p className="mt-2">連接は、入力 <InlineMath math="w" /> の長さを <InlineMath math="n" /> とし、<InlineMath math="w = uv" /> となる分割 <InlineMath math="n + 1" /> 通りのそれぞれで、<InlineMath math="u \in L_1" /> かつ <InlineMath math="v \in L_2" /> かどうかを調べ、1 つでも成り立てば受理する。各分割での検査は <InlineMath math="O(n^c)" /> 時間なので、全体は <InlineMath math="O(n^{c+1})" /> に、語を写す手間 <InlineMath math="O(n^2)" /> を加えた多項式時間である。</p>
                <p className="mt-2">クリーネ閉包は、動的計画法で調べる。<InlineMath math="w = w_1 \cdots w_n" /> に対し、<InlineMath math="T[i]" /> を「<InlineMath math="w_1 \cdots w_i \in L_1^*" />」の真偽とする。<InlineMath math="T[0]" /> は真（空語）であり、<InlineMath math="i \ge 1" /> では、次のとおりである。</p>
                <BlockMath math="T[i] = \bigvee_{0 \le j < i} \left( T[j] \land (w_{j+1} \cdots w_i \in L_1) \right)" />
                <p className="mt-2"><InlineMath math="T[1], \ldots, T[n]" /> をこの順に計算する。各 <InlineMath math="T[i]" /> の計算で、<InlineMath math="L_1" /> への所属の判定は、高々 <InlineMath math="n" /> 回で、それぞれ <InlineMath math="O(n^a)" /> 時間である。したがって全体は <InlineMath math="O(n^{a+2})" /> 時間であり、<InlineMath math="T[n]" /> が真のとき、またそのときに限り <InlineMath math="w \in L_1^*" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">計算量は、入力の符号化の方法にも左右されます。数を 2 進法で書くか、単進法（<InlineMath math="N" /> を <InlineMath math="1^N" /> と書く方法）で書くかで、同じアルゴリズムの評価が、まったく変わります。</p>

            <ContentBox type="example" title="Example 1.1-6 (符号化と計算量)">
                <p>素数判定を、試し割りで行う。自然数 <InlineMath math="N" /> に対し、<InlineMath math="2" /> から <InlineMath math="\lfloor \sqrt N \rfloor" /> までの数で順に割り、割り切れるものがあれば合成数、なければ素数と判定する。割り算の回数は <InlineMath math="\sqrt N" /> 回である。</p>
                <p className="mt-2"><InlineMath math="N" /> を単進法で書くと、入力の長さは <InlineMath math="n = N" /> であり、回数は <InlineMath math="\sqrt n" /> 回、各割り算も多項式時間なので、全体は <InlineMath math="n" /> の多項式時間である。<InlineMath math="N" /> を 2 進法で書くと、入力の長さは <InlineMath math="n \approx \log_2 N" /> であり、回数は <InlineMath math="\sqrt N \approx 2^{n/2}" /> 回である。たとえば <InlineMath math="N = 2^{61} - 1" />（素数）では <InlineMath math="n = 61" /> で、約 <InlineMath math="2^{30.5} \approx 1.6 \times 10^9" /> 回の割り算が必要になる。同じアルゴリズムが、符号化によって多項式時間にも指数時間にもなる。</p>
            </ContentBox>

            <p className="leading-relaxed">もう一つ、前の科目との関係を確かめます。A-3 オートマトン理論 の第 5 章の CYK 法は、文脈自由言語の所属問題を、語の長さの 3 乗に比例する手間で解きました。この結果を、クラス <InlineMath math="P" /> の言葉で書き直します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (文脈自由言語は P に属する)">
                <p>すべての文脈自由言語は、<InlineMath math="P" /> に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>文脈自由言語 <InlineMath math="L" /> に対し、<InlineMath math="L \setminus \{\varepsilon\}" /> を生成するチョムスキー標準形の文法 <InlineMath math="G" /> をとる。A-3 オートマトン理論 の Proposition 5.1-1 により、CYK 法は、長さ <InlineMath math="n" /> の語に対し、<InlineMath math="O(n^3 |P|)" /> の手間で所属を判定する。文法 <InlineMath math="G" /> は <InlineMath math="L" /> だけで決まり、入力に依らない定数なので、<InlineMath math="|P|" /> は定数である。</p>
                <p className="mt-2">この手順を、チューリング機械で実現する。表 <InlineMath math="T" /> の <InlineMath math="n^2" /> 個のマスを、テープに順に並べて書く。各マスは <InlineMath math="O(1)" /> ビットの記憶なので、表全体は <InlineMath math="O(n^2)" /> マスである。表の 1 つのマスを読み書きするために、ヘッドが表を横切る手間は <InlineMath math="O(n^2)" /> ステップである。CYK 法の手間 <InlineMath math="O(n^3)" /> 回の表の参照のそれぞれにこの手間がかかるので、全体は <InlineMath math="O(n^5)" /> 時間である。空語の所属は、定数時間で判定できる。よって <InlineMath math="L \in P" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">CYK 法の手間を、具体的な文法で見積もります。</p>

            <ContentBox type="example" title="Example 1.1-7 (括弧の言語の CYK 法)">
                <p>対応する括弧の言語を、チョムスキー標準形の文法 <InlineMath math="S \to SS \mid LR \mid LT" />、<InlineMath math="T \to SR" />、<InlineMath math="L \to (" />、<InlineMath math="R \to )" /> で生成する（規則は 6 個）。長さ <InlineMath math="n = 100" /> の語に対し、CYK 法が調べる部分語の分割は、<InlineMath math="\binom{101}{3} = 166650" /> 通りで、各分割で規則を 6 個ずつ調べるので、約 <InlineMath math="10^6" /> 回の表の参照である。<InlineMath math="n = 200" /> にすると、回数は約 8 倍の <InlineMath math="8 \times 10^6" /> 回であり、確かに <InlineMath math="n^3" /> に比例して増えている。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの結果から、クラス <InlineMath math="P" /> が、計算モデルの細部によらず、また、基本的な演算で閉じる、安定したクラスであることが分かりました。最後に、「多項式時間」を「効率的」の目安とする理由と、その限界を述べます。</p>

            <ContentBox type="remark" title="多項式時間を効率的とみなすこと">
                <p>多項式時間を「効率的に計算できる」ことの定義とみなす考え方は、コブハム＝エドモンズのテーゼ（Cobham–Edmonds thesis）と呼ばれます。理由は 3 つあります。1 つは、Theorem 1.1-1 のように、モデルを変えても、多項式時間は多項式時間のまま保たれることです。もう 1 つは、多項式は、足し算、掛け算、合成で閉じるので、多項式時間のアルゴリズムを組み合わせても、多項式時間のままであることです。最後に、実際に知られている多項式時間のアルゴリズムは、多くの場合 <InlineMath math="n^2" /> や <InlineMath math="n^3" /> 程度の、実用的な次数であることです。</p>
                <p className="mt-2">ただし、これは目安にすぎません。<InlineMath math="n^{100}" /> 時間のアルゴリズムは、実際には使えません。逆に、実際にはよく使われる、最悪の場合は指数時間のアルゴリズムも存在します。複雑性理論が最悪の場合を扱うのは、証明しやすく、モデルによらない、はっきりした結論が得られるからです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、「答えを見せられれば、すぐに確かめられる」問題のクラス NP を導入し、<InlineMath math="P" /> との関係を考えます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>漸近記法 <InlineMath math="O, \Omega, \Theta, o" /> で、定数倍を無視して、関数の増え方を比べる（Definition 1.1-1）。</li>
                    <li>決定機械の時間計算量は、長さ <InlineMath math="n" /> の入力での最大のステップ数であり、<InlineMath math="\mathrm{TIME}(t(n))" /> を定める（Definition 1.1-2）。</li>
                    <li>多テープ機械は、1 テープ機械で、時間を 2 乗にして模倣できる（Theorem 1.1-1）。クラス <InlineMath math="P" /> は、多項式時間で決定できる言語の全体で、テープの本数によらない（Definition 1.1-3）。</li>
                    <li><InlineMath math="P" /> は、補集合、合併、共通部分、連接、クリーネ閉包で閉じる（Proposition 1.1-2）。互いに素の判定と、文脈自由言語は <InlineMath math="P" /> に属する（Proposition 1.1-1、Proposition 1.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
