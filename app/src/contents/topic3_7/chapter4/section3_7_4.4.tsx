import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DifferenceBetweenUncorrelationAndIndependence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                共分散は 2 つの確率変数の線形な関係の強さを測る量でした（§3.3）。§4.3 で見たように、独立なら共分散は 0 になります。しかし逆は成り立たず、共分散が 0 でも強い非線形な依存関係がありえます。この節では、無相関と独立の違いを例で確かめ、独立性を「すべての有界関数について無相関」と言い換えます。後半では 2 次元正規分布を導入し、この重要な分布族に限っては無相関と独立が一致することを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">独立ならば無相関</h2>

            <p className="leading-relaxed">
                まず、共分散が 0 であることに名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (無相関)">
                <p>2 乗可積分な確率変数 <InlineMath math="X, Y" /> が</p>
                <BlockMath math="\mathrm{Cov}(X, Y) = 0" />
                <p>を満たすとき、<b>無相関（uncorrelated）</b>であるという。分散が正なら、相関係数が <InlineMath math="\rho(X, Y) = 0" /> であることと同じである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (1 回目の目と目の和)">
                <p>公正なサイコロを独立に 2 回投げ、目を <InlineMath math="X_1, X_2" />、和を <InlineMath math="S = X_1 + X_2" /> とする。<InlineMath math="\mathrm{Var}(X_i) = 35/12" /> で、<InlineMath math="\mathrm{Cov}(X_1, X_2) = 0" />（Theorem 4.3-1）なので</p>
                <BlockMath math="\mathrm{Cov}(X_1, S) = \mathrm{Var}(X_1) + \mathrm{Cov}(X_1, X_2) = \frac{35}{12}" />
                <p>である。<InlineMath math="\mathrm{Var}(S) = 35/6" /> より相関係数は</p>
                <BlockMath math="\rho(X_1, S) = \frac{35/12}{\sqrt{(35/12)(35/6)}} = \frac{1}{\sqrt{2}}" />
                <p>となる。<InlineMath math="X_1" /> と <InlineMath math="S" /> は無相関でなく、したがって独立でもない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                独立性から無相関が従うことは、積の期待値の公式からすぐにわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (独立ならば無相関)">
                <p><InlineMath math="X, Y" /> が独立で 2 乗可積分なら、<InlineMath math="X" /> と <InlineMath math="Y" /> は無相関である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2 乗可積分なら可積分なので、Theorem 4.3-1 より <InlineMath math="E[XY] = E[X]E[Y]" /> である。よって <InlineMath math="\mathrm{Cov}(X, Y) = E[XY] - E[X]E[Y] = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                逆が成り立たないことを、<InlineMath math="Y" /> が <InlineMath math="X" /> の関数として完全に決まってしまう例で示します。共分散は線形な関係しか捉えないので、対称な 2 次関数の関係は見逃されます。
            </p>

            <ContentBox type="example" title="Example 4.4-2 (離散型の例)">
                <p><InlineMath math="X" /> を <InlineMath math="\{-1, 0, 1\}" /> 上の一様分布に従う確率変数とし、<InlineMath math="Y = X^2" /> とする。<InlineMath math="E[X] = 0" />、<InlineMath math="E[XY] = E[X^3] = 0" /> なので <InlineMath math="\mathrm{Cov}(X, Y) = 0" /> であり、無相関である。しかし</p>
                <BlockMath math="P(X = 0, Y = 1) = 0 \ne \frac{1}{3} \cdot \frac{2}{3} = P(X = 0)P(Y = 1)" />
                <p>なので独立でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (正規分布の例)">
                <p><InlineMath math="X \sim \mathcal{N}(0, 1)" />、<InlineMath math="Y = X^2" /> とする。標準正規密度は偶関数なので奇数次のモーメントは 0 であり、<InlineMath math="\mathrm{Cov}(X, Y) = E[X^3] - E[X]E[X^2] = 0" /> となる。しかし <InlineMath math="P(|X| \le 1, Y > 1) = 0" /> である一方、<InlineMath math="P(|X| \le 1) \approx 0.683" /> と <InlineMath math="P(Y > 1) \approx 0.317" /> の積は正なので、独立でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                無相関は 1 つの共分散が 0 になるという条件にすぎません。独立性は、あらゆる関数をほどこしたあとでも無相関であることと言い換えられます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (関数による独立性の特徴づけ)">
                <p>確率変数 <InlineMath math="X, Y" /> が独立であるための必要十分条件は、すべての有界ボレル可測関数 <InlineMath math="f, g" /> について <InlineMath math="\mathrm{Cov}(f(X), g(Y)) = 0" />、すなわち</p>
                <BlockMath math="E[f(X)g(Y)] = E[f(X)]\,E[g(Y)]" />
                <p>が成り立つことである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：Proposition 4.2-2 より <InlineMath math="f(X)" /> と <InlineMath math="g(Y)" /> は独立で、有界なので可積分である。Theorem 4.3-1 より等式が成り立つ。</p>
                <p>十分性：ボレル集合 <InlineMath math="A, B" /> について <InlineMath math="f = 1_A" />、<InlineMath math="g = 1_B" /> とおくと、<InlineMath math="1_A(X)1_B(Y) = 1_{\{X \in A, Y \in B\}}" /> なので</p>
                <BlockMath math="P(X \in A, Y \in B) = P(X \in A)P(Y \in B)" />
                <p>となる。Proposition 4.2-1 より独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2 次元正規分布</h2>

            <p className="leading-relaxed">
                身長と体重のように、相関のある 2 つの量を表す最も基本的なモデルが 2 次元正規分布です。5 つのパラメータ（2 つの平均、2 つの標準偏差、相関係数）で決まります。
            </p>

            <ContentBox type="definition" title="Definition 4.4-2 (2 次元正規分布)">
                <p><InlineMath math="\mu_1, \mu_2 \in \mathbb{R}" />、<InlineMath math="\sigma_1, \sigma_2 > 0" />、<InlineMath math="-1 < \rho < 1" /> とする。<InlineMath math="u = (x - \mu_1)/\sigma_1" />、<InlineMath math="v = (y - \mu_2)/\sigma_2" /> とおき</p>
                <BlockMath math="\begin{aligned} f(x, y) &= \frac{1}{2\pi\sigma_1\sigma_2\sqrt{1 - \rho^2}} \\ &\quad \times \exp\Big(-\frac{u^2 - 2\rho uv + v^2}{2(1 - \rho^2)}\Big) \end{aligned}" />
                <p>を結合密度とする分布を、パラメータ <InlineMath math="(\mu_1, \mu_2, \sigma_1, \sigma_2, \rho)" /> の<b>2 次元正規分布（bivariate normal distribution）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.4-4 (<InlineMath math="\rho = 0" /> の場合)</span>}>
                <p><InlineMath math="\rho = 0" /> なら、指数法則より</p>
                <BlockMath math="f(x, y) = \frac{e^{-u^2/2}}{\sqrt{2\pi}\,\sigma_1} \cdot \frac{e^{-v^2/2}}{\sqrt{2\pi}\,\sigma_2}" />
                <p>となる。右辺は <InlineMath math="\mathcal{N}(\mu_1, \sigma_1^2)" /> の密度と <InlineMath math="\mathcal{N}(\mu_2, \sigma_2^2)" /> の密度の積である。Corollary 4.2-2 (2) より、このとき <InlineMath math="X" /> と <InlineMath math="Y" /> は独立で、それぞれ正規分布に従う。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\rho \ne 0" /> の場合にパラメータの意味を知るには、独立な標準正規分布から 2 次元正規分布を作る表現が便利です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-3 (標準正規分布による表現)">
                <p><InlineMath math="Z_1, Z_2" /> を独立な <InlineMath math="\mathcal{N}(0, 1)" /> とし</p>
                <BlockMath math="\begin{aligned} X &= \mu_1 + \sigma_1 Z_1, \\ Y &= \mu_2 + \sigma_2\big(\rho Z_1 + \sqrt{1 - \rho^2}\,Z_2\big) \end{aligned}" />
                <p>とおく。このとき <InlineMath math="(X, Y)" /> はパラメータ <InlineMath math="(\mu_1, \mu_2, \sigma_1, \sigma_2, \rho)" /> の 2 次元正規分布に従う。さらに <InlineMath math="X \sim \mathcal{N}(\mu_1, \sigma_1^2)" />、<InlineMath math="Y \sim \mathcal{N}(\mu_2, \sigma_2^2)" />、<InlineMath math="\mathrm{Cov}(X, Y) = \rho\sigma_1\sigma_2" /> であり、<InlineMath math="\rho" /> は相関係数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 4.2-2 (2) より <InlineMath math="(Z_1, Z_2)" /> は結合密度 <InlineMath math="\frac{1}{2\pi}e^{-(z_1^2 + z_2^2)/2}" /> をもつ。写像 <InlineMath math="T(z_1, z_2) = (x, y)" /> は線形写像と平行移動の合成で、逆写像は</p>
                <BlockMath math="z_1 = u, \qquad z_2 = \frac{v - \rho u}{\sqrt{1 - \rho^2}}" />
                <p>である。線形部分の行列式は <InlineMath math="\sigma_1 \cdot \sigma_2\sqrt{1 - \rho^2}" /> である。また</p>
                <BlockMath math="\begin{aligned} z_1^2 + z_2^2 &= \frac{(1 - \rho^2)u^2 + (v - \rho u)^2}{1 - \rho^2} \\ &= \frac{u^2 - 2\rho uv + v^2}{1 - \rho^2} \end{aligned}" />
                <p>となる。変数変換公式（3-3 測度論 の Theorem 5.5-2）より、<InlineMath math="(X, Y)" /> の密度は <InlineMath math="(Z_1, Z_2)" /> の密度に <InlineMath math="T^{-1}(x, y)" /> を代入して行列式の絶対値で割ったものであり、これは Definition 4.4-2 の <InlineMath math="f" /> に一致する。</p>
                <p>周辺分布について、<InlineMath math="X" /> は <InlineMath math="Z_1" /> の 1 次式なので <InlineMath math="\mathcal{N}(\mu_1, \sigma_1^2)" /> に従う（Proposition 2.4-2）。<InlineMath math="\rho = 0" /> なら <InlineMath math="Y" /> についても同様である。<InlineMath math="\rho \ne 0" /> なら <InlineMath math="\rho Z_1 \sim \mathcal{N}(0, \rho^2)" /> と <InlineMath math="\sqrt{1 - \rho^2}\,Z_2 \sim \mathcal{N}(0, 1 - \rho^2)" /> は独立なので（Proposition 4.2-2）、Example 4.3-6 より和は <InlineMath math="\mathcal{N}(0, 1)" /> に従い、<InlineMath math="Y \sim \mathcal{N}(\mu_2, \sigma_2^2)" /> となる。最後に、<InlineMath math="E[Z_1^2] = 1" />、<InlineMath math="E[Z_1Z_2] = 0" /> より</p>
                <BlockMath math="\begin{aligned} \mathrm{Cov}(X, Y) &= \sigma_1\sigma_2\big(\rho E[Z_1^2] + \sqrt{1 - \rho^2}\,E[Z_1Z_2]\big) \\ &= \rho\sigma_1\sigma_2 \end{aligned}" />
                <p>である。<InlineMath math="\mathrm{Var}(X) = \sigma_1^2" />、<InlineMath math="\mathrm{Var}(Y) = \sigma_2^2" /> なので、相関係数は <InlineMath math="\rho" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                共分散は結合分布だけで決まる量なので、2 次元正規分布に従う任意の <InlineMath math="(X, Y)" /> について <InlineMath math="\mathrm{Cov}(X, Y) = \rho\sigma_1\sigma_2" /> です。これと Example 4.4-4 を組み合わせると、次の定理が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (2 次元正規分布での無相関と独立)">
                <p><InlineMath math="(X, Y)" /> が 2 次元正規分布に従うなら、次の 3 条件は同値である。</p>
                <p>(1) <InlineMath math="X" /> と <InlineMath math="Y" /> は独立である。</p>
                <p>(2) <InlineMath math="X" /> と <InlineMath math="Y" /> は無相関である。</p>
                <p>(3) パラメータ <InlineMath math="\rho" /> が 0 である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2) は Proposition 4.4-1 である（正規分布は 2 乗可積分）。(2) <InlineMath math="\Rightarrow" /> (3)：Proposition 4.4-3 より <InlineMath math="\mathrm{Cov}(X, Y) = \rho\sigma_1\sigma_2" /> で、<InlineMath math="\sigma_1\sigma_2 > 0" /> なので <InlineMath math="\rho = 0" /> である。(3) <InlineMath math="\Rightarrow" /> (1) は Example 4.4-4 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理は「各成分が正規分布なら、無相関と独立は同値」と誤解されがちです。仮定は、組 <InlineMath math="(X, Y)" /> が 2 次元正規分布に従うことであり、周辺分布が正規であるだけでは足りません。
            </p>

            <ContentBox type="example" title="Example 4.4-5 (周辺は正規だが独立でない例)">
                <p><InlineMath math="X \sim \mathcal{N}(0, 1)" /> と、それと独立に <InlineMath math="P(S = 1) = P(S = -1) = 1/2" /> となる <InlineMath math="S" /> をとり、<InlineMath math="Y = SX" /> とおく。</p>
                <p>(1) 標準正規分布は原点について対称なので、<InlineMath math="P(Y \le y) = \frac{1}{2}P(X \le y) + \frac{1}{2}P(-X \le y)" /> は <InlineMath math="P(X \le y)" /> に等しく、<InlineMath math="Y \sim \mathcal{N}(0, 1)" /> である。</p>
                <p>(2) Theorem 4.3-1 より <InlineMath math="\mathrm{Cov}(X, Y) = E[S]E[X^2] = 0" /> で、無相関である。</p>
                <p>(3) <InlineMath math="|Y| = |X|" /> なので <InlineMath math="P(|X| \le 1, |Y| > 1) = 0" /> だが、<InlineMath math="P(|X| \le 1)P(|Y| > 1) > 0" /> である。よって独立でない。</p>
                <p>(4) <InlineMath math="(X, Y)" /> は 2 次元正規分布に従わない。もし従うなら、(2) と Theorem 4.4-1 より <InlineMath math="X" /> と <InlineMath math="Y" /> は独立になり、(3) と矛盾する。別の見方をすると、2 次元正規分布なら <InlineMath math="(X, Y)" /> は結合密度をもつので <InlineMath math="P(X + Y = 0) = 0" /> のはずだが、<InlineMath math="X + Y = (1 + S)X" /> は確率 <InlineMath math="1/2" /> で 0 になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                無相関と独立の区別は、データ解析の手法を選ぶときにも重要になります。
            </p>

            <ContentBox type="remark" title="主成分分析と独立成分分析">
                <p>統計学や機械学習でよく使われる主成分分析（PCA）は、データを線形変換して各成分を無相関にする手法です。データが多次元正規分布に従うなら、Theorem 4.4-1 の多次元版により、無相関化した成分は独立にもなります。しかし正規分布でないデータでは、無相関化しても成分間に非線形な依存が残ります。成分を独立にすることを目指す手法は独立成分分析（ICA）とよばれ、混ざった音声信号を分離するなどの問題で使われます。そこでは共分散だけでなく、高次のモーメントなどの情報が必要になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「無相関と独立の違い」について見てきました。最後に、要点をまとめておきます。次の §4.5 では「ガンマ分布とベータ分布」を扱います。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>共分散が 0 であることを無相関という。独立ならば無相関だが、逆は成り立たない（<InlineMath math="Y = X^2" /> の例）。</li>
                    <li>独立性は、すべての有界ボレル関数 <InlineMath math="f, g" /> について <InlineMath math="f(X)" /> と <InlineMath math="g(Y)" /> が無相関であることと同値である。</li>
                    <li>2 次元正規分布は独立な標準正規分布の線形変換で表され、パラメータ <InlineMath math="\rho" /> は相関係数である。</li>
                    <li>2 次元正規分布では無相関と独立は同値だが、周辺分布が正規であるだけでは成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
