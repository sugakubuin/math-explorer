import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FundamentalMatricesAndGeneralSolutions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="x' = Ax" /> の解を <InlineMath math="n" /> 個並べた行列を考えると、解全体の構造を行列の言葉で整理できます。この節では基本行列を定義し、それが <InlineMath math="e^{At}" /> と正則行列の積で尽くされることを示します。また、行列式の時間変化を表すリウヴィルの公式を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed"><InlineMath math="n" /> 個の未知関数をもつ系では、初期値を <InlineMath math="n" /> 個の数で指定します。そのため、独立な解を <InlineMath math="n" /> 個用意すれば、すべての解を表せると期待できます。それらを1つの行列にまとめると、独立性を行列式で判定できます。</p>
            <p className="leading-relaxed">まず、まとめる行列の定義から始めます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本行列の定義</h2>

            <p className="leading-relaxed">
                行列値関数 <InlineMath math="X(t)" /> が <InlineMath math="X' = AX" /> を満たすことは、<InlineMath math="X" /> の各列が <InlineMath math="x' = Ax" /> の解であることと同じです。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (基本行列)">
                <p><InlineMath math="n" /> 次正方行列値の <InlineMath math="C^1" /> 関数 <InlineMath math="X(t)" /> が <InlineMath math="X' = AX" /> を満たし、すべての <InlineMath math="t" /> で <InlineMath math="\det X(t) \neq 0" /> であるとき、<InlineMath math="X" /> を <InlineMath math="x' = Ax" /> の<b>基本行列</b>（fundamental matrix）という。その列は線形独立な <InlineMath math="n" /> 個の解である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (回転の方程式の基本行列)">
                <p><InlineMath math="A = \begin{pmatrix}0&1\\-1&0\end{pmatrix}" /> と</p>
                <BlockMath math="X(t) = \begin{pmatrix}\sin t&\cos t\\\cos t&-\sin t\end{pmatrix}" />
                <p>を考える。</p>
                <BlockMath math="X' = \begin{pmatrix}\cos t&-\sin t\\-\sin t&-\cos t\end{pmatrix} = AX" />
                <p>であり、<InlineMath math="\det X = -\sin^2t - \cos^2t = -1 \neq 0" /> なので、<InlineMath math="X" /> は基本行列である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例では行列式が一定でした。一般には、行列式は <InlineMath math="A" /> のトレースで決まる指数関数的な変化をします。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (リウヴィルの公式)">
                <p><InlineMath math="X' = AX" /> ならば</p>
                <BlockMath math="\det X(t) = \det X(0)\,e^{t\,\mathrm{tr}A}" />
                <p>である。特に、ある時刻で <InlineMath math="\det X \neq 0" /> なら、すべての時刻で <InlineMath math="\det X \neq 0" /> である。この公式はアーベルの公式とも呼ばれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>行列式は各行について線形なので、積の微分法則から、<InlineMath math="(\det X)'" /> は「第 <InlineMath math="i" /> 行だけを <InlineMath math="X'" /> の第 <InlineMath math="i" /> 行に置き換えた行列式」の <InlineMath math="i = 1, \ldots, n" /> にわたる和である。<InlineMath math="X' = AX" /> から、<InlineMath math="X'" /> の第 <InlineMath math="i" /> 行は <InlineMath math="\displaystyle \sum_ja_{ij}" />（<InlineMath math="X" /> の第 <InlineMath math="j" /> 行）である。これを第 <InlineMath math="i" /> 行に入れた行列式は、<InlineMath math="j \neq i" /> の項は同じ行を 2 つ持つので 0 となり、<InlineMath math="a_{ii}\det X" /> だけが残る。よって</p>
                <BlockMath math="(\det X)' = \Big(\sum_ia_{ii}\Big)\det X = (\mathrm{tr}A)\det X" />
                <p>であり、この 1 階線形方程式を解くと主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                基本行列の代表は <InlineMath math="e^{At}" /> であり、他の基本行列はすべてこれから得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (基本行列の一般形)">
                <p><InlineMath math="e^{At}" /> は <InlineMath math="X(0) = I" /> を満たす基本行列である。逆に任意の基本行列 <InlineMath math="X" /> は、正則行列 <InlineMath math="C = X(0)" /> によって <InlineMath math="X(t) = e^{At}C" /> と書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.1-1 から <InlineMath math="(e^{At})' = Ae^{At}" /> であり、<InlineMath math="e^{At}" /> は正則である（Proposition 2.1-1 (3)）。逆に <InlineMath math="X" /> を基本行列とすると、<InlineMath math="A" /> と <InlineMath math="e^{-At}" /> は可換なので</p>
                <BlockMath math="(e^{-At}X)' = -Ae^{-At}X + e^{-At}AX = O" />
                <p>である。よって <InlineMath math="e^{-At}X(t) = X(0)" />、すなわち <InlineMath math="X(t) = e^{At}X(0)" /> であり、<InlineMath math="\det X(0) \neq 0" /> なので <InlineMath math="C = X(0)" /> は正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.3-1 の基本行列で、定理とリウヴィルの公式を確かめます。
            </p>

            <ContentBox type="example" title="Example 2.3-2 (基本行列の表示)">
                <p>回転の行列 <InlineMath math="A" /> に対して <InlineMath math="e^{At} = \begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}" /> である（Example 2.3-1 の <InlineMath math="X" /> の列を入れ替えれば確かめられる）。<InlineMath math="C = X(0) = \begin{pmatrix}0&1\\1&0\end{pmatrix}" /> とすると</p>
                <BlockMath math="e^{At}C = \begin{pmatrix}\sin t&\cos t\\\cos t&-\sin t\end{pmatrix} = X(t)" />
                <p>である。また <InlineMath math="\mathrm{tr}A = 0" /> なので、リウヴィルの公式から <InlineMath math="\det X(t) = \det X(0) = -1" /> で一定であり、直接計算と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">基本行列は1つに定まりませんが、どれを選んでも右から定数の正則行列を掛ける違いしかありません。この事実を使って、解の全体を記述します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一般解と初期値問題の解</h2>

            <p className="leading-relaxed">
                基本行列を使うと、解全体の集合が完全に記述できます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (同次系の一般解)">
                <p><InlineMath math="x' = Ax" /> の解全体は <InlineMath math="n" /> 次元のベクトル空間であり、写像 <InlineMath math="x_0 \mapsto e^{At}x_0" /> はその同型を与える。<InlineMath math="X" /> を任意の基本行列とすると、<InlineMath math="x(0) = x_0" /> を満たす解は</p>
                <BlockMath math="x(t) = X(t)X(0)^{-1}x_0 = e^{At}x_0" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>解の線形結合は解なので、解全体はベクトル空間である。写像 <InlineMath math="x_0 \mapsto e^{At}x_0" /> は線形で、Theorem 2.1-1 の一意性からすべての解はこの形に書けるので全射である。<InlineMath math="t = 0" /> での値が <InlineMath math="x_0" /> なので単射でもある。よって解全体は <InlineMath math="\mathbb{R}^n" /> と同型で、<InlineMath math="n" /> 次元である。最後に Theorem 2.3-1 から <InlineMath math="X(t)X(0)^{-1} = e^{At}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="A" /> が対角化できるときは、初期値を固有ベクトルで展開すると簡単に解が得られます。
            </p>

            <ContentBox type="example" title="Example 2.3-3 (固有ベクトル展開による解)">
                <p><InlineMath math="A = \begin{pmatrix}1&2\\0&3\end{pmatrix}" />、<InlineMath math="x(0) = (1, -1)^T" /> とする。固有値 1 の固有ベクトルは <InlineMath math="v_1 = (1, 0)^T" />、固有値 3 の固有ベクトルは <InlineMath math="v_2 = (1, 1)^T" /> である。<InlineMath math="x(0) = 2v_1 - v_2" /> で、<InlineMath math="e^{At}v_i = e^{\lambda_it}v_i" /> なので</p>
                <BlockMath math="x(t) = 2e^tv_1 - e^{3t}v_2 = \begin{pmatrix}2e^t - e^{3t}\\-e^{3t}\end{pmatrix}" />
                <p>である。検算：<InlineMath math="x_1' = 2e^t - 3e^{3t}" /> と <InlineMath math="x_1 + 2x_2 = 2e^t - 3e^{3t}" /> が一致し、<InlineMath math="x_2' = -3e^{3t} = 3x_2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で整理した解の空間の見方は、解の長時間の振る舞いを議論するときの土台になります。第3章では、解を具体的に書けない非線形の系に目を向けます。</p>

            <p className="leading-relaxed">
                基本行列の行列式は、高階の方程式で学んだロンスキアンの一般化になっています。
            </p>

            <ContentBox type="remark" title="ロンスキアンとの関係">
                <p><InlineMath math="n" /> 階方程式 <InlineMath math="y^{(n)} + a_{n-1}y^{(n-1)} + \cdots + a_0y = 0" /> を <InlineMath math="x = (y, y', \ldots, y^{(n-1)})^T" /> で連立系に直すと、<InlineMath math="n" /> 個の解から作った基本行列の行列式はロンスキアンそのものです（微分方程式の基礎理論）。係数行列のトレースは <InlineMath math="-a_{n-1}" /> なので、リウヴィルの公式は <InlineMath math="W(t) = W(0)e^{-a_{n-1}t}" /> を与えます。幾何的には、<InlineMath math="\det X" /> は解ベクトルが張る平行体の符号付き体積であり、その変化率が <InlineMath math="\mathrm{tr}A" /> であることを表しています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「基本行列と一般解」の内容を、次にまとめます。続く §2.4 では「非斉次連立ODEの解法」に進みます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="X' = AX" /> を満たし行列式が 0 にならない行列を基本行列といい、その列は線形独立な解である。</li>
                    <li>リウヴィルの公式 <InlineMath math="\det X(t) = \det X(0)e^{t\,\mathrm{tr}A}" /> から、行列式は 0 になるか常に 0 でないかのどちらかである。</li>
                    <li>任意の基本行列は <InlineMath math="e^{At}C" />（<InlineMath math="C" /> は正則）と書ける。</li>
                    <li>解全体は <InlineMath math="n" /> 次元で、初期値問題の解は <InlineMath math="X(t)X(0)^{-1}x_0 = e^{At}x_0" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
