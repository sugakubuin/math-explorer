import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function ElementaryConditionalExpectation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                条件付き期待値は、「ある情報を知ったときの平均」です。§1.4 の条件付き確率と同じように、まず正の確率をもつ事象で条件付けます。次に、離散型の確率変数 <InlineMath math="Y" /> の値で条件付け、それを <InlineMath math="Y" /> の関数、すなわち確率変数 <InlineMath math="E[X \mid Y]" /> とみなします。この確率変数の平均がもとの平均に戻るという全期待値の法則は、複雑な期待値を場合分けで計算する強力な道具です。最後に密度をもつ場合を扱い、確率 0 の事象での条件付けに潜む問題を指摘します。これが §5.2 の一般的な定義の動機になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">事象と離散確率変数による条件付け</h2>

            <p className="leading-relaxed">
                事象 <InlineMath math="B" /> が起こったと知ったときの確率は <InlineMath math="P(\cdot \mid B)" /> でした。この確率測度による期待値が、<InlineMath math="B" /> のもとでの条件付き期待値です。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (事象のもとでの条件付き期待値)">
                <p><InlineMath math="X" /> を可積分な確率変数、<InlineMath math="B" /> を <InlineMath math="P(B) > 0" /> の事象とする。</p>
                <BlockMath math="E[X \mid B] = \frac{E[X 1_B]}{P(B)}" />
                <p>を、<InlineMath math="B" /> のもとでの <InlineMath math="X" /> の<b>条件付き期待値（conditional expectation）</b>という。これは確率測度 <InlineMath math="P(\cdot \mid B)" /> に関する <InlineMath math="X" /> の期待値に等しい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (偶数が出たときのサイコロの目)">
                <p>公正なサイコロの目を <InlineMath math="X" />、<InlineMath math="B = \{2, 4, 6\}" /> とする。<InlineMath math="E[X 1_B] = (2 + 4 + 6)/6 = 2" />、<InlineMath math="P(B) = 1/2" /> なので</p>
                <BlockMath math="E[X \mid B] = \frac{2}{1/2} = 4" />
                <p>である。偶数が出たと分かれば、目の平均は <InlineMath math="7/2" /> から 4 に上がる。同様に奇数のもとでは <InlineMath math="E[X \mid B^c] = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="Y" /> が離散型なら、<InlineMath math="Y" /> のとりうる各値 <InlineMath math="y" /> について事象 <InlineMath math="\{Y = y\}" /> で条件付けられます。値 <InlineMath math="y" /> に条件付き期待値を対応させる関数に <InlineMath math="Y" /> を代入すると、「<InlineMath math="Y" /> の値を知ったときの <InlineMath math="X" /> の平均」という確率変数が得られます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (離散型確率変数による条件付き期待値)">
                <p><InlineMath math="X" /> を可積分、<InlineMath math="Y" /> を離散型とし、<InlineMath math="S_Y = \{y : P(Y = y) > 0\}" /> とする。<InlineMath math="y \in S_Y" /> について</p>
                <BlockMath math="h(y) = E[X \mid Y = y] = \frac{E[X 1_{\{Y = y\}}]}{P(Y = y)}" />
                <p>とおき、<InlineMath math="y \notin S_Y" /> では <InlineMath math="h(y) = 0" /> とする。確率変数 <InlineMath math="h(Y)" /> を <InlineMath math="E[X \mid Y]" /> と書き、<InlineMath math="Y" /> による <InlineMath math="X" /> の条件付き期待値という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (目の和による条件付け)">
                <p>公正なサイコロを独立に 2 回投げ、目を <InlineMath math="X_1, X_2" />、和を <InlineMath math="S = X_1 + X_2" /> とする。<InlineMath math="(X_1, X_2)" /> と <InlineMath math="(X_2, X_1)" /> は同じ結合分布をもち、<InlineMath math="S" /> は入れ替えで変わらないので、<InlineMath math="E[X_1 1_{\{S = s\}}] = E[X_2 1_{\{S = s\}}]" /> である。2 つを足すと <InlineMath math="E[S 1_{\{S = s\}}] = s\,P(S = s)" /> なので</p>
                <BlockMath math="E[X_1 \mid S = s] = \frac{s}{2}, \qquad E[X_1 \mid S] = \frac{S}{2}" />
                <p>である。たとえば和が 10 なら、1 個目の目の条件付き平均は 5 である（実際、<InlineMath math="(4,6), (5,5), (6,4)" /> の平均は 5 である）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全期待値の法則</h2>

            <p className="leading-relaxed">
                <InlineMath math="Y" /> の各値ごとの条件付き平均を、<InlineMath math="Y" /> の分布で平均し直すと、もとの平均に戻ります。これは全確率の公式（Theorem 1.4-1）の期待値版です。次の定理では、<InlineMath math="Y" /> についての任意の事象の上で積分が一致する、というより強い形で述べます。この形が §5.2 の一般的定義の出発点になります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (全期待値の法則)">
                <p>Definition 5.1-2 の記号のもとで、<InlineMath math="h(Y)" /> は可積分であり、すべてのボレル集合 <InlineMath math="B" /> について</p>
                <BlockMath math="E[X 1_{\{Y \in B\}}] = E[h(Y) 1_{\{Y \in B\}}]" />
                <p>が成り立つ。とくに <InlineMath math="E[X] = E\big[E[X \mid Y]\big]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S_Y" /> は可算集合で <InlineMath math="P(Y \in S_Y) = 1" /> なので、事象 <InlineMath math="\{Y \in B\}" /> は、零集合を除いて互いに素な事象 <InlineMath math="\{Y = y\}" />（<InlineMath math="y \in B \cap S_Y" />）の和である。まず可積分性を示す。<InlineMath math="|h(y)|P(Y = y) \le E[|X| 1_{\{Y = y\}}]" /> なので</p>
                <BlockMath math="\begin{aligned} E|h(Y)| &= \sum_{y \in S_Y} |h(y)|P(Y = y) \\ &\le \sum_{y \in S_Y} E[|X| 1_{\{Y = y\}}] = E|X| \end{aligned}" />
                <p>である（最後の等号は単調収束定理による項別積分）。次に、<InlineMath math="X" /> が可積分なので、優収束定理（Theorem 3.2-2）により期待値は互いに素な事象について項別に分けられ</p>
                <BlockMath math="\begin{aligned} E[X 1_{\{Y \in B\}}] &= \sum_{y \in B \cap S_Y} E[X 1_{\{Y = y\}}] \\ &= \sum_{y \in B \cap S_Y} h(y)P(Y = y) \\ &= E[h(Y) 1_{\{Y \in B\}}] \end{aligned}" />
                <p>となる。<InlineMath math="B = \mathbb{R}" /> とすれば最後の主張が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                全期待値の法則の典型的な使い方は、「まず何かの値を固定して平均を求め、次にそれを平均する」という 2 段階の計算です。
            </p>

            <ContentBox type="example" title="Example 5.1-3 (ランダムな個数の和)">
                <p>ある店に 1 日に来る客の数を <InlineMath math="N \sim \mathrm{Po}(\lambda)" />、<InlineMath math="i" /> 番目の客の購入額を <InlineMath math="X_i" /> とし、<InlineMath math="N, X_1, X_2, \ldots" /> は独立で、<InlineMath math="X_i" /> は平均 <InlineMath math="m" /> の同じ分布に従うとする。売上は <InlineMath math="\displaystyle S_N = \sum_{i=1}^N X_i" /> である。</p>
                <p><InlineMath math="n \ge 0" /> について、<InlineMath math="X_i" /> と <InlineMath math="1_{\{N = n\}}" /> は独立なので、Theorem 4.3-1 と期待値の線形性より</p>
                <BlockMath math="E[S_N 1_{\{N = n\}}] = \sum_{i=1}^n E[X_i 1_{\{N = n\}}] = nm\,P(N = n)" />
                <p>である。よって <InlineMath math="E[S_N \mid N] = Nm" /> となる。同様にして <InlineMath math="E|S_N| \le \lambda E|X_1| < \infty" /> もわかるので、Theorem 5.1-1 より</p>
                <BlockMath math="E[S_N] = E[Nm] = \lambda m" />
                <p>である。これはワルドの等式とよばれる結果の特別な場合である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (第 1 回の試行による場合分け)">
                <p>成功確率 <InlineMath math="p" />（<InlineMath math="0 < p < 1" />、<InlineMath math="q = 1 - p" />）の独立な試行を、初めて成功するまでくり返す。その回数 <InlineMath math="T" /> は <InlineMath math="P(T = k) = q^{k-1}p" /> に従い、<InlineMath math="E[T] < \infty" /> である。第 1 回が成功なら 1、失敗なら 0 となる確率変数を <InlineMath math="Y" /> とする。</p>
                <p><InlineMath math="\{Y = 1\} = \{T = 1\}" /> なので <InlineMath math="E[T \mid Y = 1] = 1" /> である。一方 <InlineMath math="k \ge 2" /> について <InlineMath math="P(T = k, Y = 0) = q \cdot q^{k-2}p = q\,P(T = k - 1)" /> なので</p>
                <BlockMath math="E[T 1_{\{Y = 0\}}] = q\sum_{j \ge 1} (j + 1)P(T = j) = q(E[T] + 1)" />
                <p>であり、<InlineMath math="E[T \mid Y = 0] = 1 + E[T]" /> となる。失敗すれば 1 回を費やして振り出しに戻る、という直感どおりである。全期待値の法則より</p>
                <BlockMath math="E[T] = p \cdot 1 + q(1 + E[T])" />
                <p>となり、これを解くと <InlineMath math="E[T] = 1/p" /> である。級数を直接計算せずに平均が求まる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">密度による条件付け</h2>

            <p className="leading-relaxed">
                <InlineMath math="Y" /> が密度をもつ場合、各 <InlineMath math="y" /> について <InlineMath math="P(Y = y) = 0" /> なので、Definition 5.1-2 はそのままでは使えません。そこで、確率の比の代わりに密度の比を使います。
            </p>

            <ContentBox type="definition" title="Definition 5.1-3 (条件付き密度)">
                <p><InlineMath math="(X, Y)" /> が結合密度 <InlineMath math="f(x, y)" /> をもち、<InlineMath math="Y" /> の周辺密度を <InlineMath math="f_Y" /> とする。<InlineMath math="f_Y(y) > 0" /> となる <InlineMath math="y" /> について</p>
                <BlockMath math="f_{X \mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}" />
                <p>を、<InlineMath math="Y = y" /> が与えられたときの <InlineMath math="X" /> の<b>条件付き密度（conditional density）</b>という。<InlineMath math="X" /> が可積分なら</p>
                <BlockMath math="h(y) = E[X \mid Y = y] = \int_{-\infty}^{\infty} x\,f_{X \mid Y}(x \mid y)\,dx" />
                <p>とおき（積分が絶対収束しない <InlineMath math="y" /> や <InlineMath math="f_Y(y) = 0" /> の <InlineMath math="y" /> では <InlineMath math="h(y) = 0" /> とする）、<InlineMath math="E[X \mid Y] = h(Y)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.1-5 (結合密度 <InlineMath math="x + y" /> の場合)</span>}>
                <p><InlineMath math="f(x, y) = x + y" />（<InlineMath math="[0,1]^2" /> 上）では <InlineMath math="f_Y(y) = y + 1/2" /> なので、<InlineMath math="0 \le y \le 1" /> について <InlineMath math="f_{X \mid Y}(x \mid y) = (x + y)/(y + 1/2)" />（<InlineMath math="0 \le x \le 1" />）である。よって</p>
                <BlockMath math="\begin{aligned} E[X \mid Y = y] &= \frac{\int_0^1 x(x + y)\,dx}{y + 1/2} \\ &= \frac{1/3 + y/2}{y + 1/2} = \frac{2 + 3y}{3 + 6y} \end{aligned}" />
                <p>である。<InlineMath math="y = 0" /> では <InlineMath math="2/3" />、<InlineMath math="y = 1" /> では <InlineMath math="5/9" /> で、<InlineMath math="y" /> が大きいほど <InlineMath math="X" /> の条件付き平均は小さくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                密度の場合にも、全期待値の法則が同じ形で成り立ちます。証明では、フビニの定理で積分の順序を入れ替えます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (密度の場合の全期待値の法則)">
                <p>Definition 5.1-3 の記号のもとで、<InlineMath math="h(Y)" /> は可積分であり、すべてのボレル集合 <InlineMath math="B" /> について</p>
                <BlockMath math="E[X 1_{\{Y \in B\}}] = E[h(Y) 1_{\{Y \in B\}}]" />
                <p>が成り立つ。とくに <InlineMath math="E[X] = E[h(Y)]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>トネリの定理（3-3 測度論 の Theorem 5.3-1）より <InlineMath math="\int\!\!\int |x| f(x, y)\,dx\,dy = E|X| < \infty" /> なので、ほとんどすべての <InlineMath math="y" /> で <InlineMath math="g(y) = \int x f(x, y)\,dx" /> は絶対収束する。<InlineMath math="f_Y(y) = 0" /> なら、ほとんどすべての <InlineMath math="x" /> で <InlineMath math="f(x, y) = 0" /> なので <InlineMath math="g(y) = 0" /> である。よって、ほとんどすべての <InlineMath math="y" /> で <InlineMath math="g(y) = h(y)f_Y(y)" /> となる。</p>
                <p>フビニの定理（3-3 測度論 の Theorem 5.4-1）で <InlineMath math="x" /> から積分すると</p>
                <BlockMath math="\begin{aligned} E[X 1_{\{Y \in B\}}] &= \int_B \Big(\int_{-\infty}^{\infty} x f(x, y)\,dx\Big) dy \\ &= \int_B h(y) f_Y(y)\,dy = E[h(Y) 1_{\{Y \in B\}}] \end{aligned}" />
                <p>となる（最後の等号は Corollary 3.1-1）。可積分性も、<InlineMath math="|h(y)|f_Y(y) \le \int |x| f(x, y)\,dx" /> を積分すれば <InlineMath math="E|h(Y)| \le E|X|" /> として得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                条件付き密度を求めてから平均すると、周辺密度を経由せずに期待値が求まることがあります。
            </p>

            <ContentBox type="example" title="Example 5.1-6 (三角形上の一様分布)">
                <p><InlineMath math="(X, Y)" /> が三角形 <InlineMath math="\{0 < x < y < 1\}" /> 上の一様分布（密度 2）に従うとする。<InlineMath math="\displaystyle f_Y(y) = \int_0^y 2\,dx = 2y" />（<InlineMath math="0 < y < 1" />）なので</p>
                <BlockMath math="f_{X \mid Y}(x \mid y) = \frac{2}{2y} = \frac{1}{y} \quad (0 < x < y)" />
                <p>である。つまり <InlineMath math="Y = y" /> のもとで <InlineMath math="X" /> は <InlineMath math="U(0, y)" /> に従い、<InlineMath math="E[X \mid Y] = Y/2" /> である。Proposition 5.1-1 より</p>
                <BlockMath math="E[X] = E\Big[\frac{Y}{2}\Big] = \frac{1}{2}\int_0^1 y \cdot 2y\,dy = \frac{1}{3}" />
                <p>である。周辺密度 <InlineMath math="f_X(x) = 2(1 - x)" /> から直接計算しても <InlineMath math="\displaystyle \int_0^1 2x(1 - x)\,dx = 1/3" /> となり、一致する。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>三角形 <InlineMath math="0<x<y<1" /> 上の一様分布。<InlineMath math="Y=y" /> のもとで <InlineMath math="X" /> は <InlineMath math="U(0,y)" /> に従い、<InlineMath math="E[X\mid Y]=Y/2" /> である。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">
                密度による条件付けは便利ですが、確率 0 の事象 <InlineMath math="\{Y = y\}" /> で条件付けていることには注意が必要です。
            </p>

            <ContentBox type="remark" title="確率 0 の事象による条件付け（ボレルの逆説）">
                <p>球面上の一様な点を考え、緯度を <InlineMath math="\Theta" />、経度を <InlineMath math="\Phi" /> とします。赤道（<InlineMath math="\Theta = 0" />）で条件付けると、経度の条件付き分布は一様です。一方、子午線（<InlineMath math="\Phi = 0" /> または <InlineMath math="\Phi = \pi" /> となる大円）で条件付けると、緯度の条件付き密度は <InlineMath math="\cos\theta" /> に比例し、一様になりません。どちらも同じ「大円」の上での条件付けなのに、答えが異なります。</p>
                <p>原因は、確率 0 の事象そのものに条件付き分布を割り当てることができず、どの確率変数の値として近似するかによって結果が変わることにあります。意味をもつのは、個々の値 <InlineMath math="y" /> での値ではなく、関数 <InlineMath math="h" /> を確率変数 <InlineMath math="h(Y)" /> とみたときの全体としての振る舞い、つまり Proposition 5.1-1 の積分の等式です。§5.2 では、この等式そのものを条件付き期待値の定義に採用します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「初等的な条件付き期待値」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「<InlineMath math="\sigma" />-加法族による一般的定義」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正の確率の事象 <InlineMath math="B" /> のもとでの条件付き期待値は <InlineMath math="E[X 1_B]/P(B)" /> である。</li>
                    <li>離散型の <InlineMath math="Y" /> については各値で条件付け、<InlineMath math="E[X \mid Y] = h(Y)" /> を確率変数とみなす。</li>
                    <li>全期待値の法則 <InlineMath math="E[X 1_{\{Y \in B\}}] = E[h(Y) 1_{\{Y \in B\}}]" />、とくに <InlineMath math="E[X] = E[E[X \mid Y]]" /> が成り立ち、場合分けによる計算に使える。</li>
                    <li>密度をもつ場合は条件付き密度 <InlineMath math="f(x, y)/f_Y(y)" /> を使う。確率 0 の事象での条件付けは曖昧なので、積分の等式に基づく一般的定義が必要になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
