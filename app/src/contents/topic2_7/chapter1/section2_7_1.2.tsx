import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GCDandLCM() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.1 で整除を定義したので、二つの整数に共通する約数と倍数を考えます。本節では最大公約数と最小公倍数を定義し、両者の積がもとの二数の積に等しいという関係を証明します。最大公約数の効率的な計算法は §1.3 のユークリッドの互除法で扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大公約数</h2>

            <p>
                分数 <InlineMath math="36/48" /> を約分するときには、分子と分母を共通の約数で割ります。できるだけ大きな共通の約数で割れば、一度で既約分数になります。この「できるだけ大きな共通の約数」を定式化します。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (最大公約数)">
                <p>整数 <InlineMath math="a, b" /> の両方を割り切る整数を、<InlineMath math="a, b" /> の<b>公約数（common divisor）</b>という。<InlineMath math="a, b" /> の少なくとも一方が <InlineMath math="0" /> でないとき、公約数のうち最大のものを<b>最大公約数（greatest common divisor, GCD）</b>といい、<InlineMath math="\gcd(a, b)" /> または <InlineMath math="(a, b)" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (最大公約数の計算)">
                <p>(1) <InlineMath math="48" /> の正の約数は <InlineMath math="1, 2, 3, 4, 6, 8, 12, 16, 24, 48" />、<InlineMath math="36" /> の正の約数は <InlineMath math="1, 2, 3, 4, 6, 9, 12, 18, 36" /> である。共通するものは <InlineMath math="1, 2, 3, 4, 6, 12" /> で、その最大値は <InlineMath math="12" /> である。よって <InlineMath math="\gcd(48, 36) = 12" /> であり、<InlineMath math="36/48 = 3/4" /> と約分できる。</p>
                <p className="mt-2">(2) <InlineMath math="-8" /> の正の約数は <InlineMath math="1, 2, 4, 8" />、<InlineMath math="12" /> の正の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> なので <InlineMath math="\gcd(-8, 12) = 4" /> である。</p>
                <p className="mt-2">(3) すべての整数は <InlineMath math="0" /> を割り切るので、<InlineMath math="7" /> と <InlineMath math="0" /> の公約数は <InlineMath math="7" /> の約数全体であり、<InlineMath math="\gcd(7, 0) = 7" /> である。</p>

            </ContentBox>

            <p>
                公約数は <InlineMath math="1" /> を含むので空でなく、<InlineMath math="0" /> でない方の数の絶対値以下です（Proposition 1.1-3）。したがって最大のものが必ず存在し、最大公約数は正の整数になります。例で見た計算の規則を、命題としてまとめておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (最大公約数の基本性質)">
                <p>少なくとも一方が <InlineMath math="0" /> でない整数 <InlineMath math="a, b" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\gcd(a, b) = \gcd(b, a) = \gcd(|a|, |b|)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="a \neq 0" /> ならば <InlineMath math="\gcd(a, 0) = |a|" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 公約数の定義は <InlineMath math="a" /> と <InlineMath math="b" /> について対称なので <InlineMath math="\gcd(a, b) = \gcd(b, a)" /> である。また <InlineMath math="c \mid a" /> と <InlineMath math="c \mid (-a)" /> は同値である（<InlineMath math="a = kc" /> と <InlineMath math="-a = (-k)c" />）。したがって <InlineMath math="a, b" /> の公約数と <InlineMath math="|a|, |b|" /> の公約数は一致し、最大値も等しい。</p>
                <p className="mt-2">(2) すべての整数は <InlineMath math="0" /> を割り切るので（Example 1.1-1）、<InlineMath math="a" /> と <InlineMath math="0" /> の公約数は <InlineMath math="a" /> の約数全体である。Proposition 1.1-3 より <InlineMath math="a" /> の約数は <InlineMath math="|a|" /> 以下であり、<InlineMath math="|a|" /> 自身は <InlineMath math="a" /> の約数なので、最大のものは <InlineMath math="|a|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題により、最大公約数を求めるときは <InlineMath math="a, b \geq 0" /> と仮定して構いません。以後もしばしばそのように扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小公倍数</h2>

            <p>
                最大公約数と対になるのが最小公倍数です。分数の足し算で通分するときの共通の分母として、なじみがあるでしょう。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (最小公倍数)">
                <p>整数 <InlineMath math="a, b" /> の両方の倍数である整数を、<InlineMath math="a, b" /> の<b>公倍数（common multiple）</b>という。<InlineMath math="a, b" /> がともに <InlineMath math="0" /> でないとき、正の公倍数のうち最小のものを<b>最小公倍数（least common multiple, LCM）</b>といい、<InlineMath math="\mathrm{lcm}(a, b)" /> または <InlineMath math="[a, b]" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (最小公倍数の計算)">
                <p><InlineMath math="12" /> の正の倍数は <InlineMath math="12, 24, 36, 48, \ldots" />、<InlineMath math="18" /> の正の倍数は <InlineMath math="18, 36, 54, \ldots" /> である。共通する最小のものは <InlineMath math="36" /> なので <InlineMath math="\mathrm{lcm}(12, 18) = 36" /> である。分数の計算では</p>
                <BlockMath math="\frac{1}{12} + \frac{1}{18} = \frac{3}{36} + \frac{2}{36} = \frac{5}{36}" />
                <p className="mt-2">のように通分に使う。</p>

            </ContentBox>

            <p>
                <InlineMath math="|ab|" /> は正の公倍数なので、正の公倍数の集合は空でなく、最小値が存在します。最小公倍数には、「すべての公倍数を割り切る」という性質があります。この証明には §1.3 で証明する除法の原理（Theorem 1.3-1）を使います。除法の原理は「余りのある割り算がただ一通りにできる」という高校数学でおなじみの事実で、循環論法にはなりません。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (公倍数は最小公倍数の倍数)">
                <p><InlineMath math="0" /> でない整数 <InlineMath math="a, b" /> について <InlineMath math="L = \mathrm{lcm}(a, b)" /> とする。<InlineMath math="M" /> が <InlineMath math="a, b" /> の公倍数ならば <InlineMath math="L \mid M" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>除法の原理（Theorem 1.3-1）により <InlineMath math="M = Lq + r" />、<InlineMath math="0 \leq r < L" /> となる整数 <InlineMath math="q, r" /> がある。<InlineMath math="a \mid M" /> かつ <InlineMath math="a \mid L" /> なので、Proposition 1.1-2 より <InlineMath math="a \mid (M - qL) = r" /> である。同様に <InlineMath math="b \mid r" /> なので、<InlineMath math="r" /> は <InlineMath math="a, b" /> の公倍数である。</p>
                <p className="mt-2">もし <InlineMath math="r > 0" /> なら、<InlineMath math="r" /> は <InlineMath math="L" /> より小さい正の公倍数となり、<InlineMath math="L" /> の最小性に反する。したがって <InlineMath math="r = 0" /> であり、<InlineMath math="M = Lq" />、すなわち <InlineMath math="L \mid M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、最大公約数と最小公倍数を結ぶ次の美しい関係が証明できます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (最大公約数と最小公倍数の関係)">
                <p>正の整数 <InlineMath math="a, b" /> について</p>
                <BlockMath math="\gcd(a, b) \cdot \mathrm{lcm}(a, b) = ab" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \gcd(a, b)" />、<InlineMath math="L = \mathrm{lcm}(a, b)" /> とおく。</p>
                <p className="mt-2">まず <InlineMath math="g" /> を定める。<InlineMath math="ab" /> は <InlineMath math="a, b" /> の公倍数なので、Proposition 1.2-2 より <InlineMath math="L \mid ab" /> であり、<InlineMath math="g = ab/L" /> は正の整数である。</p>
                <p className="mt-2">次に <InlineMath math="g \leq d" /> を示す。<InlineMath math="L" /> は <InlineMath math="b" /> の倍数なので <InlineMath math="L = bs" /> となる整数 <InlineMath math="s" /> があり、<InlineMath math="a = gL/b = gs" /> である。よって <InlineMath math="g \mid a" /> である。同様に <InlineMath math="L = at" /> と書くと <InlineMath math="b = gt" /> なので <InlineMath math="g \mid b" /> である。<InlineMath math="g" /> は <InlineMath math="a, b" /> の正の公約数なので <InlineMath math="g \leq d" /> である。</p>
                <p className="mt-2">最後に <InlineMath math="d \leq g" /> を示す。<InlineMath math="d \mid a" />、<InlineMath math="d \mid b" /> なので</p>
                <BlockMath math="\frac{ab}{d} = a \cdot \frac{b}{d} = b \cdot \frac{a}{d}" />
                <p className="mt-2">は <InlineMath math="a" /> の倍数でも <InlineMath math="b" /> の倍数でもある。Proposition 1.2-2 より <InlineMath math="L \mid ab/d" /> なので、Proposition 1.1-3 より <InlineMath math="L \leq ab/d" />、すなわち <InlineMath math="d \leq ab/L = g" /> である。</p>
                <p className="mt-2">以上より <InlineMath math="d = g = ab/L" /> であり、<InlineMath math="dL = ab" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                最大公約数がわかれば、この定理から最小公倍数は割り算一回で求まります。例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.2-3 (関係式の確認)">
                <p><InlineMath math="a = 12" />、<InlineMath math="b = 18" /> とする。Example 1.2-2 より <InlineMath math="\mathrm{lcm}(12, 18) = 36" /> であり、<InlineMath math="12" /> と <InlineMath math="18" /> の正の公約数 <InlineMath math="1, 2, 3, 6" /> の最大値から <InlineMath math="\gcd(12, 18) = 6" /> である。</p>
                <BlockMath math="6 \times 36 = 216 = 12 \times 18" />
                <p className="mt-2">となり、Theorem 1.2-1 が成り立つ。逆に <InlineMath math="\gcd(12, 18) = 6" /> だけがわかっていれば、<InlineMath math="\mathrm{lcm}(12, 18) = 216/6 = 36" /> と計算できる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3個以上の整数の最大公約数</h2>

            <p>
                最大公約数と最小公倍数は、3個以上の整数に対しても同じように定義できます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-3 (3個以上の整数の最大公約数と最小公倍数)">
                <p><InlineMath math="0" /> でない整数 <InlineMath math="a_1, \ldots, a_n" /> のすべてを割り切る整数のうち最大のものを<b>最大公約数</b>といい、<InlineMath math="\gcd(a_1, \ldots, a_n)" /> と書く。<InlineMath math="a_1, \ldots, a_n" /> のすべての倍数である正の整数のうち最小のものを<b>最小公倍数</b>といい、<InlineMath math="\mathrm{lcm}(a_1, \ldots, a_n)" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (3個の整数の場合)">
                <p>(1) <InlineMath math="12, 18, 30" /> の正の公約数は、<InlineMath math="\gcd(12, 18) = 6" /> の約数 <InlineMath math="1, 2, 3, 6" /> のうち <InlineMath math="30" /> を割り切るものなので <InlineMath math="1, 2, 3, 6" /> であり、<InlineMath math="\gcd(12, 18, 30) = 6" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="4, 6, 10" /> の正の公倍数を小さい順に探すと、<InlineMath math="4" /> と <InlineMath math="6" /> の公倍数 <InlineMath math="12, 24, 36, 48, 60, \ldots" /> のうち <InlineMath math="10" /> で割り切れる最初のものは <InlineMath math="60" /> なので、<InlineMath math="\mathrm{lcm}(4, 6, 10) = 60" /> である。</p>

            </ContentBox>

            <p>
                (1) の計算では、まず二つの最大公約数をとり、次に三つ目の数との最大公約数をとりました。このような順番の計算が正しいことは、Chapter 2 でベズーの等式を使って証明します（Proposition 2.1-2）。3個以上の場合には、もう一つ注意すべき点があります。
            </p>

            <ContentBox type="remark" title="全体の最大公約数と2つずつの最大公約数">
                <p><InlineMath math="\gcd(6, 10, 15) = 1" /> ですが、<InlineMath math="\gcd(6, 10) = 2" />、<InlineMath math="\gcd(6, 15) = 3" />、<InlineMath math="\gcd(10, 15) = 5" /> であり、どの二つをとっても最大公約数は <InlineMath math="1" /> ではありません。全体の最大公約数が <InlineMath math="1" /> であることと、どの二つの最大公約数も <InlineMath math="1" /> であることは別の条件です。後者は「2つずつ互いに素」と呼ばれ、中国剰余定理（Theorem 4.4-2）の仮定として現れます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「最大公約数の定義と性質」を学びました。大切な点を次に整理します。続く §1.3 では「ユークリッドの互除法」に進みます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>公約数のうち最大のものを最大公約数 <InlineMath math="\gcd(a, b)" />、正の公倍数のうち最小のものを最小公倍数 <InlineMath math="\mathrm{lcm}(a, b)" /> という。</li>
                    <li>すべての公倍数は最小公倍数の倍数である（Proposition 1.2-2）。</li>
                    <li>正の整数 <InlineMath math="a, b" /> について <InlineMath math="\gcd(a, b) \cdot \mathrm{lcm}(a, b) = ab" /> が成り立つ（Theorem 1.2-1）。</li>
                    <li>3個以上の整数でも最大公約数と最小公倍数を定義でき、全体の最大公約数が <InlineMath math="1" /> でも2つずつ互いに素とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
