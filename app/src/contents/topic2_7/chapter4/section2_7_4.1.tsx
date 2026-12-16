import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CongruenceDefinitionAndArithmetic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまで「<InlineMath math="4" /> で割って <InlineMath math="3" /> 余る」のような言い回しを何度も使ってきました（Proposition 3.4-1）。Chapter 4 では、余りに注目した計算を体系化する合同式を導入します。本節では合同を定義し、合同式どうしが等式と同じように足し算・引き算・掛け算できることを示します。ただし割り算には注意が必要です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合同の定義</h2>

            <p>
                時計の針は <InlineMath math="12" /> 時間で一周するので、<InlineMath math="15" /> 時と <InlineMath math="3" /> 時は同じ位置を指します。このように、ある数の倍数の差を無視して整数を同一視する考え方を定式化します。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (合同)">
                <p><InlineMath math="m" /> を正の整数とする。整数 <InlineMath math="a, b" /> について <InlineMath math="m \mid (a - b)" /> が成り立つとき、<InlineMath math="a" /> と <InlineMath math="b" /> は <InlineMath math="m" /> を<b>法として合同（congruent modulo <InlineMath math="m" />）</b>であるといい、</p>
                <BlockMath math="a \equiv b \pmod{m}" />
                <p className="mt-2">と書く。<InlineMath math="m" /> を<b>法（modulus）</b>といい、このような式を<b>合同式（congruence）</b>という。合同でないときは <InlineMath math="a \not\equiv b \pmod{m}" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (合同の判定)">
                <p>(1) <InlineMath math="17 - 5 = 12 = 6 \times 2" /> なので <InlineMath math="17 \equiv 5 \pmod{6}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="-3 - 9 = -12 = 6 \times (-2)" /> なので <InlineMath math="-3 \equiv 9 \pmod{6}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="20 - 3 = 17" /> は <InlineMath math="6" /> の倍数でないので <InlineMath math="20 \not\equiv 3 \pmod{6}" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="15 - 3 = 12" /> なので <InlineMath math="15 \equiv 3 \pmod{12}" /> である。時計の <InlineMath math="15" /> 時と <InlineMath math="3" /> 時が同じ位置を指すことは、この合同式で表される。</p>

            </ContentBox>

            <p>
                合同の定義は差が割り切れることでしたが、これは「同じ余りをもつ」ことと同じです。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (合同と余り)">
                <p><InlineMath math="m" /> を正の整数とする。<InlineMath math="a \equiv b \pmod{m}" /> であることと、<InlineMath math="a" /> と <InlineMath math="b" /> を <InlineMath math="m" /> で割った余りが等しいことは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>除法の原理（Theorem 1.3-1）により <InlineMath math="a = mq_1 + r_1" />、<InlineMath math="b = mq_2 + r_2" />（<InlineMath math="0 \leq r_1, r_2 < m" />）と書く。差をとると</p>
                <BlockMath math="a - b = m(q_1 - q_2) + (r_1 - r_2)" />
                <p className="mt-2">である。</p>
                <p className="mt-2"><InlineMath math="r_1 = r_2" /> なら <InlineMath math="a - b = m(q_1 - q_2)" /> なので <InlineMath math="m \mid (a - b)" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="m \mid (a - b)" /> なら、Proposition 1.1-2 より <InlineMath math="m \mid (a - b) - m(q_1 - q_2) = r_1 - r_2" /> である。<InlineMath math="|r_1 - r_2| < m" /> なので、<InlineMath math="r_1 - r_2 \neq 0" /> なら Proposition 1.1-3 に反する。よって <InlineMath math="r_1 = r_2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                負の数の余りは <InlineMath math="0" /> 以上にとるという約束（Example 1.3-1）を思い出して、例を確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-2 (余りによる判定)">
                <p><InlineMath math="-7 = 4 \times (-2) + 1" />、<InlineMath math="5 = 4 \times 1 + 1" /> なので、<InlineMath math="-7" /> と <InlineMath math="5" /> を <InlineMath math="4" /> で割った余りはともに <InlineMath math="1" /> である。Proposition 4.1-1 より <InlineMath math="-7 \equiv 5 \pmod{4}" /> であり、実際 <InlineMath math="-7 - 5 = -12 = 4 \times (-3)" /> である。</p>

            </ContentBox>

            <p>
                合同は、等号 <InlineMath math="=" /> と同じく、次の三つの基本性質をもちます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (合同の基本性質)">
                <p><InlineMath math="m" /> を正の整数とし、<InlineMath math="a, b, c" /> を整数とする。</p>
                <p className="mt-2">(1) 反射律：<InlineMath math="a \equiv a \pmod{m}" /> である。</p>
                <p className="mt-2">(2) 対称律：<InlineMath math="a \equiv b \pmod{m}" /> ならば <InlineMath math="b \equiv a \pmod{m}" /> である。</p>
                <p className="mt-2">(3) 推移律：<InlineMath math="a \equiv b \pmod{m}" /> かつ <InlineMath math="b \equiv c \pmod{m}" /> ならば <InlineMath math="a \equiv c \pmod{m}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="a - a = 0 = m \times 0" /> なので <InlineMath math="m \mid (a - a)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="m \mid (a - b)" /> なら、Proposition 1.1-2 より <InlineMath math="m \mid (-1)(a - b) = b - a" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="m \mid (a - b)" />、<InlineMath math="m \mid (b - c)" /> なら、Proposition 1.1-2 より <InlineMath math="m \mid (a - b) + (b - c) = a - c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この三つの性質をもつ関係を同値関係といいます（素朴集合論）。同値関係であることから、合同な数どうしを一つにまとめる §4.2 の剰余類の考え方が可能になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合同の演算規則</h2>

            <p>
                合同式の最大の利点は、等式と同じように計算できることです。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (合同式の加法・減法・乗法)">
                <p><InlineMath math="m" /> を正の整数とし、<InlineMath math="a \equiv a' \pmod{m}" />、<InlineMath math="b \equiv b' \pmod{m}" /> とする。このとき次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="a + b \equiv a' + b' \pmod{m}" />、<InlineMath math="a - b \equiv a' - b' \pmod{m}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="ab \equiv a'b' \pmod{m}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>仮定より <InlineMath math="m \mid (a - a')" />、<InlineMath math="m \mid (b - b')" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="(a + b) - (a' + b') = (a - a') + (b - b')" />、<InlineMath math="(a - b) - (a' - b') = (a - a') - (b - b')" /> であり、Proposition 1.1-2 よりどちらも <InlineMath math="m" /> で割り切れる。</p>
                <p className="mt-2">(2)</p>
                <BlockMath math="\begin{aligned} ab - a'b' &= ab - ab' + ab' - a'b' \\ &= a(b - b') + b'(a - a') \end{aligned}" />
                <p className="mt-2">であり、Proposition 1.1-2 より <InlineMath math="m" /> で割り切れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                掛け算をくり返し使えば、べき乗や多項式についても同じことが言えます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.1-1 (多項式とべき乗の合同)">
                <p><InlineMath math="a \equiv b \pmod{m}" /> ならば、整数係数の多項式 <InlineMath math="f(x)" /> について</p>
                <BlockMath math="f(a) \equiv f(b) \pmod{m}" />
                <p className="mt-2">が成り立つ。特に、すべての非負整数 <InlineMath math="n" /> について <InlineMath math="a^n \equiv b^n \pmod{m}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="a^n \equiv b^n" /> を <InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 0" /> のときは <InlineMath math="1 \equiv 1" /> である。<InlineMath math="a^{n-1} \equiv b^{n-1}" /> とすると、これと <InlineMath math="a \equiv b" /> に Theorem 4.1-1 (2) を使って <InlineMath math="a^n = a^{n-1} a \equiv b^{n-1} b = b^n" /> である。</p>
                <p className="mt-2"><InlineMath math="f(x) = c_k x^k + \cdots + c_1 x + c_0" /> とする。各 <InlineMath math="i" /> について <InlineMath math="c_i \equiv c_i" />（Proposition 4.1-2 (1)）と <InlineMath math="a^i \equiv b^i" /> から、Theorem 4.1-1 (2) より <InlineMath math="c_i a^i \equiv c_i b^i" /> である。これらを Theorem 4.1-1 (1) で足し合わせると <InlineMath math="f(a) \equiv f(b)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この系を使うと、巨大なべき乗の余りも簡単に求められます。
            </p>

            <ContentBox type="example" title="Example 4.1-3 (べき乗の余り)">
                <p><InlineMath math="13^{10}" /> を <InlineMath math="7" /> で割った余りを求める。<InlineMath math="13 - (-1) = 14 = 7 \times 2" /> なので <InlineMath math="13 \equiv -1 \pmod{7}" /> である。Corollary 4.1-1 より</p>
                <BlockMath math="13^{10} \equiv (-1)^{10} = 1 \pmod{7}" />
                <p className="mt-2">であり、余りは <InlineMath math="1" /> である。<InlineMath math="13^{10} = 137858491849" /> を実際に <InlineMath math="7" /> で割る必要はない。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.1-4 (<InlineMath math="9" /> の倍数の判定法)</span>}>
                <p><InlineMath math="10 \equiv 1 \pmod{9}" /> である。整数 <InlineMath math="n" /> を十進法で <InlineMath math="n = c_k 10^k + \cdots + c_1 10 + c_0" /> と書くと、<InlineMath math="n = f(10)" />、<InlineMath math="f(x) = c_k x^k + \cdots + c_0" /> なので、Corollary 4.1-1 より</p>
                <BlockMath math="n = f(10) \equiv f(1) = c_k + \cdots + c_1 + c_0 \pmod{9}" />
                <p className="mt-2">である。つまり整数とその各桁の和は <InlineMath math="9" /> を法として合同である。例えば <InlineMath math="123456789" /> の各桁の和は <InlineMath math="45 = 9 \times 5" /> なので、<InlineMath math="123456789" /> は <InlineMath math="9" /> で割り切れる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合同式の割り算</h2>

            <p>
                足し算・引き算・掛け算はできましたが、割り算は等式と同じようにはいきません。両辺を同じ数で割るときは、法も変える必要があります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-3 (合同式の割り算)">
                <p><InlineMath math="m" /> を正の整数、<InlineMath math="c" /> を <InlineMath math="0" /> でない整数とし、<InlineMath math="d = \gcd(c, m)" /> とする。<InlineMath math="ac \equiv bc \pmod{m}" /> ならば</p>
                <BlockMath math="a \equiv b \pmod{m/d}" />
                <p className="mt-2">である。特に <InlineMath math="\gcd(c, m) = 1" /> ならば <InlineMath math="a \equiv b \pmod{m}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>仮定より <InlineMath math="m \mid (a - b)c" /> なので、<InlineMath math="(a - b)c = mk" /> となる整数 <InlineMath math="k" /> がある。両辺を <InlineMath math="d" /> で割ると</p>
                <BlockMath math="(a - b)\frac{c}{d} = \frac{m}{d}k" />
                <p className="mt-2">であり、<InlineMath math="m/d \mid (a - b)(c/d)" /> である。Corollary 2.4-1 より <InlineMath math="m/d" /> と <InlineMath math="c/d" /> は互いに素なので、ユークリッドの補題（Proposition 2.4-1）より <InlineMath math="m/d \mid (a - b)" />、すなわち <InlineMath math="a \equiv b \pmod{m/d}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                法を変えずに割ってしまうと、誤った結論になることがあります。
            </p>

            <ContentBox type="example" title="Example 4.1-5 (割り算の注意)">
                <p><InlineMath math="6 \equiv 18 \pmod{12}" /> である（差が <InlineMath math="12" />）。これは <InlineMath math="1 \times 6 \equiv 3 \times 6" /> と書けるが、<InlineMath math="\gcd(6, 12) = 6" /> なので、Proposition 4.1-3 から得られるのは</p>
                <BlockMath math="1 \equiv 3 \pmod{2}" />
                <p className="mt-2">だけである。実際 <InlineMath math="1 \not\equiv 3 \pmod{12}" /> なので、法 <InlineMath math="12" /> のまま両辺を <InlineMath math="6" /> で割ることはできない。一方 <InlineMath math="\gcd(5, 12) = 1" /> なので、<InlineMath math="5a \equiv 5b \pmod{12}" /> からは <InlineMath math="a \equiv b \pmod{12}" /> が従う。</p>

            </ContentBox>

            <p>
                合同式は、今では当たり前のように使われる記法ですが、その導入は整数論の歴史の転換点でした。
            </p>

            <ContentBox type="remark" title="合同式の起源">
                <p>合同の記号 <InlineMath math="\equiv" /> は、ガウスが1801年、24歳のときに出版した『整数論研究（Disquisitiones Arithmeticae）』で導入しました。それまでは「<InlineMath math="m" /> で割って同じ余りを残す」といちいち言葉で書いていた議論が、等式とほとんど同じ感覚で計算できるようになり、整数論は飛躍的に見通しがよくなりました。等式との唯一の大きな違いが、本節で見た割り算の扱いです。<InlineMath math="\gcd(c, m) = 1" /> のときだけ「<InlineMath math="c" /> で割る」ことができるという事実は、§4.3 で逆元の存在条件として再び現れます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「合同の定義と計算規則」の内容を、次にまとめます。続く §4.2 では「剰余類と環構造」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="m \mid (a - b)" /> のとき <InlineMath math="a \equiv b \pmod{m}" /> と書き、これは <InlineMath math="a" /> と <InlineMath math="b" /> を <InlineMath math="m" /> で割った余りが等しいことと同値である（Proposition 4.1-1）。</li>
                    <li>合同は反射律・対称律・推移律をみたす（Proposition 4.1-2）。</li>
                    <li>合同式は足し算・引き算・掛け算・べき乗について等式と同様に扱える（Theorem 4.1-1、Corollary 4.1-1）。</li>
                    <li><InlineMath math="ac \equiv bc \pmod{m}" /> から得られるのは <InlineMath math="a \equiv b \pmod{m/\gcd(c, m)}" /> であり、法を変えずに割れるのは <InlineMath math="\gcd(c, m) = 1" /> のときに限る（Proposition 4.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
