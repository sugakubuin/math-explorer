import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420hh } from '../figures/Figures';

export default function LinearModel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">身長から体重を予測する、広告費から売上を説明する、温度と圧力から反応の速度を調べる。ある量が他の量とどう関係するかを調べる道具が回帰分析です。説明される量を応答、説明する量を説明変数と呼びます。</p>

            <p className="leading-relaxed">線形回帰は、応答の平均が説明変数の1次式で表されるとするモデルです。1次式といっても、説明変数の2乗や対数を新しい変数にすればよいので、表せる関係は広いものになります。この節では行列で定式化し、推定の幾何的な意味を明らかにします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形モデル</h2>

            <ContentBox type="definition" title="Definition 8.1-1 (線形回帰モデル)">
                <p><InlineMath math="n" /> 次元の応答ベクトル <InlineMath math="y" /> が次の形で与えられるモデルを<b>線形回帰モデル</b>という。</p>
                <BlockMath math="y = X \beta + \varepsilon" />
                <p className="mt-2"><InlineMath math="X" /> は階数が <InlineMath math="p" /> の既知の <InlineMath math="n \times p" /> 行列（<InlineMath math="p < n" />）、<InlineMath math="\beta \in \mathbb{R}^p" /> は未知の係数、誤差 <InlineMath math="\varepsilon" /> は <InlineMath math="E \varepsilon = 0" />、<InlineMath math="\mathrm{Cov}(\varepsilon) = \sigma^2 I" /> を満たすとする。<InlineMath math="\varepsilon \sim N_n(0, \sigma^2 I)" /> を加えたものを<b>正規線形モデル</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (単回帰と分散分析)">
                <p><InlineMath math="p = 2" /> で <InlineMath math="X" /> の第1列を <InlineMath math="1" />、第2列を <InlineMath math="x_i" /> とすると単回帰 <InlineMath math="y_i = \beta_0 + \beta_1 x_i + \varepsilon_i" /> になる。群の指示変数を列にすると、第7章の一元配置の分散分析になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小二乗法</h2>

            <ContentBox type="definition" title="Definition 8.1-2 (最小二乗推定量)">
                <p><InlineMath math="|y - X \beta|^2" /> を最小にする <InlineMath math="\hat{\beta}" /> を<b>最小二乗推定量</b>という。<InlineMath math="\hat{y} = X \hat{\beta}" /> を<b>当てはめ値</b>、<InlineMath math="e = y - \hat{y}" /> を<b>残差</b>、<InlineMath math="\mathrm{RSS} = |e|^2" /> を<b>残差平方和</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-2 (5点のデータ)">
                <p>点 <InlineMath math="(1,2), (2,4), (3,5), (4,4), (5,5)" /> では、<InlineMath math="\hat{\beta}_1 = 6/10 = 0.6" />、<InlineMath math="\hat{\beta}_0 = 4 - 0.6 \cdot 3 = 2.2" /> である。残差は <InlineMath math="-0.8, 0.6, 1, -0.6, -0.2" /> で、<InlineMath math="\mathrm{RSS} = 2.4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">図にすると、各点から直線への縦の距離の2乗和を最小にしていることが分かります。</p>

            <Figure label="Figure 8.1-1" caption={<>5点のデータの最小二乗直線と残差</>}>
                <Fig420hh />
            </Figure>

            <ContentBox type="theorem" title="Theorem 8.1-1 (正規方程式と射影)">
                <p>最小二乗推定量は一意で、次の式で与えられる。</p>
                <BlockMath math="\hat{\beta} = (X^\top X)^{-1} X^\top y" />
                <p className="mt-2">当てはめ値は <InlineMath math="\hat{y} = H y" />、<InlineMath math="H = X (X^\top X)^{-1} X^\top" /> で、<InlineMath math="H" /> は <InlineMath math="X" /> の列空間への直交射影である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> の階数が <InlineMath math="p" /> なので <InlineMath math="X^\top X" /> は可逆である。上の <InlineMath math="\hat{\beta}" /> の残差は <InlineMath math="X^\top (y - X \hat{\beta}) = 0" /> を満たす。任意の <InlineMath math="\beta" /> について、次の分解が成り立つ。</p>
                <BlockMath math="\begin{aligned} |y - X \beta|^2 &= |y - X \hat{\beta}|^2 \\ &\quad + |X (\hat{\beta} - \beta)|^2 \end{aligned}" />
                <p className="mt-2">第2項が <InlineMath math="0" /> になるのは <InlineMath math="\beta = \hat{\beta}" /> のときだけである。<InlineMath math="H" /> は対称で <InlineMath math="H^2 = H" />、像は <InlineMath math="X" /> の列空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">式 <InlineMath math="X^\top e = 0" /> を<b>正規方程式</b>といいます。残差は説明変数のすべての列と直交します。定数の列があれば、残差の和は <InlineMath math="0" /> です。</p>

            <ContentBox type="example" title="Example 8.1-3 (単回帰の公式)">
                <p>単回帰では、正規方程式を解くと次を得る。</p>
                <BlockMath math="\hat{\beta}_1 = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}" />
                <p className="mt-2"><InlineMath math="\hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}" /> で、直線はデータの重心を通る。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで「線形」という言葉の意味を確認しておきます。</p>

            <ContentBox type="remark" title="線形とはパラメータについて">
                <p>線形回帰の「線形」は係数についての性質です。<InlineMath math="y = \beta_0 + \beta_1 x + \beta_2 x^2 + \varepsilon" /> も線形モデルです。一方、<InlineMath math="y = \beta_0 e^{\beta_1 x}" /> のように係数が非線形に入る場合は、非線形最小二乗法が必要です。</p>
            </ContentBox>

            <p className="leading-relaxed">最小二乗法は、ルジャンドルとガウスが天体の軌道の計算などのために用いた方法です。2乗和を使うことには、いくつかの利点があります。計算が連立1次方程式に帰着すること、直交射影という幾何的な意味をもつこと、そして誤差が独立で同じ正規分布に従うならば最尤推定と一致することです。誤差の絶対値の和を最小にする方法も使われます。こちらは外れ値の影響を受けにくい一方、一般に解の公式はなく、数値的に解きます。どの基準を使うかは、誤差の性質と目的で決まります。以下では、2乗和の基準が与える明快な構造を利用します。</p>

            <p className="leading-relaxed">次の節では、推定量の確率的な性質を調べます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>線形回帰モデルは、応答の平均が説明変数の1次式で表されるモデルである。</li>
                    <li>最小二乗推定量は正規方程式の解で、当てはめ値は列空間への直交射影である。</li>
                    <li>残差は説明変数の列と直交する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
