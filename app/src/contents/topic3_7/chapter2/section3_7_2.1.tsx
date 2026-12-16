import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RandomVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                確率論で実際に関心があるのは、標本点そのものより、試行の結果から決まる数値（サイコロの目の和、待ち時間、測定値など）です。このような量を、標本空間上の関数として捉えたものが確率変数です。この節では、確率変数を可測関数として定義し、四則演算や極限で確率変数が保たれることを示します。さらに、確率変数の分布と、確率変数が生成する <InlineMath math="\sigma" />-加法族を導入します。以下、<InlineMath math="(\Omega, \mathcal{F}, P)" /> を確率空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可測関数としての確率変数</h2>

            <p className="leading-relaxed">
                関数 <InlineMath math="X : \Omega \to \mathbb{R}" /> について「<InlineMath math="X" /> の値が区間 <InlineMath math="[a, b]" /> に入る確率」を考えるには、集合 <InlineMath math="\{\omega : a \le X(\omega) \le b\}" /> が事象である必要があります。そこで、ボレル集合（§1.2）の逆像がすべて事象であることを要求します。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (確率変数)">
                <p>関数 <InlineMath math="X : \Omega \to \mathbb{R}" /> が、すべてのボレル集合 <InlineMath math="B \in \mathcal{B}(\mathbb{R})" /> に対して</p>
                <BlockMath math="X^{-1}(B) = \{\omega \in \Omega : X(\omega) \in B\} \in \mathcal{F}" />
                <p>を満たすとき、<InlineMath math="X" /> を<b>確率変数（random variable）</b>という。これは <InlineMath math="X" /> が <InlineMath math="\mathcal{F}" />-可測（3-3 測度論 §2.1 の意味で可測）であることと同じである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (確率変数と、確率変数でない関数)">
                <p>(1) サイコロの確率空間 <InlineMath math="\Omega = \{1, \ldots, 6\}" />、<InlineMath math="\mathcal{F} = 2^\Omega" /> では、どんな部分集合も事象なので、目の数 <InlineMath math="X(\omega) = \omega" /> もその 2 乗 <InlineMath math="X^2" /> も確率変数である。</p>
                <p>(2) 事象 <InlineMath math="A \in \mathcal{F}" /> の<b>指示関数</b> <InlineMath math="1_A" />（<InlineMath math="\omega \in A" /> なら 1、そうでなければ 0）は確率変数である。実際、ボレル集合 <InlineMath math="B" /> に対して <InlineMath math="1_A^{-1}(B)" /> は、<InlineMath math="B" /> が 0 と 1 を含むかどうかに応じて <InlineMath math="\emptyset" />、<InlineMath math="A" />、<InlineMath math="A^c" />、<InlineMath math="\Omega" /> のいずれかであり、すべて <InlineMath math="\mathcal{F}" /> に属する。</p>
                <p>(3) 同じ <InlineMath math="\Omega" /> に粗い <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{F}' = \{\emptyset, \{1,3,5\}, \{2,4,6\}, \Omega\}" />（偶奇しかわからない）を与えると、<InlineMath math="X(\omega) = \omega" /> は確率変数でない。<InlineMath math="X^{-1}(\{1\}) = \{1\}" /> が <InlineMath math="\mathcal{F}'" /> に属さないからである。一方、偶数なら 1、奇数なら 0 をとる関数は <InlineMath math="\mathcal{F}'" /> に関して確率変数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義はすべてのボレル集合について条件を課していますが、実際には半直線について確かめれば十分です。これは Theorem 1.2-1 の応用です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (確率変数の判定条件)">
                <p>関数 <InlineMath math="X : \Omega \to \mathbb{R}" /> が確率変数であるための必要十分条件は、すべての <InlineMath math="x \in \mathbb{R}" /> について <InlineMath math="\{X \le x\} = X^{-1}((-\infty, x]) \in \mathcal{F}" /> となることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は、<InlineMath math="(-\infty, x]" /> がボレル集合であることから明らかである。十分性を示す。</p>
                <BlockMath math="\mathcal{D} = \{B \in \mathcal{B}(\mathbb{R}) : X^{-1}(B) \in \mathcal{F}\}" />
                <p>とおく。逆像は集合演算を保つ。すなわち <InlineMath math="X^{-1}(B^c) = X^{-1}(B)^c" />、<InlineMath math="\displaystyle X^{-1}(\bigcup_n B_n) = \bigcup_n X^{-1}(B_n)" /> である。<InlineMath math="\mathcal{F}" /> は補集合と可算和で閉じ、<InlineMath math="X^{-1}(\mathbb{R}) = \Omega \in \mathcal{F}" /> なので、<InlineMath math="\mathcal{D}" /> は <InlineMath math="\sigma" />-加法族である。仮定より <InlineMath math="\mathcal{D}" /> はすべての半直線 <InlineMath math="(-\infty, x]" /> を含む。Theorem 1.2-1 より、半直線を含む <InlineMath math="\sigma" />-加法族は <InlineMath math="\mathcal{B}(\mathbb{R})" /> を含むので、<InlineMath math="\mathcal{D} = \mathcal{B}(\mathbb{R})" /> である。すなわち <InlineMath math="X" /> は確率変数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                判定条件を、簡単な確率変数で実際に確かめてみます。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (表の回数)">
                <p>コインを 2 回投げる。<InlineMath math="\Omega = \{HH, HT, TH, TT\}" /> とし、<InlineMath math="X" /> を表の回数とする。<InlineMath math="\{X \le x\}" /> は</p>
                <BlockMath math="\{X \le x\} = \begin{cases} \emptyset & (x < 0) \\ \{TT\} & (0 \le x < 1) \\ \{TT, HT, TH\} & (1 \le x < 2) \\ \Omega & (x \ge 2) \end{cases}" />
                <p>である。<InlineMath math="\mathcal{F} = 2^\Omega" /> ならこれらはすべて事象なので、<InlineMath math="X" /> は確率変数である。<InlineMath math="\mathcal{F}" /> が <InlineMath math="\{TT\}" /> と <InlineMath math="\{HH\}" /> を含む <InlineMath math="\sigma" />-加法族でありさえすれば、同じ結論が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここで、以後よく使う記法を確認しておきます。
            </p>

            <ContentBox type="remark" title="確率変数に関する記法">
                <p>事象 <InlineMath math="X^{-1}(B)" /> を <InlineMath math="\{X \in B\}" /> と書き、その確率を <InlineMath math="P(X \in B)" /> と書きます。同様に <InlineMath math="P(X \le x)" />、<InlineMath math="P(a < X < b)" />、<InlineMath math="P(X = Y)" /> などと書きます。可測性は、これらの確率が意味をもつための条件です。「確率変数」という名前に反して、<InlineMath math="X" /> 自体は変数ではなく関数であり、偶然性はすべて <InlineMath math="\omega" /> の選ばれ方に押し込まれています。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率変数の演算</h2>

            <p className="leading-relaxed">
                確率変数から作った量（和、積、2 乗、最大値など）も確率変数であってほしいはずです。まず、ボレル可測関数との合成を考えます。関数 <InlineMath math="g : \mathbb{R}^n \to \mathbb{R}" /> は、すべてのボレル集合の逆像がボレル集合であるとき<b>ボレル可測</b>であるといいます。連続関数は開集合の逆像が開集合なので、ボレル可測です（3-3 測度論 の Proposition 2.2-2 の議論）。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (合成・和・積)">
                <p><InlineMath math="X, Y" /> を確率変数とする。</p>
                <p>(1) <InlineMath math="g : \mathbb{R} \to \mathbb{R}" /> がボレル可測なら <InlineMath math="g(X)" /> は確率変数である。とくに連続関数 <InlineMath math="g" /> に対して <InlineMath math="g(X)" /> は確率変数である。</p>
                <p>(2) <InlineMath math="X + Y" />、<InlineMath math="XY" />、<InlineMath math="\max(X, Y)" />、<InlineMath math="\min(X, Y)" /> は確率変数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ボレル集合 <InlineMath math="B" /> に対して <InlineMath math="g^{-1}(B)" /> はボレル集合なので、<InlineMath math="(g \circ X)^{-1}(B) = X^{-1}(g^{-1}(B)) \in \mathcal{F}" /> である。</p>
                <p>(2) 和：<InlineMath math="X(\omega) + Y(\omega) < x" /> は <InlineMath math="X(\omega) < q < x - Y(\omega)" /> となる有理数 <InlineMath math="q" /> が存在することと同値である（有理数の稠密性）。よって</p>
                <BlockMath math="\{X + Y < x\} = \bigcup_{q \in \mathbb{Q}} \big(\{X < q\} \cap \{Y < x - q\}\big)" />
                <p>は可算和として事象である。ここで <InlineMath math="\displaystyle \{X < q\} = \bigcup_n \{X \le q - 1/n\} \in \mathcal{F}" /> を使った。さらに <InlineMath math="\displaystyle \{X + Y \le x\} = \bigcap_n \{X + Y < x + 1/n\}" /> なので、Proposition 2.1-1 から <InlineMath math="X + Y" /> は確率変数である。</p>
                <p>積：<InlineMath math="g(t) = t^2" /> は連続なので (1) より <InlineMath math="(X + Y)^2" /> と <InlineMath math="(X - Y)^2" /> は確率変数である（<InlineMath math="-Y" /> は <InlineMath math="g(t) = -t" /> との合成）。定数倍も (1) で扱えるので、和の結果から</p>
                <BlockMath math="XY = \frac{1}{4}\big((X + Y)^2 - (X - Y)^2\big)" />
                <p>は確率変数である。</p>
                <p>最大と最小：<InlineMath math="\{\max(X, Y) \le x\} = \{X \le x\} \cap \{Y \le x\}" />、<InlineMath math="\{\min(X, Y) \le x\} = \{X \le x\} \cup \{Y \le x\}" /> はともに事象である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                極限定理を扱うには、確率変数の列の極限も確率変数であることが必要です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-3 (極限操作)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を確率変数とする。各 <InlineMath math="\omega" /> で <InlineMath math="\displaystyle \sup_n X_n(\omega)" /> が有限なら <InlineMath math="\displaystyle \sup_n X_n" /> は確率変数であり、<InlineMath math="\displaystyle \inf_n X_n" /> についても同様である。各 <InlineMath math="\omega" /> で上極限・下極限が有限なら <InlineMath math="\displaystyle \limsup_n X_n" />、<InlineMath math="\displaystyle \liminf_n X_n" /> も確率変数であり、とくに各点で極限 <InlineMath math="\displaystyle \lim_n X_n" /> が存在すれば、それも確率変数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \sup_n X_n(\omega) \le x" /> はすべての <InlineMath math="n" /> で <InlineMath math="X_n(\omega) \le x" /> となることと同値なので</p>
                <BlockMath math="\Big\{\sup_n X_n \le x\Big\} = \bigcap_{n=1}^\infty \{X_n \le x\} \in \mathcal{F}" />
                <p>であり、Proposition 2.1-1 より <InlineMath math="\displaystyle \sup_n X_n" /> は確率変数である。<InlineMath math="\displaystyle \inf_n X_n = -\sup_n(-X_n)" /> も確率変数である。上極限は <InlineMath math="\displaystyle \limsup_n X_n = \inf_n \sup_{k \ge n} X_k" /> と書ける。<InlineMath math="\displaystyle Y_n = \sup_{k \ge n} X_k" /> は <InlineMath math="n" /> について非増加で、その極限が有限な上極限なので、ある <InlineMath math="N" /> で <InlineMath math="Y_N" /> は有限である。<InlineMath math="n < N" /> では <InlineMath math="Y_n = \max(X_n, \ldots, X_{N-1}, Y_N)" /> も有限である。よって各 <InlineMath math="Y_n" /> は確率変数であり、その下限も確率変数である。下極限も同様である。極限が存在するときは、それが上極限に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="Y_n" /> が有限であることを仮定に含めているのは、ここでは確率変数を実数値に限っているからです。値 <InlineMath math="\pm\infty" /> を許す拡張実数値の確率変数を考えれば、この仮定は外せます。これらの命題を使うと、よく使う量が確率変数であることがすぐにわかります。
            </p>

            <ContentBox type="example" title="Example 2.1-3 (派生する確率変数)">
                <p>(1) 確率変数 <InlineMath math="X" /> の<b>正の部分</b> <InlineMath math="X^+ = \max(X, 0)" />、<b>負の部分</b> <InlineMath math="X^- = \max(-X, 0)" />、絶対値 <InlineMath math="|X| = X^+ + X^-" /> は、Proposition 2.1-2 より確率変数である。これらは §3.1 で期待値を定義するときに使う。</p>
                <p>(2) コインを無限回投げ、<InlineMath math="\xi_k" /> を <InlineMath math="k" /> 回目に表なら 1、裏なら 0 をとる確率変数とする。初めて表が出る回数 <InlineMath math="T" /> は、表が一度も出ない <InlineMath math="\omega" /> で <InlineMath math="T = \infty" /> となりうるが、その確率は 0 である（Example 1.3-7）。<InlineMath math="T" /> が有限の範囲では</p>
                <BlockMath math="\{T \le n\} = \bigcup_{k=1}^n \{\xi_k = 1\}" />
                <p>が事象なので、<InlineMath math="T = \infty" /> の零集合上で <InlineMath math="T = 0" /> と定め直せば <InlineMath math="T" /> は確率変数である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分布と生成される <InlineMath math="\sigma" />-加法族</h2>

            <p className="leading-relaxed">
                確率の計算で必要になるのは、多くの場合、確率変数 <InlineMath math="X" /> の各値がどれくらいの確率でとられるか、という情報だけです。これを <InlineMath math="\mathbb{R}" /> 上の測度としてまとめたものが分布です。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (確率変数の分布)">
                <p>確率変数 <InlineMath math="X" /> に対して、<InlineMath math="B \in \mathcal{B}(\mathbb{R})" /> の関数</p>
                <BlockMath math="P_X(B) = P(X \in B) = P(X^{-1}(B))" />
                <p>を <InlineMath math="X" /> の<b>分布（distribution、法則 law）</b>という。<InlineMath math="P_X" /> は <InlineMath math="P \circ X^{-1}" /> とも書き、像測度とも呼ばれる。<InlineMath math="X" /> と <InlineMath math="Y" /> の分布が等しいことを <InlineMath math="X \overset{d}{=} Y" /> と書く。また、点 <InlineMath math="a \in \mathbb{R}" /> に対して、<InlineMath math="a \in B" /> なら 1、そうでなければ 0 とおく測度 <InlineMath math="\delta_a" /> を<b>ディラック測度（点質量）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (サイコロの目の分布)">
                <p>公正なサイコロの目 <InlineMath math="X(\omega) = \omega" /> の分布は、ボレル集合 <InlineMath math="B" /> に対して <InlineMath math="P_X(B) = |B \cap \{1, \ldots, 6\}|/6" /> であり、ディラック測度で書けば</p>
                <BlockMath math="P_X = \frac{1}{6}\sum_{k=1}^6 \delta_k" />
                <p>である。一方、<InlineMath math="Y = 7 - X" />（裏側の面の目）は <InlineMath math="X" /> と異なる関数だが、<InlineMath math="P(Y = k) = P(X = 7 - k) = 1/6" /> なので同じ分布をもつ。分布は確率変数を決めないことに注意する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                分布 <InlineMath math="P_X" /> は確率空間 <InlineMath math="\Omega" /> を忘れて、<InlineMath math="\mathbb{R}" /> の上だけで確率を扱うための道具です。それが確率測度であることを確かめておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-4 (分布は確率測度)">
                <p>確率変数 <InlineMath math="X" /> の分布 <InlineMath math="P_X" /> は可測空間 <InlineMath math="(\mathbb{R}, \mathcal{B}(\mathbb{R}))" /> 上の確率測度である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> が確率変数なので <InlineMath math="P_X(B)" /> はすべてのボレル集合で定義され、値は <InlineMath math="[0,1]" /> にある。<InlineMath math="P_X(\mathbb{R}) = P(\Omega) = 1" /> である。<InlineMath math="B_1, B_2, \ldots" /> が互いに素なボレル集合なら、逆像 <InlineMath math="X^{-1}(B_n)" /> も互いに素で、<InlineMath math="\displaystyle X^{-1}(\bigcup_n B_n) = \bigcup_n X^{-1}(B_n)" /> である。<InlineMath math="P" /> の <InlineMath math="\sigma" />-加法性より</p>
                <BlockMath math="P_X\Big(\bigcup_n B_n\Big) = \sum_n P(X^{-1}(B_n)) = \sum_n P_X(B_n)" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                分布が「<InlineMath math="X" /> の値の確率」の情報だとすれば、次に定める <InlineMath math="\sigma(X)" /> は「<InlineMath math="X" /> の値を観測するとわかる事象」の全体です。
            </p>

            <ContentBox type="definition" title={<span>Definition 2.1-3 (確率変数が生成する <InlineMath math="\sigma" />-加法族)</span>}>
                <p>確率変数 <InlineMath math="X" /> に対して</p>
                <BlockMath math="\sigma(X) = \{X^{-1}(B) : B \in \mathcal{B}(\mathbb{R})\}" />
                <p>を <InlineMath math="X" /> が<b>生成する <InlineMath math="\sigma" />-加法族</b>という。Proposition 2.1-1 の証明と同じく、逆像が集合演算を保つので <InlineMath math="\sigma(X)" /> は <InlineMath math="\sigma" />-加法族であり、<InlineMath math="X" /> を可測にする最小の <InlineMath math="\sigma" />-加法族である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.1-5 (<InlineMath math="\sigma(X)" /> の計算)</span>}>
                <p>(1) 指示関数 <InlineMath math="1_A" /> では、Example 2.1-1 (2) の計算から <InlineMath math="\sigma(1_A) = \{\emptyset, A, A^c, \Omega\}" /> である。</p>
                <p>(2) サイコロの目 <InlineMath math="X" /> に対して、偶数なら 1、奇数なら 0 とする <InlineMath math="Y = 1_{\{2,4,6\}}(X)" /> を考える。(1) より</p>
                <BlockMath math="\sigma(Y) = \{\emptyset, \{1,3,5\}, \{2,4,6\}, \Omega\}" />
                <p>であり、これは Example 2.1-1 (3) の <InlineMath math="\mathcal{F}'" /> に等しい。一方 <InlineMath math="\sigma(X) = 2^\Omega" /> である。<InlineMath math="Y" /> は <InlineMath math="X" /> の関数なので <InlineMath math="\sigma(Y) \subset \sigma(X)" /> となっている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例が示すように、<InlineMath math="\sigma" />-加法族の大小は情報の多少を表しています。
            </p>

            <ContentBox type="remark" title={<span>情報としての <InlineMath math="\sigma" />-加法族</span>}>
                <p><InlineMath math="\sigma(X)" /> の事象は、<InlineMath math="X" /> の値さえ観測すれば起こったかどうかが判定できる事象です。サイコロの偶奇 <InlineMath math="Y" /> だけを観測しても「1 の目が出た」かどうかはわからないので、<InlineMath math="\{1\} \notin \sigma(Y)" /> です。この「情報としての <InlineMath math="\sigma" />-加法族」という見方は、Chapter 4 の独立性（情報が互いに無関係であること）と Chapter 5 の条件付き期待値（与えられた情報のもとでの平均）の中心にあります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「確率変数の定義」を学びました。大切な点を次に整理します。続く §2.2 では「分布関数の定義と性質」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率変数はボレル集合の逆像が事象になる関数であり、<InlineMath math="\{X \le x\}" /> が事象であることを確かめれば十分である。</li>
                    <li>ボレル可測関数との合成、和、積、最大・最小、列の上限・下限・極限は確率変数になる。</li>
                    <li>分布 <InlineMath math="P_X(B) = P(X \in B)" /> は <InlineMath math="\mathbb{R}" /> 上の確率測度である。</li>
                    <li><InlineMath math="\sigma(X)" /> は <InlineMath math="X" /> の観測からわかる事象の全体を表す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
