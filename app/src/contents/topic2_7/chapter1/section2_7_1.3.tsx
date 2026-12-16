import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function EuclideanAlgorithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.2 では約数を列挙して最大公約数を求めましたが、数が大きくなるとこの方法は現実的ではありません。本節では、割り算をくり返すだけで最大公約数が求まるユークリッドの互除法を学びます。その土台となるのは、余りのある割り算がただ一通りにできるという除法の原理です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">除法の原理</h2>

            <p>
                <InlineMath math="47" /> を <InlineMath math="13" /> で割ると、商が <InlineMath math="3" /> で余りが <InlineMath math="8" /> です。このとき余りは割る数 <InlineMath math="13" /> より小さく選びます。この条件のもとで商と余りがただ一組に決まることを、きちんと証明しておきます。証明では、整数の<b>整列性</b>（空でない非負整数の集合には最小元が存在する）を使います。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (除法の原理)">
                <p>整数 <InlineMath math="a" /> と正の整数 <InlineMath math="b" /> に対し、</p>
                <BlockMath math="a = bq + r, \quad 0 \leq r < b" />
                <p className="mt-2">をみたす整数 <InlineMath math="q, r" /> がただ一組存在する。この事実を<b>除法の原理（割り算の原理、division algorithm）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在を示す。集合 <InlineMath math="S = \{a - bk \mid k \in \mathbb{Z},\ a - bk \geq 0\}" /> を考える。<InlineMath math="k = -|a|" /> とすると <InlineMath math="a - bk = a + b|a| \geq a + |a| \geq 0" /> なので（<InlineMath math="b \geq 1" /> を使った）、<InlineMath math="S" /> は空でない非負整数の集合である。整列性により <InlineMath math="S" /> には最小元 <InlineMath math="r" /> があり、ある整数 <InlineMath math="q" /> について <InlineMath math="r = a - bq \geq 0" />、すなわち <InlineMath math="a = bq + r" /> である。もし <InlineMath math="r \geq b" /> なら <InlineMath math="r - b = a - b(q + 1) \geq 0" /> は <InlineMath math="S" /> の元で、<InlineMath math="r" /> より小さいので最小性に反する。よって <InlineMath math="0 \leq r < b" /> である。</p>
                <p className="mt-2">一意性を示す。<InlineMath math="a = bq + r = bq' + r'" />、<InlineMath math="0 \leq r, r' < b" /> とする。差をとると <InlineMath math="b(q - q') = r' - r" /> なので <InlineMath math="b \mid (r' - r)" /> である。一方 <InlineMath math="-b < r' - r < b" />、すなわち <InlineMath math="|r' - r| < b" /> である。もし <InlineMath math="r' - r \neq 0" /> なら Proposition 1.1-3 より <InlineMath math="b \leq |r' - r|" /> となり矛盾する。よって <InlineMath math="r = r'" /> であり、<InlineMath math="b(q - q') = 0" />、<InlineMath math="b \neq 0" /> から <InlineMath math="q = q'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                除法の原理で得られる <InlineMath math="q" /> と <InlineMath math="r" /> に、名前と記号を与えておきます。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (商と余り)">
                <p>Theorem 1.3-1 の <InlineMath math="q" /> を <InlineMath math="a" /> を <InlineMath math="b" /> で割った<b>商（quotient）</b>、<InlineMath math="r" /> を<b>余り（remainder、剰余）</b>という。余り <InlineMath math="r" /> を <InlineMath math="a \bmod b" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (商と余りの計算)">
                <p>(1) <InlineMath math="a = 47" />、<InlineMath math="b = 13" /> のとき <InlineMath math="47 = 13 \times 3 + 8" /> であり、商は <InlineMath math="3" />、余りは <InlineMath math="47 \bmod 13 = 8" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="a = -47" />、<InlineMath math="b = 13" /> のとき、<InlineMath math="-47 = 13 \times (-3) + (-8)" /> は余りが負になるので条件をみたさない。条件 <InlineMath math="0 \leq r < 13" /> をみたすのは</p>
                <BlockMath math="-47 = 13 \times (-4) + 5" />
                <p className="mt-2">であり、商は <InlineMath math="-4" />、余りは <InlineMath math="(-47) \bmod 13 = 5" /> である。</p>

            </ContentBox>

            <p>
                負の数を割るときは、余りが <InlineMath math="0" /> 以上になるように商を一つ小さくとる点に注意してください。こうして余りの範囲を固定したことで、一意性が保証されています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">互除法の原理</h2>

            <p>
                ユークリッドの互除法の鍵は、割り算をしても最大公約数が変わらないという次の補題です。
            </p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (互除法の基本補題)">
                <p>整数 <InlineMath math="a, b, q, r" /> が <InlineMath math="a = bq + r" /> をみたすとする。このとき <InlineMath math="a, b" /> の公約数全体と <InlineMath math="b, r" /> の公約数全体は一致する。特に <InlineMath math="b \neq 0" /> ならば</p>
                <BlockMath math="\gcd(a, b) = \gcd(b, r)" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c" /> を <InlineMath math="a, b" /> の公約数とする。<InlineMath math="r = a - bq" /> なので、Proposition 1.1-2 より <InlineMath math="c \mid r" /> であり、<InlineMath math="c" /> は <InlineMath math="b, r" /> の公約数である。</p>
                <p className="mt-2">逆に <InlineMath math="c" /> を <InlineMath math="b, r" /> の公約数とする。<InlineMath math="a = bq + r" /> なので、Proposition 1.1-2 より <InlineMath math="c \mid a" /> であり、<InlineMath math="c" /> は <InlineMath math="a, b" /> の公約数である。</p>
                <p className="mt-2">よって二つの公約数の集合は一致する。<InlineMath math="b \neq 0" /> ならどちらの最大公約数も定義され、同じ集合の最大値なので等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                補題の主張を、公約数を実際に列挙して確かめてみます。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (公約数の集合の一致)">
                <p><InlineMath math="91 = 35 \times 2 + 21" /> である。<InlineMath math="91 = 7 \times 13" /> の正の約数は <InlineMath math="1, 7, 13, 91" />、<InlineMath math="35" /> の正の約数は <InlineMath math="1, 5, 7, 35" /> なので、<InlineMath math="91, 35" /> の正の公約数は <InlineMath math="1, 7" /> である。一方 <InlineMath math="21" /> の正の約数は <InlineMath math="1, 3, 7, 21" /> なので、<InlineMath math="35, 21" /> の正の公約数も <InlineMath math="1, 7" /> であり、Lemma 1.3-1 のとおり一致する。<InlineMath math="\gcd(91, 35) = \gcd(35, 21) = 7" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユークリッドの互除法</h2>

            <p>
                Lemma 1.3-1 をくり返し使うと、最大公約数を求める問題をどんどん小さな数の問題に置き換えられます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (ユークリッドの互除法)">
                <p><InlineMath math="a > b > 0" /> とし、<InlineMath math="r_0 = a" />、<InlineMath math="r_1 = b" /> とおく。<InlineMath math="r_k > 0" /> である限り、除法の原理により</p>
                <BlockMath math="r_{k-1} = r_k q_k + r_{k+1}, \quad 0 \leq r_{k+1} < r_k" />
                <p className="mt-2">と <InlineMath math="q_k, r_{k+1}" /> を定める。このとき有限回の後にある <InlineMath math="n \geq 1" /> で <InlineMath math="r_{n+1} = 0" /> となり、最後の <InlineMath math="0" /> でない余り <InlineMath math="r_n" /> について</p>
                <BlockMath math="\gcd(a, b) = r_n" />
                <p className="mt-2">が成り立つ。この手順を<b>ユークリッドの互除法（Euclidean algorithm）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>停止性を示す。余りの列は <InlineMath math="r_1 > r_2 > r_3 > \cdots \geq 0" /> と真に減少する非負整数の列である。<InlineMath math="r_1 = b" /> から始まって毎回少なくとも <InlineMath math="1" /> ずつ減るので、高々 <InlineMath math="b" /> 回の割り算で <InlineMath math="0" /> に達する。最初に <InlineMath math="0" /> になる番号を <InlineMath math="n + 1" /> とすると <InlineMath math="r_n > 0" />、<InlineMath math="r_{n+1} = 0" /> である。</p>
                <p className="mt-2">最大公約数を求める。各 <InlineMath math="k = 1, \ldots, n" /> について <InlineMath math="r_{k-1} = r_k q_k + r_{k+1}" />、<InlineMath math="r_k \neq 0" /> なので、Lemma 1.3-1 より <InlineMath math="\gcd(r_{k-1}, r_k) = \gcd(r_k, r_{k+1})" /> である。これをつなげると</p>
                <BlockMath math="\begin{aligned} \gcd(a, b) &= \gcd(r_0, r_1) = \gcd(r_1, r_2) \\ &= \cdots = \gcd(r_n, r_{n+1}) = \gcd(r_n, 0) \end{aligned}" />
                <p className="mt-2">となる。Proposition 1.2-1 (2) より <InlineMath math="\gcd(r_n, 0) = r_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な数で計算してみましょう。割り算の式を縦に並べると見通しがよくなります。
            </p>

            <ContentBox type="example" title="Example 1.3-3 (互除法による計算)">
                <p><InlineMath math="\gcd(252, 105)" /> を求める。</p>
                <BlockMath math="\begin{aligned} 252 &= 105 \times 2 + 42 \\ 105 &= 42 \times 2 + 21 \\ 42 &= 21 \times 2 + 0 \end{aligned}" />
                <p className="mt-2">最後の <InlineMath math="0" /> でない余りは <InlineMath math="21" /> なので、<InlineMath math="\gcd(252, 105) = 21" /> である。実際 <InlineMath math="252 = 21 \times 12" />、<InlineMath math="105 = 21 \times 5" /> で、<InlineMath math="12" /> と <InlineMath math="5" /> の公約数は <InlineMath math="1" /> だけである。</p>

            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<><InlineMath math="252\times105" /> の長方形を正方形で敷き詰める。余りの長方形に同じ操作を繰り返すと、最後の正方形の一辺 <InlineMath math="21" /> が最大公約数になる。</>}>
                <Fig1_3_1 />
            </Figure>

            <p className="leading-relaxed">ほかの方法と比べます。</p>

            <ContentBox type="example" title="Example 1.3-4 (約数の列挙との比較)">
                <p><InlineMath math="\gcd(1071, 462)" /> を求める。</p>
                <BlockMath math="\begin{aligned} 1071 &= 462 \times 2 + 147 \\ 462 &= 147 \times 3 + 21 \\ 147 &= 21 \times 7 + 0 \end{aligned}" />
                <p className="mt-2">よって <InlineMath math="\gcd(1071, 462) = 21" /> である。約数を列挙する方法では <InlineMath math="462" /> 以下の数を一つずつ調べる必要があるが、互除法では割り算 <InlineMath math="3" /> 回で済む。</p>

            </ContentBox>

            <p>
                互除法は、紀元前から使われ続けている計算法です。その来歴に触れておきます。
            </p>

            <ContentBox type="remark" title="最古のアルゴリズム">
                <p>互除法は、紀元前300年ごろに編まれたユークリッドの『原論』第7巻に記されています。手順が明確で必ず停止し、正しい答えを返すという、現代のアルゴリズムの条件をすべて備えた、現存する最古のアルゴリズムの一つです。『原論』では割り算ではなく「大きい方から小さい方を引く」操作をくり返す形で書かれており、「互いに除く」という名前はここに由来します。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ユークリッドの互除法」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「互除法の計算量と応用」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整数 <InlineMath math="a" /> と正の整数 <InlineMath math="b" /> について、<InlineMath math="a = bq + r" />、<InlineMath math="0 \leq r < b" /> をみたす商 <InlineMath math="q" /> と余り <InlineMath math="r" /> がただ一組存在する（Theorem 1.3-1）。</li>
                    <li><InlineMath math="a = bq + r" /> ならば <InlineMath math="a, b" /> の公約数と <InlineMath math="b, r" /> の公約数は一致し、<InlineMath math="\gcd(a, b) = \gcd(b, r)" /> である（Lemma 1.3-1）。</li>
                    <li>割り算をくり返すと有限回で余りが <InlineMath math="0" /> になり、最後の <InlineMath math="0" /> でない余りが最大公約数である（Theorem 1.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
