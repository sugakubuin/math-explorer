import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function NLAndReachability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">空間計算量の世界の、最も小さな非自明なクラスは、非決定性対数空間の NL です。NL には、有向グラフの到達可能性問題 PATH という、代表的な問題があります。この節では、PATH が NL の中で最も難しい（NL 完全である）ことを示します。ただし、NP 完全性のときの多項式時間還元は、NL には強すぎます（P に入る NL の問題どうしが、すべて還元で結ばれてしまうからです）。そこで、還元そのものを、対数空間で計算できるものに制限します。</p>

            <p className="leading-relaxed">後半では、この章で最も驚くべき定理の 1 つである、イマーマン＝セレプセーニの定理を証明します。NL が補集合で閉じる、すなわち NL と co-NL が一致するというものです。「到達できない」ことを、非決定性の機械が、対数空間で証明できるというのですから、直観に反する結果です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">NL 完全性</h2>

            <p className="leading-relaxed">対数空間の還元を定めるために、まず、関数を対数空間で計算する機械を用意します。出力が入力より長くなりうるので、出力は、書き込み専用のテープに置き、空間として数えません。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (対数空間変換器、対数空間還元、NL 完全)">
                <p>入力を読むだけのテープ、<InlineMath math="O(\log n)" /> 個のマスだけを使う作業テープ、および、書き込み専用で、書いたら左に戻らない出力テープをもつ決定性機械を、<b>対数空間変換器</b>という。変換器が計算する関数 <InlineMath math="f : \Sigma^* \to \Sigma^*" /> を、<b>対数空間計算可能</b>という。</p>
                <p>言語 <InlineMath math="A, B" /> について、対数空間計算可能な関数 <InlineMath math="f" /> があって、すべての <InlineMath math="x" /> について、次が成り立つとき、<InlineMath math="A" /> は <InlineMath math="B" /> に<b>対数空間還元</b>できるといい、<InlineMath math="A \le_L B" /> と書く。</p>
                <BlockMath math="x \in A \iff f(x) \in B" />
                <p><InlineMath math="B \in \mathrm{NL}" /> で、すべての <InlineMath math="A \in \mathrm{NL}" /> について <InlineMath math="A \le_L B" /> であるとき、<InlineMath math="B" /> を <b>NL 完全</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (辺のリストから隣接行列を出力する還元)">
                <p>頂点数 <InlineMath math="n" /> のグラフが、辺のリスト <InlineMath math="(u_1, v_1), \ldots, (u_m, v_m)" /> で与えられているとする。これを、隣接行列（<InlineMath math="n \times n" /> 個のビットの並び）に直す関数は、対数空間で計算できる。変換器は、<InlineMath math="i = 1, \ldots, n" /> と <InlineMath math="j = 1, \ldots, n" /> について、入力テープを先頭から読んで、辺 <InlineMath math="(i, j)" /> があれば 1 を、なければ 0 を、出力テープに書く。作業テープには、<InlineMath math="i, j" /> と、リストを読んでいる位置を、2 進法で置くだけで、<InlineMath math="O(\log n)" /> ビットで足りる。</p>
                <p className="mt-2">たとえば、<InlineMath math="n = 3" />、辺のリスト <InlineMath math="(1, 2), (2, 3)" /> は、次の 3 行の隣接行列に変換される。出力 010001000 全体は、作業テープに置く必要がない。</p>
                <BlockMath math="\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}" />
            </ContentBox>

            <p className="leading-relaxed">還元を 2 回続けると、出力が長くなって、そのままでは作業テープに置けません。そこで、「出力の必要な 1 文字を、必要になったとき、もう一度計算し直す」という工夫を使います。空間は節約できますが、時間は余計にかかります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (対数空間変換器の合成)">
                <p>対数空間計算可能な関数 <InlineMath math="f, g" /> について、次が成り立つ。</p>
                <p>(1) 合成 <InlineMath math="g \circ f" /> も、対数空間計算可能である。</p>
                <p>(2) <InlineMath math="A \le_L B" /> で、<InlineMath math="B \in \mathrm{L}" /> ならば、<InlineMath math="A \in \mathrm{L}" /> である。<InlineMath math="B \in \mathrm{NL}" /> ならば、<InlineMath math="A \in \mathrm{NL}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f" /> を計算する変換器を <InlineMath math="M_f" />、<InlineMath math="g" /> を計算する変換器を <InlineMath math="M_g" /> とする。入力 <InlineMath math="x" />（長さ <InlineMath math="n" />）に対して、<InlineMath math="M_f" /> の出力の長さは、コンフィギュレーションの個数以下なので、<InlineMath math="n" /> の多項式である。<InlineMath math="g \circ f" /> を計算する変換器 <InlineMath math="M" /> は、<InlineMath math="f(x)" /> を保存せず、<InlineMath math="M_g" /> の入力ヘッドの位置 <InlineMath math="p" /> だけを、2 進法で保存する（<InlineMath math="O(\log n)" /> ビット）。<InlineMath math="M_g" /> が入力の第 <InlineMath math="p" /> 文字を必要とするたびに、<InlineMath math="M" /> は、<InlineMath math="M_f" /> を <InlineMath math="x" /> に対して最初から実行し直し、出力する文字を数えて、第 <InlineMath math="p" /> 文字が出力されたところで、それを記憶して計算を中断する。この文字を <InlineMath math="M_g" /> に渡して、<InlineMath math="M_g" /> を 1 ステップ進める。<InlineMath math="M_f" /> と <InlineMath math="M_g" /> の作業領域は、どちらも <InlineMath math="O(\log n)" /> なので、全体の空間は <InlineMath math="O(\log n)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> を <InlineMath math="A \le_L B" /> を与える変換器、<InlineMath math="D" /> を <InlineMath math="B" /> を判定する対数空間の機械（決定性、または非決定性）とする。(1) と同じ方法で、<InlineMath math="D" /> の入力を <InlineMath math="f(x)" /> として、必要な文字を <InlineMath math="f" /> の再計算で得れば、<InlineMath math="A" /> を判定する対数空間の機械になる。<InlineMath math="D" /> が非決定性でも、<InlineMath math="f" /> の再計算は決定性なので、同じ議論が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対数空間還元が使えるようになったので、PATH が NL の中で最も難しいことを示します。NP 完全性のときの、Cook–Levin の定理と同じ役割を、コンフィギュレーショングラフが果たします。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (PATH は NL 完全)">
                <p>PATH は NL 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>PATH <InlineMath math="\in" /> NL は、Example 3.1-2 で示した。<InlineMath math="A \in \mathrm{NL}" /> とし、<InlineMath math="A" /> を判定する、空間 <InlineMath math="c \log n" /> の非決定性機械を <InlineMath math="N" /> とする。入力 <InlineMath math="w" />（長さ <InlineMath math="n" />）に対して、コンフィギュレーショングラフ <InlineMath math="G_{N,w}" /> の頂点は、長さ <InlineMath math="O(\log n)" /> のビット列で書ける。</p>
                <p className="mt-2">変換器 <InlineMath math="f" /> を、次のように作る。コンフィギュレーションを表すビット列 <InlineMath math="c_1, c_2" /> のすべての組を、辞書式順序に並べて、それぞれについて、<InlineMath math="c_1" /> から <InlineMath math="c_2" /> へ、<InlineMath math="N" /> が 1 ステップで移れるかを、<InlineMath math="w" /> を読んで判定し、移れれば 1 を、移れなければ 0 を、出力テープに書く（Example 3.4-1 のように、隣接行列を書き出す）。最後に、始点 <InlineMath math="c_{\mathrm{start}}" /> と、終点 <InlineMath math="c_{\mathrm{acc}}" /> を書く。1 組の判定に必要な領域は <InlineMath math="O(\log n)" /> なので、<InlineMath math="f" /> は対数空間計算可能である。</p>
                <p className="mt-2"><InlineMath math="N" /> が <InlineMath math="w" /> を受理することは、<InlineMath math="G_{N,w}" /> で <InlineMath math="c_{\mathrm{start}}" /> から <InlineMath math="c_{\mathrm{acc}}" /> への経路があることと同値である。よって <InlineMath math="w \in A \iff f(w) \in \mathrm{PATH}" /> で、<InlineMath math="A \le_L \mathrm{PATH}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">小さな機械で、この変換の結果を、実際に見てみます。</p>

            <ContentBox type="example" title="Example 3.4-2 (小さな機械から PATH の入力を作る)">
                <p>入力に 1 が含まれるかどうかを判定する、対数空間の決定性機械 <InlineMath math="N" /> を考える。<InlineMath math="N" /> は、入力ヘッドを左から右へ動かし、1 を読めば受理し、右端の空白に着いたら拒否する。入力 <InlineMath math="w = 01" />（<InlineMath math="n = 2" />）に対するコンフィギュレーションは、入力ヘッドの位置 <InlineMath math="p = 1, 2, 3" />（第 3 の位置は右端の空白）と、受理、拒否の 5 つである。</p>
                <p className="mt-2">辺は、<InlineMath math="p = 1" />（0 を読む）から <InlineMath math="p = 2" /> へ、<InlineMath math="p = 2" />（1 を読む）から受理へ、の 2 本である。<InlineMath math="p = 3" /> から拒否への辺も加わる。変換 <InlineMath math="f(w)" /> は、これらの辺をもつグラフと、始点 <InlineMath math="p = 1" />、終点「受理」を出力する。始点から終点への経路 <InlineMath math="p = 1 \to p = 2 \to \text{受理}" /> があるので、<InlineMath math="f(w) \in \mathrm{PATH}" /> で、<InlineMath math="w \in A" /> と合う。<InlineMath math="w = 00" /> のときは、辺が <InlineMath math="p = 1 \to 2 \to 3 \to" /> 拒否 となり、受理へは届かず、<InlineMath math="f(w) \notin \mathrm{PATH}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">イマーマン＝セレプセーニの定理</h2>

            <p className="leading-relaxed">次に、補集合を調べます。NL の補集合のクラスを co-NL と書きます。PATH の補問題は、「<InlineMath math="s" /> から <InlineMath math="t" /> への経路が存在しない」という、到達不可能性の問題です。経路が存在することは、経路を 1 つ示せば証明できますが、存在しないことを示す短い証拠は、すぐには思いつきません。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (クラス co-NL、到達不可能性問題)">
                <p>補言語が NL に属する言語の全体を <b>co-NL</b> と書く。PATH の補言語（有向グラフ <InlineMath math="G" /> に、<InlineMath math="s" /> から <InlineMath math="t" /> への経路がない入力の全体）を、<b>到達不可能性問題</b> <InlineMath math="\overline{\mathrm{PATH}}" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (到達できる頂点の個数)">
                <p>頂点 <InlineMath math="1, \ldots, 5" />、辺 <InlineMath math="1 \to 2" />、<InlineMath math="1 \to 3" />、<InlineMath math="2 \to 4" />、<InlineMath math="3 \to 4" />、<InlineMath math="5 \to 4" /> のグラフで、<InlineMath math="s = 1" /> とする。<InlineMath math="R_i" /> を、<InlineMath math="s" /> から長さ <InlineMath math="i" /> 以下の経路で到達できる頂点の集合、<InlineMath math="c_i = |R_i|" /> とする。</p>
                <BlockMath math="\begin{aligned} R_0 &= \{1\}, & c_0 &= 1 \\ R_1 &= \{1, 2, 3\}, & c_1 &= 3 \\ R_2 &= \{1, 2, 3, 4\}, & c_2 &= 4 \\ R_3 &= \{1, 2, 3, 4\}, & c_3 &= 4 \end{aligned}" />
                <p className="mt-2"><InlineMath math="c_3 = c_2" /> なので、これ以上は増えない。頂点 5 は、<InlineMath math="s = 1" /> から出る辺をたどっても着かず、到達できない。5 から 4 への辺はあるが、向きが逆である。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>Example 3.4-3 のグラフ。始点 1 から、距離ごとに到達できる頂点の個数が <InlineMath math="c_0 = 1, c_1 = 3, c_2 = 4" /> と増え、頂点 5 は到達できない。</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">到達できない頂点があることを、短い証拠で示す鍵は、到達できる頂点の「個数」を知っていることです。個数が分かっていれば、到達できる頂点を、個数ぶんだけ（それぞれの経路つきで）示すことで、「それ以外は到達できない」と、結論できます。次の補題は、個数 <InlineMath math="c_i" /> から次の個数 <InlineMath math="c_{i+1}" /> を、非決定性の機械が対数空間で求められる、というものです。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (個数から次の個数を求める)">
                <p>頂点数 <InlineMath math="n" /> の有向グラフ <InlineMath math="G" />、頂点 <InlineMath math="s" />、整数 <InlineMath math="i" />、<InlineMath math="c_i = |R_i|" /> を入力とする非決定性の対数空間の機械 <InlineMath math="N" /> で、次をみたすものがある。<InlineMath math="N" /> のどの計算経路も、拒否して終わるか、<InlineMath math="c_{i+1} = |R_{i+1}|" /> を出力して終わるかのどちらかであり、出力する計算経路が、少なくとも 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各頂点 <InlineMath math="v = 1, \ldots, n" /> について、<InlineMath math="v \in R_{i+1}" /> かどうかを、次のように決める。カウンタ <InlineMath math="k = 0" /> と、旗 <InlineMath math="\mathrm{flag} = 0" /> を用意する。各頂点 <InlineMath math="u = 1, \ldots, n" /> について、<InlineMath math="u \in R_i" /> かどうかを非決定的に推測する。推測が「はい」のときは、<InlineMath math="s" /> から <InlineMath math="u" /> への長さ <InlineMath math="i" /> 以下の経路を、頂点を 1 つずつ非決定的に選びながらたどり（現在の頂点と歩数だけを保持）、確かめる。確かめられなければ拒否する。確かめられたら <InlineMath math="k" /> を 1 増やし、さらに、<InlineMath math="u = v" /> または <InlineMath math="u \to v" /> が辺ならば、<InlineMath math="\mathrm{flag} = 1" /> とする。</p>
                <p className="mt-2">すべての <InlineMath math="u" /> を調べたあと、<InlineMath math="k = c_i" /> でなければ拒否する。<InlineMath math="k = c_i" /> のとき、確かめられた <InlineMath math="u" /> は、<InlineMath math="R_i" /> の相異なる <InlineMath math="c_i" /> 個の元なので、ちょうど <InlineMath math="R_i" /> の全体である（「いいえ」と誤って推測した頂点があれば、<InlineMath math="k < c_i" /> になって拒否される）。したがって、<InlineMath math="\mathrm{flag} = 1" /> は、<InlineMath math="v \in R_{i+1}" /> と同値である。</p>
                <p className="mt-2"><InlineMath math="v" /> を動かしながら、<InlineMath math="\mathrm{flag} = 1" /> となる <InlineMath math="v" /> の個数を数え、これを <InlineMath math="c_{i+1}" /> として出力する。推測がすべて正しい計算経路が存在するので、出力する経路が少なくとも 1 つある。保持するのは、<InlineMath math="u, v, k, c_i" />、個数のカウンタ、経路をたどる現在の頂点と歩数で、いずれも <InlineMath math="O(\log n)" /> ビットである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を <InlineMath math="n - 1" /> 回くり返して、到達できる頂点の全体の個数 <InlineMath math="c_{n-1}" /> を求めます。そのうえで、到達できる頂点を、個数ぶんだけ数え上げて、<InlineMath math="t" /> がその中にないことを確かめれば、到達不可能性が証明できます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (イマーマン＝セレプセーニの定理)">
                <BlockMath math="\mathrm{NL} = \text{co-NL}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="\overline{\mathrm{PATH}} \in \mathrm{NL}" /> を示す。入力 <InlineMath math="(G, s, t)" /> に対して、<InlineMath math="c_0 = 1" /> から始めて、Lemma 3.4-1 の機械を <InlineMath math="n - 1" /> 回使って、<InlineMath math="c_1, \ldots, c_{n-1}" /> を順に求める。前の個数は、次の個数を求めたら捨てる。拒否する経路は、全体として拒否する。<InlineMath math="s" /> から到達できる頂点は、長さ <InlineMath math="n - 1" /> 以下の経路で到達できるので、<InlineMath math="R_{n-1}" /> が到達できる頂点の全体である。</p>
                <p className="mt-2">続いて、<InlineMath math="c = c_{n-1}" /> を使って、Lemma 3.4-1 の証明と同じ数え上げを行う。各頂点 <InlineMath math="u" /> について、<InlineMath math="u \in R_{n-1}" /> かどうかを推測し、「はい」なら経路を確かめて、<InlineMath math="k" /> を増やす。<InlineMath math="u = t" /> について「はい」と推測したら、拒否する。最後に、<InlineMath math="k = c" /> ならば受理し、そうでなければ拒否する。</p>
                <p className="mt-2"><InlineMath math="s" /> から <InlineMath math="t" /> への経路がないとき、<InlineMath math="t \notin R_{n-1}" /> で、正しく推測した計算経路は、受理する。経路があるとき、<InlineMath math="k = c" /> となる計算経路は、<InlineMath math="R_{n-1}" /> の全体を数え上げており、<InlineMath math="t \in R_{n-1}" /> を含むので、<InlineMath math="t" /> について「はい」と推測して拒否する。よって、受理する経路はない。したがって <InlineMath math="\overline{\mathrm{PATH}} \in \mathrm{NL}" /> である。</p>
                <p className="mt-2">次に、<InlineMath math="\mathrm{NL} = \text{co-NL}" /> を示す。<InlineMath math="A \in \mathrm{NL}" /> とすると、Theorem 3.4-1 により <InlineMath math="A \le_L \mathrm{PATH}" /> で、<InlineMath math="x \in A \iff f(x) \in \mathrm{PATH}" /> である。これは <InlineMath math="x \in \overline{A} \iff f(x) \in \overline{\mathrm{PATH}}" /> とも書けるので、<InlineMath math="\overline{A} \le_L \overline{\mathrm{PATH}}" /> である。<InlineMath math="\overline{\mathrm{PATH}} \in \mathrm{NL}" /> と Proposition 3.4-1 (2) により、<InlineMath math="\overline{A} \in \mathrm{NL}" />、すなわち <InlineMath math="A \in \text{co-NL}" /> である。よって <InlineMath math="\mathrm{NL} \subseteq \text{co-NL}" /> である。逆に、<InlineMath math="B \in \text{co-NL}" /> ならば、<InlineMath math="\overline{B} \in \mathrm{NL} \subseteq \text{co-NL}" /> なので、<InlineMath math="B \in \mathrm{NL}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の応用として、第 2 章で多項式時間で解けると分かった 2SAT が、実は、対数空間（非決定性）で解けることを示します。Theorem 2.1-2 の、経路による特徴づけを使います。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (2SAT は NL に属する)">
                <p>2SAT <InlineMath math="\in" /> NL である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.1-2 により、2 連言標準形 <InlineMath math="\varphi" /> が充足不可能であることは、ある変数 <InlineMath math="x" /> について、含意グラフで <InlineMath math="x \leadsto \lnot x" /> かつ <InlineMath math="\lnot x \leadsto x" /> であることと同値である。含意グラフの辺は、節を読めば、対数空間で判定できる。非決定性の機械は、変数 <InlineMath math="x" /> を 1 つ推測し、<InlineMath math="x" /> から <InlineMath math="\lnot x" /> への経路と、<InlineMath math="\lnot x" /> から <InlineMath math="x" /> への経路を、Example 3.1-2 と同じ方法で、順に推測して確かめる。両方が確かめられれば受理する。これは、<InlineMath math="\varphi" /> が充足不可能であることを判定する NL の機械で、論理式の形式が正しいかどうかの確認は、対数空間でできる。</p>
                <p className="mt-2">よって、充足不可能な 2 連言標準形の全体は NL に属する。2SAT は、その補言語（に、形式が正しくない語を加えたもの）なので、co-NL に属する。Theorem 3.4-2 により、<InlineMath math="\text{co-NL} = \mathrm{NL}" /> なので、2SAT <InlineMath math="\in" /> NL である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 2.1-4 の式で、この機械の動きを確かめます。</p>

            <ContentBox type="example" title="Example 3.4-4 (Example 2.1-4 の式に対する判定)">
                <p><InlineMath math="\varphi_b = (x_1 \lor x_1) \land (\lnot x_1 \lor x_2) \land (\lnot x_1 \lor \lnot x_2)" /> は充足不可能である。NL の機械は、変数 <InlineMath math="x_1" /> を推測し、経路 <InlineMath math="x_1 \to x_2 \to \lnot x_1" />（辺は、第 2 の節と第 3 の節による）をたどって <InlineMath math="x_1 \leadsto \lnot x_1" /> を確かめ、辺 <InlineMath math="\lnot x_1 \to x_1" />（第 1 の節による）をたどって <InlineMath math="\lnot x_1 \leadsto x_1" /> を確かめる。保持するのは、現在のリテラルと歩数だけである。両方の経路が確かめられたので、受理する。</p>
                <p className="mt-2">一方、充足可能な <InlineMath math="\varphi_a" /> では、どの変数についても、2 つの経路が同時には存在しないので、この機械は、すべての計算経路で拒否する。2SAT の判定は、この結果を Theorem 3.4-2 で補集合に変えたものである。</p>
            </ContentBox>

            <p className="leading-relaxed">イマーマン＝セレプセーニの定理が、どこまで一般化できるのか、また、PATH の特殊な場合についても、わかっていることをまとめます。</p>

            <ContentBox type="remark" title="一般の空間と補集合、無向グラフの到達可能性">
                <p>Theorem 3.4-2 の証明は、そのまま一般の空間にも拡張できて、<InlineMath math="s(n) \ge \log n" /> が空間構成可能ならば、<InlineMath math="\mathrm{NSPACE}(s(n)) = \text{co-NSPACE}(s(n))" /> が成り立つことが知られています。特に、オートマトン理論で扱った文脈依存言語（線形有界オートマトンで受理される言語）が、補集合で閉じることが従います。この問題（線形有界オートマトンの補集合の問題）は、1960 年代に提起されて以来、1987 年に解決されるまで未解決でした。一方、NP と co-NP が一致するかどうかは、現在も未解決で、非決定性の時間では、補集合に関する同様の主張が、成り立つかどうか分かっていません。</p>
                <p className="mt-2">PATH を、無向グラフに制限した問題は、有向グラフの場合よりも易しいと考えられ、2004 年にラインゴールドが、対数空間（決定性）で解けることを証明しました。この結果により、NL の中に、有向の到達可能性だけが、決定性対数空間で解けるかどうか分からない（L と NL の違いの核心）、という構図が残っています。</p>
            </ContentBox>

            <p className="leading-relaxed">第 3 章は、これで終わりです。次の章では、資源を増やすと、真に多くの問題が解けるようになることを示す、階層定理を学びます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対数空間変換器による還元 <InlineMath math="\le_L" /> を定める。変換器の合成は、出力を再計算することで、対数空間でできる（Proposition 3.4-1）。</li>
                    <li>PATH は NL 完全である。コンフィギュレーショングラフの隣接行列を、対数空間で書き出せるからである（Theorem 3.4-1）。</li>
                    <li>イマーマン＝セレプセーニの定理：<InlineMath math="\mathrm{NL} = \text{co-NL}" />。到達できる頂点の個数を段階的に求めて、到達不可能性を非決定性の機械で証明する（Lemma 3.4-1、Theorem 3.4-2）。系として、2SAT <InlineMath math="\in" /> NL である（Corollary 3.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
