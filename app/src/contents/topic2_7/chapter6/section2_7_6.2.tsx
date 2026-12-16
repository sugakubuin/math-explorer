import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EulerPhiMultiplicativity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §6.1 で素数べきに対する <InlineMath math="\phi" /> の公式を得ました。一般の <InlineMath math="n" /> は素数べきの積に分解できるので（算術の基本定理）、積に対して <InlineMath math="\phi" /> がどう振る舞うかがわかれば、すべての <InlineMath math="n" /> について <InlineMath math="\phi(n)" /> を計算できます。本節では、互いに素な数の積について <InlineMath math="\phi(mn) = \phi(m)\phi(n)" /> が成り立つことを、中国剰余定理を使って証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">乗法性</h2>

            <p>
                整数論に現れる関数の多くは、互いに素な数の積に対して値が積になるという性質をもっています。この性質に名前をつけておきます。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (乗法的関数)">
                <p>正の整数を変数とする関数 <InlineMath math="f" /> が、<InlineMath math="f(1) = 1" /> をみたし、<InlineMath math="\gcd(m, n) = 1" /> である任意の正の整数 <InlineMath math="m, n" /> について</p>
                <BlockMath math="f(mn) = f(m)f(n)" />
                <p className="mt-2">をみたすとき、<InlineMath math="f" /> を<b>乗法的関数（multiplicative function）</b>という。互いに素という条件なしにすべての <InlineMath math="m, n" /> でこの等式が成り立つとき、<b>完全乗法的（completely multiplicative）</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (乗法的関数の例)">
                <p>(1) <InlineMath math="f(n) = n^2" /> は、すべての <InlineMath math="m, n" /> について <InlineMath math="(mn)^2 = m^2 n^2" /> なので完全乗法的である。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> の正の約数の個数を <InlineMath math="\tau(n)" /> と書く。Proposition 3.2-1 より <InlineMath math="\tau(12) = \tau(2^2 \cdot 3) = 3 \times 2 = 6" /> であり、<InlineMath math="\tau(4) = 3" />、<InlineMath math="\tau(3) = 2" /> なので <InlineMath math="\tau(12) = \tau(4)\tau(3)" /> が成り立つ。一方 <InlineMath math="\tau(4) = 3" />、<InlineMath math="\tau(2)^2 = 4" /> なので <InlineMath math="\tau(2 \cdot 2) \neq \tau(2)\tau(2)" /> であり、<InlineMath math="\tau" /> は完全乗法的ではない。</p>

            </ContentBox>

            <p>
                <InlineMath math="\phi" /> が乗法的であることを示すために、まず互いに素であることを積の因数ごとに調べられることを確かめます。
            </p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (積と互いに素であること)">
                <p><InlineMath math="m, n" /> を互いに素な正の整数とする。整数 <InlineMath math="a" /> について、<InlineMath math="\gcd(a, mn) = 1" /> であるための必要十分条件は、<InlineMath math="\gcd(a, m) = 1" /> かつ <InlineMath math="\gcd(a, n) = 1" /> であることである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gcd(a, m) = \gcd(a, n) = 1" /> なら、Proposition 2.4-2 より <InlineMath math="\gcd(a, mn) = 1" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="\gcd(a, mn) = 1" /> とする。<InlineMath math="c" /> を <InlineMath math="a" /> と <InlineMath math="m" /> の正の公約数とすると、<InlineMath math="c \mid m" /> と <InlineMath math="m \mid mn" /> から <InlineMath math="c \mid mn" /> なので、<InlineMath math="c" /> は <InlineMath math="a" /> と <InlineMath math="mn" /> の公約数であり、<InlineMath math="c = 1" /> である。よって <InlineMath math="\gcd(a, m) = 1" /> であり、同様に <InlineMath math="\gcd(a, n) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この補題では <InlineMath math="\gcd(m, n) = 1" /> を使っていませんが、次の定理の証明では、中国剰余定理を使うために本質的に必要になります。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 6.2-1 (<InlineMath math="\phi" /> の乗法性)</span>}>
                <p><InlineMath math="m, n" /> を互いに素な正の整数とすると</p>
                <BlockMath math="\phi(mn) = \phi(m)\phi(n)" />
                <p className="mt-2">が成り立つ。すなわち <InlineMath math="\phi" /> は乗法的関数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = 1" /> または <InlineMath math="n = 1" /> なら <InlineMath math="\phi(1) = 1" /> より明らかなので、<InlineMath math="m, n \geq 2" /> とする。</p>
                <p className="mt-2">まず、<InlineMath math="\phi(m)" /> は <InlineMath math="0 \leq a \leq m - 1" /> で <InlineMath math="\gcd(a, m) = 1" /> となる <InlineMath math="a" /> の個数とも等しいことに注意する。Definition 6.1-1 の範囲 <InlineMath math="1 \leq a \leq m" /> との違いは <InlineMath math="a = 0" /> と <InlineMath math="a = m" /> の入れ替えだけであり、<InlineMath math="\gcd(0, m) = \gcd(m, m) = m \neq 1" /> なので、どちらも数えられないからである。</p>
                <p className="mt-2">集合 <InlineMath math="A = \{0, 1, \ldots, mn - 1\}" /> と <InlineMath math="B = \{(r, s) \mid 0 \leq r \leq m - 1,\ 0 \leq s \leq n - 1\}" /> を考え、<InlineMath math="x \in A" /> に、<InlineMath math="x" /> を <InlineMath math="m" /> で割った余り <InlineMath math="r" /> と <InlineMath math="n" /> で割った余り <InlineMath math="s" /> の組 <InlineMath math="(r, s) \in B" /> を対応させる。中国剰余定理（Theorem 4.4-2）より、任意の <InlineMath math="(r, s) \in B" /> に対し <InlineMath math="x \equiv r \pmod{m}" />、<InlineMath math="x \equiv s \pmod{n}" /> をみたす <InlineMath math="x" /> が <InlineMath math="mn" /> を法としてただ一つ存在するので、この対応は <InlineMath math="A" /> から <InlineMath math="B" /> への一対一対応である。</p>
                <p className="mt-2"><InlineMath math="x" /> と <InlineMath math="(r, s)" /> が対応しているとき、<InlineMath math="x = mq + r" /> なので Lemma 1.3-1 より <InlineMath math="\gcd(x, m) = \gcd(m, r) = \gcd(r, m)" /> であり、同様に <InlineMath math="\gcd(x, n) = \gcd(s, n)" /> である。Lemma 6.2-1 と合わせると</p>
                <BlockMath math="\gcd(x, mn) = 1 \iff \gcd(r, m) = 1 \text{ かつ } \gcd(s, n) = 1" />
                <p className="mt-2">である。左辺をみたす <InlineMath math="x \in A" /> の個数は <InlineMath math="\phi(mn)" /> であり、右辺をみたす <InlineMath math="(r, s) \in B" /> の個数は、<InlineMath math="r" /> の選び方 <InlineMath math="\phi(m)" /> 通りと <InlineMath math="s" /> の選び方 <InlineMath math="\phi(n)" /> 通りの積である。一対一対応で個数は変わらないので、<InlineMath math="\phi(mn) = \phi(m)\phi(n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明の対応を、小さな例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (乗法性の確認と反例)">
                <p>(1) <InlineMath math="1, \ldots, 15" /> のうち <InlineMath math="15" /> と互いに素なのは <InlineMath math="1, 2, 4, 7, 8, 11, 13, 14" /> の <InlineMath math="8" /> 個なので <InlineMath math="\phi(15) = 8" /> である。一方 <InlineMath math="\phi(3) = 2" />、<InlineMath math="\phi(5) = 4" /> なので <InlineMath math="\phi(15) = \phi(3)\phi(5)" /> が成り立つ。例えば <InlineMath math="x = 7" /> は <InlineMath math="(7 \bmod 3, 7 \bmod 5) = (1, 2)" /> に対応し、<InlineMath math="1" /> も <InlineMath math="2" /> もそれぞれ <InlineMath math="3" />、<InlineMath math="5" /> と互いに素である。</p>
                <p className="mt-2">(2) 互いに素でない場合は成り立たない。<InlineMath math="\phi(4) = 2" />（<InlineMath math="1, 3" />）だが、<InlineMath math="\phi(2)\phi(2) = 1 \times 1 = 1" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の <InlineMath math="n" /> に対する公式</h2>

            <p>
                乗法性と素数べきの公式を組み合わせると、素因数分解から <InlineMath math="\phi(n)" /> を計算する公式が得られます。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 6.2-1 (<InlineMath math="\phi" /> の一般公式)</span>}>
                <p><InlineMath math="n \geq 2" /> の素因数分解を <InlineMath math="n = p_1^{e_1} p_2^{e_2} \cdots p_k^{e_k}" />（<InlineMath math="p_i" /> は相異なる素数）とすると</p>
                <BlockMath math="\phi(n) = \prod_{i=1}^{k} p_i^{e_i - 1}(p_i - 1) = n \prod_{i=1}^{k} \left(1 - \frac{1}{p_i}\right)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>相異なる素数のべき <InlineMath math="p_1^{e_1}, \ldots, p_k^{e_k}" /> はどの二つも互いに素なので、Proposition 2.4-2 をくり返し使うと、<InlineMath math="p_1^{e_1} \cdots p_{j-1}^{e_{j-1}}" /> と <InlineMath math="p_j^{e_j}" /> は互いに素である。Theorem 6.2-1 を <InlineMath math="k - 1" /> 回使うと</p>
                <BlockMath math="\phi(n) = \phi(p_1^{e_1}) \phi(p_2^{e_2}) \cdots \phi(p_k^{e_k})" />
                <p className="mt-2">であり、Theorem 6.1-1 を代入すると一つ目の等式を得る。さらに <InlineMath math="p_i^{e_i - 1}(p_i - 1) = p_i^{e_i}(1 - 1/p_i)" /> であり、<InlineMath math="\prod p_i^{e_i} = n" /> なので二つ目の等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                二つ目の形は、「<InlineMath math="n" /> から各素因数 <InlineMath math="p" /> の倍数の割合 <InlineMath math="1/p" /> を順に取り除く」と読めます。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-3 (<InlineMath math="\phi(360)" /> の計算)</span>}>
                <p><InlineMath math="360 = 2^3 \times 3^2 \times 5" /> なので</p>
                <BlockMath math="\begin{aligned} \phi(360) &= 360 \times \left(1 - \frac{1}{2}\right)\left(1 - \frac{1}{3}\right)\left(1 - \frac{1}{5}\right) \\ &= 360 \times \frac{1}{2} \times \frac{2}{3} \times \frac{4}{5} = 96 \end{aligned}" />
                <p className="mt-2">である。一つ目の形でも <InlineMath math="2^2 \times 1 \times 3 \times 2 \times 1 \times 4 = 96" /> となり一致する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.2-4 (二つの素数の積)">
                <p><InlineMath math="p, q" /> を異なる素数とすると、Corollary 6.2-1 より</p>
                <BlockMath math="\phi(pq) = (p - 1)(q - 1)" />
                <p className="mt-2">である。例えば <InlineMath math="\phi(143) = \phi(11 \times 13) = 10 \times 12 = 120" /> であり、§5.3 の RSA 暗号の例（Example 5.3-1）に現れた数 <InlineMath math="(p - 1)(q - 1) = 120" /> はちょうど <InlineMath math="\phi(n)" /> だったことがわかる。</p>

            </ContentBox>

            <p>
                RSA 暗号の文脈では、<InlineMath math="\phi(n)" /> を計算できるかどうかが安全性に直結します。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="\phi" /> の計算と素因数分解</span>}>
                <p>Corollary 6.2-1 を使えば、素因数分解がわかっている <InlineMath math="n" /> の <InlineMath math="\phi(n)" /> はすぐに計算できます。逆に、素因数分解を知らずに <InlineMath math="\phi(n)" /> を求める効率的な方法は知られていません。特に RSA 暗号の <InlineMath math="n = pq" /> については、<InlineMath math="\phi(n)" /> を知ることと <InlineMath math="n" /> を素因数分解することは同じくらい難しいのです。実際、<InlineMath math="\phi(n) = (p - 1)(q - 1) = n - (p + q) + 1" /> なので、<InlineMath math="n" /> と <InlineMath math="\phi(n)" /> がわかれば <InlineMath math="p + q = n - \phi(n) + 1" /> と <InlineMath math="pq = n" /> がわかり、<InlineMath math="p" /> と <InlineMath math="q" /> は2次方程式 <InlineMath math="X^2 - (p + q)X + n = 0" /> の解として求まってしまいます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「<InlineMath math="\phi" />の乗法性」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「オイラーの定理」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\gcd(m, n) = 1" /> のとき <InlineMath math="f(mn) = f(m)f(n)" /> をみたす関数を乗法的関数という。</li>
                    <li><InlineMath math="m, n" /> が互いに素なら <InlineMath math="\phi(mn) = \phi(m)\phi(n)" /> である（Theorem 6.2-1）。証明は中国剰余定理による一対一対応による。</li>
                    <li><InlineMath math="n = \prod p_i^{e_i}" /> なら <InlineMath math="\phi(n) = \prod p_i^{e_i - 1}(p_i - 1) = n\prod(1 - 1/p_i)" /> である（Corollary 6.2-1）。</li>
                    <li>異なる素数 <InlineMath math="p, q" /> について <InlineMath math="\phi(pq) = (p - 1)(q - 1)" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
