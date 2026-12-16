import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProjectiveTransformations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                射影空間の「対称性」を表す変換を調べます。線形変換 <InlineMath math="A \in GL_{n + 1}(K)" /> は、原点を通る直線を原点を通る直線に移すので、射影空間の変換を誘導します。これが射影変換です。画家が見る風景が目の位置を変えるとどう変わるか、写真で正方形がどのような四角形に写るか、といった問題は、射影変換として扱えます。この節では、射影変換の群 <InlineMath math="PGL_{n + 1}" /> を定義し、<InlineMath math="n + 2" /> 個の点の行き先を決めると射影変換がただ 1 つ決まることを証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影変換と <InlineMath math="PGL" /></h2>

            <p className="leading-relaxed">
                正則な行列は定数倍しても同じ射影変換を与えますから、射影変換の群は、行列の群を定数行列の群で割ったものになります。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (射影変換)">
                <p><InlineMath math="A \in GL_{n + 1}(K)" /> に対し、</p>
                <BlockMath math="\mathbb{P}^n(K) \to \mathbb{P}^n(K), \qquad [x] \mapsto [Ax]" />
                <p>を<b>射影変換（projective transformation）</b>という。射影変換全体のなす群を<b>射影線形群（projective linear group）</b>といい、<InlineMath math="PGL_{n + 1}(K) = GL_{n + 1}(K)/\{\lambda I : \lambda \in K^\times\}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (射影直線の射影変換)">
                <p><InlineMath math="\mathbb{P}^1" /> の点を <InlineMath math="[x : y]" />、<InlineMath math="t = x/y" /> と書く（<InlineMath math="\infty = [1 : 0]" />）。<InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> は <InlineMath math="[x : y] \mapsto [ax + by : cx + dy]" /> で、</p>
                <BlockMath math="t \mapsto \frac{at + b}{ct + d}" />
                <p>（一次分数変換）を与える。<InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> は <InlineMath math="t \mapsto t + 1" />、<InlineMath math="A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" /> は <InlineMath math="t \mapsto 1/t" />（<InlineMath math="0 \leftrightarrow \infty" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正則行列の定数倍の違いだけが、射影変換にとって「見えない」自由度であることを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (定数倍の違い)">
                <p><InlineMath math="A, B \in GL_{n + 1}(K)" /> が同じ射影変換を定める必要十分条件は、ある <InlineMath math="\lambda \in K^\times" /> について <InlineMath math="B = \lambda A" /> となることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は定義から明らか。必要性：<InlineMath math="C = B^{-1}A" /> とおくと、すべての <InlineMath math="x \neq 0" /> に対し <InlineMath math="[Cx] = [x]" />、すなわち <InlineMath math="Cx = \lambda_xx" /> となる <InlineMath math="\lambda_x \in K^\times" /> がある。一次独立な <InlineMath math="x, y" /> に対し <InlineMath math="C(x + y) = \lambda_{x + y}(x + y) = \lambda_xx + \lambda_yy" /> で、<InlineMath math="x, y" /> の係数を比べると <InlineMath math="\lambda_x = \lambda_{x + y} = \lambda_y" /> である。一次従属な <InlineMath math="x, y" /> では <InlineMath math="y = cx" /> から <InlineMath math="\lambda_y = \lambda_x" />。したがって <InlineMath math="\lambda_x" /> は <InlineMath math="x" /> によらない定数 <InlineMath math="\lambda" /> で、<InlineMath math="C = \lambda I" />、<InlineMath math="A = \lambda B" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                射影変換は、点・直線・平面などの射影部分空間の構造を保ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (射影変換が保つもの)">
                <p>射影変換は、射影部分空間を同じ次元の射影部分空間に移し、結び・交わり・包含関係を保つ。特に、共線な 3 点は共線な 3 点に移る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> が誘導する射影変換を <InlineMath math="f" /> とする。部分空間 <InlineMath math="W" /> に対し <InlineMath math="f(\mathbb{P}(W)) = \mathbb{P}(AW)" /> で、<InlineMath math="A" /> は単射なので <InlineMath math="\dim AW = \dim W" />。また <InlineMath math="A(U + W) = AU + AW" />、<InlineMath math="A(U \cap W) = AU \cap AW" />（<InlineMath math="A" /> が単射であるため）であるから、結びと交わりが保たれ、包含関係も保たれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の位置にある点と一意性</h2>

            <p className="leading-relaxed">
                アフィン変換が平面の 3 点（アフィン独立な点）の像で決まったのと同様に、射影変換も、十分に一般な点の像で決まります。平面では、どの 3 点も共線でない 4 点です。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (一般の位置)">
                <p><InlineMath math="\mathbb{P}^n" /> の <InlineMath math="n + 2" /> 個の点 <InlineMath math="P_0, \ldots, P_{n + 1}" /> が、どの <InlineMath math="n + 1" /> 個も、代表ベクトルが一次独立（同一超平面上にない）であるとき、<b>一般の位置（general position）</b>にあるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (標準射影枠)">
                <p><InlineMath math="\mathbb{P}^2" /> の 4 点 <InlineMath math="[1 : 0 : 0]" />、<InlineMath math="[0 : 1 : 0]" />、<InlineMath math="[0 : 0 : 1]" />、<InlineMath math="[1 : 1 : 1]" /> は一般の位置にある。実際、どの 3 つのベクトルも一次独立である（たとえば <InlineMath math="e_1, e_2, (1, 1, 1)" /> の行列式は <InlineMath math="1" />）。この 4 点を<b>標準射影枠</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次の定理は、射影幾何の基本定理の有限形で、射影変換の自由度が、ちょうど一般の位置の <InlineMath math="n + 2" /> 点の像で尽くされることを述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (射影幾何の基本定理（有限形）)">
                <p><InlineMath math="\mathbb{P}^n" /> の一般の位置にある <InlineMath math="n + 2" /> 点 <InlineMath math="P_0, \ldots, P_{n + 1}" /> と、同じく一般の位置にある <InlineMath math="n + 2" /> 点 <InlineMath math="Q_0, \ldots, Q_{n + 1}" /> に対し、<InlineMath math="P_i \mapsto Q_i" />（<InlineMath math="i = 0, \ldots, n + 1" />）を満たす射影変換がただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P_i = [v_i]" /> とすると、<InlineMath math="v_0, \ldots, v_n" /> は基底であり、<InlineMath math="\displaystyle v_{n + 1} = \sum_{i = 0}^{n} c_iv_i" /> と書ける。ある <InlineMath math="c_j = 0" /> なら、<InlineMath math="v_{n + 1}" /> は <InlineMath math="\{v_i : i \neq j\}" />（<InlineMath math="n" /> 個）の張る空間に入り、<InlineMath math="n + 1" /> 個のベクトル <InlineMath math="\{v_i : i \neq j\} \cup \{v_{n + 1}\}" /> が一次従属となって一般の位置に反する。よってすべての <InlineMath math="c_i \neq 0" />。<InlineMath math="w_i = c_iv_i" /> と取り直すと、<InlineMath math="w_0, \ldots, w_n" /> は基底で、<InlineMath math="v_{n + 1} = \sum w_i" />。同様に <InlineMath math="Q_i = [v_i']" /> から基底 <InlineMath math="w_i'" /> を作り <InlineMath math="v_{n + 1}' = \sum w_i'" />。</p>
                <p><InlineMath math="A w_i = w_i'" /> で定まる線形写像 <InlineMath math="A" /> は可逆で、<InlineMath math="Av_{n + 1} = \sum w_i' = v_{n + 1}'" />。よって <InlineMath math="A" /> が誘導する射影変換は <InlineMath math="P_i \mapsto Q_i" /> を満たす。</p>
                <p>一意性：別の射影変換 <InlineMath math="B" /> も同じ条件を満たすとする。<InlineMath math="C = B^{-1}A" /> は基底 <InlineMath math="w_i" /> に関して <InlineMath math="[w_i]" /> と <InlineMath math="[\sum w_i]" /> を固定する。<InlineMath math="Cw_i = \lambda_iw_i" /> で、<InlineMath math="C(\sum w_i) = \sum\lambda_iw_i" /> が <InlineMath math="\sum w_i" /> に比例するので、すべての <InlineMath math="\lambda_i" /> は等しく、<InlineMath math="C" /> はスカラー倍である。Proposition 4.3-1 により <InlineMath math="A" /> と <InlineMath math="B" /> は同じ射影変換を定める。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                射影直線の場合に、具体的な変換を求めます。<InlineMath math="n = 1" /> では、一般の位置にある 3 点は相異なる 3 点です。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (射影直線での構成)">
                <p><InlineMath math="0, 1, \infty" /> を <InlineMath math="1, 2, 3" /> に移す射影変換を、<InlineMath math="f(t) = \dfrac{at + b}{ct + d}" /> として求める。<InlineMath math="f(\infty) = a/c = 3" /> より <InlineMath math="a = 3c" />、<InlineMath math="c = 1" /> とおくと <InlineMath math="a = 3" />。<InlineMath math="f(0) = b/d = 1" /> より <InlineMath math="b = d" />。<InlineMath math="f(1) = (3 + b)/(1 + b) = 2" /> より <InlineMath math="3 + b = 2 + 2b" />、<InlineMath math="b = 1" />。したがって</p>
                <BlockMath math="f(t) = \frac{3t + 1}{t + 1}" />
                <p>で、<InlineMath math="f(0) = 1" />、<InlineMath math="f(1) = 4/2 = 2" />、<InlineMath math="f(\infty) = 3" /> を満たす。Theorem 4.3-1 により、これが唯一の射影変換である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-4 (正方形の頂点への射影変換)">
                <p>標準射影枠を正方形の頂点 <InlineMath math="v_0 = (0, 0, 1)" />、<InlineMath math="v_1 = (1, 0, 1)" />、<InlineMath math="v_2 = (1, 1, 1)" />、<InlineMath math="v_3 = (0, 1, 1)" /> に移す射影変換を求める。<InlineMath math="v_3 = c_0v_0 + c_1v_1 + c_2v_2" /> を解くと、<InlineMath math="x" /> 成分から <InlineMath math="c_1 + c_2 = 0" />、<InlineMath math="y" /> 成分から <InlineMath math="c_2 = 1" />、<InlineMath math="z" /> 成分から <InlineMath math="c_0 + c_1 + c_2 = 1" /> で、<InlineMath math="c_0 = 1" />、<InlineMath math="c_1 = -1" />、<InlineMath math="c_2 = 1" />。列ベクトルを <InlineMath math="c_0v_0, c_1v_1, c_2v_2" /> とする行列</p>
                <BlockMath math="A = \begin{pmatrix} 0 & -1 & 1 \\ 0 & 0 & 1 \\ 1 & -1 & 1 \end{pmatrix}" />
                <p>が、<InlineMath math="e_1, e_2, e_3" /> を <InlineMath math="v_0, v_1, v_2" /> に、<InlineMath math="(1, 1, 1)^{\mathsf{T}}" /> を <InlineMath math="(0, 1, 1)^{\mathsf{T}} = v_3" /> に移す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                遠近法と基本定理の関係を補足します。
            </p>

            <ContentBox type="remark" title="遠近法と射影幾何の基本定理">
                <p>平面から平面への射影変換は、遠近法で床や壁の絵を写真に撮る操作に対応します。Example 4.3-4 は、「正方形を、4 つの頂点の行き先を与えて写す」操作で、像が一般の四角形になるのは、このためです。一般の位置にない点（たとえば 3 点が共線）では一意性は失われます。実数体上の射影幾何の基本定理は、共線性を保つ全単射がすべて射影変換になる、という形でも成り立ちます。複素数体では体の自己同型（複素共役）が現れて、この主張は少し変わります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>射影変換は <InlineMath math="GL_{n + 1}" /> の元が誘導する変換で、<InlineMath math="PGL_{n + 1} = GL_{n + 1}/K^\times I" /> をなす（Proposition 4.3-1）。</li>
                    <li>射影変換は射影部分空間の次元と結合関係を保つ（Proposition 4.3-2）。</li>
                    <li>一般の位置にある <InlineMath math="n + 2" /> 点の像を与えると、射影変換がただ 1 つ決まる（Theorem 4.3-1）。</li>
                    <li>射影直線では 3 点の像で一次分数変換が決まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
