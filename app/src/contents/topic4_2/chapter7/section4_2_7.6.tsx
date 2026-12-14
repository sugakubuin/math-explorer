import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HadamardFactorization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ワイエルシュトラスの分解には、任意の整関数 <InlineMath math="g" /> という大きな自由度がありました。関数の位数が有限なら、<InlineMath math="g" /> は多項式になり、基本因子の次数も一定にできます。これがハダマールの因数分解定理です。</p>

            <p className="leading-relaxed">標準積の定義、対数微分の性質、因数分解定理の順に進みます。証明では、高階の導関数をとると未知の部分が消えることを利用します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分解定理では、指数の肩の関数と因子の次数を自由に選べました。増大の速さに制限があれば、この自由度は大きく減ります。まず、零点の分布に合った標準的な積を定めます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">標準積と種数</h2>

            <ContentBox type="definition" title="Definition 7.6-1 (標準積と種数)">
                <p>零点列 <InlineMath math="a_n" /> に対し、<InlineMath math="\displaystyle \sum|a_n|^{-(p+1)} < \infty" /> となる最小の整数 <InlineMath math="p \ge 0" /> があるとき</p>
                <BlockMath math="P(z) = \prod_{n}E_p\left(\frac{z}{a_n}\right)" />
                <p>を<b>標準積（canonical product）</b>といい、<InlineMath math="p" /> をその<b>種数（genus）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.6-1 (種数の例)">
                <p><InlineMath math="a_n = n^2" /> では <InlineMath math="\displaystyle \sum 1/n^2 < \infty" /> なので <InlineMath math="p = 0" /> で、<InlineMath math="\displaystyle \prod(1 - z/n^2)" /> である。<InlineMath math="a_n = n" /> では <InlineMath math="p = 1" /> で、<InlineMath math="\displaystyle \prod(1 - z/n)e^{z/n}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">Theorem 7.2-1 より標準積は整関数です。位数 <InlineMath math="\rho" /> の関数の零点については、Theorem 7.5-2 より <InlineMath math="p \le \rho" /> となります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">標準積は、零点の情報だけで決まる整関数です。残る問題は、元の関数との比である零点をもたない関数の形を決めることです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ハダマールの定理</h2>
            <p className="leading-relaxed">証明の鍵は、対数微分を何度も微分すると、零点だけで決まることです。</p>

            <ContentBox type="lemma" title="Lemma 7.6-1 (対数微分の高階導関数)">
                <p><InlineMath math="f" /> を位数 <InlineMath math="\rho < \infty" /> の整関数で <InlineMath math="f(0) \ne 0" />、<InlineMath math="p" /> を <InlineMath math="p + 1 > \rho" /> となる整数とする。零点でない <InlineMath math="z" /> で次が成り立つ。</p>
                <BlockMath math="\left(\frac{f'}{f}\right)^{(p)}(z) = -\sum_{n}\frac{p!}{(a_n - z)^{p+1}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|z| < R" /> の零点を除くブラシュケ分解を考え、残りの調和な部分をポアソン型の積分で表すと</p>
                <BlockMath math="\begin{aligned} \frac{f'}{f}(z) &= \sum_{|a_n|<R}\left(\frac{1}{z - a_n} + \frac{\overline{a_n}}{R^2 - \overline{a_n}z}\right) \\ &\quad + \frac{1}{2\pi}\int_0^{2\pi}\frac{2Re^{i\theta}\log|f(Re^{i\theta})|}{(Re^{i\theta}-z)^2}\,d\theta \end{aligned}" />
                <p>を得る。<InlineMath math="p" /> 回微分し <InlineMath math="R \to \infty" /> とする。第2の和は、<InlineMath math="|z| \le R/2" /> で各項が <InlineMath math="C R^{-(p+1)}" /> 以下、項数が <InlineMath math="n(R) = O(R^{s})" />（<InlineMath math="\rho < s < p+1" />）なので <InlineMath math="0" /> に近づく。積分では、<InlineMath math="\int e^{i\theta}(Re^{i\theta}-z)^{-(p+2)}d\theta = 0" /> だから <InlineMath math="\log|f|" /> を <InlineMath math="\log|f| - \log M(R) \le 0" /> に置き換えられる。その絶対値の積分は、イェンセンの公式より <InlineMath math="2\pi(\log M(R) - \log|f(0)|)" /> 以下である。よって積分項は <InlineMath math="O(R^{s - p - 1})" /> で <InlineMath math="0" /> に近づく。第1の和の <InlineMath math="p" /> 階微分が右辺になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題から定理は直ちに従います。</p>

            <ContentBox type="theorem" title="Theorem 7.6-1 (ハダマールの因数分解定理)">
                <p><InlineMath math="f \ne 0" /> を位数 <InlineMath math="\rho < \infty" /> の整関数、原点の零点の位数を <InlineMath math="m" />、<InlineMath math="P" /> を他の零点の標準積（種数 <InlineMath math="p" />）とする。次数 <InlineMath math="\rho" /> 以下の多項式 <InlineMath math="Q" /> があって</p>
                <BlockMath math="f(z) = z^m e^{Q(z)}P(z)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = 0" /> としてよい。<InlineMath math="q = \lfloor\rho\rfloor" /> とすると <InlineMath math="p \le q" /> で <InlineMath math="q + 1 > \rho" /> である。<InlineMath math="f = e^g P" />（<InlineMath math="g" /> は整関数）と書ける。<InlineMath math="\displaystyle \sum|a_n|^{-(q+1)} < \infty" /> だから <InlineMath math="P'/P" /> は項別に微分でき、<InlineMath math="E_p" /> の指数部は <InlineMath math="q" /> 回微分すると消えて</p>
                <BlockMath math="\left(\frac{P'}{P}\right)^{(q)}(z) = -\sum_n\frac{q!}{(a_n - z)^{q+1}}" />
                <p>となる。Lemma 7.6-1 と比べて <InlineMath math="g^{(q+1)} = 0" /> である。よって <InlineMath math="g" /> は次数 <InlineMath math="q \le \rho" /> 以下の多項式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例で、多項式 <InlineMath math="Q" /> を決定してみます。</p>

            <ContentBox type="example" title="Example 7.6-2 (正弦関数の再導出)">
                <p><InlineMath math="f(z) = \sin(\pi z)/(\pi z)" /> は位数 <InlineMath math="1" /> で、零点は <InlineMath math="\pm n" />、標準積は <InlineMath math="\displaystyle \prod(1 - z^2/n^2)" />（<InlineMath math="\pm n" /> をまとめた形）である。定理より <InlineMath math="f = e^{a + bz}P" /> である。<InlineMath math="f" /> と <InlineMath math="P" /> は偶関数だから <InlineMath math="b = 0" />、<InlineMath math="f(0) = P(0) = 1" /> から <InlineMath math="a = 0" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">因数分解の形が決まると、位数と零点の個数の間に強い関係があることがわかります。ここから、値のとり方についての結論も得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">位数と零点の関係</h2>
            <p className="leading-relaxed">定理は、零点の少ない関数の形を強く制限します。</p>

            <ContentBox type="corollary" title="Corollary 7.6-1 (非整数位数の関数)">
                <p>位数 <InlineMath math="\rho" /> が整数でない有限位数の整関数は、無限個の零点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零点が有限個なら、<InlineMath math="P" /> は多項式で <InlineMath math="f = (\text{多項式})\cdot e^{Q}" /> である。このとき位数は <InlineMath math="Q" /> の次数という整数になり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この系を <InlineMath math="f - c" /> に適用すると、非整数位数の整関数はすべての値を無限回とることがわかります。第8章のピカールの定理の、有限位数での先駆けです。</p>

            <ContentBox type="example" title="Example 7.6-3 (位数 1/2 の関数)">
                <p><InlineMath math="\displaystyle \cos\sqrt{z} = \sum (-z)^n/(2n)!" /> は整関数で位数 <InlineMath math="1/2" /> である。零点は <InlineMath math="((2n-1)\pi/2)^2" /> で、種数 <InlineMath math="0" /> より</p>
                <BlockMath math="\cos\sqrt{z} = \prod_{n=1}^\infty\left(1 - \frac{4z}{(2n-1)^2\pi^2}\right)" />
                <p>となる。定数 <InlineMath math="e^{Q}" /> は <InlineMath math="z = 0" /> の値から <InlineMath math="1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="素数定理への道">
                <p>ハダマールはこの定理を、ゼータ関数から作る整関数 <InlineMath math="\xi(s)" /> に適用しました。<InlineMath math="\xi" /> は位数 <InlineMath math="1" /> で、零点にわたる積で表されます。この表示が素数の分布と零点を結びつけ、1896年の素数定理の証明につながりました。</p>
            </ContentBox>
            <p className="leading-relaxed">増大の速さに制限のある整関数は、零点の情報からほぼ完全に復元できます。三角関数の無限積表示は、その典型的な例です。</p>

            <ContentBox type="note" title="§7.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対数微分の高階導関数は零点だけで表される（Lemma 7.6-1）。</li>
                    <li>有限位数の整関数は <InlineMath math="z^m e^{Q}P" /> と分解され、<InlineMath math="\deg Q \le \rho" /> である（Theorem 7.6-1）。</li>
                    <li>非整数位数の整関数は無限個の零点をもつ（Corollary 7.6-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
