import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function InverseMatrixCalculation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                逆行列の定義がわかったところで、成分が与えられたときに実際に逆行列を求める方法を学びます。
                ここでは「公式」を使った方法を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 2次正方行列の逆行列
            ────────────────────────────── */}
            <p className="leading-relaxed">逆行列が存在するとわかっても、実際に使うには成分を求めなければなりません。小さな行列には、成分から直接書き下せる公式があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">2次正方行列の逆行列公式</h2>

            {/* Proposition 5.2-1 */}
            <p className="leading-relaxed">まず、最もよく使う2次の場合を扱います。公式は、対角の2成分を入れ替え、残りの2成分の符号を変えて、行列式で割るという形です。覚えやすく、手計算ではこの公式を使うのが最も速い方法です。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 （2次逆行列の公式）">
                <p>
                    <InlineMath math="2 \times 2" /> 行列 <InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> が <InlineMath math="ad-bc \neq 0" /> のとき、
                    その逆行列は次の式で与えられる。
                </p>
                <BlockMath math="A^{-1} = \frac{1}{ad-bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}" />
                <p>
                    <strong>覚え方</strong>: 主対角成分 <InlineMath math="(a, d)" /> を入れ替え、副対角成分 <InlineMath math="(b, c)" /> の符号を反転させ、行列式の逆数をかける。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺の行列を <InlineMath math="X" /> とおき、積を計算する。</p>
                <BlockMath math="\begin{aligned} AX &= \frac{1}{ad-bc} \begin{pmatrix} ad - bc & -ab + ba \\ cd - dc & -cb + da \end{pmatrix} = I, \\ XA &= \frac{1}{ad-bc} \begin{pmatrix} da - bc & db - bd \\ -ca + ac & -cb + ad \end{pmatrix} = I \end{aligned}" />
                <p>よって <InlineMath math="X" /> は Definition 5.1-1 の条件を満たし、Theorem 5.1-1 より <InlineMath math="X = A^{-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明は、掛け算をして単位行列になることを確かめるだけです。具体的な行列に当てはめてみます。</p>

            {/* Example 5.2-1 */}
            <ContentBox type="example" title="Example 5.2-1">
                <p>次の行列の逆行列を求めよ。</p>
                <BlockMath math="A = \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <p>
                    まず行列式を計算する。
                </p>
                <BlockMath math="|A| = 3 \cdot 2 - 5 \cdot 1 = 6 - 5 = 1" />
                <p>
                    よって逆行列が存在し、公式より
                </p>
                <BlockMath math="A^{-1} = \frac{1}{1} \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}" />
                <p>検算として、<InlineMath math="A" /> に掛けると単位行列になることを確かめる。</p>
                <BlockMath math="\begin{aligned} AA^{-1} &= \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix} \\ &= \begin{pmatrix} 6-5 & -15+15 \\ 2-2 & -5+6 \end{pmatrix} = I \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">公式で求めた逆行列は、もとの行列に掛けて単位行列になるかどうかで確かめられます。この検算はわずかな手間で済むので、習慣にすることをおすすめします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 余因子行列による一般公式
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">余因子行列による一般公式</h2>

            <p className="leading-relaxed">
                2次の公式は、次に述べる一般の公式の特別な場合になっています。<InlineMath math="3 \times 3" /> 以上の行列についても、余因子を使った公式が存在します。
            </p>

            {/* Definition 5.2-1 */}
            <p className="leading-relaxed">3次以上では、余因子展開で使った余因子を並べて行列を作ります。並べるときに行と列を入れ替える点に注意してください。この転置を忘れると、正しい逆行列になりません。</p>

            <ContentBox type="definition" title="Definition 5.2-1 （余因子行列）">
                <p>
                    行列 <InlineMath math="A" /> の各成分 <InlineMath math="a_{ij}" /> を余因子 <InlineMath math="C_{ij}" /> に置き換えて転置した行列
                    <InlineMath math="{}^t C" /> を、<InlineMath math="A" /> の<strong>余因子行列</strong>（adjugate matrix）といい、<InlineMath math="\tilde{A}" /> や <InlineMath math="\text{adj}(A)" /> で表す。
                </p>
                <BlockMath math="\tilde{A} = \begin{pmatrix} C_{11} & C_{21} & \dots \\ C_{12} & C_{22} & \dots \\ \vdots & \vdots & \ddots \end{pmatrix}" />
                <p className="text-sm text-slate-600 dark:text-slate-400">
                    注意: 余因子の添字 <InlineMath math="(i, j)" /> が転置されている。
                    <InlineMath math="C_{ij}" /> は <InlineMath math="(j, i)" /> 成分の位置に来る。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 （2次の余因子行列）">
                <p>
                    <InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> の余因子は、<InlineMath math="1 \times 1" /> の小行列式に符号を付けて
                    <InlineMath math="C_{11} = d" />、<InlineMath math="C_{12} = -c" />、<InlineMath math="C_{21} = -b" />、<InlineMath math="C_{22} = a" /> である。これを転置して並べると、次のようになる。
                </p>
                <BlockMath math="\tilde{A} = \begin{pmatrix} C_{11} & C_{21} \\ C_{12} & C_{22} \end{pmatrix} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}" />
                <p>これは Proposition 5.2-1 の公式に現れた行列である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例で、<InlineMath math="A\tilde{A}" /> を計算すると <InlineMath math="(ad - bc)I" /> になります。同じことが一般の次数でも成り立ち、それが逆行列の公式を与えます。</p>

            {/* Theorem 5.2-1 */}
            <ContentBox type="theorem" title="Theorem 5.2-1 （逆行列の一般公式）">
                <p>
                    任意の <InlineMath math="n" /> 次正方行列 <InlineMath math="A" />（<InlineMath math="n \ge 2" />）について、次が成り立つ。
                </p>
                <BlockMath math="A\tilde{A} = \tilde{A}A = |A|\, I" />
                <p>
                    特に <InlineMath math="|A| \neq 0" /> のとき、<InlineMath math="A" /> は正則で、逆行列は次式で与えられる。
                </p>
                <BlockMath math="A^{-1} = \frac{1}{|A|} \tilde{A}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="A\tilde{A}" /> の <InlineMath math="(i, k)" /> 成分は、<InlineMath math="\tilde{A}" /> の <InlineMath math="(j, k)" /> 成分が <InlineMath math="C_{kj}" /> であることから、
                </p>
                <BlockMath math="(A\tilde{A})_{ik} = \sum_{j=1}^{n} a_{ij} C_{kj}" />
                <p>
                    である。<InlineMath math="i = k" /> なら、これは第 <InlineMath math="i" /> 行での余因子展開なので、Theorem 4.3-1 より <InlineMath math="|A|" /> である。
                    <InlineMath math="i \neq k" /> のとき、<InlineMath math="A" /> の第 <InlineMath math="k" /> 行を第 <InlineMath math="i" /> 行で置き換えた行列 <InlineMath math="A'" /> を考える。
                    <InlineMath math="C_{kj}" /> は第 <InlineMath math="k" /> 行を除いて計算するので、<InlineMath math="A'" /> の余因子 <InlineMath math="C'_{kj}" /> と等しい。
                    よって上の和は <InlineMath math="A'" /> の第 <InlineMath math="k" /> 行での余因子展開であり、<InlineMath math="|A'|" /> に等しい。
                    <InlineMath math="A'" /> は第 <InlineMath math="i" /> 行と第 <InlineMath math="k" /> 行が等しいので、Proposition 4.5-1 (1) より <InlineMath math="|A'| = 0" /> である。
                    以上で <InlineMath math="A\tilde{A} = |A|I" /> が示された。
                    <InlineMath math="\tilde{A}A" /> についても、列での余因子展開を使って同様に <InlineMath math="\displaystyle (\tilde{A}A)_{ik} = \sum_{j=1}^{n} C_{ji} a_{jk}" /> が <InlineMath math="i = k" /> なら <InlineMath math="|A|" />、そうでなければ <InlineMath math="0" /> になる。
                </p>
                <p>
                    <InlineMath math="|A| \neq 0" /> なら、両辺を <InlineMath math="|A|" /> で割って <InlineMath math="A\left(\frac{1}{|A|}\tilde{A}\right) = \left(\frac{1}{|A|}\tilde{A}\right)A = I" /> を得る。
                    よって <InlineMath math="A" /> は正則で、Theorem 5.1-1 より逆行列は <InlineMath math="\frac{1}{|A|}\tilde{A}" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の要点は、対角成分に行列式が並び、ほかの成分は「2つの行が同じ行列の展開」とみなせるので <InlineMath math="0" /> になることです。3次の行列で計算してみます。</p>

            {/* Example 5.2-3 */}
            <ContentBox type="example" title="Example 5.2-3 （3次逆行列）">
                <p>
                    次の行列の逆行列を求めよ。
                </p>
                <BlockMath math="B = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 2 \\ 2 & 0 & 1 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <p>
                    まず行列式を求める（サラスの方法）。
                </p>
                <BlockMath math="|B| = 1 + 8 + 0 - 0 - 0 - 0 = 9" />
                <p>
                    次に各余因子 <InlineMath math="C_{ij}" /> を求める。
                </p>
                <BlockMath math="C_{11} = 1, C_{12} = 4, C_{13} = -2" />
                <BlockMath math="C_{21} = -2, C_{22} = 1, C_{23} = 4" />
                <BlockMath math="C_{31} = 4, C_{32} = -2, C_{33} = 1" />
                <p>
                    これらを並べて転置した余因子行列を作り、<InlineMath math="1/9" /> 倍する。
                </p>
                <BlockMath math="B^{-1} = \frac{1}{9} \begin{pmatrix} 1 & -2 & 4 \\ 4 & 1 & -2 \\ -2 & 4 & 1 \end{pmatrix}" />
            </ContentBox>

            <p className="leading-relaxed">求めた <InlineMath math="B^{-1}" /> が正しいかは、<InlineMath math="BB^{-1}" /> を計算して単位行列になるかで確かめられます。ただ、この方法には手間の問題があります。</p>

            <ContentBox type="remark" title="手計算での使い分け">
                <p>
                    <InlineMath math="3 \times 3" /> の場合でも余因子を9個計算するのは大変です。
                    2次では Proposition 5.2-1 の公式が最も速く、3次以上の手計算では、次節で紹介する「掃き出し法」の方が計算ミスが少なく済みます。
                    余因子行列の公式は、逆行列の成分が「行列式どうしの比」で表されることを示す、理論的な価値の大きい公式です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">余因子行列による公式は、逆行列の成分がどのように決まるかを明示してくれます。その反面、次数が大きいと多数の小行列式を計算しなければなりません。次節では、より少ない手間で済む方法を紹介します。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="2 \times 2" /> 逆行列は公式 <InlineMath math="\frac{1}{\det A} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}" /> で即答できるように。</li>
                    <li>一般の <InlineMath math="n \times n" /> 逆行列は余因子行列を使って表せる。</li>
                    <li>計算量が多いので、サイズが大きい場合は別の方法（掃き出し法）を使うことが多い。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
