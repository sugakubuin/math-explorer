import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420k } from '../figures/Figures';

export default function Likelihood() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">推定量を1つずつ工夫して作るのではなく、どんなモデルにも使える作り方が欲しくなります。最も広く使われているのが、観測されたデータが最も起こりやすくなるパラメータを選ぶ、という方法です。</p>

            <p className="leading-relaxed">考え方は素朴です。表が7回、裏が3回出たコインについて、表の確率が <InlineMath math="0.1" /> だと考えると、この結果はめったに起こりません。<InlineMath math="0.7" /> と考えれば、ずっと自然に起こります。この「起こりやすさ」を、データを固定してパラメータの関数とみたものが尤度です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">尤度と最尤推定量</h2>

            <ContentBox type="definition" title="Definition 3.1-1 (尤度関数と最尤推定量)">
                <p>支配されたモデルの密度 <InlineMath math="p_\theta(x)" /> を、観測値 <InlineMath math="x" /> を固定して <InlineMath math="\theta" /> の関数とみた <InlineMath math="L(\theta) = p_\theta(x)" /> を<b>尤度関数</b>（ゆうどかんすう、likelihood function）、<InlineMath math="\ell(\theta) = \log L(\theta)" /> を<b>対数尤度</b>という。<InlineMath math="\Theta" /> の上で <InlineMath math="L" /> を最大にする <InlineMath math="\hat{\theta}(x)" /> を<b>最尤推定量</b>（maximum likelihood estimator, MLE）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (ベルヌーイ標本)">
                <p>観測値 <InlineMath math="x = (x_1, \ldots, x_n)" /> の各 <InlineMath math="x_i" /> が、確率 <InlineMath math="\theta" /> で <InlineMath math="1" />、確率 <InlineMath math="1 - \theta" /> で <InlineMath math="0" /> をとる独立な確率変数の実現値であるとする（<InlineMath math="\Theta = [0, 1]" />）。このとき <InlineMath math="\displaystyle p_\theta(x) = \prod_{i=1}^{n} \theta^{x_i}(1 - \theta)^{1 - x_i}" /> である。<InlineMath math="\displaystyle t = \sum x_i" /> とすると <InlineMath math="\ell(\theta) = t \log \theta + (n - t) \log (1 - \theta)" /> である。<InlineMath math="0 < t < n" /> のとき、導関数を <InlineMath math="0" /> とおくと <InlineMath math="\hat{\theta} = t/n" /> を得る。<InlineMath math="t = n" /> の場合は <InlineMath math="\theta" /> が <InlineMath math="1" /> に近いほど尤度が大きく、<InlineMath math="(0,1)" /> の中に最大点はない。</p>
            </ContentBox>

            <p className="leading-relaxed">最大点は存在しないことも、複数あることもあります。尤度が微分できる内点で最大になるときは、<b>尤度方程式</b> <InlineMath math="\nabla \ell(\theta) = 0" /> が成り立ちます。ただし、この方程式の解がすべて最大点とは限りません。</p>

            <ContentBox type="example" title="Example 3.1-2 (正規分布と一様分布)">
                <p>正規標本では、<InlineMath math="\hat{\mu} = \bar{x}" />、<InlineMath math="\displaystyle \hat{v} = \sum (x_i - \bar{x})^2 / n" /> が最尤推定値で、分散は偏りをもつ。区間 <InlineMath math="(0, \theta]" /> の一様分布では <InlineMath math="L(\theta) = \theta^{-n}" />（<InlineMath math="\theta \geq \max x_i" />）だから、<InlineMath math="\hat{\theta} = \max x_i" /> である。この例では尤度方程式は使えない。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図は、2つの例の尤度関数の形を比べたものです。一様分布の尤度は、最大値のところで不連続になります。</p>

            <Figure label="Figure 3.1-1" caption={<>正規分布の平均の尤度と、一様分布の端点の尤度</>}>
                <Fig420k />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数型分布族の尤度方程式</h2>

            <p className="leading-relaxed">指数型分布族では、尤度方程式が非常に見通しのよい形になります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (指数型分布族の最尤推定)">
                <p>指数型分布族の無作為標本で、<InlineMath math="\displaystyle \bar{T} = \sum T(x_i) / n" /> とおく。内点 <InlineMath math="\hat{\eta}" /> が次を満たすならば、<InlineMath math="\hat{\eta}" /> は最尤推定値である。</p>
                <BlockMath math="E_{\hat{\eta}} T(X) = \bar{T}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対数尤度は定数を除いて <InlineMath math="n (\eta^\top \bar{T} - A(\eta))" /> である。<InlineMath math="A" /> は凸だから、これは <InlineMath math="\eta" /> の凹関数である。勾配は <InlineMath math="n (\bar{T} - E_\eta T)" /> なので、これが <InlineMath math="0" /> になる点は最大点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">つまり、理論上の平均とデータの平均が一致するようにパラメータを選ぶことになります。ポアソン分布なら平均回数を、正規分布なら1次と2次のモーメントを合わせます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不変性と十分統計量</h2>

            <p className="leading-relaxed">最尤推定には、パラメータの表し方に依存しないという便利な性質があります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (最尤推定量の不変性と十分性)">
                <p><InlineMath math="\psi" /> が <InlineMath math="\Theta" /> から <InlineMath math="\Lambda" /> への全単射で、<InlineMath math="\hat{\theta}" /> が最尤推定量ならば、<InlineMath math="\lambda = \psi(\theta)" /> の最尤推定量は <InlineMath math="\psi(\hat{\theta})" /> である。また十分統計量 <InlineMath math="T" /> があり、分解定理の <InlineMath math="h(x) > 0" /> ならば、最尤推定量は <InlineMath math="T(x)" /> の関数として選べる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda" /> で番号づけた尤度は <InlineMath math="L(\psi^{-1}(\lambda))" /> だから、最大点は <InlineMath math="\psi(\hat{\theta})" /> である。分解 <InlineMath math="p_\theta(x) = g_\theta(T(x)) h(x)" /> より、最大化は <InlineMath math="g_\theta(T(x))" /> の最大化と同じで、<InlineMath math="T(x)" /> だけで決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\psi" /> が単射でない場合も、<InlineMath math="\psi(\hat{\theta})" /> を <InlineMath math="\psi(\theta)" /> の最尤推定量と呼びます。たとえば標準偏差の最尤推定値は、分散の最尤推定値の平方根です。一方、不偏性はこのような変換で失われます。</p>

            <ContentBox type="remark" title="尤度が有界でないモデル">
                <p>正規分布を2つ混ぜたモデルで、各成分の平均と分散を未知とすると、1つの成分の平均をある観測値に合わせて分散を <InlineMath math="0" /> に近づければ、尤度はいくらでも大きくなります。大域的な最大点は存在しません。このときは、分散に下限を設けるか、尤度方程式の適切な局所解を使います。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、標本を大きくしたときの最尤推定量のふるまいを調べます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>尤度はデータを固定してパラメータの関数とみた密度で、最尤推定量はその最大点である。</li>
                    <li>指数型分布族の尤度方程式は、<InlineMath math="T" /> の理論上の平均と標本平均を一致させる式である。</li>
                    <li>最尤推定量はパラメータの変換に従い、十分統計量を通してデータに依存する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
