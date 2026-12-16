import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalApproximationApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                中心極限定理の最も重要な使い道は、確率の近似計算と、統計的推定です。統計では、分散のような未知の量を推定値で置き換える必要がありますが、そのとき分布収束が保たれることを保証するのがスラツキーの定理です。この節では、二項分布の正規近似を見直したうえで、スラツキーの定理を証明し、比率の信頼区間を構成します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二項分布の正規近似</h2>

            <p className="leading-relaxed">
                Example 9.1-2 では <InlineMath math="p = 1/2" /> の場合を見ました。分布が左右対称でない場合にも、連続性補正の効果を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 9.3-1 (二項分布 <InlineMath math="\mathrm{Bin}(50, 0.3)" /> の近似)</span>}>
                <p><InlineMath math="X \sim \mathrm{Bin}(50, 0.3)" /> とすると、平均は 15、分散は 10.5、標準偏差は約 3.240 である。<InlineMath math="P(12 \le X \le 18)" /> を 3 通りで計算する。</p>
                <p>(1) 正確な値：<InlineMath math="\displaystyle \sum_{k=12}^{18}\binom{50}{k}0.3^k0.7^{50-k} \approx 0.7204" />。</p>
                <p>(2) 連続性補正つきの正規近似：</p>
                <BlockMath math="\begin{aligned} &\Phi\Big(\frac{18.5 - 15}{3.240}\Big) - \Phi\Big(\frac{11.5 - 15}{3.240}\Big) \\ &= 2\Phi(1.080) - 1 \approx 0.7199 \end{aligned}" />
                <p>(3) 補正なしの正規近似：<InlineMath math="2\Phi(3/3.240) - 1 \approx 0.6455" />。</p>
                <p>補正つきの近似は正確な値と小数第 3 位まで一致するが、補正なしでは誤差が 0.07 を超える。<InlineMath math="n = 50" /> 程度では、連続性補正が欠かせない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正規近似がいつ使えるかについては、実用上の目安があります。
            </p>

            <ContentBox type="remark" title="正規近似の目安とポアソン近似">
                <p>二項分布の正規近似は、<InlineMath math="np \ge 5" /> かつ <InlineMath math="n(1 - p) \ge 5" /> 程度が使用の目安とされます。<InlineMath math="p" /> が 0 や 1 に近いと分布の歪みが大きく、正規分布の対称な形とずれるからです。<InlineMath math="n" /> が大きく <InlineMath math="np" /> がそれほど大きくない場合（たとえば <InlineMath math="n = 1000" />、<InlineMath math="p = 0.002" />）は、§2.3 の少数の法則（Theorem 2.3-1）によるポアソン近似 <InlineMath math="\mathrm{Po}(np)" /> のほうが適しています。どちらの近似も、平均 <InlineMath math="np" /> がどの程度の大きさかで使い分けるのが基本です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スラツキーの定理</h2>

            <p className="leading-relaxed">
                分布収束は、和や積をとる操作と一般には両立しません（<InlineMath math="X_n \xrightarrow{d} X" />、<InlineMath math="Y_n \xrightarrow{d} Y" /> でも <InlineMath math="X_n + Y_n \xrightarrow{d} X + Y" /> とは限りません）。しかし、一方の極限が定数なら両立します。
            </p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (スラツキーの定理)">
                <p><InlineMath math="X_n \xrightarrow{d} X" /> で、定数 <InlineMath math="c" /> について <InlineMath math="Y_n \xrightarrow{P} c" /> なら、次が成り立つ。</p>
                <p>(1) <InlineMath math="X_n + Y_n \xrightarrow{d} X + c" />。</p>
                <p>(2) <InlineMath math="Y_nX_n \xrightarrow{d} cX" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="X" /> の分布関数を <InlineMath math="F" /> とする。<InlineMath math="X + c" /> の分布関数は <InlineMath math="F(x - c)" /> なので、<InlineMath math="x - c" /> が <InlineMath math="F" /> の連続点であるような <InlineMath math="x" /> で収束を示せばよい。<InlineMath math="\varepsilon > 0" /> を、<InlineMath math="x - c \pm \varepsilon" /> が <InlineMath math="F" /> の連続点となるようにとる（不連続点は高々可算個なので可能）。<InlineMath math="A_n = \{|Y_n - c| > \varepsilon\}" /> とおくと、<InlineMath math="A_n" /> の外では <InlineMath math="c - \varepsilon \le Y_n \le c + \varepsilon" /> なので</p>
                <BlockMath math="\begin{aligned} P(X_n + Y_n \le x) &\le P(X_n \le x - c + \varepsilon) + P(A_n), \\ P(X_n + Y_n \le x) &\ge P(X_n \le x - c - \varepsilon) - P(A_n) \end{aligned}" />
                <p>である。<InlineMath math="P(A_n) \to 0" /> なので、<InlineMath math="n \to \infty" /> として</p>
                <BlockMath math="\begin{aligned} F(x - c - \varepsilon) &\le \liminf_{n \to \infty} P(X_n + Y_n \le x) \\ &\le \limsup_{n \to \infty} P(X_n + Y_n \le x) \le F(x - c + \varepsilon) \end{aligned}" />
                <p>を得る。<InlineMath math="\varepsilon \to 0" /> とすると、<InlineMath math="F" /> の <InlineMath math="x - c" /> での連続性より、両端は <InlineMath math="F(x - c)" /> に収束する。</p>
                <p className="mt-4">(2) <InlineMath math="Y_nX_n = cX_n + (Y_n - c)X_n" /> と分ける。<InlineMath math="g" /> が有界連続なら <InlineMath math="x \mapsto g(cx)" /> も有界連続なので、Theorem 6.4-3 より <InlineMath math="cX_n \xrightarrow{d} cX" /> である。次に <InlineMath math="(Y_n - c)X_n \xrightarrow{P} 0" /> を示す。<InlineMath math="\eta > 0" /> に対し、<InlineMath math="\pm M" /> が <InlineMath math="F" /> の連続点で <InlineMath math="P(|X| \ge M) < \eta" /> となる <InlineMath math="M" /> をとると、<InlineMath math="\displaystyle \limsup_n P(|X_n| > M) \le P(|X| \ge M) < \eta" /> である。<InlineMath math="\delta > 0" /> について</p>
                <BlockMath math="\begin{aligned} &P(|(Y_n - c)X_n| > \delta) \\ &\le P(|X_n| > M) + P(|Y_n - c| > \delta/M) \end{aligned}" />
                <p>なので、上極限は <InlineMath math="\eta" /> 以下である。<InlineMath math="\eta" /> は任意なので <InlineMath math="(Y_n - c)X_n \xrightarrow{P} 0" /> となる。(1) を <InlineMath math="cX_n" /> と <InlineMath math="(Y_n - c)X_n" />（<InlineMath math="c = 0" /> の場合）に適用すれば、<InlineMath math="Y_nX_n \xrightarrow{d} cX" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                スラツキーの定理の典型的な使い方は、標準化に使う未知の標準偏差を、データから計算した推定値で置き換えることです。
            </p>

            <ContentBox type="example" title="Example 9.3-2 (標本標準偏差による標準化)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を平均 <InlineMath math="\mu" />、分散 <InlineMath math="\sigma^2 > 0" /> の i.i.d. 列とし、標本分散を</p>
                <BlockMath math="S_n^2 = \frac{1}{n - 1}\sum_{i=1}^n (X_i - \bar{X}_n)^2" />
                <p>とする。<InlineMath math="T_n = \sqrt{n}(\bar{X}_n - \mu)/S_n" /> が標準正規分布に分布収束することを示す。</p>
                <p className="mt-4"><InlineMath math="\displaystyle S_n^2 = \frac{n}{n-1}\big(\frac{1}{n}\sum_i X_i^2 - \bar{X}_n^2\big)" /> である。<InlineMath math="E[X_1^2] < \infty" /> なので、強大数の法則（Theorem 8.3-2）を <InlineMath math="(X_i)" /> と <InlineMath math="(X_i^2)" /> に適用すると、<InlineMath math="S_n^2 \to E[X_1^2] - \mu^2 = \sigma^2" /> a.s. である。概収束は確率収束を導き（Theorem 6.2-1）、連続写像定理（Proposition 6.2-1）より <InlineMath math="\sigma/S_n \xrightarrow{P} 1" /> である（<InlineMath math="S_n = 0" /> となる確率は 0 に収束するので、そこでの値は任意に定めてよい）。中心極限定理（Theorem 9.1-1）より <InlineMath math="Z_n = \sqrt{n}(\bar{X}_n - \mu)/\sigma \xrightarrow{d} \mathcal{N}(0, 1)" /> なので、スラツキーの定理 (2) より</p>
                <BlockMath math="T_n = \frac{\sigma}{S_n} \cdot Z_n \xrightarrow{d} \mathcal{N}(0, 1)" />
                <p>である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">信頼区間</h2>

            <p className="leading-relaxed">
                推定値には誤差がつきものです。真の値がどの範囲にあるかを、確率的な保証つきで示すのが信頼区間です。以下、<InlineMath math="0 < \alpha < 1" /> について <InlineMath math="z_{\alpha/2}" /> を <InlineMath math="1 - \Phi(z_{\alpha/2}) = \alpha/2" /> を満たす数とします（<InlineMath math="\alpha = 0.05" /> なら <InlineMath math="z_{0.025} \approx 1.96" />）。
            </p>

            <ContentBox type="definition" title="Definition 9.3-1 (漸近的な信頼区間)">
                <p><InlineMath math="\theta" /> を未知の定数、<InlineMath math="L_n \le U_n" /> をデータ <InlineMath math="X_1, \ldots, X_n" /> の関数である確率変数とする。</p>
                <BlockMath math="\lim_{n \to \infty} P(L_n \le \theta \le U_n) = 1 - \alpha" />
                <p>が成り立つとき、区間 <InlineMath math="[L_n, U_n]" /> を <InlineMath math="\theta" /> の<b>漸近的な信頼係数 <InlineMath math="1 - \alpha" /> の信頼区間</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-3 (世論調査の信頼区間)">
                <p>1000 人を無作為に選んで調査し、520 人が賛成だったとする（<InlineMath math="\hat{p} = 0.52" />）。下の Proposition 9.3-1 の区間で <InlineMath math="\alpha = 0.05" /> とすると</p>
                <BlockMath math="\begin{aligned} 1.96\sqrt{\frac{0.52 \times 0.48}{1000}} &\approx 1.96 \times 0.0158 \\ &\approx 0.031 \end{aligned}" />
                <p>なので、賛成率の 95% 信頼区間は <InlineMath math="[0.489, 0.551]" /> である。区間が 0.5 を含むので、この調査からは賛成が過半数であるとは言い切れない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この区間が正しく信頼区間になっていることを、中心極限定理とスラツキーの定理で示します。
            </p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (比率の信頼区間)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を <InlineMath math="\mathrm{Ber}(p)" />（<InlineMath math="0 < p < 1" />）の i.i.d. 列とし、<InlineMath math="\hat{p}_n = \bar{X}_n" /> とする。このとき</p>
                <BlockMath math="\hat{p}_n \pm z_{\alpha/2}\sqrt{\frac{\hat{p}_n(1 - \hat{p}_n)}{n}}" />
                <p>を端点とする区間は、<InlineMath math="p" /> の漸近的な信頼係数 <InlineMath math="1 - \alpha" /> の信頼区間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{\sigma}_n = \sqrt{\hat{p}_n(1 - \hat{p}_n)}" />、<InlineMath math="\sigma = \sqrt{p(1 - p)} > 0" /> とおく。<InlineMath math="p" /> が区間に含まれることは、<InlineMath math="T_n = \sqrt{n}(\hat{p}_n - p)/\hat{\sigma}_n" /> について <InlineMath math="|T_n| \le z_{\alpha/2}" /> と同値である（<InlineMath math="\hat{\sigma}_n = 0" /> のときは区間が 1 点なので含まれず、その確率は <InlineMath math="p^n + (1-p)^n \to 0" /> なので無視できる）。強大数の法則より <InlineMath math="\hat{p}_n \to p" /> a.s. なので、連続写像定理より <InlineMath math="\sigma/\hat{\sigma}_n \xrightarrow{P} 1" /> である。中心極限定理より <InlineMath math="\sqrt{n}(\hat{p}_n - p)/\sigma \xrightarrow{d} \mathcal{N}(0, 1)" /> なので、スラツキーの定理 (2) より <InlineMath math="T_n \xrightarrow{d} \mathcal{N}(0, 1)" /> である。<InlineMath math="\Phi" /> は連続なので</p>
                <BlockMath math="\begin{aligned} P(|T_n| \le z_{\alpha/2}) &\to \Phi(z_{\alpha/2}) - \Phi(-z_{\alpha/2}) \\ &= 1 - \alpha \end{aligned}" />
                <p>となる。ここで <InlineMath math="P(|T_n| \le z_{\alpha/2}) = P(T_n \le z_{\alpha/2}) - P(T_n < -z_{\alpha/2})" /> であり、<InlineMath math="P(T_n < -z_{\alpha/2})" /> も、任意の <InlineMath math="\delta > 0" /> について <InlineMath math="P(T_n \le -z_{\alpha/2} - \delta)" /> と <InlineMath math="P(T_n \le -z_{\alpha/2})" /> の間にあることから <InlineMath math="\Phi(-z_{\alpha/2})" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、望む精度を得るために必要な標本の大きさを、調査の前に見積もることもできます。
            </p>

            <ContentBox type="example" title="Example 9.3-4 (必要な標本の大きさ)">
                <p>95% 信頼区間の半幅を 0.03 以下にしたい。<InlineMath math="\hat{p}(1 - \hat{p}) \le 1/4" /> なので、半幅は <InlineMath math="1.96/(2\sqrt{n})" /> 以下である。</p>
                <BlockMath math="\frac{1.96}{2\sqrt{n}} \le 0.03 \iff n \ge \Big(\frac{1.96}{0.06}\Big)^2 \approx 1067.1" />
                <p>なので、<InlineMath math="n = 1068" /> 人を調査すれば、結果によらず半幅は 0.03 以下になる。報道でよく見る「約 1000 人の調査で誤差は ±3 ポイント」という説明は、この計算に基づいている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここで扱った信頼区間は、数理統計学の入り口にあたります。
            </p>

            <ContentBox type="remark" title="多次元の中心極限定理と統計への応用">
                <p>中心極限定理は多次元にも拡張されます。平均ベクトル <InlineMath math="\boldsymbol{\mu}" />、共分散行列 <InlineMath math="\Sigma" /> の i.i.d. 確率ベクトルの列について、<InlineMath math="\sqrt{n}(\bar{\boldsymbol{X}}_n - \boldsymbol{\mu})" /> は多変量正規分布 <InlineMath math="\mathcal{N}(\boldsymbol{0}, \Sigma)" /> に分布収束します。証明は、任意の方向 <InlineMath math="\boldsymbol{a}" /> への射影 <InlineMath math="\boldsymbol{a}^\top\boldsymbol{X}_i" /> に 1 次元の中心極限定理を使い、多次元の特性関数の収束に帰着させる方法（クラメール＝ウォルドの方法）によります。これと、滑らかな関数による変換の極限分布を与えるデルタ法を組み合わせると、多くの推定量の漸近正規性が導かれます。検定や推定への体系的な応用は、数理統計学で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「正規近似と応用」について見てきました。最後に、要点をまとめておきます。次の §9.4 では「収束の速さとベリー＝エセーン定理」を扱います。
            </p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二項分布の正規近似は、<InlineMath math="np" /> と <InlineMath math="n(1 - p)" /> が十分大きいときに有効で、連続性補正で精度が大きく上がる。</li>
                    <li>スラツキーの定理：<InlineMath math="X_n \xrightarrow{d} X" />、<InlineMath math="Y_n \xrightarrow{P} c" /> なら、<InlineMath math="X_n + Y_n \xrightarrow{d} X + c" />、<InlineMath math="Y_nX_n \xrightarrow{d} cX" /> である。</li>
                    <li>未知の標準偏差を推定値で置き換えても、標準化した量は標準正規分布に分布収束する。</li>
                    <li>比率 <InlineMath math="p" /> の漸近的な信頼区間は <InlineMath math="\hat{p} \pm z_{\alpha/2}\sqrt{\hat{p}(1 - \hat{p})/n}" /> であり、半幅 0.03 には約 1068 人の標本が必要である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
