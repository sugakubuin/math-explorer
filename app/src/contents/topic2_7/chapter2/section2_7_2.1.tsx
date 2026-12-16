import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BezoutsIdentityProof() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 1 では、最大公約数を「公約数のうち最大のもの」として定義し、互除法で計算しました。本節では、最大公約数のもう一つの顔として、<InlineMath math="a" /> と <InlineMath math="b" /> の整数係数の和 <InlineMath math="ax + by" /> で表せる正の数のうち最小のものが最大公約数である、という事実を証明します。これがベズーの等式で、Chapter 2 以降の議論の要になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベズーの等式</h2>

            <p>
                <InlineMath math="252" /> と <InlineMath math="105" /> を使って、<InlineMath math="252x + 105y" /> の形の数を作ってみます。<InlineMath math="x, y" /> にいろいろな整数を入れると、<InlineMath math="252 - 2 \times 105 = 42" />、<InlineMath math="105 - 2 \times 42 = 21" /> のように、互除法の余りがすべてこの形で書けることに気づきます。最後の余りである最大公約数も、この形で書けるはずです。
            </p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (ベズーの等式)">
                <p>少なくとも一方が <InlineMath math="0" /> でない整数 <InlineMath math="a, b" /> に対し、</p>
                <BlockMath math="ax + by = \gcd(a, b)" />
                <p className="mt-2">をみたす整数 <InlineMath math="x, y" /> が存在する。この等式を<b>ベズーの等式（Bézout's identity）</b>または<b>ベズーの補題</b>といい、<InlineMath math="x, y" /> を<b>ベズー係数</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>集合 <InlineMath math="S = \{ax + by \mid x, y \in \mathbb{Z},\ ax + by > 0\}" /> を考える。<InlineMath math="a \neq 0" /> なら <InlineMath math="x = a" />、<InlineMath math="y = 0" /> として <InlineMath math="a^2 > 0" /> が <InlineMath math="S" /> に入り、<InlineMath math="b \neq 0" /> なら同様に <InlineMath math="b^2" /> が入るので、<InlineMath math="S" /> は空でない正の整数の集合である。整列性により最小元 <InlineMath math="d = ax_0 + by_0" /> が存在する。</p>
                <p className="mt-2"><InlineMath math="d \mid a" /> を示す。除法の原理（Theorem 1.3-1）により <InlineMath math="a = dq + r" />、<InlineMath math="0 \leq r < d" /> と書ける。すると</p>
                <BlockMath math="\begin{aligned} r &= a - dq = a - (ax_0 + by_0)q \\ &= a(1 - qx_0) + b(-qy_0) \end{aligned}" />
                <p className="mt-2">は <InlineMath math="ax + by" /> の形である。もし <InlineMath math="r > 0" /> なら <InlineMath math="r \in S" /> で <InlineMath math="r < d" /> となり、<InlineMath math="d" /> の最小性に反する。よって <InlineMath math="r = 0" />、すなわち <InlineMath math="d \mid a" /> である。同様に <InlineMath math="d \mid b" /> である。</p>
                <p className="mt-2"><InlineMath math="d" /> が最大であることを示す。<InlineMath math="c" /> を <InlineMath math="a, b" /> の任意の公約数とすると、Proposition 1.1-2 より <InlineMath math="c \mid (ax_0 + by_0) = d" /> であり、<InlineMath math="d > 0" /> なので Proposition 1.1-3 より <InlineMath math="c \leq |c| \leq d" /> である。</p>
                <p className="mt-2">したがって <InlineMath math="d" /> は公約数の中で最大であり、<InlineMath math="d = \gcd(a, b) = ax_0 + by_0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明は存在を示すだけで、<InlineMath math="x, y" /> の求め方は教えてくれません。しかし小さな数なら、互除法の式を逆にたどって見つけられます。
            </p>

            <ContentBox type="example" title="Example 2.1-1 (ベズー係数の計算と非一意性)">
                <p>Example 1.3-3 の互除法 <InlineMath math="252 = 105 \times 2 + 42" />、<InlineMath math="105 = 42 \times 2 + 21" /> を逆にたどる。</p>
                <BlockMath math="\begin{aligned} 21 &= 105 - 42 \times 2 \\ &= 105 - (252 - 105 \times 2) \times 2 \\ &= 252 \times (-2) + 105 \times 5 \end{aligned}" />
                <p className="mt-2">よって <InlineMath math="(x, y) = (-2, 5)" /> はベズー係数であり、<InlineMath math="-504 + 525 = 21" /> と確かめられる。また</p>
                <BlockMath math="252 \times 3 + 105 \times (-7) = 756 - 735 = 21" />
                <p className="mt-2">なので <InlineMath math="(3, -7)" /> もベズー係数である。このようにベズー係数は一意ではない。</p>

            </ContentBox>

            <p>
                逆にたどる計算を系統的に行う方法は §2.3 の拡張ユークリッド法で扱います。また、ベズー係数全体がどのような形をしているかは、§2.2 の 1次不定方程式の理論から明らかになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大公約数の特徴づけ</h2>

            <p>
                ベズーの等式から、最大公約数が単に「最大」なだけでなく、すべての公約数の倍数になっていることがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (公約数は最大公約数を割り切る)">
                <p>少なくとも一方が <InlineMath math="0" /> でない整数 <InlineMath math="a, b" /> について、<InlineMath math="a, b" /> の公約数はすべて <InlineMath math="\gcd(a, b)" /> の約数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.1-1 より <InlineMath math="\gcd(a, b) = ax + by" /> となる整数 <InlineMath math="x, y" /> がある。<InlineMath math="c" /> を公約数とすると、Proposition 1.1-2 より <InlineMath math="c \mid (ax + by) = \gcd(a, b)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                逆に <InlineMath math="\gcd(a, b)" /> の約数は公約数なので（Proposition 1.1-1）、公約数全体は <InlineMath math="\gcd(a, b)" /> の約数全体と一致します。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (公約数と最大公約数)">
                <p><InlineMath math="48" /> と <InlineMath math="36" /> の正の公約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> であった（Example 1.2-1）。これらはちょうど <InlineMath math="\gcd(48, 36) = 12" /> の正の約数全体であり、Corollary 2.1-1 のとおりすべて <InlineMath math="12" /> を割り切る。</p>

            </ContentBox>

            <p>
                Corollary 2.1-1 を使うと、最大公約数の計算規則を証明できます。まず、両方の数に共通の因数を掛けると、最大公約数もその因数倍になることを示します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (共通因数のくくり出し)">
                <p>少なくとも一方が <InlineMath math="0" /> でない整数 <InlineMath math="a, b" /> と正の整数 <InlineMath math="m" /> について</p>
                <BlockMath math="\gcd(ma, mb) = m \gcd(a, b)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \gcd(a, b)" />、<InlineMath math="g = \gcd(ma, mb)" /> とおく。<InlineMath math="d \mid a" />、<InlineMath math="d \mid b" /> より <InlineMath math="md \mid ma" />、<InlineMath math="md \mid mb" /> なので、<InlineMath math="md" /> は <InlineMath math="ma, mb" /> の正の公約数であり、<InlineMath math="md \leq g" /> である。</p>
                <p className="mt-2">一方 Theorem 2.1-1 より <InlineMath math="d = ax + by" /> となる整数 <InlineMath math="x, y" /> があり、<InlineMath math="md = (ma)x + (mb)y" /> である。<InlineMath math="g" /> は <InlineMath math="ma, mb" /> の公約数なので、Proposition 1.1-2 より <InlineMath math="g \mid md" /> であり、Proposition 1.1-3 より <InlineMath math="g \leq md" /> である。よって <InlineMath math="g = md" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、大きな数の最大公約数を、共通因数をくくり出して小さな数の問題に変えられます。
            </p>

            <ContentBox type="example" title="Example 2.1-3 (くくり出しによる計算)">
                <p><InlineMath math="60 = 12 \times 5" />、<InlineMath math="84 = 12 \times 7" /> なので、Proposition 2.1-1 より</p>
                <BlockMath math="\gcd(60, 84) = 12 \gcd(5, 7) = 12 \times 1 = 12" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                次に、§1.2 で予告した、3個以上の整数の最大公約数を二つずつ順に計算してよいことを証明します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (3個以上の整数の最大公約数)">
                <p><InlineMath math="0" /> でない整数 <InlineMath math="a_1, \ldots, a_n" />（<InlineMath math="n \geq 2" />）について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="a_1, \ldots, a_n" /> の公約数全体は、<InlineMath math="\gcd(a_1, \ldots, a_n)" /> の約数全体に一致する。</p>
                <p className="mt-2">(2) <InlineMath math="n \geq 3" /> のとき</p>
                <BlockMath math="\gcd(a_1, \ldots, a_n) = \gcd\bigl(\gcd(a_1, \ldots, a_{n-1}), a_n\bigr)" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で (1) を示し、その過程で (2) も示す。</p>
                <p className="mt-2"><InlineMath math="n = 2" /> のとき、(1) は Corollary 2.1-1 とその直後の注意そのものである。</p>
                <p className="mt-2"><InlineMath math="n \geq 3" /> とし、<InlineMath math="n - 1" /> 個のとき (1) が成り立つとする。<InlineMath math="g = \gcd(a_1, \ldots, a_{n-1})" /> とおく。整数 <InlineMath math="c" /> が <InlineMath math="a_1, \ldots, a_n" /> の公約数であることは、<InlineMath math="c" /> が <InlineMath math="a_1, \ldots, a_{n-1}" /> の公約数であって <InlineMath math="c \mid a_n" /> であることと同値である。帰納法の仮定より、これは <InlineMath math="c \mid g" /> かつ <InlineMath math="c \mid a_n" /> であることと同値である。さらに <InlineMath math="n = 2" /> の場合の (1) より、この条件は <InlineMath math="c \mid \gcd(g, a_n)" /> と同値である。</p>
                <p className="mt-2">よって <InlineMath math="a_1, \ldots, a_n" /> の公約数全体は <InlineMath math="\gcd(g, a_n)" /> の約数全体に一致する。その最大値は <InlineMath math="\gcd(g, a_n)" /> なので <InlineMath math="\gcd(a_1, \ldots, a_n) = \gcd(g, a_n)" /> となり、(2) が成り立つ。これを (1) の右辺に代入すると、<InlineMath math="n" /> 個のときの (1) が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Example 1.2-4 (1) の計算が正しかったことを、この命題で確認します。
            </p>

            <ContentBox type="example" title="Example 2.1-4 (二つずつ順に計算する)">
                <p>Proposition 2.1-2 (2) より</p>
                <BlockMath math="\gcd(12, 18, 30) = \gcd(\gcd(12, 18), 30) = \gcd(6, 30) = 6" />
                <p className="mt-2">である。順番を変えて <InlineMath math="\gcd(\gcd(18, 30), 12) = \gcd(6, 12) = 6" /> としても同じ値になる。</p>

            </ContentBox>

            <p>
                ベズーの等式は、名前のついた人物より前から知られていました。その来歴と、より抽象的な見方を紹介します。
            </p>

            <ContentBox type="remark" title="ベズーの等式の名前と一般化">
                <p>この等式は18世紀フランスの数学者ベズーの名で呼ばれますが、整数についての主張は17世紀にバシェがすでに述べていました。ベズーの功績は、同じ主張を多項式に拡張したことです。整数の集合 <InlineMath math="a\mathbb{Z} + b\mathbb{Z} = \{ax + by \mid x, y \in \mathbb{Z}\}" /> を考えると、ベズーの等式と Corollary 2.1-1 は、この集合が <InlineMath math="\gcd(a, b)" /> の倍数全体 <InlineMath math="\gcd(a, b)\mathbb{Z}" /> に一致することを意味します。このような「足し算と整数倍で閉じた集合」はイデアルと呼ばれ、環論で中心的な役割を果たします。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「ベズーの等式の証明」を学びました。大切な点を次に整理します。続く §2.2 では「1次不定方程式の解全体」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>少なくとも一方が <InlineMath math="0" /> でない整数 <InlineMath math="a, b" /> について、<InlineMath math="ax + by = \gcd(a, b)" /> となる整数 <InlineMath math="x, y" /> が存在する（ベズーの等式、Theorem 2.1-1）。ベズー係数は一意ではない。</li>
                    <li>公約数はすべて最大公約数を割り切る（Corollary 2.1-1）。</li>
                    <li><InlineMath math="\gcd(ma, mb) = m\gcd(a, b)" /> であり、3個以上の最大公約数は二つずつ順に計算できる（Proposition 2.1-1、Proposition 2.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
