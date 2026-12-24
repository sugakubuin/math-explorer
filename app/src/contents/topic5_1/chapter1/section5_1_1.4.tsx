import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MarcinkiewiczInterpolation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">リース＝トーリンの補間定理は、強型（<InlineMath math="L^p \to L^q" /> の有界性）の評価どうしを補間するものでした。ところが、調和解析で重要な作用素には、端の評価が強型でなく、弱型（<InlineMath math="L^1" /> から弱 <InlineMath math="L^1" /> への有界性）にしかならないものが多くあります。ハーディ＝リトルウッドの極大作用素や、特異積分作用素が、その例です。この節では、弱型の評価から強型の評価を導く、マルチンキェヴィッチの補間定理を証明します。</p>

            <p className="leading-relaxed">リース＝トーリンの定理が複素解析（三線定理）を使うのに対し、この定理は、関数を高さで切り分けて、分布関数だけを使う、実変数の議論で証明されます。そのかわり、作用素に線形性を要求せず、劣線形性（和に対する不等式）だけで十分です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分布関数と弱 <InlineMath math="L^p" /></h2>

            <p className="leading-relaxed">まず、関数の大きさを測る道具として、分布関数を導入します。</p>

            <ContentBox type="definition" title={<span>Definition 1.4-1 (分布関数と弱 <InlineMath math="L^p" />)</span>}>
                <p>可測関数 <InlineMath math="f" /> に対して、<InlineMath math="t > 0" /> における<b>分布関数</b>（ぶんぷかんすう、distribution function）を、次で定める。</p>
                <BlockMath math="\lambda_f(t) = \bigl|\{x : |f(x)| > t\}\bigr|" />
                <p><InlineMath math="1 \le p < \infty" /> に対して、次の量が有限である可測関数 <InlineMath math="f" /> の全体を<b>弱 <InlineMath math="L^p" /> 空間</b>（weak <InlineMath math="L^p" />）<InlineMath math="L^{p,\infty}" /> という。</p>
                <BlockMath math="\|f\|_{p,\infty} = \sup_{t > 0}\, t\, \lambda_f(t)^{1/p}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-1 (<InlineMath math="1/x" /> の分布関数)</span>}>
                <p><InlineMath math="n = 1" />、<InlineMath math="f(x) = 1/x" />（<InlineMath math="x \ne 0" />）とする。<InlineMath math="|f(x)| > t" /> となるのは <InlineMath math="0 < |x| < 1/t" /> のときで、<InlineMath math="\lambda_f(t) = 2/t" /> である。よって <InlineMath math="t\, \lambda_f(t) = 2" /> で、<InlineMath math="\|f\|_{1,\infty} = 2" /> である。一方、<InlineMath math="\displaystyle \int |f|\, dx = \infty" /> なので、<InlineMath math="f \notin L^1" /> である。このように、<InlineMath math="L^1 \subsetneq L^{1,\infty}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の不等式は、<InlineMath math="L^p" /> ノルムが分布関数で表されること、および弱 <InlineMath math="L^p" /> が <InlineMath math="L^p" /> より広いことの基礎になります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (分布関数による表示とチェビシェフの不等式)">
                <p><InlineMath math="1 \le p < \infty" /> とする。可測関数 <InlineMath math="f" /> について、次が成り立つ。</p>
                <BlockMath math="\|f\|_p^p = p \int_0^\infty t^{p-1} \lambda_f(t)\, dt" />
                <p>特に、<InlineMath math="\lambda_f(t) \le \|f\|_p^p / t^p" /> であり、<InlineMath math="L^p \subset L^{p,\infty}" /> かつ <InlineMath math="\|f\|_{p,\infty} \le \|f\|_p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle |f(x)|^p = p \displaystyle \int_0^{|f(x)|} t^{p-1}\, dt = p \int_0^\infty t^{p-1} \mathbf{1}_{\{|f(x)| > t\}}\, dt" /> である。両辺を <InlineMath math="x" /> で積分し、トネリの定理で順序を交換すると、第 1 式を得る。不等式は、<InlineMath math="\displaystyle \lambda_f(t)\, t^p \le \displaystyle \int_{\{|f| > t\}} |f|^p\, dx \le \|f\|_p^p" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分布関数の式を、具体的な関数で確かめます。</p>

            <ContentBox type="example" title={<span>Example 1.4-2 (分布関数による <InlineMath math="L^2" /> ノルムの計算)</span>}>
                <p><InlineMath math="f(x) = e^{-|x|}" /> とする。<InlineMath math="t \in (0, 1)" /> で <InlineMath math="\lambda_f(t) = 2 \log(1/t)" />、<InlineMath math="t \ge 1" /> で <InlineMath math="0" /> である。Proposition 1.4-1 の式で <InlineMath math="p = 2" /> とすると、次のようになる。</p>
                <BlockMath math="\begin{aligned} \|f\|_2^2 &= 2 \int_0^1 t \cdot 2 \log \frac{1}{t}\, dt \\ &= 4 \cdot \frac{1}{4} = 1 \end{aligned}" />
                <p>直接の計算 <InlineMath math="\displaystyle \int e^{-2|x|}\, dx = 1" /> と一致する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルチンキェヴィッチの補間定理</h2>

            <p className="leading-relaxed">作用素の条件を定めます。弱型の評価を考えるので、作用素は、劣線形であれば十分です。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (劣線形作用素と弱型・強型)">
                <p>可測関数の空間上で定義され、可測関数の値をとる作用素 <InlineMath math="T" /> が<b>劣線形</b>（れっせんけい、sublinear）であるとは、すべての <InlineMath math="f" />、<InlineMath math="g" /> と定数 <InlineMath math="c" /> について、次が成り立つことをいう。</p>
                <BlockMath math="|T(f + g)| \le |Tf| + |Tg|, \qquad |T(cf)| = |c|\, |Tf|" />
                <p><InlineMath math="1 \le p \le \infty" />、<InlineMath math="1 \le q < \infty" /> に対し、<InlineMath math="T" /> が<b>強 <InlineMath math="(p, q)" /> 型</b>であるとは <InlineMath math="\|Tf\|_q \le A \|f\|_p" /> が成り立つことをいい、<b>弱 <InlineMath math="(p, q)" /> 型</b>であるとは <InlineMath math="\|Tf\|_{q,\infty} \le A \|f\|_p" /> が成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (ハーディ＝リトルウッドの極大作用素)">
                <p>局所可積分関数 <InlineMath math="f" /> に対し、<InlineMath math="\displaystyle Mf(x) = \displaystyle \sup_{r > 0} \frac{1}{2r} \int_{x-r}^{x+r} |f(y)|\, dy" /> とおく。<InlineMath math="M" /> は、劣線形である。3-3 測度論 の §6.3 で、<InlineMath math="M" /> が弱 <InlineMath math="(1, 1)" /> 型（定数 <InlineMath math="3" />）であることを示した。また、<InlineMath math="\|Mf\|_\infty \le \|f\|_\infty" /> なので、強 <InlineMath math="(\infty, \infty)" /> 型（定数 <InlineMath math="1" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、この節の主題です。弱 <InlineMath math="(p_0, p_0)" /> 型と弱 <InlineMath math="(p_1, p_1)" /> 型から、中間のすべての <InlineMath math="p" /> で強 <InlineMath math="(p, p)" /> 型が得られます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (マルチンキェヴィッチの補間定理)">
                <p><InlineMath math="1 \le p_0 < p_1 \le \infty" /> とし、<InlineMath math="T" /> を劣線形作用素で、<InlineMath math="L^{p_0} + L^{p_1}" /> で定義されたものとする。<InlineMath math="T" /> が弱 <InlineMath math="(p_0, p_0)" /> 型（定数 <InlineMath math="A_0" />）かつ弱 <InlineMath math="(p_1, p_1)" /> 型（定数 <InlineMath math="A_1" />）ならば（<InlineMath math="p_1 = \infty" /> のときは、<InlineMath math="\|Tf\|_\infty \le A_1 \|f\|_\infty" />）、<InlineMath math="p_0 < p < p_1" /> のすべての <InlineMath math="p" /> について <InlineMath math="T" /> は強 <InlineMath math="(p, p)" /> 型である。定数は、<InlineMath math="p_1 < \infty" /> のとき、次で与えられる。</p>
                <BlockMath math="\|Tf\|_p \le 2 p^{1/p} \left( \frac{A_0^{p_0}}{p - p_0} + \frac{A_1^{p_1}}{p_1 - p} \right)^{1/p} \|f\|_p" />
                <p><InlineMath math="p_1 = \infty" /> のときは、次が成り立つ。</p>
                <BlockMath math="\|Tf\|_p \le 2 p^{1/p} \left( \frac{A_0^{p_0} A_1^{p - p_0}}{p - p_0} \right)^{1/p} \|f\|_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \in L^p" /> とし、<InlineMath math="t > 0" /> ごとに <InlineMath math="f" /> を高さ <InlineMath math="\gamma t" /> で切り分ける（<InlineMath math="\gamma > 0" /> は後で決める）。<InlineMath math="p_1 < \infty" /> の場合は、<InlineMath math="\gamma = 1" /> とし、次のようにおく。</p>
                <BlockMath math="f_t = f \mathbf{1}_{\{|f| > t\}}, \qquad g_t = f \mathbf{1}_{\{|f| \le t\}}" />
                <p className="mt-2"><InlineMath math="f_t \in L^{p_0}" />、<InlineMath math="g_t \in L^{p_1}" /> である（<InlineMath math="p_0 < p < p_1" /> による）。<InlineMath math="|Tf| \le |Tf_t| + |Tg_t|" /> なので、<InlineMath math="\{|Tf| > 2t\} \subset \{|Tf_t| > t\} \cup \{|Tg_t| > t\}" /> で、弱型の評価により次を得る。</p>
                <BlockMath math="\begin{aligned} \lambda_{Tf}(2t) &\le \frac{A_0^{p_0}}{t^{p_0}} \int_{\{|f| > t\}} |f|^{p_0}\, dx \\ &\quad + \frac{A_1^{p_1}}{t^{p_1}} \int_{\{|f| \le t\}} |f|^{p_1}\, dx \end{aligned}" />
                <p className="mt-2">Proposition 1.4-1 の式を <InlineMath math="Tf" /> に使うと、<InlineMath math="\displaystyle \|Tf\|_p^p = p\, 2^p \displaystyle \int_0^\infty t^{p-1} \lambda_{Tf}(2t)\, dt" /> である。右辺に上の評価を代入し、トネリの定理で <InlineMath math="t" /> と <InlineMath math="x" /> の積分の順序を交換する。第 1 項は、次のようになる。</p>
                <BlockMath math="\begin{aligned} &p\, 2^p A_0^{p_0} \int |f|^{p_0} \int_0^{|f|} t^{p - p_0 - 1}\, dt\, dx \\ &= \frac{p\, 2^p A_0^{p_0}}{p - p_0} \|f\|_p^p \end{aligned}" />
                <p className="mt-2">同様に、第 2 項は <InlineMath math="\displaystyle \int_{|f|}^\infty t^{p - p_1 - 1}\, dt = |f|^{p - p_1}/(p_1 - p)" /> から、<InlineMath math="p\, 2^p A_1^{p_1} \|f\|_p^p / (p_1 - p)" /> になる。両者を足して <InlineMath math="1/p" /> 乗すれば、主張の式を得る。</p>
                <p className="mt-2"><InlineMath math="p_1 = \infty" /> のときは、<InlineMath math="g_t = f \mathbf{1}_{\{|f| \le t/(2A_1)\}}" />、<InlineMath math="f_t = f - g_t" /> と切り分ける。<InlineMath math="\|Tg_t\|_\infty \le A_1 \|g_t\|_\infty \le t/2" /> なので、<InlineMath math="\{|Tg_t| > t/2\} = \emptyset" /> で、<InlineMath math="\displaystyle \lambda_{Tf}(t) \le \lambda_{Tf_t}(t/2) \le (2A_0/t)^{p_0} \displaystyle \int_{\{|f| > t/(2A_1)\}} |f|^{p_0}\, dx" /> である。これを <InlineMath math="\displaystyle \|Tf\|_p^p = p \displaystyle \int_0^\infty t^{p-1} \lambda_{Tf}(t)\, dt" /> に代入し、トネリの定理で順序を交換すると、<InlineMath math="t" /> の積分は <InlineMath math="\displaystyle \int_0^{2A_1|f|} t^{p - p_0 - 1}\, dt = (2A_1|f|)^{p - p_0}/(p - p_0)" /> となる。よって次を得る。</p>
                <BlockMath math="\|Tf\|_p^p \le \frac{p\, 2^p A_0^{p_0} A_1^{p - p_0}}{p - p_0}\, \|f\|_p^p" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の評価を、極大作用素に適用して確かめます。</p>

            <ContentBox type="example" title={<span>Example 1.4-4 (極大作用素の <InlineMath math="L^2" /> 評価)</span>}>
                <p>Example 1.4-3 の <InlineMath math="M" /> は、弱 <InlineMath math="(1, 1)" /> 型（<InlineMath math="A_0 = 3" />）かつ強 <InlineMath math="(\infty, \infty)" /> 型（<InlineMath math="A_1 = 1" />）である。Theorem 1.4-1 の <InlineMath math="p_1 = \infty" /> の評価に、<InlineMath math="p = 2" />、<InlineMath math="p_0 = 1" /> を代入すると、次のようになる。</p>
                <BlockMath math="\|Mf\|_2^2 \le \frac{2 \cdot 2^2 \cdot 3 \cdot 1}{2 - 1}\, \|f\|_2^2 = 24\, \|f\|_2^2" />
                <p>すなわち <InlineMath math="\|Mf\|_2 \le \sqrt{24}\, \|f\|_2" /> である。<InlineMath math="f = \mathbf{1}_{[0, 1]}" /> では、<InlineMath math="[0, 1]" /> 上で <InlineMath math="Mf = 1" />、<InlineMath math="|x| \ge 1" /> 側では <InlineMath math="1/(2x)" /> なので <InlineMath math="\displaystyle \|Mf\|_2^2 = 1 + 2 \displaystyle \int_1^\infty \frac{dx}{4x^2} = 3/2" /> で、<InlineMath math="\|f\|_2^2 = 1" /> である。評価は成り立つが、定理の定数は実際の値よりかなり大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">実際、補間で得られる定数は、最良とは限りません。それでも、<InlineMath math="L^p" /> 有界性の確立には十分です。</p>

            <ContentBox type="remark" title="マルチンキェヴィッチの定理とリース＝トーリンの定理">
                <p>2 つの補間定理は、次の点で使い分けられます。リース＝トーリンの定理は、線形作用素に対して、最良に近い定数（<InlineMath math="M_0^{1-\theta} M_1^\theta" />）を与えます。マルチンキェヴィッチの定理は、劣線形作用素にも使え、端の評価が弱型でも構いませんが、定数が大きくなります。また、前者は、対角でない <InlineMath math="(p, q)" />（<InlineMath math="p \ne q" />）も扱えます。後者にも、非対角の形（スタイン＝ワイス、ホルマンダーなどによる一般化）があります。次の章以降では、極大作用素と特異積分作用素の評価で、この定理を使います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、弱型の評価から強型の評価を導く道具を整えました。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分布関数 <InlineMath math="\lambda_f(t)" /> により <InlineMath math="\displaystyle \|f\|_p^p = p \int_0^\infty t^{p-1} \lambda_f(t)\, dt" /> と書ける（Proposition 1.4-1）。</li>
                    <li>弱 <InlineMath math="L^p" /> は <InlineMath math="L^p" /> を含む真に広い空間である（Example 1.4-1）。</li>
                    <li>弱 <InlineMath math="(p_0, p_0)" /> 型と弱 <InlineMath math="(p_1, p_1)" /> 型から、中間の <InlineMath math="p" /> での強 <InlineMath math="(p, p)" /> 型が従う（Theorem 1.4-1）。</li>
                    <li>作用素は線形でなく、劣線形であれば十分である（Definition 1.4-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
