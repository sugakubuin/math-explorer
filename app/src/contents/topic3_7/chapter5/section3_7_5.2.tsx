import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GeneralDefinitionOfConditionalExpectation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §5.1 では、離散型と密度をもつ場合に、場合ごとの公式で条件付き期待値を定めました。しかし、一般の確率変数や、複数の確率変数・無限個の確率変数がもつ情報による条件付けには、この方法は使えません。この節では、全期待値の法則が示す 2 つの性質を取り出し、それを部分 <InlineMath math="\sigma" />-加法族に関する条件付き期待値の定義として採用します。存在はラドン＝ニコディムの定理から従い、ほとんど確実に一意であることも示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義への動機</h2>

            <p className="leading-relaxed">
                §5.1 の初等的な条件付き期待値 <InlineMath math="E[X \mid Y] = h(Y)" /> がもつ性質を、<InlineMath math="Y" /> が生成する <InlineMath math="\sigma" />-加法族 <InlineMath math="\sigma(Y)" />（Definition 2.1-3）の言葉で書き直します。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (初等的な条件付き期待値の 2 つの性質)">
                <p><InlineMath math="X" /> を可積分とし、<InlineMath math="Y" /> は離散型、または <InlineMath math="(X, Y)" /> が結合密度をもつとする。§5.1 の <InlineMath math="Z = E[X \mid Y] = h(Y)" /> は次の 2 つの性質をもつ。</p>
                <p>(1) <InlineMath math="Z" /> は <InlineMath math="\sigma(Y)" />-可測で可積分である。</p>
                <p>(2) すべての <InlineMath math="G \in \sigma(Y)" /> について <InlineMath math="E[X 1_G] = E[Z 1_G]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="h" /> はボレル可測である。離散型では <InlineMath math="\displaystyle h = \sum_{y \in S_Y} h(y) 1_{\{y\}}" /> がボレル可測関数の各点収束極限であることから、密度の場合はトネリの定理により <InlineMath math="y \mapsto \int x f(x, y)\,dx" /> と <InlineMath math="f_Y" /> が可測であることから従う。よってボレル集合 <InlineMath math="C" /> について <InlineMath math="Z^{-1}(C) = Y^{-1}(h^{-1}(C)) \in \sigma(Y)" /> である。可積分性は Theorem 5.1-1 と Proposition 5.1-1 で示した。</p>
                <p>(2) <InlineMath math="\sigma(Y)" /> の元は <InlineMath math="G = \{Y \in B\}" />（<InlineMath math="B" /> はボレル集合）の形なので、Theorem 5.1-1 と Proposition 5.1-1 そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                サイコロの例で、2 つの性質を直接確かめてみます。
            </p>

            <ContentBox type="example" title="Example 5.2-1 (偶奇による条件付け)">
                <p>公正なサイコロの目を <InlineMath math="X" />、偶数なら 1、奇数なら 0 となる確率変数を <InlineMath math="Y" /> とする。Example 5.1-1 より <InlineMath math="Z = E[X \mid Y]" /> は偶数のとき 4、奇数のとき 3 をとる。<InlineMath math="\sigma(Y) = \{\emptyset, A, A^c, \Omega\}" />（<InlineMath math="A" /> は偶数の事象）であり、<InlineMath math="Z" /> は <InlineMath math="A" /> と <InlineMath math="A^c" /> の上で定数なので <InlineMath math="\sigma(Y)" />-可測である。また</p>
                <BlockMath math="\begin{aligned} E[X 1_A] &= \frac{2 + 4 + 6}{6} = 2 = 4 \cdot \frac{1}{2} = E[Z 1_A], \\ E[X 1_{A^c}] &= \frac{1 + 3 + 5}{6} = \frac{3}{2} = 3 \cdot \frac{1}{2} = E[Z 1_{A^c}] \end{aligned}" />
                <p>であり、<InlineMath math="G = \Omega" /> ではこの 2 式の和として <InlineMath math="E[X] = 7/2 = E[Z]" /> となる。<InlineMath math="G = \emptyset" /> では両辺 0 である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般的定義</h2>

            <p className="leading-relaxed">
                Proposition 5.2-1 の 2 つの性質には、<InlineMath math="Y" /> の具体的な形は現れず、<InlineMath math="\sigma(Y)" /> しか使われていません。そこで、<InlineMath math="\sigma(Y)" /> を一般の部分 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{G}" />（<InlineMath math="\mathcal{G} \subset \mathcal{F}" /> となる <InlineMath math="\sigma" />-加法族）に置き換えたものを定義とします。<InlineMath math="\mathcal{G}" /> は「観測者が知っている情報」を表し、<InlineMath math="\mathcal{G}" />-可測性は「その情報だけで値が決まる」ことを意味します。
            </p>

            <ContentBox type="definition" title={<span>Definition 5.2-1 (<InlineMath math="\sigma" />-加法族に関する条件付き期待値)</span>}>
                <p><InlineMath math="X" /> を可積分な確率変数、<InlineMath math="\mathcal{G}" /> を部分 <InlineMath math="\sigma" />-加法族とする。確率変数 <InlineMath math="Z" /> が次の 2 条件を満たすとき、<InlineMath math="Z" /> を <InlineMath math="\mathcal{G}" /> に関する <InlineMath math="X" /> の<b>条件付き期待値</b>といい、<InlineMath math="E[X \mid \mathcal{G}]" /> と書く。</p>
                <p>(1) <InlineMath math="Z" /> は <InlineMath math="\mathcal{G}" />-可測で可積分である。</p>
                <p>(2) すべての <InlineMath math="G \in \mathcal{G}" /> について <InlineMath math="E[X 1_G] = E[Z 1_G]" /> である。</p>
                <p>Theorem 5.2-1 で示すように、このような <InlineMath math="Z" /> はほとんど確実に一意に定まる。1 つ 1 つの <InlineMath math="Z" /> を条件付き期待値の<b>版（version）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (極端な場合と有限分割)">
                <p>(1) <InlineMath math="\mathcal{G} = \{\emptyset, \Omega\}" />（何も知らない）なら、<InlineMath math="\mathcal{G}" />-可測な確率変数は定数だけである。条件 (2) で <InlineMath math="G = \Omega" /> とすると、その定数は <InlineMath math="E[X]" /> である。よって <InlineMath math="E[X \mid \mathcal{G}] = E[X]" /> となる。</p>
                <p>(2) <InlineMath math="\mathcal{G} = \mathcal{F}" />（すべてを知っている）なら、<InlineMath math="Z = X" /> が 2 条件を満たすので <InlineMath math="E[X \mid \mathcal{F}] = X" /> である。</p>
                <p>(3) <InlineMath math="\Omega" /> が正の確率をもつ事象 <InlineMath math="B_1, \ldots, B_k" /> に分割され、<InlineMath math="\mathcal{G}" /> がそれらの和集合全体のとき</p>
                <BlockMath math="E[X \mid \mathcal{G}] = \sum_{i=1}^k E[X \mid B_i]\,1_{B_i}" />
                <p>である。実際、右辺 <InlineMath math="Z" /> は各 <InlineMath math="B_i" /> の上で定数なので <InlineMath math="\mathcal{G}" />-可測であり、<InlineMath math="\displaystyle G = \bigcup_{i \in J} B_i" /> について</p>
                <BlockMath math="\begin{aligned} E[Z 1_G] &= \sum_{i \in J} E[X \mid B_i]P(B_i) \\ &= \sum_{i \in J} E[X 1_{B_i}] = E[X 1_G] \end{aligned}" />
                <p>となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                確率変数で条件付ける場合は、その確率変数が生成する <InlineMath math="\sigma" />-加法族を使います。
            </p>

            <ContentBox type="definition" title="Definition 5.2-2 (確率変数による条件付き期待値)">
                <p>確率変数 <InlineMath math="Y" /> について <InlineMath math="E[X \mid Y] = E[X \mid \sigma(Y)]" /> と定める。複数の確率変数については、<InlineMath math="E[X \mid Y_1, \ldots, Y_n] = E[X \mid \sigma(Y_1, \ldots, Y_n)]" /> とする。ここで <InlineMath math="\sigma(Y_1, \ldots, Y_n)" /> は、すべての <InlineMath math="Y_i" /> を可測にする最小の <InlineMath math="\sigma" />-加法族である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (3 値をとる確率変数による条件付け)">
                <p>公正なサイコロの目を <InlineMath math="X" />、<InlineMath math="X" /> を 3 で割った余りを <InlineMath math="Y" /> とする。<InlineMath math="\sigma(Y)" /> は分割 <InlineMath math="\{3, 6\}, \{1, 4\}, \{2, 5\}" /> の和集合全体なので、Example 5.2-2 (3) より</p>
                <BlockMath math="E[X \mid Y] = \begin{cases} 9/2 & (Y = 0) \\ 5/2 & (Y = 1) \\ 7/2 & (Y = 2) \end{cases}" />
                <p>である。各値は確率 <InlineMath math="1/3" /> でとられ、平均は <InlineMath math="(9/2 + 5/2 + 7/2)/3 = 7/2 = E[X]" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">存在と一意性</h2>

            <p className="leading-relaxed">
                定義が意味をもつためには、条件を満たす <InlineMath math="Z" /> が存在し、本質的に 1 つしかないことを示す必要があります。存在の証明には、測度論のラドン＝ニコディムの定理（3-3 測度論 の Theorem 7.3-1）を使います。これは、測度 <InlineMath math="\mu" /> について絶対連続な有限測度 <InlineMath math="\nu" />（<InlineMath math="\mu(G) = 0 \Rightarrow \nu(G) = 0" />）が、ある非負可測関数 <InlineMath math="Z" /> により <InlineMath math="\displaystyle \nu(G) = \int_G Z\,d\mu" /> と書けるという定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (条件付き期待値の存在と一意性)">
                <p>可積分な <InlineMath math="X" /> と部分 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{G}" /> について、<InlineMath math="E[X \mid \mathcal{G}]" /> は存在する。また <InlineMath math="Z, Z'" /> がともに Definition 5.2-1 の 2 条件を満たすなら、<InlineMath math="Z = Z'" /> がほとんど確実に成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性：<InlineMath math="G = \{Z > Z'\}" /> とおくと、<InlineMath math="Z, Z'" /> が <InlineMath math="\mathcal{G}" />-可測なので <InlineMath math="G \in \mathcal{G}" /> である。条件 (2) より <InlineMath math="E[(Z - Z')1_G] = E[X 1_G] - E[X 1_G] = 0" /> である。被積分関数 <InlineMath math="(Z - Z')1_G" /> は非負で、<InlineMath math="G" /> の上で正なので、<InlineMath math="P(G) = 0" /> となる（Theorem 3.2-1）。<InlineMath math="\{Z < Z'\}" /> も同様なので、<InlineMath math="Z = Z'" /> がほとんど確実に成り立つ。</p>
                <p>存在：まず <InlineMath math="X \ge 0" /> とする。<InlineMath math="G \in \mathcal{G}" /> に対して <InlineMath math="\nu(G) = E[X 1_G]" /> とおくと、単調収束定理より <InlineMath math="\nu" /> は可測空間 <InlineMath math="(\Omega, \mathcal{G})" /> 上の有限測度である。<InlineMath math="P" /> を <InlineMath math="\mathcal{G}" /> に制限した測度を <InlineMath math="P|_{\mathcal{G}}" /> とすると、<InlineMath math="P(G) = 0" /> なら <InlineMath math="\nu(G) = 0" /> なので、<InlineMath math="\nu" /> は <InlineMath math="P|_{\mathcal{G}}" /> について絶対連続である。ラドン＝ニコディムの定理より、<InlineMath math="\mathcal{G}" />-可測な <InlineMath math="Z \ge 0" /> で</p>
                <BlockMath math="E[X 1_G] = \nu(G) = \int_G Z\,dP \quad (G \in \mathcal{G})" />
                <p>となるものが存在する。<InlineMath math="G = \Omega" /> とすれば <InlineMath math="E[Z] = E[X] < \infty" /> なので可積分であり、<InlineMath math="Z" /> は 2 条件を満たす。</p>
                <p>一般の <InlineMath math="X" /> については、<InlineMath math="X^+" /> と <InlineMath math="X^-" /> について得られた <InlineMath math="Z_+" /> と <InlineMath math="Z_-" /> の差 <InlineMath math="Z = Z_+ - Z_-" /> が 2 条件を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="E[X \mid Y]" /> は <InlineMath math="\sigma(Y)" />-可測ですが、§5.1 のように <InlineMath math="Y" /> の関数として書けるでしょうか。次の補題は、<InlineMath math="\sigma(Y)" />-可測であることと <InlineMath math="Y" /> の関数であることが同じだと述べています。
            </p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (ドゥーブ＝ディンキンの補題)">
                <p>確率変数 <InlineMath math="Z" /> が <InlineMath math="\sigma(Y)" />-可測なら、あるボレル可測関数 <InlineMath math="h : \mathbb{R} \to \mathbb{R}" /> により <InlineMath math="Z = h(Y)" /> と書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(i) <InlineMath math="Z = 1_G" />（<InlineMath math="G \in \sigma(Y)" />）の場合。<InlineMath math="G = \{Y \in B\}" /> となるボレル集合 <InlineMath math="B" /> があるので、<InlineMath math="h = 1_B" /> とすれば <InlineMath math="Z = h(Y)" /> である。</p>
                <p>(ii) <InlineMath math="Z" /> が値を有限個しかとらない場合。<InlineMath math="\displaystyle Z = \sum_i a_i 1_{G_i}" />（<InlineMath math="G_i \in \sigma(Y)" />）と書けるので、(i) の関数の 1 次結合をとればよい。</p>
                <p>(iii) 一般の場合。3-3 測度論 の Theorem 2.3-1 の近似により、<InlineMath math="\sigma(Y)" />-可測で有限個の値をとる <InlineMath math="Z_n" /> を、<InlineMath math="Z_n \to Z" /> が各点で成り立つようにとれる（<InlineMath math="Z^+" /> と <InlineMath math="Z^-" /> をそれぞれ近似する）。(ii) より <InlineMath math="Z_n = h_n(Y)" /> となるボレル関数 <InlineMath math="h_n" /> がある。<InlineMath math="\displaystyle L = \{y : \lim_n h_n(y) \text{ が存在する}\}" /> はボレル集合であり、</p>
                <BlockMath math="h(y) = \begin{cases} \lim_n h_n(y) & (y \in L) \\ 0 & (y \notin L) \end{cases}" />
                <p>はボレル可測である。各 <InlineMath math="\omega" /> について <InlineMath math="h_n(Y(\omega)) = Z_n(\omega) \to Z(\omega)" /> なので <InlineMath math="Y(\omega) \in L" /> であり、<InlineMath math="h(Y(\omega)) = Z(\omega)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この補題により、一般的定義の <InlineMath math="E[X \mid Y]" /> もある関数 <InlineMath math="h" /> を使って <InlineMath math="h(Y)" /> と書けます。<InlineMath math="h(y)" /> を <InlineMath math="E[X \mid Y = y]" /> と書くのが慣習です。§5.1 の定義との関係は次のとおりです。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (初等的定義との一致)">
                <p><InlineMath math="Y" /> が離散型の場合や、<InlineMath math="(X, Y)" /> が結合密度をもつ場合には、§5.1 の <InlineMath math="h(Y)" /> は Proposition 5.2-1 より Definition 5.2-1 の 2 条件を満たす。Theorem 5.2-1 の一意性より、一般的定義の <InlineMath math="E[X \mid Y]" /> とほとんど確実に一致する。たとえば三角形 <InlineMath math="\{0 < x < y < 1\}" /> 上の一様分布では、Example 5.1-6 より <InlineMath math="E[X \mid Y] = Y/2" /> である。ただし、関数 <InlineMath math="h" /> そのものは <InlineMath math="Y" /> の分布について零集合の上で変えてもよく、個々の <InlineMath math="y" /> での値には意味がない。これが Remark（ボレルの逆説）で見た曖昧さの正確な姿である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、条件付き期待値の幾何学的な意味に触れておきます。
            </p>

            <ContentBox type="remark" title="最良の予測としての条件付き期待値">
                <p><InlineMath math="X" /> が 2 乗可積分なら、<InlineMath math="E[X \mid \mathcal{G}]" /> は、<InlineMath math="\mathcal{G}" />-可測な 2 乗可積分確率変数全体のなす部分空間 <InlineMath math="L^2(\mathcal{G})" /> への、<InlineMath math="X" /> の直交射影になります（Theorem 5.3-4 で示します）。つまり、<InlineMath math="\mathcal{G}" /> の情報だけを使って <InlineMath math="X" /> を予測するとき、2 乗誤差 <InlineMath math="E[(X - W)^2]" /> を最小にする予測 <InlineMath math="W" /> が <InlineMath math="E[X \mid \mathcal{G}]" /> です。条件 (2) は、誤差 <InlineMath math="X - E[X \mid \mathcal{G}]" /> が <InlineMath math="\mathcal{G}" /> の事象の指示関数と直交するという条件として読むことができます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「<InlineMath math="\sigma" />-加法族による一般的定義」を学びました。大切な点を次に整理します。続く §5.3 では「条件付き期待値の性質」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>初等的な条件付き期待値は、<InlineMath math="\sigma(Y)" />-可測であることと、<InlineMath math="\sigma(Y)" /> の各事象上で <InlineMath math="X" /> と同じ積分をもつことで特徴づけられる。</li>
                    <li>この 2 条件を部分 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{G}" /> について課したものが <InlineMath math="E[X \mid \mathcal{G}]" /> の定義であり、<InlineMath math="E[X \mid Y] = E[X \mid \sigma(Y)]" /> である。</li>
                    <li>条件付き期待値はラドン＝ニコディムの定理により存在し、ほとんど確実に一意である。</li>
                    <li>ドゥーブ＝ディンキンの補題により <InlineMath math="E[X \mid Y] = h(Y)" /> と書け、初等的な定義とほとんど確実に一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
