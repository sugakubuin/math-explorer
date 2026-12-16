import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LebesgueDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ラドン＝ニコディムの定理は、<InlineMath math="\nu \ll \mu" /> のときに密度が存在することを述べていました。絶対連続でない測度でも、「密度で書ける部分」と「<InlineMath math="\mu" /> と無関係な場所に集中した部分」に分けることができます。この節ではこのルベーグ分解定理を示し、特異な部分の典型例として、原子をもたないのにルベーグ測度と相互特異なカントール測度を構成します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルベーグ分解定理</h2>

            <p className="leading-relaxed">
                2つの測度 <InlineMath math="\mu, \nu" /> はどちらも <InlineMath math="\rho = \mu + \nu" /> に関して絶対連続です。そこで <InlineMath math="\rho" /> に関する密度を比べて、<InlineMath math="\nu" /> を分けます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (ルベーグ分解定理)">
                <p><InlineMath math="\mu, \nu" /> を <InlineMath math="(X, \mathcal{A})" /> 上の <InlineMath math="\sigma" />-有限な測度とする。このとき、測度 <InlineMath math="\nu_{ac}, \nu_s" /> で</p>
                <BlockMath math="\nu = \nu_{ac} + \nu_s, \quad \nu_{ac} \ll \mu, \quad \nu_s \perp \mu" />
                <p>となるものがただ一組存在する。これを <InlineMath math="\nu" /> の <InlineMath math="\mu" /> に関する<b>ルベーグ分解</b>といい、<InlineMath math="\nu_{ac}" /> を<b>絶対連続部分</b>、<InlineMath math="\nu_s" /> を<b>特異部分</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在を示す。<InlineMath math="\rho = \mu + \nu" /> は <InlineMath math="\sigma" />-有限で、<InlineMath math="\mu \ll \rho" />、<InlineMath math="\nu \ll \rho" /> である。ラドン＝ニコディムの定理（Theorem 7.3-1）より <InlineMath math="f = d\mu/d\rho" /> をとり、<InlineMath math="A = \{f > 0\}" />、<InlineMath math="B = \{f = 0\}" /> として</p>
                <BlockMath math="\nu_{ac}(E) = \nu(E \cap A), \quad \nu_s(E) = \nu(E \cap B)" />
                <p>とおく。<InlineMath math="\nu = \nu_{ac} + \nu_s" /> は明らかである。<InlineMath math="\displaystyle \mu(B) = \int_B f \, d\rho = 0" /> かつ <InlineMath math="\nu_s(A) = 0" /> なので、<InlineMath math="\nu_s \perp \mu" /> である。<InlineMath math="\mu(E) = 0" /> ならば <InlineMath math="\displaystyle \int_E f \, d\rho = 0" /> なので、<InlineMath math="E" /> 上 <InlineMath math="\rho" />-a.e. で <InlineMath math="f = 0" />（Corollary 3.2-1）、すなわち <InlineMath math="\rho(E \cap A) = 0" /> である。<InlineMath math="\nu \le \rho" /> より <InlineMath math="\nu_{ac}(E) = \nu(E \cap A) = 0" /> となり、<InlineMath math="\nu_{ac} \ll \mu" /> である。</p>
                <p>一意性を示す。<InlineMath math="\nu = \nu_{ac}' + \nu_s'" /> を別の分解とし、<InlineMath math="\nu_s" />、<InlineMath math="\nu_s'" /> がそれぞれ <InlineMath math="\mu" />-零集合 <InlineMath math="B" />、<InlineMath math="B'" /> に集中しているとする。<InlineMath math="Z = B \cup B'" /> は <InlineMath math="\mu(Z) = 0" /> をみたすので、<InlineMath math="\nu_{ac}(E \cap Z) = \nu_{ac}'(E \cap Z) = 0" /> であり、<InlineMath math="\nu_s(E \setminus Z) = \nu_s'(E \setminus Z) = 0" /> である。よって</p>
                <BlockMath math="\nu_s(E) = \nu_s(E \cap Z) = \nu(E \cap Z) = \nu_s'(E \cap Z) = \nu_s'(E)" />
                <p>であり、同様に <InlineMath math="\nu_{ac}(E) = \nu(E \setminus Z) = \nu_{ac}'(E)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                確率論では、離散的な部分と密度をもつ部分が混ざった分布が現れます。
            </p>

            <ContentBox type="example" title="Example 7.4-1 (混合分布)">
                <p><InlineMath math="\mathbb{R}" /> 上の確率測度 <InlineMath math="\nu(E) = \frac{1}{2}\delta_0(E) + \frac{1}{2}\lambda(E \cap [0, 1])" /> を考える（確率 <InlineMath math="1/2" /> で <InlineMath math="0" />、確率 <InlineMath math="1/2" /> で <InlineMath math="[0, 1]" /> 上の一様分布に従う値）。</p>
                <BlockMath math="\nu_{ac}(E) = \frac{1}{2}\lambda(E \cap [0, 1]), \quad \nu_s = \frac{1}{2}\delta_0" />
                <p>とすると、<InlineMath math="\nu_{ac}" /> は密度 <InlineMath math="\frac{1}{2}\mathbf{1}_{[0, 1]}" /> をもつので <InlineMath math="\nu_{ac} \ll \lambda" /> であり、<InlineMath math="\nu_s" /> は <InlineMath math="\lambda" />-零集合 <InlineMath math="\{0\}" /> に集中するので <InlineMath math="\nu_s \perp \lambda" /> である。一意性より、これが <InlineMath math="\lambda" /> に関するルベーグ分解である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (可算個の原子をもつ測度の分解)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="\displaystyle \nu = \sum_{n \ge 1} 2^{-n} \delta_{1/n} + \lambda" /> とする。第1項は可算集合 <InlineMath math="D = \{1/n \mid n \ge 1\}" /> に集中し、<InlineMath math="\lambda(D) = 0" /> なので <InlineMath math="\lambda" /> と相互特異である。第2項は <InlineMath math="\lambda" /> 自身なので絶対連続である。よって</p>
                <BlockMath math="\nu_s = \sum_{n \ge 1} 2^{-n} \delta_{1/n}, \quad \nu_{ac} = \lambda" />
                <p>であり、<InlineMath math="\nu_s([0, 1]) = 1" />、<InlineMath math="\nu_{ac}([0, 1]) = 1" /> である。証明の構成でも、<InlineMath math="B = \{f = 0\}" /> は（<InlineMath math="\rho" />-零集合を除いて）<InlineMath math="D" /> になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続な特異測度</h2>

            <p className="leading-relaxed">
                これまでの特異部分の例は、すべて点に集中した測度でした。点に重みをもたない特異測度もあることを示すため、まず用語を定めます。
            </p>

            <ContentBox type="definition" title="Definition 7.4-1 (原子と連続測度)">
                <p>測度 <InlineMath math="\mu" /> について、<InlineMath math="\mu(\{x\}) > 0" /> となる点 <InlineMath math="x" /> を <InlineMath math="\mu" /> の<b>原子（atom）</b>という。原子をもたない測度を<b>連続測度</b>または<b>非原子的測度（non-atomic measure）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-3 (原子の確認)">
                <p>ディラック測度 <InlineMath math="\delta_0" /> は <InlineMath math="\delta_0(\{0\}) = 1 > 0" /> なので <InlineMath math="0" /> を原子にもち、それ以外の点は原子でない。ルベーグ測度は <InlineMath math="\lambda(\{x\}) = 0" /> がすべての <InlineMath math="x" /> で成り立つので連続測度である。Example 7.4-2 の <InlineMath math="\nu" /> は、各点 <InlineMath math="1/n" /> を重み <InlineMath math="2^{-n}" /> の原子にもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                カントール関数 <InlineMath math="c" /> は、零集合 <InlineMath math="C" /> の上で <InlineMath math="0" /> から <InlineMath math="1" /> まで連続に増加しました（§6.5）。この増加を測度として表したものが、連続な特異測度の例になります。像測度（Definition 2.1-3）を使って構成します。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (カントール測度)">
                <p><InlineMath math="c" /> をカントール関数とし、<InlineMath math="y \in [0, 1]" /> について <InlineMath math="\gamma(y) = \inf\{x \in [0, 1] \mid c(x) \ge y\}" /> とおく。<InlineMath math="[0, 1]" /> 上のルベーグ測度の像測度 <InlineMath math="\mu_c = \gamma_* \lambda" />（<InlineMath math="\mu_c(E) = \lambda(\gamma^{-1}(E))" />）は <InlineMath math="[0, 1]" /> のボレル集合上の確率測度で、次をみたす。</p>
                <p>(1) すべての <InlineMath math="x \in [0, 1]" /> について <InlineMath math="\mu_c([0, x]) = c(x)" /> である。</p>
                <p>(2) <InlineMath math="\mu_c" /> は連続測度である。</p>
                <p>(3) <InlineMath math="\mu_c" /> はカントール集合 <InlineMath math="C" /> に集中し、ルベーグ測度と相互特異である。</p>
                <p><InlineMath math="\mu_c" /> を<b>カントール測度</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（<InlineMath math="\gamma" /> の性質）</b>：<InlineMath math="c" /> は連続な単調増加関数で <InlineMath math="c(1) = 1" />（Proposition 1.5-1）なので、<InlineMath math="\{x \mid c(x) \ge y\}" /> は空でない閉区間 <InlineMath math="[\gamma(y), 1]" /> である。よって</p>
                <BlockMath math="\gamma(y) \le x \iff y \le c(x)" />
                <p>が成り立つ。<InlineMath math="\gamma" /> は単調増加なので、<InlineMath math="\{\gamma \le x\}" /> は区間であり、<InlineMath math="\gamma" /> はボレル可測である。</p>
                <p><b>Step 2（分布関数）</b>：Step 1 の同値性より</p>
                <BlockMath math="\begin{aligned} \mu_c([0, x]) &= \lambda(\{y \in [0, 1] \mid \gamma(y) \le x\}) \\ &= \lambda([0, c(x)]) = c(x) \end{aligned}" />
                <p>である。特に <InlineMath math="\mu_c([0, 1]) = 1" /> で、<InlineMath math="\mu_c" /> は確率測度である。</p>
                <p><b>Step 3（原子がないこと）</b>：<InlineMath math="x > 0" /> ならば、連続性（Theorem 1.2-1）と (1) より</p>
                <BlockMath math="\begin{aligned} \mu_c(\{x\}) &= \lim_{n \to \infty} \mu_c\Bigl(\Bigl(x - \frac{1}{n}, x\Bigr]\Bigr) \\ &= c(x) - \lim_{n} c\Bigl(x - \frac{1}{n}\Bigr) = 0 \end{aligned}" />
                <p>である（<InlineMath math="c" /> の連続性）。また <InlineMath math="\mu_c(\{0\}) = c(0) = 0" /> である。</p>
                <p><b>Step 4（<InlineMath math="C" /> への集中）</b>：<InlineMath math="\gamma(y)" /> が取り除かれた開区間 <InlineMath math="(\alpha, \beta)" /> に属するとすると、<InlineMath math="c" /> は <InlineMath math="[\alpha, \beta]" /> 上で一定なので <InlineMath math="c(\alpha) = c(\gamma(y)) \ge y" /> であり、<InlineMath math="\alpha < \gamma(y)" /> は <InlineMath math="\gamma(y)" /> の定義に反する。よって <InlineMath math="\gamma([0, 1]) \subset C" /> であり</p>
                <BlockMath math="\mu_c([0, 1] \setminus C) = \lambda(\gamma^{-1}([0, 1] \setminus C)) = \lambda(\emptyset) = 0" />
                <p>である。<InlineMath math="\lambda(C) = 0" />（Example 1.4-7）なので、<InlineMath math="A = [0, 1] \setminus C" />、<InlineMath math="B = C" /> とすれば <InlineMath math="\mu_c \perp \lambda" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                カントール測度は、カントール関数の値から具体的に計算できます。
            </p>

            <ContentBox type="example" title="Example 7.4-4 (カントール測度の値)">
                <p>Proposition 7.4-1 (1) より <InlineMath math="\mu_c([0, 1/3]) = c(1/3) = 1/2" /> である。原子がないので、端点を含むかどうかは値に影響せず</p>
                <BlockMath math="\mu_c([2/9, 1/3]) = c(1/3) - c(2/9) = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}" />
                <p>である。取り除かれた区間では <InlineMath math="\mu_c((1/3, 2/3)) = c(2/3) - c(1/3) = 0" /> である。カントール測度は、<InlineMath math="C_n" /> を構成する <InlineMath math="2^n" /> 個の区間にそれぞれ <InlineMath math="2^{-n}" /> ずつ均等に重みを配る測度である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上をまとめると、<InlineMath math="\mathbb{R}" /> 上の測度は3種類の部分に分解されます。
            </p>

            <ContentBox type="remark" title="測度の3分解とスペクトル理論">
                <p><InlineMath math="\mathbb{R}" /> 上の <InlineMath math="\sigma" />-有限なボレル測度 <InlineMath math="\nu" /> は、ルベーグ測度に関して <InlineMath math="\nu = \nu_{ac} + \nu_s" /> と分解され、さらに特異部分は原子の集まりである部分 <InlineMath math="\displaystyle \nu_{pp} = \sum_x \nu(\{x\}) \delta_x" /> と、原子をもたない部分 <InlineMath math="\nu_{sc}" /> に分かれます（原子は高々可算個です）。こうして <InlineMath math="\nu = \nu_{pp} + \nu_{ac} + \nu_{sc}" />（原子部分、絶対連続部分、連続特異部分）が得られます。カントール測度は <InlineMath math="\nu_{sc}" /> の典型例です。この3分解は、量子力学の作用素のスペクトルを、束縛状態（固有値）に対応する点スペクトル、散乱状態に対応する絶対連続スペクトル、特異連続スペクトルに分類するときに使われます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「ルベーグ分解定理」を学びました。大切な点を次に整理します。続く §7.5 では「リースの表現定理（<InlineMath math="L^p" />）」に進みます。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\sigma" />-有限な測度 <InlineMath math="\nu" /> は、<InlineMath math="\mu" /> に関して絶対連続な部分と <InlineMath math="\mu" /> と相互特異な部分にただ一通りに分解される（ルベーグ分解定理）。</li>
                    <li><InlineMath math="\mu(\{x\}) > 0" /> となる点を原子といい、原子をもたない測度を連続測度という。</li>
                    <li>カントール関数を分布関数とするカントール測度は、連続測度でありながらルベーグ測度と相互特異である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
