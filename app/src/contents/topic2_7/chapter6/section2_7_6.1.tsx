import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function EulerPhiDefinitionAndFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                フェルマーの小定理は法が素数の場合の定理でした。Chapter 6 では、これを一般の法へ拡張します。その鍵になるのが、<InlineMath math="n" /> と互いに素な数がいくつあるかを数える関数、オイラー関数 <InlineMath math="\phi(n)" /> です。本節では <InlineMath math="\phi(n)" /> を定義し、可逆元の個数との関係と、素数べきに対する公式を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー関数</h2>

            <p>
                §4.3 で、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の元が逆元をもつのは代表が <InlineMath math="n" /> と互いに素なときだと学びました。可逆元がいくつあるかは、<InlineMath math="n" /> と互いに素な数を数えればわかります。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (オイラー関数)">
                <p>正の整数 <InlineMath math="n" /> に対し、<InlineMath math="1 \leq k \leq n" /> かつ <InlineMath math="\gcd(k, n) = 1" /> をみたす整数 <InlineMath math="k" /> の個数を <InlineMath math="\phi(n)" /> と書く。<InlineMath math="\phi" /> を<b>オイラー関数（Euler's totient function）</b>または<b>オイラーの <InlineMath math="\phi" /> 関数</b>という。<InlineMath math="\phi(n)" /> は <InlineMath math="\varphi(n)" /> とも書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (列挙による計算)">
                <p>(1) <InlineMath math="\gcd(1, 1) = 1" /> なので <InlineMath math="\phi(1) = 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="1, \ldots, 6" /> のうち <InlineMath math="6" /> と互いに素なのは <InlineMath math="1, 5" /> なので <InlineMath math="\phi(6) = 2" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="7" /> は素数なので、<InlineMath math="1, \ldots, 6" /> はすべて <InlineMath math="7" /> と互いに素であり、<InlineMath math="\gcd(7, 7) = 7" /> なので <InlineMath math="\phi(7) = 6" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="1, \ldots, 12" /> のうち <InlineMath math="12" /> と互いに素なのは <InlineMath math="1, 5, 7, 11" /> なので <InlineMath math="\phi(12) = 4" /> である。</p>

            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<><InlineMath math="\phi(12)" />。12 と互いに素な剰余は、<InlineMath math="1,5,7,11" /> の <InlineMath math="4" /> 個である。</>}>
                <Fig6_1_1 />
            </Figure>

            <p>
                例の (3) のように、素数 <InlineMath math="p" /> については <InlineMath math="\phi(p) = p - 1" /> です。この関数と §4.3 の可逆元との関係、そして素数の特徴づけを命題にまとめます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 6.1-1 (<InlineMath math="\phi" /> と可逆元)</span>}>
                <p>正の整数 <InlineMath math="n \geq 2" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\phi(n)" /> は可逆元の個数 <InlineMath math="|(\mathbb{Z}/n\mathbb{Z})^\times|" /> に等しい。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> が素数であるための必要十分条件は <InlineMath math="\phi(n) = n - 1" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\{1, 2, \ldots, n\}" /> は <InlineMath math="n" /> を法とする完全剰余系であり（<InlineMath math="n \equiv 0" />）、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の各元はちょうど一つの代表をこの中にもつ。Theorem 4.3-1 より <InlineMath math="\overline{k}" /> が可逆元であることは <InlineMath math="\gcd(k, n) = 1" /> と同値なので、可逆元の個数は <InlineMath math="1 \leq k \leq n" /> で <InlineMath math="\gcd(k, n) = 1" /> となる <InlineMath math="k" /> の個数、すなわち <InlineMath math="\phi(n)" /> に等しい。</p>
                <p className="mt-2">(2) <InlineMath math="n \geq 2" /> なら <InlineMath math="\gcd(n, n) = n \neq 1" /> なので <InlineMath math="k = n" /> は数えられず、<InlineMath math="\phi(n) \leq n - 1" /> である。等号が成り立つのは <InlineMath math="1 \leq k \leq n - 1" /> のすべての <InlineMath math="k" /> が <InlineMath math="n" /> と互いに素なとき、すなわち <InlineMath math="1 < k < n" /> となる約数がないときであり、これは <InlineMath math="n" /> が素数であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (1) は、<InlineMath math="\phi(n)" /> を <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の可逆元の個数として捉えられることを示しています。§6.3 のオイラーの定理は、この見方から証明します。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-2 (<InlineMath math="\mathbb{Z}/9\mathbb{Z}" /> の可逆元)</span>}>
                <p><InlineMath math="1, \ldots, 9" /> のうち <InlineMath math="9" /> と互いに素なのは <InlineMath math="3" /> の倍数でない <InlineMath math="1, 2, 4, 5, 7, 8" /> なので <InlineMath math="\phi(9) = 6" /> である。Proposition 6.1-1 より、<InlineMath math="\mathbb{Z}/9\mathbb{Z}" /> の可逆元は <InlineMath math="\overline{1}, \overline{2}, \overline{4}, \overline{5}, \overline{7}, \overline{8}" /> の <InlineMath math="6" /> 個である。実際 <InlineMath math="2 \times 5 = 10 \equiv 1" />、<InlineMath math="4 \times 7 = 28 \equiv 1" />、<InlineMath math="8 \times 8 = 64 \equiv 1 \pmod{9}" /> である。<InlineMath math="\phi(9) = 6 \neq 8" /> なので、<InlineMath math="9" /> が素数でないこともわかる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素数べきの場合の公式</h2>

            <p>
                <InlineMath math="n" /> が大きいと、<InlineMath math="\phi(n)" /> を列挙で求めるのは大変です。まず <InlineMath math="n" /> が素数のべき <InlineMath math="p^k" /> の場合に公式を導きます。この場合、<InlineMath math="p^k" /> と互いに素でない数は <InlineMath math="p" /> の倍数だけなので、数えるのは簡単です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (素数べきに対する公式)">
                <p><InlineMath math="p" /> を素数、<InlineMath math="k" /> を正の整数とすると</p>
                <BlockMath math="\phi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="1 \leq m \leq p^k" /> をみたす整数 <InlineMath math="m" /> について、<InlineMath math="\gcd(m, p^k)" /> は <InlineMath math="p^k" /> の正の約数なので、Proposition 3.2-1 より <InlineMath math="p^j" />（<InlineMath math="0 \leq j \leq k" />）の形である。したがって <InlineMath math="\gcd(m, p^k) \neq 1" /> であることは <InlineMath math="p \mid \gcd(m, p^k)" />、すなわち <InlineMath math="p \mid m" /> と同値である。</p>
                <p className="mt-2"><InlineMath math="1" /> から <InlineMath math="p^k" /> までの <InlineMath math="p" /> の倍数は <InlineMath math="p, 2p, \ldots, p^{k-1} \cdot p" /> の <InlineMath math="p^{k-1}" /> 個である。これらを除いた残りがちょうど <InlineMath math="p^k" /> と互いに素な数なので</p>
                <BlockMath math="\phi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1)" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="k = 1" /> とすると <InlineMath math="\phi(p) = p - 1" /> となり、Proposition 6.1-1 (2) と一致します。いくつかの値を計算してみます。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (公式による計算)">
                <p>(1) <InlineMath math="\phi(8) = \phi(2^3) = 2^2 \times (2 - 1) = 4" /> である。列挙すると、<InlineMath math="1, \ldots, 8" /> のうち奇数 <InlineMath math="1, 3, 5, 7" /> の <InlineMath math="4" /> 個であり、公式と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="\phi(27) = \phi(3^3) = 3^2 \times (3 - 1) = 18" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\phi(25) = \phi(5^2) = 5 \times (5 - 1) = 20" /> である。<InlineMath math="1" /> から <InlineMath math="25" /> までの <InlineMath math="5" /> の倍数 <InlineMath math="5, 10, 15, 20, 25" /> の <InlineMath math="5" /> 個を除いた数である。</p>

            </ContentBox>

            <p>
                この関数の名前には、少し変わった由来があります。
            </p>

            <ContentBox type="remark" title="トーシェントという名前">
                <p>関数 <InlineMath math="\phi(n)" /> を導入したのはオイラーで、1763年の論文で §6.3 のオイラーの定理を証明するために使いました。記号 <InlineMath math="\phi" /> はガウスの『整数論研究』で広まったものです。「トーシェント（totient）」という英語名は、19世紀の数学者シルベスターが「quotient（商）」をもじって作った造語で、「<InlineMath math="n" /> 以下で <InlineMath math="n" /> と互いに素な数の個数」を表すために考案されました。日本語では「オイラー関数」「オイラーの <InlineMath math="\phi" /> 関数」と呼ぶのが一般的で、本サイトでも「オイラー関数」と呼びます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「<InlineMath math="\phi(n)" />の定義と計算公式」を学びました。大切な点を次に整理します。続く §6.2 では「<InlineMath math="\phi" />の乗法性」に進みます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="1 \leq k \leq n" /> で <InlineMath math="n" /> と互いに素な <InlineMath math="k" /> の個数を <InlineMath math="\phi(n)" /> と書き、オイラー関数という。</li>
                    <li><InlineMath math="\phi(n)" /> は <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の可逆元の個数に等しく、<InlineMath math="n \geq 2" /> が素数であることは <InlineMath math="\phi(n) = n - 1" /> と同値である（Proposition 6.1-1）。</li>
                    <li>素数べきについて <InlineMath math="\phi(p^k) = p^{k-1}(p - 1)" /> が成り立つ（Theorem 6.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
