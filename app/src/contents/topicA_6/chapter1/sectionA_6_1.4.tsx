import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function PerfectCodesAndHammingBound() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、最小距離が大きいほど、多くの誤りを訂正できることを見ました。一方で、最小距離を大きくしようとすると、符号語を入れる余裕がなくなり、符号語の個数が減ってしまいます。長さ <InlineMath math="n" />、最小距離 <InlineMath math="d" /> の符号には、符号語を何個まで入れられるのでしょうか。この「符号の大きさの限界」を調べるのが、この節から第 3 章にかけての主題です。</p>

            <p className="leading-relaxed">この節で使うのは、符号語の周りの球を、重ならないように詰め込むという考え方です。まず、ハミング球の体積（含まれる語の個数）を数えます。次に、球が重ならないことから、符号語の個数の上界であるハミング限界を導きます。最後に、この上界を等号で達成する符号、つまり、球が空間をすき間なく埋める完全符号を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハミング球とハミング限界</h2>

            <p className="leading-relaxed">語 <InlineMath math="x" /> からハミング距離が <InlineMath math="t" /> 以下の語全体を、<InlineMath math="x" /> を中心とする半径 <InlineMath math="t" /> の球とよびます。受信語から距離 <InlineMath math="t" /> 以内の符号語を探すのは、受信語が、どの符号語の球に入っているかを調べることです。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (ハミング球)">
                <p><InlineMath math="x \in A^n" /> と整数 <InlineMath math="t \ge 0" /> に対して、</p>
                <BlockMath math="B_t(x) = \{ y \in A^n : d(x, y) \le t \}" />
                <p>を、<InlineMath math="x" /> を中心とする半径 <InlineMath math="t" /> の<b>ハミング球（Hamming ball）</b>という。含まれる語の個数 <InlineMath math="|B_t(x)|" /> は中心 <InlineMath math="x" /> によらないので、<InlineMath math="V_q(n, t)" /> と書き、<b>体積（volume）</b>とよぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (小さい球の体積)">
                <p><InlineMath math="q = 2" />、<InlineMath math="n = 3" /> の球 <InlineMath math="B_1(000) = \{000, 100, 010, 001\}" /> は 4 語を含む。<InlineMath math="V_2(3, 1) = 4" /> である。</p>
                <p className="mt-2">あとの Proposition 1.4-1 の公式を使うと、<InlineMath math="V_2(7, 1) = 8" />、<InlineMath math="V_2(5, 2) = 16" />、<InlineMath math="V_3(4, 1) = 9" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">体積を、組合せの数え上げで求めます。中心の語から、ちょうど <InlineMath math="i" /> 個の位置の記号を変えた語の個数を数えて、<InlineMath math="i = 0, 1, \ldots, t" /> について足し合わせます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (ハミング球の体積)">
                <p>ハミング球の体積は、次のとおりである。</p>
                <BlockMath math="V_q(n, t) = \sum_{i=0}^{t} \binom{n}{i} (q - 1)^i" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>中心 <InlineMath math="x" /> との距離がちょうど <InlineMath math="i" /> の語は、記号を変える位置を <InlineMath math="\binom{n}{i}" /> 通りの中から選び、変える各位置で、元の記号と異なる <InlineMath math="q - 1" /> 通りの記号を選べば、1 つずつ決まる。よって、その個数は <InlineMath math="\binom{n}{i} (q-1)^i" /> である。<InlineMath math="i = 0, \ldots, t" /> について足すと、公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式の使い方を、少し大きい値で練習してみましょう。</p>

            <ContentBox type="example" title="Example 1.4-2 (体積の計算)">
                <p><InlineMath math="V_2(7, 2) = 1 + 7 + 21 = 29" /> である。また、<InlineMath math="V_3(5, 2) = 1 + 5 \cdot 2 + 10 \cdot 4 = 51" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">符号語の周りの球が、互いに交わらなければ、球の個数に体積をかけた合計が、空間全体の語の個数 <InlineMath math="q^n" /> を超えることはありません。これが、符号の大きさの上界を与えます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ハミング限界)">
                <p><InlineMath math="d \ge 2t + 1" /> を満たす <InlineMath math="(n, M, d)_q" /> 符号について、次が成り立つ。</p>
                <BlockMath math="M \le \frac{q^n}{V_q(n, t)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>符号語 <InlineMath math="c \ne c'" /> に対し、もし <InlineMath math="y \in B_t(c) \cap B_t(c')" /> があれば、三角不等式から <InlineMath math="d(c, c') \le 2t < d" /> となって矛盾する。したがって、<InlineMath math="M" /> 個の球 <InlineMath math="B_t(c)" /> は、互いに素である。各球は <InlineMath math="V_q(n, t)" /> 個の語を含み、すべて <InlineMath math="A^n" />（<InlineMath math="q^n" /> 個）に含まれるので、<InlineMath math="M \cdot V_q(n, t) \le q^n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この上界を、具体的な <InlineMath math="n, d" /> で計算してみましょう。</p>

            <ContentBox type="example" title="Example 1.4-3 (ハミング限界の値)">
                <p><InlineMath math="q = 2" />、<InlineMath math="n = 7" />、<InlineMath math="d = 3" />（<InlineMath math="t = 1" />）のとき、<InlineMath math="V_2(7, 1) = 8" /> なので、<InlineMath math="M \le 2^7 / 8 = 16" /> である。</p>
                <p className="mt-2"><InlineMath math="q = 2" />、<InlineMath math="n = 10" />、<InlineMath math="d = 5" />（<InlineMath math="t = 2" />）のとき、<InlineMath math="V_2(10, 2) = 1 + 10 + 45 = 56" /> なので、<InlineMath math="M \le 1024 / 56 = 18.28 \ldots" /> から、<InlineMath math="M \le 18" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全符号</h2>

            <p className="leading-relaxed">ハミング限界の等号が成り立つとき、半径 <InlineMath math="t" /> の球が、重なりもすき間もなく、空間全体を埋めています。このような符号は、誤りの訂正の効率が最も良い符号で、完全符号とよばれます。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (完全符号)">
                <p><InlineMath math="d \ge 2t + 1" /> を満たす <InlineMath math="(n, M, d)_q" /> 符号が、<InlineMath math="M \cdot V_q(n, t) = q^n" /> を満たすとき、<b>完全符号（perfect code）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (繰り返し符号は完全符号)">
                <p>3 回繰り返し符号は <InlineMath math="t = 1" /> で <InlineMath math="M V_2(3, 1) = 2 \times 4 = 8 = 2^3" /> なので、完全符号である。5 回繰り返し符号も <InlineMath math="t = 2" /> で <InlineMath math="2 \times V_2(5, 2) = 2 \times 16 = 32 = 2^5" /> なので、完全符号である。</p>
                <p className="mt-2">一般に、奇数 <InlineMath math="n" /> 回の繰り返し符号は、半径 <InlineMath math="(n-1)/2" /> の球が、全体を埋める完全符号である。また、符号語が 1 つだけの符号（<InlineMath math="t = n" />）と、全体 <InlineMath math="A^n" />（<InlineMath math="t = 0" />）も、自明な完全符号である。</p>
            </ContentBox>

            <p className="leading-relaxed">3 回繰り返し符号が完全符号であることを、立方体の図で確かめます。2 つの符号語 <InlineMath math="000" /> と <InlineMath math="111" /> の周りの、半径 1 の球が、8 個の頂点をちょうど半分ずつ覆います。</p>

            <Figure label="Figure 1.4-1" caption={<>3 回繰り返し符号（Example 1.4-4）。<InlineMath math="000" /> の半径 1 の球（青）と、<InlineMath math="111" /> の半径 1 の球（赤）が、8 個の語を重なりなく覆う。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">完全符号であることは、「任意の語が、ちょうど 1 つの符号語の球に入っている」と言い換えられます。この言い換えが、あとで、符号の復号を考えるときに役立ちます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (完全符号の特徴づけ)">
                <p><InlineMath math="d \ge 2t + 1" /> を満たす符号 <InlineMath math="C" /> について、次の 2 条件は同値である。</p>
                <p>(1) <InlineMath math="C" /> は完全符号である。</p>
                <p>(2) 任意の語 <InlineMath math="y \in A^n" /> について、<InlineMath math="d(c, y) \le t" /> を満たす符号語 <InlineMath math="c" /> が、ちょうど 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.4-1 の証明のとおり、球 <InlineMath math="B_t(c)" /> は互いに素なので、和集合の語の個数は <InlineMath math="M \cdot V_q(n, t)" /> である。したがって、完全符号であること（<InlineMath math="M V_q(n, t) = q^n" />）は、和集合が <InlineMath math="A^n" /> 全体に等しいことと同値である。これは、任意の <InlineMath math="y" /> が、少なくとも 1 つの球に入ること、すなわち (2) の「存在」にあたる。球が互いに素であるから、「一意」は常に成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この言い換えから、たとえば長さ 7 の 2 元符号が完全符号であるための条件を調べられます。</p>

            <ContentBox type="example" title="Example 1.4-5 (長さ 7 の完全符号の候補)">
                <p><InlineMath math="d = 3" />（<InlineMath math="t = 1" />）の <InlineMath math="(7, 16, 3)" /> の 2 元符号があれば、<InlineMath math="16 \times V_2(7, 1) = 16 \times 8 = 128 = 2^7" /> なので、完全符号になる。このような符号が実際に存在することは、§2.5 で、ハミング符号として構成する。</p>
            </ContentBox>

            <p className="leading-relaxed">では、完全符号は、どんな長さでも存在するのでしょうか。2 元で、1 個の誤りを訂正する完全符号については、長さが限られることが、簡単な数え上げからわかります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (t = 1 の 2 元完全符号の長さ)">
                <p>1 個の誤りを訂正する、長さ <InlineMath math="n" /> の 2 元完全符号が、符号語を 2 個以上含んで存在するならば、ある <InlineMath math="m \ge 2" /> について、次が成り立つ。</p>
                <BlockMath math="n = 2^m - 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全符号なので、<InlineMath math="M (1 + n) = 2^n" /> である。<InlineMath math="M" /> は整数なので、<InlineMath math="n + 1" /> は <InlineMath math="2^n" /> の約数であり、したがって 2 の冪である。よって、ある <InlineMath math="m" /> について <InlineMath math="n + 1 = 2^m" /> と書ける。符号語が 2 個以上あるので <InlineMath math="n \ge 3" /> で、<InlineMath math="m \ge 2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この条件で、可能な長さと不可能な長さを分けてみましょう。</p>

            <ContentBox type="example" title="Example 1.4-6 (可能な長さ)">
                <p><InlineMath math="n = 7 = 2^3 - 1" /> と <InlineMath math="n = 15 = 2^4 - 1" /> は、条件を満たす。実際、どちらも、ハミング符号として存在する（§2.5）。</p>
                <p className="mt-2"><InlineMath math="n = 6" /> では <InlineMath math="n + 1 = 7" /> が <InlineMath math="2^6 = 64" /> を割らず、<InlineMath math="n = 10" /> でも <InlineMath math="11" /> が <InlineMath math="2^{10}" /> を割らない。したがって、この長さの 1 重訂正の完全符号は、存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">ハミング限界を等号で達成する符号は、非常に少ないことが知られています。</p>

            <ContentBox type="remark" title="ゴレイ符号と完全符号の分類">
                <p>1 個の誤りを訂正する完全符号以外にも、完全符号は存在します。ゴレイ（Golay）は、長さ 23、符号語の個数 <InlineMath math="2^{12}" />、最小距離 7 の 2 元符号を作りました。実際、<InlineMath math="t = 3" /> で、<InlineMath math="V_2(23, 3) = 1 + 23 + 253 + 1771 = 2048 = 2^{11}" /> なので、<InlineMath math="2^{12} \cdot 2^{11} = 2^{23}" /> が成り立ち、完全符号です。3 元でも、長さ 11、最小距離 5 の完全符号があります。</p>
                <p>テーティヴァーラ（Tietäväinen）とファン・リント（van Lint）は、<InlineMath math="t \ge 2" /> の完全符号は、自明なもの、繰り返し符号、ゴレイ符号しかないことを示しました（この証明は、この科目では扱いません）。完全符号は美しい対象ですが、実用的な符号は、完全でない符号が主役です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ハミング球の体積を数えて、符号語の個数の上界であるハミング限界を導き、それを達成する完全符号を調べました。次の章では、符号に線形空間の構造を入れて、符号化と復号を、行列の計算にします。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ハミング球の体積は <InlineMath math="\displaystyle V_q(n, t) = \sum_{i=0}^{t} \binom{n}{i}(q-1)^i" /> である（Proposition 1.4-1）。</li>
                    <li><InlineMath math="d \ge 2t + 1" /> の符号は、<InlineMath math="M \le q^n / V_q(n, t)" /> を満たす（Theorem 1.4-1）。</li>
                    <li>等号を満たす符号が完全符号で、任意の語が、ちょうど 1 つの符号語から距離 <InlineMath math="t" /> 以内にある（Proposition 1.4-2）。</li>
                    <li>2 元で <InlineMath math="t = 1" /> の完全符号の長さは <InlineMath math="2^m - 1" /> の形に限る（Proposition 1.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
