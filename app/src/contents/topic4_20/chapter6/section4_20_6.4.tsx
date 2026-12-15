import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420bb } from '../figures/Figures';

export default function LikelihoodRatioTest() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">パラメータがいくつもあって、そのうち一部だけに関心がある場合、ネイマン＝ピアソンの補題はそのままでは使えません。そこで、仮説の範囲内で最もよく説明できる尤度と、全体で最もよく説明できる尤度を比べるという方法をとります。</p>

            <p className="leading-relaxed">比が小さいほど、仮説による制限がデータの説明を大きく損なっています。多くの古典的な検定はこの方法で導けます。しかも、比の分布は大標本で常にカイ二乗分布になります。自由度は、仮説が課す制約の個数です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">尤度比検定</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (尤度比検定)">
                <p>次の比を<b>尤度比</b>という。</p>
                <BlockMath math="\Lambda(x) = \frac{\sup_{\theta \in \Theta_0} p_\theta(x)}{\sup_{\theta \in \Theta} p_\theta(x)}" />
                <p className="mt-2"><InlineMath math="\Lambda" /> が小さいとき、すなわち <InlineMath math="-2 \log \Lambda" /> が大きいときに <InlineMath math="H_0" /> を棄却する検定を<b>尤度比検定</b>（likelihood ratio test）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (正規分布の平均)">
                <p>分散が未知の正規母集団で <InlineMath math="H_0 : \mu = \mu_0" /> を考える。最尤推定値を代入すると、次の式になる。</p>
                <BlockMath math="\Lambda = \left( 1 + \frac{T^2}{n - 1} \right)^{-n/2}" />
                <p className="mt-2">ここで <InlineMath math="T = \sqrt{n} (\bar{X} - \mu_0)/S" /> である。よって尤度比検定は <InlineMath math="|T|" /> が大きいときに棄却する両側t検定である。</p>
            </ContentBox>

            <p className="leading-relaxed">有限の標本で分布が分かるこの例は例外で、一般には極限分布を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ウィルクスの定理</h2>

            <p className="leading-relaxed">パラメータを <InlineMath math="\theta = (\psi, \lambda)" /> と分け、<InlineMath math="\psi \in \mathbb{R}^r" />、<InlineMath math="H_0 : \psi = \psi_0" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ウィルクスの定理)">
                <p>3.2節の漸近正規性の条件が成り立ち、真の値は <InlineMath math="\theta_0 = (\psi_0, \lambda_0)" /> とする。<InlineMath math="H_0" /> のもとの最尤推定量 <InlineMath math="\hat{\theta}_0" /> と全体の最尤推定量 <InlineMath math="\hat{\theta}" /> は一致性をもち、尤度方程式を満たすとする。このとき次が成り立つ。</p>
                <BlockMath math="-2 \log \Lambda \to \chi^2_r" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z = S_n(\theta_0)/\sqrt{n}" /> とする。<InlineMath math="\ell(\theta_0)" /> を <InlineMath math="\hat{\theta}" /> のまわりで2次の項まで展開すると、1次の項は尤度方程式より消える。漸近正規性の証明と同じ評価で、次が成り立つ。</p>
                <BlockMath math="2 (\ell(\hat{\theta}) - \ell(\theta_0)) = Z^\top I^{-1} Z + o" />
                <p className="mt-2">ここで <InlineMath math="o" /> は <InlineMath math="0" /> に確率収束する項である。同様に <InlineMath math="\lambda" /> だけを動かすと、次を得る。</p>
                <BlockMath math="2 (\ell(\hat{\theta}_0) - \ell(\theta_0)) = Z_\lambda^\top I_{\lambda\lambda}^{-1} Z_\lambda + o" />
                <p className="mt-2"><InlineMath math="W = I^{-1/2} Z" /> は <InlineMath math="N(0, I_k)" /> に分布収束する。<InlineMath math="E" /> を <InlineMath math="\lambda" /> 成分の埋め込み行列とし、<InlineMath math="P" /> を <InlineMath math="I^{1/2} E" /> の列空間への直交射影とする。2つの式の差は <InlineMath math="|W|^2 - |PW|^2 + o" /> である。<InlineMath math="P" /> の階数は <InlineMath math="k - r" /> だから、射影の分解の定理より極限は <InlineMath math="\chi^2_r" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">自由度は、全体の次元と仮説の次元の差です。仮説がパラメータの滑らかな <InlineMath math="r" /> 本の式で表される場合も、座標を取りかえれば同じ結論になります。</p>

            <ContentBox type="example" title="Example 6.4-2 (比率の尤度比検定)">
                <p><InlineMath math="n = 100" /> で成功が <InlineMath math="60" /> 回のとき、<InlineMath math="H_0 : p = 0.5" /> に対する <InlineMath math="-2 \log \Lambda" /> は約 <InlineMath math="4.03" /> である。<InlineMath math="\chi^2_1" /> の上側5パーセント点 <InlineMath math="3.84" /> を超えるので棄却する。なお、正規近似の統計量の2乗は <InlineMath math="4.00" /> で、近い値になる。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図は、この2つの統計量を成功の割合の関数として描いたものです。仮説の値の近くではほぼ重なります。</p>

            <Figure label="Figure 6.4-1" caption={<>大きさ 100 の尤度比統計量と正規近似の統計量の2乗</>}>
                <Fig420bb />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワルド検定とスコア検定</h2>

            <p className="leading-relaxed">尤度比のほかに、漸近的に同じ性能をもつ検定が2つあります。<b>ワルド検定</b>は、推定量 <InlineMath math="\hat{\psi}" /> と <InlineMath math="\psi_0" /> の差を推定した分散で標準化します。<b>スコア検定</b>は、仮説のもとの推定値でのスコアの大きさを使います。どちらも <InlineMath math="H_0" /> のもとで <InlineMath math="\chi^2_r" /> に分布収束し、尤度比統計量との差は <InlineMath math="0" /> に確率収束します。</p>

            <p className="leading-relaxed">前者は全体の推定値だけ、後者は仮説のもとの推定値だけを計算すれば済むので、計算の都合で選ばれます。</p>

            <ContentBox type="remark" title="定理の適用できない場合">
                <p>真の値がパラメータ空間の境界にある場合や、仮説のもとで一部のパラメータが識別できなくなる場合には、極限はカイ二乗分布になりません。分散が <InlineMath math="0" /> かどうかの検定や、混合分布の成分の個数の検定がその例です。</p>
            </ContentBox>

            <p className="leading-relaxed">尤度比検定は、パラメータの表し方を変えても結果が変わりません。最大尤度の値が表し方によらないからです。一方、ワルド検定の値は表し方に依存することがあります。</p>

            <p className="leading-relaxed">次の節では、検定を実施する前に必要な標本の大きさを決めます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>尤度比検定は、仮説のもとの最大尤度と全体の最大尤度の比で判定する。</li>
                    <li>正則な条件のもとで、<InlineMath math="-2 \log \Lambda" /> は制約の個数を自由度とするカイ二乗分布に近づく。</li>
                    <li>ワルド検定とスコア検定は、大標本で尤度比検定と同じ性能をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
