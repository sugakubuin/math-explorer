import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function ThreeSATAndTwoSAT() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 1 章では、SAT が NP 完全であることを示しました。しかし、SAT の入力は、節の長さがまちまちの、一般的な連言標準形の論理式で、そのままでは、他の問題への還元を作るのに、扱いにくい形です。この章では、SAT を出発点にして、多くの問題が NP 完全であることを、還元で示します。最初の仕事は、SAT の入力の形を、できるだけ単純にすることです。</p>

            <p className="leading-relaxed">この節の主題は、節の長さを制限した問題です。各節にリテラルがちょうど 3 個ある 3SAT は、SAT と同じくらい難しく、NP 完全のままです。ところが、各節にリテラルがちょうど 2 個の 2SAT は、多項式時間で解けます。節の長さが 2 から 3 に変わるところで、問題の難しさが、劇的に変わるのです。この境目が、なぜ生じるのかを、証明を通して見ていきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3SAT</h2>

            <p className="leading-relaxed">還元の出発点として、節の長さをそろえた論理式を使うと、証明が書きやすくなります。長さがそろっていれば、「節ごとに同じ形の部品を作る」という方針が使えるからです。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (k 連言標準形と kSAT)">
                <p>変数またはその否定を<b>リテラル（literal）</b>という。節がちょうど <InlineMath math="k" /> 個のリテラルの論理和であり（同じリテラルが複数回現れてもよい）、すべての節がそうであるような連言標準形を、<b><InlineMath math="k" /> 連言標準形（<InlineMath math="k" />-CNF）</b>という。充足可能な <InlineMath math="k" /> 連言標準形の全体を <b><InlineMath math="k" />SAT</b> という。特に、<InlineMath math="k = 3" /> のものを 3SAT という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (3 連言標準形)">
                <p><InlineMath math="\varphi = (x_1 \lor \lnot x_2 \lor x_3) \land (\lnot x_1 \lor x_2 \lor x_3) \land (\lnot x_1 \lor \lnot x_2 \lor \lnot x_3)" /> は 3 連言標準形である。割り当て <InlineMath math="(x_1, x_2, x_3) = (0, 0, 1)" /> では、第 1 の節は <InlineMath math="\lnot x_2" />、第 2 の節は <InlineMath math="x_3" />、第 3 の節は <InlineMath math="\lnot x_1" /> が真なので、<InlineMath math="\varphi" /> は充足可能であり、<InlineMath math="\varphi \in \mathrm{3SAT}" /> である。一方、割り当て <InlineMath math="(1, 1, 1)" /> では、第 3 の節のリテラルがすべて偽になり、<InlineMath math="\varphi" /> は偽になる。長さが 3 に足りない節 <InlineMath math="\lnot x_2" /> は、<InlineMath math="(\lnot x_2 \lor \lnot x_2 \lor \lnot x_2)" /> と、同じリテラルをくり返して長さをそろえる。</p>
            </ContentBox>

            <p className="leading-relaxed">長い節は、新しい変数を導入して、短い節の連鎖に置き換えられます。「元の節が真」であることを、「新しい変数をうまく選べば、連鎖のすべての節が真」であることに、言い換えるのです。この考え方で、SAT を 3SAT に還元します。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (3SAT は NP 完全)">
                <p>3SAT は NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3SAT は、SAT の部分問題で、Proposition 1.4-1 と同じ検証者で検証できるので、NP に属する。SAT <InlineMath math="\le_p" /> 3SAT を示す。連言標準形 <InlineMath math="\varphi" /> の各節 <InlineMath math="C = (\ell_1 \lor \cdots \lor \ell_k)" /> を、次のように、3 連言標準形 <InlineMath math="C'" /> に置き換える。</p>
                <p>・<InlineMath math="k = 1" /> のとき: <InlineMath math="C' = (\ell_1 \lor \ell_1 \lor \ell_1)" />。<InlineMath math="k = 2" /> のとき: <InlineMath math="C' = (\ell_1 \lor \ell_2 \lor \ell_2)" />。<InlineMath math="k = 3" /> のとき: <InlineMath math="C' = C" />。</p>
                <p>・<InlineMath math="k \ge 4" /> のとき: <InlineMath math="C" /> ごとに、新しい変数 <InlineMath math="u_1, \ldots, u_{k-3}" /> を用意し、次とする。</p>
                <BlockMath math="\begin{aligned} C' &= (\ell_1 \lor \ell_2 \lor u_1) \\ &\land (\lnot u_1 \lor \ell_3 \lor u_2) \\ &\land \cdots \\ &\land (\lnot u_{k-4} \lor \ell_{k-2} \lor u_{k-3}) \\ &\land (\lnot u_{k-3} \lor \ell_{k-1} \lor \ell_k) \end{aligned}" />
                <p className="mt-2">最初の 3 つの場合は、<InlineMath math="C'" /> と <InlineMath math="C" /> が、同じ割り当てで真になる。<InlineMath math="k \ge 4" /> の場合を調べる。<InlineMath math="C" /> を真にする割り当てがあるとき、真になるリテラルを <InlineMath math="\ell_j" /> とする。<InlineMath math="j \le 2" /> ならば、すべての <InlineMath math="u_i" /> を 0 にする。第 1 の節は <InlineMath math="\ell_j" /> で真、それ以外の節は <InlineMath math="\lnot u_{i-1}" /> で真になる。<InlineMath math="j \ge 3" /> ならば、<InlineMath math="u_i = 1" />（<InlineMath math="i \le j - 2" />）、<InlineMath math="u_i = 0" />（<InlineMath math="i \ge j - 1" />）とする。第 1 の節から第 <InlineMath math="j - 2" /> の節までは、末尾の <InlineMath math="u_i" /> が 1 なので真であり、第 <InlineMath math="j - 1" /> の節は <InlineMath math="\ell_j" /> で、それ以降の節は <InlineMath math="\lnot u_{i-1} = 1" /> で真になる。よって <InlineMath math="C'" /> は充足される。</p>
                <p className="mt-2">逆に、<InlineMath math="C'" /> を真にする割り当てがあるとき、<InlineMath math="C" /> のリテラルがすべて偽だったとする。第 1 の節から <InlineMath math="u_1 = 1" /> が従い、第 2 の節から <InlineMath math="u_2 = 1" />、以下同様に <InlineMath math="u_{k-3} = 1" /> が従う。すると最後の節 <InlineMath math="(\lnot u_{k-3} \lor \ell_{k-1} \lor \ell_k)" /> がすべて偽になって矛盾する。よって <InlineMath math="C" /> のリテラルのどれかは真である。</p>
                <p className="mt-2">各節の新しい変数は、節ごとに別のものを使うので、<InlineMath math="\varphi" /> が充足可能であることと、すべての <InlineMath math="C'" /> の論理積 <InlineMath math="\varphi'" /> が充足可能であることは同値である。<InlineMath math="\varphi'" /> の大きさは <InlineMath math="\varphi" /> の定数倍で、多項式時間で作れる。よって SAT <InlineMath math="\le_p" /> 3SAT であり、Theorem 1.3-1 (2) により、3SAT は NP 完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">5 個のリテラルをもつ節で、この置き換えを実際にやってみます。</p>

            <ContentBox type="example" title="Example 2.1-2 (長い節の分割)">
                <p>節 <InlineMath math="C = (x_1 \lor \lnot x_2 \lor x_3 \lor \lnot x_4 \lor x_5)" /> は <InlineMath math="k = 5" /> なので、新しい変数 <InlineMath math="u_1, u_2" /> を使って、次の 3 つの節にする。</p>
                <BlockMath math="C' = (x_1 \lor \lnot x_2 \lor u_1) \land (\lnot u_1 \lor x_3 \lor u_2) \land (\lnot u_2 \lor \lnot x_4 \lor x_5)" />
                <p className="mt-2"><InlineMath math="(x_1, \ldots, x_5) = (0, 0, 0, 1, 0)" /> のとき、<InlineMath math="C" /> は <InlineMath math="\lnot x_2" /> で真になる。<InlineMath math="j = 2" /> なので、<InlineMath math="u_1 = u_2 = 0" /> とすると、<InlineMath math="C'" /> の 3 つの節は、<InlineMath math="\lnot x_2" />、<InlineMath math="\lnot u_1" />、<InlineMath math="\lnot u_2" /> で真になる。また、<InlineMath math="(0, 1, 0, 1, 1)" /> のとき、<InlineMath math="C" /> は <InlineMath math="x_5" /> だけで真になる。<InlineMath math="j = 5" /> なので <InlineMath math="u_1 = u_2 = 1" /> とすると、3 つの節は、<InlineMath math="u_1" />、<InlineMath math="u_2" />、<InlineMath math="x_5" /> で真になる。<InlineMath math="(0, 1, 0, 1, 0)" /> のように、<InlineMath math="C" /> が偽ならば、第 1 の節から <InlineMath math="u_1 = 1" />、第 2 の節から <InlineMath math="u_2 = 1" /> が従い、第 3 の節が偽になって、<InlineMath math="C'" /> は充足されない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2SAT</h2>

            <p className="leading-relaxed">節の長さが 2 のときは、状況が一変します。節 <InlineMath math="(a \lor b)" /> は、「<InlineMath math="a" /> が偽ならば <InlineMath math="b" /> は真」、すなわち、含意（ならば）を 2 通りの向きで表します。節がすべて含意であれば、真偽の値は、含意をたどって、つぎつぎに決まっていきます。選択の余地がなく、全探索が不要になるのです。含意の連鎖を、グラフで表します。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (含意グラフ)">
                <p>2 連言標準形 <InlineMath math="\varphi" /> に対し、<b>含意グラフ（implication graph）</b> <InlineMath math="G_\varphi" /> を、次の有向グラフとする。頂点は、<InlineMath math="\varphi" /> の変数 <InlineMath math="x_1, \ldots, x_n" /> のリテラル <InlineMath math="x_1, \lnot x_1, \ldots, x_n, \lnot x_n" /> の <InlineMath math="2n" /> 個である。各節 <InlineMath math="(a \lor b)" /> ごとに、2 本の辺 <InlineMath math="\lnot a \to b" /> と <InlineMath math="\lnot b \to a" /> を加える。リテラル <InlineMath math="a" /> から <InlineMath math="b" /> へ、辺をたどる経路（長さ 0 を含む）があるとき、<InlineMath math="a \leadsto b" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (含意グラフの例)">
                <p><InlineMath math="\varphi_a = (x_1 \lor x_2) \land (\lnot x_1 \lor x_3) \land (\lnot x_2 \lor x_3) \land (\lnot x_3 \lor x_1)" /> の含意グラフ <InlineMath math="G_{\varphi_a}" /> は、頂点が 6 個で、辺は、各節から 2 本ずつの計 8 本である。</p>
                <BlockMath math="\begin{aligned} &\lnot x_1 \to x_2, \quad \lnot x_2 \to x_1, \\ &x_1 \to x_3, \quad \lnot x_3 \to \lnot x_1, \\ &x_2 \to x_3, \quad \lnot x_3 \to \lnot x_2, \\ &x_3 \to x_1, \quad \lnot x_1 \to \lnot x_3 \end{aligned}" />
                <p className="mt-2">たとえば <InlineMath math="\lnot x_1 \to x_2 \to x_3 \to x_1" /> なので <InlineMath math="\lnot x_1 \leadsto x_1" /> であるが、<InlineMath math="x_1" /> から出る辺は <InlineMath math="x_1 \to x_3" /> だけで、<InlineMath math="x_3" /> から出る辺は <InlineMath math="x_3 \to x_1" /> だけなので、<InlineMath math="x_1 \leadsto \lnot x_1" /> は成り立たない。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>Example 2.1-3 の含意グラフ <InlineMath math="G_{\varphi_a}" />。上段が正のリテラル、下段が否定のリテラルで、各節から 2 本の辺が生じる。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed">含意グラフには、きれいな対称性があります。節 <InlineMath math="(a \lor b)" /> から生じる 2 本の辺 <InlineMath math="\lnot a \to b" /> と <InlineMath math="\lnot b \to a" /> は、一方の向きを逆にして、各リテラルを否定したものが、他方になっています。次の補題は、この対称性と、充足する割り当てが含意に従うことを、まとめます。</p>

            <ContentBox type="lemma" title="Lemma 2.1-1 (含意グラフの性質)">
                <p>2 連言標準形 <InlineMath math="\varphi" /> について、次が成り立つ。</p>
                <p>(1) 辺 <InlineMath math="u \to v" /> があれば、辺 <InlineMath math="\lnot v \to \lnot u" /> もある。したがって、<InlineMath math="a \leadsto b" /> ならば <InlineMath math="\lnot b \leadsto \lnot a" /> である。</p>
                <p>(2) 割り当て <InlineMath math="\alpha" /> が <InlineMath math="\varphi" /> を充足し、<InlineMath math="a \leadsto b" /> で <InlineMath math="\alpha(a) = 1" /> ならば、<InlineMath math="\alpha(b) = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 辺 <InlineMath math="u \to v" /> は、ある節 <InlineMath math="(\lnot u \lor v)" /> から生じ、同じ節は、辺 <InlineMath math="\lnot v \to \lnot u" /> も生じる（<InlineMath math="\lnot\lnot u = u" /> とみなす）。経路 <InlineMath math="a \to \cdots \to b" /> の各辺を、この対応で逆向きに置き換えれば、<InlineMath math="\lnot b" /> から <InlineMath math="\lnot a" /> への経路を得る。</p>
                <p className="mt-2">(2) 辺 <InlineMath math="u \to v" /> について示せば、経路に沿った帰納法で従う。<InlineMath math="u \to v" /> は節 <InlineMath math="(\lnot u \lor v)" /> から生じ、<InlineMath math="\alpha" /> がこの節を充足する。<InlineMath math="\alpha(u) = 1" /> ならば、<InlineMath math="\alpha(\lnot u) = 0" /> なので、<InlineMath math="\alpha(v) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">主定理は、含意グラフの経路で、充足可能性が判定できるというものです。充足不可能なのは、ある変数 <InlineMath math="x" /> について、<InlineMath math="x" /> が真なら <InlineMath math="x" /> が偽、<InlineMath math="x" /> が偽なら <InlineMath math="x" /> が真、という、どちらを選んでも矛盾する場合だけです。</p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (2SAT の判定)">
                <p>2 連言標準形 <InlineMath math="\varphi" /> が充足可能であることは、どの変数 <InlineMath math="x" /> についても、次の 2 つが同時には成り立たないことと同値である。</p>
                <BlockMath math="x \leadsto \lnot x, \qquad \lnot x \leadsto x" />
                <p>特に、2SAT <InlineMath math="\in P" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇒) 割り当て <InlineMath math="\alpha" /> が <InlineMath math="\varphi" /> を充足するとする。<InlineMath math="x \leadsto \lnot x" /> かつ <InlineMath math="\lnot x \leadsto x" /> となる変数 <InlineMath math="x" /> があったとする。<InlineMath math="\alpha(x) = 1" /> ならば、Lemma 2.1-1 (2) により <InlineMath math="\alpha(\lnot x) = 1" /> となって矛盾する。<InlineMath math="\alpha(x) = 0" /> ならば <InlineMath math="\alpha(\lnot x) = 1" /> で、<InlineMath math="\lnot x \leadsto x" /> から <InlineMath math="\alpha(x) = 1" /> となって矛盾する。</p>
                <p className="mt-2">(⇐) どの変数も、2 つの条件を同時にはみたさないとする。真と決めたリテラルの集合 <InlineMath math="B" /> を、空集合から始めて増やしていく。<InlineMath math="B" /> は、常に次の 2 つをみたすとする。(i) <InlineMath math="a \in B" /> かつ <InlineMath math="a \leadsto b" /> ならば <InlineMath math="b \in B" />（含意で閉じている）。(ii) <InlineMath math="a \in B" /> と <InlineMath math="\lnot a \in B" /> が同時に成り立つことはない（矛盾がない）。</p>
                <p className="mt-2">まだ <InlineMath math="x \notin B" /> かつ <InlineMath math="\lnot x \notin B" /> となる変数 <InlineMath math="x" /> があるとき、仮定により、<InlineMath math="x \leadsto \lnot x" /> が成り立たないか、<InlineMath math="\lnot x \leadsto x" /> が成り立たないので、<InlineMath math="\ell \leadsto \lnot \ell" /> が成り立たないリテラル <InlineMath math="\ell \in \{x, \lnot x\}" /> がとれる。<InlineMath math="R" /> を、<InlineMath math="\ell" /> から到達できるリテラルの集合とする。<InlineMath math="B \cup R" /> が (i)、(ii) をみたすことを示す。</p>
                <p className="mt-2">(i) は、<InlineMath math="B" /> も <InlineMath math="R" /> も、到達可能性で閉じているので成り立つ。(ii) を示す。まず、<InlineMath math="R" /> の中に、<InlineMath math="a" /> と <InlineMath math="\lnot a" /> の両方があるとする。<InlineMath math="\ell \leadsto \lnot a" /> から、Lemma 2.1-1 (1) により <InlineMath math="a \leadsto \lnot \ell" /> なので、<InlineMath math="\ell \leadsto a \leadsto \lnot \ell" /> となり、<InlineMath math="\ell" /> の選び方に反する。次に、<InlineMath math="r \in R" /> で <InlineMath math="\lnot r \in B" /> とする。<InlineMath math="\ell \leadsto r" /> から <InlineMath math="\lnot r \leadsto \lnot \ell" /> なので、<InlineMath math="B" /> が閉じていることから <InlineMath math="\lnot \ell \in B" /> となるが、これは <InlineMath math="x \notin B" /> かつ <InlineMath math="\lnot x \notin B" /> に反する。よって (ii) が成り立つ。</p>
                <p className="mt-2">この操作を、<InlineMath math="B \cup R" /> を新しい <InlineMath math="B" /> として、すべての変数が決まるまでくり返す。最後に、<InlineMath math="B" /> に属するリテラルを真とする割り当て <InlineMath math="\alpha" /> を作る。各節 <InlineMath math="(a \lor b)" /> が真であることを示す。両方偽とすると、<InlineMath math="\lnot a \in B" /> かつ <InlineMath math="\lnot b \in B" /> である。辺 <InlineMath math="\lnot a \to b" /> があるので、<InlineMath math="B" /> の閉性から <InlineMath math="b \in B" /> となり、<InlineMath math="\lnot b \in B" /> と合わせて (ii) に反する。よって <InlineMath math="\varphi" /> は充足される。</p>
                <p className="mt-2">最後に、2SAT <InlineMath math="\in P" /> を示す。含意グラフの頂点は <InlineMath math="2n" /> 個である。到達可能性を、すべての頂点の対について、<InlineMath math="O(n^3)" /> 時間（ウォーシャルの方法）で求め、各変数 <InlineMath math="x" /> について、2 つの条件を調べる。全体は多項式時間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定法を、具体例で動かします。充足可能な式では、証明の構成のとおりに、割り当てを作ります。</p>

            <ContentBox type="example" title="Example 2.1-4 (2SAT の判定の実行)">
                <p>(1) Example 2.1-3 の <InlineMath math="\varphi_a" /> では、各変数について、<InlineMath math="x_1 \leadsto \lnot x_1" />、<InlineMath math="x_2 \leadsto \lnot x_2" />、<InlineMath math="x_3 \leadsto \lnot x_3" /> のどれも成り立たない（<InlineMath math="x_1, x_2, x_3" /> から出る辺は、<InlineMath math="x_3" /> と <InlineMath math="x_1" /> だけにつながる）ので、Theorem 2.1-2 により充足可能である。割り当てを作る。<InlineMath math="x_1" /> を選び、<InlineMath math="\ell = x_1" /> とする（<InlineMath math="x_1 \leadsto \lnot x_1" /> は成り立たない）。<InlineMath math="x_1" /> から到達できるのは <InlineMath math="x_1, x_3" /> なので、<InlineMath math="x_1 = 1" />、<InlineMath math="x_3 = 1" /> と決まる。次に <InlineMath math="x_2" /> を選ぶと、<InlineMath math="x_2 \leadsto \lnot x_2" /> は成り立たない。<InlineMath math="x_2" /> から到達できるのは <InlineMath math="x_2, x_3, x_1" /> で、すでに決めた値と矛盾しないので、<InlineMath math="x_2 = 1" /> とする。割り当て <InlineMath math="(1, 1, 1)" /> は、4 つの節をそれぞれ <InlineMath math="x_1" />、<InlineMath math="x_3" />、<InlineMath math="x_3" />、<InlineMath math="x_1" /> で真にする。</p>
                <p className="mt-2">(2) <InlineMath math="\varphi_b = (x_1 \lor x_1) \land (\lnot x_1 \lor x_2) \land (\lnot x_1 \lor \lnot x_2)" /> の含意グラフの辺は、<InlineMath math="\lnot x_1 \to x_1" />、<InlineMath math="x_1 \to x_2" />、<InlineMath math="\lnot x_2 \to \lnot x_1" />、<InlineMath math="x_1 \to \lnot x_2" />、<InlineMath math="x_2 \to \lnot x_1" /> である。<InlineMath math="x_1 \to x_2 \to \lnot x_1" /> より <InlineMath math="x_1 \leadsto \lnot x_1" />、<InlineMath math="\lnot x_1 \to x_1" /> より <InlineMath math="\lnot x_1 \leadsto x_1" /> であり、Theorem 2.1-2 により、<InlineMath math="\varphi_b" /> は充足不可能である。実際、<InlineMath math="x_1 = 1" /> が必要で、すると <InlineMath math="x_2" /> も <InlineMath math="\lnot x_2" /> も真でなければならない。</p>
            </ContentBox>

            <p className="leading-relaxed">なぜ 2 と 3 の間で、これほど違いが生じるのでしょうか。</p>

            <ContentBox type="remark" title="2 と 3 の境目">
                <p>2 リテラルの節は、含意として読めるので、1 つのリテラルの値を決めると、含意で他のリテラルの値が、決まります。選ぶ余地がなく、含意グラフの経路を調べるだけで、結論が出ます。3 リテラルの節 <InlineMath math="(a \lor b \lor c)" /> は、「<InlineMath math="a" /> と <InlineMath math="b" /> が偽ならば <InlineMath math="c" /> は真」という、2 つの条件から 1 つの結論を導く形で、単なる含意では書けません。このため、値の決め方に、場合分けが必要になり、探索が爆発します。</p>
                <p className="mt-2">同じような境目は、他の論理式のクラスにも現れます。各節に、肯定のリテラルが高々 1 個の、ホーン連言標準形（Horn CNF）の充足可能性は、単位伝播で多項式時間で解けます。各節を、排他的論理和の等式と見る、XOR-SAT は、ガウスの消去法で解けます。節ごとに「ちょうど 1 個が真」を要求する 1-in-3-SAT は、NP 完全です。シェーファー（Schaefer）の二分定理は、このような制約の種類が、すべて多項式時間か NP 完全かのどちらかに分かれることを示しています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、3SAT を出発点にして、グラフの問題が NP 完全であることを、示していきます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="k" /> 連言標準形は、すべての節がちょうど <InlineMath math="k" /> 個のリテラルをもつ連言標準形で、<InlineMath math="k" />SAT はその充足可能性問題である（Definition 2.1-1）。</li>
                    <li>長い節を、新しい変数をつないだ 3 リテラルの節の列に置き換えて、SAT を 3SAT に還元できる。3SAT は NP 完全である（Theorem 2.1-1）。</li>
                    <li>2 連言標準形は、含意グラフの経路で判定できる。充足可能であることと、どの変数 <InlineMath math="x" /> も <InlineMath math="x \leadsto \lnot x" /> かつ <InlineMath math="\lnot x \leadsto x" /> でないことは同値で、2SAT <InlineMath math="\in P" /> である（Theorem 2.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
