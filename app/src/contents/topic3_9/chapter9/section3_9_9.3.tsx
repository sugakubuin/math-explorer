import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertBasisTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}[x]" /> や <InlineMath math="K[x, y]" /> は PID ではないので、前節までの結果からはネーター環かどうか分かりません。この節では、ネーター環上の多項式環が再びネーター環であるというヒルベルトの基底定理を証明します。これにより、多変数多項式環とその剰余環という、代数幾何や数論で扱う環の多くがネーター環であることが分かります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底定理</h2>

            <p className="leading-relaxed">
                証明では、イデアルに属する多項式の最高次係数を集めたものが <InlineMath math="R" /> のイデアルの列をなすことを利用します。
            </p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (ヒルベルトの基底定理)">
                <p><InlineMath math="R" /> がネーター環ならば、多項式環 <InlineMath math="R[x]" /> もネーター環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R[x]" /> のイデアル <InlineMath math="I" /> が有限生成でないと仮定して矛盾を導く。<InlineMath math="f_1 \in I" /> を次数が最小の <InlineMath math="0" /> でない元とする。<InlineMath math="f_1, \ldots, f_k" /> が選べたとすると、<InlineMath math="(f_1, \ldots, f_k) \neq I" /> なので、<InlineMath math="I \setminus (f_1, \ldots, f_k)" /> の元で次数が最小のものを <InlineMath math="f_{k+1}" /> とする。<InlineMath math="d_k = \deg f_k" />、<InlineMath math="a_k" /> を <InlineMath math="f_k" /> の最高次係数とする。<InlineMath math="f_{k+1}" /> は <InlineMath math="I \setminus (f_1, \ldots, f_{k-1})" /> にも属するので、<InlineMath math="f_k" /> の選び方から <InlineMath math="d_1 \leq d_2 \leq \cdots" /> である。</p>
                <p className="mt-2"><InlineMath math="R" /> のイデアルの増大列 <InlineMath math="(a_1) \subset (a_1, a_2) \subset \cdots" /> は、Theorem 9.2-1 より停止する。よってある <InlineMath math="N" /> で <InlineMath math="a_{N+1} \in (a_1, \ldots, a_N)" /> となり、<InlineMath math="\displaystyle a_{N+1} = \sum_{i=1}^{N} r_i a_i" />（<InlineMath math="r_i \in R" />）と書ける。そこで</p>
                <BlockMath math="g = f_{N+1} - \sum_{i=1}^{N} r_i x^{d_{N+1} - d_i} f_i" />
                <p>とおく。<InlineMath math="d_i \leq d_{N+1}" /> なので右辺の和は <InlineMath math="R[x]" /> の元であり、その <InlineMath math="x^{d_{N+1}}" /> の係数は <InlineMath math="\displaystyle \sum_i r_i a_i = a_{N+1}" /> である。よって <InlineMath math="g" /> の <InlineMath math="x^{d_{N+1}}" /> の係数は <InlineMath math="0" /> で、<InlineMath math="g = 0" /> か <InlineMath math="\deg g < d_{N+1}" /> である。一方、和の部分は <InlineMath math="(f_1, \ldots, f_N)" /> に属し、<InlineMath math="f_{N+1}" /> は属さないので、<InlineMath math="g \in I \setminus (f_1, \ldots, f_N)" /> であり <InlineMath math="g \neq 0" /> である。これは <InlineMath math="f_{N+1}" /> の次数の最小性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の要点は、イデアルの元の最高次係数が <InlineMath math="R" /> のイデアルをなし、その有限生成性が <InlineMath math="I" /> の有限生成性に持ち上がることです。具体例で、次数ごとの最高次係数のイデアルを計算してみます。
            </p>

            <ContentBox type="example" title={<span>Example 9.3-1 (<InlineMath math="(2x, x^2)" /> の最高次係数のイデアル)</span>}>
                <p><InlineMath math="\mathbb{Z}[x]" /> のイデアル <InlineMath math="I = (2x, x^2)" /> について、<InlineMath math="d \geq 0" /> に対し</p>
                <BlockMath math="L_d = \{0\} \cup \{\, f \text{ の最高次係数} \mid f \in I,\ \deg f = d \,\}" />
                <p>とおく。まず <InlineMath math="I" /> を具体的に求める。<InlineMath math="f = 2xg + x^2h" />（<InlineMath math="g, h \in \mathbb{Z}[x]" />）の定数項は <InlineMath math="0" />、<InlineMath math="x" /> の係数は <InlineMath math="2g(0)" /> で偶数である。逆に、定数項が <InlineMath math="0" /> で <InlineMath math="x" /> の係数 <InlineMath math="c" /> が偶数の <InlineMath math="f" /> は、<InlineMath math="f = (c/2) \cdot 2x + x^2 h" /> と書けるので <InlineMath math="I" /> に属する。よって</p>
                <BlockMath math="I = \{\, f \mid f(0) = 0,\ x \text{ の係数が偶数} \,\}" />
                <p>である。これから <InlineMath math="L_0 = \{0\}" />、<InlineMath math="L_1 = (2)" />、<InlineMath math="d \geq 2" /> では <InlineMath math="x^d \in I" /> なので <InlineMath math="L_d = \mathbb{Z}" /> である。各 <InlineMath math="L_d" /> は <InlineMath math="\mathbb{Z}" /> のイデアルで、<InlineMath math="f \in I" /> なら <InlineMath math="xf \in I" /> なので <InlineMath math="L_d \subset L_{d+1}" /> となり、増大列 <InlineMath math="\{0\} \subset (2) \subset \mathbb{Z} = \mathbb{Z} = \cdots" /> は <InlineMath math="d = 2" /> で停止する。停止するまでの各段の生成元に対応する <InlineMath math="2x" /> と <InlineMath math="x^2" /> が <InlineMath math="I" /> を生成している。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">系と応用</h2>

            <p className="leading-relaxed">
                基底定理を繰り返し適用すると、多変数の多項式環に結論が広がります。
            </p>

            <ContentBox type="corollary" title="Corollary 9.3-1 (多変数多項式環とその剰余環)">
                <p><InlineMath math="R" /> がネーター環ならば、<InlineMath math="R[x_1, \ldots, x_n]" /> とその任意の剰余環 <InlineMath math="R[x_1, \ldots, x_n]/I" /> はネーター環である。特に、体 <InlineMath math="K" /> 上の <InlineMath math="K[x_1, \ldots, x_n]" />、<InlineMath math="\mathbb{Z}[x_1, \ldots, x_n]" /> とそれらの剰余環はネーター環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 1" /> は Theorem 9.3-1 である。<InlineMath math="R[x_1, \ldots, x_n]" /> は <InlineMath math="R[x_1, \ldots, x_{n-1}]" /> 上の <InlineMath math="x_n" /> の多項式環と自然に同一視できるので、帰納法の仮定と Theorem 9.3-1 よりネーター環である。剰余環については Proposition 9.2-1 による。体と <InlineMath math="\mathbb{Z}" /> はネーター環なので（Example 9.2-1）、後半が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この系によって、多項式の方程式で定義される環がネーター環であることが直ちに分かります。
            </p>

            <ContentBox type="example" title={<span>Example 9.3-2 (<InlineMath math="\mathbb{Z}[x, y]/(xy - 1)" />)</span>}>
                <p><InlineMath math="\mathbb{Z}[x, y]" /> は Corollary 9.3-1 よりネーター環なので、その剰余環 <InlineMath math="A = \mathbb{Z}[x, y]/(xy - 1)" /> もネーター環である。<InlineMath math="A" /> では <InlineMath math="\bar{x}\bar{y} = 1" /> なので <InlineMath math="\bar{x}" /> は単元である。代入準同型 <InlineMath math="\mathbb{Z}[x, y] \to \mathbb{Z}[x]_x" />、<InlineMath math="x \mapsto x/1" />、<InlineMath math="y \mapsto 1/x" /> は <InlineMath math="xy - 1" /> を <InlineMath math="0" /> に写すので、<InlineMath math="A" /> から局所化 <InlineMath math="\mathbb{Z}[x]_x" />（<InlineMath math="x" /> の逆元を添加した環）への全射が得られる。<InlineMath math="\mathbb{Z}[x]_x" /> のネーター性は、Proposition 9.2-2 からも確かめられる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-3 (無限個の生成元の整理)">
                <p><InlineMath math="\mathbb{Q}[x, y]" /> のイデアル <InlineMath math="I" /> を、無限個の多項式 <InlineMath math="x^n(y - 1)" />（<InlineMath math="n \geq 1" />）で生成されるものとする。<InlineMath math="n \geq 2" /> のとき</p>
                <BlockMath math="x^n(y - 1) = x^{n-1} \cdot x(y - 1) \in (x(y - 1))" />
                <p>なので、<InlineMath math="I = (x(y - 1))" /> である。このように、無限個の元で与えられたイデアルも、ネーター環の中では有限個の生成元で表せる。一般には、無限個の生成元 <InlineMath math="g_1, g_2, \ldots" /> に対し、増大列 <InlineMath math="(g_1) \subset (g_1, g_2) \subset \cdots" /> が停止する番号 <InlineMath math="N" /> までの <InlineMath math="g_1, \ldots, g_N" /> が <InlineMath math="I" /> を生成する。この例では <InlineMath math="N = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                基底定理は、もともと不変式論の問題を解くために証明されたものです。
            </p>

            <ContentBox type="remark" title="不変式論とグレブナー基底">
                <p>ヒルベルトは 1890 年に、多項式の不変式全体が有限個の不変式で生成されるという不変式論の基本問題を、この基底定理を用いて解決しました。生成元を具体的に構成せずに存在だけを示したこの証明は、当時「数学ではなく神学だ」と評されたと伝えられています。一方、生成元を具体的に計算する立場からは、多変数多項式の割り算を整備した<b>グレブナー基底</b>（Gröbner basis）の理論があり、イデアルの所属判定や連立代数方程式の解法をアルゴリズムとして実現します。これは A-8 計算代数で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヒルベルトの基底定理：ネーター環上の多項式環はネーター環である。</li>
                    <li>証明では、イデアルの元の最高次係数がなす <InlineMath math="R" /> のイデアルの昇鎖を用いる。</li>
                    <li><InlineMath math="R[x_1, \ldots, x_n]" /> とその剰余環はネーター環であり、特に体や <InlineMath math="\mathbb{Z}" /> 上の多変数多項式環の剰余環はネーター環である。</li>
                    <li>ネーター環のイデアルは、無限個の元で与えられても有限個の元で生成できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
