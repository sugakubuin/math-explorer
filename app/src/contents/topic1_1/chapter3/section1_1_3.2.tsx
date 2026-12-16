import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function ElementaryRowOperations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                連立方程式の解を変えずに式を変形する操作（加減法や代入法）は、実は行列の行に対する3種類の単純な操作に集約されます。
                これらの操作を通じて行列を簡単な形（階段行列）に変形することが、解法の中核です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 行基本変形
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">行基本変形</h2>

            {/* Definition 3.2-1 */}
            <p className="leading-relaxed">中学校で学んだ加減法では、式を何倍かしたり、ある式に別の式を加えたりして、文字を消去しました。拡大係数行列の上では、これは行に対する操作になります。許される操作を3種類にしぼって定義します。</p>

            <ContentBox type="definition" title="Definition 3.2-1 （行基本変形）">
                <p>
                    行列の行に対して行う以下の3種類の操作を<strong>行基本変形</strong>（elementary row operations）という。
                </p>
                <ol className="list-decimal list-inside mt-2 space-y-2">
                    <li>
                        <strong>行の入れ替え</strong>（Row swapping）
                        <BlockMath math="R_i \leftrightarrow R_j" />
                    </li>
                    <li>
                        <strong>ある行を <InlineMath math="c" /> 倍する</strong>（Scalar multiplication, <InlineMath math="c \neq 0" />）
                        <BlockMath math="R_i \leftarrow c R_i" />
                    </li>
                    <li>
                        <strong>ある行に他の行の <InlineMath math="c" /> 倍を加える</strong>（Adding a multiple of one row to another）
                        <BlockMath math="R_i \leftarrow R_i + c R_j" />
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 （行基本変形の具体例）">
                <ol className="list-decimal list-inside space-y-4">
                    <li>
                        <strong>行の入れ替え</strong>: 1行目と2行目を入れ替える。
                        <BlockMath math="\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \xrightarrow{R_1 \leftrightarrow R_2} \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}" />
                    </li>
                    <li>
                        <strong>ある行を定数倍</strong>: 1行目を3倍する。
                        <BlockMath math="\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \xrightarrow{R_1 \leftarrow 3R_1} \begin{pmatrix} 3 & 6 \\ 3 & 4 \end{pmatrix}" />
                    </li>
                    <li>
                        <strong>ある行に他の行の定数倍を加える</strong>: 2行目に1行目の <InlineMath math="-3" /> 倍を加える（<InlineMath math="3" /> を消去する操作）。
                        <BlockMath math="\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \xrightarrow{R_2 \leftarrow R_2 - 3R_1} \begin{pmatrix} 1 & 2 \\ 3-3(1) & 4-3(2) \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & -2 \end{pmatrix}" />
                    </li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                行基本変形は、方程式の上では「式の順番を変える」「式を何倍かする」「式に別の式の何倍かを足す」という操作です。これらの操作で解が変わらないことを、きちんと確かめておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 （行基本変形と解の保存）">
                <p>
                    連立1次方程式 <InlineMath math="A\mathbf{x} = \mathbf{b}" /> の拡大係数行列に行基本変形を1回行って得られる拡大係数行列を <InlineMath math="[A' \mid \mathbf{b}']" /> とする。このとき、2つの方程式の解集合は一致する。
                </p>
                <BlockMath math="\{\mathbf{x} \mid A\mathbf{x} = \mathbf{b}\} = \{\mathbf{x} \mid A'\mathbf{x} = \mathbf{b}'\}" />
                <p>行基本変形を何回行っても同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    第 <InlineMath math="i" /> 行が表す式を <InlineMath math="L_i(\mathbf{x}) = b_i" /> と書く。ここで <InlineMath math="L_i(\mathbf{x}) = a_{i1}x_1 + \cdots + a_{in}x_n" /> である。
                    まず「<InlineMath math="\mathbf{x}" /> がもとの方程式の解ならば、変形後の方程式の解でもある」ことを示す。
                </p>
                <p>
                    1. <strong>行の入れ替え</strong>: 式の集まりは同じで、並び順が変わるだけなので明らかである。
                </p>
                <p>
                    2. <strong>定数倍</strong>: 第 <InlineMath math="i" /> 式が <InlineMath math="cL_i(\mathbf{x}) = cb_i" /> に変わる。<InlineMath math="L_i(\mathbf{x}) = b_i" /> の両辺を <InlineMath math="c" /> 倍すれば成り立つ。
                </p>
                <p>
                    3. <strong>定数倍を加える</strong>: 第 <InlineMath math="i" /> 式が <InlineMath math="L_i(\mathbf{x}) + cL_j(\mathbf{x}) = b_i + cb_j" /> に変わる。<InlineMath math="L_i(\mathbf{x}) = b_i" /> と <InlineMath math="L_j(\mathbf{x}) = b_j" /> を代入すれば成り立つ。
                </p>
                <p>
                    次に、各操作は同じ種類の行基本変形で元に戻せる。1 は同じ入れ替えをもう一度行えばよく、2 は <InlineMath math="1/c" /> 倍（<InlineMath math="c \neq 0" /> なので可能）、3 は第 <InlineMath math="i" /> 行に第 <InlineMath math="j" /> 行の <InlineMath math="-c" /> 倍を加えればよい（第 <InlineMath math="j" /> 行は変わっていないことに注意する）。
                    この逆の操作に前半の議論を当てはめると、変形後の方程式の解はもとの方程式の解でもある。
                    よって解集合は一致する。何回行う場合は、1回ごとに解集合が変わらないことから従う。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 階段行列
            ────────────────────────────── */}
            <p className="leading-relaxed">3種類の操作は、どれも逆向きの操作で元に戻せます。入れ替えは同じ入れ替えをもう一度行い、定数倍は逆数を掛け、定数倍を加える操作は同じ量を引きます。元に戻せることが、解の集合が変わらない理由です。掛ける定数を <InlineMath math="0" /> にできないのも、戻せなくなるからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">階段行列</h2>

            <p>
                行基本変形を繰り返して、行列を「階段状」にすることで、方程式を解きやすい形にします。
            </p>

            {/* Definition 3.2-2 */}
            <p className="leading-relaxed">次に、どこまで書き換えれば解が読み取れるのかを定めます。目標は、各行で最初に現れる <InlineMath math="0" /> でない成分が、下の行ほど右にずれていく形です。この形なら、下の行から順に未知数を決めていけます。</p>

            <ContentBox type="definition" title="Definition 3.2-2 （行階段形・簡約行階段形）">
                <p>
                    以下の条件を満たす行列を<strong>行階段形</strong>（Row Echelon Form, REF）という：
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>すべての成分が0である行（零行）は、一番下にある。</li>
                    <li>各行の最初の非ゼロ成分（<strong>主成分</strong>またはピボット）は、その上の行の主成分より右側にある。</li>
                    <li>（主成分の下の成分はすべて0である）</li>
                </ul>
                <p className="mt-4">
                    さらに以下の条件も満たすとき、<strong>簡約行階段形</strong>（Reduced Row Echelon Form, RREF）という：
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>各行の主成分はすべて <InlineMath math="1" /> である。</li>
                    <li>主成分を含む列において、主成分以外の成分はすべて <InlineMath math="0" /> である。</li>
                </ul>
            </ContentBox>

            {/* Example 3.2-2 */}
            <ContentBox type="example" title="Example 3.2-2 （階段形の例）">
                <p><strong>行階段形 (REF)</strong>:</p>
                <BlockMath math="\begin{pmatrix} \mathbf{2} & 3 & 4 & 5 \\ 0 & \mathbf{1} & -2 & 3 \\ 0 & 0 & 0 & \mathbf{5} \\ 0 & 0 & 0 & 0 \end{pmatrix}" />
                <p>主成分（太字）が右下がりに並んでいる。</p>

                <p className="mt-4"><strong>簡約行階段形 (RREF)</strong>:</p>
                <BlockMath math="\begin{pmatrix} \mathbf{1} & 0 & 3 & 0 \\ 0 & \mathbf{1} & -2 & 0 \\ 0 & 0 & 0 & \mathbf{1} \\ 0 & 0 & 0 & 0 \end{pmatrix}" />
                <p>主成分はすべて1で、その上下は0になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">行階段形は、操作の順序によって異なるものになります。一方、主成分を <InlineMath math="1" /> にそろえ、その列のほかの成分をすべて <InlineMath math="0" /> にした簡約行階段形まで進めると、結果は1通りに定まります。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 （簡約化の一意性）">
                <p>
                    任意の行列は、行基本変形を有限回行って簡約行階段形に変形できる。しかも、得られる簡約行階段形は、変形の手順によらずただ一つに定まる。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <strong>存在.</strong> 行列 <InlineMath math="A" /> の行数 <InlineMath math="m" /> に関する帰納法で、まず行階段形に変形できることを示す。
                    <InlineMath math="A = O" /> ならすでに簡約行階段形である。そうでないとき、<InlineMath math="0" /> でない成分を含む最も左の列を第 <InlineMath math="p" /> 列とする。
                    行の入れ替えで第 <InlineMath math="p" /> 列の <InlineMath math="0" /> でない成分を第1行に移し、第1行をその成分の逆数倍して、<InlineMath math="(1, p)" /> 成分を <InlineMath math="1" /> にする。
                    次に、各 <InlineMath math="i \geq 2" /> について第 <InlineMath math="i" /> 行に第1行の <InlineMath math="-a_{ip}" /> 倍を加え、第 <InlineMath math="p" /> 列の第2行以下を <InlineMath math="0" /> にする。
                    第1行を除いた <InlineMath math="(m-1)" /> 行の部分は、第 <InlineMath math="p" /> 列までがすべて <InlineMath math="0" /> なので、帰納法の仮定によりその部分だけを行基本変形して行階段形にできる（この操作は第1行を変えない）。
                    こうして全体が行階段形になり、主成分はすべて <InlineMath math="1" /> である。
                    最後に、下の行の主成分から順に、その主成分の列で上にある成分を、第3種の変形（ある行に主成分の行の定数倍を加える）で <InlineMath math="0" /> にする。
                    主成分の行は、主成分より左の成分がすべて <InlineMath math="0" /> なので、この操作はすでに作った主成分の列を崩さない。こうして簡約行階段形が得られる。
                </p>
                <p className="mt-2">
                    <strong>一意性.</strong> 準備として、行基本変形はどの列についても「その列の成分だけから、その列の新しい成分を決める」操作であることに注意する。
                    したがって、<InlineMath math="A" /> を変形して <InlineMath math="R" /> を得たなら、同じ変形で <InlineMath math="A" /> の最初の <InlineMath math="k" /> 列からなる行列は <InlineMath math="R" /> の最初の <InlineMath math="k" /> 列からなる行列に変わる。
                    また、簡約行階段形の最初の <InlineMath math="k" /> 列だけを取り出したものも、簡約行階段形である。
                </p>
                <p className="mt-2">
                    列数 <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="A" /> から行基本変形で2つの簡約行階段形 <InlineMath math="R, S" /> が得られたとする。
                </p>
                <p className="mt-2">
                    <InlineMath math="n = 1" /> のとき、<InlineMath math="A" /> は1列である。<InlineMath math="A" /> が零ベクトルなら、どの行基本変形でも零ベクトルのままなので <InlineMath math="R = S = \mathbf{0}" /> である。
                    <InlineMath math="A" /> が零ベクトルでなければ、行基本変形は逆の操作で戻せるので、<InlineMath math="R, S" /> も零ベクトルではない。
                    1列の簡約行階段形で零ベクトルでないものは、第1成分が <InlineMath math="1" /> で他が <InlineMath math="0" /> のものだけなので、<InlineMath math="R = S" /> である。
                </p>
                <p className="mt-2">
                    <InlineMath math="n \geq 2" /> とし、<InlineMath math="n - 1" /> 列の行列では主張が正しいとする。
                    準備で述べたことから、<InlineMath math="R, S" /> の最初の <InlineMath math="n-1" /> 列からなる行列 <InlineMath math="R', S'" /> は、どちらも <InlineMath math="A" /> の最初の <InlineMath math="n-1" /> 列から行基本変形で得られる簡約行階段形である。
                    帰納法の仮定より <InlineMath math="R' = S'" /> であり、<InlineMath math="R" /> と <InlineMath math="S" /> は第 <InlineMath math="n" /> 列しか違わない。
                </p>
                <p className="mt-2">
                    <InlineMath math="R \neq S" /> と仮定して矛盾を導く。ある行 <InlineMath math="j" /> で <InlineMath math="r_{jn} \neq s_{jn}" /> である。
                    Proposition 3.2-1 より、<InlineMath math="A\mathbf{x} = \mathbf{0}" />、<InlineMath math="R\mathbf{x} = \mathbf{0}" />、<InlineMath math="S\mathbf{x} = \mathbf{0}" /> の解集合は一致する（定数項が <InlineMath math="\mathbf{0}" /> の列は、行基本変形で <InlineMath math="\mathbf{0}" /> のままである）。
                    この共通の解 <InlineMath math="\mathbf{x}" /> について <InlineMath math="(R - S)\mathbf{x} = \mathbf{0}" /> であり、<InlineMath math="R - S" /> は第 <InlineMath math="n" /> 列以外が <InlineMath math="0" /> なので、その第 <InlineMath math="j" /> 成分から <InlineMath math="(r_{jn} - s_{jn})x_n = 0" />、すなわち <InlineMath math="x_n = 0" /> を得る。
                </p>
                <p className="mt-2">
                    一方、もし <InlineMath math="R" /> の第 <InlineMath math="n" /> 列が主成分を含まなければ、<InlineMath math="x_n = 1" /> となる解が作れる。
                    実際、主成分を含まない列に対応する未知数を <InlineMath math="x_n = 1" />、それ以外を <InlineMath math="0" /> とおき、主成分が第 <InlineMath math="q_i" /> 列にある第 <InlineMath math="i" /> 行について <InlineMath math="x_{q_i} = -r_{in}" /> とおけば、簡約行階段形の第 <InlineMath math="i" /> 行の式は <InlineMath math="x_{q_i} + r_{in}x_n = 0" /> となって満たされる。
                    これは <InlineMath math="x_n = 0" /> に反するので、<InlineMath math="R" /> の第 <InlineMath math="n" /> 列は主成分を含む。同じ理由で <InlineMath math="S" /> の第 <InlineMath math="n" /> 列も主成分を含む。
                </p>
                <p className="mt-2">
                    <InlineMath math="R' = S'" /> の <InlineMath math="0" /> でない行の個数を <InlineMath math="r" /> とすると、第 <InlineMath math="n" /> 列の主成分は、<InlineMath math="R" /> でも <InlineMath math="S" /> でも第 <InlineMath math="r+1" /> 行にある。
                    簡約行階段形の条件より、その列は第 <InlineMath math="r+1" /> 成分が <InlineMath math="1" />、他の成分が <InlineMath math="0" /> である。
                    よって <InlineMath math="R" /> と <InlineMath math="S" /> の第 <InlineMath math="n" /> 列は等しく、<InlineMath math="R \neq S" /> に矛盾する。したがって <InlineMath math="R = S" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">簡約行階段形が一意であることには、実用上の意味があります。どのような順序で計算しても同じ結果に到達するので、答え合わせができます。また、主成分の個数は行列そのものから決まる量になり、後で階数として活躍します。</p>

            <ContentBox type="remark" title="行階段形は一意ではない">
                <p>
                    一意なのは<em>簡約</em>行階段形だけで、途中の行階段形は手順によって変わります。
                    たとえば <InlineMath math="\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}" /> は、Example 3.2-1 の (3) のように <InlineMath math="\begin{pmatrix} 1 & 2 \\ 0 & -2 \end{pmatrix}" /> にも、さらに第1行を2倍して <InlineMath math="\begin{pmatrix} 2 & 4 \\ 0 & -2 \end{pmatrix}" /> にもでき、どちらも行階段形です。
                    簡約行階段形まで進めると、どちらからも同じ単位行列 <InlineMath math="\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}" /> に到達します。
                </p>
            </ContentBox>

            <p className="leading-relaxed">次節では、この簡約化の手順を、連立1次方程式を解くための具体的なアルゴリズムとしてまとめます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>行基本変形</strong>: 行の入れ替え、定数倍、定数倍の加算。これらは解を変えない。</li>
                    <li><strong>階段行列</strong>: 主成分が右下がりに並ぶ行列。</li>
                    <li><strong>簡約化</strong>: 主成分を1にし、その列の他成分を0にする操作。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
