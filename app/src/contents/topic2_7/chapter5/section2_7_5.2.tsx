import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WilsonsTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.1 ではべき乗についての定理を学びました。本節では階乗 <InlineMath math="(p - 1)!" /> についての定理、ウィルソンの定理を学びます。この定理は素数であることの必要十分条件を与えますが、素数判定の方法としては実用的でないことも見ていきます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ウィルソンの定理</h2>

            <p>
                <InlineMath math="(p - 1)!" /> を <InlineMath math="p" /> で割った余りを調べてみると、<InlineMath math="p = 5" /> では <InlineMath math="4! = 24 = 5 \times 5 - 1" />、<InlineMath math="p = 7" /> では <InlineMath math="6! = 720 = 7 \times 103 - 1" /> のように、いつも <InlineMath math="-1" /> と合同になります。これを証明するために、まず <InlineMath math="x^2 \equiv 1" /> の解を調べます。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 5.2-1 (<InlineMath math="x^2 \equiv 1" /> の解)</span>}>
                <p><InlineMath math="p" /> を素数とする。整数 <InlineMath math="x" /> について、<InlineMath math="x^2 \equiv 1 \pmod{p}" /> であるための必要十分条件は <InlineMath math="x \equiv 1" /> または <InlineMath math="x \equiv -1 \pmod{p}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \equiv \pm 1" /> なら、Corollary 4.1-1 より <InlineMath math="x^2 \equiv (\pm 1)^2 = 1" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="x^2 \equiv 1" /> なら、<InlineMath math="p \mid x^2 - 1 = (x - 1)(x + 1)" /> である。Theorem 3.1-1 より <InlineMath math="p \mid (x - 1)" /> または <InlineMath math="p \mid (x + 1)" />、すなわち <InlineMath math="x \equiv 1" /> または <InlineMath math="x \equiv -1 \pmod{p}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                法が素数でないと、この補題は成り立ちません。
            </p>

            <ContentBox type="example" title="Example 5.2-1 (素数と合成数での違い)">
                <p>(1) <InlineMath math="p = 7" /> で <InlineMath math="x = 0, 1, \ldots, 6" /> の平方を <InlineMath math="7" /> で割った余りは <InlineMath math="0, 1, 4, 2, 2, 4, 1" /> であり、<InlineMath math="x^2 \equiv 1" /> となるのは <InlineMath math="x = 1, 6" /> だけである。<InlineMath math="6 \equiv -1" /> なので Lemma 5.2-1 のとおりである。</p>
                <p className="mt-2">(2) 合成数 <InlineMath math="8" /> では <InlineMath math="1^2 = 1" />、<InlineMath math="3^2 = 9" />、<InlineMath math="5^2 = 25" />、<InlineMath math="7^2 = 49" /> がすべて <InlineMath math="8" /> を法として <InlineMath math="1" /> と合同であり、解は <InlineMath math="1, 3, 5, 7" /> の4つある。証明で使った Theorem 3.1-1 が、合成数の法では使えないからである。</p>

            </ContentBox>

            <p>
                この補題により、<InlineMath math="\pm 1" /> 以外の元は自分自身と異なる逆元をもつことがわかります。この事実を使って、<InlineMath math="1" /> から <InlineMath math="p - 1" /> までの積を計算します。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (ウィルソンの定理)">
                <p><InlineMath math="n \geq 2" /> を整数とする。<InlineMath math="n" /> が素数であるための必要十分条件は</p>
                <BlockMath math="(n - 1)! \equiv -1 \pmod{n}" />
                <p className="mt-2">が成り立つことである。この定理を<b>ウィルソンの定理（Wilson's theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：<InlineMath math="n = p" /> を素数とする。<InlineMath math="p = 2" /> なら <InlineMath math="1! = 1 \equiv -1 \pmod{2}" />、<InlineMath math="p = 3" /> なら <InlineMath math="2! = 2 \equiv -1 \pmod{3}" /> である。</p>
                <p className="mt-2"><InlineMath math="p \geq 5" /> とする。<InlineMath math="2 \leq a \leq p - 2" /> をみたす各 <InlineMath math="a" /> は <InlineMath math="p" /> と互いに素なので、Theorem 4.3-1 より <InlineMath math="aa^* \equiv 1 \pmod{p}" /> となる <InlineMath math="a^*" /> が <InlineMath math="1 \leq a^* \leq p - 1" /> にただ一つある。<InlineMath math="a^* = 1" /> なら <InlineMath math="a \equiv 1" />、<InlineMath math="a^* = p - 1" /> なら <InlineMath math="a \equiv -1" /> となって <InlineMath math="2 \leq a \leq p - 2" /> に反するので、<InlineMath math="2 \leq a^* \leq p - 2" /> である。また <InlineMath math="a^* = a" /> なら <InlineMath math="a^2 \equiv 1" /> となり、Lemma 5.2-1 より <InlineMath math="a \equiv \pm 1" /> となって矛盾するので、<InlineMath math="a^* \neq a" /> である。さらに <InlineMath math="(a^*)^* = a" /> である。</p>
                <p className="mt-2">したがって <InlineMath math="2, 3, \ldots, p - 2" /> の <InlineMath math="p - 3" /> 個の数は、互いに逆元となる異なる2数の組 <InlineMath math="\{a, a^*\}" /> に分かれる。各組の積は <InlineMath math="1" /> と合同なので、<InlineMath math="2 \cdot 3 \cdots (p - 2) \equiv 1 \pmod{p}" /> である。よって</p>
                <BlockMath math="\begin{aligned} (p - 1)! &= 1 \cdot \bigl(2 \cdot 3 \cdots (p - 2)\bigr) \cdot (p - 1) \\ &\equiv 1 \cdot 1 \cdot (-1) = -1 \pmod{p} \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">十分性：<InlineMath math="n" /> が合成数であると仮定し、<InlineMath math="1 < a < n" /> となる約数 <InlineMath math="a" /> をとる。<InlineMath math="a \leq n - 1" /> なので <InlineMath math="a" /> は <InlineMath math="(n - 1)!" /> の因数であり、<InlineMath math="a \mid (n - 1)!" /> である。もし <InlineMath math="(n - 1)! \equiv -1 \pmod{n}" /> なら <InlineMath math="n \mid (n - 1)! + 1" /> であり、<InlineMath math="a \mid n" /> より <InlineMath math="a \mid (n - 1)! + 1" /> である。Proposition 1.1-2 より <InlineMath math="a \mid 1" /> となり、<InlineMath math="a > 1" /> に反する。よって <InlineMath math="n" /> が合成数なら <InlineMath math="(n - 1)! \not\equiv -1 \pmod{n}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明の組分けを、<InlineMath math="p = 7" /> で具体的に追ってみます。
            </p>

            <ContentBox type="example" title={<span>Example 5.2-2 (<InlineMath math="p = 7" /> の場合)</span>}>
                <p><InlineMath math="2, 3, 4, 5" /> を逆元の組に分けると、<InlineMath math="2 \times 4 = 8 \equiv 1" />、<InlineMath math="3 \times 5 = 15 \equiv 1 \pmod{7}" /> なので <InlineMath math="\{2, 4\}" />、<InlineMath math="\{3, 5\}" /> となる（Example 4.3-1）。よって</p>
                <BlockMath math="6! = 1 \times (2 \times 4) \times (3 \times 5) \times 6 \equiv 1 \times 1 \times 1 \times 6 = 6 \equiv -1 \pmod{7}" />
                <p className="mt-2">である。実際 <InlineMath math="6! = 720 = 7 \times 103 - 1" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素数判定への応用とその限界</h2>

            <p>
                ウィルソンの定理は素数の特徴づけですが、合成数のときの <InlineMath math="(n - 1)!" /> の余りについては、さらに強いことが言えます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (合成数の場合)">
                <p><InlineMath math="n > 4" /> が合成数ならば</p>
                <BlockMath math="(n - 1)! \equiv 0 \pmod{n}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> は合成数なので、<InlineMath math="n = ab" />、<InlineMath math="1 < a \leq b < n" /> と書ける。</p>
                <p className="mt-2"><InlineMath math="a < b" /> と書ける場合：<InlineMath math="a" /> と <InlineMath math="b" /> は <InlineMath math="1" /> から <InlineMath math="n - 1" /> までの異なる整数なので、<InlineMath math="(n - 1)!" /> の中に別々の因数として現れる。よって <InlineMath math="ab = n" /> は <InlineMath math="(n - 1)!" /> を割り切る。</p>
                <p className="mt-2"><InlineMath math="a < b" /> と書けない場合：<InlineMath math="n = a^2" /> であり、<InlineMath math="n > 4" /> より <InlineMath math="a > 2" /> である。このとき <InlineMath math="2a < a^2 = n" /> なので、<InlineMath math="a" /> と <InlineMath math="2a" /> は <InlineMath math="1" /> から <InlineMath math="n - 1" /> までの異なる整数である。よって <InlineMath math="a \cdot 2a = 2n" /> は <InlineMath math="(n - 1)!" /> を割り切り、特に <InlineMath math="n \mid (n - 1)!" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                例外の <InlineMath math="n = 4" /> も含めて確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-3 (合成数の階乗)">
                <p>(1) <InlineMath math="n = 6" /> のとき <InlineMath math="5! = 120 = 6 \times 20 \equiv 0 \pmod{6}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="n = 9 = 3^2" /> のとき、証明の後半の場合で <InlineMath math="a = 3" />、<InlineMath math="2a = 6" /> が <InlineMath math="8!" /> の因数に含まれ、<InlineMath math="8! = 40320 = 9 \times 4480 \equiv 0 \pmod{9}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="n = 4 = 2^2" /> では <InlineMath math="a = 2" />、<InlineMath math="2a = 4 = n" /> となり証明が使えない。実際 <InlineMath math="3! = 6 \equiv 2 \pmod{4}" /> であり、<InlineMath math="0" /> とも <InlineMath math="-1" /> とも合同でない。</p>

            </ContentBox>

            <p>
                ウィルソンの定理と Proposition 5.2-1 を合わせると、<InlineMath math="(n - 1)!" /> を <InlineMath math="n" /> で割った余りを見れば <InlineMath math="n" /> が素数かどうかが完全にわかります。それでは、これは良い素数判定法でしょうか。
            </p>

            <ContentBox type="remark" title="ウィルソンの定理は実用的な判定法か">
                <p>ウィルソンの定理は素数の必要十分条件ですが、実用的な素数判定には使われません。<InlineMath math="(n - 1)!" /> の余りを計算するには、合同式を使って途中の積を小さく保ったとしても、<InlineMath math="n - 2" /> 回程度の掛け算が必要です。<InlineMath math="n" /> が <InlineMath math="100" /> 桁なら、これは <InlineMath math="10^{100}" /> 回程度の計算になり、到底実行できません。実用的な素数判定は、べき乗の余りを高速に計算できること（§5.4）を利用して、フェルマーの小定理に基づいて行われます。ウィルソンの定理の価値は、むしろ理論面にあります。例えば <InlineMath math="p \equiv 1 \pmod{4}" /> のとき <InlineMath math="x = ((p - 1)/2)!" /> が <InlineMath math="x^2 \equiv -1 \pmod{p}" /> をみたすことが、この定理から導かれます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「ウィルソンの定理」を学びました。大切な点を次に整理します。続く §5.3 では「フェルマーの小定理とRSA暗号への応用」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>素数 <InlineMath math="p" /> について <InlineMath math="x^2 \equiv 1 \pmod{p}" /> の解は <InlineMath math="x \equiv \pm 1" /> だけである（Lemma 5.2-1）。</li>
                    <li><InlineMath math="n \geq 2" /> が素数であるための必要十分条件は <InlineMath math="(n - 1)! \equiv -1 \pmod{n}" /> である（ウィルソンの定理、Theorem 5.2-1）。証明は <InlineMath math="2, \ldots, p - 2" /> を逆元どうしの組に分けることによる。</li>
                    <li><InlineMath math="n > 4" /> が合成数なら <InlineMath math="(n - 1)! \equiv 0 \pmod{n}" /> である（Proposition 5.2-1）。</li>
                    <li>計算量が大きいため、ウィルソンの定理は実用的な素数判定には向かない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
