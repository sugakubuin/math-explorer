import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420ll } from '../figures/Figures';

export default function GeneralizedLinearModels() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">応答が成功か失敗か、あるいは件数である場合には、線形モデルはそのままでは使えません。確率は <InlineMath math="0" /> と <InlineMath math="1" /> の間に、件数の平均は正の値でなければならず、分散も平均に依存します。</p>

            <p className="leading-relaxed">一般化線形モデルは、この困難を2つの工夫で解決します。応答の分布を指数型分布族から選び、平均を適当な関数で変換してから1次式で表すのです。第2章の指数型分布族の性質が、そのまま計算に役立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モデル</h2>

            <ContentBox type="definition" title="Definition 8.5-1 (一般化線形モデル)">
                <p>応答 <InlineMath math="Y_i" /> は独立で、平均 <InlineMath math="\mu_i" /> の指数型分布族の分布に従うとする。<b>線形予測子</b> <InlineMath math="\eta_i = x_i^\top \beta" /> と平均を、単調で滑らかな<b>リンク関数</b> <InlineMath math="g" /> で <InlineMath math="g(\mu_i) = \eta_i" /> と結ぶモデルを<b>一般化線形モデル</b>という。<InlineMath math="\eta_i" /> が自然パラメータになるリンクを<b>正準リンク</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-1 (ロジスティック回帰とポアソン回帰)">
                <p>ベルヌーイ応答で <InlineMath math="\log (\mu/(1-\mu)) = x^\top \beta" /> とするのが<b>ロジスティック回帰</b>である。ポアソン応答で <InlineMath math="\log \mu = x^\top \beta" /> とするのが<b>ポアソン回帰</b>である。どちらも正準リンクである。正規応答と恒等リンクは線形回帰になる。</p>
            </ContentBox>

            <p className="leading-relaxed">ロジスティック回帰では、係数が <InlineMath math="1" /> 増える説明変数の効果は、オッズの <InlineMath math="e" /> 倍として読めます。たとえば <InlineMath math="\beta_1 = 0.7" /> ならば、<InlineMath math="x_1" /> が <InlineMath math="1" /> 増えるとオッズは約2倍になります。</p>

            <Figure label="Figure 8.5-1" caption={<>成功確率を S 字形の曲線で表すロジスティック回帰</>}>
                <Fig420ll />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最尤推定</h2>

            <ContentBox type="proposition" title="Proposition 8.5-1 (正準リンクの尤度方程式)">
                <p>正準リンクでは、尤度方程式は次の形になり、対数尤度は <InlineMath math="\beta" /> の凹関数である。</p>
                <BlockMath math="X^\top (y - \mu(\beta)) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対数尤度は定数を除いて <InlineMath math="\displaystyle \sum (y_i x_i^\top \beta - A(x_i^\top \beta))" /> である。勾配は <InlineMath math="\displaystyle \sum x_i (y_i - A'(x_i^\top \beta))" /> で、<InlineMath math="A' = \mu" /> である。ヘッセ行列は <InlineMath math="- X^\top W X" />、<InlineMath math="W" /> は <InlineMath math="A''" /> を並べた非負の対角行列だから、凹である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">線形回帰の正規方程式と同じ形ですが、<InlineMath math="\mu" /> が <InlineMath math="\beta" /> の非線形な関数なので、数値的に解きます。</p>

            <ContentBox type="example" title="Example 8.5-2 (ニュートン法による解法)">
                <p>更新は次の式である。</p>
                <BlockMath math="\beta' = \beta + (X^\top W X)^{-1} X^\top (y - \mu)" />
                <p className="mt-2">これは重み <InlineMath math="W" /> を更新しながら最小二乗問題を繰り返し解く形なので、<b>反復重みつき最小二乗法</b>と呼ばれる。</p>
            </ContentBox>

            <p className="leading-relaxed">情報行列は <InlineMath math="X^\top W X" /> です。正則な条件のもとで、<InlineMath math="\hat{\beta}" /> は平均 <InlineMath math="\beta" />、共分散 <InlineMath math="(X^\top W X)^{-1}" /> の正規分布で近似でき、ワルド検定と区間が作れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">適合度の評価</h2>

            <p className="leading-relaxed">当てはまりは、観測ごとに平均を自由に選んだ飽和モデルと比べた対数尤度の差の2倍で測ります。これを<b>逸脱度</b>（デビアンス）といい、残差平方和の一般化です。入れ子になった2つのモデルの逸脱度の差は、尤度比統計量なので、ウィルクスの定理によりカイ二乗分布で近似できます。</p>

            <ContentBox type="remark" title="解が存在しない場合">
                <p>ロジスティック回帰で、ある超平面が成功と失敗を完全に分けるならば、係数を大きくするほど尤度が増え、最尤推定値は存在しません。縮小の罰則を加える方法が、この場合の対処になります。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでで、確率の言葉を使った統計的推測の基本的な枠組みがそろいました。推定、区間、検定、回帰は、どれも尤度と射影という共通の道具で理解できます。</p>

            <p className="leading-relaxed">一般化線形モデルの係数は、応答そのものではなく、線形予測子の尺度で解釈する点に注意してください。</p>

            <p className="leading-relaxed">ロジスティック回帰の係数が対数オッズの差であることが、その例です。</p>

            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一般化線形モデルは、指数型分布族の応答と、リンク関数を通した線形予測子をもつ。</li>
                    <li>正準リンクでは尤度方程式が残差と説明変数の直交性の形になり、対数尤度は凹である。</li>
                    <li>当てはまりは逸脱度で測り、入れ子のモデルは尤度比で比べる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
