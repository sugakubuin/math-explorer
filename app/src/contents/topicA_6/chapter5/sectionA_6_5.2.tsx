import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConstructionOfBCHCodes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§4.5 で、巡回符号が拡大体の根の集合で決まることを見ました。根の集合を自由に選べるなら、誤りを何個まで訂正したいかを先に決めて、それに合う根の集合を選ぶ、という設計ができそうです。これが BCH 符号（Bose–Chaudhuri–Hocquenghem 符号）の考え方です。</p>

            <p className="leading-relaxed">この節では、連続した番号の冪を根にもつ巡回符号として BCH 符号を定義し、符号の次元を見積もります。最小距離が、根の連続個数から保証されることは、次の節で示します。ここでは、まず構成の仕方と、ハミング符号との関係を確認します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">BCH 符号の定義</h2>

            <p className="leading-relaxed"><InlineMath math="\gcd(n, q) = 1" /> とし、<InlineMath math="m" /> を <InlineMath math="q" /> に関する <InlineMath math="n" /> の位数、<InlineMath math="\alpha \in \mathbb{F}_{q^m}" /> を原始 <InlineMath math="n" /> 乗根とします（Definition 4.5-1）。連続する <InlineMath math="\delta - 1" /> 個の冪を根にもつ、最小次数の多項式は、次のように作れます。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (BCH 符号)">
                <p>整数 <InlineMath math="b \ge 0" /> と <InlineMath math="\delta \ge 2" /> に対し、次の多項式 <InlineMath math="g" /> を生成多項式とする長さ <InlineMath math="n" /> の巡回符号を、<b>BCH 符号</b>といい、<InlineMath math="\delta" /> をその<b>設計距離</b>という。</p>
                <BlockMath math="g(x) = \operatorname{lcm}\bigl( m_{\alpha^b}(x),\ m_{\alpha^{b+1}}(x),\ \ldots,\ m_{\alpha^{b+\delta-2}}(x) \bigr)" />
                <p><InlineMath math="b = 1" /> のものを<b>狭義</b>の BCH 符号、<InlineMath math="n = q^m - 1" /> のものを<b>原始</b>の BCH 符号という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (2 元 [15, 7] BCH 符号)">
                <p><InlineMath math="q = 2" />、<InlineMath math="n = 15" />、<InlineMath math="b = 1" />、<InlineMath math="\delta = 5" /> とする。根は <InlineMath math="\alpha, \alpha^2, \alpha^3, \alpha^4" /> で、<InlineMath math="m_{\alpha^2} = m_{\alpha^4} = m_\alpha" /> なので、</p>
                <BlockMath math="g = m_\alpha\, m_{\alpha^3} = (x^4 + x + 1)(x^4 + x^3 + x^2 + x + 1)" />
                <p>である（Example 5.1-3、5.1-4）。展開すると、次のとおりである。</p>
                <BlockMath math="g(x) = x^8 + x^7 + x^6 + x^4 + 1" />
                <p>次数が 8 なので、次元は <InlineMath math="k = 15 - 8 = 7" /> で、<InlineMath math="[15, 7]" /> 符号である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次元の見積もりとハミング符号</h2>

            <p className="leading-relaxed">2 元で狭義の BCH 符号を考えると、生成多項式の次数、すなわち検査記号の個数を、設計距離から簡単に見積もれます。誤りを <InlineMath math="t" /> 個訂正するのに、検査記号がいくつ必要かを知る手がかりになります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (次元の下界)">
                <p>2 元で狭義、原始の BCH 符号で <InlineMath math="\delta = 2t + 1" /> のとき、<InlineMath math="n = 2^m - 1" /> として、次が成り立つ。</p>
                <BlockMath math="\deg g \le mt, \qquad k \ge n - mt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>根は <InlineMath math="\alpha, \alpha^2, \ldots, \alpha^{2t}" /> である。2 元では、<InlineMath math="\alpha^{2i}" /> は <InlineMath math="\alpha^i" /> の共役なので、<InlineMath math="m_{\alpha^{2i}} = m_{\alpha^i}" /> である（Theorem 5.1-1）。したがって、<InlineMath math="g = \operatorname{lcm}(m_\alpha, m_{\alpha^3}, \ldots, m_{\alpha^{2t-1}})" /> で、奇数番の <InlineMath math="t" /> 個だけを考えればよい。各 <InlineMath math="m_{\alpha^i}" /> の次数は <InlineMath math="d \le m" /> である（Theorem 5.1-1）。よって <InlineMath math="\deg g \le mt" /> で、<InlineMath math="k = n - \deg g \ge n - mt" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="n = 15" /> で、<InlineMath math="t = 1, 2, 3" /> の場合に、実際の次元と下界を比べます。</p>

            <ContentBox type="example" title="Example 5.2-2 (n = 15 の BCH 符号の次元)">
                <p><InlineMath math="n = 15" />、<InlineMath math="m = 4" /> である。各 <InlineMath math="t" /> の生成多項式は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} t = 1:\ & g = m_\alpha, & \deg g &= 4, & k &= 11, \\ t = 2:\ & g = m_\alpha m_{\alpha^3}, & \deg g &= 8, & k &= 7, \\ t = 3:\ & g = m_\alpha m_{\alpha^3} m_{\alpha^5}, & \deg g &= 10, & k &= 5 \end{aligned}" />
                <p>下界 <InlineMath math="n - mt" /> は <InlineMath math="11, 7, 3" /> である。<InlineMath math="t = 1, 2" /> では下界に一致し、<InlineMath math="t = 3" /> では、<InlineMath math="m_{\alpha^5} = x^2 + x + 1" /> の次数が 2 しかないため、実際の次元 5 が下界 3 より大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">設計距離が 3 の場合は、BCH 符号は、新しいものではなく、すでに知っているハミング符号になります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (δ = 3 の BCH 符号とハミング符号)">
                <p>2 元で狭義、原始の BCH 符号で <InlineMath math="\delta = 3" /> のものは、座標の並べ替えを除いて、ハミング符号 <InlineMath math="\mathrm{Ham}(m)" /> と一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g = m_\alpha" /> で、これは <InlineMath math="m" /> 次なので、次元は <InlineMath math="n - m = 2^m - 1 - m" /> である。<InlineMath math="c \in C" /> は <InlineMath math="c(\alpha) = 0" />、すなわち <InlineMath math="\displaystyle \sum_j c_j \alpha^j = 0" /> と同値である（Theorem 4.5-2）。</p>
                <p className="mt-2">各 <InlineMath math="\alpha^j" /> を、<InlineMath math="\mathbb{F}_2" /> 上の <InlineMath math="m" /> 次元ベクトルとして書いて列に並べた <InlineMath math="m \times n" /> 行列を <InlineMath math="H" /> とすると、この条件は <InlineMath math="H c^{\top} = 0" /> である。Proposition 5.1-1 により、<InlineMath math="\alpha^0, \ldots, \alpha^{n-1}" /> は、0 でない元すべてを 1 回ずつとる。したがって、<InlineMath math="H" /> の列は、0 でない <InlineMath math="m" /> 次元ベクトルすべてを 1 回ずつ並べたもので、これは <InlineMath math="\mathrm{Ham}(m)" /> の検査行列である（§2.5）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.2-3 (n = 7 の BCH 符号)">
                <p><InlineMath math="n = 7" />、<InlineMath math="q = 2" />、<InlineMath math="\delta = 3" /> とする。<InlineMath math="g = m_\alpha = x^3 + x + 1" /> で、<InlineMath math="[7, 4]" /> 符号である。Example 5.1-1 の表のベクトルを、<InlineMath math="\alpha^0, \ldots, \alpha^6" /> の順に列にすると、検査行列は次のとおりである。</p>
                <BlockMath math="H = \begin{pmatrix} 1 & 0 & 0 & 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 & 1 & 1 & 1 \end{pmatrix}" />
                <p>列は、0 でない 3 次元ベクトル 7 個をすべて並べたもので、<InlineMath math="[7, 4]" /> ハミング符号の検査行列である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="設計距離と実際の最小距離">
                <p>設計距離 <InlineMath math="\delta" /> は、符号を設計するときの目標で、実際の最小距離 <InlineMath math="d" /> は <InlineMath math="d \ge \delta" /> になります（次の節）。多くの場合は <InlineMath math="d = \delta" /> ですが、<InlineMath math="d > \delta" /> となる場合もあります。</p>
                <p>また、同じ <InlineMath math="n" /> の BCH 符号は、<InlineMath math="\delta" /> を大きくするほど次元が減り、より多くの誤りを訂正できる入れ子の列になります。<InlineMath math="n = 15" /> の 2 元符号では、<InlineMath math="k = 11, 7, 5" /> と減っていきます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、BCH 符号を、連続する根をもつ巡回符号として定義し、次元を見積もりました。次の節では、設計距離が、実際に最小距離の下界になることを、ヴァンデルモンドの行列式を使って示します。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>BCH 符号は、連続する <InlineMath math="\delta - 1" /> 個の冪を根にもつ巡回符号で、<InlineMath math="g = \operatorname{lcm}(m_{\alpha^b}, \ldots, m_{\alpha^{b+\delta-2}})" /> である（Definition 5.2-1）。</li>
                    <li>2 元で <InlineMath math="\delta = 2t + 1" /> のとき、<InlineMath math="k \ge n - mt" /> である（Proposition 5.2-1）。</li>
                    <li><InlineMath math="\delta = 3" /> の 2 元 BCH 符号は、ハミング符号である（Proposition 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
