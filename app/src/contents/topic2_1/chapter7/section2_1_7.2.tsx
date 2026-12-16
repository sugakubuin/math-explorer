import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig7_2_1 } from '../figures/Figures';

export default function JordanCellsAndNormalForm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、代数的重複度分の「一般化固有ベクトル」を集めれば、常に <InlineMath math="n" /> 本の基底を確保できることがわかりました。<br />
                基底を確保できたのであれば、それを用いて行列 <InlineMath math="A" /> を表現行列に変換（相似変換）することができます。<br />
                一般化固有ベクトルの「鎖」の性質に基づいて基底を選んだとき、そこに現れる規則的な形をしたブロック行列、それが<strong>ジョルダン標準形</strong>です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ジョルダン細胞</h2>

            <p>
                まずはジョルダン標準形を構成する最小単位（パーツ）である「ジョルダン細胞」を定義します。
            </p>

            <ContentBox type="definition" title="Definition 7.2-1 （ジョルダン細胞 / Jordan Block）">
                <p>
                    スカラー <InlineMath math="\lambda" /> を対角成分に持ち、そのすぐ一つ上（副対角成分）に <InlineMath math="1" /> が並び、それ以外のすべての成分が <InlineMath math="0" /> であるような <InlineMath math="k \times k" /> 正方行列を、<InlineMath math="\lambda" /> に対するサイズ <InlineMath math="k" /> の<b>ジョルダン細胞（あるいはジョルダンブロック）</b>と呼び、<InlineMath math="J_k(\lambda)" /> などと表す。
                </p>
                <BlockMath math="J_k(\lambda) = \begin{pmatrix} \lambda & 1 & 0 & \dots & 0 \\ 0 & \lambda & 1 & \dots & 0 \\ 0 & 0 & \lambda & \ddots & \vdots \\ \vdots & \vdots & \ddots & \ddots & 1 \\ 0 & 0 & \dots & 0 & \lambda \end{pmatrix} \quad (k \times k \text{ 行列})" />
                <p>
                    ※ <InlineMath math="k=1" /> のジョルダン細胞は、単なる1成分の行列 <InlineMath math="(\lambda)" /> である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 （3次のジョルダン細胞）">
                <p><InlineMath math="J_3(2)=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}" /> に対し <InlineMath math="N=J_3(2)-2I=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}" /> とおく。<InlineMath math="N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}\neq O" />、<InlineMath math="N^3=O" /> である。また <InlineMath math="N\boldsymbol{x}=\boldsymbol{0}" /> は <InlineMath math="x_2=x_3=0" /> と同値なので、固有空間は <InlineMath math="\mathrm{Span}\{\boldsymbol{e}_1\}" /> の1次元である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                細胞の副対角成分に 1 が並ぶ理由を、前節の鎖と結びつけて補足します。
            </p>


            <ContentBox type="remark" title="一般化固有ベクトルの鎖とジョルダン細胞の関係">
                <p>
                    なぜ「1つ上に1が並ぶ」のでしょうか。<br />
                    前節で見た、<InlineMath math="k" /> 本の一般化固有ベクトルからなる鎖 <InlineMath math="\{ \boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_k \}" /> を思い出してください。（<InlineMath math="\boldsymbol{v}_1" /> が真の固有ベクトルです。）<br />
                    この鎖は <InlineMath math="(A - \lambda I)\boldsymbol{v}_j = \boldsymbol{v}_{j-1}" /> を満たしていました。これを変形すると、
                </p>
                <BlockMath math="A\boldsymbol{v}_j = \lambda\boldsymbol{v}_j + \boldsymbol{v}_{j-1} \quad (j=2, \dots, k)" />
                <BlockMath math="A\boldsymbol{v}_1 = \lambda\boldsymbol{v}_1" />
                <p>
                    となります。<br />
                    この <InlineMath math="k" /> 本のベクトルをそのまま基底として採用し、行列 <InlineMath math="A" /> によってどのように変換されるかを眺めてみると…
                </p>
                <div className="overflow-x-auto text-sm">
                    <BlockMath math="\begin{aligned}
                                        &A(\boldsymbol{v}_1, \boldsymbol{v}_2, \boldsymbol{v}_3, \dots, \boldsymbol{v}_k) \\ 
                                        &= (\boldsymbol{v}_1, \boldsymbol{v}_2, \boldsymbol{v}_3, \dots, \boldsymbol{v}_k) \begin{pmatrix} \lambda & 1 & 0 & \dots & 0 \\ 0 & \lambda & 1 & \dots & 0 \\ 0 & 0 & \lambda & \ddots & \vdots \\ \vdots & \vdots & \ddots & \ddots & 1 \\ 0 & 0 & \dots & 0 & \lambda \end{pmatrix}
                                    \end{aligned}" />
                </div>
                <p>
                    表現行列がまさに<strong>ジョルダン細胞そのもの</strong>になります。<br />
                    ジョルダン細胞の「上の列の 1」は、鎖の中で「一つ下のランクのベクトルに飛び移る」という操作を表現しています。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ジョルダン標準形</h2>

            <p>
                ジョルダン細胞を「ブロック」として対角線上に並べたものがジョルダン標準形です。
            </p>

            <ContentBox type="definition" title="Definition 7.2-2 （ジョルダン標準形 / Jordan Normal Form）">
                <p>
                    いくつかのジョルダン細胞 <InlineMath math="J_1, J_2, \dots, J_m" /> を対角線上にブロックとして並べ、それ以外の成分をすべて <InlineMath math="0" /> とした次のようなブロック対角行列 <InlineMath math="J" /> を<b>ジョルダン標準形</b>と呼ぶ。
                </p>
                <BlockMath math="J = \begin{pmatrix} J_1 & & & \huge{0} \\ & J_2 & & \\ & & \ddots & \\ \huge{0} & & & J_m \end{pmatrix}" />
                <p>
                    （ここで、各 <InlineMath math="J_i" /> は必ずしも同じ固有値を持たなくてもよく、サイズもバラバラでよい。）
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-2 （ブロック対角行列の読み取り）">
                <p><InlineMath math="J=J_2(3)\oplus J_1(3)\oplus J_1(5)=\begin{pmatrix}3&1&0&0\\0&3&0&0\\0&0&3&0\\0&0&0&5\end{pmatrix}" /> の特性多項式は <InlineMath math="(t-3)^3(t-5)" /> であるから、固有値 <InlineMath math="3" /> の代数的重複度は <InlineMath math="3" />、固有値 <InlineMath math="5" /> の代数的重複度は <InlineMath math="1" /> である。<InlineMath math="J-3I" /> の階数は <InlineMath math="2" /> であるから、固有値 <InlineMath math="3" /> の幾何的重複度は <InlineMath math="4-2=2" /> であり、これは固有値 <InlineMath math="3" /> に属する細胞の個数に一致する。</p>
            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<>ジョルダン標準形 <InlineMath math="J=J_2(3)\oplus J_1(3)\oplus J_1(5)" />。固有値 <InlineMath math="3" /> の代数的重複度は <InlineMath math="3" />、幾何的重複度は細胞の個数 <InlineMath math="2" /> である。</>}>
                <Fig7_2_1 />
            </Figure>

            <p className="leading-relaxed">
                ジョルダン細胞を並べたものがジョルダン標準形です。次の定理は、どの複素行列もこの形に変形できること、そしてその形が細胞の並び順を除いて一意に定まることを保証します。
            </p>


            <ContentBox type="theorem" title="Theorem 7.2-1 （ジョルダン標準形の存在と一意性）">
                <p>
                    複素数を成分とする任意の <InlineMath math="n \times n" /> 正方行列 <InlineMath math="A" /> に対して、必ずある正則行列 <InlineMath math="P" /> が存在して、<InlineMath math="P^{-1} A P" /> が<strong>ジョルダン標準形</strong>になる。<br />
                    すなわち、あるジョルダン標準形 <InlineMath math="J" /> を用いて
                </p>
                <BlockMath math="P^{-1} A P = J" />
                <p>
                    と変形（相似変換）できる。
                </p>
                <p>
                    また、このジョルダン標準形 <InlineMath math="J" /> の形は、対角線上に並ぶジョルダン細胞の「順番の違い」を除いて<strong>完全に一意（Unique）</strong>に決まる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                存在は広義固有空間への直和分解から、一意性は <InlineMath math="(A-\lambda I)" /> のべき乗の核の次元から従います。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>存在を示す。Theorem 7.1-1 により <InlineMath math="\mathbb{C}^n=\bigoplus\widetilde{W}(\lambda_i)" /> であり、各 <InlineMath math="\widetilde{W}(\lambda_i)" /> は <InlineMath math="A" /> で不変である。<InlineMath math="\widetilde{W}(\lambda_i)" /> 上で <InlineMath math="N=A-\lambda_iI" /> は冪零であるから、次の主張を示せば十分である。</p>
                <p className="mt-2">主張：有限次元空間 <InlineMath math="V" /> 上の冪零変換 <InlineMath math="N" /> に対し、<InlineMath math="V" /> の基底として、<InlineMath math="N^j\boldsymbol{u}_i" />（<InlineMath math="0\leq j<k_i" />、<InlineMath math="N^{k_i}\boldsymbol{u}_i=\boldsymbol{0}" />）の形の鎖を並べたものがとれる。<InlineMath math="\dim V" /> に関する帰納法で示す。<InlineMath math="N=O" /> ならば任意の基底でよい。<InlineMath math="N\neq O" /> とすると、冪零変換は単射でないので <InlineMath math="\mathrm{Im}\,N\neq V" /> であり、<InlineMath math="\mathrm{Im}\,N" /> は <InlineMath math="N" /> で不変である。帰納法の仮定により <InlineMath math="\mathrm{Im}\,N" /> は鎖 <InlineMath math="N^j\boldsymbol{v}_i" />（<InlineMath math="0\leq j<m_i" />、<InlineMath math="i=1,\dots,r" />）からなる基底をもつ。<InlineMath math="N\boldsymbol{u}_i=\boldsymbol{v}_i" /> となる <InlineMath math="\boldsymbol{u}_i" /> を選ぶ。鎖の末尾 <InlineMath math="N^{m_i-1}\boldsymbol{v}_i" /> は <InlineMath math="\ker N" /> の線形独立なベクトルであるから、これを <InlineMath math="\ker N" /> の基底に拡張するために付け加えるベクトルを <InlineMath math="\boldsymbol{w}_1,\dots,\boldsymbol{w}_s" /> とする。このとき <InlineMath math="N^j\boldsymbol{u}_i" />（<InlineMath math="0\leq j\leq m_i" />）と <InlineMath math="\boldsymbol{w}_l" /> の個数は <InlineMath math="\sum(m_i+1)+s=\dim\mathrm{Im}\,N+r+s=\dim\mathrm{Im}\,N+\dim\ker N=\dim V" /> である。線形関係 <InlineMath math="\sum a_{ij}N^j\boldsymbol{u}_i+\sum b_l\boldsymbol{w}_l=\boldsymbol{0}" /> に <InlineMath math="N" /> を作用させると <InlineMath math="\displaystyle \sum_{j<m_i}a_{ij}N^j\boldsymbol{v}_i=\boldsymbol{0}" /> となり、<InlineMath math="\mathrm{Im}\,N" /> の基底の独立性から <InlineMath math="j<m_i" /> の係数 <InlineMath math="a_{ij}" /> はすべて <InlineMath math="0" /> である。残る式 <InlineMath math="\sum a_{i,m_i}N^{m_i-1}\boldsymbol{v}_i+\sum b_l\boldsymbol{w}_l=\boldsymbol{0}" /> の左辺は <InlineMath math="\ker N" /> の基底の線形結合であるから係数はすべて <InlineMath math="0" /> となる。個数と独立性から、これらは <InlineMath math="V" /> の基底をなす。</p>
                <p className="mt-2">鎖 <InlineMath math="\boldsymbol{u},N\boldsymbol{u},\dots,N^{k-1}\boldsymbol{u}" /> を <InlineMath math="\boldsymbol{v}_1=N^{k-1}\boldsymbol{u}" />、…、<InlineMath math="\boldsymbol{v}_k=\boldsymbol{u}" /> と並べると <InlineMath math="(A-\lambda_iI)\boldsymbol{v}_j=\boldsymbol{v}_{j-1}" /> となり、この基底に関する表現行列は <InlineMath math="J_k(\lambda_i)" /> である（Definition 7.2-1 の後の Remark）。全固有値の鎖を集めたものがジョルダン基底となり、<InlineMath math="P^{-1}AP=J" /> を得る。</p>
                <p className="mt-2">一意性を示す。固有値 <InlineMath math="\lambda" /> と <InlineMath math="N=J-\lambda I" /> をとる。サイズ <InlineMath math="k" /> の細胞 <InlineMath math="J_k(\lambda)" /> では <InlineMath math="\dim\ker N^j=\min(j,k)" /> であり、他の固有値の細胞では <InlineMath math="N" /> が正則であるから核に寄与しない。したがって <InlineMath math="\dim\ker(J-\lambda I)^j-\dim\ker(J-\lambda I)^{j-1}" /> は、固有値 <InlineMath math="\lambda" /> の細胞のうちサイズが <InlineMath math="j" /> 以上のものの個数に等しい。左辺の次元は <InlineMath math="A" /> と相似な行列で同じ値をとるので、各サイズの細胞の個数は <InlineMath math="A" /> から決まり、<InlineMath math="J" /> は細胞の並べ替えを除いて一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                代数的重複度が同じでも、標準形が異なる例を見てみましょう。
            </p>


            <ContentBox type="example" title="Example 7.2-3 （同じ重複度でも異なる標準形）">
                <p>固有値 <InlineMath math="2" /> の代数的重複度が <InlineMath math="3" /> である3次行列では、細胞のサイズの組が <InlineMath math="(3)" />、<InlineMath math="(2,1)" />、<InlineMath math="(1,1,1)" /> の3通りあり、それぞれ <InlineMath math="J_3(2)" />、<InlineMath math="J_2(2)\oplus J_1(2)" />、<InlineMath math="2I" /> である。固有値 <InlineMath math="2" /> の幾何的重複度（細胞の個数）はそれぞれ <InlineMath math="1,2,3" /> であり、<InlineMath math="\mathrm{rank}(J-2I)" /> は <InlineMath math="2,1,0" /> と異なる。階数は相似変換で変わらない（Proposition 3.5-1 の議論）ので、これら3つは互いに相似でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                対角行列も、ジョルダン標準形の特別な場合として捉えられます。この点を補足しておきます。
            </p>


            <ContentBox type="remark" title="対角行列はジョルダン標準形の「特別なケース」">
                <p>
                    ジョルダン標準形において、<strong>「使われているすべてのジョルダン細胞のサイズが <InlineMath math="1 \times 1" /> である」</strong>場合を想像してみてください。<br />
                    サイズ1のジョルダン細胞は、ただの「<InlineMath math="\lambda" />」という1成分だけです。これを対角線上に並べると、真上に <InlineMath math="1" /> が存在しない、完全な<strong>「対角行列」</strong>になります。
                </p>
                <p>
                    つまり、<strong>完全な対角化は「すべてのジョルダンブロックがサイズ1である」という、ジョルダン標準形における特別なケース</strong>であるといえます。<br />
                    ジョルダン標準形は、相似変換によってあらゆる行列を分類・表現する標準形です。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ジョルダン細胞と標準形の定義」の内容を、次にまとめます。続く §7.3 では「ジョルダン標準形の計算手順」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対角に固有値、その一つ上に <InlineMath math="1" /> が並ぶブロック行列を<strong>ジョルダン細胞</strong>という（Definition 7.2-1）。これは、一般化固有ベクトルの鎖による表現行列になっている。</li>
                    <li>ジョルダン細胞を対角線上に並べた形を<strong>ジョルダン標準形</strong>という（Definition 7.2-2）。</li>
                    <li><strong>すべての行列</strong>は（複素数の範囲で）必ずジョルダン標準形に変形できる。これを保証するのが Theorem 7.2-1 である。対角化できる行列は、ジョルダン細胞がすべてサイズ1の中の特別なケースにすぎない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
