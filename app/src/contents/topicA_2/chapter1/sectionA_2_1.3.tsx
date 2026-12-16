import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MultinomialCoefficients() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">二項係数 <InlineMath math="\binom{n}{k}" /> は、<InlineMath math="n" /> 個のものを「選ぶもの」と「選ばないもの」の2組に分ける方法の数でした。では、3組以上に分ける方法は何通りあるでしょうか。たとえば、10人を、4人の班、3人の班、3人の班（班には名前がついていて区別する）に分ける方法の数です。</p>

            <p className="leading-relaxed">この節では、その数を表す多項係数を定義し、同じ文字を含む語の並べ替えの個数として理解します。そして、<InlineMath math="(x_1 + \cdots + x_m)^n" /> を展開したときの係数が多項係数になるという多項定理を、二項定理と同じ方法で証明します。</p>

            <p className="leading-relaxed">多項係数は、母関数の計算や、確率の多項分布、第4章の着色の数え上げで使われます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項係数</h2>

            <p className="leading-relaxed">二項係数の公式 <InlineMath math="\binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}" /> では、分母に2組の大きさの階乗が並んでいます。組の数を増やすと、分母の階乗も増えます。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (多項係数)">
                <p>非負整数 <InlineMath math="k_1, \ldots, k_m" /> が <InlineMath math="k_1 + \cdots + k_m = n" /> をみたすとき、次の数を <b>多項係数（multinomial coefficient）</b>という。</p>
                <BlockMath math="\binom{n}{k_1, k_2, \ldots, k_m} = \frac{n!}{k_1!\,k_2!\cdots k_m!}" />
                <p><InlineMath math="m = 2" /> のときは <InlineMath math="\binom{n}{k_1, k_2} = \binom{n}{k_1}" /> で、二項係数に一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (MISSISSIPPI の並べ替え)">
                <p>MISSISSIPPI の11文字は、M が1個、I が4個、S が4個、P が2個である。これらを並べ替えてできる文字列の個数は、次の多項係数である（理由は Proposition 1.3-1 で示す）。</p>
                <BlockMath math="\binom{11}{1, 4, 4, 2} = \frac{11!}{1!\,4!\,4!\,2!} = 34650" />
            </ContentBox>

            <p className="leading-relaxed">この例のように、多項係数は「同じものを含む順列」の個数です。高校でも学んだこの事実を、二項係数の積として表すことで証明します。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (多項係数の意味)">
                <p><InlineMath math="k_1 + \cdots + k_m = n" /> とする。文字 <InlineMath math="1" /> を <InlineMath math="k_1" /> 個、文字 <InlineMath math="2" /> を <InlineMath math="k_2" /> 個、…、文字 <InlineMath math="m" /> を <InlineMath math="k_m" /> 個並べてできる長さ <InlineMath math="n" /> の語の個数は、次に等しい。</p>
                <BlockMath math="\binom{n}{k_1, \ldots, k_m} = \binom{n}{k_1}\binom{n - k_1}{k_2}\cdots\binom{k_m}{k_m}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>語は、文字 <InlineMath math="i" /> を置く位置の集合 <InlineMath math="P_i" /> の組 <InlineMath math="(P_1, \ldots, P_m)" /> で決まる。ここで <InlineMath math="P_1, \ldots, P_m" /> は互いに交わらず、和集合が <InlineMath math="[n]" /> で、<InlineMath math="|P_i| = k_i" /> である。まず <InlineMath math="P_1" /> を <InlineMath math="[n]" /> から <InlineMath math="\binom{n}{k_1}" /> 通りに選び、次に <InlineMath math="P_2" /> を残りの <InlineMath math="n - k_1" /> か所から <InlineMath math="\binom{n-k_1}{k_2}" /> 通りに選ぶ。これを続けると、積の法則より語の個数は右辺の積になる。</p>
                <p className="mt-2">右辺の各因子を階乗で書くと、分子と分母で <InlineMath math="(n - k_1)!" />、<InlineMath math="(n - k_1 - k_2)!" />、… が打ち消し合い、次のようになる。</p>
                <BlockMath math="\frac{n!}{k_1!\,(n-k_1)!}\cdot\frac{(n-k_1)!}{k_2!\,(n-k_1-k_2)!}\cdots = \frac{n!}{k_1!\cdots k_m!}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明から分かるように、多項係数は、<InlineMath math="[n]" /> を大きさ <InlineMath math="k_1, \ldots, k_m" /> の名前つきの組に分ける方法の数でもあります。冒頭の班分けの問題の答えは <InlineMath math="\binom{10}{4, 3, 3} = 4200" /> 通りです。</p>

            <ContentBox type="example" title="Example 1.3-2 (二項係数の積との一致)">
                <p><InlineMath math="n = 4" />、<InlineMath math="(k_1, k_2, k_3) = (2, 1, 1)" /> のとき、次のようになる。</p>
                <BlockMath math="\binom{4}{2}\binom{2}{1}\binom{1}{1} = 6 \cdot 2 \cdot 1 = 12 = \frac{4!}{2!\,1!\,1!}" />
                <p>実際、文字 <InlineMath math="a, a, b, c" /> の並べ替えは、<InlineMath math="b" /> と <InlineMath math="c" /> の位置の選び方 <InlineMath math="(4)_2 = 12" /> 通りである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項定理</h2>

            <p className="leading-relaxed">二項定理では、<InlineMath math="(x + y)^n" /> の展開の各項を、<InlineMath math="x" /> を選ぶ因子の集合に対応させました。項の数が増えても同じ考え方が使えます。<InlineMath math="(x_1 + \cdots + x_m)^n" /> の展開の各項は、各因子からどの文字を選んだかを記録した語に対応します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (多項定理)">
                <p><InlineMath math="n \ge 0" />、<InlineMath math="m \ge 1" /> とし、<InlineMath math="x_1, \ldots, x_m" /> は互いに掛け算の順序を交換できるとする。このとき、次が成り立つ。和は <InlineMath math="k_1 + \cdots + k_m = n" /> をみたす非負整数の組すべてにわたる。</p>
                <BlockMath math="(x_1 + \cdots + x_m)^n = \sum \binom{n}{k_1, \ldots, k_m} x_1^{k_1}\cdots x_m^{k_m}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺の <InlineMath math="n" /> 個の因子から1つずつ文字を選んで掛けた <InlineMath math="m^n" /> 個の項の和に展開する。<InlineMath math="j" /> 番目の因子から <InlineMath math="x_{w_j}" /> を選んだ項を、語 <InlineMath math="w_1 w_2 \cdots w_n" /> に対応させる。この項は、語に文字 <InlineMath math="i" /> が <InlineMath math="k_i" /> 個現れるとき <InlineMath math="x_1^{k_1}\cdots x_m^{k_m}" /> に等しい。Proposition 1.3-1 より、文字 <InlineMath math="i" /> を <InlineMath math="k_i" /> 個ずつ含む語は <InlineMath math="\binom{n}{k_1, \ldots, k_m}" /> 個あるので、これがこの単項式の係数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">多項定理を使うと、展開を全部書かずに特定の項の係数だけを求められます。係数を含む式でも、文字ごとに係数の冪を掛ければよいことに注意します。</p>

            <ContentBox type="example" title="Example 1.3-3 (係数の計算)">
                <p><InlineMath math="(x + y + z)^6" /> の <InlineMath math="x^2 y z^3" /> の係数は <InlineMath math="\binom{6}{2, 1, 3} = \dfrac{720}{2 \cdot 1 \cdot 6} = 60" /> である。</p>
                <p className="mt-2"><InlineMath math="(x + 2y - z)^4" /> の <InlineMath math="x y^2 z" /> の係数は、<InlineMath math="x_1 = x" />、<InlineMath math="x_2 = 2y" />、<InlineMath math="x_3 = -z" /> として多項定理を使えばよい。</p>
                <BlockMath math="\binom{4}{1, 2, 1}\cdot 1 \cdot 2^2 \cdot (-1) = 12 \cdot 4 \cdot (-1) = -48" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (多項係数の和)">
                <p>多項定理ですべての <InlineMath math="x_i" /> を <InlineMath math="1" /> とおくと、多項係数の和は <InlineMath math="m^n" /> である。<InlineMath math="m = n = 3" /> で確かめる。<InlineMath math="(k_1, k_2, k_3)" /> の並べ替えの種類は次の3つである。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="(3, 0, 0)" /> とその並べ替え3個：係数はどれも <InlineMath math="1" /></li>
                    <li><InlineMath math="(2, 1, 0)" /> とその並べ替え6個：係数はどれも <InlineMath math="3" /></li>
                    <li><InlineMath math="(1, 1, 1)" /> の1個：係数は <InlineMath math="6" /></li>
                </ul>
                <p>合計は <InlineMath math="3 + 18 + 6 = 27 = 3^3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">二項係数にはパスカルの漸化式がありました。多項係数にも、同じように「最初の文字で分類する」漸化式があります。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (多項係数の漸化式)">
                <p><InlineMath math="n \ge 1" />、<InlineMath math="k_1 + \cdots + k_m = n" /> とする。<InlineMath math="k_i - 1 < 0" /> となる項は <InlineMath math="0" /> とみなすと、次が成り立つ。</p>
                <BlockMath math="\binom{n}{k_1, \ldots, k_m} = \sum_{i=1}^{m}\binom{n-1}{k_1, \ldots, k_i - 1, \ldots, k_m}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺は、文字 <InlineMath math="j" /> を <InlineMath math="k_j" /> 個ずつ含む長さ <InlineMath math="n" /> の語の個数である（Proposition 1.3-1）。これらの語を、最初の文字 <InlineMath math="i" /> で分類する。最初の文字が <InlineMath math="i" /> の語は、残りの長さ <InlineMath math="n-1" /> の部分が、文字 <InlineMath math="i" /> を <InlineMath math="k_i - 1" /> 個、他の文字 <InlineMath math="j" /> を <InlineMath math="k_j" /> 個含む語であり、その個数が右辺の第 <InlineMath math="i" /> 項である。<InlineMath math="k_i = 0" /> なら最初の文字が <InlineMath math="i" /> の語はない。和の法則より等式が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">パスカルの漸化式と同じく、最初の文字で場合分けすれば証明できました。具体的な値で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-5 (漸化式の確認)">
                <p><InlineMath math="(k_1, k_2, k_3) = (2, 1, 1)" /> では、次のようになる。</p>
                <BlockMath math="\binom{3}{1,1,1} + \binom{3}{2,0,1} + \binom{3}{2,1,0} = 6 + 3 + 3 = 12" />
                <p>これは Example 1.3-2 の <InlineMath math="\binom{4}{2,1,1} = 12" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">多項係数は、数え上げだけでなく確率の計算にも現れます。</p>

            <ContentBox type="remark" title="確率の多項分布">
                <p>1回の試行で結果 <InlineMath math="i" /> が確率 <InlineMath math="q_i" /> で起こるとき（<InlineMath math="q_1 + \cdots + q_m = 1" />）、独立に <InlineMath math="n" /> 回くり返して結果 <InlineMath math="i" /> がちょうど <InlineMath math="k_i" /> 回起こる確率は、<InlineMath math="\binom{n}{k_1, \ldots, k_m}q_1^{k_1}\cdots q_m^{k_m}" /> です。これを多項分布といいます。多項定理より、これらの確率の総和は <InlineMath math="(q_1 + \cdots + q_m)^n = 1" /> になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、多項係数を「同じものを含む順列」の個数として理解し、多項定理と漸化式を、語を数えることで証明しました。二項係数で使った方法が、組の数を増やしてもそのまま通用することが分かります。次の節では、集合を名前のない組に分ける方法の数と、置換をサイクルに分ける方法の数を考えます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多項係数 <InlineMath math="n!/(k_1!\cdots k_m!)" /> は、文字 <InlineMath math="i" /> を <InlineMath math="k_i" /> 個ずつ含む語の個数である</li>
                    <li>多項定理により、<InlineMath math="(x_1 + \cdots + x_m)^n" /> の係数は多項係数である</li>
                    <li>多項係数は、最初の文字で分類する漸化式をみたす</li>
                </ul>
            </ContentBox>
        </section>
    );
}
