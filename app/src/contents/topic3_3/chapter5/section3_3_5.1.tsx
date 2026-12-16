import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function ProductSigmaAlgebra() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                平面の面積や、2つの確率変数の同時分布を扱うには、2つの測度空間を組み合わせて直積空間上の測度を作る必要があります。この章ではその構成と、直積空間上の積分を反復積分で計算するトネリの定理・フビニの定理を学びます。この節ではまず、直積集合 <InlineMath math="X \times Y" /> 上の <InlineMath math="\sigma" />-加法族を定め、切り口と射影の可測性を調べます。以下、<InlineMath math="(X, \mathcal{A})" /> と <InlineMath math="(Y, \mathcal{B})" /> を可測空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直積 <InlineMath math="\sigma" />-加法族の定義</h2>

            <p className="leading-relaxed">
                平面の面積は、長方形の面積「縦 × 横」から出発して定めるのが自然です。そこで、各辺が可測集合である長方形を基本の集合とし、それらが生成する <InlineMath math="\sigma" />-加法族を考えます。
            </p>

            <ContentBox type="definition" title={<span>Definition 5.1-1 (可測長方形と直積 <InlineMath math="\sigma" />-加法族)</span>}>
                <p><InlineMath math="A \in \mathcal{A}" />、<InlineMath math="B \in \mathcal{B}" /> に対する直積集合 <InlineMath math="A \times B" /> を<b>可測長方形（measurable rectangle）</b>という。可測長方形全体が生成する <InlineMath math="\sigma" />-加法族</p>
                <BlockMath math="\mathcal{A} \otimes \mathcal{B} = \sigma(\{A \times B \mid A \in \mathcal{A}, \ B \in \mathcal{B}\})" />
                <p>を<b>直積 <InlineMath math="\sigma" />-加法族（product <InlineMath math="\sigma" />-algebra）</b>という。<InlineMath math="\mathcal{A} \times \mathcal{B}" /> と書く文献もある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (有限集合での直積)">
                <p><InlineMath math="X = \{1, 2\}" />、<InlineMath math="\mathcal{A} = 2^X" />、<InlineMath math="Y = \{a, b\}" />、<InlineMath math="\mathcal{B} = \{\emptyset, Y\}" /> とする。<InlineMath math="B = \emptyset" /> のとき <InlineMath math="A \times B = \emptyset" /> であり、<InlineMath math="B = Y" /> のとき <InlineMath math="A \times Y" /> は <InlineMath math="A = \emptyset, \{1\}, \{2\}, X" /> に応じて</p>
                <BlockMath math="\emptyset, \quad \{1\} \times Y, \quad \{2\} \times Y, \quad X \times Y" />
                <p>となる。この4個の集合からなる族は補集合と和集合で閉じているので、すでに <InlineMath math="\sigma" />-加法族であり、<InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> に等しい。<InlineMath math="\mathcal{B}" /> が <InlineMath math="a" /> と <InlineMath math="b" /> を区別しないので、<InlineMath math="\{(1, a)\}" /> のような1点集合は <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> に属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                可測長方形全体は <InlineMath math="\sigma" />-加法族ではありません（2つの長方形の和集合は一般に長方形ではありません）。しかし、その互いに素な有限和をとると有限加法族になり、ホップの拡張定理（Theorem 1.3-2）を適用できる形になります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (可測長方形の有限和)">
                <p>可測長方形の互いに素な有限和全体を <InlineMath math="\mathcal{R}" /> とすると、<InlineMath math="\mathcal{R}" /> は <InlineMath math="X \times Y" /> 上の有限加法族である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2つの可測長方形について</p>
                <BlockMath math="(A_1 \times B_1) \cap (A_2 \times B_2) = (A_1 \cap A_2) \times (B_1 \cap B_2)" />
                <p>であり、これは可測長方形である。また、点 <InlineMath math="(x, y)" /> が <InlineMath math="A \times B" /> に属さないのは、<InlineMath math="x \notin A" /> であるか、<InlineMath math="x \in A" /> かつ <InlineMath math="y \notin B" /> であるときなので</p>
                <BlockMath math="(A \times B)^c = (A^c \times Y) \cup (A \times B^c)" />
                <p>であり、右辺は互いに素な2つの可測長方形の和である。</p>
                <p><InlineMath math="\displaystyle E = \bigcup_{i=1}^k R_i" />、<InlineMath math="\displaystyle F = \bigcup_{j=1}^l S_j" />（それぞれ互いに素な可測長方形の和）とすると、<InlineMath math="\displaystyle E \cap F = \bigcup_{i, j} (R_i \cap S_j)" /> は互いに素な可測長方形の有限和なので、<InlineMath math="\mathcal{R}" /> は有限個の共通部分で閉じている。よって <InlineMath math="\displaystyle E^c = \bigcap_{i} R_i^c" /> も <InlineMath math="\mathcal{R}" /> に属する。和集合は <InlineMath math="E \cup F = (E^c \cap F^c)^c" /> より <InlineMath math="\mathcal{R}" /> に属し、<InlineMath math="X \times Y \in \mathcal{R}" /> である。したがって <InlineMath math="\mathcal{R}" /> は有限加法族である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明で用いた補集合の分解を、具体的な長方形で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-2 (補集合の分解)">
                <p><InlineMath math="X = Y = \mathbb{R}" /> で正方形 <InlineMath math="S = [0, 1] \times [0, 1]" /> を考える。<InlineMath math="(x, y) \notin S" /> となるのは、<InlineMath math="x \notin [0, 1]" />（<InlineMath math="y" /> は任意）の場合と、<InlineMath math="x \in [0, 1]" /> かつ <InlineMath math="y \notin [0, 1]" /> の場合のどちらか一方だけである。よって</p>
                <BlockMath math="S^c = ([0, 1]^c \times \mathbb{R}) \cup ([0, 1] \times [0, 1]^c)" />
                <p>であり、右辺の2つの可測長方形は第1成分が重ならないので互いに素である。前者は正方形の左右の帯、後者は上下の部分にあたる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">切り口と射影</h2>

            <p className="leading-relaxed">
                反復積分では、<InlineMath math="x" /> を固定して <InlineMath math="y" /> について積分します。そのためには、集合や関数を <InlineMath math="x" /> を固定して切ったものが可測である必要があります。集合 <InlineMath math="E \subset X \times Y" /> と <InlineMath math="x \in X" />、<InlineMath math="y \in Y" /> について、<b>切り口（section）</b>を次で定めます。
            </p>

            <BlockMath math="\begin{aligned} E_x &= \{y \in Y \mid (x, y) \in E\} \\ E^y &= \{x \in X \mid (x, y) \in E\} \end{aligned}" />

            <p className="leading-relaxed">
                関数 <InlineMath math="f" /> の切り口 <InlineMath math="f(x, \cdot)" />、<InlineMath math="f(\cdot, y)" /> も同様に、一方の変数を固定した関数とします。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (切り口の可測性)">
                <p>(1) <InlineMath math="E \in \mathcal{A} \otimes \mathcal{B}" /> ならば、各 <InlineMath math="x \in X" /> について <InlineMath math="E_x \in \mathcal{B}" /> であり、各 <InlineMath math="y \in Y" /> について <InlineMath math="E^y \in \mathcal{A}" /> である。</p>
                <p>(2) <InlineMath math="f" /> が <InlineMath math="X \times Y" /> 上の <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> 可測関数（拡大実数値でもよい）ならば、各 <InlineMath math="x" /> について <InlineMath math="f(x, \cdot)" /> は <InlineMath math="\mathcal{B}" /> 可測であり、各 <InlineMath math="y" /> について <InlineMath math="f(\cdot, y)" /> は <InlineMath math="\mathcal{A}" /> 可測である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x \in X" /> を固定し、<InlineMath math="\mathcal{C} = \{E \in \mathcal{A} \otimes \mathcal{B} \mid E_x \in \mathcal{B}\}" /> とおく。可測長方形については、<InlineMath math="x \in A" /> ならば <InlineMath math="(A \times B)_x = B" />、そうでなければ <InlineMath math="(A \times B)_x = \emptyset" /> なので、<InlineMath math="\mathcal{C}" /> はすべての可測長方形を含む。また切り口をとる操作は集合演算と交換し</p>
                <BlockMath math="\begin{aligned} (E^c)_x &= (E_x)^c \\ \Bigl(\bigcup_n E_n\Bigr)_x &= \bigcup_n (E_n)_x \end{aligned}" />
                <p>が成り立つので、<InlineMath math="\mathcal{C}" /> は <InlineMath math="\sigma" />-加法族である。よって <InlineMath math="\mathcal{C} \supset \mathcal{A} \otimes \mathcal{B}" />、すなわち <InlineMath math="\mathcal{C} = \mathcal{A} \otimes \mathcal{B}" /> である。<InlineMath math="E^y" /> についても同様である。</p>
                <p>(2) 各 <InlineMath math="a \in \mathbb{R}" /> について</p>
                <BlockMath math="\{y \mid f(x, y) > a\} = (\{f > a\})_x" />
                <p>であり、<InlineMath math="\{f > a\} \in \mathcal{A} \otimes \mathcal{B}" /> なので (1) より右辺は <InlineMath math="\mathcal{B}" /> に属する。よって <InlineMath math="f(x, \cdot)" /> は可測である（Proposition 2.1-1）。<InlineMath math="f(\cdot, y)" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                典型的な図形について、切り口を計算してみます。
            </p>

            <ContentBox type="example" title="Example 5.1-3 (円板の切り口)">
                <p>円板 <InlineMath math="E = \{(x, y) \in \mathbb{R}^2 \mid x^2 + y^2 \le 1\}" /> を考える。<InlineMath math="x" /> を固定すると、条件は <InlineMath math="y^2 \le 1 - x^2" /> である。<InlineMath math="|x| \le 1" /> ならば <InlineMath math="1 - x^2 \ge 0" /> なので</p>
                <BlockMath math="E_x = [-\sqrt{1 - x^2}, \ \sqrt{1 - x^2}]" />
                <p>となり、<InlineMath math="|x| > 1" /> ならば <InlineMath math="1 - x^2 < 0" /> なので <InlineMath math="E_x = \emptyset" /> である。どちらも区間（または空集合）であり、ボレル集合である。<InlineMath math="x = \pm 1" /> では <InlineMath math="E_x = \{0\}" /> と1点になる。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>円板の切り口。<InlineMath math="x" /> を固定した切り口 <InlineMath math="E_x=[-\sqrt{1-x^2},\sqrt{1-x^2}]" /> は、区間である。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">
                次に、座標への射影 <InlineMath math="p_X(x, y) = x" />、<InlineMath math="p_Y(x, y) = y" /> を考えます。また、<InlineMath math="\mathbb{R}^2" /> には位相から定まるボレル集合族 <InlineMath math="\mathcal{B}(\mathbb{R}^2)" /> もあります。これが直積 <InlineMath math="\sigma" />-加法族と一致することを示します。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-3 (射影の可測性とボレル集合族)">
                <p>(1) 射影 <InlineMath math="p_X : X \times Y \to X" /> と <InlineMath math="p_Y : X \times Y \to Y" /> は、<InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> に関して可測な写像である。</p>
                <p>(2) <InlineMath math="\mathcal{B}(\mathbb{R}) \otimes \mathcal{B}(\mathbb{R}) = \mathcal{B}(\mathbb{R}^2)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A \in \mathcal{A}" /> について <InlineMath math="p_X^{-1}(A) = A \times Y" /> は可測長方形なので <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> に属する。<InlineMath math="p_Y" /> も同様である。</p>
                <p>(2) <InlineMath math="U \subset \mathbb{R}^2" /> を開集合とする。各点 <InlineMath math="z \in U" /> について、<InlineMath math="z" /> を含み <InlineMath math="U" /> に含まれる開長方形 <InlineMath math="(a, b) \times (c, d)" /> で、<InlineMath math="a, b, c, d" /> が有理数であるものがとれる。そのような開長方形は可算個しかないので、<InlineMath math="U" /> はそれらの可算和であり、<InlineMath math="\mathcal{B}(\mathbb{R}) \otimes \mathcal{B}(\mathbb{R})" /> に属する。よって <InlineMath math="\mathcal{B}(\mathbb{R}^2) \subset \mathcal{B}(\mathbb{R}) \otimes \mathcal{B}(\mathbb{R})" /> である。</p>
                <p>逆に、射影 <InlineMath math="p_1 : \mathbb{R}^2 \to \mathbb{R}" /> は連続なので、<InlineMath math="\{A \subset \mathbb{R} \mid p_1^{-1}(A) \in \mathcal{B}(\mathbb{R}^2)\}" /> は開集合を含む <InlineMath math="\sigma" />-加法族であり、<InlineMath math="\mathcal{B}(\mathbb{R})" /> を含む。よってボレル集合 <InlineMath math="A" /> について <InlineMath math="A \times \mathbb{R} = p_1^{-1}(A) \in \mathcal{B}(\mathbb{R}^2)" /> であり、同様に <InlineMath math="\mathbb{R} \times B \in \mathcal{B}(\mathbb{R}^2)" /> である。したがって</p>
                <BlockMath math="A \times B = (A \times \mathbb{R}) \cap (\mathbb{R} \times B) \in \mathcal{B}(\mathbb{R}^2)" />
                <p>となり、<InlineMath math="\mathcal{B}(\mathbb{R}) \otimes \mathcal{B}(\mathbb{R}) \subset \mathcal{B}(\mathbb{R}^2)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 5.1-3 により、平面上の閉集合や開集合は、長方形を直接使って書けなくても直積 <InlineMath math="\sigma" />-加法族に属することがわかります。
            </p>

            <ContentBox type="example" title="Example 5.1-4 (対角集合)">
                <p>対角集合 <InlineMath math="D = \{(x, x) \mid x \in \mathbb{R}\}" /> は、連続関数 <InlineMath math="g(x, y) = x - y" /> による <InlineMath math="\{0\}" /> の逆像なので閉集合であり、Proposition 5.1-3 より <InlineMath math="D \in \mathcal{B}(\mathbb{R}) \otimes \mathcal{B}(\mathbb{R})" /> である。</p>
                <p>長方形を使って直接確かめることもできる。<InlineMath math="x < y" /> となるのは、<InlineMath math="x < r < y" /> となる有理数 <InlineMath math="r" /> が存在するときなので</p>
                <BlockMath math="\{x < y\} = \bigcup_{r \in \mathbb{Q}} (-\infty, r) \times (r, \infty)" />
                <p>であり、<InlineMath math="\{x > y\}" /> も同様に可測長方形の可算和である。<InlineMath math="D" /> はこの2つの和集合の補集合なので、<InlineMath math="\mathcal{B}(\mathbb{R}) \otimes \mathcal{B}(\mathbb{R})" /> に属する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ボレル集合族では直積とボレル集合族が一致しましたが、ルベーグ可測集合族では事情が異なります。
            </p>

            <ContentBox type="remark" title="ルベーグ可測集合の直積についての注意">
                <p>ルベーグ可測集合族 <InlineMath math="\mathcal{L}" /> の直積 <InlineMath math="\mathcal{L} \otimes \mathcal{L}" /> は、2次元ルベーグ可測集合族 <InlineMath math="\mathcal{L}_2" />（§5.5）と一致しません。たとえばヴィタリ集合 <InlineMath math="V" />（Theorem 1.5-1）について、<InlineMath math="\{0\} \times V" /> は面積 <InlineMath math="0" /> の直線 <InlineMath math="\{0\} \times \mathbb{R}" /> に含まれるので <InlineMath math="\mathcal{L}_2" /> に属しますが、切り口 <InlineMath math="V" /> が非可測なので、Proposition 5.1-2 より <InlineMath math="\mathcal{L} \otimes \mathcal{L}" /> には属しません（Example 5.4-4）。直積 <InlineMath math="\sigma" />-加法族は一般に完備でないため、§5.4 では完備化した直積測度に対するフビニの定理も扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「直積<InlineMath math="\sigma" />-加法族」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「直積測度」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可測長方形 <InlineMath math="A \times B" /> が生成する <InlineMath math="\sigma" />-加法族を直積 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> という。可測長方形の互いに素な有限和全体は有限加法族である。</li>
                    <li><InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> に属する集合や可測関数の切り口は可測である。</li>
                    <li>射影は可測であり、<InlineMath math="\mathcal{B}(\mathbb{R}) \otimes \mathcal{B}(\mathbb{R}) = \mathcal{B}(\mathbb{R}^2)" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
