import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AnalyticAndTopologicalIndex() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">閉多様体上の楕円型作用素 <InlineMath math="P" /> の、核と余核は有限次元で、その次元の差が、解析的指数です。解析的指数は、作用素を連続的に変形しても変わらず、位相的な量だと予想されます。本節では、楕円型作用素の基本的な性質を述べ、解析的指数を定義し、ホッジの定理を使って、ド・ラーム作用素の指数を計算します。最後に、特性類の積分として定まる位相的指数を導入します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円型作用素の有限性と解析的指数</h2>
            <p className="leading-relaxed">楕円型作用素の理論の基本は、次の事実です。これは偏微分方程式論の結果で、ここでは主張のみを述べ、証明の概略を与えます。</p>

            <ContentBox type="proposition" title="Proposition 9.2-1 (楕円型作用素の基本性質)">
                <p>閉多様体上の楕円型作用素 <InlineMath math="P : \Gamma(E) \to \Gamma(F)" /> は、次を満たす。</p>
                <p>(1) <InlineMath math="\ker P" /> は有限次元で、滑らかな切断からなる。<InlineMath math="\ker P^*" /> も同様である。</p>
                <p>(2) <InlineMath math="L^2" /> 直交分解 <InlineMath math="\Gamma(F) = P(\Gamma(E)) \oplus \ker P^*" /> が成り立つ。</p>
                <p>(3) <InlineMath math="P^*P" /> の固有値は離散的で、各固有空間は有限次元であり、固有切断は滑らかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>楕円型であることから、局所的な逆作用素（パラメトリクス）<InlineMath math="Q" /> が構成でき、<InlineMath math="QP = I - R_1" />、<InlineMath math="PQ = I - R_2" /> で、<InlineMath math="R_1,R_2" /> は滑らかな核をもつ作用素（したがってコンパクト）である。<InlineMath math="P" /> は、ソボレフ空間 <InlineMath math="H^{m}(E) \to L^2(F)" /> の有界作用素で、<InlineMath math="R_1" /> のコンパクト性により、核が有限次元で、像が閉になる。楕円型正則性により、<InlineMath math="Pu \in C^\infty" /> ならば <InlineMath math="u \in C^\infty" /> で、(1) が従う。(2) は、像が閉であることと、像の直交補空間が <InlineMath math="\ker P^*" /> であることによる。(3) は、<InlineMath math="P^*P + 1" /> の逆作用素が、コンパクトな自己共役作用素になることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで、指数を定義できます。</p>

            <ContentBox type="definition" title="Definition 9.2-1 (解析的指数)">
                <p>閉多様体上の楕円型作用素 <InlineMath math="P : \Gamma(E) \to \Gamma(F)" /> の<b>解析的指数（analytic index）</b>を、次で定める。</p>
                <BlockMath math="\mathrm{ind}(P) = \dim\ker P - \dim\ker P^*" />
                <p>Proposition 9.2-1 (2) により、<InlineMath math="\ker P^*" /> は、<InlineMath math="P" /> の余核 <InlineMath math="\Gamma(F)/P(\Gamma(E))" /> と同型である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-1 (自己共役な作用素と円周)">
                <p><InlineMath math="E = F" /> で <InlineMath math="P = P^*" /> ならば <InlineMath math="\mathrm{ind}(P) = 0" /> である。たとえば、ホッジ・ラプラシアン <InlineMath math="\Delta" /> の指数は <InlineMath math="0" /> である。</p>
                <p>円周上のド・ラーム作用素 <InlineMath math="D f = f'dx" />（Example 9.1-3）では、<InlineMath math="\ker D" /> は定数関数（1次元）、<InlineMath math="D^*(g\,dx) = -g'" /> の核 <InlineMath math="\ker D^*" /> は定数 <InlineMath math="g" />（1次元）で、<InlineMath math="\mathrm{ind}(D) = 1 - 1 = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">指数は、作用素の連続的な変形で変わりません。</p>

            <ContentBox type="proposition" title="Proposition 9.2-2 (指数の安定性)">
                <p>(1) 楕円型作用素の族 <InlineMath math="P_t" />（<InlineMath math="t \in [0,1]" />、係数が <InlineMath math="t" /> に連続に依存し、同じ階数）に対し、<InlineMath math="\mathrm{ind}(P_t)" /> は <InlineMath math="t" /> によらない。</p>
                <p>(2) <InlineMath math="P" /> が楕円型で、<InlineMath math="Q" /> が、より低階の微分作用素ならば、<InlineMath math="P + Q" /> は楕円型で、<InlineMath math="\mathrm{ind}(P+Q) = \mathrm{ind}(P)" /> である。特に、指数は、主シンボルだけに依存する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>(1) <InlineMath math="P_t : H^m \to L^2" /> は、ソボレフ空間のフレドホルム作用素で、<InlineMath math="t" /> について、作用素ノルムで連続である。<InlineMath math="P = P_{t_0}" /> に対し、<InlineMath math="N = \ker P" />、<InlineMath math="C" /> を像の補空間とする。<InlineMath math="P : N^\perp \to \mathrm{ran}\,P" /> は同型で、<InlineMath math="P_t" /> が近ければ、<InlineMath math="N^\perp \to \mathrm{ran}\,P" /> への射影を合成した写像も同型である。したがって、<InlineMath math="P_t" /> の指数は、有限次元の写像 <InlineMath math="N \to C" /> の指数 <InlineMath math="\dim N - \dim C" /> と等しく、<InlineMath math="t_0" /> の近くで一定である。区間 <InlineMath math="[0,1]" /> は連結なので、全体で一定である。</p>
                <p>(2) 主シンボルは <InlineMath math="P" /> と同じなので、<InlineMath math="P + tQ" /> は、すべての <InlineMath math="t" /> で楕円型で、(1) を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホッジの定理とド・ラーム作用素の指数</h2>
            <p className="leading-relaxed">ド・ラーム作用素の指数は、ホッジの定理を通じて、オイラー標数に結びつきます。<InlineMath math="\mathcal{H}^k = \{\alpha \in \Omega^k : \Delta\alpha = 0\}" /> を、調和形式の空間とします。</p>

            <ContentBox type="proposition" title="Proposition 9.2-3 (ホッジの定理)">
                <p>閉リーマン多様体 <InlineMath math="M" /> に対し、<InlineMath math="\mathcal{H}^k" /> は有限次元で、各ド・ラーム・コホモロジー類は、ただ1つの調和形式を含む。つまり、次の同型が成り立つ。</p>
                <BlockMath math="\mathcal{H}^k \cong H^k_{\mathrm{dR}}(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>コンパクト台の形式で <InlineMath math="\langle\Delta\alpha,\alpha\rangle = \|d\alpha\|^2 + \|d^*\alpha\|^2" /> なので、<InlineMath math="\Delta\alpha = 0" /> は、<InlineMath math="d\alpha = 0 = d^*\alpha" /> と同値である。<InlineMath math="\Delta" /> は楕円型で自己随伴なので、Proposition 9.2-1 により、<InlineMath math="\Omega^k = \mathcal{H}^k\oplus\Delta(\Omega^k)" /> で、<InlineMath math="\Delta(\Omega^k) \subset d\Omega^{k-1}\oplus d^*\Omega^{k+1}" /> である。閉形式 <InlineMath math="\alpha" /> を <InlineMath math="\alpha = h + d\beta + d^*\gamma" />（<InlineMath math="h \in \mathcal{H}^k" />）と分解する。<InlineMath math="d\alpha = 0" /> から <InlineMath math="dd^*\gamma = 0" /> で、<InlineMath math="\|d^*\gamma\|^2 = \langle dd^*\gamma,\gamma\rangle = 0" /> なので、<InlineMath math="d^*\gamma = 0" /> となり、<InlineMath math="\alpha \in \mathcal{H}^k\oplus d\Omega^{k-1}" /> である。また、調和形式 <InlineMath math="h = d\beta" /> ならば、<InlineMath math="\|h\|^2 = \langle d\beta,h\rangle = \langle\beta,d^*h\rangle = 0" /> なので、各類に調和形式がただ1つある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これを使って、ド・ラーム作用素の指数を、位相的に決定できます。</p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (ド・ラーム作用素の指数)">
                <p>閉リーマン多様体 <InlineMath math="M" /> に対し、<InlineMath math="D = d + d^* : \Omega^{\mathrm{ev}} \to \Omega^{\mathrm{odd}}" /> の解析的指数は、オイラー標数に等しい。</p>
                <BlockMath math="\mathrm{ind}(D) = \chi(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha \in \Omega^{\mathrm{ev}}" /> に対し、<InlineMath math="\|D\alpha\|^2 = \|d\alpha\|^2 + \|d^*\alpha\|^2 + 2\mathrm{Re}\langle d\alpha,d^*\alpha\rangle" /> で、<InlineMath math="\langle d\alpha,d^*\alpha\rangle = \langle d^2\alpha,\alpha\rangle = 0" /> なので、<InlineMath math="\|D\alpha\|^2 = \|d\alpha\|^2 + \|d^*\alpha\|^2" /> である。よって、<InlineMath math="\displaystyle \ker D = \bigoplus_{k\,\mathrm{even}}\mathcal{H}^k" /> である。同様に、<InlineMath math="D^* = d + d^*" />（奇数次から偶数次）の核は、<InlineMath math="\displaystyle \bigoplus_{k\,\mathrm{odd}}\mathcal{H}^k" /> である。Proposition 9.2-3 により、次を得る。</p>
                <BlockMath math="\mathrm{ind}(D) = \sum_{k\,\mathrm{even}}b_k - \sum_{k\,\mathrm{odd}}b_k = \chi(M)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面とトーラスを見ます。</p>

            <ContentBox type="example" title="Example 9.2-2 (球面とトーラス)">
                <p><InlineMath math="S^2" /> では <InlineMath math="b_0 = b_2 = 1" />、<InlineMath math="b_1 = 0" /> なので <InlineMath math="\mathrm{ind}(D) = 2" /> である。トーラス <InlineMath math="T^2" /> では <InlineMath math="b_0 = b_2 = 1" />、<InlineMath math="b_1 = 2" /> なので <InlineMath math="\mathrm{ind}(D) = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相的指数</h2>
            <p className="leading-relaxed">一般の位相的指数は、主シンボルが定めるK理論の類から定義されます。本書ではK理論を扱わないので、代表的な3つの作用素について、特性類の積分で与えます。そのために、特性類の多項式を用意します。</p>

            <ContentBox type="definition" title={<span>Definition 9.2-2 (チャーン指標・トッド類・<InlineMath math="L" /> 類)</span>}>
                <p>複素ベクトル束 <InlineMath math="E" /> に対し、チャーン指標 <InlineMath math="\mathrm{ch}(E)" /> とトッド類 <InlineMath math="\mathrm{Td}(E)" />、実ベクトル束 <InlineMath math="V" /> に対し、<InlineMath math="L" /> 類 <InlineMath math="L(V)" /> を、次数4までの部分で次のように定める。</p>
                <BlockMath math="\begin{aligned} \mathrm{ch}(E) &= r + c_1 + \tfrac12(c_1^2 - 2c_2) + \cdots \\ \mathrm{Td}(E) &= 1 + \tfrac12c_1 + \tfrac1{12}(c_1^2 + c_2) + \cdots \\ L(V) &= 1 + \tfrac13p_1 + \cdots \end{aligned}" />
                <p>ここで <InlineMath math="r = \mathrm{rank}\,E" /> である。直線束 <InlineMath math="L" /> では、<InlineMath math="\mathrm{ch}(L) = e^{c_1(L)}" />、<InlineMath math="\mathrm{Td}(L) = c_1/(1 - e^{-c_1})" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 9.2-3 (<InlineMath math="S^2" /> での計算)</span>}>
                <p><InlineMath math="S^2" /> では、<InlineMath math="H^4_{\mathrm{dR}} = 0" /> なので、次数 <InlineMath math="2" /> までを使う。<InlineMath math="x" /> を、<InlineMath math="\displaystyle \int_{S^2}x = 1" /> となるクラスとすると、<InlineMath math="c_1(L_k) = kx" />（Proposition 8.3-2）、<InlineMath math="c_1(TS^2) = 2x" /> なので、<InlineMath math="\mathrm{ch}(L_k) = 1 + kx" />、<InlineMath math="\mathrm{Td}(TS^2) = 1 + x" /> で、次を得る。</p>
                <BlockMath math="\int_{S^2}\mathrm{ch}(L_k)\,\mathrm{Td}(TS^2) = \int_{S^2}(k+1)x = k + 1" />
            </ContentBox>
            <p className="leading-relaxed">次に、3つの作用素の位相的指数を、これらの積分として定義します。</p>

            <ContentBox type="definition" title="Definition 9.2-3 (位相的指数)">
                <p>閉多様体 <InlineMath math="M" /> 上の次の作用素に対し、<b>位相的指数（topological index）</b> <InlineMath math="\mathrm{ind}_{\mathrm{top}}" /> を、次の特性類の積分で定める。</p>
                <p>(1) ド・ラーム作用素 <InlineMath math="D" />（<InlineMath math="\dim M = 2m" />、向き付け可能）：<InlineMath math="\mathrm{ind}_{\mathrm{top}}(D) = \displaystyle\int_Me(TM)" />。</p>
                <p>(2) 符号数作用素 <InlineMath math="D_{\mathrm{sig}}" />（<InlineMath math="\dim M = 4k" />、向き付け可能）：<InlineMath math="\mathrm{ind}_{\mathrm{top}}(D_{\mathrm{sig}}) = \displaystyle\int_ML(TM)" />。</p>
                <p>(3) ドルボー作用素 <InlineMath math="\bar\partial_L" />（リーマン面 <InlineMath math="\Sigma" /> 上の直線束 <InlineMath math="L" />）：<InlineMath math="\mathrm{ind}_{\mathrm{top}}(\bar\partial_L) = \displaystyle\int_\Sigma\mathrm{ch}(L)\,\mathrm{Td}(T\Sigma)" />。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 9.2-4 (ド・ラーム作用素と <InlineMath math="S^2" /> 上のドルボー作用素)</span>}>
                <p>(1) では、Theorem 8.4-1 により <InlineMath math="\mathrm{ind}_{\mathrm{top}}(D) = \chi(M)" /> で、Theorem 9.2-1 により、<InlineMath math="\mathrm{ind}(D) = \chi(M)" /> なので、<InlineMath math="\mathrm{ind}(D) = \mathrm{ind}_{\mathrm{top}}(D)" /> が成り立つ。</p>
                <p>(3) で <InlineMath math="\Sigma = S^2" />、<InlineMath math="L = L_k" /> とすると、Example 9.2-3 により <InlineMath math="\mathrm{ind}_{\mathrm{top}} = k + 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">補足を述べます。</p>

            <ContentBox type="remark" title="位相的指数の一般的な定義">
                <p>一般の楕円型作用素 <InlineMath math="P" /> では、主シンボル <InlineMath math="\sigma(P)" /> が、<InlineMath math="T^*M" /> の外側で同型になる、<InlineMath math="E,F" /> の引き戻しの間の写像を定め、コンパクト台のK理論の類 <InlineMath math="[\sigma(P)] \in K(T^*M)" /> を与えます。位相的指数は、この類から、チャーン指標とトッド類を使って定義されます。上の Definition 9.2-3 は、この一般的な定義を、3つの作用素の場合に書き下したものです。この一般の定義は、K理論を用いるため、本書では扱いません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>閉多様体上の楕円型作用素は、核と余核が有限次元で、解析的指数 <InlineMath math="\mathrm{ind}(P) = \dim\ker P - \dim\ker P^*" /> が定まり、連続な変形と低階の摂動（せつどう）で不変である（Definition 9.2-1、Proposition 9.2-2）。</li>
                    <li>ホッジの定理により、ド・ラーム作用素の指数は <InlineMath math="\chi(M)" /> に等しい（Proposition 9.2-3、Theorem 9.2-1）。</li>
                    <li>位相的指数は、特性類の積分として定義され、ド・ラーム作用素では、解析的指数と一致する（Definition 9.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
