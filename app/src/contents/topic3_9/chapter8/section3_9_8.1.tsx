import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MultivariablePolynomialRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="x^2 + y^2 - 1" /> のような複数の変数をもつ多項式は、1 変数多項式環を繰り返し作ることで扱えます。この節では多変数多項式環を定義し、単項式による表示の一意性、整域性、普遍性を 1 変数の場合から導きます。以下、<InlineMath math="R" /> は可換環とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多変数多項式環の構成</h2>

            <p className="leading-relaxed">
                変数を 1 つずつ付け加えることで、多変数多項式環を帰納的に定義します。
            </p>

            <ContentBox type="definition" title={<span>Definition 8.1-1 (多変数多項式環 <InlineMath math="R[x_1, \ldots, x_n]" />)</span>}>
                <p><InlineMath math="R[x_1] " /> を 1 変数多項式環とし、<InlineMath math="n \geq 2" /> について</p>
                <BlockMath math="R[x_1, \ldots, x_n] = R[x_1, \ldots, x_{n-1}][x_n]" />
                <p>と帰納的に定める。これを <InlineMath math="R" /> 上の <InlineMath math="n" /> <b>変数多項式環</b>という。<InlineMath math="\alpha = (\alpha_1, \ldots, \alpha_n) \in \mathbb{Z}_{\geq 0}^n" /> について <InlineMath math="x^\alpha = x_1^{\alpha_1} \cdots x_n^{\alpha_n}" /> を<b>単項式</b>（monomial）、<InlineMath math="|\alpha| = \alpha_1 + \cdots + \alpha_n" /> をその次数という。<InlineMath math="0" /> でない多項式に現れる単項式の次数の最大値を<b>全次数</b>（total degree）といい、<InlineMath math="\deg f" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 8.1-1 (<InlineMath math="\mathbb{Z}[x, y]" /> での計算)</span>}>
                <p><InlineMath math="\mathbb{Z}[x, y]" /> で</p>
                <BlockMath math="\begin{aligned} (x + y)(x - y + 1) &= x^2 - xy + x + xy - y^2 + y \\ &= x^2 - y^2 + x + y \end{aligned}" />
                <p>である。両因子の全次数は 1 で、積の全次数は 2 である。<InlineMath math="x^3 y^2 + xy" /> の全次数は 5 であり、<InlineMath math="y" /> についての次数（<InlineMath math="\mathbb{Z}[x][y]" /> の元としての次数）は 2 である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                帰納的な定義から、多変数多項式は単項式の一次結合として一意に表されます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (単項式による表示)">
                <p><InlineMath math="R[x_1, \ldots, x_n]" /> の任意の元は、有限個を除いて <InlineMath math="0" /> の係数 <InlineMath math="a_\alpha \in R" /> を用いて <InlineMath math="\displaystyle \sum_\alpha a_\alpha x^\alpha" /> とただ 1 通りに書ける。積は <InlineMath math="x^\alpha x^\beta = x^{\alpha + \beta}" /> を分配法則で広げたものである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 1" /> は Definition 4.1-1 そのものである。<InlineMath math="A = R[x_1, \ldots, x_{n-1}]" /> とすると、<InlineMath math="f \in A[x_n]" /> は <InlineMath math="\displaystyle f = \sum_k f_k x_n^k" />（<InlineMath math="f_k \in A" />）とただ 1 通りに書け、帰納法の仮定より各 <InlineMath math="f_k" /> は <InlineMath math="x_1, \ldots, x_{n-1}" /> の単項式の一次結合としてただ 1 通りに書ける。両者を合わせると主張を得る。積の公式は <InlineMath math="A[x_n]" /> の積が <InlineMath math="x_n^k x_n^l = x_n^{k+l}" /> を満たすことと帰納法の仮定から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題により、変数を付け加える順序は本質的ではありません。
            </p>

            <ContentBox type="example" title="Example 8.1-2 (変数の順序)">
                <p><InlineMath math="R[x][y]" /> の元 <InlineMath math="(1 + x)y^2 + x^2 y" /> は、単項式で書くと <InlineMath math="y^2 + xy^2 + x^2 y" /> である。これを <InlineMath math="x" /> について整理すると <InlineMath math="y \cdot x^2 + y^2 \cdot x + y^2" /> となり、<InlineMath math="R[y][x]" /> の元とみなせる。Proposition 8.1-1 より、どちらの環も単項式 <InlineMath math="x^i y^j" /> の一次結合全体に同じ積を入れたものなので、<InlineMath math="R[x][y] = R[y][x] = R[x, y]" /> と同一視できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整域性と普遍性</h2>

            <p className="leading-relaxed">
                1 変数の結果（Theorem 4.1-1）を繰り返し使うと、整域性が引き継がれることが分かります。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (多変数多項式環の整域性)">
                <p><InlineMath math="R" /> が整域ならば、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="R[x_1, \ldots, x_n]" /> は整域であり、その単元群は <InlineMath math="R^\times" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="0" /> でない <InlineMath math="f, g" /> について、全次数は <InlineMath math="\deg(fg) = \deg f + \deg g" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="n" /> についての帰納法で示す。<InlineMath math="A = R[x_1, \ldots, x_{n-1}]" /> が整域で <InlineMath math="A^\times = R^\times" /> なら、Theorem 4.1-1 より <InlineMath math="A[x_n]" /> は整域で、単元群は <InlineMath math="A^\times = R^\times" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> の全次数 <InlineMath math="d" /> の単項式の部分を <InlineMath math="f_d" /> とし、<InlineMath math="g" /> についても同様に <InlineMath math="g_e" /> とする。<InlineMath math="fg" /> の次数 <InlineMath math="d + e" /> の部分は <InlineMath math="f_d g_e" /> であり、それより次数の高い単項式は現れない。(1) より <InlineMath math="f_d g_e \neq 0" /> なので、<InlineMath math="\deg(fg) = d + e" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                多項式環の普遍性（Theorem 4.2-1）も、多変数に拡張されます。各変数に好きな値を代入できるということです。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-2 (多変数多項式環の普遍性)">
                <p>可換環の準同型 <InlineMath math="\varphi : R \to S" /> と <InlineMath math="s_1, \ldots, s_n \in S" /> について、<InlineMath math="\varphi" /> を延長し、<InlineMath math="x_i \mapsto s_i" /> となる環準同型 <InlineMath math="\Phi : R[x_1, \ldots, x_n] \to S" /> がただ 1 つ存在する。それは <InlineMath math="\Phi(\sum a_\alpha x^\alpha) = \sum \varphi(a_\alpha) s_1^{\alpha_1} \cdots s_n^{\alpha_n}" /> で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。帰納法の仮定より、<InlineMath math="\varphi" /> を延長し <InlineMath math="x_i \mapsto s_i" />（<InlineMath math="i < n" />）となる準同型 <InlineMath math="\Phi' : R[x_1, \ldots, x_{n-1}] \to S" /> がただ 1 つ存在する。Theorem 4.2-1 を <InlineMath math="\Phi'" /> と <InlineMath math="s_n" /> に適用すると、<InlineMath math="\Phi'" /> を延長し <InlineMath math="x_n \mapsto s_n" /> となる準同型 <InlineMath math="\Phi" /> がただ 1 つ得られる。条件を満たす準同型は <InlineMath math="R[x_1, \ldots, x_{n-1}]" /> 上で <InlineMath math="\Phi'" /> に一致しなければならないので、一意性も従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                1 変数の場合と大きく異なるのは、体上でも PID にならないことです。
            </p>

            <ContentBox type="example" title={<span>Example 8.1-3 (<InlineMath math="F[x, y]" /> は PID でない)</span>}>
                <p>体 <InlineMath math="F" /> 上の <InlineMath math="F[x, y]" /> のイデアル <InlineMath math="I = (x, y)" /> を考える。<InlineMath math="I" /> の元 <InlineMath math="xf + yg" /> は定数項が <InlineMath math="0" /> なので <InlineMath math="1 \notin I" /> である。<InlineMath math="I = (d)" /> と仮定する。<InlineMath math="x = dg" /> より、Theorem 8.1-1 (2) から <InlineMath math="\deg d \leq 1" /> である。<InlineMath math="\deg d = 0" /> なら <InlineMath math="d" /> は <InlineMath math="0" /> でない定数で単元となり、<InlineMath math="I" /> が全体になって矛盾する。<InlineMath math="\deg d = 1" /> なら <InlineMath math="g" /> は定数で <InlineMath math="d \sim x" /> であり、同様に <InlineMath math="d \sim y" /> である。すると <InlineMath math="x \sim y" />、すなわち <InlineMath math="y = cx" />（<InlineMath math="c \in F^\times" />）となり、Proposition 8.1-1 の一意性に反する。よって <InlineMath math="F[x, y]" /> は PID でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                多変数多項式環は、図形の研究と深く結びついています。
            </p>

            <ContentBox type="remark" title="多項式と図形">
                <p>多項式の組 <InlineMath math="f_1, \ldots, f_k \in \mathbb{C}[x_1, \ldots, x_n]" /> の共通零点の集合を代数多様体といいます。たとえば <InlineMath math="x^2 + y^2 - 1" /> の零点集合は円です。零点集合は多項式そのものではなく、それらが生成するイデアル <InlineMath math="(f_1, \ldots, f_k)" /> だけで決まるので、図形の性質をイデアルの性質として調べることができます。Example 8.1-3 のイデアル <InlineMath math="(x, y)" /> は原点に対応する極大イデアルです。この方向は 4-13 代数幾何I で展開されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="R[x_1, \ldots, x_n] = R[x_1, \ldots, x_{n-1}][x_n]" /> と帰納的に定義し、元は単項式の一次結合として一意に書ける。</li>
                    <li><InlineMath math="R" /> が整域なら多変数多項式環も整域で、全次数は積で加法的、単元群は <InlineMath math="R^\times" /> である。</li>
                    <li>普遍性：各変数の行き先を自由に指定した準同型がただ 1 つ存在する。</li>
                    <li>体上の 2 変数多項式環 <InlineMath math="F[x, y]" /> は PID でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
