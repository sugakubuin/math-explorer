import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function DistortionMeasureAndRateDistortion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 2 章では、情報源の出力を、誤りなく復元できるように圧縮しました。そのための最小の率は、エントロピー <InlineMath math="H(X)" /> でした。しかし、写真や音声のように、完全に元に戻る必要はなく、少しの違いは許されるデータも多くあります。この章では、誤り（<b>歪み</b>、ひずみ、distortion）を少し許す代わりに、さらに短く表せるときの限界を調べます。</p>

            <p className="leading-relaxed">この節では、元のデータと復元したデータの「近さ」を測る歪み尺度を定め、許す歪みの大きさ <InlineMath math="D" /> ごとに、必要な最小の率を表す<b>率・歪関数</b>を、相互情報量の最小値として導入します。それが実際に必要な最小の率であることは、次の節で示します。この節では、定義と基本的な性質を調べ、ベルヌーイ情報源のハミング歪みで、具体的に計算します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">歪み尺度と率・歪関数</h2>

            <p className="leading-relaxed">復元の品質は、情報源の記号 <InlineMath math="x" /> と、復元された記号 <InlineMath math="\hat{x}" /> の組に対する、非負の数で測ります。最もよく使われる 2 つの測り方を挙げます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (歪み尺度)">
                <p>情報源の記号の集合 <InlineMath math="\mathcal{X}" /> と、復元の記号の集合 <InlineMath math="\hat{\mathcal{X}}" /> に対し、関数 <InlineMath math="d : \mathcal{X} \times \hat{\mathcal{X}} \to [0, \infty)" /> を<b>歪み尺度</b>（distortion measure）という。系列 <InlineMath math="x^n" /> と <InlineMath math="\hat{x}^n" /> の歪みは、各成分の歪みの平均で定める。</p>
                <BlockMath math="d(x^n, \hat{x}^n) = \frac{1}{n} \sum_{i=1}^{n} d(x_i, \hat{x}_i)" />
                <p>特に、次の 2 つがよく使われる。</p>
                <p>(1) <b>ハミング歪み</b>：<InlineMath math="d(x, \hat{x}) = 0" />（<InlineMath math="x = \hat{x}" />）、<InlineMath math="1" />（<InlineMath math="x \ne \hat{x}" />）。</p>
                <p>(2) <b>二乗誤差歪み</b>：<InlineMath math="\mathcal{X} = \hat{\mathcal{X}} = \mathbb{R}" /> で、<InlineMath math="d(x, \hat{x}) = (x - \hat{x})^2" />。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (系列のハミング歪み)">
                <p>系列 <InlineMath math="x^4 = 0110" /> と <InlineMath math="\hat{x}^4 = 0011" /> を比べると、第 2 成分（1 と 0）と第 4 成分（0 と 1）が異なり、第 1、第 3 成分は一致する。よって、ハミング歪みは <InlineMath math="d(x^4, \hat{x}^4) = 2/4 = 1/2" /> である。ハミング歪みの平均は、成分が誤る割合の平均、すなわちビット誤り率に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">許す歪みの大きさを <InlineMath math="D" /> としたとき、情報源の記号 <InlineMath math="X" /> から、復元の記号 <InlineMath math="\hat{X}" /> への「確率的な対応」（<b>テスト通信路</b>）で、平均の歪みが <InlineMath math="D" /> 以下になるものを考えます。そのとき、<InlineMath math="X" /> と <InlineMath math="\hat{X}" /> の相互情報量が小さいほど、<InlineMath math="\hat{X}" /> を表すのに必要な情報が少なくて済みます。その最小値を、率・歪関数とします。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (率・歪関数)">
                <p>情報源 <InlineMath math="X \sim p(x)" /> と歪み尺度 <InlineMath math="d" /> について、<b>率・歪関数</b>（rate-distortion function）を、次で定める。</p>
                <BlockMath math="R(D) = \min_{p(\hat{x} \mid x):\ E[d(X, \hat{X})] \le D} I(X; \hat{X})" />
                <p>ここで、最小は、平均の歪みが <InlineMath math="D" /> 以下になる条件付き分布 <InlineMath math="p(\hat{x} \mid x)" /> のすべてにわたってとる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (D = 0 と D が大きい場合)">
                <p><InlineMath math="X" /> が、確率 <InlineMath math="1/4" /> で 1 をとるベルヌーイ情報源で、ハミング歪みを使うとする。</p>
                <p className="mt-2">(1) <InlineMath math="D = 0" /> では、<InlineMath math="P(X \ne \hat{X}) = 0" />、すなわち <InlineMath math="\hat{X} = X" /> でなければならない。このとき <InlineMath math="I(X; \hat{X}) = H(X)" /> なので、<InlineMath math="R(0) = H(X) = h(1/4) \approx 0.811" /> ビットで、第 2 章の無歪みの圧縮と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="D \ge 1/4" /> では、<InlineMath math="\hat{X}" /> を常に 0 と定めれば、歪みは <InlineMath math="P(X = 1) = 1/4 \le D" /> で、<InlineMath math="\hat{X}" /> は定数なので <InlineMath math="I(X; \hat{X}) = 0" /> である。よって <InlineMath math="R(D) = 0" />。つまり、1 の出る割合ぶんの誤りを許せば、情報を何も送らなくてよい。</p>
            </ContentBox>

            <p className="leading-relaxed">率・歪関数は、許す歪みを増やすほど、必要な率が減るという、自然な性質をもちます。さらに、グラフ上の 2 点を結ぶ線分が、グラフより下に来ることはありません。すなわち、凸です。この凸性は、次の節で、逆定理を示すときに使います。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (率・歪関数の性質)">
                <p>率・歪関数 <InlineMath math="R(D)" /> は、<InlineMath math="D \ge 0" /> について、非増加で凸である。したがって、<InlineMath math="D > 0" /> で連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非増加性：<InlineMath math="D \le D'" /> なら、<InlineMath math="D" /> を許す条件付き分布は、<InlineMath math="D'" /> も許すので、最小をとる集合が広がり、<InlineMath math="R(D) \ge R(D')" /> である。</p>
                <p className="mt-2">凸性：<InlineMath math="D_1, D_2" /> と、それぞれで最小を与える条件付き分布 <InlineMath math="p_1, p_2" /> をとる（有界閉集合上の連続関数なので、最小値が存在する）。<InlineMath math="0 \le \lambda \le 1" /> に対し、<InlineMath math="p_\lambda = \lambda p_1 + (1 - \lambda) p_2" /> とおくと、平均の歪みは <InlineMath math="E_{p_\lambda}[d] = \lambda E_{p_1}[d] + (1 - \lambda) E_{p_2}[d] \le \lambda D_1 + (1 - \lambda) D_2" /> である。また、<InlineMath math="I(X; \hat{X}) = D\bigl( p(x) p(\hat{x} \mid x) \,\|\, p(x) q(\hat{x}) \bigr)" />（<InlineMath math="\displaystyle q(\hat{x}) = \sum_x p(x) p(\hat{x} \mid x)" />）で、<InlineMath math="p(\hat{x} \mid x)" /> について、第 1 引数も第 2 引数も 1 次式なので、Proposition 1.2-1 の凸性により、<InlineMath math="I" /> は <InlineMath math="p(\hat{x} \mid x)" /> について凸である。したがって次が成り立つ。</p>
                <BlockMath math="\begin{aligned} R\bigl( \lambda D_1 + (1 - \lambda) D_2 \bigr) &\le I_{p_\lambda} \\ &\le \lambda I_{p_1} + (1 - \lambda) I_{p_2} \\ &= \lambda R(D_1) + (1 - \lambda) R(D_2) \end{aligned}" />
                <p>これは <InlineMath math="R" /> の凸性である。凸関数は、定義域の内部で連続なので、<InlineMath math="D > 0" /> で連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベルヌーイ情報源の率・歪関数</h2>

            <p className="leading-relaxed">率・歪関数は、一般には、数値計算でしか求まりません。しかし、ベルヌーイ情報源のハミング歪みでは、閉じた式で求まります。その式は、無歪みの率 <InlineMath math="h(p)" /> から、歪み <InlineMath math="D" /> のぶんの不確かさ <InlineMath math="h(D)" /> を引いた形をしています。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (ベルヌーイ情報源の率・歪関数)">
                <p><InlineMath math="X" /> を、確率 <InlineMath math="p \le 1/2" /> で 1 をとるベルヌーイ情報源とし、ハミング歪みを使う。このとき、率・歪関数は次で与えられる。</p>
                <BlockMath math="R(D) = \begin{cases} h(p) - h(D) & (0 \le D \le p) \\ 0 & (D > p) \end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>下界：<InlineMath math="E[d(X, \hat{X})] = P(X \ne \hat{X}) \le D \le p \le 1/2" /> とする。<InlineMath math="X = \hat{X} \oplus (X \oplus \hat{X})" /> で、<InlineMath math="X" /> は <InlineMath math="\hat{X}" /> と <InlineMath math="X \oplus \hat{X}" /> から決まるので、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} I(X; \hat{X}) &= H(X) - H(X \mid \hat{X}) \\ &= h(p) - H(X \oplus \hat{X} \mid \hat{X}) \\ &\ge h(p) - H(X \oplus \hat{X}) \\ &= h(p) - h\bigl( P(X \ne \hat{X}) \bigr) \end{aligned}" />
                <p>ここで 3 行目は、条件付けでエントロピーが増えないこと（Corollary 1.2-1）による。<InlineMath math="h" /> は <InlineMath math="[0, 1/2]" /> で単調増加で、<InlineMath math="P(X \ne \hat{X}) \le D \le 1/2" /> なので、<InlineMath math="h\bigl( P(X \ne \hat{X}) \bigr) \le h(D)" /> であり、<InlineMath math="I(X; \hat{X}) \ge h(p) - h(D)" /> を得る。</p>
                <p className="mt-2">上界：<InlineMath math="0 \le D \le p" /> とし、<InlineMath math="D < 1/2" /> のとき、<InlineMath math="r = (p - D)/(1 - 2D)" /> とおく。<InlineMath math="\hat{X}" /> を確率 <InlineMath math="r" /> で 1 をとるベルヌーイ変数、<InlineMath math="Z" /> を、<InlineMath math="\hat{X}" /> と独立で、確率 <InlineMath math="D" /> で 1 をとるベルヌーイ変数とし、<InlineMath math="X = \hat{X} \oplus Z" /> と定める（これが、テスト通信路である）。<InlineMath math="P(X = 1) = r(1 - D) + (1 - r) D = D + r(1 - 2D) = p" /> なので、<InlineMath math="X" /> は元の情報源と同じ分布をもつ。歪みは <InlineMath math="P(X \ne \hat{X}) = P(Z = 1) = D" /> であり、次のとおりである。</p>
                <BlockMath math="I(X; \hat{X}) = H(X) - H(X \mid \hat{X}) = h(p) - h(D)" />
                <p>最後に、<InlineMath math="D > p" /> では、<InlineMath math="\hat{X} \equiv 0" /> として、歪み <InlineMath math="p \le D" />、<InlineMath math="I = 0" /> となる。<InlineMath math="D = p = 1/2" /> のときも同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">ベルヌーイ情報源の率・歪関数を、具体的な値で見ます。</p>

            <ContentBox type="example" title="Example 4.1-3 (p = 1/2、D = 0.11)">
                <p>0 と 1 が等確率で出る情報源（<InlineMath math="p = 1/2" />）で、歪み <InlineMath math="D = 0.11" /> を許す。<InlineMath math="h(0.11) \approx 0.11 \times 3.184 + 0.89 \times 0.169 \approx 0.500" /> なので、次のとおりである。</p>
                <BlockMath math="R(0.11) = h(1/2) - h(0.11) = 1 - 0.500 \approx 0.5" />
                <p>ビットの約 11 パーセントの誤りを許せば、1 ビットあたり約 0.5 ビットまで圧縮できる。誤りを許さないと 1 ビット必要なので、半分の長さで済む。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>Example 4.1-3 の率・歪関数 <InlineMath math="R(D) = 1 - h(D)" />（<InlineMath math="p = 1/2" /> のとき）。<InlineMath math="D = 0.11" /> で <InlineMath math="R \approx 0.5" /> であり、<InlineMath math="D = 1/2" /> で 0 になる。</>}>
                <Fig4_1_1 />
            </Figure>

            <ContentBox type="remark" title="品質と率のトレードオフ">
                <p>Figure 4.1-1 のとおり、率・歪関数は、<InlineMath math="D = 0" /> で最大 1 をとり、<InlineMath math="D" /> が増えるにつれて単調に下がり、<InlineMath math="D = 1/2" /> で 0 になります。<InlineMath math="D = 1/2" /> は、復元をでたらめに答えたときの誤り率です。また、Proposition 4.1-1 のとおり、曲線は下に凸で、はじめに少しだけ品質を落とすと、率が大きく下がります。たとえば <InlineMath math="D = 0.11" /> では、率が 1 から 0.5 に半減します。実際の画像や音声の圧縮が、人間の知覚に影響しにくい部分の歪みを許して、大きな圧縮率を得ているのは、この性質の現れです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、歪み尺度と率・歪関数を定義し、ベルヌーイ情報源のハミング歪みで <InlineMath math="R(D) = h(p) - h(D)" /> を求めました。次の節では、<InlineMath math="R(D)" /> が、実際に、歪み <InlineMath math="D" /> を達成できる最小の率であることを示します。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>歪み尺度 <InlineMath math="d" /> を定め、系列の歪みは成分の平均とする。ハミング歪みと二乗誤差歪みが基本である（Definition 4.1-1）。</li>
                    <li>率・歪関数 <InlineMath math="R(D)" /> は、平均歪みが <InlineMath math="D" /> 以下のテスト通信路にわたる、相互情報量の最小値で、非増加かつ凸である（Definition 4.1-2、Proposition 4.1-1）。</li>
                    <li>ベルヌーイ(<InlineMath math="p" />) のハミング歪みでは <InlineMath math="R(D) = h(p) - h(D)" />（<InlineMath math="D \le p \le 1/2" />）（Theorem 4.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
