import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AffineSpacesAndAffineMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                合同変換は距離を保つ変換でした。距離や角度を問わず、「直線は直線に移る」「平行線は平行線に移る」といった、より緩い性質だけを保つ変換を考えると、アフィン幾何が得られます。この節では、原点という特別な点を持たないアフィン空間を、ベクトル空間の作用として定義し、アフィン写像がアフィン結合を保つ写像として特徴づけられることを示します。ベクトル空間と線形写像の理論は線形代数学を前提とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アフィン空間</h2>

            <p className="leading-relaxed">
                物理的な空間には原点が定まっていません。点の「位置」には意味がなく、2 点の差（ベクトル）にだけ意味があります。この状況を数学的にとらえたのが次の定義です。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (アフィン空間)">
                <p>空でない集合 <InlineMath math="\mathcal{A}" /> と実ベクトル空間 <InlineMath math="V" />、および写像 <InlineMath math="\mathcal{A} \times V \to \mathcal{A}" />、<InlineMath math="(P, v) \mapsto P + v" /> の組で、次の条件を満たすものを<b>アフィン空間（affine space）</b>という。</p>
                <p>(1) <InlineMath math="(P + v) + w = P + (v + w)" />、<InlineMath math="P + 0 = P" />。</p>
                <p>(2) 任意の <InlineMath math="P, Q \in \mathcal{A}" /> に対し、<InlineMath math="Q = P + v" /> となる <InlineMath math="v \in V" /> がただ 1 つ存在する。</p>
                <p>この <InlineMath math="v" /> を <InlineMath math="\overrightarrow{PQ}" /> と書く。<InlineMath math="\dim\mathcal{A} = \dim V" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (超平面と連立一次方程式の解)">
                <p><InlineMath math="\mathcal{A} = \{(x, y, z) \in \mathbb{R}^3 : x + y + z = 1\}" /> は、<InlineMath math="V = \{(x, y, z) : x + y + z = 0\}" /> を作用させたアフィン空間（2 次元）である。<InlineMath math="V" /> の元を足しても和が <InlineMath math="1" /> のままだからである。<InlineMath math="P = (1, 0, 0)" />、<InlineMath math="Q = (0, 1, 0)" /> に対し <InlineMath math="\overrightarrow{PQ} = (-1, 1, 0) \in V" /> である。同様に、連立一次方程式 <InlineMath math="Ax = b" /> の解集合は、同次方程式の解空間 <InlineMath math="\ker A" /> を作用させたアフィン空間である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                アフィン空間では、点の和は定義できませんが、係数の和が <InlineMath math="1" /> の 1 次結合（アフィン結合）は定義できます。その定義が基点によらないことは、次の命題で確認します。
            </p>

            <ContentBox type="definition" title="Definition 2.3-2 (アフィン結合とアフィン部分空間)">
                <p>点 <InlineMath math="P_1, \ldots, P_k \in \mathcal{A}" /> と、<InlineMath math="\lambda_1 + \cdots + \lambda_k = 1" /> を満たす実数 <InlineMath math="\lambda_i" /> に対し、点 <InlineMath math="O" /> を 1 つ選んで</p>
                <BlockMath math="\sum_i \lambda_iP_i = O + \sum_i \lambda_i\overrightarrow{OP_i}" />
                <p>と定め、<b>アフィン結合（affine combination）</b>という。アフィン結合で閉じた <InlineMath math="\mathcal{A}" /> の空でない部分集合を<b>アフィン部分空間（affine subspace）</b>という。<InlineMath math="\overrightarrow{P_0P_1}, \ldots, \overrightarrow{P_0P_k}" /> が一次独立であるとき、<InlineMath math="P_0, \ldots, P_k" /> は<b>アフィン独立（affinely independent）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (アフィン結合の計算)">
                <p>Example 2.3-1 の点 <InlineMath math="(1, 0, 0)" />、<InlineMath math="(0, 1, 0)" />、<InlineMath math="(0, 0, 1)" /> の係数 <InlineMath math="1/3" /> ずつのアフィン結合を計算する。<InlineMath math="O" /> を原点にとると <InlineMath math="\frac{1}{3}(1, 0, 0) + \frac{1}{3}(0, 1, 0) + \frac{1}{3}(0, 0, 1) = (1/3, 1/3, 1/3)" />。<InlineMath math="O = (1, 0, 0)" /> にとると、<InlineMath math="\overrightarrow{OP_i}" /> は <InlineMath math="(0, 0, 0)" />、<InlineMath math="(-1, 1, 0)" />、<InlineMath math="(-1, 0, 1)" /> で、<InlineMath math="O + \frac{1}{3}(-2, 1, 1) = (1/3, 1/3, 1/3)" /> となり、同じ点が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                上の計算で基点を変えても結果が変わらなかったことは、偶然ではありません。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (基点によらないこと)">
                <p>アフィン結合 <InlineMath math="\displaystyle \sum_i \lambda_iP_i" /> は、基点 <InlineMath math="O" /> の選び方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>別の基点 <InlineMath math="O'" /> を用いると、<InlineMath math="\overrightarrow{O'P_i} = \overrightarrow{O'O} + \overrightarrow{OP_i}" /> であるから</p>
                <BlockMath math="O' + \sum_i \lambda_i\overrightarrow{O'P_i} = O' + \Bigl(\sum_i \lambda_i\Bigr)\overrightarrow{O'O} + \sum_i \lambda_i\overrightarrow{OP_i}" />
                <p>で、<InlineMath math="\displaystyle \sum_i \lambda_i = 1" /> より右辺は <InlineMath math="\displaystyle O' + \overrightarrow{O'O} + \sum_i \lambda_i\overrightarrow{OP_i} = O + \sum_i \lambda_i\overrightarrow{OP_i}" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アフィン写像</h2>

            <p className="leading-relaxed">
                アフィン空間の間の写像のうち、アフィン構造を保つものを定義します。基点を 1 つ固定すると、ベクトル空間の線形写像に平行移動を加えた形になります。
            </p>

            <ContentBox type="definition" title="Definition 2.3-3 (アフィン写像とアフィン変換)">
                <p>アフィン空間 <InlineMath math="\mathcal{A}, \mathcal{B}" />（それぞれ <InlineMath math="V, W" /> を作用させる）の間の写像 <InlineMath math="f : \mathcal{A} \to \mathcal{B}" /> に対し、線形写像 <InlineMath math="\varphi : V \to W" /> が存在して</p>
                <BlockMath math="f(P + v) = f(P) + \varphi(v)" />
                <p>が成り立つとき、<InlineMath math="f" /> を<b>アフィン写像（affine map）</b>という。全単射なアフィン写像を<b>アフィン変換（affine transformation）</b>といい、<InlineMath math="\mathcal{A} = \mathbb{R}^n" /> のときその全体のなす群を <InlineMath math="\mathrm{Aff}(n)" /> と書く。座標では <InlineMath math="f(x) = Ax + b" />（<InlineMath math="A" /> は行列、<InlineMath math="A \in GL_n(\mathbb{R})" /> のときアフィン変換）と表される。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (アフィン変換の例)">
                <p><InlineMath math="f(x, y) = (2x + y + 1, x + y - 1)" /> は、</p>
                <BlockMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad b = \begin{pmatrix} 1 \\ -1 \end{pmatrix}" />
                <p>により <InlineMath math="f(x) = Ax + b" /> と書け、<InlineMath math="\det A = 1 \neq 0" /> で可逆であるから、アフィン変換である。<InlineMath math="A" /> は直交行列ではないので、合同変換ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                アフィン写像は、アフィン結合を保つ写像として特徴づけられます。この特徴づけは、次節以降の不変量の議論で繰り返し使います。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (アフィン写像の特徴づけ)">
                <p>写像 <InlineMath math="f : \mathcal{A} \to \mathcal{B}" /> がアフィン写像であることと、任意のアフィン結合を保つこと、すなわち</p>
                <BlockMath math="f\Bigl(\sum_i \lambda_iP_i\Bigr) = \sum_i \lambda_if(P_i) \qquad \Bigl(\sum_i \lambda_i = 1\Bigr)" />
                <p>が成り立つことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="f" /> がアフィン写像とする。基点 <InlineMath math="O" /> をとり、<InlineMath math="f(O)" /> を <InlineMath math="\mathcal{B}" /> の基点とする。<InlineMath math="\overrightarrow{f(O)f(P_i)} = \varphi(\overrightarrow{OP_i})" /> であるから、<InlineMath math="\varphi" /> の線形性より</p>
                <BlockMath math="f\Bigl(O + \sum_i \lambda_i\overrightarrow{OP_i}\Bigr) = f(O) + \sum_i \lambda_i\varphi(\overrightarrow{OP_i}) = \sum_i \lambda_if(P_i)" />
                <p>を得る。</p>
                <p>(<InlineMath math="\Leftarrow" />) <InlineMath math="f" /> がアフィン結合を保つとする。基点 <InlineMath math="O" /> を固定し、<InlineMath math="\varphi(v) = \overrightarrow{f(O)f(O + v)}" /> と定める。<InlineMath math="v, w \in V" />、<InlineMath math="\lambda, \mu \in \mathbb{R}" /> に対し、<InlineMath math="O + \lambda v + \mu w = (1 - \lambda - \mu)O + \lambda(O + v) + \mu(O + w)" /> はアフィン結合であるから、<InlineMath math="f" /> でこの等式が保たれて <InlineMath math="\varphi(\lambda v + \mu w) = \lambda\varphi(v) + \mu\varphi(w)" /> を得る。すなわち <InlineMath math="\varphi" /> は線形で、<InlineMath math="f(O + v) = f(O) + \varphi(v)" /> である。一般の点 <InlineMath math="P" /> に対しては <InlineMath math="P + v = O + (\overrightarrow{OP} + v)" /> より <InlineMath math="f(P + v) = f(O) + \varphi(\overrightarrow{OP}) + \varphi(v) = f(P) + \varphi(v)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                特に中点（<InlineMath math="\lambda_1 = \lambda_2 = 1/2" /> のアフィン結合）は、アフィン写像で中点に移ります。
            </p>

            <ContentBox type="example" title="Example 2.3-4 (中点の保存)">
                <p>Example 2.3-3 の <InlineMath math="f" /> で、<InlineMath math="(0, 0)" /> と <InlineMath math="(2, 2)" /> の中点 <InlineMath math="(1, 1)" /> の像は <InlineMath math="f(1, 1) = (2 + 1 + 1, 1 + 1 - 1) = (4, 1)" /> である。一方 <InlineMath math="f(0, 0) = (1, -1)" />、<InlineMath math="f(2, 2) = (4 + 2 + 1, 2 + 2 - 1) = (7, 3)" /> の中点は <InlineMath math="(4, 1)" /> で、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                アフィン空間の考え方を補足します。
            </p>

            <ContentBox type="remark" title="原点を忘れたベクトル空間">
                <p>アフィン空間は、ベクトル空間から原点を忘れたものと言えます。点どうしの和や、点のスカラー倍には意味がありませんが、差（ベクトル）や、係数の和が <InlineMath math="1" /> の結合（重心）には意味があります。物理の位置空間や時刻の軸、あるいは §4.2 で見るように射影空間のアフィン部分は、アフィン空間として記述されます。次の §2.4 では、アフィン変換が保つ量を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>アフィン空間は、ベクトル空間が単純推移的に作用する集合である。</li>
                    <li>アフィン結合は、係数の和が <InlineMath math="1" /> のとき基点によらず定まる（Proposition 2.3-1）。</li>
                    <li>アフィン写像は、線形写像に平行移動を加えたもの <InlineMath math="f(x) = Ax + b" /> である。</li>
                    <li>アフィン写像であることは、アフィン結合を保つことと同値である（Theorem 2.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
