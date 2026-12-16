import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EulersTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §6.2 までで <InlineMath math="\phi(n)" /> を自由に計算できるようになりました。本節では、フェルマーの小定理を一般の法へ拡張したオイラーの定理 <InlineMath math="a^{\phi(m)} \equiv 1 \pmod{m}" /> を証明します。証明の考え方は、§5.1 のフェルマーの小定理の証明とまったく同じで、「<InlineMath math="1, \ldots, p - 1" />」の役割を、<InlineMath math="m" /> と互いに素な剰余類の代表が担います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラーの定理</h2>

            <p>
                フェルマーの小定理の証明では、<InlineMath math="1, 2, \ldots, p - 1" /> に <InlineMath math="a" /> を掛けると並べ替えになることを使いました。法 <InlineMath math="m" /> が合成数の場合、<InlineMath math="1, \ldots, m - 1" /> には <InlineMath math="m" /> と互いに素でない数が含まれるので、それらを除いて考えます。
            </p>

            <ContentBox type="definition" title="Definition 6.3-1 (既約剰余系)">
                <p><InlineMath math="m" /> を正の整数とする。<InlineMath math="m" /> と互いに素な剰余類のそれぞれから代表を一つずつ選んで得られる <InlineMath math="\phi(m)" /> 個の整数の集合を、<InlineMath math="m" /> を法とする<b>既約剰余系（reduced residue system）</b>という。言い換えると、どれも <InlineMath math="m" /> と互いに素で、どの二つも <InlineMath math="m" /> を法として合同でない <InlineMath math="\phi(m)" /> 個の整数の集合である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (既約剰余系の例)">
                <p><InlineMath math="m = 12" /> のとき <InlineMath math="\phi(12) = 4" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="\{1, 5, 7, 11\}" /> は既約剰余系である。<InlineMath math="1" /> 以上 <InlineMath math="12" /> 以下で <InlineMath math="12" /> と互いに素な数をすべて集めたものである。</p>
                <p className="mt-2">(2) <InlineMath math="\{1, -1, 5, -5\}" /> も既約剰余系である。<InlineMath math="-1 \equiv 11" />、<InlineMath math="-5 \equiv 7 \pmod{12}" /> なので、(1) の各剰余類から一つずつ選んでいる。</p>
                <p className="mt-2">(3) <InlineMath math="\{1, 5, 7, 13\}" /> は <InlineMath math="1 \equiv 13" /> なので既約剰余系ではない。</p>

            </ContentBox>

            <p>
                既約剰余系の各元に、<InlineMath math="m" /> と互いに素な数 <InlineMath math="a" /> を掛けると、再び既約剰余系が得られます。
            </p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (既約剰余系への掛け算)">
                <p><InlineMath math="\{r_1, r_2, \ldots, r_{\phi(m)}\}" /> を <InlineMath math="m" /> を法とする既約剰余系とし、<InlineMath math="\gcd(a, m) = 1" /> とする。このとき <InlineMath math="\{ar_1, ar_2, \ldots, ar_{\phi(m)}\}" /> も <InlineMath math="m" /> を法とする既約剰余系である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="ar_i" /> は <InlineMath math="m" /> と互いに素である。<InlineMath math="\gcd(a, m) = \gcd(r_i, m) = 1" /> なので、Proposition 2.4-2 より <InlineMath math="\gcd(ar_i, m) = 1" /> だからである。</p>
                <p className="mt-2"><InlineMath math="i \neq j" /> なら <InlineMath math="ar_i \not\equiv ar_j \pmod{m}" /> である。<InlineMath math="ar_i \equiv ar_j" /> なら、<InlineMath math="\gcd(a, m) = 1" /> と Proposition 4.1-3 より <InlineMath math="r_i \equiv r_j" /> となり、<InlineMath math="\{r_i\}" /> が既約剰余系であることに反するからである。</p>
                <p className="mt-2">よって <InlineMath math="ar_1, \ldots, ar_{\phi(m)}" /> は、<InlineMath math="m" /> と互いに素で互いに合同でない <InlineMath math="\phi(m)" /> 個の整数であり、既約剰余系である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この補題から、オイラーの定理が直ちに導かれます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (オイラーの定理)">
                <p><InlineMath math="m" /> を正の整数とし、<InlineMath math="\gcd(a, m) = 1" /> とする。このとき</p>
                <BlockMath math="a^{\phi(m)} \equiv 1 \pmod{m}" />
                <p className="mt-2">が成り立つ。この定理を<b>オイラーの定理（Euler's theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{r_1, \ldots, r_{\phi(m)}\}" /> を既約剰余系とする。Lemma 6.3-1 より <InlineMath math="\{ar_1, \ldots, ar_{\phi(m)}\}" /> も既約剰余系である。二つの既約剰余系は、<InlineMath math="m" /> と互いに素な <InlineMath math="\phi(m)" /> 個の剰余類のそれぞれから一つずつ選んだものなので、各 <InlineMath math="ar_i" /> はちょうど一つの <InlineMath math="r_j" /> と合同である。したがって、すべてを掛け合わせると Theorem 4.1-1 より</p>
                <BlockMath math="(ar_1)(ar_2) \cdots (ar_{\phi(m)}) \equiv r_1 r_2 \cdots r_{\phi(m)} \pmod{m}" />
                <p className="mt-2">すなわち <InlineMath math="a^{\phi(m)} R \equiv R \pmod{m}" /> である。ここで <InlineMath math="R = r_1 r_2 \cdots r_{\phi(m)}" /> である。各 <InlineMath math="r_i" /> は <InlineMath math="m" /> と互いに素なので、Proposition 2.4-2 をくり返し使うと <InlineMath math="\gcd(R, m) = 1" /> である。Proposition 4.1-3 で両辺を <InlineMath math="R" /> で割ると <InlineMath math="a^{\phi(m)} \equiv 1 \pmod{m}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="m = p" /> が素数のときは <InlineMath math="\phi(p) = p - 1" /> なので、オイラーの定理はフェルマーの小定理（Theorem 5.1-1 (1)）そのものになります。合成数の法で確かめてみます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-2 (<InlineMath math="m = 12" /> での確認)</span>}>
                <p><InlineMath math="\gcd(5, 12) = 1" />、<InlineMath math="\phi(12) = 4" /> である。<InlineMath math="5^4 = 625 = 12 \times 52 + 1" /> なので <InlineMath math="5^4 \equiv 1 \pmod{12}" /> であり、オイラーの定理が成り立つ。なお <InlineMath math="5^2 = 25 \equiv 1 \pmod{12}" /> なので、実際には <InlineMath math="\phi(12)" /> より小さい指数で <InlineMath math="1" /> に戻ることもある。<InlineMath math="\{1, 5, 7, 11\}" /> に <InlineMath math="5" /> を掛けると <InlineMath math="\{5, 25, 35, 55\} \equiv \{5, 1, 11, 7\} \pmod{12}" /> となり、Lemma 6.3-1 のとおり並べ替えになっている。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用例</h2>

            <p>
                オイラーの定理を使うと、合成数を法とするべき乗の余りも、指数を <InlineMath math="\phi(m)" /> で割った余りまで小さくして計算できます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-3 (<InlineMath math="2^{100} \bmod 35" />)</span>}>
                <p><InlineMath math="35 = 5 \times 7" /> なので <InlineMath math="\phi(35) = 4 \times 6 = 24" /> であり、<InlineMath math="\gcd(2, 35) = 1" /> である。<InlineMath math="100 = 24 \times 4 + 4" /> なので、オイラーの定理より</p>
                <BlockMath math="2^{100} = (2^{24})^4 \cdot 2^4 \equiv 1^4 \cdot 16 = 16 \pmod{35}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.3-4 (<InlineMath math="7^{222}" /> の下2桁)</span>}>
                <p>下2桁は <InlineMath math="100" /> で割った余りである。<InlineMath math="100 = 2^2 \times 5^2" /> なので <InlineMath math="\phi(100) = 100 \times \frac{1}{2} \times \frac{4}{5} = 40" /> であり、<InlineMath math="\gcd(7, 100) = 1" /> である。<InlineMath math="222 = 40 \times 5 + 22" /> なので <InlineMath math="7^{222} \equiv 7^{22} \pmod{100}" /> である。さらに <InlineMath math="7^2 = 49" />、<InlineMath math="7^4 = 2401 \equiv 1 \pmod{100}" /> なので</p>
                <BlockMath math="7^{22} = (7^4)^5 \cdot 7^2 \equiv 49 \pmod{100}" />
                <p className="mt-2">である。よって <InlineMath math="7^{222}" /> の下2桁は <InlineMath math="49" /> である。</p>

            </ContentBox>

            <p>
                §5.3 の RSA 暗号の正当性は、オイラーの定理を使って次のようにも示せます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (オイラーの定理による RSA 型の等式)">
                <p><InlineMath math="n" /> を <InlineMath math="2" /> 以上の整数とし、正の整数 <InlineMath math="e, d" /> が <InlineMath math="ed \equiv 1 \pmod{\phi(n)}" /> をみたすとする。<InlineMath math="\gcd(M, n) = 1" /> をみたすすべての整数 <InlineMath math="M" /> について</p>
                <BlockMath math="M^{ed} \equiv M \pmod{n}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="ed \geq 1" /> と <InlineMath math="ed \equiv 1 \pmod{\phi(n)}" /> から、<InlineMath math="ed = 1 + t\phi(n)" /> となる非負整数 <InlineMath math="t" /> がある。オイラーの定理（Theorem 6.3-1）より <InlineMath math="M^{\phi(n)} \equiv 1 \pmod{n}" /> なので</p>
                <BlockMath math="M^{ed} = M \cdot (M^{\phi(n)})^t \equiv M \cdot 1^t = M \pmod{n}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この系は <InlineMath math="n" /> が二つの素数の積でなくても使えますが、<InlineMath math="\gcd(M, n) = 1" /> という仮定が必要です。Theorem 5.3-1 は、<InlineMath math="n = pq" /> に限る代わりにこの仮定なしで成り立つことを示していました。オイラーの定理の背後には、より一般的な原理が潜んでいます。
            </p>

            <ContentBox type="remark" title="オイラーの定理と群論">
                <p><InlineMath math="(\mathbb{Z}/m\mathbb{Z})^\times" /> は掛け算について閉じており、各元が逆元をもちます。このような構造を群といい、元の個数 <InlineMath math="\phi(m)" /> をその群の位数といいます。群論には「有限群の元 <InlineMath math="g" /> について、<InlineMath math="g^k" /> が単位元となる最小の正の整数 <InlineMath math="k" />（元の位数）は群の位数を割り切る」というラグランジュの定理があり、オイラーの定理はその特別な場合です。Example 6.3-2 で <InlineMath math="5^2 \equiv 1" /> となったのは、<InlineMath math="\overline{5}" /> の位数が <InlineMath math="2" /> で、これが <InlineMath math="4" /> を割り切るからです。この一般論は群論で学びます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「オイラーの定理」の内容を、次にまとめます。続く §6.4 では「<InlineMath math="\phi" />の約数和公式と素因数分解への応用」に進みます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="m" /> と互いに素な剰余類から一つずつ代表を選んだ <InlineMath math="\phi(m)" /> 個の整数を既約剰余系といい、<InlineMath math="\gcd(a, m) = 1" /> なら <InlineMath math="a" /> を掛けても既約剰余系である（Lemma 6.3-1）。</li>
                    <li><InlineMath math="\gcd(a, m) = 1" /> ならば <InlineMath math="a^{\phi(m)} \equiv 1 \pmod{m}" /> である（オイラーの定理、Theorem 6.3-1）。<InlineMath math="m" /> が素数のときはフェルマーの小定理になる。</li>
                    <li>オイラーの定理により、べき乗の指数を <InlineMath math="\phi(m)" /> で割った余りまで小さくできる。</li>
                    <li><InlineMath math="ed \equiv 1 \pmod{\phi(n)}" /> かつ <InlineMath math="\gcd(M, n) = 1" /> なら <InlineMath math="M^{ed} \equiv M \pmod{n}" /> である（Corollary 6.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
