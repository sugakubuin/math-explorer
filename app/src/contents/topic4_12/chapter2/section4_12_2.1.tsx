import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IntegralDependence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed"><InlineMath math="\sqrt{2}" /> は <InlineMath math="x^2 - 2 = 0" /> の根で、<InlineMath math="1/2" /> は <InlineMath math="2x - 1 = 0" /> の根です。どちらも代数的ですが、整数らしい性質をもつのは前者だけです。違いは、方程式の最高次の係数が <InlineMath math="1" /> かどうかにあります。</p>

            <p className="leading-relaxed">代数的整数は、整数係数のモニックな多項式の根でした。この条件を環の拡大一般に広げたものが整従属です。体の代数拡大にあたる理論を、環で作ります。以下、<InlineMath math="A \subset B" /> は環の拡大とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整な元の特徴づけ</h2>

            <p className="leading-relaxed">体の代数拡大では、有限次元ベクトル空間の次元を使って議論しました。環の上の加群には次元がないので、代わりの道具が必要です。</p>

            <p className="leading-relaxed">その代わりになるのが行列式の方法です。ケーリー・ハミルトンの定理と同じ考えで、可換環の上で使えます。この章と第4章で繰り返し使います。</p>

            <ContentBox type="lemma" title="Lemma 2.1-1 (行列式の方法)">
                <p><InlineMath math="M" /> を <InlineMath math="n" /> 個の元で生成される <InlineMath math="A" /> 加群、<InlineMath math="I" /> を <InlineMath math="A" /> のイデアル、<InlineMath math="\varphi : M \to M" /> を <InlineMath math="\varphi(M) \subset I M" /> となる準同型とする。このとき、ある <InlineMath math="a_i \in I^i" /> について次が成り立つ。</p>
                <BlockMath math="\varphi^n + a_1 \varphi^{n-1} + \cdots + a_n = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>生成元を <InlineMath math="m_1, \ldots, m_n" /> とし、<InlineMath math="\displaystyle \varphi(m_i) = \sum_j a_{ij} m_j" />（<InlineMath math="a_{ij} \in I" />）と書く。<InlineMath math="R = A[\varphi]" /> は可換環で、<InlineMath math="M" /> は <InlineMath math="R" /> 加群である。<InlineMath math="R" /> 係数の行列 <InlineMath math="C = (\delta_{ij} \varphi - a_{ij})" /> は、生成元を並べた列を <InlineMath math="0" /> に写す。</p>
                <p className="mt-2">余因子行列 <InlineMath math="\tilde{C}" /> は <InlineMath math="\tilde{C} C = (\det C) E" /> を満たす。これは成分についての多項式の恒等式なので、どの可換環でも成り立つ。よって <InlineMath math="(\det C) m_i = 0" /> がすべての <InlineMath math="i" /> で成り立ち、<InlineMath math="\det C = 0" /> である。行列式を <InlineMath math="\varphi" /> について展開すると、<InlineMath math="\varphi^{n-i}" /> の係数は <InlineMath math="I^i" /> に入る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使うと、整な元を定義し、有限性の言葉で特徴づけることができます。定義は、モニックな方程式を満たすという条件です。最高次の係数で割れない環の上では、モニックであることが本質的です。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (整な元と整拡大)">
                <p><InlineMath math="x \in B" /> が、<InlineMath math="A" /> の元を係数とするモニックな多項式の根であるとき、<InlineMath math="x" /> は <InlineMath math="A" /> 上<b>整（integral）</b>であるという。</p>
                <BlockMath math="x^n + a_1 x^{n-1} + \cdots + a_n = 0, \quad a_i \in A" />
                <p className="mt-2"><InlineMath math="B" /> のすべての元が <InlineMath math="A" /> 上整であるとき、<InlineMath math="B" /> は <InlineMath math="A" /> 上整である、または <InlineMath math="A \subset B" /> は<b>整拡大</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (整な元とそうでない元)">
                <p>(1) <InlineMath math="\sqrt{2}" /> は <InlineMath math="x^2 - 2" /> の根なので <InlineMath math="\mathbb{Z}" /> 上整である。</p>
                <p className="mt-2">(2) <InlineMath math="(1 + \sqrt{5})/2" /> は <InlineMath math="x^2 - x - 1" /> の根なので <InlineMath math="\mathbb{Z}" /> 上整である。</p>
                <p className="mt-2">(3) <InlineMath math="1/2" /> は <InlineMath math="\mathbb{Z}" /> 上整でない。<InlineMath math="(1/2)^n + a_1 (1/2)^{n-1} + \cdots + a_n = 0" /> に <InlineMath math="2^n" /> を掛けると <InlineMath math="1" /> が偶数になる。</p>
            </ContentBox>

            <p className="leading-relaxed">定義の条件は、方程式を 1 つ見つけるという形なので、扱いにくいことがあります。加群の有限生成性に言い換えると、ずっと使いやすくなります。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (整な元の同値条件)">
                <p><InlineMath math="x \in B" /> について、次の 4 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="x" /> は <InlineMath math="A" /> 上整である。</p>
                <p className="mt-2">(2) <InlineMath math="A[x]" /> は有限生成 <InlineMath math="A" /> 加群である。</p>
                <p className="mt-2">(3) <InlineMath math="A[x]" /> を含み、有限生成 <InlineMath math="A" /> 加群である部分環 <InlineMath math="C \subset B" /> がある。</p>
                <p className="mt-2">(4) <InlineMath math="A" /> 上有限生成な <InlineMath math="A[x]" /> 加群 <InlineMath math="M" /> で、<InlineMath math="M" /> を消す <InlineMath math="A[x]" /> の元が <InlineMath math="0" /> だけのものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：関係式により <InlineMath math="x^n" /> 以上の冪は下の冪で表せるので、<InlineMath math="A[x]" /> は <InlineMath math="1, x, \ldots, x^{n-1}" /> で生成される。</p>
                <p className="mt-2">(2) から (3)：<InlineMath math="C = A[x]" /> とする。(3) から (4)：<InlineMath math="M = C" /> とする。<InlineMath math="1 \in C" /> なので、<InlineMath math="C" /> を消す元は <InlineMath math="0" /> だけである。</p>
                <p className="mt-2">(4) から (1)：<InlineMath math="\varphi" /> を <InlineMath math="x" /> 倍写像とし、<InlineMath math="I = A" /> として Lemma 2.1-1 を使うと、モニックな多項式 <InlineMath math="p" /> で <InlineMath math="p(x) M = 0" /> となるものがある。仮定により <InlineMath math="p(x) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この特徴づけから、整な元の和や積がまた整であることが、関係式を具体的に作らずに示せます。代数的な元の和と積が代数的であることを、次数の議論で示したのと同じ発想です。</p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (整な元の全体)">
                <p>(1) <InlineMath math="x_1, \ldots, x_n \in B" /> が <InlineMath math="A" /> 上整ならば、<InlineMath math="A[x_1, \ldots, x_n]" /> は <InlineMath math="A" /> 上有限である。</p>
                <p className="mt-2">(2) <InlineMath math="A" /> 上整な <InlineMath math="B" /> の元の全体は、<InlineMath math="A" /> を含む部分環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x_k" /> は <InlineMath math="A[x_1, \ldots, x_{k-1}]" /> 上整なので、各段は有限である。有限な拡大を重ねたものは、生成元の積で生成されるので有限である。</p>
                <p className="mt-2">(2) <InlineMath math="x, y" /> が整なら <InlineMath math="A[x, y]" /> は有限なので、<InlineMath math="x \pm y" /> と <InlineMath math="x y" /> は Theorem 2.1-1 の (3) を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">和や積の関係式を直接書こうとすると大変ですが、次数の上界はすぐにわかります。2 つの平方根の和で、実際の関係式を求めてみます。</p>

            <ContentBox type="example" title="Example 2.1-2 (2 つの平方根の和)">
                <p><InlineMath math="x = \sqrt{2} + \sqrt{3}" /> は整な元の和なので <InlineMath math="\mathbb{Z}" /> 上整である。実際 <InlineMath math="x^2 = 5 + 2 \sqrt{6}" /> から、<InlineMath math="x^4 - 10 x^2 + 1 = 0" /> を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整従属の推移性</h2>

            <p className="leading-relaxed">体の代数拡大と同じように、整拡大は重ねても整拡大です。証明では、係数が有限生成の部分環に入ることを使います。</p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (推移性)">
                <p><InlineMath math="A \subset B \subset C" /> で、<InlineMath math="B" /> が <InlineMath math="A" /> 上整、<InlineMath math="C" /> が <InlineMath math="B" /> 上整ならば、<InlineMath math="C" /> は <InlineMath math="A" /> 上整である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in C" /> は <InlineMath math="x^n + b_1 x^{n-1} + \cdots + b_n = 0" />（<InlineMath math="b_i \in B" />）を満たす。<InlineMath math="B' = A[b_1, \ldots, b_n]" /> は <InlineMath math="A" /> 上有限で（Corollary 2.1-1）、<InlineMath math="B'[x]" /> は <InlineMath math="B'" /> 上有限である。よって <InlineMath math="B'[x]" /> は <InlineMath math="A" /> 上有限で、<InlineMath math="x" /> は <InlineMath math="A" /> 上整である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整拡大は、剰余環や局所化をとる操作とも両立します。素イデアルを調べるときは、これらの操作で状況を単純にしてから議論します。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (剰余環と局所化)">
                <p><InlineMath math="B" /> が <InlineMath math="A" /> 上整であるとする。</p>
                <p className="mt-2">(1) <InlineMath math="B" /> のイデアル <InlineMath math="J" /> に対して、<InlineMath math="B/J" /> は <InlineMath math="A/(J \cap A)" /> 上整である。</p>
                <p className="mt-2">(2) <InlineMath math="A" /> の積閉集合 <InlineMath math="S" /> に対して、<InlineMath math="S^{-1}B" /> は <InlineMath math="S^{-1}A" /> 上整である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x \in B" /> の関係式を <InlineMath math="J" /> を法として読めばよい。</p>
                <p className="mt-2">(2) <InlineMath math="x/s" /> について、<InlineMath math="x" /> の関係式を <InlineMath math="s^n" /> で割ると次を得る。</p>
                <BlockMath math="\Big( \frac{x}{s} \Big)^n + \frac{a_1}{s} \Big( \frac{x}{s} \Big)^{n-1} + \cdots + \frac{a_n}{s^n} = 0" />
                <p className="mt-2">係数は <InlineMath math="S^{-1}A" /> に入る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">剰余をとっても整であることが保たれるので、有限性も受け継がれます。たとえば、ガウス整数環を素数で割った環は、素数を法とする剰余体の上で有限です。</p>

            <ContentBox type="example" title="Example 2.1-3 (ガウス整数環の剰余)">
                <p><InlineMath math="\mathbb{Z}[i]" /> は <InlineMath math="\mathbb{Z}" /> 上整なので、<InlineMath math="\mathbb{Z}[i]/(5)" /> は <InlineMath math="\mathbb{F}_5" /> 上整である。<InlineMath math="x^2 + 1 = (x - 2)(x + 2)" /> より、<InlineMath math="\mathbb{Z}[i]/(5) \cong \mathbb{F}_5 \times \mathbb{F}_5" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">整従属は、代数的整数論と代数幾何の両方の出発点です。似た言葉の使い分けを整理しておきます。</p>

            <ContentBox type="remark" title="整と有限と代数的">
                <p><InlineMath math="A" /> と <InlineMath math="B" /> が体なら、整であることは代数的であることと同じです。また幾何学では、有限な環の拡大は、各点の上に有限個の点がある写像に対応します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、整な元を定義し、有限性による特徴づけを得ました。次の節では、整な元をすべて集める操作を考えます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="x" /> が <InlineMath math="A" /> 上整とは、<InlineMath math="A" /> 係数のモニックな多項式の根であることである。</li>
                    <li><InlineMath math="x" /> が整であることは、<InlineMath math="A[x]" /> が有限生成 <InlineMath math="A" /> 加群であることと同値である。</li>
                    <li>整な元の全体は環をなし、整拡大は推移的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
