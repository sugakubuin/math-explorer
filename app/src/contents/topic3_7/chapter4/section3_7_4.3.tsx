import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1, Fig4_3_2 } from '../figures/Figures';

export default function OperationsOnIndependentRandomVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                独立性が威力を発揮するのは、計算の場面です。独立な確率変数の積の期待値は期待値の積になり、和の分散は分散の和になります。さらに、和の分布は畳み込みという積分（離散なら和）で求められます。これらは大数の法則（第 8 章）と中心極限定理（第 9 章）の計算の基礎です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積の期待値と分散の加法性</h2>

            <p className="leading-relaxed">
                期待値の線形性 <InlineMath math="E[X + Y] = E[X] + E[Y]" /> は独立性なしに成り立ちますが、積については一般に <InlineMath math="E[XY] \ne E[X]E[Y]" /> です。独立なら積の公式が成り立ちます。証明は、期待値の定義（§3.1）と同じく、指示関数から一般の場合へと順に進めます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (独立な確率変数の積の期待値)">
                <p><InlineMath math="X, Y" /> が独立で可積分なら、<InlineMath math="XY" /> も可積分で</p>
                <BlockMath math="E[XY] = E[X]\,E[Y]" />
                <p>が成り立つ。<InlineMath math="X, Y \ge 0" /> なら、可積分性を仮定しなくても（値 <InlineMath math="+\infty" /> を許して）同じ等式が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(i) 単純確率変数の場合。<InlineMath math="\displaystyle X = \sum_i a_i 1_{A_i}" />、<InlineMath math="\displaystyle Y = \sum_j b_j 1_{B_j}" /> で、<InlineMath math="A_i = \{X = a_i\} \in \sigma(X)" />、<InlineMath math="B_j = \{Y = b_j\} \in \sigma(Y)" /> とする。独立性より <InlineMath math="P(A_i \cap B_j) = P(A_i)P(B_j)" /> なので</p>
                <BlockMath math="\begin{aligned} E[XY] &= \sum_{i,j} a_i b_j P(A_i \cap B_j) \\ &= \sum_i a_i P(A_i) \sum_j b_j P(B_j) = E[X]E[Y] \end{aligned}" />
                <p>である。</p>
                <p>(ii) 非負の場合。3-3 測度論 の Theorem 2.3-1 の近似関数 <InlineMath math="\varphi_n" />（非負ボレル可測で値が有限個、<InlineMath math="\varphi_n(x) \uparrow x" />）を使い、<InlineMath math="X_n = \varphi_n(X)" />、<InlineMath math="Y_n = \varphi_n(Y)" /> とおく。Proposition 4.2-2 より <InlineMath math="X_n" /> と <InlineMath math="Y_n" /> は独立な単純確率変数で、<InlineMath math="X_n \uparrow X" />、<InlineMath math="Y_n \uparrow Y" />、<InlineMath math="X_n Y_n \uparrow XY" /> である。(i) と単調収束定理（Theorem 3.2-2）より</p>
                <BlockMath math="E[XY] = \lim_{n \to \infty} E[X_n]E[Y_n] = E[X]E[Y]" />
                <p>となる。</p>
                <p>(iii) 一般の場合。<InlineMath math="|X|" /> と <InlineMath math="|Y|" /> は独立（Proposition 4.2-2）なので、(ii) より <InlineMath math="E|XY| = E|X|\,E|Y| < \infty" /> であり、<InlineMath math="XY" /> は可積分である。<InlineMath math="X^\pm" /> と <InlineMath math="Y^\pm" /> も独立なので</p>
                <BlockMath math="\begin{aligned} E[XY] &= E[X^+Y^+] - E[X^+Y^-] \\ &\quad - E[X^-Y^+] + E[X^-Y^-] \\ &= (E[X^+] - E[X^-])(E[Y^+] - E[Y^-]) \end{aligned}" />
                <p>となり、これは <InlineMath math="E[X]E[Y]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                独立なサイコロで確かめてみます。直接計算すると 36 通りの和になりますが、定理を使えば一瞬です。
            </p>

            <ContentBox type="example" title="Example 4.3-1 (2 個のサイコロの目の積)">
                <p>2 個の公正なサイコロの目 <InlineMath math="X_1, X_2" /> は独立で（Example 4.2-1）、<InlineMath math="E[X_i] = 7/2" /> である。よって</p>
                <BlockMath math="E[X_1 X_2] = \frac{7}{2} \cdot \frac{7}{2} = \frac{49}{4}" />
                <p>である。直接計算しても <InlineMath math="\displaystyle \frac{1}{36}\sum_{i,j=1}^6 ij = \frac{21 \cdot 21}{36} = \frac{49}{4}" /> となり、一致する。一方、同じサイコロの目 <InlineMath math="X_1" /> どうしの積では <InlineMath math="E[X_1^2] = 91/6 \ne 49/4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 3.3-2 で、和の分散は分散の和に共分散の項を加えたものであることを見ました。独立なら共分散が 0 になるので、分散は単純に足し合わされます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ビエネメの等式)">
                <p><InlineMath math="X_1, \ldots, X_n" /> が独立で 2 乗可積分なら</p>
                <BlockMath math="\mathrm{Var}\Big(\sum_{i=1}^n X_i\Big) = \sum_{i=1}^n \mathrm{Var}(X_i)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.3-2 より</p>
                <BlockMath math="\begin{aligned} \mathrm{Var}\Big(\sum_{i=1}^n X_i\Big) &= \sum_{i=1}^n \mathrm{Var}(X_i) \\ &\quad + 2\sum_{i < j} \mathrm{Cov}(X_i, X_j) \end{aligned}" />
                <p>である。<InlineMath math="i \ne j" /> なら <InlineMath math="X_i" /> と <InlineMath math="X_j" /> は独立で可積分なので、Theorem 4.3-1 より <InlineMath math="\mathrm{Cov}(X_i, X_j) = E[X_iX_j] - E[X_i]E[X_j] = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明で使ったのは、異なる 2 つの組ごとの独立性だけです。したがってビエネメの等式は、対ごとに独立（あるいは単に対ごとに無相関）であれば成り立ちます。最も重要な応用は標本平均の分散です。
            </p>

            <ContentBox type="example" title="Example 4.3-2 (標本平均の分散)">
                <p><InlineMath math="X_1, \ldots, X_n" /> を平均 <InlineMath math="\mu" />、分散 <InlineMath math="\sigma^2" /> の i.i.d. 列とし、標本平均を <InlineMath math="\bar{X}_n = (X_1 + \cdots + X_n)/n" /> とする。<InlineMath math="E[\bar{X}_n] = \mu" /> であり、Theorem 4.3-2 と <InlineMath math="\mathrm{Var}(cX) = c^2\mathrm{Var}(X)" /> より</p>
                <BlockMath math="\mathrm{Var}(\bar{X}_n) = \frac{1}{n^2} \cdot n\sigma^2 = \frac{\sigma^2}{n}" />
                <p>である。標準偏差は <InlineMath math="\sigma/\sqrt{n}" /> で、標本を 100 倍にすると誤差の目安は 10 分の 1 になる。これにチェビシェフの不等式を組み合わせたものが、§8.2 の弱大数の法則である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">和の分布（畳み込み）</h2>

            <p className="leading-relaxed">
                期待値や分散だけでなく、和 <InlineMath math="X + Y" /> の分布そのものも、独立なら周辺分布から決まります。まず離散型の場合です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (離散型の畳み込み)">
                <p><InlineMath math="X, Y" /> が独立な離散型確率変数で、<InlineMath math="X" /> の値の集合を <InlineMath math="S_X" /> とすると、すべての <InlineMath math="z" /> について</p>
                <BlockMath math="P(X + Y = z) = \sum_{x \in S_X} P(X = x)\,P(Y = z - x)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>事象 <InlineMath math="\{X + Y = z\}" /> は、互いに素な事象 <InlineMath math="\{X = x, Y = z - x\}" />（<InlineMath math="x \in S_X" />）の可算和である。<InlineMath math="\sigma" />-加法性と独立性より</p>
                <BlockMath math="\begin{aligned} P(X + Y = z) &= \sum_{x \in S_X} P(X = x, Y = z - x) \\ &= \sum_{x \in S_X} P(X = x)P(Y = z - x) \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                代表的な離散分布について、畳み込みを計算してみます。同じ族の分布どうしの和が、また同じ族に入ることがわかります。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (ポアソン分布と二項分布の再生性)">
                <p>(1) <InlineMath math="X \sim \mathrm{Po}(\lambda)" />、<InlineMath math="Y \sim \mathrm{Po}(\mu)" /> が独立なら、<InlineMath math="n \ge 0" /> について二項定理より</p>
                <BlockMath math="\begin{aligned} P(X + Y = n) &= \sum_{k=0}^n e^{-\lambda}\frac{\lambda^k}{k!}\,e^{-\mu}\frac{\mu^{n-k}}{(n-k)!} \\ &= \frac{e^{-(\lambda+\mu)}}{n!}\sum_{k=0}^n \binom{n}{k}\lambda^k\mu^{n-k} \\ &= e^{-(\lambda+\mu)}\frac{(\lambda+\mu)^n}{n!} \end{aligned}" />
                <p>となる。よって <InlineMath math="X + Y \sim \mathrm{Po}(\lambda + \mu)" /> である。</p>
                <p>(2) <InlineMath math="X_1, \ldots, X_n" /> を <InlineMath math="\mathrm{Ber}(p)" /> の i.i.d. 列、<InlineMath math="q = 1 - p" /> とし、<InlineMath math="S_{n-1} = X_1 + \cdots + X_{n-1} \sim \mathrm{Bin}(n-1, p)" /> と仮定する。<InlineMath math="S_{n-1}" /> と <InlineMath math="X_n" /> は独立である。実際、<InlineMath math="P(S_{n-1} = k, X_n = e)" /> は、和が <InlineMath math="k" /> となる <InlineMath math="(e_1, \ldots, e_{n-1})" /> についての <InlineMath math="P(X_1 = e_1) \cdots P(X_{n-1} = e_{n-1})P(X_n = e)" /> の和なので、<InlineMath math="P(S_{n-1} = k)P(X_n = e)" /> に等しい（Corollary 4.2-2 (1)）。よって Proposition 4.3-1 とパスカルの公式より</p>
                <BlockMath math="\begin{aligned} P(S_n = k) &= \binom{n-1}{k}p^k q^{n-1-k} \cdot q \\ &\quad + \binom{n-1}{k-1}p^{k-1}q^{n-k} \cdot p \\ &= \binom{n}{k}p^k q^{n-k} \end{aligned}" />
                <p>となる。帰納法により <InlineMath math="S_n \sim \mathrm{Bin}(n, p)" /> である。さらに Theorem 4.3-2 より <InlineMath math="\mathrm{Var}(S_n) = n\,\mathrm{Var}(X_1) = np(1-p)" /> となり、二項分布の分散が和の分解から直ちに得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                密度をもつ場合には、和が積分に置き換わります。証明には、独立性を結合密度の分解として使い（Corollary 4.2-2）、フビニの定理で積分の順序を交換します。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-3 (密度の畳み込み)">
                <p><InlineMath math="X, Y" /> が独立で、それぞれ密度 <InlineMath math="f_X, f_Y" /> をもつなら、<InlineMath math="X + Y" /> は密度</p>
                <BlockMath math="f_{X+Y}(z) = \int_{-\infty}^{\infty} f_X(z - y)\,f_Y(y)\,dy" />
                <p>をもつ。右辺を <InlineMath math="f_X" /> と <InlineMath math="f_Y" /> の<b>畳み込み（convolution）</b>といい、<InlineMath math="f_X * f_Y" /> と書く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 4.2-2 (2) より <InlineMath math="(X, Y)" /> は結合密度 <InlineMath math="f_X(x)f_Y(y)" /> をもつ。トネリの定理（3-3 測度論 の Theorem 5.3-1）で <InlineMath math="x" /> から先に積分し、内側で <InlineMath math="x = u - y" /> と置換すると</p>
                <BlockMath math="\begin{aligned} P(X + Y \le z) &= \int_{-\infty}^{\infty} f_Y(y) \int_{-\infty}^{z - y} f_X(x)\,dx\,dy \\ &= \int_{-\infty}^{\infty} f_Y(y) \int_{-\infty}^{z} f_X(u - y)\,du\,dy \\ &= \int_{-\infty}^{z} \Big(\int_{-\infty}^{\infty} f_X(u - y)f_Y(y)\,dy\Big) du \end{aligned}" />
                <p>となる。最後の等号でも、被積分関数が非負なのでトネリの定理により積分順序を交換した。これは <InlineMath math="f_X * f_Y" /> が <InlineMath math="X + Y" /> の分布関数の密度であることを示している（Definition 2.4-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                畳み込みを計算するときは、被積分関数が 0 でない <InlineMath math="y" /> の範囲を正しく求めることが要点です。
            </p>

            <ContentBox type="example" title="Example 4.3-4 (一様分布の和)">
                <p><InlineMath math="X, Y" /> が独立に <InlineMath math="U(0, 1)" /> に従うとする。<InlineMath math="f_X(z - y)f_Y(y) = 1" /> となるのは <InlineMath math="0 \le y \le 1" /> かつ <InlineMath math="z - 1 \le y \le z" /> のときなので、<InlineMath math="f_{X+Y}(z)" /> は区間 <InlineMath math="[0, 1] \cap [z - 1, z]" /> の長さである。</p>
                <BlockMath math="f_{X+Y}(z) = \begin{cases} z & (0 \le z \le 1) \\ 2 - z & (1 < z \le 2) \\ 0 & (\text{その他}) \end{cases}" />
                <p>これは三角形型の密度で、和は中央の値 1 の近くをとりやすい。一様分布が平らなのとは対照的である。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>独立な <InlineMath math="U(0,1)" /> の和 <InlineMath math="X+Y" /> の密度。三角形型で、<InlineMath math="z=1" /> で最大値 1 をとる。</>}>
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、指数分布の和を求めます。</p>

            <ContentBox type="example" title="Example 4.3-5 (指数分布の和)">
                <p><InlineMath math="X, Y" /> が独立に <InlineMath math="\mathrm{Exp}(\lambda)" /> に従うとする。<InlineMath math="z > 0" /> では被積分関数が正となるのは <InlineMath math="0 < y < z" /> のときなので</p>
                <BlockMath math="f_{X+Y}(z) = \int_0^z \lambda e^{-\lambda(z - y)}\,\lambda e^{-\lambda y}\,dy = \lambda^2 z e^{-\lambda z}" />
                <p>であり、<InlineMath math="z \le 0" /> では 0 である。これはパラメータ <InlineMath math="(2, \lambda)" /> のガンマ分布の密度で、2 番目の客が来るまでの待ち時間の分布である。</p>
            </ContentBox>

            <Figure label="Figure 4.3-2" caption={<>独立な <InlineMath math="\mathrm{Exp}(1)" /> の和の密度 <InlineMath math="ze^{-z}" />（赤）と、<InlineMath math="\mathrm{Exp}(1)" /> の密度 <InlineMath math="e^{-z}" />（青破線）。ピークは <InlineMath math="z=1" />、高さは <InlineMath math="1/e" /> である（<InlineMath math="\lambda=1" />）。</>}>
                <Fig4_3_2 />
            </Figure>

            <p className="leading-relaxed">正規分布の和は、やはり正規分布になります。</p>

            <ContentBox type="example" title="Example 4.3-6 (正規分布の和)">
                <p><InlineMath math="X \sim \mathcal{N}(\mu_1, \sigma_1^2)" />、<InlineMath math="Y \sim \mathcal{N}(\mu_2, \sigma_2^2)" /> が独立なら、<InlineMath math="X + Y \sim \mathcal{N}(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)" /> である。</p>
                <p>平行移動しても正規分布であること（Proposition 2.4-2）から、<InlineMath math="\mu_1 = \mu_2 = 0" /> の場合に示せば十分である。<InlineMath math="s^2 = \sigma_1^2 + \sigma_2^2" />、<InlineMath math="c = \sigma_2^2 z / s^2" /> とおいて平方完成すると</p>
                <BlockMath math="\begin{aligned} &\sigma_2^2(z - y)^2 + \sigma_1^2 y^2 \\ &= s^2(y - c)^2 + \frac{\sigma_1^2\sigma_2^2}{s^2}z^2 \end{aligned}" />
                <p>となる。両辺を <InlineMath math="2\sigma_1^2\sigma_2^2" /> で割って指数に入れ、ガウス積分 <InlineMath math="\int e^{-s^2(y-c)^2/(2\sigma_1^2\sigma_2^2)}dy = \sqrt{2\pi}\,\sigma_1\sigma_2/s" /> を使うと</p>
                <BlockMath math="\begin{aligned} f_{X+Y}(z) &= \frac{1}{2\pi\sigma_1\sigma_2} \cdot \frac{\sqrt{2\pi}\,\sigma_1\sigma_2}{s}\,e^{-z^2/(2s^2)} \\ &= \frac{1}{\sqrt{2\pi}\,s}\,e^{-z^2/(2s^2)} \end{aligned}" />
                <p>となる。これは <InlineMath math="\mathcal{N}(0, s^2)" /> の密度である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正規分布の和の計算は平方完成で済みましたが、一般に畳み込みの積分は面倒です。この計算を簡単にする道具があります。
            </p>

            <ContentBox type="remark" title="母関数は畳み込みを積に変える">
                <p><InlineMath math="X, Y" /> が独立なら、<InlineMath math="e^{tX}" /> と <InlineMath math="e^{tY}" /> も独立なので（Proposition 4.2-2）、Theorem 4.3-1 の非負の場合より <InlineMath math="M_{X+Y}(t) = M_X(t)M_Y(t)" /> です。つまり、畳み込みという積分が、モーメント母関数（Definition 3.4-2）の世界では単なる積になります。たとえば <InlineMath math="\mathrm{Po}(\lambda)" /> のモーメント母関数 <InlineMath math="e^{\lambda(e^t - 1)}" /> の積から再生性が読み取れます。ただし、母関数から分布を決めるには一意性の定理が必要です。第 7 章では、常に存在する特性関数を使ってこの方法を厳密にします（§7.3）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「独立確率変数の演算」を学びました。大切な点を次に整理します。続く §4.4 では「無相関と独立の違い」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>独立で可積分な <InlineMath math="X, Y" /> について <InlineMath math="E[XY] = E[X]E[Y]" /> であり、証明は単純確率変数から単調収束定理で拡張する。</li>
                    <li>独立な和の分散は分散の和であり（ビエネメの等式）、標本平均の分散は <InlineMath math="\sigma^2/n" /> である。</li>
                    <li>独立な和の分布は、離散型なら確率質量関数の畳み込み、密度があれば密度の畳み込みで与えられる。</li>
                    <li>ポアソン分布・二項分布・正規分布は和について閉じている（再生性）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
