import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function GeneralizedEigenspaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前章で見たように、行列 <InlineMath math="A" /> のある固有値 <InlineMath math="\lambda" /> において「幾何的重複度 <InlineMath math="<" /> 代数的重複度」となる場合、固有ベクトル（<InlineMath math="A\boldsymbol{v} = \lambda\boldsymbol{v}" /> を満たすベクトル）だけでは空間全体を張る基底を作ることができません。<br />
                対角化を諦めて「ジョルダン標準形」という次善の策を採用するためには、足りない分のベクトルを固有空間 <InlineMath math="W(\lambda) = \ker(A - \lambda I)" /> の外から補充してやる必要があります。そのために導入されるのが<strong>広義固有空間</strong>の概念です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">広義固有空間の定義</h2>

            <p>
                「<InlineMath math="A - \lambda I" /> を1回掛けて <InlineMath math="\boldsymbol{0}" /> になる空間」が通常の固有空間 <InlineMath math="\ker(A - \lambda I)" /> でした。<br />
                ベクトルが足りないなら、条件を少し緩めて「<InlineMath math="A - \lambda I" /> を2回、3回、…と<strong>何回か掛ければ <InlineMath math="\boldsymbol{0}" /> になる空間</strong>」へと探索範囲を広げます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 （広義固有空間 / Generalized Eigenspace）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> とその固有値 <InlineMath math="\lambda" /> に対して、次のような部分空間の列を考える。
                </p>
                <BlockMath math="W_1(\lambda) = \ker(A - \lambda I)" />
                <BlockMath math="W_2(\lambda) = \ker((A - \lambda I)^2)" />
                <BlockMath math="\vdots" />
                <BlockMath math="W_k(\lambda) = \ker((A - \lambda I)^k)" />
                <p>
                    <InlineMath math="(A - \lambda I)^j\boldsymbol{v} = \boldsymbol{0}" /> ならば <InlineMath math="(A - \lambda I)^{j+1}\boldsymbol{v} = \boldsymbol{0}" /> であるから、包含関係 <InlineMath math="W_1(\lambda) \subset W_2(\lambda) \subset W_3(\lambda) \subset \dots" /> が成り立つ。<br />
                    全体空間は有限次元（<InlineMath math="n" />次元）であるため、この拡大はある自然数 <InlineMath math="m" />（<InlineMath math="m \leq n" />）で必ず停止する。つまり <InlineMath math="W_m(\lambda) = W_{m+1}(\lambda) = \dots" /> となる。
                </p>
                <p>
                    この極限として得られる拡大がストップした部分空間 <InlineMath math="\ker((A - \lambda I)^n)" /> 全体を、固有値 <InlineMath math="\lambda" /> に属する<b>広義固有空間（一般化固有空間）</b>と呼び、<InlineMath math="\widetilde{W}(\lambda)" /> などと表す。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 （2次行列の広義固有空間）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\0&2\end{pmatrix}" /> の固有値 <InlineMath math="2" /> について、<InlineMath math="A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}" /> の核は <InlineMath math="y=0" /> を満たすベクトル全体 <InlineMath math="\mathrm{Span}\{\boldsymbol{e}_1\}" /> である。一方 <InlineMath math="(A-2I)^2=O" /> であるから <InlineMath math="\ker(A-2I)^2=\mathbb{C}^2" /> となり、広義固有空間は <InlineMath math="\widetilde{W}(2)=\mathbb{C}^2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 （3次行列の広義固有空間）">
                <p><InlineMath math="A=\begin{pmatrix}3&1&0\\0&3&0\\0&0&5\end{pmatrix}" /> について、<InlineMath math="A-3I=\begin{pmatrix}0&1&0\\0&0&0\\0&0&2\end{pmatrix}" /> の核は <InlineMath math="y=z=0" /> より <InlineMath math="\mathrm{Span}\{\boldsymbol{e}_1\}" /> であり、<InlineMath math="(A-3I)^2=\begin{pmatrix}0&0&0\\0&0&0\\0&0&4\end{pmatrix}" /> の核は <InlineMath math="z=0" /> より <InlineMath math="\mathrm{Span}\{\boldsymbol{e}_1,\boldsymbol{e}_2\}" /> である。これ以上の冪でも核は増えないので <InlineMath math="\widetilde{W}(3)=\mathrm{Span}\{\boldsymbol{e}_1,\boldsymbol{e}_2\}" /> となる。また <InlineMath math="A-5I=\begin{pmatrix}-2&1&0\\0&-2&0\\0&0&0\end{pmatrix}" /> の核は <InlineMath math="x=y=0" /> より <InlineMath math="\mathrm{Span}\{\boldsymbol{e}_3\}" /> であり、冪をとっても同じであるから <InlineMath math="\widetilde{W}(5)=\mathrm{Span}\{\boldsymbol{e}_3\}" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">広義固有空間の性質</h2>

            <p>
                通常の固有空間の次元（幾何的重複度）は代数的重複度に届かないことがありましたが、広義固有空間まで拡張すると、その次元は<strong>代数的重複度にぴったり一致</strong>することが示されます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 （広義固有空間の次元と代数的重複度）">
                <p>
                    <InlineMath math="n \times n" /> 正方行列 <InlineMath math="A" /> の特性多項式 <InlineMath math="\Phi_A(t)" /> が、相異なる複素固有値 <InlineMath math="\lambda_1, \dots, \lambda_k" /> を用いて
                </p>
                <BlockMath math="\Phi_A(t) = (t - \lambda_1)^{m_1} (t - \lambda_2)^{m_2} \cdots (t - \lambda_k)^{m_k}" />
                <p>
                    と因数分解されるとする（<InlineMath math="m_i" /> は各固有値の代数的重複度で、<InlineMath math="\sum m_i = n" />）。
                </p>
                <p>
                    このとき、各広義固有空間 <InlineMath math="\widetilde{W}(\lambda_i) = \ker((A - \lambda_i I)^n)" /> の次元は、必ずその固有値の代数的重複度 <InlineMath math="m_i" /> に等しい。
                </p>
                <BlockMath math="\dim \widetilde{W}(\lambda_i) = m_i" />
                <p>
                    さらに、全体空間 <InlineMath math="\mathbb{C}^n" /> はこれらの広義固有空間の直和に分解される。
                </p>
                <BlockMath math="\mathbb{C}^n = \widetilde{W}(\lambda_1) \oplus \widetilde{W}(\lambda_2) \oplus \dots \oplus \widetilde{W}(\lambda_k)" />
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 7.1-1 の証明では、<InlineMath math="A-\lambda_1 I" /> のべき乗の核と像が、ある次数から先は変化しなくなることを利用します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N=A-\lambda_1I" /> とおき、<InlineMath math="K=\ker N^n" />、<InlineMath math="R=\mathrm{Im}\,N^n" /> とする。核の列 <InlineMath math="\ker N\subset\ker N^2\subset\cdots" /> は <InlineMath math="n" /> 次元空間の中で増加するので <InlineMath math="n" /> 回以内に止まり、<InlineMath math="\ker N^{2n}=\ker N^n" /> である。<InlineMath math="\boldsymbol{v}\in K\cap R" /> とすると、<InlineMath math="\boldsymbol{v}=N^n\boldsymbol{w}" /> と書け、<InlineMath math="N^n\boldsymbol{v}=N^{2n}\boldsymbol{w}=\boldsymbol{0}" /> から <InlineMath math="\boldsymbol{w}\in\ker N^{2n}=\ker N^n" /> となるので <InlineMath math="\boldsymbol{v}=\boldsymbol{0}" /> である。次元定理（Theorem 3.3-1）から <InlineMath math="\dim K+\dim R=n" /> であるから <InlineMath math="\mathbb{C}^n=K\oplus R" /> を得る。<InlineMath math="K" /> と <InlineMath math="R" /> はともに <InlineMath math="N" /> で、したがって <InlineMath math="A" /> で不変である。</p>
                <p className="mt-2"><InlineMath math="A" /> を <InlineMath math="K" /> に制限すると、<InlineMath math="N" /> が冪零であるから固有値は <InlineMath math="\lambda_1" /> のみで、特性多項式は <InlineMath math="(t-\lambda_1)^{\dim K}" /> である。<InlineMath math="R" /> 上では <InlineMath math="N" /> は単射である（<InlineMath math="\boldsymbol{v}\in R" /> が <InlineMath math="N\boldsymbol{v}=\boldsymbol{0}" /> なら <InlineMath math="\boldsymbol{v}\in K\cap R=\{\boldsymbol{0}\}" />）から、<InlineMath math="\lambda_1" /> は <InlineMath math="A|_R" /> の固有値でない。<InlineMath math="\Phi_A" /> は <InlineMath math="A|_K" /> と <InlineMath math="A|_R" /> の特性多項式の積であるから、<InlineMath math="\Phi_A" /> における <InlineMath math="(t-\lambda_1)" /> の指数 <InlineMath math="m_1" /> は <InlineMath math="\dim K" /> に等しい。</p>
                <p className="mt-2"><InlineMath math="i\geq 2" /> のとき <InlineMath math="\widetilde{W}(\lambda_i)\subset R" /> である。実際 <InlineMath math="\boldsymbol{v}\in\widetilde{W}(\lambda_i)" /> を <InlineMath math="\boldsymbol{v}=\boldsymbol{a}+\boldsymbol{b}" />（<InlineMath math="\boldsymbol{a}\in K" />、<InlineMath math="\boldsymbol{b}\in R" />）と分解すると、<InlineMath math="(A-\lambda_iI)^n\boldsymbol{a}\in K" />、<InlineMath math="(A-\lambda_iI)^n\boldsymbol{b}\in R" /> の和が <InlineMath math="\boldsymbol{0}" /> なので、<InlineMath math="(A-\lambda_iI)^n\boldsymbol{a}=\boldsymbol{0}" /> となる。<InlineMath math="K" /> 上で <InlineMath math="A-\lambda_iI=N+(\lambda_1-\lambda_i)I" /> は（<InlineMath math="N" /> が冪零で <InlineMath math="\lambda_1\neq\lambda_i" /> であるから）正則であり、<InlineMath math="\boldsymbol{a}=\boldsymbol{0}" /> を得る。したがって <InlineMath math="R" /> に制限した <InlineMath math="A|_R" /> についても同じ議論を固有値の個数に関する帰納法で繰り返すことができ、<InlineMath math="R=\widetilde{W}(\lambda_2)\oplus\cdots\oplus\widetilde{W}(\lambda_k)" /> かつ <InlineMath math="\dim\widetilde{W}(\lambda_i)=m_i" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                広義固有空間への直和分解を、Example 7.1-2 の3次行列で確認します。
            </p>


            <ContentBox type="example" title="Example 7.1-3 （次元と直和分解の確認）">
                <p>Example 7.1-2 の <InlineMath math="A" /> では、<InlineMath math="\dim\widetilde{W}(3)=2" /> は固有値 <InlineMath math="3" /> の代数的重複度（特性多項式 <InlineMath math="(t-3)^2(t-5)" /> における指数）に等しく、<InlineMath math="\dim\widetilde{W}(5)=1" /> も代数的重複度に等しい。<InlineMath math="\mathbb{C}^3=\mathrm{Span}\{\boldsymbol{e}_1,\boldsymbol{e}_2\}\oplus\mathrm{Span}\{\boldsymbol{e}_3\}" /> であり、<InlineMath math="2+1=3=\dim\mathbb{C}^3" /> となって直和分解が確認できる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般化固有ベクトル</h2>

            <p>
                Theorem 7.1-1 が意味することは極めて重要です。<br />
                「真の固有ベクトル」だけでは <InlineMath math="n" /> 本集まらなくても、<strong>「広義固有空間からベクトルを補充すれば、必ず空間全体を張る <InlineMath math="n" /> 本の独立なベクトル（基底）を確保できる」</strong>ということです。<br />
                この補充されるベクトルには特別な名前がついています。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 （一般化固有ベクトル・広義固有ベクトル / Generalized Eigenvector）">
                <p>
                    広義固有空間 <InlineMath math="\widetilde{W}(\lambda)" /> に属するベクトルを、固有値 <InlineMath math="\lambda" /> に属する<b>一般化固有ベクトル（広義固有ベクトル）</b>と呼ぶ。
                </p>
                <p>
                    特に、自然数 <InlineMath math="k \geq 1" /> に対して
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li><InlineMath math="(A - \lambda I)^k\boldsymbol{v} = \boldsymbol{0}" /> を満たし、かつ</li>
                    <li><InlineMath math="(A - \lambda I)^{k-1}\boldsymbol{v} \neq \boldsymbol{0}" /></li>
                </ul>
                <p>
                    を満たすとき、<InlineMath math="\boldsymbol{v}" /> を「<b>ランク <InlineMath math="k" /> の一般化固有ベクトル</b>」と呼ぶ。<br />
                    （ランク1の一般化固有ベクトルとは、<InlineMath math="(A - \lambda I)^1\boldsymbol{v} = \boldsymbol{0}" /> を満たす「通常の固有ベクトル」のことである。）
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 （階数2の一般化固有ベクトル）">
                <p>Example 7.1-2 の <InlineMath math="A" /> と固有値 <InlineMath math="3" /> について <InlineMath math="\boldsymbol{e}_2=(0,1,0)^T" /> をとると、<InlineMath math="(A-3I)\boldsymbol{e}_2=(1,0,0)^T=\boldsymbol{e}_1\neq\boldsymbol{0}" />、<InlineMath math="(A-3I)^2\boldsymbol{e}_2=(A-3I)\boldsymbol{e}_1=\boldsymbol{0}" /> である。したがって <InlineMath math="\boldsymbol{e}_2" /> は階数 <InlineMath math="2" /> の一般化固有ベクトルであり、<InlineMath math="(A-3I)\boldsymbol{e}_2=\boldsymbol{e}_1" /> は固有ベクトルである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般化固有ベクトルの階数どうしの関係を、「鎖」という見方で補足します。
            </p>


            <ContentBox type="remark" title="鎖（Chain）のような関係">
                <p>
                    ランク <InlineMath math="k" /> の一般化固有ベクトル <InlineMath math="\boldsymbol{v}_k" /> に <InlineMath math="(A - \lambda I)" /> を順番に掛けていくと、どうなるでしょうか。
                </p>
                <BlockMath math="\boldsymbol{v}_{k-1} = (A - \lambda I)\boldsymbol{v}_k" />
                <BlockMath math="\boldsymbol{v}_{k-2} = (A - \lambda I)^2\boldsymbol{v}_k = (A-\lambda I)\boldsymbol{v}_{k-1}" />
                <BlockMath math="\vdots" />
                <BlockMath math="\boldsymbol{v}_1 = (A - \lambda I)^{k-1}\boldsymbol{v}_k" />
                <BlockMath math="\boldsymbol{0} = (A - \lambda I)^k\boldsymbol{v}_k = (A-\lambda I)\boldsymbol{v}_1" />
                <p>
                    最後に得られる <InlineMath math="\boldsymbol{v}_1" /> は <InlineMath math="(A - \lambda I)\boldsymbol{v}_1 = \boldsymbol{0}" /> を満たすため、これが「真の固有ベクトル」になります。<br />
                    このように、一般化固有ベクトルは <InlineMath math="(A - \lambda I)" /> を掛けるごとにランクが1つずつ下がり、最後には真の固有ベクトルに行き着くという<strong>「鎖（Chain）」</strong>を形成します。<br />
                    この鎖こそが、次節で学ぶ「ジョルダン細胞」を構成するための骨格ブロックとなります。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「広義固有空間」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「ジョルダン細胞と標準形の定義」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="(A - \lambda I)" /> を繰り返し掛けることで <InlineMath math="\boldsymbol{0}" /> になるベクトルの集合を<strong>広義固有空間</strong>という（Definition 7.1-1）。</li>
                    <li>広義固有空間の次元は、その固有値の<strong>代数的重複度</strong>に必ず一致し、全空間はこれらの直和に分解される（Theorem 7.1-1）。これによって対角化不能な行列でも基底を <InlineMath math="n" /> 本確保する道が開かれた。</li>
                    <li>そこに含まれるベクトルを<strong>一般化固有ベクトル</strong>と呼び、それらは <InlineMath math="(A - \lambda I)" /> の作用によって鎖のようにつながっている（Definition 7.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
