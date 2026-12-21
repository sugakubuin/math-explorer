import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1, Fig1_2_2 } from '../figures/Figures';

export default function NondeterminismAndClassNP() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">数独のパズルを解くのは大変ですが、完成した盤面を見せられて、「これが解です」と言われれば、行、列、ブロックに同じ数字がないことを確かめるだけで、正しさが分かります。因数分解も同じで、大きな数を素因数に分けるのは難しくても、「<InlineMath math="91 = 7 \times 13" /> です」と言われれば、掛け算をして確かめるのは簡単です。このように、解を<b>見つける</b>のは難しくても、解を<b>確かめる</b>のは易しい問題が、数多くあります。</p>

            <p className="leading-relaxed">この節では、解の検証が多項式時間でできる問題のクラス NP を定義します。定義は 2 通りあり、1 つは、解（証明書）を受け取って検証する機械を使う方法、もう 1 つは、非決定性の機械を使う方法です。両者が同じクラスを定めることを証明し、クラス <InlineMath math="P" /> との関係を述べます。なお、NP は「Nondeterministic Polynomial time（非決定性多項式時間）」の略で、「多項式でない（non-polynomial）」の略ではありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラフと検証可能性</h2>

            <p className="leading-relaxed">検証できる問題の代表例は、グラフに関する問題です。この科目では、頂点と辺からなるグラフを、繰り返し使います。まず、必要な言葉を定めておきます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (グラフ)">
                <p><b>グラフ（graph）</b>とは、有限集合 <InlineMath math="V" /> と、<InlineMath math="V" /> の相異なる 2 元からなる部分集合の集合 <InlineMath math="E" /> の組 <InlineMath math="G = (V, E)" /> のことである。<InlineMath math="V" /> の元を<b>頂点（vertex）</b>、<InlineMath math="E" /> の元 <InlineMath math="\{u, v\}" /> を、<InlineMath math="u" /> と <InlineMath math="v" /> を結ぶ<b>辺（edge）</b>という。<b>有向グラフ（directed graph）</b>は、<InlineMath math="E \subseteq V \times V" /> とし、辺 <InlineMath math="(u, v)" /> を <InlineMath math="u" /> から <InlineMath math="v" /> への矢印とみなす。</p>
                <p>頂点 <InlineMath math="v" /> を端点とする辺の本数を、<InlineMath math="v" /> の<b>次数（degree）</b>という。頂点の列 <InlineMath math="v_0, v_1, \ldots, v_k" /> で、各 <InlineMath math="\{v_{i-1}, v_i\}" /> が辺であるものを<b>経路（path）</b>といい、<InlineMath math="k" /> をその長さという。<InlineMath math="v_0 = v_k" /> で、<InlineMath math="v_0, \ldots, v_{k-1}" /> が互いに異なり、<InlineMath math="k \ge 3" /> である経路を<b>閉路（cycle）</b>という（有向グラフでは、辺の向きに従う）。頂点を <InlineMath math="1, \ldots, m" /> と番号づけたとき、<InlineMath math="\{i, j\} \in E" /> のとき 1、そうでないとき 0 を <InlineMath math="(i, j)" /> 成分とする <InlineMath math="m \times m" /> 行列を<b>隣接行列（adjacency matrix）</b>という。グラフは、隣接行列を並べた長さ <InlineMath math="m^2" /> の 0 と 1 の列で、計算機に入力する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (5 頂点のグラフ)">
                <p><InlineMath math="V = \{1, 2, 3, 4, 5\}" />、<InlineMath math="E = \{\{1,2\}, \{2,3\}, \{3,4\}, \{4,5\}, \{5,1\}, \{2,5\}\}" /> とする。隣接行列は次のとおりである。</p>
                <BlockMath math="A = \begin{pmatrix} 0&1&0&0&1 \\ 1&0&1&0&1 \\ 0&1&0&1&0 \\ 0&0&1&0&1 \\ 1&1&0&1&0 \end{pmatrix}" />
                <p className="mt-2">各行の和が次数で、頂点 <InlineMath math="1, \ldots, 5" /> の次数は <InlineMath math="2, 3, 2, 2, 3" /> である。その合計は <InlineMath math="12" /> で、辺の本数 6 の 2 倍に等しい（各辺は 2 つの端点で数えられる）。<InlineMath math="1, 2, 3, 4" /> は長さ 3 の経路であり、<InlineMath math="1, 2, 5, 1" /> は、辺 <InlineMath math="\{1,2\}, \{2,5\}, \{5,1\}" /> をたどる長さ 3 の閉路である。</p>
            </ContentBox>

            <p className="leading-relaxed">解を見せられて確かめる、ということを、機械の言葉で定式化します。確かめる側の機械を検証者、見せられる解を証明書と呼びます。重要なのは、検証にかける時間を、問題の入力の長さで測ることです。証明書の長さで測ってはいけません。そうしないと、証明書を非常に長くすれば、どんな問題でも「検証が速い」ことになってしまいます。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (検証者と NP)">
                <p>言語 <InlineMath math="L" /> の<b>検証者（verifier）</b>とは、決定機械 <InlineMath math="V" /> で、次をみたすものである。</p>
                <BlockMath math="w \in L \iff \exists c\ [\, V(\langle w, c \rangle) = \mathrm{acc} \,]" />
                <p>ここで <InlineMath math="V(x) = \mathrm{acc}" /> は、<InlineMath math="V" /> が <InlineMath math="x" /> を受理することを表す。このような <InlineMath math="c" /> を、<InlineMath math="w" /> の<b>証明書（certificate）</b>または<b>証拠（witness）</b>という。<InlineMath math="V" /> の時間が、<InlineMath math="|w|" /> の多項式で抑えられるとき、<InlineMath math="V" /> を<b>多項式時間の検証者</b>という。多項式時間の検証者をもつ言語の全体を、<b>クラス NP</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (ハミルトン経路問題は NP に属する)">
                <p>有向グラフ <InlineMath math="G" /> と 2 頂点 <InlineMath math="s, t" /> について、<InlineMath math="G" /> のすべての頂点をちょうど 1 回ずつ通る <InlineMath math="s" /> から <InlineMath math="t" /> への経路が存在するかを問う問題を、ハミルトン経路問題（HAMPATH）という。証明書を、その経路の頂点の列 <InlineMath math="v_1, \ldots, v_m" /> とすれば、検証者は、次の 3 点を調べる。<InlineMath math="v_1 = s" /> かつ <InlineMath math="v_m = t" /> であること、<InlineMath math="v_1, \ldots, v_m" /> が <InlineMath math="V" /> のすべての頂点を重複なく並べていること、各 <InlineMath math="(v_i, v_{i+1})" /> が辺であること。頂点数を <InlineMath math="m" /> とすると、これは <InlineMath math="O(m^2)" /> ステップでできるので、HAMPATH <InlineMath math="\in" /> NP である。</p>
                <p className="mt-2">たとえば Example 1.2-1 のグラフ（無向なので、両向きの辺とみなす）で、<InlineMath math="s = 1" />、<InlineMath math="t = 4" /> とすると、証明書 <InlineMath math="1, 5, 2, 3, 4" /> が使える。辺 <InlineMath math="\{1,5\}, \{5,2\}, \{2,3\}, \{3,4\}" /> がすべて存在し、5 頂点がちょうど 1 回ずつ現れているので、検証者は受理する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (合成数の判定は NP に属する)">
                <p>合成数（1 でも素数でもない自然数）全体の言語 COMPOSITES は、<InlineMath math="N" /> の自明でない約数 <InlineMath math="p" />（<InlineMath math="1 < p < N" />）を証明書にすると、<InlineMath math="N" /> を <InlineMath math="p" /> で割った余りが 0 かどうかを調べる割り算 1 回で検証でき、NP に属する。<InlineMath math="N = 91" /> のときは、証明書 <InlineMath math="p = 7" /> に対し、<InlineMath math="91 = 7 \times 13" /> と確かめられる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (クリーク問題は NP に属する)">
                <p>グラフ <InlineMath math="G" /> と自然数 <InlineMath math="k" /> について、互いにすべて辺で結ばれている <InlineMath math="k" /> 個の頂点の集合（<b>クリーク（clique）</b>）が存在するかを問う問題を、クリーク問題（CLIQUE）という（Definition 2.2-1 で改めて定義する）。証明書を、<InlineMath math="k" /> 個の頂点の集合とすれば、検証者は、<InlineMath math="k(k-1)/2" /> 組の頂点の対すべてについて、辺があるかを調べる。これは <InlineMath math="O(m^2)" /> ステップなので、CLIQUE <InlineMath math="\in" /> NP である。Example 1.2-1 のグラフでは、<InlineMath math="k = 3" /> に対し、証明書 <InlineMath math="\{1, 2, 5\}" /> が使える。3 つの対 <InlineMath math="\{1,2\}, \{2,5\}, \{1,5\}" /> がすべて辺だからである。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>Example 1.2-1 のグラフ。太い辺は、Example 1.2-2 のハミルトン経路 <InlineMath math="1, 5, 2, 3, 4" /> を、色のついた頂点は、Example 1.2-4 のクリーク <InlineMath math="\{1, 2, 5\}" /> を表す。</>}>
                <Fig1_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非決定性時間</h2>

            <p className="leading-relaxed">NP のもう 1 つの定義は、非決定性機械を使います。非決定性機械は、各ステップで複数の選択肢をもち、1 つでも受理に至る選び方があれば、語を受理します（A-3 オートマトン理論 の Definition 4.1-3）。時間を測るときは、計算の木の中で、最も長い枝の長さを使います。</p>

            <ContentBox type="definition" title="Definition 1.2-3 (非決定性時間)">
                <p>非決定性チューリング機械 <InlineMath math="N" /> が、どの入力でも、どの選び方でも停止するとき、<InlineMath math="N" /> を<b>非決定性の決定機械</b>という。このとき、長さ <InlineMath math="n" /> の入力に対する、すべての枝のステップ数の最大値を、<InlineMath math="N" /> の<b>時間計算量</b>という。<InlineMath math="N" /> の時間計算量が <InlineMath math="O(t(n))" /> であるような機械で決定できる言語の全体を、<InlineMath math="\mathrm{NTIME}(t(n))" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-5 (充足可能性を非決定的に判定する)">
                <p>論理式 <InlineMath math="\varphi = (x_1 \lor \lnot x_2) \land (\lnot x_1 \lor x_3) \land (x_2 \lor x_3)" /> が充足可能かどうかを判定する非決定性機械 <InlineMath math="N" /> を考える（充足可能性問題 SAT は、Definition 1.4-1 で改めて定義する）。<InlineMath math="N" /> は、まず 3 ステップで、<InlineMath math="x_1, x_2, x_3" /> の値 0 または 1 を、順に非決定的に書き込む。その後、決定的に <InlineMath math="\varphi" /> の値を計算し、真ならば受理する。</p>
                <p className="mt-2">計算の木は、深さ 3 の 2 分木で、<InlineMath math="2^3 = 8" /> 本の枝がある。割り当て <InlineMath math="(x_1, x_2, x_3)" /> のうち、<InlineMath math="001, 101, 111" /> の 3 通りが <InlineMath math="\varphi" /> を真にするので、8 本の枝のうち 3 本が受理に至る。1 本でも受理に至ればよいので、<InlineMath math="N" /> は <InlineMath math="\varphi" /> を受理する。時間は、割り当てを書く 3 ステップと、式を評価する <InlineMath math="O(n)" /> ステップを合わせて <InlineMath math="O(n)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<>Example 1.2-5 の機械の計算の木。深さ 3 までで、<InlineMath math="x_1, x_2, x_3" /> の値を選ぶ。葉のうち、<InlineMath math="\varphi" /> を真にする <InlineMath math="001, 101, 111" /> の 3 本（色つき）が受理に至る。</>}>
                <Fig1_2_2 />
            </Figure>

            <p className="leading-relaxed">非決定性の機械は、現実の計算機で実現できる機械ではありません。しかし、次の定理が示すように、検証者による定義と同じクラスを定めるので、「推測してから確かめる」計算の、数学的な表現とみなせます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (NP の 2 つの特徴づけ)">
                <p>言語 <InlineMath math="L" /> について、次の 2 つは同値である。</p>
                <p>(1) <InlineMath math="L" /> は、多項式時間の検証者をもつ。</p>
                <p>(2) <InlineMath math="L" /> は、多項式時間の非決定性の決定機械で決定できる。すなわち、次が成り立つ。</p>
                <BlockMath math="L \in \bigcup_{k \ge 1} \mathrm{NTIME}(n^k)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇒ (2): <InlineMath math="V" /> を多項式時間 <InlineMath math="O(n^a)" /> の検証者とする。<InlineMath math="V" /> は、時間 <InlineMath math="O(n^a)" /> のあいだに、証明書の高々 <InlineMath math="O(n^a)" /> マスしか読めないので、必要ならば証明書を、その長さに切り詰めてよい。非決定性機械 <InlineMath math="N" /> は、入力 <InlineMath math="w" /> に対し、まず、各ステップで「記号を書く」か「書き終える」かを非決定的に選んで、長さ <InlineMath math="O(n^a)" /> の語 <InlineMath math="c" /> を書く。次に、<InlineMath math="V" /> を <InlineMath math="\langle w, c \rangle" /> に対して実行し、<InlineMath math="V" /> が受理すれば受理する。<InlineMath math="w \in L" /> ならば、証明書 <InlineMath math="c" /> を書く枝が受理に至り、<InlineMath math="w \notin L" /> ならば、どの <InlineMath math="c" /> でも <InlineMath math="V" /> が受理しないので、受理に至る枝はない。どの枝も <InlineMath math="O(n^a)" /> ステップで停止するので、<InlineMath math="N" /> は多項式時間の決定機械である。</p>
                <p className="mt-2">(2) ⇒ (1): <InlineMath math="N" /> を、時間 <InlineMath math="O(n^k)" /> の非決定性の決定機械とする。各コンフィギュレーションからの選択肢の数は、高々 <InlineMath math="b" /> で、<InlineMath math="b" /> は <InlineMath math="N" /> だけで決まる定数である。検証者 <InlineMath math="V" /> は、<InlineMath math="\langle w, c \rangle" /> を受け取り、<InlineMath math="c" /> を、各ステップでの選択肢の番号の列とみなして、<InlineMath math="N" /> の計算を、<InlineMath math="w" /> の上で決定的に再現する。再現した枝が受理状態に着いたら受理する。<InlineMath math="V" /> の時間は、<InlineMath math="N" /> の時間 <InlineMath math="O(n^k)" /> の定数倍である。<InlineMath math="N" /> が <InlineMath math="w" /> を受理することは、受理に至る枝があること、すなわち、その枝の選択の列 <InlineMath math="c" /> について <InlineMath math="V" /> が受理することと同値なので、<InlineMath math="V" /> は <InlineMath math="L" /> の多項式時間の検証者である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、NP を、検証と推測の 2 つの見方で扱えるようになりました。NP の上界として、指数時間のクラスを定義して、<InlineMath math="P" />、NP との包含関係を調べます。</p>

            <ContentBox type="definition" title="Definition 1.2-4 (クラス EXP)">
                <p>指数時間で決定できる言語の全体を、<b>クラス EXP</b> という。</p>
                <BlockMath math="\mathrm{EXP} = \bigcup_{k \ge 1} \mathrm{TIME}\!\left(2^{n^k}\right)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-6 (SAT は EXP に属する)">
                <p>長さ <InlineMath math="n" /> の論理式 <InlineMath math="\varphi" /> の変数は高々 <InlineMath math="n" /> 個なので、割り当ては高々 <InlineMath math="2^n" /> 通りである。すべてを順に試し、各割り当てで <InlineMath math="\varphi" /> の値を <InlineMath math="O(n^2)" /> 時間で評価すれば、全体で <InlineMath math="O(2^n n^2)" /> 時間である。これは <InlineMath math="2^{n^2}" /> の定数倍で抑えられるので、SAT <InlineMath math="\in" /> EXP である。Example 1.2-5 の式では、変数が 3 個なので、8 通りを調べればよい。</p>
            </ContentBox>

            <p className="leading-relaxed">SAT を全探索で解く方法は、証明書を全部試すだけなので、NP のすべての問題に使えます。この観察を、一般の形で述べます。あわせて、決定機械が検証者の特別な場合であることも示します。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (P、NP、EXP の包含関係)">
                <p>次の包含関係が成り立つ。</p>
                <BlockMath math="P \subseteq \mathrm{NP} \subseteq \mathrm{EXP}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P \subseteq \mathrm{NP}" />: <InlineMath math="L \in P" /> とし、<InlineMath math="M" /> を <InlineMath math="L" /> の多項式時間の決定機械とする。<InlineMath math="V(w, c)" /> を、証明書 <InlineMath math="c" /> を無視して <InlineMath math="M(w)" /> を実行する機械とすれば、<InlineMath math="V" /> は、多項式時間の検証者である。よって <InlineMath math="L \in \mathrm{NP}" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathrm{NP} \subseteq \mathrm{EXP}" />: <InlineMath math="L \in \mathrm{NP}" /> とし、<InlineMath math="V" /> を時間 <InlineMath math="O(n^a)" /> の検証者とする。Theorem 1.2-1 の証明のとおり、証明書は長さ <InlineMath math="O(n^a)" /> の語としてよい。証明書の記号の種類を <InlineMath math="g" /> 個とすると、証明書の候補は <InlineMath math="g^{O(n^a)} = 2^{O(n^a)}" /> 個である。そのすべてに対して <InlineMath math="V" /> を実行すれば、全体で <InlineMath math="2^{O(n^a)} \cdot O(n^a) = 2^{O(n^a)}" /> 時間であり、<InlineMath math="w \in L" /> を決定できる。よって <InlineMath math="L \in \mathrm{EXP}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明書を全部試す方法は、NP の問題が、少なくとも指数時間で解けることを保証します。では、本当に指数時間かかるのでしょうか。それとも、もっと賢い方法で、多項式時間で解けるのでしょうか。</p>

            <ContentBox type="remark" title="P と NP は等しいか">
                <p><InlineMath math="P = \mathrm{NP}" /> かどうかは、計算機科学で最も有名な未解決問題で、2000 年にクレイ数学研究所が選んだ 7 つのミレニアム懸賞問題の 1 つです。<InlineMath math="P = \mathrm{NP}" /> とは、「解を確かめることが易しい問題は、解を見つけることも易しい」ということで、ほとんどの研究者は、そうではない（<InlineMath math="P \ne \mathrm{NP}" />）と予想しています。数独を解くことが、解を確かめることと同じくらい易しいとは、思えないからです。</p>
                <p className="mt-2">しかし、現在のところ、どちらも証明されていません。これまでに分かっているのは、Proposition 1.2-1 の包含関係と、第 4 章で証明する階層定理から従う <InlineMath math="P \subsetneq \mathrm{EXP}" /> だけで、<InlineMath math="P \subsetneq \mathrm{NP}" /> と <InlineMath math="\mathrm{NP} \subsetneq \mathrm{EXP}" /> のうち、少なくとも一方は真であると分かっていますが、どちらが真かは分かっていません。この問題に迫るための道具が、次の節で導入する多項式時間還元です。</p>
            </ContentBox>

            <p className="leading-relaxed">NP の問題の中に、特に難しい問題（NP完全問題）があるかを調べるために、次の節では、問題の難しさを比べる方法を定めます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>グラフは、頂点と辺の組で、隣接行列で入力する（Definition 1.2-1）。</li>
                    <li>NP は、多項式時間の検証者（証明書の検査）をもつ言語の全体である（Definition 1.2-2）。HAMPATH、COMPOSITES、CLIQUE は NP に属する。</li>
                    <li>NP は、多項式時間の非決定性の決定機械で決定できる言語の全体と一致する（Theorem 1.2-1）。</li>
                    <li><InlineMath math="P \subseteq \mathrm{NP} \subseteq \mathrm{EXP}" /> である（Proposition 1.2-1）。<InlineMath math="P = \mathrm{NP}" /> かどうかは未解決である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
