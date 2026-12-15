import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420ii } from '../figures/Figures';

export default function LeastSquaresProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">最小二乗法は、誤差の分布を仮定しなくても定義できる方法です。それでは、推定量はどのくらいよいのでしょうか。平均と分散だけの仮定で言えることと、正規分布を仮定して初めて言えることがあります。</p>

            <p className="leading-relaxed">前者の中心がガウス＝マルコフの定理です。線形な不偏推定量の中で、最小二乗推定量の分散が最小になります。後者では、推定量と残差が独立になり、第5章と第6章の正確な方法が使えます。どちらも、射影の性質だけから導かれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平均と分散</h2>

            <ContentBox type="theorem" title="Theorem 8.2-1 (最小二乗推定量の平均と共分散)">
                <p>線形回帰モデルで、次が成り立つ。</p>
                <BlockMath math="E \hat{\beta} = \beta, \quad \mathrm{Cov}(\hat{\beta}) = \sigma^2 (X^\top X)^{-1}" />
                <p className="mt-2">また <InlineMath math="\hat{\sigma}^2 = \mathrm{RSS}/(n-p)" /> は <InlineMath math="\sigma^2" /> の不偏推定量である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{\beta} = \beta + (X^\top X)^{-1} X^\top \varepsilon" /> だから、平均と共分散は誤差の平均と共分散から従う。残差は <InlineMath math="e = (I - H) \varepsilon" /> で、<InlineMath math="E |e|^2 = \sigma^2 \, \mathrm{tr}(I - H) = \sigma^2 (n - p)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共分散の式を単回帰に当てはめると、実験の計画への指針が得られます。</p>

            <ContentBox type="example" title="Example 8.2-1 (傾きの分散)">
                <p>単回帰の傾きの分散は <InlineMath math="\displaystyle \sigma^2 / \sum (x_i - \bar{x})^2" /> である。上の5点のデータでは <InlineMath math="\hat{\sigma}^2 = 2.4/3 = 0.8" />、傾きの標準誤差は <InlineMath math="\sqrt{0.8/10}" />、約 <InlineMath math="0.283" /> である。説明変数を広い範囲にとるほど、傾きの推定は正確になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス＝マルコフの定理</h2>

            <ContentBox type="theorem" title="Theorem 8.2-2 (ガウス＝マルコフの定理)">
                <p>任意の <InlineMath math="a \in \mathbb{R}^p" /> について、<InlineMath math="y" /> の1次式 <InlineMath math="c^\top y" /> が <InlineMath math="a^\top \beta" /> の不偏推定量ならば、次が成り立つ。</p>
                <BlockMath math="V(c^\top y) \geq V(a^\top \hat{\beta})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての <InlineMath math="\beta" /> で <InlineMath math="E c^\top y = c^\top X \beta = a^\top \beta" /> だから <InlineMath math="X^\top c = a" /> である。<InlineMath math="d = c - X (X^\top X)^{-1} a" /> は <InlineMath math="X^\top d = 0" /> を満たすので、<InlineMath math="c" /> の2つの部分は直交する。</p>
                <BlockMath math="|c|^2 = a^\top (X^\top X)^{-1} a + |d|^2" />
                <p className="mt-2"><InlineMath math="V(c^\top y) = \sigma^2 |c|^2" /> で、第1項が <InlineMath math="V(a^\top \hat{\beta})" /> を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正規性を仮定せずに、すべての線形不偏推定量に勝ちます。ただし非線形の推定量や偏りのある推定量まで含めると、より小さい誤差のものがあり得ます。</p>

            <p className="leading-relaxed">下の図は、当てはめの幾何を表しています。<InlineMath math="y" /> の列空間への射影が <InlineMath math="\hat{y}" /> で、残差はそれと直交します。</p>

            <Figure label="Figure 8.2-1" caption={<>応答ベクトルの列空間への直交射影と残差</>}>
                <Fig420ii />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規線形モデル</h2>

            <ContentBox type="theorem" title="Theorem 8.2-3 (正規線形モデルの分布)">
                <p>正規線形モデルでは、<InlineMath math="\hat{\beta}" /> と <InlineMath math="\mathrm{RSS}" /> は独立で、次が成り立つ。</p>
                <BlockMath math="\hat{\beta} \sim N_p(\beta, \sigma^2 (X^\top X)^{-1})" />
                <BlockMath math="\mathrm{RSS} / \sigma^2 \sim \chi^2_{n-p}" />
                <p className="mt-2">また <InlineMath math="\hat{\beta}" /> は <InlineMath math="\beta" /> の最尤推定量である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{\beta}" /> の分布は <InlineMath math="\varepsilon" /> の1次変換から従う。<InlineMath math="\hat{\beta}" /> は <InlineMath math="H \varepsilon" /> の関数、<InlineMath math="\mathrm{RSS} = |(I-H) \varepsilon|^2" /> だから、射影の分解の定理より2つは独立で、後者の分布を得る。対数尤度は <InlineMath math="\beta" /> に <InlineMath math="-|y - X\beta|^2 / (2 \sigma^2)" /> を通してだけ依存するので、最大化は最小二乗と同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、第1章の正規標本の定理の一般化です。説明変数が定数の列だけのとき、<InlineMath math="\hat{\beta} = \bar{y}" />、<InlineMath math="\mathrm{RSS} = (n-1) S^2" /> になります。</p>

            <ContentBox type="remark" title="正規性を外した場合">
                <p>誤差が正規でなくても、標本が大きく、どの1点の影響も小さければ、<InlineMath math="\hat{\beta}" /> は漸近的に正規分布に従います。条件は、てこ比 <InlineMath math="h_{ii}" /> の最大値が <InlineMath math="0" /> に近づくことで、リンデベルグの定理で示せます。このとき、以下の節の検定と区間は近似的に正しくなります。</p>
            </ContentBox>

            <p className="leading-relaxed">これらの結果は、説明変数の行列を固定したもとでの主張です。説明変数も偶然に決まる場合は、その値を条件にした平均と分散と読みます。条件付きで不偏ならば、平均をとっても不偏性は保たれます。一方、誤差の分散が観測ごとに異なる場合や、誤差が相関をもつ場合には、上の共分散の式は成り立ちません。分散の構造が分かっていれば、データを変換することで同じ理論に帰着できます。</p>

            <p className="leading-relaxed">この場合の方法を一般化最小二乗法といいます。</p>

            <p className="leading-relaxed">次の節では、係数の検定と信頼域を扱います。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最小二乗推定量は不偏で、共分散は <InlineMath math="\sigma^2 (X^\top X)^{-1}" /> である。</li>
                    <li>線形不偏推定量の中で、最小二乗推定量の分散は最小である。</li>
                    <li>正規性のもとでは、係数の推定量と残差平方和は独立である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
