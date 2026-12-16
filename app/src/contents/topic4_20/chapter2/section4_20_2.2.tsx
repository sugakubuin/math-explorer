import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420g } from '../figures/Figures';

export default function FisherInformation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">データがパラメータについてどれだけ多くのことを教えてくれるかは、分布がパラメータにどれだけ敏感かで決まります。パラメータを少し動かしても分布がほとんど変わらなければ、データから値を絞り込むのは困難です。大きく変われば、少ないデータでも区別できます。</p>

            <p className="leading-relaxed">この敏感さを数で表すのがフィッシャー情報量です。対数尤度（ゆうど）の傾きのばらつきとして定義されます。次の節では、この量が推定の精度の限界を与えることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則条件とスコア</h2>

            <p className="leading-relaxed">微分を積分の中で行えるように、モデルに条件をおきます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (正則なモデル)">
                <p><InlineMath math="\Theta \subset \mathbb{R}^k" /> を開集合とし、モデルは <InlineMath math="\nu" /> に支配されるとする。次を満たすモデルを<b>正則</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>集合 <InlineMath math="\{ x : p_\theta(x) > 0 \}" /> は <InlineMath math="\theta" /> によらない。</li>
                    <li><InlineMath math="p_\theta(x)" /> は <InlineMath math="\theta" /> について2回連続微分可能である。</li>
                    <li><InlineMath math="\displaystyle \int p_\theta \, d\nu = 1" /> の両辺は、積分の中で2回まで微分できる。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (台が動くモデル)">
                <p>区間 <InlineMath math="(0, \theta)" /> の一様分布は、密度が正となる集合が <InlineMath math="\theta" /> とともに変わるので正則でない。一方、指数分布や正規分布のモデルは正則である。</p>
            </ContentBox>

            <p className="leading-relaxed">微分が積分の中に入ることは、ルベーグ積分の微分の定理（3-3 測度論 の Theorem 3.6-2）で、密度の微分を可積分な関数でおさえて確かめます。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (スコア関数とフィッシャー情報量)">
                <p>正則なモデルで、次の勾配を<b>スコア関数</b>という。</p>
                <BlockMath math="s_\theta(x) = \nabla_\theta \log p_\theta(x)" />
                <p className="mt-2">次の行列を<b>フィッシャー情報量</b>（Fisher information）といい、有限であるとする。</p>
                <BlockMath math="I(\theta) = E_\theta \left[ s_\theta(X) \, s_\theta(X)^\top \right]" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (ベルヌーイ分布)">
                <p><InlineMath math="\log p_\theta(x) = x \log \theta + (1-x) \log (1-\theta)" /> より、スコアは <InlineMath math="(x - \theta) / (\theta (1 - \theta))" /> である。<InlineMath math="E_\theta (X - \theta)^2 = \theta (1-\theta)" /> だから、次を得る。</p>
                <BlockMath math="I(\theta) = \frac{1}{\theta (1 - \theta)}" />
                <p className="mt-2">成功確率が <InlineMath math="0" /> や <InlineMath math="1" /> に近いほど、1回の観測がもつ情報は大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">スコアの平均は <InlineMath math="0" /> になり、情報量はスコアの分散です。2階微分の平均としても表せます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (情報量の別の表示)">
                <p>正則なモデルでは <InlineMath math="E_\theta s_\theta(X) = 0" /> であり、次が成り立つ。</p>
                <BlockMath math="I(\theta) = - E_\theta \left[ \nabla_\theta^2 \log p_\theta(X) \right]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \int p_\theta \, d\nu = 1" /> を微分すると <InlineMath math="\displaystyle \int s_\theta p_\theta \, d\nu = 0" /> である。対数密度の2階微分は次の形になる。</p>
                <BlockMath math="\nabla^2 \log p_\theta = \frac{\nabla^2 p_\theta}{p_\theta} - s_\theta s_\theta^\top" />
                <p className="mt-2">両辺の期待値をとる。第1項の期待値は <InlineMath math="\displaystyle \int \nabla^2 p_\theta \, d\nu = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2階微分による表示は、対数尤度の曲がり方が情報量であることを示します。曲がりがきつければ、最大の位置がはっきり定まります。</p>

            <Figure label="Figure 2.2-1" caption={<>ベルヌーイ分布の対数尤度（成功割合 0.6、大きさ 10 と 100）</>}>
                <Fig420g />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">加法性とパラメータの取りかえ</h2>

            <p className="leading-relaxed">独立な観測を重ねると、情報は足し合わされます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (情報量の加法性)">
                <p>大きさ <InlineMath math="n" /> の無作為標本の情報量 <InlineMath math="I_n(\theta)" /> は次のとおりである。</p>
                <BlockMath math="I_n(\theta) = n \, I(\theta)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>標本の対数密度は1個分の和なので、スコアは <InlineMath math="s_\theta(X_i)" /> の和である。各項は独立で平均 <InlineMath math="0" /> だから、交差する項の期待値は <InlineMath math="0" /> で、和の2次モーメントは <InlineMath math="n I(\theta)" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">パラメータが2つ以上あるときは、情報量は行列になります。正規分布で計算します。</p>

            <ContentBox type="example" title="Example 2.2-3 (正規分布の2つのパラメータ)">
                <p><InlineMath math="N(\mu, v)" /> のパラメータを <InlineMath math="(\mu, v)" /> とすると、スコアは <InlineMath math="(x - \mu)/v" /> と <InlineMath math="((x-\mu)^2 - v)/(2v^2)" /> である。3次の中心モーメントが <InlineMath math="0" /> なので非対角成分は消え、情報行列は対角成分が <InlineMath math="1/v" />、<InlineMath math="1/(2v^2)" /> の対角行列になる。</p>
            </ContentBox>

            <p className="leading-relaxed">情報量は、パラメータの目盛りの取り方に依存します。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (パラメータの変換)">
                <p><InlineMath math="k = 1" /> とし、<InlineMath math="\theta = \tau(\eta)" /> を微分が <InlineMath math="0" /> にならない滑らかな変換とする。<InlineMath math="\eta" /> をパラメータとした情報量 <InlineMath math="J(\eta)" /> は次のとおりである。</p>
                <BlockMath math="J(\eta) = I(\tau(\eta)) \, \tau'(\eta)^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\eta" /> に関するスコアは、合成関数の微分より <InlineMath math="s_{\tau(\eta)}(x) \, \tau'(\eta)" /> である。2乗して期待値をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この式は、推定の精度がパラメータの表し方に応じて変わることを示します。たとえば成功確率の代わりに対数オッズを使うと、情報量は <InlineMath math="p (1-p)" /> になり、確率が極端なときに情報が小さくなります。同じデータでも、どの量を知りたいかによって難しさが違います。</p>

            <ContentBox type="remark" title="情報量という名前">
                <p>データを統計量に要約すると、情報量は増えることがありません。元のデータと同じ情報量を保つ要約があれば、それで十分だと言えます。この考え方は、2.5節の十分統計量として定式化されます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、情報量が不偏推定量の分散の下界を与えることを示します。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スコアは対数密度の微分で、平均は <InlineMath math="0" />、分散がフィッシャー情報量である。</li>
                    <li>情報量は対数密度の2階微分の平均の符号を変えたものでもある。</li>
                    <li>独立な観測の情報量は足し合わされ、大きさ <InlineMath math="n" /> の標本では <InlineMath math="n" /> 倍になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
