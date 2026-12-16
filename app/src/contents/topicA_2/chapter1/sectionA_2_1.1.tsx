import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function SumProductRulesAndMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">組合せ論（combinatorics）は、有限個のものの並べ方や選び方を、もれなく重複なく数える分野です。数える対象は、くじの当たり方から、分子の形、通信の符号、アルゴリズムの手間まで多岐にわたります。</p>

            <p className="leading-relaxed">どれほど複雑な数え上げも、根元には2つの素朴な法則があります。「場合が分かれるなら足す」という和の法則と、「選択が続くなら掛ける」という積の法則です。この節では、この2つを集合の言葉で正確に述べ、高校で学んだ順列・組合せを整理し直します。</p>

            <p className="leading-relaxed">そのうえで、有限集合の間の写像を数えます。写像・単射・全射の個数は、この後の章で何度も現れる基本の量です。全射の個数は簡単な積では表せず、符号が交互に変わる和になります。その公式を、この節の最後で証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">和の法則と積の法則</h2>

            <p className="leading-relaxed">まず記号を決めます。数える対象はいつも有限集合なので、その要素の個数を表す記号と、2つの集合から組を作る操作を用意します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (有限集合の個数と直積)">
                <p>有限集合 <InlineMath math="A" /> の要素の個数を <InlineMath math="|A|" /> と書く（<InlineMath math="\#A" /> とも書く）。正の整数 <InlineMath math="n" /> に対して、<InlineMath math="1" /> から <InlineMath math="n" /> までの整数の集合を次のように書く。<InlineMath math="[0]" /> は空集合とする。</p>
                <BlockMath math="[n] = \{1, 2, \ldots, n\}" />
                <p className="mt-2">集合 <InlineMath math="A, B" /> に対して、<InlineMath math="a \in A" /> と <InlineMath math="b \in B" /> の順序のついた組 <InlineMath math="(a, b)" /> の全体を <b>直積（direct product）</b>といい、<InlineMath math="A \times B" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (直積の元を書き並べる)">
                <p><InlineMath math="[3] \times \{a, b\}" /> の元は次の6個である。</p>
                <BlockMath math="\begin{aligned} &(1, a),\ (1, b),\ (2, a), \\ &(2, b),\ (3, a),\ (3, b) \end{aligned}" />
                <p className="mt-2">よって <InlineMath math="|[3] \times \{a, b\}| = 6 = 3 \cdot 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例の <InlineMath math="6 = 3 \cdot 2" /> は偶然ではありません。一般に成り立つことを、和の法則から導きます。和の法則は、個数を数えるという行為そのものの性質です。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (和の法則)">
                <p>有限集合 <InlineMath math="A, B" /> が共通部分をもたない（<InlineMath math="A \cap B = \emptyset" />）とき、次が成り立つ。</p>
                <BlockMath math="|A \cup B| = |A| + |B|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|A| = a" />、<InlineMath math="|B| = b" /> とし、<InlineMath math="A" /> の元に <InlineMath math="1, \ldots, a" />、<InlineMath math="B" /> の元に <InlineMath math="a + 1, \ldots, a + b" /> と番号を振る。<InlineMath math="A" /> と <InlineMath math="B" /> は共通の元をもたないので、<InlineMath math="A \cup B" /> のどの元にもちょうど1つの番号がつき、異なる元には異なる番号がつく。よって <InlineMath math="A \cup B" /> の元は <InlineMath math="[a + b]" /> と1対1に対応し、<InlineMath math="|A \cup B| = a + b" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">何個の集合に分けても同じで、互いに交わらない有限集合 <InlineMath math="A_1, \ldots, A_m" /> について、和集合の個数は個数の和になります。これは和の法則を繰り返し使えば分かります。積の法則は、直積を第1成分ごとに分けることで、和の法則に帰着します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (積の法則)">
                <p>有限集合 <InlineMath math="A, B" /> に対して、次が成り立つ。</p>
                <BlockMath math="|A \times B| = |A| \cdot |B|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="a \in A" /> について、第1成分が <InlineMath math="a" /> である組の集合 <InlineMath math="\{a\} \times B" /> を考える。これらは <InlineMath math="a" /> が異なれば交わらず、和集合は <InlineMath math="A \times B" /> である。また <InlineMath math="(a, b) \mapsto b" /> によって <InlineMath math="\{a\} \times B" /> の元と <InlineMath math="B" /> の元は1対1に対応するので、各集合の個数は <InlineMath math="|B|" /> である。和の法則を繰り返し使うと、次を得る。</p>
                <BlockMath math="|A \times B| = \underbrace{|B| + \cdots + |B|}_{|A| \text{ 個}} = |A| \cdot |B|" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積の法則も、3つ以上の集合の直積 <InlineMath math="A_1 \times \cdots \times A_m" /> に同じように広がります。実際の数え上げでは、「1つ目の選び方が何通りあり、そのそれぞれに対して2つ目の選び方が何通りある」という形で使います。</p>

            <ContentBox type="example" title="Example 1.1-2 (服の選び方と経路の選び方)">
                <p>シャツ3枚、ズボン4本、靴2足から1つずつ選ぶ方法は、積の法則より <InlineMath math="3 \cdot 4 \cdot 2 = 24" /> 通りである。</p>
                <p className="mt-2">駅まで行くのに、バスなら3路線、電車なら2路線のどれかを使えるとする。バスで行く方法と電車で行く方法に共通のものはないので、行き方は和の法則より <InlineMath math="3 + 2 = 5" /> 通りである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順列と組合せ</h2>

            <p className="leading-relaxed">次に、高校で学んだ順列と組合せを整理します。並べる順序を区別するかどうかが、両者の違いです。この科目では、どちらにも高校とは別の記号も使うので、記号をまとめて導入します。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (順列と組合せ)">
                <p><InlineMath math="n" /> 個の異なるものから <InlineMath math="k" /> 個を選んで1列に並べたものを <b>順列（permutation）</b>といい、その個数を <InlineMath math="(n)_k" /> と書く。<InlineMath math="(n)_k" /> は <b>下降階乗（falling factorial）</b>とも呼ばれ、高校の記号では <InlineMath math="{}_n\mathrm{P}_k" /> である。<InlineMath math="(n)_0 = 1" /> とする。</p>
                <p className="mt-2"><InlineMath math="n" /> 元集合の <InlineMath math="k" /> 元部分集合の個数を <InlineMath math="\binom{n}{k}" /> と書き、<b>二項係数（binomial coefficient）</b>と呼ぶ。高校の記号では <InlineMath math="{}_n\mathrm{C}_k" /> である。<InlineMath math="k < 0" /> または <InlineMath math="k > n" /> のときは <InlineMath math="\binom{n}{k} = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (4個から2個)">
                <p><InlineMath math="\{1, 2, 3, 4\}" /> から2個を選んで並べた順列は、<InlineMath math="12, 13, 14, 21, 23, 24, 31, 32, 34, 41, 42, 43" /> の12個で、<InlineMath math="(4)_2 = 12" /> である。2元部分集合は <InlineMath math="\{1,2\}, \{1,3\}, \{1,4\}, \{2,3\}, \{2,4\}, \{3,4\}" /> の6個で、<InlineMath math="\binom{4}{2} = 6" /> である。順列は部分集合1つにつき2個ずつある。</p>
            </ContentBox>

            <p className="leading-relaxed">この例で見た「部分集合1つにつき並べ方が2通り」という関係が、組合せの数を求める鍵です。並べ方の個数は、積の法則から求められます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (順列と組合せの個数)">
                <p><InlineMath math="0 \le k \le n" /> のとき、次が成り立つ。ここで <InlineMath math="n! = 1 \cdot 2 \cdots n" />、<InlineMath math="0! = 1" /> である。</p>
                <BlockMath math="(n)_k = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}" />
                <BlockMath math="\binom{n}{k} = \frac{(n)_k}{k!} = \frac{n!}{k!\,(n-k)!}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>順列の1番目は <InlineMath math="n" /> 通り、そのそれぞれに対して2番目は残りの <InlineMath math="n-1" /> 通り、…、<InlineMath math="k" /> 番目は <InlineMath math="n-k+1" /> 通り選べる。積の法則より <InlineMath math="(n)_k = n(n-1)\cdots(n-k+1)" /> である。</p>
                <p className="mt-2">次に、順列を「どの <InlineMath math="k" /> 個を選んだか」で分類する。1つの <InlineMath math="k" /> 元部分集合からできる順列は、その <InlineMath math="k" /> 個の並べ方で、上の式で <InlineMath math="n = k" /> とすれば <InlineMath math="k!" /> 個ある。和の法則より <InlineMath math="(n)_k = \binom{n}{k} \cdot k!" /> となり、2つ目の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式を小さな数で確かめておきます。下降階乗は掛ける数を1ずつ減らし、二項係数はそれを <InlineMath math="k!" /> で割るだけです。</p>

            <ContentBox type="example" title="Example 1.1-4 (計算例)">
                <p><InlineMath math="(5)_3 = 5 \cdot 4 \cdot 3 = 60" />、<InlineMath math="\binom{5}{2} = \dfrac{5 \cdot 4}{2!} = 10" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ種類のものを何個でも選べる場合もよく現れます。たとえば、りんご・みかん・ぶどうから合わせて5個を買う方法です。これは、選んだものを玉、種類の境目を仕切りとして並べると、玉と仕切りの並べ方を数える問題になります。</p>

            <ContentBox type="proposition" title="Proposition 1.1-4 (重複組合せ)">
                <p><InlineMath math="k \ge 1" /> とする。<InlineMath math="k" /> 種類のものから、重複を許して合わせて <InlineMath math="n" /> 個を選ぶ方法（各種類の個数の組 <InlineMath math="(m_1, \ldots, m_k)" /> で <InlineMath math="m_i \ge 0" />、<InlineMath math="m_1 + \cdots + m_k = n" /> をみたすもの）の個数は、次で与えられる。</p>
                <BlockMath math="\binom{n + k - 1}{k - 1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>組 <InlineMath math="(m_1, \ldots, m_k)" /> に、玉 <InlineMath math="m_1" /> 個、仕切り1本、玉 <InlineMath math="m_2" /> 個、仕切り1本、…、玉 <InlineMath math="m_k" /> 個を並べた列を対応させる。この列は長さ <InlineMath math="n + k - 1" /> で、仕切りがちょうど <InlineMath math="k - 1" /> 本ある。</p>
                <p className="mt-2">逆に、長さ <InlineMath math="n + k - 1" /> の位置から仕切りの位置を <InlineMath math="k-1" /> か所選ぶと、仕切りで区切られた玉の個数として組が1つに決まる。この2つの対応は互いに逆なので、求める個数は位置の選び方の個数 <InlineMath math="\binom{n+k-1}{k-1}" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">高校の記号では、この個数は <InlineMath math="{}_k\mathrm{H}_n" /> と書かれます。次の例は、方程式の解の個数として同じことを数えます。</p>

            <ContentBox type="example" title="Example 1.1-5 (方程式の非負整数解)">
                <p><InlineMath math="x + y + z = 5" /> をみたす非負整数の組 <InlineMath math="(x, y, z)" /> は、<InlineMath math="k = 3" />、<InlineMath math="n = 5" /> の重複組合せなので、<InlineMath math="\binom{7}{2} = 21" /> 個ある。たとえば解 <InlineMath math="(2, 0, 3)" /> は、玉2個、仕切り、仕切り、玉3個の列に対応する。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>解 <InlineMath math="(x, y, z) = (2, 0, 3)" /> に対応する玉と仕切りの列。7か所のうち仕切りの2か所を選ぶと解が1つ決まる</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">図のように、仕切りが連続しているところは、その種類を1個も選ばないことを表します。数えたい対象を、数えやすい別の対象と1対1に対応させるのが、組合せ論でいちばんよく使う方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像・単射・全射の個数</h2>

            <p className="leading-relaxed">順列や組合せは、有限集合の間の写像として言い直すと見通しがよくなります。<InlineMath math="n" /> 個の玉を <InlineMath math="k" /> 個の箱に入れる方法は、玉の集合から箱の集合への写像そのものです。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (写像・単射・全射)">
                <p>集合 <InlineMath math="X" /> の各元 <InlineMath math="x" /> に、集合 <InlineMath math="Y" /> の元 <InlineMath math="f(x)" /> をただ1つ対応させる規則 <InlineMath math="f" /> を、<InlineMath math="X" /> から <InlineMath math="Y" /> への <b>写像（map）</b>といい、<InlineMath math="f \colon X \to Y" /> と書く。<InlineMath math="\{f(x) \mid x \in X\}" /> を <InlineMath math="f" /> の <b>像（image）</b>という。</p>
                <p className="mt-2"><InlineMath math="x \ne x'" /> ならば <InlineMath math="f(x) \ne f(x')" /> であるとき <InlineMath math="f" /> は <b>単射（injection）</b>、像が <InlineMath math="Y" /> 全体であるとき <b>全射（surjection）</b>、単射かつ全射であるとき <b>全単射（bijection）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-6 ([2] から [3] への写像)">
                <p>写像 <InlineMath math="f \colon [2] \to [3]" /> は、組 <InlineMath math="(f(1), f(2))" /> で決まり、<InlineMath math="3 \cdot 3 = 9" /> 個ある。そのうち <InlineMath math="f(1) \ne f(2)" /> となる単射は <InlineMath math="(1,2), (1,3), (2,1), (2,3), (3,1), (3,2)" /> の6個である。像は高々2個の元しかもたないので、全射は1個もない。</p>
            </ContentBox>

            <p className="leading-relaxed">写像の個数と単射の個数は、積の法則からすぐに求まります。単射は、行き先を重ならないように選ぶことなので、順列と同じものです。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (写像と単射の個数)">
                <p><InlineMath math="|X| = n" />、<InlineMath math="|Y| = k" /> とする。<InlineMath math="X" /> から <InlineMath math="Y" /> への写像の個数と、単射の個数は、それぞれ次で与えられる。</p>
                <BlockMath math="k^n, \qquad (k)_n = k(k-1)\cdots(k-n+1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X = \{x_1, \ldots, x_n\}" /> とする。写像は行き先の組 <InlineMath math="(f(x_1), \ldots, f(x_n))" /> で決まり、各成分は <InlineMath math="k" /> 通りなので、積の法則より <InlineMath math="k^n" /> 個ある。</p>
                <p className="mt-2">単射では、<InlineMath math="f(x_1)" /> が <InlineMath math="k" /> 通り、<InlineMath math="f(x_2)" /> は <InlineMath math="f(x_1)" /> 以外の <InlineMath math="k-1" /> 通り、…、<InlineMath math="f(x_n)" /> はそれまでの <InlineMath math="n-1" /> 個以外の <InlineMath math="k-n+1" /> 通りである。積の法則より <InlineMath math="(k)_n" /> 個である。<InlineMath math="n > k" /> のときは因子に <InlineMath math="0" /> が現れ、単射がないことと合う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">全射の個数は、同じ方法では求まりません。「すべての元に少なくとも1回当たる」という条件は、選ぶ順に確かめられないからです。そこで、写像を像の大きさで分類して、写像の個数との関係を作り、それを逆に解きます。逆に解くための道具として、2つの補題を準備します。</p>

            <ContentBox type="lemma" title="Lemma 1.1-1 (偶数個と奇数個の部分集合)">
                <p><InlineMath math="M \ge 1" /> とする。<InlineMath math="M" /> 元集合の部分集合のうち、元の個数が偶数のものと奇数のものは同数である。すなわち、次が成り立つ。</p>
                <BlockMath math="\sum_{m=0}^{M} (-1)^m \binom{M}{m} = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>集合を <InlineMath math="[M]" /> としてよい。部分集合 <InlineMath math="S" /> に対して、<InlineMath math="1 \in S" /> なら <InlineMath math="1" /> を除き、<InlineMath math="1 \notin S" /> なら <InlineMath math="1" /> を加えた集合を <InlineMath math="S'" /> とする。<InlineMath math="(S')' = S" /> なので、この対応は全単射であり、元の個数の偶奇を入れ替える。よって偶数個の部分集合と奇数個の部分集合は同数である。和の式は、偶数個の部分集合を <InlineMath math="+1" />、奇数個を <InlineMath math="-1" /> と数えたものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題は、符号つきの和が打ち消し合うことを、対応で示したものです。同じ考え方は、第3章の包除原理の証明でも中心になります。次の補題は、二項係数で重みをつけた和の関係を逆に解く公式です。</p>

            <ContentBox type="lemma" title="Lemma 1.1-2 (二項反転公式)">
                <p>数列 <InlineMath math="(a_k)_{k \ge 0}" />、<InlineMath math="(b_k)_{k \ge 0}" /> が、すべての <InlineMath math="k \ge 0" /> で</p>
                <BlockMath math="a_k = \sum_{j=0}^{k} \binom{k}{j} b_j" />
                <p>をみたすならば、すべての <InlineMath math="k \ge 0" /> で次が成り立つ。</p>
                <BlockMath math="b_k = \sum_{j=0}^{k} (-1)^{k-j} \binom{k}{j} a_j" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺に仮定を代入して、和の順序を入れ替える。</p>
                <BlockMath math="\begin{aligned} &\sum_{j=0}^{k} (-1)^{k-j}\binom{k}{j}\sum_{i=0}^{j}\binom{j}{i} b_i \\ &\quad = \sum_{i=0}^{k} b_i \sum_{j=i}^{k} (-1)^{k-j}\binom{k}{j}\binom{j}{i} \end{aligned}" />
                <p><InlineMath math="\binom{k}{j}\binom{j}{i}" /> は、<InlineMath math="[k]" /> から <InlineMath math="j" /> 元集合を選び、その中から <InlineMath math="i" /> 元集合を選ぶ方法の数である。先に <InlineMath math="i" /> 元集合を選び、残り <InlineMath math="k - i" /> 個から追加の <InlineMath math="j - i" /> 個を選ぶと考えると、<InlineMath math="\binom{k}{i}\binom{k-i}{j-i}" /> に等しい。<InlineMath math="m = j - i" /> とおくと、内側の和は次のようになる。</p>
                <BlockMath math="\binom{k}{i}\sum_{m=0}^{k-i}(-1)^{k-i-m}\binom{k-i}{m}" />
                <p><InlineMath math="i < k" /> のときは <InlineMath math="M = k - i \ge 1" /> なので、Lemma 1.1-1 よりこの和は <InlineMath math="0" /> である（全体に掛かる符号 <InlineMath math="(-1)^{k-i}" /> は影響しない）。<InlineMath math="i = k" /> のときは <InlineMath math="1" /> である。よって右辺は <InlineMath math="b_k" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで全射の個数を求める準備ができました。写像を像で分類すると、写像の個数が全射の個数の二項係数による和になり、二項反転公式がそのまま使えます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-2 (全射の個数)">
                <p><InlineMath math="|X| = n" />、<InlineMath math="|Y| = k" /> とする。<InlineMath math="X" /> から <InlineMath math="Y" /> への全射の個数は、次で与えられる。</p>
                <BlockMath math="\sum_{j=0}^{k} (-1)^{j}\binom{k}{j}(k-j)^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> 元集合から <InlineMath math="j" /> 元集合への全射の個数を <InlineMath math="b_j" /> とする（これは集合の選び方によらず、個数 <InlineMath math="j" /> だけで決まる）。<InlineMath math="X" /> から <InlineMath math="Y" /> への写像を、その像 <InlineMath math="T \subset Y" /> で分類する。像がちょうど <InlineMath math="T" /> である写像は、<InlineMath math="X" /> から <InlineMath math="T" /> への全射と同じものなので <InlineMath math="b_{|T|}" /> 個ある。<InlineMath math="j" /> 元の <InlineMath math="T" /> は <InlineMath math="\binom{k}{j}" /> 個あるので、Theorem 1.1-1 と和の法則より次を得る。</p>
                <BlockMath math="k^n = \sum_{j=0}^{k}\binom{k}{j} b_j" />
                <p>これがすべての <InlineMath math="k \ge 0" /> で成り立つので、Lemma 1.1-2 を <InlineMath math="a_k = k^n" /> として使うと次を得る。</p>
                <BlockMath math="b_k = \sum_{j=0}^{k}(-1)^{k-j}\binom{k}{j} j^n" />
                <p><InlineMath math="j" /> を <InlineMath math="k - j" /> に置き換え、<InlineMath math="\binom{k}{k-j} = \binom{k}{j}" /> を使えば、主張の形になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の最後で使った <InlineMath math="\binom{k}{k-j} = \binom{k}{j}" /> は、部分集合とその補集合を対応させれば分かる関係で、次の節の Proposition 1.2-1 で改めて示します。公式を小さな場合で確かめます。</p>

            <ContentBox type="example" title="Example 1.1-7 (全射の個数の計算)">
                <p><InlineMath math="n = 4" />、<InlineMath math="k = 2" /> のとき、全射の個数は <InlineMath math="2^4 - 2 \cdot 1^4 + 0 = 14" /> である。写像 <InlineMath math="16" /> 個から、すべて同じ値になる2個を除いた数と一致する。</p>
                <p className="mt-2"><InlineMath math="n = 4" />、<InlineMath math="k = 3" /> のときは、次のようになる。</p>
                <BlockMath math="3^4 - 3 \cdot 2^4 + 3 \cdot 1^4 - 0 = 81 - 48 + 3 = 36" />
            </ContentBox>

            <p className="leading-relaxed">2つの例の計算は、どれも符号が交互に変わる和でした。この形には、はっきりした理由があります。</p>

            <ContentBox type="remark" title="交代和は包除原理の形">
                <p>全射の公式は、「値 <InlineMath math="1" /> をとらない写像」「値 <InlineMath math="2" /> をとらない写像」…の集合を考えて、それらのどれにも入らない写像を数えた式とも読めます。このように、条件をみたさないものを足したり引いたりして数える方法を、第3章で包除原理として一般的に扱います（Example 3.2-6）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、和の法則と積の法則から、順列、組合せ、重複組合せ、写像、単射、全射の個数を導きました。全射の個数だけは交代和になり、その証明には二項反転公式が必要でした。次の節では、二項係数そのものがもつ等式を、同じものを2通りに数える方法で証明していきます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>和の法則と積の法則が、すべての数え上げの出発点である</li>
                    <li>順列の数は <InlineMath math="(n)_k = n!/(n-k)!" />、組合せの数は <InlineMath math="\binom{n}{k} = (n)_k/k!" /> である</li>
                    <li>重複組合せは玉と仕切りの並びに対応し、<InlineMath math="\binom{n+k-1}{k-1}" /> 個ある</li>
                    <li>写像は <InlineMath math="k^n" /> 個、単射は <InlineMath math="(k)_n" /> 個、全射は交代和 <InlineMath math="\displaystyle \sum_j (-1)^j\binom{k}{j}(k-j)^n" /> 個である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
