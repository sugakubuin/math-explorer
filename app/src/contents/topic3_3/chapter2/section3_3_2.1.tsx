import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MeasurableFunctionBasics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第1章では、集合に「大きさ」を与える測度を作りました。積分を定義するには、次に「どんな関数なら積分できるか」を決める必要があります。ルベーグ積分では、関数の値域を細かく分け、「関数の値が一定の範囲にある点の集合」の測度を測ります。そのためには、そうした集合が可測でなければなりません。この条件を満たす関数が可測関数です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可測関数の定義</h2>

            <p className="leading-relaxed">
                関数 <InlineMath math="f" /> が値 <InlineMath math="a" /> より大きくなる点の集合を <InlineMath math="\{f > a\} = \{x \in X \mid f(x) > a\}" /> と略記します。<InlineMath math="\{f \ge a\}" />、<InlineMath math="\{f = a\}" /> なども同様です。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (可測関数)">
                <p><InlineMath math="(X, \mathcal{A})" /> を可測空間とする。関数 <InlineMath math="f: X \to \mathbb{R}" /> が、すべての <InlineMath math="a \in \mathbb{R}" /> について</p>
                <BlockMath math="\{f > a\} \in \mathcal{A}" />
                <p>を満たすとき、<InlineMath math="f" /> を <InlineMath math="\mathcal{A}" />-<b>可測関数（measurable function）</b>、あるいは単に可測関数という。</p>
                <p><InlineMath math="X = \mathbb{R}" /> のとき、<InlineMath math="\mathcal{A} = \mathcal{L}" /> に関して可測な関数を<b>ルベーグ可測関数</b>、<InlineMath math="\mathcal{A} = \mathcal{B}(\mathbb{R})" /> に関して可測な関数を<b>ボレル可測関数</b>という。<InlineMath math="\mathcal{B}(\mathbb{R}) \subset \mathcal{L}" /> なので、ボレル可測関数はルベーグ可測関数である。<InlineMath math="E \in \mathcal{L}" /> 上の関数についても、<InlineMath math="\{x \in E \mid f(x) > a\} \in \mathcal{L}" /> によって同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (特性関数の可測性)">
                <p>集合 <InlineMath math="A \subset X" /> に対して、<InlineMath math="x \in A" /> のとき <InlineMath math="1" />、<InlineMath math="x \notin A" /> のとき <InlineMath math="0" /> をとる関数を <InlineMath math="A" /> の<b>特性関数（指示関数、characteristic function、indicator function）</b>といい、<InlineMath math="\mathbf{1}_A" /> または <InlineMath math="\chi_A" /> と書く。</p>
                <BlockMath math="\{\mathbf{1}_A > a\} = \begin{cases} X & (a < 0) \\ A & (0 \le a < 1) \\ \emptyset & (a \ge 1) \end{cases}" />
                <p>であるから、<InlineMath math="\mathbf{1}_A" /> が可測であることと <InlineMath math="A \in \mathcal{A}" /> であることは同値である。たとえば <InlineMath math="\mathbf{1}_{\mathbb{Q}}" /> はボレル可測であり、ヴィタリ集合 <InlineMath math="V" />（Theorem 1.5-1）の特性関数 <InlineMath math="\mathbf{1}_V" /> はルベーグ可測でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義では <InlineMath math="\{f > a\}" /> を使いましたが、不等号の種類はどれを選んでも同じ概念になります。さらに、ボレル集合の逆像はすべて可測になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (可測性の同値条件)">
                <p><InlineMath math="(X, \mathcal{A})" /> を可測空間、<InlineMath math="f: X \to \mathbb{R}" /> とする。次の5条件は同値である。</p>
                <p>(1) すべての <InlineMath math="a \in \mathbb{R}" /> について <InlineMath math="\{f > a\} \in \mathcal{A}" /></p>
                <p>(2) すべての <InlineMath math="a \in \mathbb{R}" /> について <InlineMath math="\{f \ge a\} \in \mathcal{A}" /></p>
                <p>(3) すべての <InlineMath math="a \in \mathbb{R}" /> について <InlineMath math="\{f < a\} \in \mathcal{A}" /></p>
                <p>(4) すべての <InlineMath math="a \in \mathbb{R}" /> について <InlineMath math="\{f \le a\} \in \mathcal{A}" /></p>
                <p>(5) すべての <InlineMath math="B \in \mathcal{B}(\mathbb{R})" /> について <InlineMath math="f^{-1}(B) \in \mathcal{A}" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：<InlineMath math="\displaystyle \{f \ge a\} = \bigcap_{n=1}^\infty \{f > a - 1/n\}" /> であり、<InlineMath math="\sigma" />-加法族は可算個の共通部分で閉じている（Proposition 1.1-1）。</p>
                <p>(2) から (3)：<InlineMath math="\{f < a\} = \{f \ge a\}^c" /> である。</p>
                <p>(3) から (4)：<InlineMath math="\displaystyle \{f \le a\} = \bigcap_{n=1}^\infty \{f < a + 1/n\}" /> である。</p>
                <p>(4) から (1)：<InlineMath math="\{f > a\} = \{f \le a\}^c" /> である。</p>
                <p>(5) から (1)：<InlineMath math="(a, \infty)" /> はボレル集合である。</p>
                <p>(1) から (5)：<InlineMath math="\mathcal{S} = \{B \subset \mathbb{R} \mid f^{-1}(B) \in \mathcal{A}\}" /> とおく。逆像は補集合と和集合を保つので</p>
                <BlockMath math="\begin{aligned} f^{-1}(B^c) &= f^{-1}(B)^c, \\ f^{-1}\Bigl(\bigcup_n B_n\Bigr) &= \bigcup_n f^{-1}(B_n) \end{aligned}" />
                <p>であり、<InlineMath math="f^{-1}(\mathbb{R}) = X" /> である。よって <InlineMath math="\mathcal{S}" /> は <InlineMath math="\mathbb{R}" /> 上の <InlineMath math="\sigma" />-加法族である。(1) より <InlineMath math="\mathcal{S}" /> は半直線 <InlineMath math="(a, \infty)" /> をすべて含むので、Proposition 1.1-3 (3) より <InlineMath math="\mathcal{B}(\mathbb{R}) \subset \mathcal{S}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この同値条件を使うと、身近な関数の可測性がすぐにわかります。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (連続関数と単調関数)">
                <p>(1) <InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> が連続ならば、<InlineMath math="\{f > a\} = f^{-1}((a, \infty))" /> は開集合の逆像なので開集合であり、ボレル集合である。よって連続関数はボレル可測である。</p>
                <p>(2) <InlineMath math="f" /> が単調増加ならば、<InlineMath math="x \in \{f > a\}" />、<InlineMath math="y > x" /> のとき <InlineMath math="f(y) \ge f(x) > a" /> なので、<InlineMath math="\{f > a\}" /> は「ある点より右」をすべて含む集合、すなわち <InlineMath math="\emptyset" />、<InlineMath math="\mathbb{R}" />、<InlineMath math="(c, \infty)" />、<InlineMath math="[c, \infty)" /> のいずれかである。よって単調増加関数はボレル可測である。たとえば床関数 <InlineMath math="\lfloor x \rfloor" /> は不連続点を無数にもつが、ボレル可測である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡張実数値関数と可測写像</h2>

            <p className="leading-relaxed">
                関数列の上限や極限は、値が <InlineMath math="\infty" /> になることがあります。また、非負値関数の積分は値 <InlineMath math="\infty" /> も許して定義します。そこで、<InlineMath math="\pm\infty" /> も値にとる関数を扱えるようにしておきます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (拡張実数値可測関数)">
                <p><InlineMath math="\overline{\mathbb{R}} = [-\infty, \infty] = \mathbb{R} \cup \{-\infty, \infty\}" /> を<b>拡張実数（補完数直線、extended real line）</b>という。可測空間 <InlineMath math="(X, \mathcal{A})" /> 上の関数 <InlineMath math="f: X \to \overline{\mathbb{R}}" /> が、すべての <InlineMath math="a \in \mathbb{R}" /> について</p>
                <BlockMath math="\{f > a\} \in \mathcal{A}" />
                <p>を満たすとき、<InlineMath math="f" /> を<b>拡張実数値可測関数</b>という。このとき Proposition 2.1-1 の (1)〜(4) の同値性は同じ証明で成り立ち、</p>
                <BlockMath math="\begin{aligned} \{f = \infty\} &= \bigcap_{n=1}^\infty \{f > n\}, \\ \{f = -\infty\} &= \bigcap_{n=1}^\infty \{f < -n\} \end{aligned}" />
                <p>も可測である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (拡張実数値関数)">
                <p><InlineMath math="\mathbb{R}" /> 上の関数 <InlineMath math="f" /> を、<InlineMath math="x \neq 0" /> のとき <InlineMath math="f(x) = 1/x" />、<InlineMath math="f(0) = \infty" /> と定める。<InlineMath math="\{f > a\}" /> を計算すると</p>
                <BlockMath math="\{f > a\} = \begin{cases} [0, 1/a) & (a > 0) \\ [0, \infty) & (a = 0) \\ (-\infty, 1/a) \cup [0, \infty) & (a < 0) \end{cases}" />
                <p>であり、いずれもボレル集合である。よって <InlineMath math="f" /> は拡張実数値ボレル可測関数であり、<InlineMath math="\{f = \infty\} = \{0\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                可測関数の考え方は、一般の可測空間の間の写像にも広げられます。可測写像を使うと、ある空間の測度を別の空間へ「運ぶ」ことができます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-3 (可測写像と像測度)">
                <p><InlineMath math="(X, \mathcal{A})" />、<InlineMath math="(Y, \mathcal{B})" /> を可測空間とする。写像 <InlineMath math="T: X \to Y" /> が、すべての <InlineMath math="B \in \mathcal{B}" /> について</p>
                <BlockMath math="T^{-1}(B) \in \mathcal{A}" />
                <p>を満たすとき、<InlineMath math="T" /> を<b>可測写像（measurable map）</b>という。Proposition 2.1-1 より、実数値関数 <InlineMath math="f" /> が可測関数であることは、<InlineMath math="f: (X, \mathcal{A}) \to (\mathbb{R}, \mathcal{B}(\mathbb{R}))" /> が可測写像であることと同値である。</p>
                <p><InlineMath math="\mu" /> を <InlineMath math="(X, \mathcal{A})" /> 上の測度とするとき、</p>
                <BlockMath math="T_*\mu(B) = \mu(T^{-1}(B)) \quad (B \in \mathcal{B})" />
                <p>で定まる <InlineMath math="(Y, \mathcal{B})" /> 上の測度 <InlineMath math="T_*\mu = \mu \circ T^{-1}" /> を、<InlineMath math="T" /> による <InlineMath math="\mu" /> の<b>像測度（押し出し、pushforward measure）</b>という。<InlineMath math="T^{-1}" /> は互いに素な集合を互いに素な集合に移し、可算和を保つので、<InlineMath math="T_*\mu" /> は可算加法的であり、<InlineMath math="T_*\mu(\emptyset) = \mu(\emptyset) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (像測度の計算)">
                <p>(1) <InlineMath math="T: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="T(x) = 2x" /> は連続なのでボレル可測写像である。<InlineMath math="T^{-1}(B) = \frac{1}{2}B" /> なので、Proposition 1.4-2 より</p>
                <BlockMath math="T_*\lambda(B) = \lambda\Bigl(\frac{1}{2}B\Bigr) = \frac{1}{2}\lambda(B)" />
                <p>である。すなわち <InlineMath math="T_*\lambda = \lambda / 2" /> である。区間を2倍に引き伸ばすので、像の側では単位長さあたりの重みが半分になる。</p>
                <p>(2) <InlineMath math="\mu" /> を <InlineMath math="[0, 1]" /> 上に制限したルベーグ測度とし、<InlineMath math="T(x) = x^2" /> とする。<InlineMath math="0 \le b \le 1" /> について <InlineMath math="T^{-1}([0, b]) = [0, \sqrt{b}]" /> なので</p>
                <BlockMath math="T_*\mu([0, b]) = \sqrt{b}" />
                <p>である。たとえば <InlineMath math="T_*\mu([0, 1/4]) = 1/2" /> であり、像測度は <InlineMath math="0" /> の近くに重みが集中する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                可測関数と像測度は、確率論の基本的な概念そのものです。
            </p>

            <ContentBox type="remark" title="確率変数との関係">
                <p>確率空間 <InlineMath math="(\Omega, \mathcal{F}, P)" /> 上の可測関数 <InlineMath math="X: \Omega \to \mathbb{R}" /> を、確率論では<b>確率変数（random variable）</b>と呼びます。可測性の条件は「<InlineMath math="X \le a" /> となる確率 <InlineMath math="P(X \le a)" />」が意味をもつための条件です。像測度 <InlineMath math="X_*P" /> は <InlineMath math="\mathbb{R}" /> 上の確率測度で、<InlineMath math="X" /> の<b>分布（distribution）</b>と呼ばれます。分布関数 <InlineMath math="F(a) = X_*P((-\infty, a])" /> は Theorem 1.2-2 により分布を一意に決定します（確率論）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「可測関数の定義と例」を学びました。大切な点を次に整理します。続く §2.2 では「可測関数の性質と演算」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての <InlineMath math="a" /> について <InlineMath math="\{f > a\}" /> が可測である関数を可測関数という。不等号の向きや等号の有無を変えても同じ概念であり、ボレル集合の逆像はすべて可測になる。</li>
                    <li>特性関数 <InlineMath math="\mathbf{1}_A" /> の可測性は <InlineMath math="A" /> の可測性と同値である。連続関数と単調関数はボレル可測である。</li>
                    <li><InlineMath math="\pm\infty" /> を値にとる拡張実数値可測関数も、同じ条件で定義する。</li>
                    <li>可測写像 <InlineMath math="T" /> は、測度 <InlineMath math="\mu" /> を像測度 <InlineMath math="T_*\mu = \mu \circ T^{-1}" /> に運ぶ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
