import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4186 } from '../figures/Figures';

export default function LocalLimitTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">中心極限定理は、区間に入る確率が正規分布の積分に近づくことを述べます。しかし、硬貨を <InlineMath math="100" /> 回投げて表がちょうど <InlineMath math="50" /> 回出る確率のような、1点の確率については何も言いません。区間の幅が <InlineMath math="n" /> とともに縮むと、分布収束だけでは情報が足りないのです。</p>

            <p className="leading-relaxed">局所極限定理は、1点の確率や密度の値まで、正規分布の密度で近似できることを主張します。そのためには、分布がどのような点の上に乗っているかという、算術的な性質が関係します。特性関数の反転公式を使うと、この性質が自然に現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">格子分布</h2>

            <p className="leading-relaxed">整数値の確率変数の和は整数にしか値をとりません。偶数と <InlineMath math="1" /> の差のように、値が飛び飛びになる間隔を正確に記述する必要があります。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (格子分布)">
                <p><InlineMath math="X" /> が、ある <InlineMath math="a" /> と <InlineMath math="h > 0" /> について <InlineMath math="P(X \in a + h\mathbb{Z}) = 1" /> を満たすとき、<InlineMath math="X" /> の分布を<b>格子分布</b>（lattice distribution）という。<InlineMath math="X" /> が定数でないとき、この条件を満たす <InlineMath math="h" /> の最大値を<b>最大間隔</b>（maximal span）という。格子分布でない分布を非格子分布という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (符号の変数)">
                <p><InlineMath math="X" /> が <InlineMath math="\pm 1" /> をとるとき、値は <InlineMath math="1 + 2\mathbb{Z}" /> に含まれる。<InlineMath math="-1" /> と <InlineMath math="1" /> の差は <InlineMath math="2" /> だから、最大間隔は <InlineMath math="2" /> である。<InlineMath math="h = 1" /> でも条件は満たされるが、最大ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">間隔の情報は、特性関数の絶対値が <InlineMath math="1" /> になる場所に現れます。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (特性関数と格子)">
                <p><InlineMath math="t \neq 0" /> について、<InlineMath math="|\varphi(t)| = 1" /> であることと、ある <InlineMath math="a" /> で <InlineMath math="P(X \in a + (2\pi/t)\mathbb{Z}) = 1" /> であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\varphi(t)| = 1" /> ならば <InlineMath math="\varphi(t) = e^{ita}" /> となる実数 <InlineMath math="a" /> がある。このとき</p>
                <BlockMath math="E\big[ 1 - \cos(t(X - a)) \big] = 1 - \mathrm{Re}\, (e^{-ita} \varphi(t)) = 0" />
                <p className="mt-2">であり、中身は非負だから、ほとんど確実に <InlineMath math="t(X - a) \in 2\pi\mathbb{Z}" /> である。逆向きは、<InlineMath math="e^{itX} = e^{ita}" /> となるので明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">とくに、最大間隔が <InlineMath math="h" /> ならば、<InlineMath math="0 < |t| < 2\pi/h" /> で <InlineMath math="|\varphi(t)| < 1" /> です。非格子分布では、すべての <InlineMath math="t \neq 0" /> で <InlineMath math="|\varphi(t)| < 1" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">格子分布の局所極限定理</h2>

            <p className="leading-relaxed">以下では <InlineMath math="X_1, X_2, \ldots" /> を独立同分布で、平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma^2 > 0" /> とし、<InlineMath math="S_n = X_1 + \cdots + X_n" /> とします。<InlineMath math="\phi_{\sigma}" /> で平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma^2" /> の正規分布の密度を表します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (局所極限定理（格子分布）)">
                <p><InlineMath math="X_1" /> が最大間隔 <InlineMath math="h" /> の格子分布に従い、<InlineMath math="P(X_1 \in a + h\mathbb{Z}) = 1" /> とする。<InlineMath math="x" /> が <InlineMath math="na + h\mathbb{Z}" /> を動くとき、次が成り立つ。</p>
                <BlockMath math="\sup_x \left| \frac{\sqrt{n}}{h} P(S_n = x) - \phi_{\sigma}\Big( \frac{x}{\sqrt{n}} \Big) \right| \to 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S_n" /> の値は <InlineMath math="na + h\mathbb{Z}" /> にあるので、フーリエ係数の公式より</p>
                <BlockMath math="P(S_n = x) = \frac{h}{2\pi} \int_{-\pi/h}^{\pi/h} e^{-itx} \varphi(t)^n \, dt" />
                <p className="mt-2">である。<InlineMath math="t = u/\sqrt{n}" /> と置換し、正規分布の密度の反転公式と比べると、求める差は次の量の <InlineMath math="1/(2\pi)" /> 倍以下である。</p>
                <BlockMath math="\int_{-\infty}^{\infty} \Big| \varphi\Big(\frac{u}{\sqrt{n}}\Big)^n 1_{\{|u| \leq \pi\sqrt{n}/h\}} - e^{-\sigma^2 u^2/2} \Big| du" />
                <p className="mt-2">各 <InlineMath math="u" /> で、被積分関数は中心極限定理の計算より <InlineMath math="0" /> に収束する。<InlineMath math="\varphi(s) = 1 - \sigma^2 s^2/2 + o(s^2)" /> だから、ある <InlineMath math="\delta > 0" /> で <InlineMath math="|s| \leq \delta" /> ならば <InlineMath math="|\varphi(s)| \leq e^{-\sigma^2 s^2/4}" /> となる。よって <InlineMath math="|u| \leq \delta\sqrt{n}" /> では、可積分な関数で抑えられ、優収束定理が使える。</p>
                <p className="mt-2"><InlineMath math="\delta \leq |s| \leq \pi/h" /> では、Lemma 2.3-1 と連続性より <InlineMath math="|\varphi(s)| \leq q < 1" /> である。この範囲の積分は <InlineMath math="2\pi \sqrt{n} q^n / h" /> 以下で、<InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>硬貨投げの和の1点の確率を間隔で割った値と、正規分布の密度。</>}>
                <Fig4186 />
            </Figure>

            <ContentBox type="example" title="Example 2.3-2 (硬貨投げの中央の確率)">
                <p><InlineMath math="X_k = \pm 1" /> を等確率でとると、<InlineMath math="\sigma = 1" />、<InlineMath math="h = 2" />、<InlineMath math="a = 1" /> である。<InlineMath math="n" /> が偶数ならば <InlineMath math="x = 0" /> がとれて</p>
                <BlockMath math="P(S_n = 0) \approx \frac{2}{\sqrt{2 \pi n}}" />
                <p className="mt-2">となる。<InlineMath math="n = 100" /> では右辺は約 <InlineMath math="0.0798" /> で、正確な値 <InlineMath math="0.0796" /> に近い。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">密度をもつ場合</h2>

            <p className="leading-relaxed">分布が密度をもつ場合には、和の密度そのものが収束します。ただし、密度の収束には特性関数の可積分性が必要です。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (局所極限定理（密度）)">
                <p><InlineMath math="X_1" /> の特性関数 <InlineMath math="\varphi" /> が可積分ならば、<InlineMath math="n \geq 1" /> で <InlineMath math="S_n/\sqrt{n}" /> は連続な密度 <InlineMath math="f_n" /> をもち、次が成り立つ。</p>
                <BlockMath math="\sup_x |f_n(x) - \phi_{\sigma}(x)| \to 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\varphi|^n \leq |\varphi|" /> だから <InlineMath math="\varphi^n" /> は可積分で、密度の反転公式より</p>
                <BlockMath math="f_n(x) = \frac{1}{2\pi} \int e^{-iux} \varphi\Big( \frac{u}{\sqrt{n}} \Big)^n du" />
                <p className="mt-2">である。<InlineMath math="|u| \leq \delta\sqrt{n}" /> の部分は Theorem 2.3-1 と同じく優収束定理で処理する。反転公式より <InlineMath math="X_1" /> は密度をもつので非格子分布であり、リーマン＝ルベーグの補題より <InlineMath math="|s| \to \infty" /> で <InlineMath math="\varphi(s) \to 0" /> である。よって <InlineMath math="|s| \geq \delta" /> で <InlineMath math="|\varphi(s)| \leq q < 1" /> となる。残りの積分は</p>
                <BlockMath math="\sqrt{n} \, q^{n-1} \int |\varphi(s)| \, ds \to 0" />
                <p className="mt-2">で抑えられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指数分布の和では、密度が式で書けるので、定理の主張を直接確かめられます。</p>

            <ContentBox type="example" title="Example 2.3-3 (指数分布の和)">
                <p><InlineMath math="X_k + 1" /> が平均 <InlineMath math="1" /> の指数分布に従うとする。<InlineMath math="|\varphi(t)| = (1 + t^2)^{-1/2}" /> は可積分でないが、<InlineMath math="|\varphi(t)|^2" /> は可積分である。<InlineMath math="n \geq 2" /> について同じ議論ができて、密度は一様に収束する。<InlineMath math="x = 0" /> では、<InlineMath math="f_n(0) = \sqrt{n} \, n^{n-1} e^{-n} / (n-1)!" /> が <InlineMath math="1/\sqrt{2\pi}" /> に収束する。これはスターリングの公式と同じ内容である。</p>
            </ContentBox>

            <p className="leading-relaxed">中心極限定理との違いを補足します。</p>

            <ContentBox type="remark" title="数論的な性質">
                <p>中心極限定理は分散だけで極限が決まりましたが、局所極限定理では値の乗る格子が現れます。<InlineMath math="\pm 1" /> の和の偶奇のように、和がとれる値には算術的な制約があるからです。整数上のランダムウォークが原点に戻る確率の評価にも、この定理が使えます。次元が高い場合には、<InlineMath math="n^{-d/2}" /> の速さで減衰します。</p>
            </ContentBox>

            <p className="leading-relaxed">局所極限定理は、分布関数の収束より細かい情報を与えます。二項係数の漸近形や、ランダムウォークが出発点に戻る確率の速さは、この定理から読み取れます。特性関数の絶対値がどこで1になるかを調べることが、定理を使う前の確認事項です。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>格子分布の最大間隔は、特性関数の絶対値が <InlineMath math="1" /> になる点から読み取れる。</li>
                    <li>格子分布では、1点の確率を間隔で割ると正規分布の密度に近づく。</li>
                    <li>特性関数が可積分ならば、和の密度が一様に収束する。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">正規分布の近似がどこまで正確かを、次の節でさらに詳しく調べます。誤差の主要な部分を、具体的な関数として取り出します。</p>
        </section>
    );
}
