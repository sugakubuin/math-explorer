import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CanonicalFormsOfLinearMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="k[x]" /> は PID であり、線形変換を備えたベクトル空間は <InlineMath math="k[x]" />-加群でした（Proposition 10.1-2）。この節では、構造定理を <InlineMath math="k[x]" />-加群に適用して、行列の有理標準形とジョルダン標準形を導きます。行列の相似という線形代数の問題が、加群の同型という環論の問題に言い換えられるのです。<InlineMath math="k" /> は体、<InlineMath math="A" /> は <InlineMath math="k" /> の元を成分とする <InlineMath math="n" /> 次正方行列とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="k[x]" />-加群としての線形変換</h2>

            <p className="leading-relaxed">
                <InlineMath math="k^n" /> に <InlineMath math="x \cdot v = Av" /> で <InlineMath math="k[x]" />-加群の構造を入れたものを <InlineMath math="V_A" /> と書きます。この加群の表示行列は、特性多項式の計算に現れる行列 <InlineMath math="xI - A" /> です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 11.5-1 (<InlineMath math="V_A" /> の表示行列)</span>}>
                <p><InlineMath math="k[x]" />-加群 <InlineMath math="V_A" /> は、<InlineMath math="k[x]" /> の元を成分とする行列 <InlineMath math="xI - A" /> を表示行列にもつ。すなわち</p>
                <BlockMath math="V_A \cong k[x]^n / (xI - A)k[x]^n" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e_1, \ldots, e_n" /> を <InlineMath math="k[x]^n" /> の標準基底とし、<InlineMath math="\varphi : k[x]^n \to V_A" /> を <InlineMath math="\displaystyle \varphi(\sum_i f_i e_i) = \sum_i f_i(A) e_i" /> で定める。<InlineMath math="\varphi" /> は <InlineMath math="k[x]" />-加群の準同型で、定数ベクトルを見れば全射である。<InlineMath math="K = (xI - A)k[x]^n" /> とおく。<InlineMath math="xI - A" /> の第 <InlineMath math="j" /> 列は <InlineMath math="\displaystyle c_j = xe_j - \sum_i a_{ij} e_i" /> で、<InlineMath math="\displaystyle \varphi(c_j) = Ae_j - \sum_i a_{ij} e_i = 0" /> なので、<InlineMath math="K \subset \ker\varphi" /> である。</p>
                <p className="mt-2">次に、任意の元が <InlineMath math="K" /> を法として定数ベクトル（<InlineMath math="k^n" /> の元）と合同であることを示す。<InlineMath math="\displaystyle xe_j \equiv \sum_i a_{ij} e_i" />（mod <InlineMath math="K" />）なので、<InlineMath math="x" /> 倍は定数ベクトルを定数ベクトルに合同な元に写す。帰納的に <InlineMath math="x^d e_j" /> も定数ベクトルと合同であり、一次結合をとって主張を得る。よって <InlineMath math="\dim_k k[x]^n/K \leq n" /> である。</p>
                <p className="mt-2"><InlineMath math="\varphi" /> は <InlineMath math="k" />-線形な全射 <InlineMath math="k[x]^n/K \to V_A" /> を誘導し、<InlineMath math="\dim_k V_A = n" /> なので、これは次元 <InlineMath math="n" /> の空間の間の同型である。したがって <InlineMath math="\ker\varphi = K" /> であり、準同型定理より主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                表示行列 <InlineMath math="xI - A" /> のスミス標準形を求めれば、構造定理により <InlineMath math="V_A" /> の構造が分かります。
            </p>

            <ContentBox type="example" title="Example 11.5-1 (回転行列の加群)">
                <p><InlineMath math="A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />（<InlineMath math="k = \mathbb{R}" />）について</p>
                <BlockMath math="xI - A = \begin{pmatrix} x & 1 \\ -1 & x \end{pmatrix}" />
                <p>である。成分に単元 <InlineMath math="1" /> があるので <InlineMath math="D_1 = 1" />、<InlineMath math="D_2 = x^2 + 1" /> であり、スミス標準形は <InlineMath math="\mathrm{diag}(1, x^2 + 1)" /> である。よって</p>
                <BlockMath math="V_A \cong \mathbb{R}[x]/(1) \oplus \mathbb{R}[x]/(x^2 + 1) = \mathbb{R}[x]/(x^2 + 1)" />
                <p>である。<InlineMath math="V_A" /> は巡回加群で、Example 10.1-3 で見たように <InlineMath math="x^2 + 1" /> で消える。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="V_A" /> は有限次元なので、構造定理の自由な部分 <InlineMath math="k[x]^r" />（無限次元）は現れず、<InlineMath math="V_A" /> は巡回加群 <InlineMath math="k[x]/(f)" /> の直和になります。<InlineMath math="k[x]/(f)" /> 上の <InlineMath math="x" /> 倍の行列を定めておきます。
            </p>

            <ContentBox type="definition" title="Definition 11.5-1 (不変因子とコンパニオン行列)">
                <p>(1) <InlineMath math="xI - A" /> のスミス標準形の対角成分のうち、単元でないものをモニックにとったもの <InlineMath math="d_1 \mid d_2 \mid \cdots \mid d_k" /> を <InlineMath math="A" /> の<b>不変因子</b>（invariant factor）という。構造定理より <InlineMath math="\displaystyle V_A \cong \bigoplus_i k[x]/(d_i)" /> である。</p>
                <p className="mt-2">(2) モニックな <InlineMath math="f = x^m + c_{m-1}x^{m-1} + \cdots + c_1 x + c_0" /> に対し、次の <InlineMath math="m" /> 次正方行列を <InlineMath math="f" /> の<b>コンパニオン行列</b>（companion matrix）という。</p>
                <BlockMath math="C(f) = \begin{pmatrix} 0 & 0 & \cdots & 0 & -c_0 \\ 1 & 0 & \cdots & 0 & -c_1 \\ 0 & 1 & \cdots & 0 & -c_2 \\ \vdots & & \ddots & & \vdots \\ 0 & 0 & \cdots & 1 & -c_{m-1} \end{pmatrix}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 11.5-2 (<InlineMath math="x^3 - 2x + 1" /> のコンパニオン行列)</span>}>
                <p><InlineMath math="f = x^3 - 2x + 1" /> は <InlineMath math="c_0 = 1" />、<InlineMath math="c_1 = -2" />、<InlineMath math="c_2 = 0" /> なので</p>
                <BlockMath math="C(f) = \begin{pmatrix} 0 & 0 & -1 \\ 1 & 0 & 2 \\ 0 & 1 & 0 \end{pmatrix}" />
                <p>である。特性多項式を第 1 行で展開すると</p>
                <BlockMath math="\begin{aligned} \det(xI - C(f)) &= \det \begin{pmatrix} x & 0 & 1 \\ -1 & x & -2 \\ 0 & -1 & x \end{pmatrix} \\ &= x(x^2 - 2) + 1 \cdot (1 - 0) \\ &= x^3 - 2x + 1 \end{aligned}" />
                <p>となり、<InlineMath math="f" /> に一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有理標準形とジョルダン標準形</h2>

            <p className="leading-relaxed">
                <InlineMath math="k[x]/(f)" />（<InlineMath math="\deg f = m" />）は <InlineMath math="1, x, \ldots, x^{m-1}" /> を <InlineMath math="k" /> 上の基底にもちます（除法の原理、Theorem 4.1-2）。この基底で <InlineMath math="x" /> 倍を表すと、<InlineMath math="x \cdot x^i = x^{i+1}" />（<InlineMath math="i < m - 1" />）、<InlineMath math="x \cdot x^{m-1} = -c_0 - c_1 x - \cdots - c_{m-1}x^{m-1}" /> なので、その行列はちょうど <InlineMath math="C(f)" /> になります。
            </p>

            <ContentBox type="theorem" title="Theorem 11.5-1 (有理標準形)">
                <p><InlineMath math="A" /> の不変因子を <InlineMath math="d_1, \ldots, d_k" /> とすると、<InlineMath math="A" /> はブロック対角行列</p>
                <BlockMath math="C(d_1) \oplus C(d_2) \oplus \cdots \oplus C(d_k)" />
                <p>に相似である（<b>有理標準形</b>、rational canonical form）。また、2 つの <InlineMath math="n" /> 次正方行列 <InlineMath math="A, B" /> が相似であることと、不変因子が一致することは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 11.5-1、Theorem 11.2-1、Theorem 11.3-1 より <InlineMath math="\displaystyle V_A \cong \bigoplus_i k[x]/(d_i)" /> である（自由な部分は有限次元性から現れない）。右辺の各成分で基底 <InlineMath math="1, x, \ldots" /> をとり、それらを並べた右辺全体の基底を同型で <InlineMath math="V_A = k^n" /> に移す。この基底で <InlineMath math="v \mapsto Av" />（<InlineMath math="x" /> 倍）を表すと、上で見たとおり <InlineMath math="\displaystyle \bigoplus_i C(d_i)" /> になるので、<InlineMath math="A" /> はこれに相似である。</p>
                <p className="mt-2">後半：<InlineMath math="B = P^{-1}AP" /> なら、<InlineMath math="v \mapsto P^{-1}v" /> は <InlineMath math="P^{-1}(Av) = B(P^{-1}v)" /> を満たす <InlineMath math="k" />-線形同型なので、<InlineMath math="k[x]" />-加群の同型 <InlineMath math="V_A \cong V_B" /> である。逆に <InlineMath math="k[x]" />-加群の同型 <InlineMath math="V_A \to V_B" /> は <InlineMath math="x" /> 倍と可換な <InlineMath math="k" />-線形同型、すなわち <InlineMath math="P^{-1}A = BP^{-1}" /> となる可逆行列 <InlineMath math="P^{-1}" /> である。よって相似は <InlineMath math="V_A \cong V_B" /> と同値であり、Theorem 11.3-1 の一意性より、不変因子の一致と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="k" /> が代数閉体なら、<InlineMath math="k[x]" /> の既約元は 1 次式だけなので、素因子はすべて <InlineMath math="(x - \lambda)^e" /> の形になります。素因子版の構造定理からジョルダン標準形が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.5-2 (ジョルダン標準形)">
                <p><InlineMath math="k" /> を代数閉体とする。<InlineMath math="A" /> は、ジョルダン細胞</p>
                <BlockMath math="J(\lambda, e) = \begin{pmatrix} \lambda & 1 & & \\ & \lambda & \ddots & \\ & & \ddots & 1 \\ & & & \lambda \end{pmatrix} \quad (e \text{ 次})" />
                <p>の直和 <InlineMath math="J(\lambda_1, e_1) \oplus \cdots \oplus J(\lambda_t, e_t)" /> に相似であり、ジョルダン細胞の組は並べ替えを除いて一意である。ここで <InlineMath math="(x - \lambda_i)^{e_i}" /> は <InlineMath math="V_A" /> の素因子である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 11.3-2 より <InlineMath math="\displaystyle V_A \cong \bigoplus_i k[x]/((x - \lambda_i)^{e_i})" /> である。<InlineMath math="N = k[x]/((x - \lambda)^e)" /> で <InlineMath math="v_j = (x - \lambda)^{e - j}" />（<InlineMath math="1 \leq j \leq e" />）とおく。<InlineMath math="1, (x - \lambda), \ldots, (x - \lambda)^{e-1}" /> も <InlineMath math="N" /> の基底である（<InlineMath math="x" /> の冪との間の変換行列が対角成分 <InlineMath math="1" /> の三角行列になる）。<InlineMath math="(x - \lambda)v_j = (x - \lambda)^{e - j + 1}" /> は <InlineMath math="j \geq 2" /> なら <InlineMath math="v_{j-1}" />、<InlineMath math="j = 1" /> なら <InlineMath math="(x - \lambda)^e = 0" /> である。よって</p>
                <BlockMath math="x \cdot v_1 = \lambda v_1, \quad x \cdot v_j = \lambda v_j + v_{j-1} \ (j \geq 2)" />
                <p>であり、この基底での <InlineMath math="x" /> 倍の行列は <InlineMath math="J(\lambda, e)" /> である。各成分の基底を並べると、有理標準形と同様に <InlineMath math="A" /> が <InlineMath math="\displaystyle \bigoplus_i J(\lambda_i, e_i)" /> に相似であることが分かる。一意性は、相似な行列の <InlineMath math="V_A" /> が同型であることと、素因子の一意性（Theorem 11.3-2）から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                2 次の行列で、不変因子・有理標準形・ジョルダン標準形を一度に求めてみます。
            </p>

            <ContentBox type="example" title="Example 11.5-3 (標準形の計算)">
                <p><InlineMath math="A = \begin{pmatrix} 3 & 1 \\ -1 & 1 \end{pmatrix}" />（<InlineMath math="k = \mathbb{C}" />）について</p>
                <BlockMath math="xI - A = \begin{pmatrix} x - 3 & -1 \\ 1 & x - 1 \end{pmatrix}" />
                <p>である。成分に単元があるので <InlineMath math="D_1 = 1" /> であり、</p>
                <BlockMath math="\begin{aligned} D_2 &= (x - 3)(x - 1) + 1 \\ &= x^2 - 4x + 4 = (x - 2)^2 \end{aligned}" />
                <p>である。よってスミス標準形は <InlineMath math="\mathrm{diag}(1, (x - 2)^2)" /> で、不変因子は <InlineMath math="(x - 2)^2 = x^2 - 4x + 4" /> だけである。有理標準形とジョルダン標準形は</p>
                <BlockMath math="C(x^2 - 4x + 4) = \begin{pmatrix} 0 & -4 \\ 1 & 4 \end{pmatrix}, \quad J(2, 2) = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}" />
                <p>である。実際 <InlineMath math="A - 2I = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix} \neq 0" /> で、<InlineMath math="(A - 2I)^2 = 0" /> となることが確かめられ、<InlineMath math="A" /> は対角化できない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                不変因子の言葉で、特性多項式と最小多項式を表すことができます。
            </p>

            <ContentBox type="corollary" title="Corollary 11.5-1 (ケーリー＝ハミルトンの定理)">
                <p><InlineMath math="A" /> の不変因子を <InlineMath math="d_1 \mid \cdots \mid d_k" /> とする。</p>
                <p className="mt-2">(1) 特性多項式は <InlineMath math="\chi_A(x) = \det(xI - A) = d_1 d_2 \cdots d_k" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f(A) = 0" /> となるモニックな多項式 <InlineMath math="f" /> のうち次数最小のもの（最小多項式）は <InlineMath math="d_k" /> である。</p>
                <p className="mt-2">特に <InlineMath math="d_k \mid \chi_A" /> なので <InlineMath math="\chi_A(A) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="n" /> 次正方行列 <InlineMath math="xI - A" /> の <InlineMath math="n" /> 次小行列式は <InlineMath math="\det(xI - A)" /> だけなので、<InlineMath math="D_n(xI - A) \sim \chi_A" /> である。Proposition 11.2-1 より <InlineMath math="D_n" /> はスミス標準形の対角成分の積と同伴であり、それは単元を除いて <InlineMath math="d_1 \cdots d_k" /> である（<InlineMath math="\chi_A \neq 0" /> なので対角成分に <InlineMath math="0" /> はない）。両辺ともモニックなので等しい。</p>
                <p className="mt-2">(2) <InlineMath math="f(A) = 0" /> は、<InlineMath math="f" /> が <InlineMath math="V_A" /> のすべての元を <InlineMath math="0" /> にすることと同値であり、<InlineMath math="\displaystyle V_A \cong \bigoplus_i k[x]/(d_i)" /> のもとでは、<InlineMath math="f" /> がすべての <InlineMath math="k[x]/(d_i)" /> の元 <InlineMath math="\bar{1}" /> を消す、すなわち <InlineMath math="d_i \mid f" />（すべての <InlineMath math="i" />）と同値である。<InlineMath math="d_1 \mid \cdots \mid d_k" /> なので、これは <InlineMath math="d_k \mid f" /> と同値である。よって最小多項式は <InlineMath math="d_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                線形代数で学んだジョルダン標準形と比べてみましょう。
            </p>

            <ContentBox type="remark" title="線形代数のジョルダン標準形との比較">
                <p>2-1 線形代数学II では、一般固有空間への分解と冪零行列の標準形を組み合わせてジョルダン標準形を導き（Theorem 7.2-1）、ケーリー＝ハミルトンの定理（Theorem 7.3-1）を行列式の計算から示しました。ここでの導出では、一般固有空間への分解が素因子版の構造定理の「素元ごとの分解」に、冪零部分の標準形が <InlineMath math="k[x]/((x - \lambda)^e)" /> の基底の選び方に対応しています。さらに有理標準形は代数閉体でない体の上でも使え、相似の判定が <InlineMath math="xI - A" /> のスミス標準形の計算という有限の手続きに帰着される点が、この方法の利点です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§11.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>行列 <InlineMath math="A" /> の定める <InlineMath math="k[x]" />-加群 <InlineMath math="V_A" /> は <InlineMath math="xI - A" /> を表示行列にもつ。</li>
                    <li><InlineMath math="xI - A" /> のスミス標準形から不変因子が定まり、<InlineMath math="A" /> は不変因子のコンパニオン行列の直和に相似である（有理標準形）。相似であることは不変因子の一致と同値である。</li>
                    <li>代数閉体上では、素因子 <InlineMath math="(x - \lambda)^e" /> からジョルダン細胞が得られ、ジョルダン標準形が導かれる。</li>
                    <li>特性多項式は不変因子の積、最小多項式は最後の不変因子であり、ケーリー＝ハミルトンの定理が従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
