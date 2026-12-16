import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConditionalDistribution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                条件付き期待値を指示関数に適用すると、条件付き確率が得られます。しかし、こうして得られる <InlineMath math="P(A \mid \mathcal{G})" /> は各事象ごとにほとんど確実にしか定まらないので、<InlineMath math="\omega" /> を固定して事象 <InlineMath math="A" /> の関数とみたときに確率測度になるとは限りません。この節では、この問題点を明らかにしたうえで、<InlineMath math="Y" /> の各値ごとに確率測度を与える正則条件付き分布を導入します。結合密度をもつ場合には、条件付き密度がその具体的な形を与えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">条件付き確率とその問題点</h2>

            <p className="leading-relaxed">
                事象 <InlineMath math="A" /> の確率は指示関数の期待値 <InlineMath math="P(A) = E[1_A]" /> でした。同じように、条件付き確率を指示関数の条件付き期待値として定めます。
            </p>

            <ContentBox type="definition" title={<span>Definition 5.4-1 (<InlineMath math="\sigma" />-加法族に関する条件付き確率)</span>}>
                <p>事象 <InlineMath math="A" /> と部分 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{G}" /> について</p>
                <BlockMath math="P(A \mid \mathcal{G}) = E[1_A \mid \mathcal{G}]" />
                <p>を、<InlineMath math="\mathcal{G}" /> に関する <InlineMath math="A" /> の<b>条件付き確率</b>という。確率変数 <InlineMath math="Y" /> については <InlineMath math="P(A \mid Y) = P(A \mid \sigma(Y))" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (有限分割の場合)">
                <p><InlineMath math="\Omega" /> が正の確率をもつ事象 <InlineMath math="B_1, \ldots, B_k" /> に分割され、<InlineMath math="\mathcal{G}" /> がそれらの和集合全体のとき、Example 5.2-2 (3) を <InlineMath math="X = 1_A" /> に適用すると、<InlineMath math="E[1_A \mid B_i] = P(A \mid B_i)" /> なので</p>
                <BlockMath math="P(A \mid \mathcal{G}) = \sum_{i=1}^k P(A \mid B_i)\,1_{B_i}" />
                <p>である。<InlineMath math="\omega \in B_i" /> なら値は §1.4 の条件付き確率 <InlineMath math="P(A \mid B_i)" /> であり、両辺の期待値をとると全確率の公式（Theorem 1.4-1）になる。この場合、各 <InlineMath math="\omega" /> について <InlineMath math="A \mapsto P(A \mid \mathcal{G})(\omega)" /> は確率測度である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般の場合にも、条件付き確率は確率測度の性質を「ほとんど確実に」もちます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (条件付き確率の性質)">
                <p>(1) 各事象 <InlineMath math="A" /> について <InlineMath math="0 \le P(A \mid \mathcal{G}) \le 1" /> であり、<InlineMath math="P(\Omega \mid \mathcal{G}) = 1" />、<InlineMath math="P(\emptyset \mid \mathcal{G}) = 0" /> である。</p>
                <p>(2) 互いに素な事象列 <InlineMath math="A_1, A_2, \ldots" /> について</p>
                <BlockMath math="P\Big(\bigcup_{n=1}^\infty A_n \,\Big|\, \mathcal{G}\Big) = \sum_{n=1}^\infty P(A_n \mid \mathcal{G})" />
                <p>が成り立つ。ここで等式・不等式はほとんど確実に成り立つという意味である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="0 \le 1_A \le 1" /> に単調性（Theorem 5.3-1 (2)）を適用し、定数は <InlineMath math="\mathcal{G}" />-可測なので Theorem 5.3-1 (5) を使えばよい。</p>
                <p>(2) <InlineMath math="\displaystyle A = \bigcup_n A_n" />、<InlineMath math="Z_n = P(A_n \mid \mathcal{G})" /> とおく。(1) より <InlineMath math="Z_n \ge 0" /> としてよいので、<InlineMath math="\displaystyle Z = \sum_n Z_n" />（値 <InlineMath math="+\infty" /> を許す）は <InlineMath math="\mathcal{G}" />-可測である。<InlineMath math="G \in \mathcal{G}" /> について、単調収束定理と <InlineMath math="P" /> の <InlineMath math="\sigma" />-加法性より</p>
                <BlockMath math="\begin{aligned} E[Z 1_G] &= \sum_n E[Z_n 1_G] = \sum_n P(A_n \cap G) \\ &= P(A \cap G) = E[1_A 1_G] \end{aligned}" />
                <p>となる。<InlineMath math="G = \Omega" /> とすれば <InlineMath math="E[Z] = P(A) \le 1" /> なので、<InlineMath math="Z" /> は可積分である。よって <InlineMath math="Z" /> は <InlineMath math="E[1_A \mid \mathcal{G}]" /> の定義の 2 条件を満たし、一意性（Theorem 5.2-1）より <InlineMath math="Z = P(A \mid \mathcal{G})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題は一見、条件付き確率が確率測度であることを示しているように見えます。しかし、「ほとんど確実に」の部分に落とし穴があります。
            </p>

            <ContentBox type="remark" title="除外される零集合は事象列ごとに異なる">
                <p>Proposition 5.4-1 (2) の等式は、事象列 <InlineMath math="(A_n)" /> ごとに、ある零集合 <InlineMath math="N_{(A_n)}" /> の外で成り立ちます。互いに素な事象列は一般に非可算個あるので、すべての零集合の和は零集合とは限らず、可測でさえないかもしれません。したがって、各 <InlineMath math="\omega" /> を固定したとき、<InlineMath math="A \mapsto P(A \mid \mathcal{G})(\omega)" /> が確率測度になるように版をそろえて選べるかどうかは、自明ではありません。これを保証するのが次の正則条件付き分布の概念です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則条件付き分布</h2>

            <p className="leading-relaxed">
                確率変数 <InlineMath math="X" /> の値についての事象 <InlineMath math="\{X \in B\}" /> に限れば、<InlineMath math="Y" /> の各値 <InlineMath math="y" /> に確率測度を対応させる形で、条件付き確率をそろえて選べることが多くあります。このような対応を確率核の形で定義します。
            </p>

            <ContentBox type="definition" title="Definition 5.4-2 (正則条件付き分布)">
                <p>確率変数 <InlineMath math="X, Y" /> について、関数 <InlineMath math="\mu : \mathbb{R} \times \mathcal{B}(\mathbb{R}) \to [0, 1]" /> が次の 3 条件を満たすとき、<InlineMath math="\mu" /> を <InlineMath math="Y" /> が与えられたときの <InlineMath math="X" /> の<b>正則条件付き分布（regular conditional distribution）</b>という。</p>
                <p>(1) 各 <InlineMath math="y" /> について、<InlineMath math="B \mapsto \mu(y, B)" /> は <InlineMath math="\mathcal{B}(\mathbb{R})" /> 上の確率測度である。</p>
                <p>(2) 各 <InlineMath math="B" /> について、<InlineMath math="y \mapsto \mu(y, B)" /> はボレル可測である。</p>
                <p>(3) 各 <InlineMath math="B" /> について、<InlineMath math="\mu(Y, B) = P(X \in B \mid Y)" /> がほとんど確実に成り立つ。</p>
                <p>(1)(2) を満たす <InlineMath math="\mu" /> を<b>確率核</b>という。条件 (3) は、すべてのボレル集合 <InlineMath math="B, C" /> について <InlineMath math="P(X \in B, Y \in C) = E[\mu(Y, B)1_{\{Y \in C\}}]" /> が成り立つことと同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (離散型の場合)">
                <p><InlineMath math="Y" /> が離散型で、<InlineMath math="S_Y = \{y : P(Y = y) > 0\}" /> とする。</p>
                <BlockMath math="\mu(y, B) = \begin{cases} P(X \in B \mid Y = y) & (y \in S_Y) \\ \delta_0(B) & (y \notin S_Y) \end{cases}" />
                <p>とおく（<InlineMath math="\delta_0" /> は点 0 に質量 1 をおく確率測度で、ほかの確率測度でもよい）。(1) は条件付き確率 <InlineMath math="P(\cdot \mid Y = y)" /> が確率測度であること（Proposition 1.4-1）から従う。(2) は <InlineMath math="\mu(\cdot, B)" /> が可算個の点の指示関数の 1 次結合と <InlineMath math="1_{S_Y^c}" /> の定数倍の和であることから従う。(3) は Theorem 5.1-1 を <InlineMath math="1_{\{X \in B\}}" /> に適用したものである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                結合密度をもつ場合には、§5.1 の条件付き密度を積分したものが正則条件付き分布になります。こうして、確率 0 の事象 <InlineMath math="\{Y = y\}" /> での条件付けに、正確な意味が与えられます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (条件付き密度による正則条件付き分布)">
                <p><InlineMath math="(X, Y)" /> が結合密度 <InlineMath math="f" /> をもつとし、<InlineMath math="f_Y(y) = \int f(x, y)\,dx" /> とする。</p>
                <BlockMath math="\mu(y, B) = \begin{cases} \int_B f_{X \mid Y}(x \mid y)\,dx & (f_Y(y) > 0) \\ \delta_0(B) & (f_Y(y) = 0) \end{cases}" />
                <p>は、<InlineMath math="Y" /> が与えられたときの <InlineMath math="X" /> の正則条件付き分布である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f_Y(y) > 0" /> なら <InlineMath math="f_{X \mid Y}(\cdot \mid y) = f(\cdot, y)/f_Y(y)" /> は非負で積分が 1 なので、<InlineMath math="\mu(y, \cdot)" /> は確率測度である。</p>
                <p>(2) トネリの定理（3-3 測度論 の Theorem 5.3-1）より <InlineMath math="\displaystyle y \mapsto \int_B f(x, y)\,dx" /> と <InlineMath math="f_Y" /> はボレル可測なので、その比と <InlineMath math="\{f_Y > 0\}" /> の指示関数を組み合わせた <InlineMath math="\mu(\cdot, B)" /> もボレル可測である。</p>
                <p>(3) <InlineMath math="f_Y(y) = 0" /> なら <InlineMath math="\displaystyle 0 \le \int_B f(x, y)\,dx \le f_Y(y) = 0" /> なので、すべての <InlineMath math="y" /> で <InlineMath math="\displaystyle \int_B f(x, y)\,dx = \mu(y, B) f_Y(y)" />（<InlineMath math="f_Y(y) = 0" /> では両辺 0）である。フビニの定理より</p>
                <BlockMath math="\begin{aligned} P(X \in B, Y \in C) &= \int_C \Big(\int_B f(x, y)\,dx\Big) dy \\ &= \int_C \mu(y, B) f_Y(y)\,dy \\ &= E[\mu(Y, B) 1_{\{Y \in C\}}] \end{aligned}" />
                <p>となる。<InlineMath math="\mu(Y, B)" /> は <InlineMath math="\sigma(Y)" />-可測なので、これは条件 (3) である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                正則条件付き分布があれば、条件付き期待値はその分布による積分として計算できます。これが「条件付き分布で平均をとる」という素朴な計算の正当化です。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-3 (正則条件付き分布による条件付き期待値)">
                <p><InlineMath math="\mu" /> を <InlineMath math="Y" /> が与えられたときの <InlineMath math="X" /> の正則条件付き分布とする。有界ボレル可測関数 <InlineMath math="g" /> について、<InlineMath math="y \mapsto \int g(x)\,\mu(y, dx)" /> はボレル可測であり</p>
                <BlockMath math="E[g(X) \mid Y] = \int_{\mathbb{R}} g(x)\,\mu(Y, dx)" />
                <p>がほとんど確実に成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Lambda g(y) = \int g(x)\,\mu(y, dx)" /> とおく。示すべきことは、<InlineMath math="\Lambda g" /> がボレル可測で、すべてのボレル集合 <InlineMath math="C" /> について</p>
                <BlockMath math="E[g(X) 1_{\{Y \in C\}}] = E[\Lambda g(Y) 1_{\{Y \in C\}}]" />
                <p>が成り立つことである。実際、このとき <InlineMath math="\Lambda g(Y)" /> は <InlineMath math="\sigma(Y)" />-可測で、<InlineMath math="\sigma(Y)" /> の事象 <InlineMath math="\{Y \in C\}" /> の上で <InlineMath math="g(X)" /> と同じ積分をもつので、Definition 5.2-1 の 2 条件を満たす。</p>
                <p>(i) <InlineMath math="g = 1_B" /> なら <InlineMath math="\Lambda g(y) = \mu(y, B)" /> であり、Definition 5.4-2 の (2)(3) そのものである。</p>
                <p>(ii) <InlineMath math="g" /> が有限個の値をとる場合は、(i) の 1 次結合で得られる。</p>
                <p>(iii) 一般の有界な <InlineMath math="g" /> については <InlineMath math="g_n = \lfloor ng \rfloor / n" /> とおくと、<InlineMath math="g_n" /> は有限個の値をとるボレル関数で <InlineMath math="|g_n - g| \le 1/n" /> である。<InlineMath math="\mu(y, \cdot)" /> は確率測度なので <InlineMath math="|\Lambda g_n(y) - \Lambda g(y)| \le 1/n" /> がすべての <InlineMath math="y" /> で成り立つ。よって <InlineMath math="\Lambda g" /> はボレル関数 <InlineMath math="\Lambda g_n" /> の各点極限としてボレル可測であり、(ii) の等式で <InlineMath math="n \to \infty" /> とすると（両辺の誤差は <InlineMath math="1/n" /> 以下）主張の等式が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                2 次元正規分布（Definition 4.4-2）の条件付き分布を求めてみます。結果は回帰分析の基礎になる重要な公式です。
            </p>

            <ContentBox type="example" title="Example 5.4-3 (2 次元正規分布の条件付き分布)">
                <p><InlineMath math="(X, Y)" /> がパラメータ <InlineMath math="(\mu_1, \mu_2, \sigma_1, \sigma_2, \rho)" /> の 2 次元正規分布に従うとし、<InlineMath math="u = (x - \mu_1)/\sigma_1" />、<InlineMath math="v = (y - \mu_2)/\sigma_2" /> とおく。<InlineMath math="X" /> の周辺密度は <InlineMath math="e^{-u^2/2}/(\sqrt{2\pi}\,\sigma_1)" /> なので（Proposition 4.4-3）、指数部分は</p>
                <BlockMath math="\begin{aligned} &-\frac{u^2 - 2\rho uv + v^2}{2(1 - \rho^2)} + \frac{u^2}{2} \\ &= -\frac{(v - \rho u)^2}{2(1 - \rho^2)} \end{aligned}" />
                <p>となる。よって <InlineMath math="X = x" /> が与えられたときの <InlineMath math="Y" /> の条件付き密度は</p>
                <BlockMath math="\begin{aligned} f_{Y \mid X}(y \mid x) &= \frac{1}{\sqrt{2\pi}\,\tau} \exp\Big(-\frac{(y - m(x))^2}{2\tau^2}\Big), \\ m(x) &= \mu_2 + \rho\frac{\sigma_2}{\sigma_1}(x - \mu_1), \\ \tau^2 &= \sigma_2^2(1 - \rho^2) \end{aligned}" />
                <p>であり、条件付き分布は <InlineMath math="\mathcal{N}(m(x), \tau^2)" /> である（Proposition 5.4-2 を <InlineMath math="X" /> と <InlineMath math="Y" /> の役割を入れ替えて適用する）。とくに <InlineMath math="E[Y \mid X] = m(X)" /> は <InlineMath math="X" /> の 1 次式（回帰直線）であり、条件付き分散 <InlineMath math="\tau^2" /> は <InlineMath math="x" /> によらない。<InlineMath math="|\rho|" /> が 1 に近いほど、<InlineMath math="X" /> を知ることで <InlineMath math="Y" /> の不確かさが大きく減る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                本節で扱ったのは、条件付き密度で具体的に構成できる場合でした。一般の場合については、次のことが知られています。
            </p>

            <ContentBox type="remark" title="正則条件付き分布の存在とベイズ統計">
                <p><InlineMath math="X" /> の値域が <InlineMath math="\mathbb{R}" />（より一般に完備可分距離空間）であれば、任意の <InlineMath math="Y" /> について正則条件付き分布が存在し、<InlineMath math="Y" /> の分布についてほとんどいたるところ一意に定まります。証明には、有理数での分布関数の値を可算個そろえて選び、分布関数の特徴づけ（Theorem 2.2-3）を使います。詳しくはより進んだ確率論で扱います。ベイズ統計では、パラメータ <InlineMath math="\theta" /> を確率変数とみなし、データ <InlineMath math="D" /> が与えられたときの <InlineMath math="\theta" /> の正則条件付き分布を事後分布とよびます。条件付き密度の公式 <InlineMath math="f(\theta \mid d) = f(d \mid \theta)f(\theta)/f(d)" /> は、ベイズの定理（Theorem 1.4-2）の密度版です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「条件付き分布」の内容を、次にまとめます。次の第6章では「確率変数列の収束」を学びます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>条件付き確率 <InlineMath math="P(A \mid \mathcal{G}) = E[1_A \mid \mathcal{G}]" /> は、ほとんど確実に確率の性質をもつが、除外される零集合が事象列ごとに異なる。</li>
                    <li>正則条件付き分布は、<InlineMath math="Y" /> の各値 <InlineMath math="y" /> に確率測度 <InlineMath math="\mu(y, \cdot)" /> を可測に対応させ、条件付き確率をそろえて与える確率核である。</li>
                    <li>結合密度をもつ場合は、条件付き密度の積分が正則条件付き分布になり、<InlineMath math="E[g(X) \mid Y] = \int g(x)\,\mu(Y, dx)" /> で条件付き期待値が計算できる。</li>
                    <li>2 次元正規分布の条件付き分布は正規分布で、条件付き平均は回帰直線、条件付き分散は一定である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
