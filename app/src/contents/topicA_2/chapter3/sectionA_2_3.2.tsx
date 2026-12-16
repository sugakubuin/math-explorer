import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InclusionExclusionApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">包除原理を使うときの手順は決まっています。まず、数えたいものを「どの悪い性質ももたないもの」として表します。次に、悪い性質 <InlineMath math="i" /> をもつものの集合 <InlineMath math="A_i" /> を決め、いくつかの悪い性質を同時にもつものの個数 <InlineMath math="|A_I|" /> を求めます。最後に、篩の公式（Theorem 3.1-2）に代入します。</p>

            <p className="leading-relaxed">うまくいくのは、<InlineMath math="|A_I|" /> が <InlineMath math="I" /> の大きさだけで決まるような、対称性のある問題です。そのとき、<InlineMath math="|I| = k" /> のときの <InlineMath math="|A_I|" /> を <InlineMath math="c_k" /> と書けば、和は <InlineMath math="\displaystyle\sum_k (-1)^k\binom{n}{k}c_k" /> という1重の和になります。</p>

            <p className="leading-relaxed">この節では、帽子の取り違えの問題として知られる完全順列、整数論のオイラーの <InlineMath math="\phi" /> 関数、隣り合う並びを禁じた順列、そして §1.1 の全射の個数を、この手順で数えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全順列</h2>

            <p className="leading-relaxed"><InlineMath math="n" /> 人がそれぞれ帽子を預け、帰りにでたらめに返されたとき、誰も自分の帽子を受け取らない返し方は何通りあるでしょうか。人と帽子に同じ番号をつければ、これは固定点のない置換を数える問題です。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (完全順列)">
                <p><InlineMath math="[n]" /> の置換 <InlineMath math="\sigma" /> で、すべての <InlineMath math="i" /> について <InlineMath math="\sigma(i) \ne i" /> であるもの（固定点をもたないもの）を <b>完全順列（derangement）</b>という。撹乱順列（かくらんじゅんれつ）とも呼ばれる。<InlineMath math="[n]" /> の完全順列の個数を <InlineMath math="D_n" /> と書き、<InlineMath math="D_0 = 1" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.2-1 (<InlineMath math="D_3" />)</span>}>
                <p>置換を <InlineMath math="\sigma(1)\sigma(2)\sigma(3)" /> の順に並べて書くと、<InlineMath math="[3]" /> の完全順列は <InlineMath math="231" /> と <InlineMath math="312" /> の2個で、<InlineMath math="D_3 = 2" /> である。他の4個の置換 <InlineMath math="123, 132, 213, 321" /> は、どれも固定点をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">§2.4 では、指数型母関数を使って <InlineMath math="D_n" /> の公式を求めました。同じ公式を、包除原理でより直接に導きます。悪い性質 <InlineMath math="i" /> は「<InlineMath math="i" /> が固定点であること」です。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (完全順列の個数)">
                <p><InlineMath math="n \ge 0" /> に対して、次が成り立つ。</p>
                <BlockMath math="D_n = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> を <InlineMath math="[n]" /> の置換全体、<InlineMath math="A_i" /> を <InlineMath math="\sigma(i) = i" /> となる置換の集合とする。<InlineMath math="|I| = k" /> のとき、<InlineMath math="A_I" /> の元は <InlineMath math="I" /> の元をすべて固定し、残りの <InlineMath math="n - k" /> 個の元を任意に並べ替えるので、<InlineMath math="|A_I| = (n-k)!" /> である。篩の公式より次を得る。</p>
                <BlockMath math="D_n = \sum_{k=0}^{n}(-1)^k\binom{n}{k}(n-k)! = \sum_{k=0}^{n}(-1)^k\frac{n!}{k!}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式で計算した値を、Example 2.4-3 で求めた値と比べます。</p>

            <ContentBox type="example" title="Example 3.2-2 (計算例)">
                <BlockMath math="\begin{aligned} D_4 &= 24 - 24 + 12 - 4 + 1 = 9, \\ D_5 &= 120 - 120 + 60 - 20 + 5 - 1 = 44 \end{aligned}" />
                <p><InlineMath math="D_4 = 9" /> は Example 2.4-3 の結果と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">完全順列の割合 <InlineMath math="D_n/n!" /> は <InlineMath math="1 - 1 + \frac{1}{2} - \frac{1}{6} + \cdots" /> で、<InlineMath math="n" /> が大きくなると急速に一定の値 <InlineMath math="1/e \approx 0.368" /> に近づきます。人数によらず、約37%の確率で誰も自分の帽子を受け取らないのです。<InlineMath math="D_n" /> には、包除原理を使わない漸化式もあります。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (完全順列の漸化式)">
                <p><InlineMath math="n \ge 2" /> に対して、次が成り立つ。</p>
                <BlockMath math="D_n = (n-1)(D_{n-1} + D_{n-2})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全順列 <InlineMath math="\sigma" /> を、<InlineMath math="i = \sigma(n)" />（<InlineMath math="i \ne n" /> なので <InlineMath math="n - 1" /> 通り）で分類する。<InlineMath math="i" /> を1つ固定し、さらに <InlineMath math="\sigma(i) = n" /> かどうかで分ける。</p>
                <p className="mt-2"><InlineMath math="\sigma(i) = n" /> の場合、<InlineMath math="\sigma" /> は <InlineMath math="i" /> と <InlineMath math="n" /> を入れ替え、残りの <InlineMath math="n - 2" /> 個の元の上で完全順列になる。逆にそのような完全順列から <InlineMath math="\sigma" /> が決まるので、<InlineMath math="D_{n-2}" /> 個ある。</p>
                <p className="mt-2"><InlineMath math="\sigma(i) \ne n" /> の場合、<InlineMath math="\sigma(x) = n" /> となる <InlineMath math="x" /> は <InlineMath math="i" /> とも <InlineMath math="n" /> とも異なる。<InlineMath math="[n-1]" /> 上の写像 <InlineMath math="\tau" /> を、<InlineMath math="\tau(x) = i" />、<InlineMath math="y \ne x" /> では <InlineMath math="\tau(y) = \sigma(y)" /> と定めると、<InlineMath math="\tau" /> は <InlineMath math="[n-1]" /> の完全順列である（<InlineMath math="\tau(x) = i \ne x" />）。逆に <InlineMath math="[n-1]" /> の完全順列 <InlineMath math="\tau" /> から、<InlineMath math="x = \tau^{-1}(i)" /> として <InlineMath math="\sigma(x) = n" />、<InlineMath math="\sigma(n) = i" />、他は <InlineMath math="\sigma = \tau" /> と戻せ、このとき <InlineMath math="\tau(i) \ne i" /> より <InlineMath math="x \ne i" />、すなわち <InlineMath math="\sigma(i) \ne n" /> である。よってこの場合は <InlineMath math="D_{n-1}" /> 個ある。</p>
                <p className="mt-2"><InlineMath math="i" /> について足し合わせて、漸化式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">たとえば <InlineMath math="D_5 = 4(D_4 + D_3) = 4(9 + 2) = 44" /> で、Example 3.2-2 と一致します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラーの <InlineMath math="\phi" /> 関数</h2>

            <p className="leading-relaxed">整数論でよく使う関数も、包除原理で求められます。2つの整数の最大公約数が <InlineMath math="1" /> のとき、それらは <b>互いに素</b>であるといいます。最大公約数を <InlineMath math="\gcd(a, b)" /> と書きます。</p>

            <ContentBox type="definition" title={<span>Definition 3.2-2 (オイラーの <InlineMath math="\phi" /> 関数)</span>}>
                <p>正の整数 <InlineMath math="n" /> に対して、<InlineMath math="1" /> から <InlineMath math="n" /> までの整数のうち <InlineMath math="n" /> と互いに素なものの個数を <InlineMath math="\phi(n)" /> と書き、<b>オイラーの <InlineMath math="\phi" /> 関数（Euler's phi function）</b>という。<b>トーシェント関数（totient function）</b>とも呼ばれ、<InlineMath math="\varphi(n)" /> とも書く。<InlineMath math="\phi(1) = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.2-3 (<InlineMath math="\phi(12)" />)</span>}>
                <p><InlineMath math="1" /> から <InlineMath math="12" /> までで <InlineMath math="12" /> と互いに素なのは <InlineMath math="1, 5, 7, 11" /> の4個で、<InlineMath math="\phi(12) = 4" /> である。素数 <InlineMath math="p" /> では <InlineMath math="1, \ldots, p-1" /> がすべて互いに素なので、<InlineMath math="\phi(p) = p - 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="k" /> が <InlineMath math="n" /> と互いに素であることは、<InlineMath math="n" /> の素因数のどれも <InlineMath math="k" /> を割り切らないことと同じです。悪い性質を「素因数 <InlineMath math="p_i" /> で割り切れること」とすると、包除原理が使えます。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.2-2 (<InlineMath math="\phi" /> の公式)</span>}>
                <p><InlineMath math="n \ge 2" /> の相異なる素因数を <InlineMath math="p_1, \ldots, p_r" /> とすると、次が成り立つ。</p>
                <BlockMath math="\phi(n) = n\prod_{i=1}^{r}\Bigl(1 - \frac{1}{p_i}\Bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U = [n]" />、<InlineMath math="A_i" /> を <InlineMath math="p_i" /> の倍数の集合とする。<InlineMath math="I \subset [r]" /> について、<InlineMath math="k" /> が <InlineMath math="i \in I" /> のすべての <InlineMath math="p_i" /> で割り切れることは、相異なる素数の積 <InlineMath math="\displaystyle q_I = \prod_{i \in I}p_i" /> で割り切れることと同じである。<InlineMath math="q_I" /> は <InlineMath math="n" /> を割り切るので、<InlineMath math="|A_I| = n/q_I" /> である。篩の公式より、次を得る。</p>
                <BlockMath math="\phi(n) = \sum_{I \subset [r]}(-1)^{|I|}\frac{n}{q_I} = n\prod_{i=1}^{r}\Bigl(1 - \frac{1}{p_i}\Bigr)" />
                <p>最後の等号は、右辺の積を展開したものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式は、素因数の種類だけで決まり、その指数にはよりません。具体的な数で計算してみます。</p>

            <ContentBox type="example" title={<span>Example 3.2-4 (<InlineMath math="\phi(360)" />)</span>}>
                <p><InlineMath math="360 = 2^3 \cdot 3^2 \cdot 5" /> なので、次のようになる。</p>
                <BlockMath math="\phi(360) = 360 \cdot \frac{1}{2} \cdot \frac{2}{3} \cdot \frac{4}{5} = 96" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">禁止された配置の数え上げ</h2>

            <p className="leading-relaxed">今度は、順列の中での並び方に制限をつけます。<InlineMath math="1, \ldots, n" /> を1列に並べるとき、「<InlineMath math="1" /> の直後に <InlineMath math="2" />」「<InlineMath math="2" /> の直後に <InlineMath math="3" />」…のように、連続する数がこの順で隣り合う並びを禁止します。悪い性質をいくつか同時にもつ並べ方は、隣り合う数を1つの塊にまとめれば数えられます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-3 (連続した並びを禁止した順列)">
                <p><InlineMath math="[n]" /> の順列 <InlineMath math="w_1 \cdots w_n" /> で、どの <InlineMath math="i \in [n-1]" /> についても <InlineMath math="i" /> の直後に <InlineMath math="i + 1" /> が来ないものの個数は、次で与えられる。</p>
                <BlockMath math="\sum_{k=0}^{n-1}(-1)^k\binom{n-1}{k}(n-k)!" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_i" /> を、<InlineMath math="i" /> の直後に <InlineMath math="i + 1" /> が来る順列の集合とする（<InlineMath math="i \in [n-1]" />）。<InlineMath math="I \subset [n-1]" />、<InlineMath math="|I| = k" /> とする。<InlineMath math="A_I" /> の順列では、<InlineMath math="i \in I" /> について <InlineMath math="i, i+1" /> が隣り合う。<InlineMath math="I" /> の連続する添字はつながって <InlineMath math="i, i+1, i+2, \ldots" /> の並びになるので、各並びを1つの塊とみると、塊と残りの数を合わせて <InlineMath math="n - k" /> 個のものを並べることになる。塊の中の順序は決まっているので、<InlineMath math="|A_I| = (n-k)!" /> である。篩の公式に代入すると主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">禁止する並びが互いに重なり合う場合も、つながった塊の個数を数えれば処理できました。小さな場合で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-5 (小さな場合)">
                <p><InlineMath math="n = 3" /> では <InlineMath math="6 - 2 \cdot 2 + 1 \cdot 1 = 3" /> で、実際 <InlineMath math="132, 213, 321" /> の3個である（<InlineMath math="123" />、<InlineMath math="231" />、<InlineMath math="312" /> はどれかの禁止された並びを含む）。<InlineMath math="n = 4" /> では次のとおりである。</p>
                <BlockMath math="24 - 3 \cdot 6 + 3 \cdot 2 - 1 \cdot 1 = 11" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-6 (全射の個数の別証明)">
                <p><InlineMath math="U" /> を <InlineMath math="[n]" /> から <InlineMath math="[k]" /> への写像全体、<InlineMath math="A_j" /> を値 <InlineMath math="j" /> をとらない写像の集合とする。全射とはどの <InlineMath math="A_j" /> にも属さない写像である。<InlineMath math="|J| = j" /> のとき、<InlineMath math="A_J" /> は <InlineMath math="[k] \setminus J" /> への写像全体なので <InlineMath math="|A_J| = (k-j)^n" /> である。篩の公式より、全射の個数は <InlineMath math="\displaystyle \sum_j(-1)^j\binom{k}{j}(k-j)^n" /> で、Theorem 1.1-2 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">包除原理の応用は、ここで扱ったもの以外にもたくさんあります。代表的な問題を1つ紹介します。</p>

            <ContentBox type="remark" title="ルーク多項式と夫婦の着席問題">
                <p>チェス盤の一部のマスを禁止し、互いに取り合わないように飛車（ルーク）を置く方法を数える道具に、ルーク多項式があります。完全順列は「対角線のマスを禁止した <InlineMath math="n \times n" /> の盤に <InlineMath math="n" /> 個のルークを置く方法」で、その特別な場合です。有名な応用に、<InlineMath math="n" /> 組の夫婦を円卓に男女交互に座らせ、どの夫婦も隣り合わないようにする方法を数える夫婦の着席問題（ménage problem）があり、19世紀にリュカが提起しました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、包除原理を、完全順列、<InlineMath math="\phi" /> 関数、禁止された並び、全射に応用しました。どの場合も、<InlineMath math="|A_I|" /> が <InlineMath math="I" /> の大きさだけで決まることが、和を簡単にしていました。次の節からは、包除原理の背後にある構造を取り出します。部分集合の包含関係を一般の「順序」に置き換えると、包除原理はメビウス反転という、より一般的な公式の特別な場合になります。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完全順列の個数は <InlineMath math="\displaystyle D_n = n!\sum_k(-1)^k/k!" /> で、漸化式 <InlineMath math="D_n = (n-1)(D_{n-1} + D_{n-2})" /> もみたす</li>
                    <li>オイラーの <InlineMath math="\phi" /> 関数は <InlineMath math="\displaystyle \phi(n) = n\prod(1 - 1/p)" /> で、素因数で割り切れる数を除いて得られる</li>
                    <li>禁止された隣り合いをもつ順列は、隣り合う数を塊にまとめて <InlineMath math="|A_I|" /> を求める</li>
                    <li>全射の個数の公式も、値をとらない写像を除く包除原理で得られる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
