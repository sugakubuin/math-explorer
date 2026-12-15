import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420h } from '../figures/Figures';

export default function CramerRao() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">不偏推定量の分散は、どこまで小さくできるのでしょうか。工夫を重ねればいくらでも小さくできるのなら、よい推定量を探す作業に終わりはありません。実は、正則なモデルには超えられない限界があります。</p>

            <p className="leading-relaxed">限界はフィッシャー情報量の逆数で表されます。証明の中身は、推定量とスコアの共分散を計算してコーシー＝シュワルツの不等式を使うだけです。短い議論から強い結論が出る典型例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">下界の不等式</h2>

            <p className="leading-relaxed"><InlineMath math="W" /> の期待値についても、微分を積分の中で行えることを仮定します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (クラメール＝ラオの不等式)">
                <p>正則な1次元パラメータのモデルで、<InlineMath math="W" /> は <InlineMath math="g(\theta)" /> の不偏推定量で分散が有限とする。<InlineMath math="\displaystyle \int W p_\theta \, d\nu" /> は積分の中で微分でき、<InlineMath math="I_n(\theta) > 0" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="V_\theta(W) \geq \frac{g'(\theta)^2}{I_n(\theta)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \int W p_\theta \, d\nu = g(\theta)" /> を微分すると、次を得る。</p>
                <BlockMath math="g'(\theta) = E_\theta [W \, s_\theta]" />
                <p className="mt-2">ここで <InlineMath math="s_\theta" /> は標本全体のスコアである。<InlineMath math="E_\theta s_\theta = 0" /> だから、右辺は <InlineMath math="W" /> と <InlineMath math="s_\theta" /> の共分散である。コーシー＝シュワルツの不等式（3-7 確率論I の Theorem 3.3-1）より <InlineMath math="g'(\theta)^2" /> は <InlineMath math="V_\theta(W) \, I_n(\theta)" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">等号が成り立つのは、<InlineMath math="W - g(\theta)" /> とスコアが比例するときに限ります。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (有効推定量)">
                <p>すべての <InlineMath math="\theta" /> でクラメール＝ラオの下界と同じ分散をもつ不偏推定量を<b>有効推定量</b>（efficient estimator）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (成功割合の有効性)">
                <p>ベルヌーイ標本の <InlineMath math="\bar{X}" /> は分散 <InlineMath math="\theta (1-\theta)/n" /> をもつ。<InlineMath math="I_n(\theta) = n / (\theta (1-\theta))" /> だから下界と一致し、<InlineMath math="\bar{X}" /> は有効推定量である。同じく正規標本の <InlineMath math="\bar{X}" /> は平均の有効推定量である。</p>
            </ContentBox>

            <p className="leading-relaxed">有効推定量はいつも存在するわけではありません。正規母集団の分散では、下界は <InlineMath math="2\sigma^4/n" /> ですが、不偏分散の分散は <InlineMath math="2\sigma^4/(n-1)" /> です。それでも、次の節以降の方法により、不偏分散は不偏推定量の中で最良であることが分かります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多次元の場合</h2>

            <ContentBox type="theorem" title="Theorem 2.3-2 (多次元のクラメール＝ラオの不等式)">
                <p>正則なモデルで <InlineMath math="I_n(\theta)" /> は正定値とする。<InlineMath math="W" /> は <InlineMath math="g(\theta) \in \mathbb{R}^m" /> の不偏推定量で、成分ごとに前の定理の条件を満たすとする。<InlineMath math="J" /> を <InlineMath math="g" /> のヤコビ行列とすると、次の行列は非負定値である。</p>
                <BlockMath math="\mathrm{Cov}_\theta(W) - J \, I_n(\theta)^{-1} J^\top" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in \mathbb{R}^m" /> をとり、<InlineMath math="b = I_n(\theta)^{-1} J^\top a" /> とする。微分と積分の交換より、<InlineMath math="a^\top W" /> と <InlineMath math="b^\top s_\theta" /> の共分散は次のとおりである。</p>
                <BlockMath math="a^\top J b = a^\top J I_n^{-1} J^\top a" />
                <p className="mt-2">また <InlineMath math="b^\top s_\theta" /> の分散も同じ値である。これを <InlineMath math="c" /> とすると、コーシー＝シュワルツの不等式より <InlineMath math="c^2 \leq (a^\top \mathrm{Cov}(W) a) \, c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">パラメータの一部だけを知りたい場合でも、残りが未知であることによって下界は一般に大きくなります。情報行列の逆行列の対角成分は、対角成分の逆数以上だからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">下界が成り立たない例</h2>

            <p className="leading-relaxed">正則条件を外すと、下界は意味を失います。</p>

            <ContentBox type="example" title="Example 2.3-2 (一様分布の端点)">
                <p>区間 <InlineMath math="(0, \theta)" /> の一様分布では、<InlineMath math="W = (n+1) X_{(n)} / n" /> は <InlineMath math="\theta" /> の不偏推定量で、次が成り立つ。</p>
                <BlockMath math="V_\theta(W) = \frac{\theta^2}{n (n+2)}" />
                <p className="mt-2">正則な場合の下界は <InlineMath math="1/n" /> の大きさだが、この分散は <InlineMath math="1/n^2" /> の大きさである。</p>
            </ContentBox>

            <p className="leading-relaxed">台の端がパラメータで動くと、端の近くの観測が非常に鋭い手がかりになります。積分の中で微分できないので、定理の仮定が満たされません。</p>

            <p className="leading-relaxed">次の図は、一様分布の端点を推定する2つの推定量の分散を比べたものです。</p>

            <Figure label="Figure 2.3-1" caption={<>一様分布の端点の不偏推定量の分散（平均値の2倍と、最大値の定数倍）</>}>
                <Fig420h />
            </Figure>

            <ContentBox type="remark" title="下界の使い方">
                <p>下界は、ある推定量がどのくらい改善の余地をもつかを測る物差しです。下界に届かなくても、不偏推定量の中で最小の分散をもつことはあり得ます。それを判定する道具が、2.5節と2.6節で扱う十分性と完備性です。</p>
            </ContentBox>

            <p className="leading-relaxed">証明は2つの事実だけでできています。不偏性の式を微分するとスコアとの共分散が現れることと、共分散が2つの標準偏差の積を超えないことです。偏りをもつ推定量についても、<InlineMath math="g" /> をその期待値に取りかえれば、分散の下界が得られます。</p>

            <p className="leading-relaxed">次の節では、下界や十分性の計算が見通しよくなる分布の型を調べます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>不偏推定量の分散は、<InlineMath math="g'(\theta)^2" /> を情報量で割った値以上である。</li>
                    <li>下界を達成する推定量を有効推定量という。</li>
                    <li>台がパラメータに依存すると、下界より小さい分散が実現し得る。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
