import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1, Fig3_2_2 } from '../figures/Figures';

export default function ChannelCapacityComputation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、反復符号で誤り確率を下げると、率も下がることを見ました。それでは、誤りなく送れる速さには、本当に上限があるのでしょうか。あるとすれば、それは通信路のどんな量で決まるのでしょうか。この問いに対する答えが、<b>通信路容量</b>です。</p>

            <p className="leading-relaxed">この節では、通信路容量を、入力と出力の相互情報量を、入力の分布について最大にした値として定めます。それが実際に「誤りなく送れる最大の率」であることは、次の節で示します。ここでは、まず定義と基本的な性質を調べ、対称な通信路では、容量が簡単な式で計算できることを見ます。さらに、一般の通信路で、最大値を与える入力分布の条件を、KL ダイバージェンスで特徴づけます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">通信路容量の定義と性質</h2>

            <p className="leading-relaxed">通信路を固定すると、入力の分布 <InlineMath math="p(x)" /> を決めるたびに、<InlineMath math="(X, Y)" /> の結合分布が <InlineMath math="p(x) p(y \mid x)" /> で定まり、相互情報量 <InlineMath math="I(X; Y)" /> が決まります。通信路の側から見ると、入力の分布は、送り手が自由に選べるものです。そこで、最も多くの情報を運べる分布を選んだときの値を、通信路の性能と考えます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (通信路容量)">
                <p>離散無記憶通信路の<b>通信路容量</b>（channel capacity）を、入力分布 <InlineMath math="p(x)" /> についての相互情報量の最大値で定める。</p>
                <BlockMath math="C = \max_{p(x)} I(X; Y)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (雑音のない通信路、BSC、BEC の容量)">
                <p>(1) 雑音のない 2 元通信路（<InlineMath math="Y = X" />）では、<InlineMath math="I(X; Y) = H(X) \le 1" /> で、一様な入力で等号になる。よって <InlineMath math="C = 1" /> ビットである。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{BSC}(p)" /> では、<InlineMath math="H(Y \mid X) = h(p)" /> が入力によらないので、<InlineMath math="I(X; Y) = H(Y) - h(p) \le 1 - h(p)" /> である。一様な入力では <InlineMath math="Y" /> も一様になり、等号が成り立つ。よって次のとおりである。</p>
                <BlockMath math="C = 1 - h(p)" />
                <p>(3) <InlineMath math="\mathrm{BEC}(\alpha)" /> で <InlineMath math="P(X = 1) = q" /> とすると、<InlineMath math="Y" /> の分布は <InlineMath math="\bigl((1 - \alpha)(1 - q),\, \alpha,\, (1 - \alpha) q\bigr)" /> であり、<InlineMath math="H(Y) = h(\alpha) + (1 - \alpha) h(q)" />、<InlineMath math="H(Y \mid X) = h(\alpha)" /> となる。したがって、次が成り立つ。</p>
                <BlockMath math="I(X; Y) = (1 - \alpha) h(q) \le 1 - \alpha" />
                <p>等号は <InlineMath math="q = 1/2" /> で成り立つので、<InlineMath math="C = 1 - \alpha" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>Example 3.2-1 の容量を、誤り率 <InlineMath math="p" />（BEC では消失率 <InlineMath math="\alpha" />）の関数として描いたもの。BSC は <InlineMath math="1 - h(p)" />、BEC は <InlineMath math="1 - \alpha" /> である。</>}>
                <Fig3_2_1 />
            </Figure>

            <p className="leading-relaxed">Figure 3.2-1 のとおり、BSC の容量は <InlineMath math="p = 1/2" /> で 0 になります。このとき出力が入力と無関係になるからです。一方、<InlineMath math="p = 1" /> では、すべてのビットが必ず反転するだけなので、反転して読めば雑音がないのと同じで、容量は 1 に戻ります。また、同じ誤りの割合のとき、BEC の容量の方が大きいのは、壊れた位置がわかるからです。次の命題は、容量が正しく定まること（最大値が存在すること）と、基本的な範囲を示します。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (通信路容量の性質)">
                <p>離散無記憶通信路について、次が成り立つ。</p>
                <p>(1) 入力分布 <InlineMath math="p" /> の関数 <InlineMath math="p \mapsto I(X; Y)" /> は、連続かつ凹である。したがって、最大値が存在する。</p>
                <p>(2) 容量は次の範囲にある。</p>
                <BlockMath math="0 \le C \le \min\bigl(\log |\mathcal{X}|,\, \log |\mathcal{Y}|\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="I(X; Y) = H(Y) - H(Y \mid X)" /> と書く。<InlineMath math="\displaystyle q_p(y) = \sum_x p(x) p(y \mid x)" /> は <InlineMath math="p" /> の 1 次式なので、<InlineMath math="H(Y) = H(q_p)" /> が <InlineMath math="p" /> について凹であることを示せばよい。<InlineMath math="u" /> を <InlineMath math="\mathcal{Y}" /> 上の一様分布とすると、<InlineMath math="H(q) = \log |\mathcal{Y}| - D(q \,\|\, u)" /> であり、Proposition 1.2-1 により、<InlineMath math="D(q \,\|\, u)" /> は <InlineMath math="q" /> について凸である。したがって、<InlineMath math="H(q)" /> は凹であり、<InlineMath math="H(Y)" /> も <InlineMath math="p" /> について凹である。一方、<InlineMath math="\displaystyle H(Y \mid X) = \sum_x p(x) H\bigl(p(\cdot \mid x)\bigr)" /> は <InlineMath math="p" /> の 1 次式である。凹関数と 1 次式の差は凹なので、<InlineMath math="I(X; Y)" /> は凹である。</p>
                <p className="mt-2">連続性は、エントロピーが確率について連続であることによる。入力分布の集合 <InlineMath math="\{p : p(x) \ge 0,\, \sum p(x) = 1\}" /> は有界閉集合（コンパクト）なので、連続関数は最大値をとる。</p>
                <p className="mt-2">(2) <InlineMath math="I(X; Y) \ge 0" /> は Theorem 1.2-1 による。また <InlineMath math="I(X; Y) \le H(X) \le \log |\mathcal{X}|" /> と、<InlineMath math="I(X; Y) \le H(Y) \le \log |\mathcal{Y}|" /> が成り立つ。これらの最大値をとって、(2) を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">容量の性質を、BSC の入力分布を動かして確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (BSC(0.1) の入力分布を動かす)">
                <p><InlineMath math="\mathrm{BSC}(0.1)" /> で <InlineMath math="P(X = 1) = q" /> とする。出力の確率は <InlineMath math="P(Y = 1) = 0.1 + 0.8 q" /> なので、相互情報量は次のとおりである。</p>
                <BlockMath math="I(q) = h(0.1 + 0.8 q) - h(0.1)" />
                <p>ここで <InlineMath math="h(0.1) \approx 0.469" /> である。<InlineMath math="q = 0,\, 0.25,\, 0.5,\, 0.75,\, 1" /> のとき、<InlineMath math="I(q)" /> は、それぞれ <InlineMath math="0,\, 0.412,\, 0.531,\, 0.412,\, 0" /> ビットである。<InlineMath math="q = 1/2" /> で最大値 <InlineMath math="0.531 = 1 - h(0.1)" /> をとり、<InlineMath math="q = 1/2" /> について左右対称な、上に凸の曲線になる。Proposition 3.2-1 の凹性のとおりである。</p>
            </ContentBox>

            <Figure label="Figure 3.2-2" caption={<>Example 3.2-2 の <InlineMath math="I(q) = h(0.1 + 0.8q) - h(0.1)" />。<InlineMath math="q = 1/2" /> で最大値 0.531 をとる。</>}>
                <Fig3_2_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称通信路と最大値の条件</h2>

            <p className="leading-relaxed">BSC や BEC のように、2 つの入力の役割が対称な通信路では、一様な入力が最適になります。この性質を、行列で表現できる形に一般化したものが、対称通信路です。遷移確率を、行が入力、列が出力に対応する行列（<b>遷移行列</b>）として並べて考えます。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (対称通信路)">
                <p>遷移行列 <InlineMath math="\bigl(p(y \mid x)\bigr)_{x, y}" /> が、次の 2 つを満たすとき、通信路を<b>対称</b>（symmetric）であるという。</p>
                <p>(1) どの行も、他の行の成分を並べ替えたものである。</p>
                <p>(2) どの列も、他の列の成分を並べ替えたものである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (対称通信路の例)">
                <p>(1) <InlineMath math="\mathrm{BSC}(p)" /> の遷移行列は <InlineMath math="\begin{pmatrix} 1 - p & p \\ p & 1 - p \end{pmatrix}" /> で、行も列も <InlineMath math="(1 - p, p)" /> の並べ替えである。</p>
                <p className="mt-2">(2) 雑音のあるタイプライターの遷移行列は、各行が、<InlineMath math="1/2" /> を 2 か所に、0 を 24 か所に並べたもので、行を 1 つずつ右にずらした形をしている。行も列も、互いに並べ替えである。</p>
                <p className="mt-2">(3) 入力と出力が 3 値で、遷移行列が次の通信路も対称である。</p>
                <BlockMath math="\begin{pmatrix} 1/2 & 1/3 & 1/6 \\ 1/6 & 1/2 & 1/3 \\ 1/3 & 1/6 & 1/2 \end{pmatrix}" />
                <p>一方、<InlineMath math="\mathrm{BEC}(\alpha)" /> は、行が <InlineMath math="(1 - \alpha, \alpha, 0)" /> と <InlineMath math="(0, \alpha, 1 - \alpha)" /> で、並べ替えではあるが、列 <InlineMath math="(1 - \alpha, 0)^{\top}" /> と <InlineMath math="(\alpha, \alpha)^{\top}" /> は、並べ替えでないので、この意味では対称でない。</p>
            </ContentBox>

            <p className="leading-relaxed">対称通信路では、条件付きエントロピー <InlineMath math="H(Y \mid X)" /> が入力の分布によらず一定で、さらに、一様な入力が一様な出力を与えます。その結果、容量が次のように、一般の最大化なしで計算できます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (対称通信路の容量)">
                <p>対称な離散無記憶通信路の容量は、遷移行列の 1 つの行 <InlineMath math="r" /> のエントロピー <InlineMath math="H(r)" /> を使って、次で与えられる。</p>
                <BlockMath math="C = \log |\mathcal{Y}| - H(r)" />
                <p>容量は、一様な入力分布で達成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どの行も <InlineMath math="r" /> の並べ替えなので、各 <InlineMath math="x" /> で <InlineMath math="H\bigl(p(\cdot \mid x)\bigr) = H(r)" /> であり、任意の入力分布で <InlineMath math="\displaystyle H(Y \mid X) = \sum_x p(x) H(r) = H(r)" /> となる。したがって、次が成り立つ。</p>
                <BlockMath math="I(X; Y) = H(Y) - H(r) \le \log |\mathcal{Y}| - H(r)" />
                <p>次に、等号が成り立つ入力があることを示す。どの列も互いに並べ替えなので、列の和は等しく、全体の和が <InlineMath math="|\mathcal{X}|" /> であることから、各列の和は <InlineMath math="|\mathcal{X}| / |\mathcal{Y}|" /> である。一様な入力 <InlineMath math="p(x) = 1/|\mathcal{X}|" /> では、出力の分布は <InlineMath math="\displaystyle q(y) = \frac{1}{|\mathcal{X}|} \sum_x p(y \mid x) = \frac{1}{|\mathcal{Y}|}" /> となり、<InlineMath math="H(Y) = \log |\mathcal{Y}|" /> である。よって一様な入力で上界に達し、<InlineMath math="C = \log |\mathcal{Y}| - H(r)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">対称通信路の容量を、2 つの例で計算します。</p>

            <ContentBox type="example" title="Example 3.2-4 (雑音のあるタイプライターと 3 値の対称通信路)">
                <p>(1) 26 文字の雑音のあるタイプライターでは、1 つの行は <InlineMath math="(1/2, 1/2, 0, \ldots, 0)" /> の並べ替えなので <InlineMath math="H(r) = 1" /> ビットである。よって次のとおりである。</p>
                <BlockMath math="C = \log 26 - 1 = \log 13 \approx 3.70" />
                <p>文字を 1 つおきに使えば、受信側は、26 文字のうち 13 文字を、誤りなく区別できる。容量はこの単純な方法の性能とちょうど一致する。</p>
                <p className="mt-2">(2) Example 3.2-3 (3) の通信路では、行 <InlineMath math="(1/2, 1/3, 1/6)" /> のエントロピーが約 <InlineMath math="1.459" /> ビットなので、<InlineMath math="C = \log 3 - 1.459 \approx 1.585 - 1.459 = 0.126" /> ビットである。</p>
            </ContentBox>

            <p className="leading-relaxed">対称でない通信路では、一様な入力が最適とは限りません。そこで、最適な入力分布を特徴づける、一般の条件が必要になります。これは、各入力 <InlineMath math="x" /> の遷移確率 <InlineMath math="W_x = p(\cdot \mid x)" /> と、出力の分布 <InlineMath math="q^*" /> の KL ダイバージェンスを使って述べられます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (容量を達成する入力分布の特徴づけ)">
                <p>入力分布 <InlineMath math="p^*" /> と、それが定める出力の分布 <InlineMath math="q^*" /> について、次の 2 つは同値である。</p>
                <p>(1) <InlineMath math="p^*" /> が容量を達成する。すなわち <InlineMath math="I(p^*) = C" /> である。</p>
                <p>(2) ある定数 <InlineMath math="C'" /> について、次が成り立つ。</p>
                <BlockMath math="D(W_x \,\|\, q^*) \begin{cases} = C' & (p^*(x) > 0) \\ \le C' & (p^*(x) = 0) \end{cases}" />
                <p>このとき、<InlineMath math="C' = C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>準備として、入力分布 <InlineMath math="p" /> とその出力の分布 <InlineMath math="q_p" />、および任意の出力の分布 <InlineMath math="q" /> について、次の等式を示す。</p>
                <BlockMath math="\sum_x p(x) D(W_x \,\|\, q) = I(p) + D(q_p \,\|\, q)" />
                <p>左辺の対数を <InlineMath math="\log \frac{W_x(y)}{q(y)} = \log \frac{W_x(y)}{q_p(y)} + \log \frac{q_p(y)}{q(y)}" /> と分けると、第 1 項の和が <InlineMath math="I(p)" />、第 2 項の和が <InlineMath math="\displaystyle \sum_y q_p(y) \log \frac{q_p(y)}{q(y)} = D(q_p \,\|\, q)" /> になる。<InlineMath math="D \ge 0" />（Theorem 1.2-1）なので、<InlineMath math="\displaystyle I(p) = \min_q \sum_x p(x) D(W_x \,\|\, q)" /> が成り立つ。</p>
                <p className="mt-2">(2) ⇒ (1)：任意の入力分布 <InlineMath math="p" /> について、上の等式で <InlineMath math="q = q^*" /> とおき、(2) を使う。</p>
                <BlockMath math="I(p) \le \sum_x p(x) D(W_x \,\|\, q^*) \le C'" />
                <p>一方、<InlineMath math="p^*" /> では、台の各点で <InlineMath math="D(W_x \,\|\, q^*) = C'" /> なので、<InlineMath math="\displaystyle I(p^*) = \sum_x p^*(x) D(W_x \,\|\, q^*) = C'" /> である。したがって <InlineMath math="C' = I(p^*) = C" /> で、<InlineMath math="p^*" /> は最大値を与える。</p>
                <p className="mt-2">(1) ⇒ (2)：<InlineMath math="p^*" /> が最大値を与えるとする。任意の <InlineMath math="x_0" /> と <InlineMath math="0 < \lambda < 1" /> について、<InlineMath math="p_\lambda = (1 - \lambda) p^* + \lambda \delta_{x_0}" />（<InlineMath math="\delta_{x_0}" /> は <InlineMath math="x_0" /> に確率 1 をおく分布）とおくと、<InlineMath math="I(p_\lambda) \le I(p^*)" /> である。<InlineMath math="\displaystyle I(p) = \sum_x p(x) D(W_x \,\|\, q_p)" /> を <InlineMath math="\lambda" /> で微分する。<InlineMath math="p(x)" /> の微分から出る項は <InlineMath math="D(W_{x_0} \,\|\, q^*) - I(p^*)" /> で、<InlineMath math="q_p" /> の微分から出る項は、<InlineMath math="\displaystyle -\sum_y \bigl(\sum_x p^*(x) W_x(y)\bigr) \frac{q'(y)}{q^*(y)} \log e = -\sum_y q'(y) \log e = 0" /> である（<InlineMath math="q_p" /> が確率分布であることから、<InlineMath math="\displaystyle \sum_y q'(y) = 0" />）。よって次を得る。</p>
                <BlockMath math="\left. \frac{d}{d\lambda} I(p_\lambda) \right|_{\lambda = 0+} = D(W_{x_0} \,\|\, q^*) - I(p^*)" />
                <p>最大性より、左辺は 0 以下なので、すべての <InlineMath math="x_0" /> で <InlineMath math="D(W_{x_0} \,\|\, q^*) \le I(p^*)" /> である。<InlineMath math="D(W_{x_0} \,\|\, q^*) = \infty" /> なら、右辺は <InlineMath math="+\infty" /> の傾きになり、最大性に反するので、これも含めて有限である。</p>
                <p className="mt-2">さらに、<InlineMath math="p^*(x_0) > 0" /> なら、<InlineMath math="\lambda" /> は、小さな負の値も許される。このとき、最大性から微分が 0 以上になり、<InlineMath math="D(W_{x_0} \,\|\, q^*) \ge I(p^*)" /> を得る。したがって、台の各点で <InlineMath math="D(W_{x_0} \,\|\, q^*) = I(p^*) = C" /> であり、(2) が <InlineMath math="C' = C" /> で成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">この特徴づけを、Z 通信路の容量の計算に使います。</p>

            <ContentBox type="example" title="Example 3.2-5 (Z 通信路の容量)">
                <p><b>Z 通信路</b>は、入力 0 が必ず 0 として届き、入力 1 が確率 <InlineMath math="1/2" /> で 1、確率 <InlineMath math="1/2" /> で 0 として届く通信路である。<InlineMath math="P(X = 1) = q" /> とすると、<InlineMath math="P(Y = 1) = q/2" /> で、<InlineMath math="H(Y \mid X) = q \cdot h(1/2) = q" /> なので、次のとおりである。</p>
                <BlockMath math="I(q) = h(q/2) - q" />
                <p>微分して 0 とおくと、<InlineMath math="\frac{1}{2} \log \frac{2 - q}{q} - 1 = 0" /> より <InlineMath math="(2 - q)/q = 4" />、すなわち <InlineMath math="q = 2/5" /> である。このとき <InlineMath math="C = h(1/5) - 2/5 \approx 0.722 - 0.4 = 0.322" /> ビットで、これは次の値に等しい。</p>
                <BlockMath math="C = \log \frac{5}{4} \approx 0.322" />
                <p>Theorem 3.2-2 で確かめる。出力の分布は <InlineMath math="q^* = (4/5,\, 1/5)" /> である。入力 0 については <InlineMath math="D(W_0 \,\|\, q^*) = \log \frac{1}{4/5} = \log \frac{5}{4}" />、入力 1 については <InlineMath math="D(W_1 \,\|\, q^*) = \frac{1}{2} \log \frac{5}{8} + \frac{1}{2} \log \frac{5}{2} = \frac{1}{2} \log \frac{25}{16} = \log \frac{5}{4}" /> で、どちらも <InlineMath math="C" /> に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 3.2-5 のように、2 値の入力なら、微分が 0 になる点を直接求められます。入力が多い一般の通信路では、解析的には解けないため、数値の算法が使われます。</p>

            <ContentBox type="remark" title="容量の数値計算">
                <p>Theorem 3.2-2 の条件は、各入力の「出力分布 <InlineMath math="q^*" /> までの KL ダイバージェンス」が、台の上でそろっていることを述べています。これを逆に使うと、入力の分布を、ダイバージェンスの大きい入力の確率を増やす方向に更新し続ける算法が得られます。具体的には、<InlineMath math="p_{k+1}(x) \propto p_k(x) \exp\bigl(D(W_x \,\|\, q_k)\bigr)" />（<InlineMath math="\exp" /> は自然対数の指数、<InlineMath math="D" /> は自然対数で測る）という更新で、これを<b>ブラハット＝有澤の算法</b>（Blahut–Arimoto algorithm）といいます。入力分布が容量を達成する分布に収束することが知られています（ここでは証明しません）。1972 年に、ブラハット（Blahut）と有澤（ありさわ）がそれぞれ独立に提案したもので、率・歪関数の計算（第 4 章）にも、同じ形の算法が使えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、通信路容量を、相互情報量の最大値として定め、対称通信路で具体的に計算し、最大値を与える入力分布を KL ダイバージェンスで特徴づけました。次の節では、この <InlineMath math="C" /> が、誤りなく送れる率の上限と実際に一致することを証明します。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>通信路容量は <InlineMath math="\displaystyle C = \max_{p(x)} I(X; Y)" /> で、<InlineMath math="I" /> は入力分布について凹なので、最大値が存在し、<InlineMath math="0 \le C \le \min(\log |\mathcal{X}|, \log |\mathcal{Y}|)" /> である（Definition 3.2-1、Proposition 3.2-1）。</li>
                    <li>BSC は <InlineMath math="1 - h(p)" />、BEC は <InlineMath math="1 - \alpha" />、対称通信路は <InlineMath math="\log |\mathcal{Y}| - H(r)" />（Example 3.2-1、Theorem 3.2-1）。</li>
                    <li>入力分布が最適であることは、台の上で <InlineMath math="D(W_x \,\|\, q^*)" /> が <InlineMath math="C" /> に等しく、台の外で <InlineMath math="C" /> 以下であることと同値（Theorem 3.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
