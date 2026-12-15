import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BernsteinAndSubGaussian() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">成功確率が <InlineMath math="0.01" /> の試行を <InlineMath math="1000" /> 回行うとき、成功回数の分散は約 <InlineMath math="10" /> です。ところが、ヘフディングの不等式は各項の範囲が <InlineMath math="[0,1]" /> であることしか使わないので、分散が <InlineMath math="250" /> の場合と同じ上界を与えてしまいます。</p>

            <p className="leading-relaxed">この節では、まず、証明で実際に使った性質であるモーメント母関数の評価を取り出して、劣ガウス型という概念にまとめます。次に分散を使うベルンシュタインの不等式を示します。裾が指数分布のように減衰する変数にも、同じ考え方が使えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">劣ガウス型確率変数</h2>

            <p className="leading-relaxed">ヘフディングの不等式の証明は、モーメント母関数が正規分布のもの以下であることだけを使いました。この性質をもつ変数なら、有界でなくても同じ結論が得られます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (劣ガウス型)">
                <p>可積分な <InlineMath math="X" /> が、すべての実数 <InlineMath math="\lambda" /> で次を満たすとき、分散パラメータ <InlineMath math="v" /> の<b>劣ガウス型</b>（sub-Gaussian、サブガウシアン）であるという。</p>
                <BlockMath math="E[e^{\lambda (X - EX)}] \leq e^{\lambda^2 v / 2}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (正規分布と有界な変数)">
                <p><InlineMath math="N(m, \sigma^2)" /> は等号が成り立つので、分散パラメータ <InlineMath math="\sigma^2" /> の劣ガウス型である。<InlineMath math="[a, b]" /> に値をとる変数は、Lemma 4.1-1 より分散パラメータ <InlineMath math="(b-a)^2/4" /> の劣ガウス型である。</p>
            </ContentBox>

            <p className="leading-relaxed">独立な劣ガウス型の変数の和は、分散パラメータを足した劣ガウス型になります。モーメント母関数が積に分かれるからです。また、この性質は裾の減衰の速さと同じことです。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (裾による特徴づけ)">
                <p><InlineMath math="EX = 0" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> が分散パラメータ <InlineMath math="v" /> の劣ガウス型ならば、<InlineMath math="P(|X| \geq t) \leq 2 e^{-t^2/(2v)}" /> である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="t > 0" /> でこの裾の評価が成り立つならば、<InlineMath math="X" /> は分散パラメータ <InlineMath math="16 v" /> の劣ガウス型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は Proposition 4.1-1 で <InlineMath math="\lambda = t/v" /> とし、<InlineMath math="X" /> と <InlineMath math="-X" /> の両方に使う。</p>
                <p className="mt-2">(2) 裾の公式より <InlineMath math="E[X^{2k}] \leq 2 k! (2v)^k" /> である。<InlineMath math="X'" /> を独立な複製とすると、<InlineMath math="EX = 0" /> とイェンセンの不等式より <InlineMath math="E[e^{\lambda X}] \leq E[e^{\lambda (X - X')}]" /> である。<InlineMath math="X - X'" /> は対称なので奇数次の項は消え、<InlineMath math="E(X-X')^{2k} \leq 4^k E[X^{2k}]" /> である。<InlineMath math="(2k)! / k! \geq 2^k k!" /> を使うと</p>
                <BlockMath math="E[e^{\lambda X}] \leq 1 + \sum_{k \geq 1} \frac{2 (4 v \lambda^2)^k}{k!} \leq e^{8 v \lambda^2}" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特徴づけを使うと、独立な和の裾がすぐに評価できます。</p>

            <ContentBox type="example" title="Example 4.2-2 (独立な和の分散パラメータ)">
                <p><InlineMath math="\eta_i = \pm 1" /> を等確率でとる独立な変数と実数 <InlineMath math="c_i" /> について、<InlineMath math="\displaystyle \sum c_i \eta_i" /> は分散パラメータ <InlineMath math="\displaystyle \sum c_i^2" /> の劣ガウス型である。よって <InlineMath math="\displaystyle \sum c_i \eta_i" /> の絶対値が <InlineMath math="t" /> 以上になる確率は <InlineMath math="\displaystyle 2 \exp(-t^2 / (2 \sum c_i^2))" /> 以下である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベルンシュタインの不等式</h2>

            <p className="leading-relaxed">分散が小さいときには、モーメント母関数は <InlineMath math="\lambda" /> が小さい範囲でその分散に支配されます。有界性は、高次の項を抑えるために使います。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (ベルンシュタインの不等式)">
                <p><InlineMath math="X_1, \ldots, X_n" /> は独立で <InlineMath math="|X_i - EX_i| \leq M" /> とする。<InlineMath math="\displaystyle v = \sum \mathrm{Var}(X_i)" />、<InlineMath math="\displaystyle S = \sum X_i" /> とすると、<InlineMath math="t > 0" /> で次が成り立つ。</p>
                <BlockMath math="P(S - ES \geq t) \leq \exp\Big( - \frac{t^2}{2 (v + M t / 3)} \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="EX_i = 0" /> とし、<InlineMath math="\sigma_i^2 = \mathrm{Var}(X_i)" /> とする。<InlineMath math="k \geq 2" /> で <InlineMath math="E[X_i^k] \leq \sigma_i^2 M^{k-2}" />、<InlineMath math="k! \geq 2 \cdot 3^{k-2}" /> だから、<InlineMath math="0 \leq \lambda < 3/M" /> で</p>
                <BlockMath math="E[e^{\lambda X_i}] \leq 1 + \frac{\lambda^2 \sigma_i^2}{2 (1 - \lambda M / 3)}" />
                <p className="mt-2">となる。<InlineMath math="1 + x \leq e^x" /> と独立性より、<InlineMath math="E[e^{\lambda S}] \leq \exp\big( \lambda^2 v / (2(1 - \lambda M/3)) \big)" /> である。Proposition 4.1-1 で <InlineMath math="\lambda = t / (v + Mt/3)" /> とすれば結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分散を使う効果を、成功確率の小さい試行で比較します。</p>

            <ContentBox type="example" title="Example 4.2-3 (まれな事象の回数)">
                <p><InlineMath math="n = 1000" />、成功確率 <InlineMath math="0.01" /> とし、平均 <InlineMath math="10" /> より <InlineMath math="10" /> 以上多く成功する確率を考える。ヘフディングの不等式は <InlineMath math="e^{-0.2} \approx 0.82" /> を与える。<InlineMath math="v = 9.9" />、<InlineMath math="M = 1" /> のベルンシュタインの不等式は <InlineMath math="e^{-3.78} \approx 0.023" /> を与える。分散の情報が大きな差を生む。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">劣指数型確率変数</h2>

            <p className="leading-relaxed">正規分布の2乗のような変数は、裾が指数分布の速さでしか減衰しません。モーメント母関数は、原点の近くでだけ存在します。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (劣指数型)">
                <p>可積分な <InlineMath math="X" /> が、ある <InlineMath math="v, c > 0" /> と <InlineMath math="|\lambda| \leq 1/c" /> のすべての <InlineMath math="\lambda" /> で次を満たすとき、パラメータ <InlineMath math="(v, c)" /> の<b>劣指数型</b>（sub-exponential）であるという。</p>
                <BlockMath math="E[e^{\lambda (X - EX)}] \leq e^{\lambda^2 v / 2}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-4 (カイ2乗分布)">
                <p><InlineMath math="Z" /> を標準正規分布とし <InlineMath math="X = Z^2" /> とする。<InlineMath math="EX = 1" /> で <InlineMath math="\log E e^{\lambda (Z^2 - 1)} = -\lambda - \frac12 \log(1 - 2\lambda)" /> である。右辺は <InlineMath math="\displaystyle \sum_{k \geq 2} (2\lambda)^k / (2k)" /> なので、<InlineMath math="|\lambda| \leq 1/4" /> では <InlineMath math="2 \lambda^2" /> 以下である。よって <InlineMath math="(4, 4)" /> の劣指数型である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義の条件が原点の近くに限られるので、裾の評価もずれの大きさによって形が変わります。</p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (劣指数型の裾)">
                <p><InlineMath math="X" /> がパラメータ <InlineMath math="(v, c)" /> の劣指数型で <InlineMath math="EX = 0" /> ならば、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="0 \leq t \leq v/c" /> のとき <InlineMath math="P(X \geq t) \leq e^{-t^2/(2v)}" />。</p>
                <p className="mt-2">(2) <InlineMath math="t > v/c" /> のとき <InlineMath math="P(X \geq t) \leq e^{-t/(2c)}" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \leq \lambda \leq 1/c" /> で <InlineMath math="P(X \geq t) \leq e^{-\lambda t + \lambda^2 v/2}" /> である。(1) では <InlineMath math="\lambda = t/v" /> がこの範囲にある。(2) では <InlineMath math="\lambda = 1/c" /> とする。指数は <InlineMath math="-t/c + v/(2c^2)" /> で、<InlineMath math="v/c < t" /> より <InlineMath math="-t/(2c)" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を、カイ2乗分布の和に適用します。</p>

            <ContentBox type="example" title="Example 4.2-5 (カイ2乗の和)">
                <p><InlineMath math="\chi = Z_1^2 + \cdots + Z_n^2" /> は独立和なので、<InlineMath math="\chi - n" /> は <InlineMath math="(4n, 4)" /> の劣指数型である。<InlineMath math="0 \leq t \leq n" /> で <InlineMath math="P(\chi - n \geq t) \leq e^{-t^2/(8n)}" /> となる。<InlineMath math="n = 800" /> では、<InlineMath math="\chi" /> が <InlineMath math="n" /> より <InlineMath math="10" /> パーセント以上大きい確率は <InlineMath math="e^{-1}" /> 以下である。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの領域が現れる理由を考えてみます。</p>

            <ContentBox type="remark" title="2つの裾の意味">
                <p>ずれが小さい範囲では、和は正規分布と同じ型の減衰をします。ずれが大きくなると、1つの項が大きな値をとる効果が現れて、減衰は指数的になります。ベルンシュタインの不等式の分母の <InlineMath math="v + Mt/3" /> は、この2つの領域をなめらかにつないでいます。</p>
            </ContentBox>

            <p className="leading-relaxed">どの不等式を選ぶかは、手元にある情報で決まります。範囲だけならヘフディング、分散もわかるならベルンシュタインが適しています。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>劣ガウス型は、裾がガウス型に減衰することと同じである。</li>
                    <li>ベルンシュタインの不等式は、分散が小さいほど鋭い評価を与える。</li>
                    <li>劣指数型の裾は、小さいずれではガウス型、大きいずれでは指数型である。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">ここまでは独立な和を扱いました。次の節では、独立でない場合にも使える枠組みであるマルチンゲールを準備します。</p>
        </section>
    );
}
