import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41823 } from '../figures/Figures';

export default function ExtremeValueApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">極値理論の実用上の価値は、観測されたことのない大きさの事象の確率を、理論に裏づけられた形で外挿できることにあります。50年分の水位の記録から、200年に一度の高さを推定したい、といった問題です。</p>

            <p className="leading-relaxed">外挿の根拠になるのは、どんな分布から出発しても、最大値や大きな超過分の分布が限られた形に近づくという定理です。この節では、2つの代表的な方法を紹介します。期間ごとの最大値を使う方法と、高い水準を超えたデータを使う方法です。最後に、金融のリスク管理への接続を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">再現水準</h2>

            <p className="leading-relaxed">1年ごとの最大値が一般化極値分布に従うとみなします。位置 <InlineMath math="\mu" /> と尺度 <InlineMath math="\sigma > 0" /> を加えた分布関数は <InlineMath math="G_{\xi}((z - \mu)/\sigma)" /> です。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (再現水準)">
                <p>期間の最大値 <InlineMath math="M" /> の分布関数を <InlineMath math="G" /> とする。<InlineMath math="m > 1" /> に対して、<InlineMath math="P(M > z_m) = 1/m" /> を満たす <InlineMath math="z_m" /> を、再現期間 <InlineMath math="m" /> の<b>再現水準</b>（return level）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (100年の水準)">
                <p>年最大値がグンベル分布 <InlineMath math="G(z) = \exp(-e^{-(z-\mu)/\sigma})" /> に従うとする。<InlineMath math="G(z_{100}) = 0.99" /> を解くと <InlineMath math="z_{100} = \mu - \sigma \log(-\log 0.99) \approx \mu + 4.60 \sigma" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般の形状パラメータでは、次の式になります。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (再現水準の公式)">
                <p><InlineMath math="\xi \neq 0" /> のとき、次が成り立つ。</p>
                <BlockMath math="z_m = \mu + \frac{\sigma}{\xi} \Big( \Big( -\log\Big( 1 - \frac1m \Big) \Big)^{-\xi} - 1 \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G_{\xi}((z-\mu)/\sigma) = 1 - 1/m" /> の対数をとると、<InlineMath math="(1 + \xi (z-\mu)/\sigma)^{-1/\xi} = -\log(1 - 1/m)" /> となる。これを <InlineMath math="z" /> について解く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式を使って、形状パラメータの影響の大きさを調べます。</p>

            <ContentBox type="example" title="Example 6.4-2 (形状パラメータの影響)">
                <p><InlineMath math="\mu = 0" />、<InlineMath math="\sigma = 1" />、<InlineMath math="m = 1000" /> とする。<InlineMath math="\xi = 0" /> では <InlineMath math="z_m \approx 6.91" />、<InlineMath math="\xi = 0.2" /> では約 <InlineMath math="14.9" />、<InlineMath math="\xi = -0.2" /> では約 <InlineMath math="3.74" /> となる。<InlineMath math="\xi" /> の推定の誤差が、遠い外挿では大きな違いになる。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>再現期間と再現水準の関係。形状パラメータの符号で曲がり方が変わる。</>}>
                <Fig41823 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閾値（いきち）を超える分布</h2>

            <p className="leading-relaxed">期間の最大値だけを使うと、多くのデータを捨てることになります。高い水準 <InlineMath math="u" /> を超えた観測をすべて使う方法を考えます。超えた分 <InlineMath math="X - u" /> の条件付き分布を <InlineMath math="F_u" /> とします。</p>

            <ContentBox type="definition" title="Definition 6.4-2 (一般化パレート分布)">
                <p><InlineMath math="\beta > 0" />、実数 <InlineMath math="\xi" /> に対し、<InlineMath math="x \geq 0" /> かつ <InlineMath math="1 + \xi x/\beta > 0" /> で次の分布関数をもつ分布を<b>一般化パレート分布</b>（generalized Pareto distribution、GPD）という。</p>
                <BlockMath math="H_{\xi, \beta}(x) = 1 - \Big( 1 + \frac{\xi x}{\beta} \Big)^{-1/\xi}" />
                <p className="mt-2"><InlineMath math="\xi = 0" /> では <InlineMath math="1 - e^{-x/\beta}" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-3 (形状パラメータと分布の型)">
                <p><InlineMath math="\xi = 0" /> は指数分布である。<InlineMath math="\xi = -1" /> では <InlineMath math="H(x) = x/\beta" />（<InlineMath math="0 \leq x \leq \beta" />）で一様分布になる。<InlineMath math="\xi > 0" /> はパレート型の重い裾をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">超過分の分布も、高い水準では限られた形に近づきます。前の節の吸引域の条件が、そのまま証明になります。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ピカンズ＝バルケマ＝デハーンの定理)">
                <p><InlineMath math="F \in D(G_{\xi})" /> ならば、正の関数 <InlineMath math="\beta(u)" /> があって、<InlineMath math="u \uparrow x_F" /> のとき次が成り立つ。</p>
                <BlockMath math="\sup_{x} |F_u(x) - H_{\xi, \beta(u)}(x)| \to 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \geq 0" /> について <InlineMath math="1 - F_u(\beta(u) y) = \bar{F}(u + \beta(u) y)/\bar{F}(u)" /> である。<InlineMath math="\xi > 0" /> では <InlineMath math="\beta(u) = \xi u" /> とする。Theorem 6.3-1 の正則変動より、比は <InlineMath math="(1 + \xi y)^{-1/\xi}" /> に収束する。<InlineMath math="\xi < 0" /> では <InlineMath math="\beta(u) = -\xi (x_F - u)" /> とし、Theorem 6.3-2 の正則変動を使うと同じ極限を得る。<InlineMath math="\xi = 0" /> では <InlineMath math="\beta(u) = g(u)" /> とし、Theorem 6.3-3 を使う。極限の分布関数は連続で、各点で収束する単調な関数の列だから、収束は一様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の近似が厳密になる例を見ておきます。</p>

            <ContentBox type="example" title="Example 6.4-4 (パレート型の超過分)">
                <p><InlineMath math="\bar{F}(x) = x^{-2}" />（<InlineMath math="x \geq 1" />）ならば、<InlineMath math="u \geq 1" /> で <InlineMath math="1 - F_u(x) = (1 + x/u)^{-2}" /> である。これは <InlineMath math="\xi = 1/2" />、<InlineMath math="\beta = u/2" /> の一般化パレート分布そのもので、近似の誤差はない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リスク管理への応用</h2>

            <p className="leading-relaxed">損失額 <InlineMath math="X" /> の超過分を一般化パレート分布で近似すると、大きな分位点の式が得られます。<InlineMath math="p" /> を小さい確率、<InlineMath math="\zeta = P(X > u)" /> とします。</p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (裾の分位点と平均超過)">
                <p><InlineMath math="x > u" /> で <InlineMath math="P(X > x) = \zeta (1 + \xi (x-u)/\beta)^{-1/\xi}" />（<InlineMath math="0 < \xi < 1" />）とする。<InlineMath math="p < \zeta" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="P(X > v_p) = p" /> となる値は <InlineMath math="v_p = u + (\beta/\xi)((p/\zeta)^{-\xi} - 1)" />。</p>
                <p className="mt-2">(2) <InlineMath math="E[X \mid X > v_p] = (v_p + \beta - \xi u)/(1 - \xi)" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は <InlineMath math="\zeta (1 + \xi (v-u)/\beta)^{-1/\xi} = p" /> を <InlineMath math="v" /> について解く。(2) は <InlineMath math="\displaystyle E[X - v \mid X > v] = \int_0^{\infty} P(X > v + t) / P(X > v) \, dt" /> を使う。比は <InlineMath math="(1 + \xi t / \beta_v)^{-1/\xi}" /> で、<InlineMath math="\beta_v = \beta + \xi (v - u)" /> である。<InlineMath math="\xi < 1" /> より積分は <InlineMath math="\beta_v/(1 - \xi)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題の式に数値を入れて計算します。</p>

            <ContentBox type="example" title="Example 6.4-5 (損失の分位点)">
                <p><InlineMath math="u = 10" />、<InlineMath math="\beta = 2" />、<InlineMath math="\xi = 0.25" />、<InlineMath math="\zeta = 0.05" />、<InlineMath math="p = 0.001" /> とする。<InlineMath math="(p/\zeta)^{-\xi} = 50^{0.25} \approx 2.659" /> だから <InlineMath math="v_p \approx 23.3" /> である。平均超過を含めた値は <InlineMath math="(23.3 + 2 - 2.5)/0.75 \approx 30.4" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">実際の応用での呼び名と注意点を述べます。</p>

            <ContentBox type="remark" title="金融と保険への接続">
                <p>分位点 <InlineMath math="v_p" /> はバリュー・アット・リスク、それを超えた場合の平均は期待ショートフォールと呼ばれ、金融機関の必要資本の計算に使われます。実際のデータには時間的な依存や変動の集まりがあるので、独立同分布という前提の確認が欠かせません。保険数理の大口損害や、数理ファイナンスのリスク尺度の理論へと、この分野はつながっていきます。</p>
            </ContentBox>

            <p className="leading-relaxed">極値理論による外挿は、仮定が成り立つ範囲で意味をもちます。推定値とともに、閾値（いきち）の選び方や不確かさの幅を示すことが実務では大切です。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>再現水準は、年最大値の分布の分位点である。</li>
                    <li>高い水準の超過分は、一般化パレート分布で近似できる。</li>
                    <li>超過分のモデルから、裾の分位点と平均超過が計算できる。</li>
                    <li>外挿の精度は、形状パラメータの推定に大きく左右される。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">この章で、和の極限と並ぶ最大値の極限の理論を整理しました。これで、独立な確率変数の極限定理を一通り学んだことになります。</p>
        </section>
    );
}
