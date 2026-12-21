import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RelationToBCHCodes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">RS 符号は、多項式の評価値として定義されましたが、評価点を体の乗法群の生成元の冪にとると、巡回符号になります。しかも、それは、第 5 章の BCH 符号の特別な場合、つまり、拡大次数が <InlineMath math="m = 1" /> の場合に一致します。</p>

            <p className="leading-relaxed">この節では、まず、RS 符号を巡回符号として特徴づけます。次に、逆向きに、2 元の BCH 符号を、拡大体上の RS 符号の部分符号として見直します。この見方から、BCH 限界の別証明と、RS 符号の 2 元符号への連接が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">巡回符号としての RS 符号</h2>

            <p className="leading-relaxed">以下、<InlineMath math="\alpha" /> を <InlineMath math="\mathbb{F}_q^{\times}" /> の生成元、<InlineMath math="n = q - 1" /> とします。符号語 <InlineMath math="c = (c_0, \ldots, c_{n-1})" /> を、<InlineMath math="c_i = f(\alpha^i)" /> と書き、多項式 <InlineMath math="\displaystyle c(x) = \sum_i c_i x^i" /> と同一視します。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (RS 符号は BCH 符号)">
                <p><InlineMath math="n = q - 1" />、評価点 <InlineMath math="\alpha^0, \alpha^1, \ldots, \alpha^{n-1}" /> の <InlineMath math="\mathrm{RS}_q(n, k)" /> は、生成多項式</p>
                <BlockMath math="g(x) = \prod_{i=1}^{n-k} (x - \alpha^i)" />
                <p>の巡回符号で、設計距離 <InlineMath math="n - k + 1" /> の狭義の BCH 符号に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>符号語 <InlineMath math="c" /> に対応する <InlineMath math="\displaystyle f = \sum_{l=0}^{k-1} f_l x^l" /> について、<InlineMath math="1 \le j \le n - k" /> のとき、次の計算ができる。</p>
                <BlockMath math="\begin{aligned} c(\alpha^j) &= \sum_{i=0}^{n-1} f(\alpha^i)\,\alpha^{ij} \\ &= \sum_{l=0}^{k-1} f_l \\ &\qquad \times \sum_{i=0}^{n-1} \alpha^{i(l+j)} \end{aligned}" />
                <p><InlineMath math="1 \le l + j \le n - 1" /> なので、<InlineMath math="\alpha^{l+j} \ne 1" /> であり、等比級数の和は <InlineMath math="\displaystyle \sum_{i=0}^{n-1} (\alpha^{l+j})^i = \dfrac{(\alpha^{l+j})^n - 1}{\alpha^{l+j} - 1} = 0" /> である。したがって、<InlineMath math="c(\alpha^j) = 0" />（<InlineMath math="1 \le j \le n - k" />）である。</p>
                <p className="mt-2">これは、<InlineMath math="c" /> が <InlineMath math="g" /> で割り切れること、すなわち <InlineMath math="c" /> が、生成多項式 <InlineMath math="g" />（次数 <InlineMath math="n - k" />）の巡回符号 <InlineMath math="C_g" /> に属することを示す。<InlineMath math="C_g" /> の次元は <InlineMath math="n - (n - k) = k" /> で、<InlineMath math="\mathrm{RS}_q(n, k)" /> の次元も <InlineMath math="k" /> なので、両者は一致する。<InlineMath math="m = 1" /> のとき、<InlineMath math="m_{\alpha^i} = x - \alpha^i" /> なので、<InlineMath math="g" /> は、連続する <InlineMath math="n - k" /> 個の根をもつ BCH 符号の生成多項式で、設計距離は <InlineMath math="n - k + 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.3-1 (F_7 上の [6, 2, 5] 符号)">
                <p><InlineMath math="q = 7" />、<InlineMath math="\alpha = 3" />、<InlineMath math="n = 6" />、<InlineMath math="k = 2" /> とする。根は <InlineMath math="3, 3^2, 3^3, 3^4 = 3, 2, 6, 4" /> で、生成多項式は次のとおりである。</p>
                <BlockMath math="\begin{aligned} g(x) &= (x - 3)(x - 2)(x - 6)(x - 4) \\ &= x^4 + 6x^3 + 3x^2 + 2x + 4 \end{aligned}" />
                <p>次元は <InlineMath math="6 - 4 = 2" />、最小距離は <InlineMath math="6 - 2 + 1 = 5" /> で、<InlineMath math="[6, 2, 5]_7" /> 符号である。符号語 <InlineMath math="g(x)" /> の重みは 5 で、係数 <InlineMath math="(4, 2, 3, 6, 1, 0)" /> のうち 0 が 1 個である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分体部分符号</h2>

            <p className="leading-relaxed">2 元の BCH 符号は、拡大体 <InlineMath math="\mathbb{F}_{2^m}" /> の根をもつ符号ですが、符号語の係数はすべて <InlineMath math="\mathbb{F}_2" /> の元です。同じ根をもつ <InlineMath math="\mathbb{F}_{2^m}" /> 上の符号は、RS 符号です。この 2 つの関係を述べます。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (BCH 符号は RS 符号の部分体部分符号)">
                <p><InlineMath math="n = 2^m - 1" /> の 2 元狭義の BCH 符号 <InlineMath math="C_{\mathrm{BCH}}" /> は、同じ根 <InlineMath math="\alpha, \ldots, \alpha^{\delta-1}" /> をもつ <InlineMath math="\mathbb{F}_{2^m}" /> 上の RS 符号 <InlineMath math="C_{\mathrm{RS}}" /> の、<InlineMath math="\mathbb{F}_2^{\,n}" /> に入る符号語の全体に等しい。</p>
                <BlockMath math="C_{\mathrm{BCH}} = C_{\mathrm{RS}} \cap \mathbb{F}_2^{\,n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c \in \mathbb{F}_2^n" /> について、<InlineMath math="c \in C_{\mathrm{BCH}}" /> は <InlineMath math="c(\alpha^j) = 0\ (1 \le j \le \delta - 1)" /> と同値である（Theorem 4.5-2）。一方、<InlineMath math="C_{\mathrm{RS}}" /> は、係数が <InlineMath math="\mathbb{F}_{2^m}" /> の元の <InlineMath math="c" /> で、同じ条件 <InlineMath math="c(\alpha^j) = 0" /> を満たすもの全体である（Theorem 6.3-1）。2 つの違いは、<InlineMath math="c" /> の係数をとる体だけなので、係数が <InlineMath math="\mathbb{F}_2" /> に入るものを選べば、一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.3-2 ([15, 7, 5] 符号と RS 符号)">
                <p><InlineMath math="\mathbb{F}_{16}" /> 上の <InlineMath math="n = 15" />、<InlineMath math="\delta = 5" /> の RS 符号は、<InlineMath math="k = 15 - 4 = 11" /> で、<InlineMath math="[15, 11, 5]_{16}" /> 符号である。Example 5.2-1 の 2 元 <InlineMath math="[15, 7, 5]" /> BCH 符号は、この符号に含まれる。次元は 11 と 7 で、2 元の部分符号の次元が小さくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">この関係から、BCH 限界が、別の方法で証明できます。部分符号の最小距離は、元の符号以上だからです。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (BCH 限界の別証明)">
                <p>設計距離 <InlineMath math="\delta" /> の 2 元狭義の BCH 符号の最小距離は、<InlineMath math="\delta" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 6.3-1 により、<InlineMath math="C_{\mathrm{BCH}} \subset C_{\mathrm{RS}}" /> である。Theorem 6.2-1 と Theorem 6.3-1 により、<InlineMath math="C_{\mathrm{RS}}" /> の最小距離は <InlineMath math="n - k + 1 = \delta" /> である。部分符号の 0 でない符号語は、元の符号の符号語でもあるので、重みは <InlineMath math="\delta" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.3-3 ([15, 7] 符号の最小距離)">
                <p>Example 6.3-2 の包含 <InlineMath math="C_{\mathrm{BCH}} \subset C_{\mathrm{RS}}" /> により、<InlineMath math="[15, 7]" /> BCH 符号の最小距離は、<InlineMath math="[15, 11, 5]_{16}" /> 符号の最小距離 5 以上である。これは、Example 5.3-2 の結果と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">逆向きの操作も重要です。大きな体 <InlineMath math="\mathbb{F}_{2^m}" /> 上の RS 符号を、各記号を <InlineMath math="m" /> ビットに展開して、2 元の符号として使います。これを、連接といいます。</p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (RS 符号の 2 元への連接)">
                <p><InlineMath math="[n, k, d]_{2^m}" /> の RS 符号の各記号を、<InlineMath math="\mathbb{F}_{2^m}" /> の <InlineMath math="\mathbb{F}_2" /> 上の基底により <InlineMath math="m" /> ビットに展開すると、2 元の <InlineMath math="[mn, mk]" /> 線形符号が得られる。この符号は、長さ <InlineMath math="m" /> 以下の連続した誤り（バースト）が、高々 2 個の記号にしか影響しないので、バーストに強い。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{F}_{2^m}" /> は、<InlineMath math="\mathbb{F}_2" /> 上の <InlineMath math="m" /> 次元ベクトル空間である。基底を 1 つ決めると、<InlineMath math="\mathbb{F}_{2^m}" /> の記号が <InlineMath math="\mathbb{F}_2^m" /> のベクトルに 1 対 1 で対応し、和が保たれる。したがって、符号語の和が、展開した語の和に対応し、2 元の線形符号が得られる。次元は、元の符号の <InlineMath math="\mathbb{F}_2" /> 上の次元 <InlineMath math="mk" /> である。</p>
                <p className="mt-2">長さ <InlineMath math="m" /> 以下のバーストは、連続する高々 <InlineMath math="m" /> ビットに入る。各記号は <InlineMath math="m" /> ビットなので、連続する <InlineMath math="m" /> ビットは、高々 2 個の隣り合う記号にまたがる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.3-4 (F_8 上の [7, 3, 5] 符号の展開)">
                <p><InlineMath math="\mathbb{F}_8" /> 上の <InlineMath math="[7, 3, 5]_8" /> の RS 符号から、<InlineMath math="m = 3" /> として、2 元の <InlineMath math="[21, 9]" /> 線形符号が得られる。元の符号は、<InlineMath math="\lfloor (5 - 1)/2 \rfloor = 2" /> 個の記号の誤りを訂正できる。</p>
                <p className="mt-2">長さ 3 のバーストは、高々 2 個の記号にしか影響しないので、必ず訂正できる。一方、バーストでない 3 個のビット誤りが、3 個の異なる記号に入ると、訂正できないことがある。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="連接符号と BCH 符号の位置づけ">
                <p>Proposition 6.3-2 の連接は、CD の CIRC 符号や、衛星通信の標準規格で使われています。そこでは、短い 2 元符号（内符号）の外側に、RS 符号（外符号）をかけて、ランダムな誤りと、連続した誤りの両方に備えます。</p>
                <p>BCH 符号は、RS 符号の部分体部分符号として、2 元の符号長に合わせたまま、少ない検査記号で誤りを訂正するのに向いています。RS 符号は、符号長が体の大きさで決まりますが、BCH 符号は、小さい体の上で、同じ根を使って、2 元の長い符号を作れます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、RS 符号が BCH 符号であることと、BCH 符号が RS 符号の部分符号であることを示しました。次の節では、RS 符号の復号を、ユークリッドの互除法で行う方法を述べます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n = q - 1" /> の RS 符号は、<InlineMath math="\displaystyle g = \prod_{i=1}^{n-k}(x - \alpha^i)" /> の巡回符号で、BCH 符号である（Theorem 6.3-1）。</li>
                    <li>2 元の BCH 符号は、RS 符号の部分体部分符号で、BCH 限界の別証明が得られる（Proposition 6.3-1、Corollary 6.3-1）。</li>
                    <li>RS 符号の記号をビットに展開すると、バーストに強い 2 元符号になる（Proposition 6.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
