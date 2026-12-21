import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function SpaceComplexityClasses() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでは、計算にかかる時間で、問題の難しさを測ってきました。計算資源には、もう 1 つ、使う記憶領域の大きさがあります。時間は、使えば使うほど減ってしまいますが、記憶領域は、同じマスを何度でも書き換えて再利用できます。この違いのために、空間計算量は、時間計算量と、かなり性質が異なります。</p>

            <p className="leading-relaxed">この節では、空間計算量を定め、対数空間のクラス L と NL、多項式空間のクラス PSPACE を導入します。そして、時間と空間の間の基本的な関係を調べ、次の包含関係の連鎖を示します。</p>

            <BlockMath math="\mathrm{L} \subseteq \mathrm{NL} \subseteq P \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXP}" />

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">空間計算量</h2>

            <p className="leading-relaxed">空間計算量を測るとき、入力の長さそのものを数えると、入力の長さより少ない領域で計算できるかどうかが、扱えなくなります。そこで、入力を、読むだけで書き換えられない専用のテープに置き、計算に使うマスは、別の作業テープのものだけを数えることにします。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (空間計算量、SPACE と NSPACE)">
                <p>入力を読むだけのテープ（入力テープ）と、読み書きできる 1 本の作業テープをもつチューリング機械を考える。入力 <InlineMath math="w" /> に対する計算で、作業テープのうち、ヘッドが一度でも訪れたマスの個数を、その計算の<b>空間</b>という。関数 <InlineMath math="s : \mathbb{N} \to \mathbb{N}" /> について、すべての長さ <InlineMath math="n" /> の入力に対して、決定性機械が、空間 <InlineMath math="O(s(n))" /> で必ず停止して言語 <InlineMath math="L" /> を判定するとき、<InlineMath math="L \in \mathrm{SPACE}(s(n))" /> と書く。非決定性機械について、すべての計算経路の空間が <InlineMath math="O(s(n))" /> であるとき、同様に <InlineMath math="L \in \mathrm{NSPACE}(s(n))" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (回文の判定は対数空間)">
                <p>回文の全体 <InlineMath math="\{w \in \{0,1\}^* \mid w = w^R\}" /> を考える。長さ <InlineMath math="n" /> の入力に対して、2 進法で書いた整数 <InlineMath math="i" /> を、作業テープに 1 つだけ置く。<InlineMath math="i = 1, 2, \ldots, \lfloor n/2 \rfloor" /> の順に、入力テープから第 <InlineMath math="i" /> 文字と第 <InlineMath math="n + 1 - i" /> 文字を、ヘッドを動かして読み、異なれば拒否する。<InlineMath math="i" /> と <InlineMath math="n + 1 - i" /> を 2 進法で保持するには、<InlineMath math="O(\log n)" /> ビットで足りるので、この機械の空間は <InlineMath math="O(\log n)" /> である。</p>
                <p className="mt-2">たとえば、入力 0110 の長さは 4 で、<InlineMath math="i = 1" /> のとき第 1 文字と第 4 文字（どちらも 0）、<InlineMath math="i = 2" /> のとき第 2 文字と第 3 文字（どちらも 1）を比べ、すべて等しいので受理する。入力 0100 では <InlineMath math="i = 1" /> で 0 と 0 は等しいが、<InlineMath math="i = 2" /> で 1 と 0 が異なり、拒否する。</p>
            </ContentBox>

            <p className="leading-relaxed">空間を、入力の長さの対数、多項式で抑えたクラスに、名前をつけます。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (クラス L、NL、PSPACE、NPSPACE)">
                <p>次のクラスを定める。</p>
                <BlockMath math="\begin{aligned} \mathrm{L} &= \mathrm{SPACE}(\log n) \\ \mathrm{NL} &= \mathrm{NSPACE}(\log n) \\ \mathrm{PSPACE} &= \bigcup_{k \ge 1} \mathrm{SPACE}(n^k) \\ \mathrm{NPSPACE} &= \bigcup_{k \ge 1} \mathrm{NSPACE}(n^k) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (有向グラフの到達可能性 PATH は NL に属する)">
                <p>有向グラフ <InlineMath math="G" />（頂点数 <InlineMath math="n" />）と、2 頂点 <InlineMath math="s, t" /> が与えられたとき、<InlineMath math="s" /> から <InlineMath math="t" /> への有向経路があるかどうかを問う問題を <b>PATH</b> という。非決定性の機械は、現在の頂点 <InlineMath math="v" /> と、ここまでの歩数 <InlineMath math="k" /> を、作業テープに 2 進法で置く（どちらも <InlineMath math="O(\log n)" /> ビット）。はじめは <InlineMath math="v = s" />、<InlineMath math="k = 0" /> である。各ステップで、<InlineMath math="v" /> から出る辺の先の頂点を 1 つ非決定的に選んで <InlineMath math="v" /> を更新し、<InlineMath math="k" /> を 1 増やす。<InlineMath math="v = t" /> になれば受理し、<InlineMath math="k \ge n" /> になったら拒否する。</p>
                <p className="mt-2">経路があれば、長さ <InlineMath math="n - 1" /> 以下の経路（同じ頂点を 2 度通る経路は短くできる）が存在し、機械はそれをたどる計算経路で受理する。経路がなければ、どの計算経路も <InlineMath math="t" /> に着かない。よって PATH <InlineMath math="\in" /> NL である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">時間と空間の関係</h2>

            <p className="leading-relaxed">時間と空間を結びつけるのは、計算のある瞬間の「状態」の個数です。空間が小さい機械には、起こりうる状態の種類が、あまり多くありません。この状態を、コンフィギュレーションとして、きちんと定めます。</p>

            <ContentBox type="definition" title="Definition 3.1-3 (コンフィギュレーションとその個数)">
                <p>入力 <InlineMath math="w" /> に対する、機械 <InlineMath math="M" /> の計算のある時点での、次の組を<b>コンフィギュレーション</b>という。</p>
                <p>(1) 機械の状態、(2) 入力テープのヘッドの位置、(3) 作業テープの内容と、そのヘッドの位置。</p>
                <p>入力の長さを <InlineMath math="n" />、状態の集合を <InlineMath math="Q" />、作業テープの記号の集合を <InlineMath math="\Gamma" /> とする。空間が <InlineMath math="s" /> 以下の計算に現れるコンフィギュレーションの個数は、次の値以下である。</p>
                <BlockMath math="|Q| \cdot (n + 2) \cdot s \cdot |\Gamma|^s" />
                <p><InlineMath math="s \ge \log n" /> ならば、これは <InlineMath math="2^{O(s)}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (コンフィギュレーションの個数の見積もり)">
                <p>状態が 10 個、作業テープの記号が 4 個の機械が、長さ <InlineMath math="n = 1000" /> の入力に対して、空間 <InlineMath math="s = 10" /> で動くとする。入力ヘッドの位置は、両端の記号を含めて <InlineMath math="n + 2 = 1002" /> 通り、作業テープの内容は <InlineMath math="4^{10} = 1048576" /> 通り、作業ヘッドの位置は 10 通りなので、コンフィギュレーションの個数は、高々次の値である。</p>
                <BlockMath math="10 \times 1002 \times 10 \times 1048576 \approx 1.05 \times 10^{11}" />
                <p className="mt-2"><InlineMath math="s = \lceil \log_2 n \rceil" /> のとき、<InlineMath math="4^s = 2^{2s} \le 4n^2" /> なので、個数は <InlineMath math="n" /> の多項式（ここでは <InlineMath math="O(n^3 \log n)" />）で押さえられる。これが、対数空間で動く機械が、多項式時間の範囲に入る理由である。</p>
            </ContentBox>

            <p className="leading-relaxed">コンフィギュレーションの個数を使って、時間と空間の包含関係を示します。左側の 2 つは、時間 <InlineMath math="t" /> のあいだに触れられるマスは高々 <InlineMath math="t" /> 個、という素朴な事実から従います。右側の 2 つは、同じコンフィギュレーションを 2 度通ると無限ループになる、という事実から従います。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (時間と空間の包含関係)">
                <p>関数 <InlineMath math="t(n) \ge n" /> と <InlineMath math="s(n) \ge \log n" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{TIME}(t(n)) &\subseteq \mathrm{SPACE}(t(n)) \\ \mathrm{NTIME}(t(n)) &\subseteq \mathrm{SPACE}(t(n)) \\ \mathrm{SPACE}(s(n)) &\subseteq \mathrm{TIME}\bigl(2^{O(s(n))}\bigr) \\ \mathrm{NSPACE}(s(n)) &\subseteq \mathrm{TIME}\bigl(2^{O(s(n))}\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(第 1 式) 時間 <InlineMath math="O(t(n))" /> で動く決定性機械は、1 ステップでヘッドを 1 マスしか動かせないので、作業テープで訪れるマスは <InlineMath math="O(t(n))" /> 個である。同じ機械が、空間 <InlineMath math="O(t(n))" /> の機械でもある。</p>
                <p className="mt-2">(第 2 式) 時間 <InlineMath math="O(t(n))" /> の非決定性機械 <InlineMath math="N" /> について、各ステップの選択肢の個数は、機械で決まる定数 <InlineMath math="d" /> 以下である。<InlineMath math="N" /> の計算の長さは <InlineMath math="c \cdot t(n)" /> 以下なので、選択の列 <InlineMath math="\{1, \ldots, d\}^{c t(n)}" /> の各要素を辞書式順序で 1 つずつ作り、<InlineMath math="N" /> を、その選択に従って模倣する。選択の列の保持と模倣は、空間 <InlineMath math="O(t(n))" /> で足り、模倣のたびに、同じ領域を使い回す。受理する選択が 1 つでもあれば受理し、どれもなければ拒否する。</p>
                <p className="mt-2">(第 3 式) 空間 <InlineMath math="O(s(n))" /> の決定性機械 <InlineMath math="M" /> は、入力に対して必ず停止するので、同じコンフィギュレーションを 2 度通ることがない（通ると、同じ動きをくり返して停止しない）。したがって、計算のステップ数は、コンフィギュレーションの個数以下で、Definition 3.1-3 により <InlineMath math="2^{O(s(n))}" /> である。</p>
                <p className="mt-2">(第 4 式) 空間 <InlineMath math="O(s(n))" /> の非決定性機械 <InlineMath math="N" /> に対して、頂点がコンフィギュレーション、辺が 1 ステップでの移り変わりであるグラフ（コンフィギュレーショングラフ）を考える。受理するときの作業テープを空にして、ヘッドを左端に戻すようにしておくと、受理するコンフィギュレーションは 1 つに決まる。<InlineMath math="N" /> が入力を受理することは、このグラフで、初期のコンフィギュレーションから、受理のコンフィギュレーションへの経路があることと同値である。頂点数は <InlineMath math="2^{O(s(n))}" /> で、到達可能性は、頂点数の多項式時間（幅優先探索）で判定できるので、全体は <InlineMath math="2^{O(s(n))}" /> 時間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、これまでに現れたクラスが、1 本の包含関係の連鎖で結ばれます。多項式時間 P と多項式空間 PSPACE の間に、NP も入ります。ここで、EXP は、指数時間で判定できる言語のクラス <InlineMath math="\displaystyle \mathrm{EXP} = \bigcup_{k \ge 1} \mathrm{TIME}(2^{n^k})" /> です。</p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (クラスの包含関係の連鎖)">
                <BlockMath math="\mathrm{L} \subseteq \mathrm{NL} \subseteq P \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXP}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>決定性機械は、非決定性機械の特別な場合なので、<InlineMath math="\mathrm{L} \subseteq \mathrm{NL}" /> である。Theorem 3.1-1 の第 4 式で <InlineMath math="s(n) = \log n" /> とすると、<InlineMath math="\mathrm{NL} \subseteq \mathrm{TIME}(2^{O(\log n)}) = \mathrm{TIME}(n^{O(1)}) = P" /> である。<InlineMath math="P \subseteq \mathrm{NP}" /> は、Theorem 1.2-1 から従う。Theorem 3.1-1 の第 2 式により、<InlineMath math="\mathrm{NTIME}(n^k) \subseteq \mathrm{SPACE}(n^k)" /> なので、<InlineMath math="\mathrm{NP} \subseteq \mathrm{PSPACE}" /> である。最後に、第 3 式により <InlineMath math="\mathrm{SPACE}(n^k) \subseteq \mathrm{TIME}(2^{O(n^k)}) \subseteq \mathrm{TIME}(2^{n^{k+1}})" /> なので、<InlineMath math="\mathrm{PSPACE} \subseteq \mathrm{EXP}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>Corollary 3.1-1 の包含関係。内側ほど小さなクラスである。この節の時点では、どの包含が真に小さいかは、まだ分かっていない。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">NP から PSPACE への包含は、SAT のような、NP 完全な問題で、はっきりと見えます。</p>

            <ContentBox type="example" title="Example 3.1-4 (SAT は空間 O(n) で解け、PSPACE に属する)">
                <p>SAT の入力 <InlineMath math="\varphi" />（変数 <InlineMath math="x_1, \ldots, x_k" />、長さ <InlineMath math="n" />）に対して、<InlineMath math="k" /> ビットの列を作業テープに置き、これを 000…0 から 111…1 まで、2 進法の加算で 1 つずつ動かす。各割り当てについて、<InlineMath math="\varphi" /> の節を 1 つずつ入力テープから読んで、真になるリテラルがあるかを確かめる。どの節も真ならば受理する。割り当てを書く領域は、割り当てごとに使い回すので、空間は <InlineMath math="O(k) + O(\log n) = O(n)" /> である。</p>
                <p className="mt-2"><InlineMath math="\varphi = (x_1 \lor x_2) \land (\lnot x_1 \lor x_3)" /> では、割り当て 000 は第 1 の節が偽、001 も第 1 の節が偽、010 で、第 1 の節は <InlineMath math="x_2" />、第 2 の節は <InlineMath math="\lnot x_1" /> で真になり、受理する。時間は指数だが、使う領域は 3 ビットと、数個のカウンタだけである。</p>
            </ContentBox>

            <p className="leading-relaxed">空間が時間より強い理由は、領域は再利用できるのに、時間は取り戻せないからです。ただし、上の連鎖の包含が、どれも「真に」大きくなっているかは、今のところ、ごく一部しか分かっていません。</p>

            <ContentBox type="remark" title="包含のうち、真であると分かっているもの">
                <p>連鎖 <InlineMath math="\mathrm{L} \subseteq \mathrm{NL} \subseteq P \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXP}" /> の 5 つの包含のうち、どれが真の包含であるかは、ほとんど分かっていません。分かっているのは、第 4 章の階層定理から従う、次の 2 つだけです。</p>
                <BlockMath math="\mathrm{NL} \subsetneq \mathrm{PSPACE}, \qquad P \subsetneq \mathrm{EXP}" />
                <p>どちらの式も、連鎖の「どこか」で包含が真になることを保証するだけで、P と NP、P と PSPACE、L と P など、どの 2 つのクラスが異なるかは、未解決です。本書の第 3 章から第 5 章は、これらの未解決問題の周りに、どんな構造があるかを調べていきます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、非決定性が空間では助けにならないことを示す、サヴィッチの定理を学びます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>入力を読むだけのテープと作業テープをもつ機械の空間で、クラス SPACE、NSPACE、L、NL、PSPACE、NPSPACE を定める（Definition 3.1-1、Definition 3.1-2）。</li>
                    <li>空間 <InlineMath math="s" /> の機械のコンフィギュレーションは <InlineMath math="2^{O(s)}" /> 個で、これにより、空間は時間の指数の範囲に収まる（Theorem 3.1-1）。</li>
                    <li><InlineMath math="\mathrm{L} \subseteq \mathrm{NL} \subseteq P \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXP}" /> が成り立つ（Corollary 3.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
