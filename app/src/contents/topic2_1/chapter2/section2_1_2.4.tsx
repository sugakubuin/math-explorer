import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function DimensionAndExtension() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、「任意の基底を構成するベクトルの個数は一定である」という極めて重要な定理を学びました。
                この「一定の個数」こそが、そのベクトル空間の「広がり具合（自由度）」を表す最も本質的な数値となります。これを<strong>次元（Dimension）</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 次元の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">次元の定義</h2>

            <p className="leading-relaxed">
                前節で、基底の個数が基底の選び方によらないことを確認しました。したがって、この個数は空間そのものの性質として扱えます。空間の「大きさ」を測る指標として、この個数を次元と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 （ベクトル空間の次元）">
                <p>
                    ベクトル空間 <InlineMath math="V" /> が <InlineMath math="n" /> 個のベクトルからなる基底をもつとき、<InlineMath math="V" /> の<b>次元（Dimension）</b>は <InlineMath math="n" /> であるといい、<InlineMath math="\dim V = n" /> と表す。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2 text-sm">
                    <li><InlineMath math="V = \{\boldsymbol{0}\}" /> の場合（零ベクトルのみの空間）、基底は空集合（個数0）と考え、<InlineMath math="\dim V = 0" /> とする。</li>
                    <li>有限個のベクトルで生成されない場合（例えば連続関数空間など）、<InlineMath math="V" /> は「無限次元である」という。本章では主に有限次元ベクトル空間を扱う。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 （基本的な空間の次元）">
                <p><InlineMath math="\dim\mathbb{R}^n=n" />（標準基底が <InlineMath math="n" /> 個）、<InlineMath math="\dim\mathbb{R}[x]_{\leq n}=n+1" />（基底 <InlineMath math="1,x,\dots,x^n" />）、<InlineMath math="\dim M_{m\times n}(\mathbb{R})=mn" />（行列単位が <InlineMath math="mn" /> 個）、<InlineMath math="\dim\mathbb{C}^n=n" />（<InlineMath math="\mathbb{C}" /> 上の次元）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 （部分空間の次元の計算）">
                <p><InlineMath math="W=\{(x,y,z)\mid 2x-3y+z=0\}" /> の元は <InlineMath math="z=-2x+3y" /> を用いて <InlineMath math="(x,y,-2x+3y)=x(1,0,-2)+y(0,1,3)" /> と書ける。<InlineMath math="(1,0,-2)" /> と <InlineMath math="(0,1,3)" /> は線形独立なので <InlineMath math="W" /> の基底であり、<InlineMath math="\dim W=2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 （無限次元の例）">
                <p>多項式全体 <InlineMath math="\mathbb{R}[x]" /> を考える。有限個の多項式 <InlineMath math="p_1,\dots,p_k" /> の次数の最大値を <InlineMath math="d" /> とすると、それらの線形結合の次数は <InlineMath math="d" /> 以下であり、<InlineMath math="x^{d+1}" /> は表せない。したがって有限個のベクトルでは生成できず、<InlineMath math="\mathbb{R}[x]" /> は無限次元である。</p>
            </ContentBox>

            <p className="mt-4">
                たとえば、<InlineMath math="\dim \mathbb{R}^3 = 3" /> であり、平面であれば次元は 2、直線であれば次元は 1 となります。<br />
                また、2次以下の多項式全体 <InlineMath math="\mathbb{R}[x]_{\leq 2}" /> の次元は、基底が <InlineMath math="\{1, x, x^2\}" /> の3つであるため <InlineMath math="\dim \mathbb{R}[x]_{\leq 2} = 3" /> となります。（変数が <InlineMath math="x" /> だけでも、自由度のパラメータは <InlineMath math="a, b, c" /> の3つあるからです）。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 基底の拡張定理
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">基底の拡張定理</h2>

            <p>
                もし手元に「線形独立だけど、空間全体を生成するには足りない」ベクトルの組があったとします。
                このとき、足りないベクトルを外から上手く補充（拡張）してやることで、必ず全体空間の基底を完成させることができます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 （線形独立な集合の基底への拡張）">
                <p>
                    <InlineMath math="n" /> 次元ベクトル空間 <InlineMath math="V" /> において、<InlineMath math="k" /> 個のベクトル <InlineMath math="\{\boldsymbol{v}_1, \dots, \boldsymbol{v}_k\}" /> が線形独立であるとする（<InlineMath math="k \le n" />）。<br />
                    このとき、<InlineMath math="V" /> から適切な <InlineMath math="(n-k)" /> 個のベクトル <InlineMath math="\boldsymbol{v}_{k+1}, \dots, \boldsymbol{v}_n" /> を付け加えて、
                </p>
                <BlockMath math="\{\boldsymbol{v}_1, \dots, \boldsymbol{v}_k, \boldsymbol{v}_{k+1}, \dots, \boldsymbol{v}_n\}" />
                <p>
                    を <InlineMath math="V" /> の基底にすることができる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                基底の拡張定理は、線形独立な組から出発しても、不足分を補えば必ず基底に到達できることを保証します。構成的に証明します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> の基底 <InlineMath math="\{\boldsymbol{u}_1,\dots,\boldsymbol{u}_n\}" /> をとり、ベクトルの列 <InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_k,\boldsymbol{u}_1,\dots,\boldsymbol{u}_n" /> を考える。この列は <InlineMath math="V" /> を生成する。左から順に見て、「それ以前に残っているベクトルの線形結合で表せるベクトル」を削除していく。削除されるベクトルは残りのベクトルの線形結合で書けるので、削除してもスパンは変わらず、残った列 <InlineMath math="T" /> は <InlineMath math="V" /> を生成する。また、<InlineMath math="T" /> の各ベクトルはそれ以前のベクトルの線形結合で表せないので、<InlineMath math="T" /> は線形独立である。実際、<InlineMath math="\sum c_jt_j=\boldsymbol{0}" /> で最後の非零係数を <InlineMath math="c_J" /> とすると、<InlineMath math="t_J" /> がそれ以前のベクトルの線形結合になり矛盾する。したがって <InlineMath math="T" /> は <InlineMath math="V" /> の基底である。</p>
                <p className="mt-2"><InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_k" /> は線形独立であるから、これらのいずれもそれ以前のベクトルの線形結合では表せず、削除されない。Theorem 2.3-1 より <InlineMath math="T" /> の個数は <InlineMath math="n" /> であるから、<InlineMath math="\boldsymbol{u}_i" /> のうちちょうど <InlineMath math="n-k" /> 個が残り、<InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_k" /> に付け加えられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                拡張の手順を、<InlineMath math="\mathbb{R}^3" /> の具体例で実行してみます。
            </p>


            <ContentBox type="example" title="Example 2.4-4 （基底への拡張の計算）">
                <p><InlineMath math="\mathbb{R}^3" /> で線形独立な <InlineMath math="\{(1,1,0)\}" /> を基底に拡張する。<InlineMath math="(1,0,0)" /> と <InlineMath math="(0,0,1)" /> を追加した行列 <InlineMath math="\begin{pmatrix}1&1&0\\1&0&0\\0&0&1\end{pmatrix}" /> の行列式を第3列で展開すると <InlineMath math="1\cdot(0-1)=-1\neq 0" /> となるので、3本は線形独立で <InlineMath math="\mathbb{R}^3" /> の基底である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 部分空間の次元
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">部分空間の次元</h2>

            <p>
                拡張定理の帰結として、部分空間の次元に関する自然な性質が導かれます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 （部分空間の次元は全体空間の次元以下）">
                <p>
                    <InlineMath math="n" /> 次元ベクトル空間 <InlineMath math="V" /> の部分空間 <InlineMath math="W" /> について、以下が成り立つ。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><InlineMath math="\dim W \le \dim V" /> （部分空間の次元が全体を超えることはない）。</li>
                    <li><InlineMath math="\dim W = \dim V" /> ならば、<InlineMath math="W = V" /> である（部分が全体と同じ広がりを持つなら、それは全体そのものである）。</li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                部分空間の次元が全体空間の次元を超えないことは直観的には自然ですが、基底の存在から丁寧に示しておきます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W" /> の基底の存在から示す。<InlineMath math="V" /> は <InlineMath math="n" /> 個のベクトルで生成されるので、Lemma 2.3-1 により <InlineMath math="V" /> の線形独立なベクトルの個数は <InlineMath math="n" /> 以下である。<InlineMath math="W" /> から線形独立なベクトルを一つずつ選び、これ以上追加できなくなったところで止める。このとき選んだベクトルは <InlineMath math="W" /> を生成する（生成しない元が <InlineMath math="W" /> に残っていれば、それを追加できるはずだからである）ので、<InlineMath math="W" /> の基底 <InlineMath math="\{\boldsymbol{w}_1,\dots,\boldsymbol{w}_k\}" /> が得られる。</p>
                <p className="mt-2"><InlineMath math="\boldsymbol{w}_1,\dots,\boldsymbol{w}_k" /> は <InlineMath math="V" /> においても線形独立であるから、Lemma 2.3-1 により <InlineMath math="k\leq n" />、すなわち <InlineMath math="\dim W\leq\dim V" /> である。</p>
                <p className="mt-2"><InlineMath math="\dim W=n" /> とする。このとき <InlineMath math="\boldsymbol{w}_1,\dots,\boldsymbol{w}_n" /> は <InlineMath math="V" /> の線形独立なベクトルであり、Theorem 2.4-1 により <InlineMath math="n-n=0" /> 個のベクトルを付け加えて <InlineMath math="V" /> の基底にできる。すなわち <InlineMath math="\boldsymbol{w}_1,\dots,\boldsymbol{w}_n" /> 自身が <InlineMath math="V" /> の基底であり、<InlineMath math="V" /> を生成する。<InlineMath math="\boldsymbol{w}_i\in W" /> であるから <InlineMath math="V=\mathrm{Span}\{\boldsymbol{w}_i\}\subset W" /> となり、<InlineMath math="W=V" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                次元が一致する場合には何が起こるのか、例で見てみましょう。
            </p>


            <ContentBox type="example" title="Example 2.4-5 （次元の一致から部分空間が全体と等しい例）">
                <p><InlineMath math="W=\mathrm{Span}\{(1,0,0),(0,1,0),(1,1,1)\}" /> を考える。3本のベクトルを列とする行列は上三角行列で行列式が <InlineMath math="1\neq 0" /> となるので線形独立であり、<InlineMath math="\dim W=3=\dim\mathbb{R}^3" /> である。Proposition 2.4-1 により <InlineMath math="W=\mathbb{R}^3" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.4-5 のように、次元が一致すれば部分空間は全体と等しくなります。これを、基底であることの判定条件として一般の形にまとめておきます。
            </p>


            <ContentBox type="proposition" title="Proposition 2.4-2 （次元と同数のベクトルによる基底の判定）">
                <p><InlineMath math="n" /> 次元ベクトル空間 <InlineMath math="V" /> において、<InlineMath math="n" /> 個の線形独立なベクトル、または <InlineMath math="n" /> 個のベクトルからなる生成系は、いずれも <InlineMath math="V" /> の基底である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                拡張定理と次元の不等式を組み合わせて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> 個の線形独立なベクトルは Theorem 2.4-1 により <InlineMath math="n" /> 個の基底に拡張できるが、追加の必要はなく、そのまま基底である。<InlineMath math="n" /> 個のベクトルからなる生成系が線形従属なら、Proposition 2.1-2 によりあるベクトルを除いても生成系のままであるが、これを繰り返すと <InlineMath math="n" /> 個未満の基底が得られ、Theorem 2.3-1 の個数の一意性に反する。したがって生成系は線形独立であり、基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この判定条件を使うと、基底かどうかを、本数を数えるだけで判断できます。具体例で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 2.4-6 （行列式による基底の判定）">
                <p><InlineMath math="\{(1,1,0),(0,1,1),(1,0,1)\}" /> を列とする行列 <InlineMath math="\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}" /> の行列式を第1行で展開すると <InlineMath math="1\cdot(1\cdot 1-0\cdot 1)-0+1\cdot(1\cdot 1-1\cdot 0)=2\neq 0" /> となり、3個のベクトルは線形独立である。Proposition 2.4-2 により <InlineMath math="\mathbb{R}^3" /> の基底である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                最後に、基底を作る2つの方法を補足しておきます。
            </p>

            <ContentBox type="remark" title="基底の拡張と縮小">
                <p>基底を作る方法には、線形独立な集合に足していく方法（拡張）と、生成系から無駄なものを取り除いていく方法（縮小）の2通りがあります。どちらの操作でも最終的には同じ個数、すなわち次元に落ち着くことが Theorem 2.3-1 によって保証されています。後の章の証明では、部分空間の基底を全体の基底へ拡張するという操作が何度も登場します。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「次元と基底の拡張定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §2.5 では「座標と基底変換」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベクトル空間の<strong>次元</strong>とは、「基底を構成するベクトルの個数（自由度の数）」のことである（Definition 2.4-1）。</li>
                    <li>線形独立なベクトルがいくつかあるとき、足りないベクトルを補充して空間全体の基底に<strong>拡張</strong>することができる（Theorem 2.4-1）。</li>
                    <li>部分空間の次元は必ず全体の次元以下になり、次元が一致するなら二つの空間は全く同じものである（Proposition 2.4-1）。</li>
                    <li><InlineMath math="n" /> 次元空間では、<InlineMath math="n" /> 個の線形独立なベクトルは自動的に基底になる（Proposition 2.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
