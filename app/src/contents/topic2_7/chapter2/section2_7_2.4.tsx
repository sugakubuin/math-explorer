import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PropertiesOfCoprimeIntegers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                最大公約数が <InlineMath math="1" /> である二つの整数は、共通の約数を <InlineMath math="\pm 1" /> しかもたない「無関係な」整数です。本節では、この互いに素という関係がベズーの等式によって特徴づけられることを示し、そこから整数論で最も頻繁に使われる道具の一つ、ユークリッドの補題を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">互いに素の定義と特徴づけ</h2>

            <p>
                分数 <InlineMath math="8/15" /> はこれ以上約分できません。分子と分母が <InlineMath math="\pm 1" /> 以外の公約数をもたないからです。このような関係に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (互いに素)">
                <p>整数 <InlineMath math="a, b" /> が</p>
                <BlockMath math="\gcd(a, b) = 1" />
                <p>をみたすとき、<InlineMath math="a" /> と <InlineMath math="b" /> は<b>互いに素（coprime、relatively prime）</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (互いに素の判定)">
                <p>(1) <InlineMath math="8" /> の正の約数は <InlineMath math="1, 2, 4, 8" />、<InlineMath math="15" /> の正の約数は <InlineMath math="1, 3, 5, 15" /> で、共通するのは <InlineMath math="1" /> だけなので、<InlineMath math="8" /> と <InlineMath math="15" /> は互いに素である。</p>
                <p className="mt-2">(2) <InlineMath math="\gcd(12, 18) = 6" /> なので、<InlineMath math="12" /> と <InlineMath math="18" /> は互いに素でない。</p>
                <p className="mt-2">(3) 連続する整数 <InlineMath math="n" /> と <InlineMath math="n + 1" /> の公約数は <InlineMath math="\pm 1" /> に限られるので（Example 1.1-3）、<InlineMath math="\gcd(n, n + 1) = 1" /> であり、互いに素である。</p>

            </ContentBox>

            <p>
                ベズーの等式を <InlineMath math="\gcd(a, b) = 1" /> の場合に使うと、<InlineMath math="ax + by = 1" /> となる整数が存在します。実はこの逆も成り立ち、互いに素であることが方程式の言葉で特徴づけられます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (互いに素の特徴づけ)">
                <p>整数 <InlineMath math="a, b" /> が互いに素であるための必要十分条件は、</p>
                <BlockMath math="ax + by = 1" />
                <p className="mt-2">をみたす整数 <InlineMath math="x, y" /> が存在することである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：<InlineMath math="\gcd(a, b) = 1" /> なら、ベズーの等式（Theorem 2.1-1）より <InlineMath math="ax + by = 1" /> となる整数 <InlineMath math="x, y" /> がある。</p>
                <p className="mt-2">十分性：<InlineMath math="ax + by = 1" /> とする。<InlineMath math="a = b = 0" /> なら左辺は <InlineMath math="0" /> になるので、少なくとも一方は <InlineMath math="0" /> でなく、<InlineMath math="\gcd(a, b)" /> が定義される。<InlineMath math="c" /> を <InlineMath math="a, b" /> の正の公約数とすると、Proposition 1.1-2 より <InlineMath math="c \mid 1" /> なので <InlineMath math="c = 1" /> である。よって <InlineMath math="\gcd(a, b) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理の便利な点は、互いに素であることを確かめるのに、<InlineMath math="ax + by = 1" /> となる組を一つ見つければ十分なことです。
            </p>

            <ContentBox type="example" title="Example 2.4-2 (方程式による判定)">
                <p><InlineMath math="8 \times 2 + 15 \times (-1) = 16 - 15 = 1" /> なので、Theorem 2.4-1 より <InlineMath math="8" /> と <InlineMath math="15" /> は互いに素である。約数を列挙する必要はない。同様に、任意の整数 <InlineMath math="n" /> について <InlineMath math="(n + 1) \times 1 + n \times (-1) = 1" /> なので、<InlineMath math="n" /> と <InlineMath math="n + 1" /> は互いに素である。</p>

            </ContentBox>

            <p>
                既約分数を作るとき、分子と分母を最大公約数で割りました。その結果が本当に既約になることを、この定理で証明できます。
            </p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (最大公約数で割ると互いに素)">
                <p>少なくとも一方が <InlineMath math="0" /> でない整数 <InlineMath math="a, b" /> について <InlineMath math="d = \gcd(a, b)" /> とすると、<InlineMath math="a/d" /> と <InlineMath math="b/d" /> は互いに素である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ベズーの等式より <InlineMath math="ax + by = d" /> となる整数 <InlineMath math="x, y" /> がある。両辺を <InlineMath math="d" /> で割ると</p>
                <BlockMath math="\frac{a}{d}x + \frac{b}{d}y = 1" />
                <p className="mt-2">であり、<InlineMath math="a/d" />、<InlineMath math="b/d" /> は整数なので、Theorem 2.4-1 より互いに素である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                約分の例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.4-3 (既約分数への約分)">
                <p><InlineMath math="\gcd(84, 60) = 12" /> であり、<InlineMath math="84/12 = 7" />、<InlineMath math="60/12 = 5" /> である。<InlineMath math="7" /> と <InlineMath math="5" /> は互いに素なので、<InlineMath math="84/60 = 7/5" /> は既約分数である。ベズーの等式 <InlineMath math="84 \times (-2) + 60 \times 3 = 12" /> を <InlineMath math="12" /> で割ると <InlineMath math="7 \times (-2) + 5 \times 3 = 1" /> となり、証明の議論どおりになっている。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユークリッドの補題とその応用</h2>

            <p>
                互いに素の最も重要な帰結は、次の補題です。積を割り切る数が、一方の因数と互いに素なら、もう一方の因数を割り切ります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (ユークリッドの補題)">
                <p>整数 <InlineMath math="a, b, c" /> について、<InlineMath math="a \mid bc" /> かつ <InlineMath math="\gcd(a, b) = 1" /> ならば <InlineMath math="a \mid c" /> である。この主張を<b>ユークリッドの補題（Euclid's lemma）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.4-1 より <InlineMath math="ax + by = 1" /> となる整数 <InlineMath math="x, y" /> がある。両辺に <InlineMath math="c" /> を掛けると</p>
                <BlockMath math="c = acx + bcy" />
                <p className="mt-2">である。<InlineMath math="a \mid ac" /> と仮定 <InlineMath math="a \mid bc" /> から、Proposition 1.1-2 より <InlineMath math="a \mid (acx + bcy) = c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                仮定 <InlineMath math="\gcd(a, b) = 1" /> を外すと、結論は成り立たなくなります。
            </p>

            <ContentBox type="example" title="Example 2.4-4 (ユークリッドの補題と反例)">
                <p>(1) <InlineMath math="3 \times 14 = 42 = 7 \times 6" /> なので <InlineMath math="7 \mid 3 \times 14" /> であり、<InlineMath math="\gcd(7, 3) = 1" /> である。Proposition 2.4-1 より <InlineMath math="7 \mid 14" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="4 \times 9 = 36 = 6 \times 6" /> なので <InlineMath math="6 \mid 4 \times 9" /> であるが、<InlineMath math="6 \nmid 4" /> かつ <InlineMath math="6 \nmid 9" /> である。この場合 <InlineMath math="\gcd(6, 4) = 2" />、<InlineMath math="\gcd(6, 9) = 3" /> で、どちらの因数とも互いに素でないので補題は使えない。<InlineMath math="6" /> の因数 <InlineMath math="2" /> と <InlineMath math="3" /> が、<InlineMath math="4" /> と <InlineMath math="9" /> に分かれて吸収されている。</p>

            </ContentBox>

            <p>
                ユークリッドの補題から、互いに素に関する便利な性質がいくつか導かれます。まず、互いに素であることは積をとっても保たれます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (積との互いに素)">
                <p>整数 <InlineMath math="a, b, c" /> について、<InlineMath math="\gcd(a, b) = 1" /> かつ <InlineMath math="\gcd(a, c) = 1" /> ならば <InlineMath math="\gcd(a, bc) = 1" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.4-1 より <InlineMath math="ax_1 + by_1 = 1" />、<InlineMath math="ax_2 + cy_2 = 1" /> となる整数 <InlineMath math="x_1, y_1, x_2, y_2" /> がある。二つの式を掛けると</p>
                <BlockMath math="\begin{aligned} 1 &= (ax_1 + by_1)(ax_2 + cy_2) \\ &= a(ax_1x_2 + cx_1y_2 + bx_2y_1) + bc(y_1y_2) \end{aligned}" />
                <p className="mt-2">となる。括弧の中は整数なので、Theorem 2.4-1 より <InlineMath math="\gcd(a, bc) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                帰納法を使えば、<InlineMath math="a" /> が <InlineMath math="b_1, \ldots, b_n" /> のそれぞれと互いに素なら、積 <InlineMath math="b_1 \cdots b_n" /> とも互いに素であることがわかります。次の命題は、互いに素な約数の積がまた約数になることを述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-3 (互いに素な約数の積)">
                <p>整数 <InlineMath math="a, b, c" /> について、<InlineMath math="a \mid c" />、<InlineMath math="b \mid c" /> かつ <InlineMath math="\gcd(a, b) = 1" /> ならば <InlineMath math="ab \mid c" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \mid c" /> より <InlineMath math="c = ak" /> となる整数 <InlineMath math="k" /> がある。<InlineMath math="b \mid c = ak" /> かつ <InlineMath math="\gcd(b, a) = 1" /> なので、ユークリッドの補題（Proposition 2.4-1）より <InlineMath math="b \mid k" /> であり、<InlineMath math="k = bl" /> と書ける。すると <InlineMath math="c = abl" /> なので <InlineMath math="ab \mid c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題は倍数の判定法としてよく使われます。互いに素の仮定がないと成り立たないことも確かめておきます。
            </p>

            <ContentBox type="example" title="Example 2.4-5 (倍数の判定)">
                <p>(1) <InlineMath math="\gcd(4, 9) = 1" /> なので、Proposition 2.4-3 より「<InlineMath math="4 \mid n" /> かつ <InlineMath math="9 \mid n" /> ならば <InlineMath math="36 \mid n" />」である。例えば <InlineMath math="n = 180" /> は <InlineMath math="4" /> でも <InlineMath math="9" /> でも割り切れ、<InlineMath math="180 = 36 \times 5" /> である。</p>
                <p className="mt-2">(2) 仮定 <InlineMath math="\gcd(a, b) = 1" /> を外すと成り立たない。<InlineMath math="4 \mid 12" /> かつ <InlineMath math="6 \mid 12" /> だが、<InlineMath math="24 \nmid 12" /> である。この場合は <InlineMath math="\mathrm{lcm}(4, 6) = 12" /> が <InlineMath math="12" /> を割り切るだけで、積 <InlineMath math="24" /> は割り切らない。</p>

            </ContentBox>

            <p>
                互いに素という条件が、なぜこれほど役に立つのかを最後にまとめます。
            </p>

            <ContentBox type="remark" title="互いに素がもたらす分解">
                <p>互いに素な二つの整数は、共通の素因数をもたないので、それぞれの情報を独立に扱えます。Proposition 2.4-3 は「<InlineMath math="a" /> の倍数かつ <InlineMath math="b" /> の倍数」という二つの条件を「<InlineMath math="ab" /> の倍数」という一つの条件にまとめられることを述べており、これを合同式の言葉で一般化したのが中国剰余定理（Theorem 4.4-2）です。さらに中国剰余定理を経由して、オイラー関数の乗法性（Theorem 6.2-1）が導かれます。また Chapter 3 では、ユークリッドの補題を素数に適用して、素因数分解の一意性を証明します。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「互いに素な整数の性質」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第3章では「素数」を学びます。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\gcd(a, b) = 1" /> のとき <InlineMath math="a" /> と <InlineMath math="b" /> は互いに素であるといい、それは <InlineMath math="ax + by = 1" /> となる整数 <InlineMath math="x, y" /> が存在することと同値である（Theorem 2.4-1）。</li>
                    <li><InlineMath math="d = \gcd(a, b)" /> なら <InlineMath math="a/d" /> と <InlineMath math="b/d" /> は互いに素である（Corollary 2.4-1）。</li>
                    <li><InlineMath math="a \mid bc" /> かつ <InlineMath math="\gcd(a, b) = 1" /> ならば <InlineMath math="a \mid c" /> である（ユークリッドの補題、Proposition 2.4-1）。</li>
                    <li>互いに素であることは積で保たれ、互いに素な約数の積はまた約数になる（Proposition 2.4-2、Proposition 2.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
