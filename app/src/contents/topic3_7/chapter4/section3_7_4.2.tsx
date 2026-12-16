import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IndependenceOfRandomVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §4.1 では事象の独立性を定義しました。確率変数 <InlineMath math="X" /> がもつ情報は、<InlineMath math="X" /> によって決まる事象の全体、すなわち <InlineMath math="\sigma(X)" />（Definition 2.1-3）にまとめられています。そこで、確率変数の独立性を <InlineMath math="\sigma" />-加法族の独立性として定義します。定義どおりにすべてのボレル集合を確かめるのは大変なので、半直線だけで判定できること、さらに確率質量関数や密度の積への分解で判定できることを示します。最後に、独立同分布列という、大数の法則と中心極限定理の舞台を用意します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\sigma" />-加法族と確率変数の独立性</h2>

            <p className="leading-relaxed">
                事象 <InlineMath math="A" /> の情報は <InlineMath math="\sigma" />-加法族 <InlineMath math="\{\emptyset, A, A^c, \Omega\}" /> で表せます。Proposition 4.1-1 により、2 つの事象が独立であることは、これらの <InlineMath math="\sigma" />-加法族から 1 つずつ選んだ事象がすべて独立であることと同じです。この見方を一般化します。
            </p>

            <ContentBox type="definition" title={<span>Definition 4.2-1 (<InlineMath math="\sigma" />-加法族と確率変数の独立性)</span>}>
                <p>(1) <InlineMath math="\mathcal{F}" /> に含まれる <InlineMath math="\sigma" />-加法族の族 <InlineMath math="\{\mathcal{G}_i\}_{i \in I}" /> が<b>独立</b>であるとは、相異なる有限個の添字 <InlineMath math="i_1, \ldots, i_k" /> と、<InlineMath math="A_{i_j} \in \mathcal{G}_{i_j}" /> をどのように選んでも</p>
                <BlockMath math="P(A_{i_1} \cap \cdots \cap A_{i_k}) = P(A_{i_1}) \cdots P(A_{i_k})" />
                <p>が成り立つことをいう。</p>
                <p>(2) 確率変数の族 <InlineMath math="\{X_i\}_{i \in I}" /> が<b>独立</b>であるとは、<InlineMath math="\{\sigma(X_i)\}_{i \in I}" /> が独立であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (指示関数とサイコロ)">
                <p>(1) 事象 <InlineMath math="A" /> の指示関数について <InlineMath math="\sigma(1_A) = \{\emptyset, A, A^c, \Omega\}" /> である。<InlineMath math="\emptyset" /> と <InlineMath math="\Omega" /> は任意の事象と積の公式を満たすので、Proposition 4.1-1 より、<InlineMath math="1_A" /> と <InlineMath math="1_B" /> が独立であることは、<InlineMath math="A" /> と <InlineMath math="B" /> が独立であることと同値である。</p>
                <p>(2) 公正なサイコロを 2 回投げる。<InlineMath math="\Omega = \{1, \ldots, 6\}^2" /> 上の一様な確率で、<InlineMath math="X_1(\omega) = \omega_1" />、<InlineMath math="X_2(\omega) = \omega_2" /> とする。ボレル集合 <InlineMath math="B_1, B_2" /> について <InlineMath math="m_j = |B_j \cap \{1, \ldots, 6\}|" /> とおくと</p>
                <BlockMath math="P(X_1 \in B_1, X_2 \in B_2) = \frac{m_1 m_2}{36} = \frac{m_1}{6} \cdot \frac{m_2}{6}" />
                <p>であり、右辺は <InlineMath math="P(X_1 \in B_1)P(X_2 \in B_2)" /> である。<InlineMath math="\sigma(X_j)" /> の元はすべて <InlineMath math="X_j^{-1}(B_j)" /> の形なので、<InlineMath math="X_1" /> と <InlineMath math="X_2" /> は独立である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\sigma(X_i)" /> の元は <InlineMath math="\{X_i \in B\}" /> の形なので、定義は値域のボレル集合の言葉で書き直せます。有限個の場合は、部分族を考える代わりに <InlineMath math="n" /> 個すべての積の公式だけを確かめればよいことがわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (ボレル集合による言い換え)">
                <p>確率変数 <InlineMath math="X_1, \ldots, X_n" /> が独立であるための必要十分条件は、すべてのボレル集合 <InlineMath math="B_1, \ldots, B_n" /> について</p>
                <BlockMath math="P(X_1 \in B_1, \ldots, X_n \in B_n) = \prod_{i=1}^n P(X_i \in B_i)" />
                <p>が成り立つことである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：<InlineMath math="\{X_i \in B_i\} \in \sigma(X_i)" /> なので、定義で <InlineMath math="n" /> 個すべての添字を選べばよい。</p>
                <p>十分性：<InlineMath math="\sigma(X_i)" /> の元は <InlineMath math="\{X_i \in B_i\}" /> の形である。相異なる添字 <InlineMath math="i_1, \ldots, i_k" /> と <InlineMath math="B_{i_1}, \ldots, B_{i_k}" /> が与えられたとき、選ばれなかった添字 <InlineMath math="i" /> には <InlineMath math="B_i = \mathbb{R}" /> とおく。<InlineMath math="\{X_i \in \mathbb{R}\} = \Omega" /> で <InlineMath math="P(X_i \in \mathbb{R}) = 1" /> なので、仮定の式は</p>
                <BlockMath math="P(X_{i_1} \in B_{i_1}, \ldots, X_{i_k} \in B_{i_k}) = \prod_{j=1}^k P(X_{i_j} \in B_{i_j})" />
                <p>となる。これは定義の条件そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定義が直感と合っていることを、条件付き確率で確かめておきます。
            </p>

            <ContentBox type="remark" title="一方の値を知っても他方の分布は変わらない">
                <p><InlineMath math="X" /> と <InlineMath math="Y" /> が独立で <InlineMath math="P(Y \in B) > 0" /> なら、すべてのボレル集合 <InlineMath math="A" /> について <InlineMath math="P(X \in A \mid Y \in B) = P(X \in A)" /> です。つまり <InlineMath math="Y" /> についてどんな情報を得ても、<InlineMath math="X" /> の分布は変わりません。逆に、これがすべての <InlineMath math="A, B" /> について成り立てば独立です。独立性は「一方の値を知っても他方の分布が変わらない」ことを、ゼロ確率の場合も含めて対称な形で定式化したものです。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">独立性の判定</h2>

            <p className="leading-relaxed">
                Proposition 4.2-1 の条件はすべてのボレル集合について確かめる必要があり、実用的ではありません。次の定理は、共通部分で閉じた生成系で積の公式を確かめれば十分であることを述べます。証明には、測度論のディンキンの <InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理（3-3 測度論 の Theorem 1.1-1）を使います。これは、<InlineMath math="\pi" />-系 <InlineMath math="\mathcal{C}" />（共通部分で閉じた族）を含む <InlineMath math="\lambda" />-系（ディンキン族）は <InlineMath math="\sigma(\mathcal{C})" /> を含む、という主張です。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 4.2-1 (<InlineMath math="\pi" />-系による判定)</span>}>
                <p><InlineMath math="\mathcal{C}_1, \ldots, \mathcal{C}_n \subset \mathcal{F}" /> はそれぞれ共通部分で閉じた族（<InlineMath math="\pi" />-系）で、<InlineMath math="\Omega \in \mathcal{C}_i" /> とする。任意の <InlineMath math="A_i \in \mathcal{C}_i" /> について</p>
                <BlockMath math="P(A_1 \cap \cdots \cap A_n) = P(A_1) \cdots P(A_n)" />
                <p>が成り立つなら、<InlineMath math="\sigma(\mathcal{C}_1), \ldots, \sigma(\mathcal{C}_n)" /> は独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_2 \in \mathcal{C}_2, \ldots, A_n \in \mathcal{C}_n" /> を固定し、<InlineMath math="D = A_2 \cap \cdots \cap A_n" />、<InlineMath math="c = P(A_2) \cdots P(A_n)" /> とおく。仮定で <InlineMath math="A_1 = \Omega" /> とすると <InlineMath math="P(D) = c" /> である。</p>
                <BlockMath math="\mathcal{L} = \{A \in \mathcal{F} : P(A \cap D) = P(A)\,c\}" />
                <p>とおき、これが <InlineMath math="\lambda" />-系であることを示す。</p>
                <p>(a) <InlineMath math="P(\Omega \cap D) = c" /> より <InlineMath math="\Omega \in \mathcal{L}" /> である。</p>
                <p>(b) <InlineMath math="A \in \mathcal{L}" /> なら <InlineMath math="P(A^c \cap D) = P(D) - P(A \cap D) = c - P(A)c = P(A^c)c" /> なので <InlineMath math="A^c \in \mathcal{L}" /> である。</p>
                <p>(c) <InlineMath math="A^{(1)}, A^{(2)}, \ldots \in \mathcal{L}" /> が互いに素なら、<InlineMath math="\sigma" />-加法性より</p>
                <BlockMath math="P\Big(\bigcup_k A^{(k)} \cap D\Big) = \sum_k P(A^{(k)})\,c = P\Big(\bigcup_k A^{(k)}\Big)c" />
                <p>である。</p>
                <p>(a)(b)(c) を満たす族は <InlineMath math="\lambda" />-系である（<InlineMath math="A \subset B" /> なら <InlineMath math="B \setminus A = (B^c \cup A)^c" /> で、<InlineMath math="B^c" /> と <InlineMath math="A" /> は互いに素である）。仮定より <InlineMath math="\mathcal{C}_1 \subset \mathcal{L}" /> なので、<InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理より <InlineMath math="\sigma(\mathcal{C}_1) \subset \mathcal{L}" /> となる。</p>
                <p>こうして、<InlineMath math="\mathcal{C}_1" /> を <InlineMath math="\sigma(\mathcal{C}_1)" /> に取り替えても仮定が成り立つ。<InlineMath math="\sigma(\mathcal{C}_1)" /> も <InlineMath math="\Omega" /> を含む <InlineMath math="\pi" />-系なので、同じ議論を 2 番目の族に適用すると <InlineMath math="\mathcal{C}_2" /> を <InlineMath math="\sigma(\mathcal{C}_2)" /> に取り替えられる。これを <InlineMath math="n" /> 回くり返すと、任意の <InlineMath math="A_i \in \sigma(\mathcal{C}_i)" /> について積の公式が成り立つ。部分族については、選ばれない添字の事象を <InlineMath math="\Omega" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.2-1 により、半直線の全体は <InlineMath math="\mathcal{B}(\mathbb{R})" /> を生成し、共通部分で閉じています。そこで Theorem 4.2-1 を半直線に適用すると、独立性が分布関数の言葉で判定できます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (分布関数による判定)">
                <p>確率変数 <InlineMath math="X_1, \ldots, X_n" /> が独立であるための必要十分条件は、すべての <InlineMath math="x_1, \ldots, x_n \in \mathbb{R}" /> について</p>
                <BlockMath math="P(X_1 \le x_1, \ldots, X_n \le x_n) = \prod_{i=1}^n F_{X_i}(x_i)" />
                <p>が成り立つことである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は Proposition 4.2-1 で <InlineMath math="B_i = (-\infty, x_i]" /> とすればよい。</p>
                <p>十分性を示す。<InlineMath math="\mathcal{C}_i = \{\{X_i \le x\} : x \in \mathbb{R}\} \cup \{\Omega\}" /> とおく。<InlineMath math="\{X_i \le x\} \cap \{X_i \le y\} = \{X_i \le \min(x, y)\}" /> なので <InlineMath math="\mathcal{C}_i" /> は <InlineMath math="\pi" />-系である。一部の <InlineMath math="x_i" /> を <InlineMath math="+\infty" /> に近づけると、確率の連続性（Theorem 1.3-1）により、仮定の式で対応する事象を <InlineMath math="\Omega" /> に取り替えた式が得られる。よって Theorem 4.2-1 の仮定が満たされ、<InlineMath math="\sigma(\mathcal{C}_1), \ldots, \sigma(\mathcal{C}_n)" /> は独立である。</p>
                <p>最後に <InlineMath math="\sigma(\mathcal{C}_i) = \sigma(X_i)" /> を示す。<InlineMath math="\{B \in \mathcal{B}(\mathbb{R}) : X_i^{-1}(B) \in \sigma(\mathcal{C}_i)\}" /> は <InlineMath math="\sigma" />-加法族で、半直線をすべて含むので、Theorem 1.2-1 より <InlineMath math="\mathcal{B}(\mathbb{R})" /> 全体に等しい。よって <InlineMath math="\sigma(X_i) \subset \sigma(\mathcal{C}_i)" /> であり、逆の包含は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な分布では、確率質量関数や密度の形で独立性を判定するのが便利です。
            </p>

            <ContentBox type="corollary" title="Corollary 4.2-2 (確率質量関数・密度による判定)">
                <p>(1) <InlineMath math="X_1, \ldots, X_n" /> が離散型なら、独立であるための必要十分条件は、すべての <InlineMath math="x_1, \ldots, x_n" /> について</p>
                <BlockMath math="P(X_1 = x_1, \ldots, X_n = x_n) = \prod_{i=1}^n P(X_i = x_i)" />
                <p>が成り立つことである。</p>
                <p>(2) 各 <InlineMath math="X_i" /> が密度 <InlineMath math="f_i" /> をもつとする。<InlineMath math="X_1, \ldots, X_n" /> が独立であるための必要十分条件は、<InlineMath math="(X_1, \ldots, X_n)" /> が結合密度 <InlineMath math="f_1(x_1) \cdots f_n(x_n)" /> をもつことである。とくに結合密度 <InlineMath math="f" /> をもつ場合には、<InlineMath math="f(x) = f_1(x_1) \cdots f_n(x_n)" /> がほとんどすべての <InlineMath math="x" /> で成り立つことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 必要性は Proposition 4.2-1 で <InlineMath math="B_i = \{x_i\}" /> とすればよい。十分性：<InlineMath math="X_i" /> の値の可算集合を <InlineMath math="S_i" /> とすると、ボレル集合 <InlineMath math="B_i" /> について</p>
                <BlockMath math="\begin{aligned} P(X_1 \in B_1, \ldots, X_n \in B_n) &= \sum_{x_i \in B_i \cap S_i} \prod_{i=1}^n P(X_i = x_i) \\ &= \prod_{i=1}^n P(X_i \in B_i) \end{aligned}" />
                <p>となる（非負項の和は順序によらず、積に分解できる）。Proposition 4.2-1 より独立である。</p>
                <p className="mt-4">(2) 結合密度 <InlineMath math="g(x) = f_1(x_1) \cdots f_n(x_n)" /> をもつなら、トネリの定理（3-3 測度論 の Theorem 5.3-1）より</p>
                <BlockMath math="\int_{-\infty}^{x_1}\!\!\cdots\int_{-\infty}^{x_n} g\,dy = \prod_{i=1}^n F_{X_i}(x_i)" />
                <p>なので、Corollary 4.2-1 より独立である。逆に独立なら、<InlineMath math="(X_1, \ldots, X_n)" /> の分布 <InlineMath math="\mu" /> と、密度 <InlineMath math="g" /> で定まる測度 <InlineMath math="\displaystyle \nu(B) = \int_B g\,dx" /> は、半無限の直方体 <InlineMath math="(-\infty, x_1] \times \cdots \times (-\infty, x_n]" /> の上で一致する。これらの直方体は共通部分で閉じ、<InlineMath math="\mathcal{B}(\mathbb{R}^n)" /> を生成するので、測度の一意性定理（3-3 測度論 の Theorem 1.2-2）より <InlineMath math="\mu = \nu" /> である。よって <InlineMath math="g" /> は結合密度である。</p>
                <p>最後の主張は、2 つの結合密度 <InlineMath math="f, g" /> がすべてのボレル集合で同じ積分値を与えるなら、ほとんどいたるところ等しいことによる。実際 <InlineMath math="B = \{f > g\}" /> とおくと <InlineMath math="\displaystyle \int_B (f - g)\,dx = 0" /> で被積分関数は <InlineMath math="B" /> 上で正なので、<InlineMath math="B" /> は測度 0 である。<InlineMath math="\{f < g\}" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                密度による判定を 2 つの例で使ってみます。周辺密度を計算して、その積が結合密度に一致するかどうかを調べます。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (積に分解する密度と分解しない密度)">
                <p>(1) 結合密度 <InlineMath math="f(x, y) = e^{-(x+y)}" />（<InlineMath math="x, y > 0" />、それ以外で 0）を考える。周辺密度は <InlineMath math="\displaystyle f_X(x) = \int_0^\infty e^{-(x+y)}\,dy = e^{-x}" />（<InlineMath math="x > 0" />）、同様に <InlineMath math="f_Y(y) = e^{-y}" /> である。<InlineMath math="f(x, y) = f_X(x)f_Y(y)" /> なので、<InlineMath math="X" /> と <InlineMath math="Y" /> は独立で、ともに <InlineMath math="\mathrm{Exp}(1)" /> に従う。</p>
                <p>(2) 結合密度 <InlineMath math="f(x, y) = x + y" />（<InlineMath math="[0,1]^2" /> 上、それ以外で 0）では、周辺密度は <InlineMath math="f_X(x) = x + 1/2" />、<InlineMath math="f_Y(y) = y + 1/2" /> である（Example 2.5-2）。正方形 <InlineMath math="[0, 0.1]^2" /> の上では</p>
                <BlockMath math="f(x, y) \le 0.2 < 0.25 \le f_X(x)f_Y(y)" />
                <p>であり、この正方形の面積は正なので、<InlineMath math="f = f_X f_Y" /> はほとんどいたるところでは成り立たない。よって <InlineMath math="X" /> と <InlineMath math="Y" /> は独立でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (単位円板上の一様分布)">
                <p><InlineMath math="(X, Y)" /> が単位円板 <InlineMath math="D = \{x^2 + y^2 \le 1\}" /> 上の一様分布（密度 <InlineMath math="1/\pi" />）に従うとする。周辺密度は</p>
                <BlockMath math="f_X(x) = \frac{2}{\pi}\sqrt{1 - x^2} \quad (|x| \le 1)" />
                <p>である。<InlineMath math="0.8^2 + 0.8^2 = 1.28 > 1" /> なので <InlineMath math="P(X > 0.8, Y > 0.8) = 0" /> だが、<InlineMath math="P(X > 0.8) = P(Y > 0.8) > 0" /> なので積は正である。よって <InlineMath math="X" /> と <InlineMath math="Y" /> は独立でない。<InlineMath math="X" /> が 1 に近いと分かれば、<InlineMath math="Y" /> は 0 の近くに制限される。結合密度の値が一定であっても、その台が直積集合でなければ独立にはならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">独立確率変数の関数と独立同分布列</h2>

            <p className="leading-relaxed">
                独立な確率変数をそれぞれ変換しても、独立性は保たれます。たとえば <InlineMath math="X" /> と <InlineMath math="Y" /> が独立なら、<InlineMath math="X^2" /> と <InlineMath math="e^Y" /> も独立です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (独立確率変数の関数)">
                <p><InlineMath math="\{X_i\}_{i \in I}" /> が独立で、各 <InlineMath math="g_i : \mathbb{R} \to \mathbb{R}" /> がボレル可測なら、<InlineMath math="\{g_i(X_i)\}_{i \in I}" /> も独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ボレル集合 <InlineMath math="B" /> について <InlineMath math="g_i(X_i)^{-1}(B) = X_i^{-1}(g_i^{-1}(B))" /> であり、<InlineMath math="g_i^{-1}(B)" /> はボレル集合なので、<InlineMath math="\sigma(g_i(X_i)) \subset \sigma(X_i)" /> である。Definition 4.2-1 の積の公式は <InlineMath math="A_{i_j} \in \sigma(X_{i_j})" /> について成り立つので、より小さい <InlineMath math="\sigma(g_{i_j}(X_{i_j}))" /> から選んだ事象についても成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                同じ実験を独立にくり返すという状況は、次の概念で表されます。第 8 章と第 9 章の極限定理は、すべてこの設定で述べられます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-2 (独立同分布列)">
                <p>確率変数列 <InlineMath math="X_1, X_2, \ldots" /> が独立で、すべて同じ分布に従うとき、<b>独立同分布（independent and identically distributed、i.i.d.）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-4 (一様乱数の 2 進展開)">
                <p><InlineMath math="\Omega = [0, 1)" />、<InlineMath math="P" /> をルベーグ測度とし、<InlineMath math="\omega" /> の 2 進展開の第 <InlineMath math="k" /> 桁を <InlineMath math="d_k(\omega) = \lfloor 2^k \omega \rfloor - 2\lfloor 2^{k-1}\omega \rfloor" /> とする（有限 2 進小数は末尾が 0 の展開を用いる）。<InlineMath math="e_1, \ldots, e_n \in \{0, 1\}" /> について、事象 <InlineMath math="\{d_1 = e_1, \ldots, d_n = e_n\}" /> は長さ <InlineMath math="2^{-n}" /> の区間</p>
                <BlockMath math="\Big[\sum_{k=1}^n \frac{e_k}{2^k},\ \sum_{k=1}^n \frac{e_k}{2^k} + \frac{1}{2^n}\Big)" />
                <p>である。この確率 <InlineMath math="2^{-n}" /> を <InlineMath math="e_1, \ldots, e_{k-1}, e_{k+1}, \ldots, e_n" /> について足し合わせると <InlineMath math="P(d_k = e_k) = 2^{n-1} \cdot 2^{-n} = 1/2" /> となる。よって</p>
                <BlockMath math="P(d_1 = e_1, \ldots, d_n = e_n) = \frac{1}{2^n} = \prod_{k=1}^n P(d_k = e_k)" />
                <p>であり、Corollary 4.2-2 (1) より <InlineMath math="d_1, \ldots, d_n" /> は独立である。有限部分族は最初の <InlineMath math="n" /> 個に含まれるので、<InlineMath math="d_1, d_2, \ldots" /> は <InlineMath math="\mathrm{Ber}(1/2)" /> の i.i.d. 列である。一様乱数 1 つから、公正なコイン投げの無限列が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例は、i.i.d. 列が実際に構成できることの出発点にもなっています。
            </p>

            <ContentBox type="remark" title="任意の分布の i.i.d. 列の存在">
                <p>Example 4.2-4 の桁の列を、添字 <InlineMath math="2^{j-1}(2m - 1)" />（<InlineMath math="m = 1, 2, \ldots" />）ごとに無限個の部分列に分けて並べ直すと、互いに独立な一様乱数 <InlineMath math="U_1, U_2, \ldots" /> が作れます。さらに分布関数 <InlineMath math="F" /> の分位点関数 <InlineMath math="F^{-1}" />（Definition 2.2-2）を使って <InlineMath math="X_j = F^{-1}(U_j)" /> とおけば、Lemma 2.2-1 と Proposition 4.2-2 より、分布関数 <InlineMath math="F" /> をもつ i.i.d. 列が得られます。このように、本トピックで i.i.d. 列を仮定することに矛盾はありません。無限個の確率変数の結合分布を一般に構成する理論（コルモゴロフの拡張定理）は、より進んだ確率論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「確率変数の独立性」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「独立確率変数の演算」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率変数の独立性は、生成する <InlineMath math="\sigma" />-加法族 <InlineMath math="\sigma(X_i)" /> の独立性として定義され、ボレル集合に対する積の公式と同値である。</li>
                    <li>共通部分で閉じた生成系で積の公式が成り立てば、<InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理により生成された <InlineMath math="\sigma" />-加法族も独立である。</li>
                    <li>独立性は、分布関数・確率質量関数・密度の積への分解で判定できる。密度の台が直積でなければ独立でない。</li>
                    <li>独立な確率変数の可測関数も独立である。i.i.d. 列は一様乱数の 2 進展開から構成できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
