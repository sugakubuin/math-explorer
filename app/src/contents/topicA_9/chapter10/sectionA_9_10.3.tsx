import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SemidefiniteProgramming() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この節では、変数がベクトルでなく、対称行列である最適化問題を調べます。制約は、行列が半正定値である（固有値がすべて 0 以上である）ことです。半正定値行列の集合は、錐をなし、しかも自己双対です。したがって、§10.1 の一般論が、そのまま使えます。このような問題を、半正定値計画問題といいます。</p>

            <p className="leading-relaxed">半正定値計画問題は、線形計画問題も、二次錐計画問題も含む、さらに表現力の高い問題です。その表現力を支える道具が、シューア補行列です。この節では、半正定値錐の性質、半正定値計画問題の定式化、シューア補行列による二次錐の表現、そして強双対性を示します。以下で、<InlineMath math="\mathbb{S}^n" /> は、<InlineMath math="n \times n" /> の実対称行列全体の空間です。<InlineMath math="\mathbb{S}^n" /> には、内積 <InlineMath math="\displaystyle \langle A, B \rangle = \operatorname{tr}(A B) = \sum_{i, j} A_{ij} B_{ij}" /> を考えます。この内積で、<InlineMath math="\mathbb{S}^n" /> は、<InlineMath math="n(n+1)/2" /> 次元の、ユークリッド空間です。したがって、§10.1 の議論は、<InlineMath math="\mathbb{R}^n" /> を <InlineMath math="\mathbb{S}^n" /> に置き換えて、そのまま成り立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">半正定値錐</h2>

            <ContentBox type="definition" title="Definition 10.3-1 (半正定値錐)">
                <p>すべての <InlineMath math="v \in \mathbb{R}^n" /> で <InlineMath math="v^{\top} X v \ge 0" /> を満たす対称行列 <InlineMath math="X" /> を、<b>半正定値</b>（positive semidefinite）といい、<InlineMath math="X \succeq 0" /> と書く。その全体を、<b>半正定値錐</b> <InlineMath math="\mathbb{S}^n_{+}" /> という。<InlineMath math="v \ne 0" /> で <InlineMath math="v^{\top} X v > 0" /> のとき、<b>正定値</b>といい、<InlineMath math="X \succ 0" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.3-1 (半正定値行列の判定)">
                <p><InlineMath math="X = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> の固有値は 3 と 1 で、正定値である。<InlineMath math="Y = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" /> の固有値は 3 と <InlineMath math="-1" /> で、<InlineMath math="v = (1, -1)" /> で <InlineMath math="v^{\top} Y v = -2 < 0" /> となり、半正定値でない。<InlineMath math="Z = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}" /> の固有値は 2 と 0 で、半正定値だが、正定値ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">半正定値錐は、§10.1 の錐計画問題に必要な性質を、すべてもっています。</p>

            <ContentBox type="proposition" title="Proposition 10.3-1 (半正定値錐の性質)">
                <p><InlineMath math="\mathbb{S}^n_{+}" /> は、<InlineMath math="\mathbb{S}^n" /> の固有錐で、内部は正定値行列の全体である。また、自己双対である。</p>
                <BlockMath math="\left( \mathbb{S}^n_{+} \right)^{*} = \{ Y \in \mathbb{S}^n \mid \langle Y, X \rangle \ge 0 \ (\forall X \in \mathbb{S}^n_{+}) \} = \mathbb{S}^n_{+}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>錐であること：<InlineMath math="v^{\top} (t X + t' X') v = t v^{\top} X v + t' v^{\top} X' v \ge 0" /> である。閉集合であることは、各 <InlineMath math="v" /> で不等式が閉条件であることから従う。<InlineMath math="X, -X \in \mathbb{S}^n_{+}" /> ならば、固有値がすべて 0 なので <InlineMath math="X = 0" /> である。</p>
                <p className="mt-2">内部：<InlineMath math="X \succ 0" /> の最小固有値を <InlineMath math="\lambda > 0" /> とする。<InlineMath math="\|\Delta\|_{\mathrm{op}} < \lambda" /> の対称行列 <InlineMath math="\Delta" /> について、<InlineMath math="v^{\top} (X + \Delta) v \ge (\lambda - \|\Delta\|_{\mathrm{op}}) \|v\|^2 > 0" /> なので、<InlineMath math="X" /> は内点である。<InlineMath math="X \succeq 0" /> が特異ならば、<InlineMath math="X v = 0" />（<InlineMath math="v \ne 0" />）で、<InlineMath math="X - \varepsilon v v^{\top}" /> は、どんな <InlineMath math="\varepsilon > 0" /> でも半正定値でなく、<InlineMath math="X" /> は内点でない。</p>
                <p className="mt-2">自己双対性：<InlineMath math="X, Y \succeq 0" /> とし、<InlineMath math="\displaystyle X = \sum_i \lambda_i u_i u_i^{\top}" />（<InlineMath math="\lambda_i \ge 0" />）とスペクトル分解すると、<InlineMath math="\displaystyle \langle X, Y \rangle = \sum_i \lambda_i u_i^{\top} Y u_i \ge 0" /> である。逆に、<InlineMath math="Y \in (\mathbb{S}^n_{+})^{*}" /> のとき、<InlineMath math="X = v v^{\top} \succeq 0" /> を代入すると、<InlineMath math="v^{\top} Y v = \langle Y, v v^{\top} \rangle \ge 0" /> で、<InlineMath math="Y \succeq 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">半正定値錐に対する錐計画問題が、半正定値計画問題です。主問題は、線形な制約 <InlineMath math="\langle A_i, X \rangle = b_i" /> のもとで、線形な目的関数を、半正定値行列 <InlineMath math="X" /> について最小化します。</p>

            <ContentBox type="definition" title="Definition 10.3-2 (半正定値計画問題)">
                <p>対称行列 <InlineMath math="C, A_1, \ldots, A_m" />（<InlineMath math="A_i" /> は線形独立）と <InlineMath math="b \in \mathbb{R}^m" /> に対し、次の問題の組を、<b>半正定値計画問題</b>（semidefinite programming、SDP）という。</p>
                <BlockMath math="\begin{aligned} (\mathrm{SDP}) \quad & \text{minimize } \langle C, X \rangle \ \text{ subject to } \langle A_i, X \rangle = b_i, \ X \succeq 0 \\ (\mathrm{SDD}) \quad & \text{maximize } b^{\top} y \ \text{ subject to } C - \sum_{i=1}^{m} y_i A_i \succeq 0 \end{aligned}" />
                <p>(SDD) の制約 <InlineMath math="\displaystyle C - \sum_i y_i A_i \succeq 0" /> のように、変数の 1 次式で書かれた行列が半正定値である、という制約を、<b>線形行列不等式</b>（LMI）という。</p>
            </ContentBox>

            <p className="leading-relaxed">半正定値計画問題の最も基本的な例は、対称行列の最大固有値を求める問題です。</p>

            <ContentBox type="example" title="Example 10.3-2 (最大固有値の最小化)">
                <p>対称行列 <InlineMath math="A" /> の最大固有値は、<InlineMath math="\lambda_{\max}(A) = \min \{ t \mid t I - A \succeq 0 \}" /> と書ける。これは、LMI 1 本の問題で、(SDD) の形である（<InlineMath math="C = -A" />、<InlineMath math="A_1 = -I" />、<InlineMath math="b = -1" />、<InlineMath math="y = t" />）。<InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> では、<InlineMath math="t I - A = \begin{pmatrix} t - 2 & -1 \\ -1 & t - 2 \end{pmatrix}" /> の固有値は <InlineMath math="t - 3" /> と <InlineMath math="t - 1" /> で、半正定値となるのは <InlineMath math="t \ge 3" /> のときなので、最小値は 3 である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シューア補行列と表現力</h2>

            <p className="leading-relaxed">半正定値計画問題の表現力の源は、次の補題です。ブロック行列が半正定値であるという条件を、より小さな行列の条件に、書き換えられます。</p>

            <ContentBox type="proposition" title="Proposition 10.3-2 (シューア補行列)">
                <p>対称なブロック行列 <InlineMath math="M = \begin{pmatrix} P & Q \\ Q^{\top} & R \end{pmatrix}" /> で、<InlineMath math="R \succ 0" /> ならば、次が成り立つ。左辺の行列 <InlineMath math="P - Q R^{-1} Q^{\top}" /> を、<InlineMath math="R" /> に関する <InlineMath math="M" /> の<b>シューア補行列</b>（Schur complement）という。</p>
                <BlockMath math="M \succeq 0 \iff P - Q R^{-1} Q^{\top} \succeq 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T = \begin{pmatrix} I & 0 \\ -R^{-1} Q^{\top} & I \end{pmatrix}" /> とおくと、<InlineMath math="T" /> は可逆で、次が成り立つ。</p>
                <BlockMath math="T^{\top} M T = \begin{pmatrix} P - Q R^{-1} Q^{\top} & 0 \\ 0 & R \end{pmatrix}" />
                <p className="mt-2"><InlineMath math="M \succeq 0" /> と <InlineMath math="T^{\top} M T \succeq 0" /> は同値（<InlineMath math="v^{\top} T^{\top} M T v = (T v)^{\top} M (T v)" /> で、<InlineMath math="T" /> は全単射）である。右辺は、ブロック対角行列で、<InlineMath math="R \succ 0" /> なので、これが半正定値であることは、<InlineMath math="P - Q R^{-1} Q^{\top} \succeq 0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">シューア補行列を、具体的な行列で計算します。</p>

            <ContentBox type="example" title="Example 10.3-3 (シューア補行列の計算)">
                <p><InlineMath math="t = 5" />、<InlineMath math="x = (3, 4)" /> の行列 <InlineMath math="M = \begin{pmatrix} 5 I_2 & x \\ x^{\top} & 5 \end{pmatrix}" /> では、<InlineMath math="R = 5 > 0" /> で、シューア補行列は <InlineMath math="5 I_2 - \tfrac{1}{5} x x^{\top} = \begin{pmatrix} 3.2 & -2.4 \\ -2.4 & 1.8 \end{pmatrix}" /> である。固有値は 5 と 0 で、半正定値（特異）なので、<InlineMath math="M \succeq 0" /> である。<InlineMath math="\|x\| = 5 = t" /> で、二次錐の境界に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">この補題から、二次錐の制約は、半正定値錐の制約に書けることが分かります。したがって、二次錐計画問題は、半正定値計画問題の特別な場合です。</p>

            <ContentBox type="corollary" title="Corollary 10.3-1 (二次錐の半正定値表現)">
                <p><InlineMath math="t > 0" /> のとき、次が成り立つ。</p>
                <BlockMath math="\|x\| \le t \iff \begin{pmatrix} t I & x \\ x^{\top} & t \end{pmatrix} \succeq 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 10.3-2 で <InlineMath math="R = t > 0" /> として、シューア補行列は <InlineMath math="t I - x x^{\top} / t" /> である。この行列の固有値は、<InlineMath math="x" /> の方向で <InlineMath math="t - \|x\|^2 / t" />、それと直交する方向で <InlineMath math="t" /> である。<InlineMath math="t > 0" /> なので、半正定値であることは、<InlineMath math="t^2 \ge \|x\|^2" />、すなわち <InlineMath math="\|x\| \le t" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">錐計画問題の一般論から、半正定値計画問題の強双対定理が、すぐに従います。必要な条件は、内部の実行可能解が存在することで、半正定値計画問題では、正定値な実行可能解です。</p>

            <ContentBox type="theorem" title="Theorem 10.3-1 (半正定値計画問題の強双対定理)">
                <p>(SDP) に、<InlineMath math="\langle A_i, \hat{X} \rangle = b_i" /> を満たす正定値行列 <InlineMath math="\hat{X}" /> があり、最適値 <InlineMath math="p^{*}" /> が有限ならば、(SDD) は最適解をもち、最適値は <InlineMath math="p^{*}" /> に等しい。また、任意の実行可能解について、次が成り立つ。</p>
                <BlockMath math="\langle C, X \rangle - b^{\top} y = \langle S, X \rangle \ge 0, \qquad S = C - \sum_i y_i A_i" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{S}^n" /> を、内積 <InlineMath math="\langle \cdot, \cdot \rangle" /> をもつユークリッド空間とみなし、<InlineMath math="K = \mathbb{S}^n_{+}" /> に、Theorem 10.1-2 を適用する。Proposition 10.3-1 により、<InlineMath math="K" /> は固有錐で、内部は正定値行列の全体、双対錐は <InlineMath math="K" /> 自身である。したがって、定理の仮定は、Theorem 10.1-2 の仮定に一致し、強双対性を得る。後半の等式は、Theorem 10.1-1 の等式で、<InlineMath math="s^{\top} x" /> を <InlineMath math="\langle S, X \rangle" /> に置き換えたものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、最大固有値の例に適用すると、最大固有値の、もう 1 つの表現が得られます。</p>

            <ContentBox type="example" title="Example 10.3-4 (最大固有値の双対表現)">
                <p>Example 10.3-2 の問題 <InlineMath math="\min \{ t \mid t I - A \succeq 0 \}" /> の双対は、符号を除いて、<InlineMath math="\max \{ \langle A, X \rangle \mid \operatorname{tr} X = 1, \ X \succeq 0 \}" /> である。<InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> では、<InlineMath math="X = \tfrac{1}{2} \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}" /> は、<InlineMath math="\operatorname{tr} X = 1" />、<InlineMath math="X \succeq 0" /> で、<InlineMath math="\langle A, X \rangle = \tfrac{1}{2} (2 + 1 + 1 + 2) = 3" /> である。この値は、<InlineMath math="\lambda_{\max}(A) = 3" /> に一致する。<InlineMath math="X" /> は、最大固有値の固有ベクトル <InlineMath math="(1, 1)/\sqrt{2}" /> を使った <InlineMath math="v v^{\top}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">強双対性の条件と、半正定値計画問題の応用を、備考にまとめます。</p>

            <ContentBox type="remark" title="強双対性が崩れる例と応用">
                <p>内部の実行可能解の条件は、半正定値計画問題では、本質的に必要です。たとえば、次の問題を考えます。<InlineMath math="\min x_1" />、制約は <InlineMath math="\begin{pmatrix} 0 & x_1 & 0 \\ x_1 & x_2 & 0 \\ 0 & 0 & x_1 + 1 \end{pmatrix} \succeq 0" /> です。左上の成分が 0 なので、半正定値であるためには、<InlineMath math="x_1 = 0" /> が必要で、最適値は 0 です。一方、双対問題の最適値は <InlineMath math="-1" /> で、双対ギャップが 1 になります。半正定値計画問題は、最大固有値や最小固有値の最適化、制御系の安定性の判定（リャプノフ不等式）、多項式の非負性の判定（平方和）、組合せ最適化問題の緩和など、幅広い応用をもちます。次の節では、内点法と、組合せ最適化問題への応用を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、半正定値錐と半正定値計画問題を導入し、シューア補行列と強双対性を示しました。</p>

            <ContentBox type="note" title="§10.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>半正定値錐 <InlineMath math="\mathbb{S}^n_{+}" /> は、内部が正定値行列の全体の、自己双対な固有錐で、半正定値計画問題は、その錐計画問題である。</li>
                    <li>シューア補行列により、<InlineMath math="\|x\| \le t" /> は LMI で表せ、二次錐計画問題は、半正定値計画問題の特別な場合になる。</li>
                    <li>正定値な実行可能解があれば、強双対性が成り立つ。この条件がないと、双対ギャップが残ることがある。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
