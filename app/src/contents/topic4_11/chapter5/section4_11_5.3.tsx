import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SolutionsOverFiniteFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有限体上の方程式の解は有限個なので、個数を数えることが問題になります。実数の上なら解の形を調べるところで、有限体の上では解の数を調べます。</p>

            <p className="leading-relaxed">この節では、解の個数の合同式を与える定理と、指標の和を使って個数を精密に評価する方法を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シュヴァレー・ヴァルニングの定理</h2>

            <p className="leading-relaxed">変数の個数が次数より多い方程式には、解がたくさんあります。これを示すには、解の個数を冪の和で表します。そこで、まず簡単な和を計算します。</p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (冪和)">
                <p>整数 <InlineMath math="k" /> が <InlineMath math="0 \leq k < q - 1" /> を満たすとき、<InlineMath math="\displaystyle \sum_{x \in \mathbb{F}_q} x^k = 0" /> である（<InlineMath math="0^0 = 1" /> とする）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k = 0" /> なら和は <InlineMath math="q \cdot 1 = 0" /> である。<InlineMath math="0 < k < q - 1" /> のとき、乗法群の生成元 <InlineMath math="g" /> について <InlineMath math="g^k \neq 1" /> である。和を <InlineMath math="S" /> とすると、<InlineMath math="x" /> を <InlineMath math="g x" /> に置き換えて <InlineMath math="S = g^k S" /> なので、<InlineMath math="S = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">フェルマーの小定理により、<InlineMath math="f(a)^{q-1}" /> は <InlineMath math="f(a) = 0" /> かどうかを判定する関数になります。この考えと冪和の補題から、解の個数の合同式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (シュヴァレー・ヴァルニングの定理)">
                <p><InlineMath math="f_1, \ldots, f_r \in \mathbb{F}_q[x_1, \ldots, x_n]" /> の全次数の和が <InlineMath math="n" /> より小さいとする。このとき、共通零点 <InlineMath math="x \in \mathbb{F}_q^n" /> の個数は、標数 <InlineMath math="p" /> で割り切れる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle P = \prod_i (1 - f_i^{q-1})" /> は、共通零点で <InlineMath math="1" />、それ以外で <InlineMath math="0" /> をとる。よって零点の個数を <InlineMath math="N" /> とすると、<InlineMath math="\mathbb{F}_q" /> の中で <InlineMath math="\displaystyle N = \sum_x P(x)" /> である。</p>
                <p className="mt-2"><InlineMath math="P" /> の次数は <InlineMath math="n (q - 1)" /> より小さいので、各単項式 <InlineMath math="x_1^{k_1} \cdots x_n^{k_n}" /> はある <InlineMath math="i" /> で <InlineMath math="k_i < q - 1" /> となる。単項式の全点にわたる和は変数ごとの和の積なので、Lemma 5.3-1 により <InlineMath math="0" /> である。よって <InlineMath math="N = 0" /> in <InlineMath math="\mathbb{F}_q" /> で、<InlineMath math="p \mid N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同次式は、すべてが <InlineMath math="0" /> という自明な解を必ずもちます。解の個数が <InlineMath math="p" /> の倍数なら、ほかにも解がなければなりません。</p>

            <ContentBox type="example" title="Example 5.3-1 (3 変数の 2 次形式)">
                <p><InlineMath math="x^2 + y^2 + z^2 = 0" /> は次数 <InlineMath math="2 < 3" /> なので、解の個数は <InlineMath math="p" /> の倍数である。<InlineMath math="(0, 0, 0)" /> が解なので、解は <InlineMath math="p" /> 個以上あり、非自明な解が存在する。たとえば <InlineMath math="\mathbb{F}_3" /> では <InlineMath math="(1, 1, 1)" /> がある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指標とガウス和</h2>

            <p className="leading-relaxed">合同式は解の存在を示しますが、個数そのものは教えてくれません。個数を正確に表すには、指標、つまり乗法群から複素数への準同型を使います。以下、<InlineMath math="p" /> は奇素数、<InlineMath math="\zeta = e^{2 \pi i / p}" /> とします。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (乗法指標・ガウス和・ヤコビ和)">
                <p>群準同型 <InlineMath math="\chi : \mathbb{F}_p^\times \to \mathbb{C}^\times" /> を<b>乗法指標</b>という。自明な指標 <InlineMath math="1" /> は <InlineMath math="1(0) = 1" />、ほかの指標は <InlineMath math="\chi(0) = 0" /> として <InlineMath math="\mathbb{F}_p" /> に拡張する。次の 2 つの和を、順に<b>ガウス和（Gauss sum）</b>、<b>ヤコビ和（Jacobi sum）</b>という。</p>
                <BlockMath math="G(\chi) = \sum_{a \in \mathbb{F}_p} \chi(a) \zeta^a" />
                <BlockMath math="J(\chi, \psi) = \sum_{a + b = 1} \chi(a) \psi(b)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (2 次指標)">
                <p>ルジャンドル記号 <InlineMath math="\eta(a) = \left( \frac{a}{p} \right)" /> は位数 <InlineMath math="2" /> の指標で、<InlineMath math="x^2 = a" /> の解の個数は <InlineMath math="1 + \eta(a)" /> である。このとき <InlineMath math="G(\eta)" /> は、体論の基礎で現れたガウス和である（3-10 体論I の Definition 6.2-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">非自明な指標の値の総和は <InlineMath math="0" /> です。この直交関係を使うと、ガウス和やヤコビ和の絶対値がきれいに決まります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (ガウス和とヤコビ和の絶対値)">
                <p><InlineMath math="\chi, \psi, \chi \psi" /> がすべて非自明なら、次が成り立つ。</p>
                <BlockMath math="|G(\chi)|^2 = p" />
                <BlockMath math="J(\chi, \psi) = \frac{G(\chi) G(\psi)}{G(\chi \psi)}" />
                <p className="mt-2">特に <InlineMath math="|J(\chi, \psi)|^2 = p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第 1 式：<InlineMath math="\overline{G(\chi)}" /> を掛けて <InlineMath math="a = t b" /> と置くと、次を得る。</p>
                <BlockMath math="|G(\chi)|^2 = \sum_{t \neq 0} \chi(t) \sum_{b \neq 0} \zeta^{b (t - 1)}" />
                <p className="mt-2">内側の和は <InlineMath math="t = 1" /> で <InlineMath math="p - 1" />、それ以外で <InlineMath math="-1" /> である。<InlineMath math="\displaystyle \sum_{t \neq 0} \chi(t) = 0" /> なので、値は <InlineMath math="p" /> になる。</p>
                <p className="mt-2">第 2 式：<InlineMath math="G(\chi) G(\psi)" /> を <InlineMath math="s = a + b" /> でまとめる。<InlineMath math="s = 0" /> の項は <InlineMath math="\displaystyle \psi(-1) \sum_a (\chi \psi)(a) = 0" /> である。<InlineMath math="s \neq 0" /> の項は <InlineMath math="a = s a'" /> と置くと <InlineMath math="(\chi \psi)(s) J(\chi, \psi)" /> となる。よって <InlineMath math="G(\chi) G(\psi) = J(\chi, \psi) G(\chi \psi)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">解の個数をヤコビ和で表し、絶対値の評価を使うと、曲線の点の個数が「ほぼ <InlineMath math="p" />」であることがわかります。3 次のフェルマー曲線で確かめます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (3 次フェルマー曲線の点の個数)">
                <p><InlineMath math="p \equiv 1 \pmod 3" /> とし、<InlineMath math="N" /> を <InlineMath math="x^3 + y^3 = 1" /> の <InlineMath math="\mathbb{F}_p^2" /> における解の個数とする。<InlineMath math="\chi" /> を位数 <InlineMath math="3" /> の指標とすると、次が成り立つ。</p>
                <BlockMath math="N = p - 2 + 2 \, \mathrm{Re} \, J(\chi, \chi)" />
                <p className="mt-2">特に <InlineMath math="|N - (p - 2)| \leq 2 \sqrt{p}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x^3 = a" /> の解の個数は <InlineMath math="1(a) + \chi(a) + \chi^2(a)" /> である。よって <InlineMath math="\displaystyle N = \sum_{i, j = 0}^{2} J(\chi^i, \chi^j)" /> である。<InlineMath math="J(1, 1) = p" /> であり、一方だけが自明な項は指標の総和なので <InlineMath math="0" /> である。</p>
                <p className="mt-2"><InlineMath math="J(\chi, \chi^2)" /> は、<InlineMath math="t = a / (1 - a)" />（<InlineMath math="t \neq -1" />）と置くと <InlineMath math="\displaystyle \sum_{t \neq -1} \chi(t) = -\chi(-1) = -1" /> になる。<InlineMath math="J(\chi^2, \chi)" /> も同じである。残りの <InlineMath math="J(\chi, \chi)" /> と <InlineMath math="J(\chi^2, \chi^2)" /> は複素共役なので公式を得る。不等式は Theorem 5.3-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の式が実際の個数と合うことを、小さい素数で確かめてみます。</p>

            <ContentBox type="example" title={<span>Example 5.3-3 (<InlineMath math="p = 7" /> の場合)</span>}>
                <p><InlineMath math="\mathbb{F}_7" /> の 3 乗の値は <InlineMath math="0, 1, 6" /> である。<InlineMath math="x^3 + y^3 = 1" /> は <InlineMath math="(x^3, y^3) = (1, 0), (0, 1)" /> の場合だけなので <InlineMath math="N = 6" /> である。公式から <InlineMath math="\mathrm{Re} \, J(\chi, \chi) = 1/2" /> となり、<InlineMath math="J(\chi, \chi) = (1 \pm 3 \sqrt{-3})/2" /> の絶対値の 2 乗が <InlineMath math="7" /> であることと合う。</p>
            </ContentBox>

            <p className="leading-relaxed">主な項と、平方根の大きさの誤差という形は、大きな一般論の最初の例です。その歴史に触れておきます。</p>

            <ContentBox type="remark" title="ヴェイユ予想">
                <p>有限体上の種数 <InlineMath math="g" /> の非特異射影曲線の点の個数は、<InlineMath math="q + 1" /> との差が <InlineMath math="2 g \sqrt{q}" /> 以下です（ハッセ・ヴェイユの限界）。高次元への一般化がヴェイユ予想で、ドリーニュによって解決されました。なお、二次ガウス和の値の決定と平方剰余の相互法則への応用は、4-16 整数論II の §2.3 で扱っています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、解の個数の合同式と、指標の和による評価を学びました。次の節では、有限体の情報通信への応用を扱います。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>次数の和が変数の個数より小さい連立方程式の解の個数は、<InlineMath math="p" /> の倍数である。</li>
                    <li>非自明な指標のガウス和・ヤコビ和の絶対値は <InlineMath math="\sqrt{p}" /> である。</li>
                    <li><InlineMath math="x^3 + y^3 = 1" /> の解の個数は、<InlineMath math="p - 2" /> との差が <InlineMath math="2 \sqrt{p}" /> 以下である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
