import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function JordanNormalFormCalculation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「どんな行列もジョルダン標準形に変形できる」ということは分かりましたが、では「具体的にどのような形のジョルダン細胞が、何個ずつ並ぶのか」はどのように調べればよいのでしょうか。<br />
                その鍵を握るのが<strong>「最小多項式（Minimal Polynomial）」</strong>という新しい多項式の概念です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小多項式</h2>

            <p>
                特性多項式 <InlineMath math="\Phi_A(t)" /> は「<InlineMath math="t" /> に代入して <InlineMath math="0" /> となる等式（特性方程式）」を与える多項式でしたが、ここでは「変数 <InlineMath math="t" /> の代わりに<strong>行列 <InlineMath math="A" /> 自身を代入して零行列になる多項式</strong>」を考えます。
            </p>

            <ContentBox type="definition" title="Definition 7.3-1 （最小多項式 / Minimal Polynomial）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> に対して、多項式 <InlineMath math="m(t)" /> に <InlineMath math="A" /> を代入した結果が「零行列（すべての成分が <InlineMath math="0" /> の行列）」になるとき、すなわち</p>
                <BlockMath math="m(A) = O" />
                <p>を満たすとき、<InlineMath math="m(t)" /> を「<InlineMath math="A" /> の零化多項式」と呼ぶ。
                </p>
                <p>
                    そのような零化多項式の中で、<b>次数が最も低く、かつモニック（最高次の係数が <InlineMath math="1" />）</b>である一意の多項式 <InlineMath math="\mu_A(t)" /> を、行列 <InlineMath math="A" /> の<b>最小多項式</b>と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 （最小多項式の計算）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\0&2\end{pmatrix}" /> では <InlineMath math="A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}\neq O" /> であり、<InlineMath math="(A-2I)^2=O" /> である。最小多項式は <InlineMath math="(t-2)^2" /> を割り切り、<InlineMath math="t-2" /> では <InlineMath math="A" /> を零にできないので、<InlineMath math="\mu_A(t)=(t-2)^2" /> となる。一方 <InlineMath math="A=2I" /> では <InlineMath math="A-2I=O" /> であるから <InlineMath math="\mu_A(t)=t-2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 7.3-1 で見たように、最小多項式は、行列を代入すると零行列になる多項式のうち、次数が最も低いものです。その基本的な性質を次の命題にまとめます。
            </p>


            <ContentBox type="proposition" title="Proposition 7.3-1 （最小多項式の性質）">
                <p><InlineMath math="m(A)=O" /> を満たす任意の多項式 <InlineMath math="m(t)" /> は <InlineMath math="\mu_A(t)" /> で割り切れる。特に <InlineMath math="\mu_A(t)" /> は一意に定まる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                多項式の割り算を用いて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m(t)=q(t)\mu_A(t)+r(t)" />（<InlineMath math="\deg r<\deg\mu_A" />）と割り算する。<InlineMath math="r(A)=m(A)-q(A)\mu_A(A)=O" /> であるから、<InlineMath math="r\neq 0" /> ならば <InlineMath math="r" /> を最高次の係数で割ったモニック多項式が <InlineMath math="\mu_A" /> より低い次数の零化多項式となり、<InlineMath math="\mu_A" /> の最小性に反する。よって <InlineMath math="r=0" /> であり <InlineMath math="\mu_A" /> は <InlineMath math="m" /> を割り切る。一意性は、次数が等しい2つのモニックな零化多項式の差が次数の低い零化多項式となることから、差が <InlineMath math="0" /> に限られることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="mt-4">
                ところで、特性多項式 <InlineMath math="\Phi_A(t)" /> と最小多項式 <InlineMath math="\mu_A(t)" /> の間には、線形代数学における最も有名な定理の一つである極めて重大な関係があります。
            </p>



            <ContentBox type="theorem" title="Theorem 7.3-1 （ケーリー＝ハミルトンの定理 / Cayley-Hamilton Theorem）">
                <p>任意の正方行列 <InlineMath math="A" /> は自分自身の特性多項式の零点である。すなわち</p>
                <BlockMath math="\Phi_A(A)=O" />
                <p>が成り立つ。したがって最小多項式 <InlineMath math="\mu_A(t)" /> は <InlineMath math="\Phi_A(t)" /> を割り切る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ケーリー＝ハミルトンの定理を、広義固有空間への分解を利用して証明します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \Phi_A(t)=\prod_{i=1}^k(t-\lambda_i)^{m_i}" /> とする。Theorem 7.1-1 により <InlineMath math="\mathbb{C}^n=\bigoplus\widetilde{W}(\lambda_i)" /> であり、<InlineMath math="\dim\widetilde{W}(\lambda_i)=m_i" /> である。<InlineMath math="\widetilde{W}(\lambda_i)" /> 上で <InlineMath math="N_i=A-\lambda_iI" /> は冪零で、<InlineMath math="m_i" /> 次元空間上の冪零変換は <InlineMath math="N_i^{m_i}=O" /> を満たす（核の列 <InlineMath math="\ker N_i\subset\ker N_i^2\subset\cdots" /> は真に増える間は毎回次元が増えるので、<InlineMath math="m_i" /> 回以内に全体に達する）。<InlineMath math="\displaystyle \Phi_A(A)=\prod_j(A-\lambda_jI)^{m_j}" /> の因子は互いに可換であるから、<InlineMath math="\boldsymbol{v}\in\widetilde{W}(\lambda_i)" /> に対し <InlineMath math="(A-\lambda_iI)^{m_i}" /> を先に作用させて <InlineMath math="\Phi_A(A)\boldsymbol{v}=\boldsymbol{0}" /> を得る。直和分解により任意のベクトルはこのような成分の和であるから <InlineMath math="\Phi_A(A)=O" /> である。さらに Proposition 7.3-1 により <InlineMath math="\mu_A(t)" /> は <InlineMath math="\Phi_A(t)" /> を割り切る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                定理を、具体的な2次行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 7.3-2 （2次行列での確認）">
                <p><InlineMath math="A=\begin{pmatrix}1&2\\3&4\end{pmatrix}" /> では <InlineMath math="\mathrm{tr}\,A=5" />、<InlineMath math="\det A=4-6=-2" /> であるから <InlineMath math="\Phi_A(t)=t^2-5t-2" /> である。<InlineMath math="A^2=\begin{pmatrix}7&10\\15&22\end{pmatrix}" /> であり、<InlineMath math="A^2-5A-2I=\begin{pmatrix}7-5-2&10-10\\15-15&22-20-2\end{pmatrix}=O" /> となり、定理の主張が確認できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ケーリー＝ハミルトンの定理には、一見もっともらしい誤った証明があります。その理由を補足しておきます。
            </p>


            <ContentBox type="remark" title="誤った証明について">
                <p><InlineMath math="\Phi_A(t)=\det(tI-A)" /> の <InlineMath math="t" /> に <InlineMath math="A" /> を代入して <InlineMath math="\det(AI-A)=\det O=0" /> とする「証明」は誤りです。行列式の中の <InlineMath math="t" /> はスカラーなので、そこに行列 <InlineMath math="A" /> を入れて計算したものは、スカラー <InlineMath math="\det(O)" /> です。示したいのは行列 <InlineMath math="\Phi_A(A)" /> が零行列であることで、両者は別の対象です。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小多項式によるジョルダン細胞の決定</h2>

            <p>
                最小多項式 <InlineMath math="\mu_A(t)" /> は特性多項式 <InlineMath math="\Phi_A(t)" /> を割り切るため、最小多項式も <InlineMath math="\Phi_A(t)" /> と同じ因数（固有値を根とする因数）で構成されています（Theorem 7.3-1）。<br />
                実は、この<strong>「最小多項式の各因数のべき乗（何乗されているか）」が、まさにその固有値におけるジョルダン細胞の「最大サイズ」を表している</strong>のです。
            </p>


            <ContentBox type="proposition" title="Proposition 7.3-2 （最小多項式と最大の細胞サイズ）">
                <p>最小多項式における因子 <InlineMath math="(t-\lambda)^m" /> の指数 <InlineMath math="m" /> は、固有値 <InlineMath math="\lambda" /> に対する最大のジョルダン細胞のサイズに等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最小多項式の指数が最大の細胞のサイズを与えることを、ジョルダン標準形について調べて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>相似な行列は同じ最小多項式をもつので、<InlineMath math="A" /> をジョルダン標準形として考えてよい。ジョルダン細胞 <InlineMath math="J_k(\lambda)" /> は <InlineMath math="(J_k(\lambda)-\lambda I)^k=O" /> かつ <InlineMath math="(J_k(\lambda)-\lambda I)^{k-1}\neq O" /> を満たすので、Proposition 7.3-1 により最小多項式は <InlineMath math="(t-\lambda)^k" /> である。ブロック対角行列に多項式を代入すると各ブロックに代入した結果が並ぶので、全体の最小多項式は各細胞の最小多項式の最小公倍数であり、固有値 <InlineMath math="\lambda" /> の因子の指数は <InlineMath math="\lambda" /> の細胞のサイズの最大値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この性質を使うと、ジョルダン細胞のサイズを順に決めていくことができます。手順を整理しておきます。
            </p>

            <ContentBox type="remark" title="最小多項式を用いたジョルダン細胞の決定手順">
                <ol className="list-decimal pl-5 mt-2 space-y-4">
                    <li>
                        <strong>特性多項式を計算する：</strong><br />
                        <InlineMath math="\Phi_A(t) = \det(tI - A) = (t - \lambda_1)^{a_1} (t - \lambda_2)^{a_2} \dots" /> を求め、各固有値の「代数的重複度（<InlineMath math="a_i" />）」を調べます。<br />
                        <span className="text-sm text-slate-600 dark:text-slate-400">（<InlineMath math="\lambda_i" /> に対するすべてのジョルダン細胞のサイズの「合計」が <InlineMath math="a_i" /> になります。）</span>
                    </li>
                    <li>
                        <strong>幾何的重複度を計算する：</strong><br />
                        各固有値について <InlineMath math="(A - \lambda_i I)\boldsymbol{x} = \boldsymbol{0}" /> を解き、1次独立な固有ベクトルの数（幾何的重複度 <InlineMath math="g_i = \dim W(\lambda_i)" />）を求めます。<br />
                        <span className="text-sm text-slate-600 dark:text-slate-400">（これが <InlineMath math="\lambda_i" /> に対するジョルダン細胞の「個数」です。）</span>
                    </li>
                    <li>
                        <strong>最小多項式を特定する：</strong><br />
                        <InlineMath math="A" /> を代入して零行列になるモニック多項式のうち、次数が最小のものを求めます。<br />
                        たとえば <InlineMath math="\mu_A(t) = (t - \lambda_1)^{m_1} (t - \lambda_2)^{m_2} \dots" /> であれば、この <InlineMath math="m_i" /> が <InlineMath math="\lambda_i" /> に対するジョルダン細胞の「最大サイズ」です。
                    </li>
                    <li>
                        <strong>個数、合計サイズ、最大サイズから形を決定する：</strong><br />
                        「合計サイズが <InlineMath math="a_i" />」「個数が <InlineMath math="g_i" />」「一番大きいブロックのサイズが <InlineMath math="m_i" />」という3つの情報を使って、細胞のサイズの組み合わせ（例：3次細胞1個と1次細胞2個、など）を絞り込みます。
                    </li>
                </ol>
                <p className="mt-4">
                    固有値の代数的重複度が <InlineMath math="3" /> 以下であれば、(1) と (2) だけでジョルダン細胞の構成が1つに決まります。重複度が <InlineMath math="4" /> 以上になると、幾何的重複度が同じでも <InlineMath math="(3,1)" /> と <InlineMath math="(2,2)" /> のように構成が複数残ることがあり、(3) の最小多項式が必要になります。重複度が <InlineMath math="6" /> 以下なら、(1)〜(3) で構成が1つに決まります。
                </p>
                <p className="mt-2">
                    ただし、重複度が <InlineMath math="7" /> 以上では、3つの情報でも決まらないことがあります。例えば、重複度 <InlineMath math="7" />、個数 <InlineMath math="3" />、最大サイズ <InlineMath math="3" /> の場合、<InlineMath math="(3,3,1)" /> と <InlineMath math="(3,2,2)" /> の2通りが残ります。このようなときは、<InlineMath math="k = 1, 2, \dots" /> について <InlineMath math="\dim \ker (A - \lambda_i I)^k" /> を計算します。<InlineMath math="\dim \ker (A - \lambda_i I)^k - \dim \ker (A - \lambda_i I)^{k-1}" /> が、サイズ <InlineMath math="k" /> 以上の細胞の個数に等しいので、これで構成が決まります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                決定手順を、具体的な状況に当てはめてみましょう。
            </p>



            <ContentBox type="example" title="Example 7.3-3 （サイズの決定）">
                <p>ある行列 <InlineMath math="A" /> の固有値 <InlineMath math="\lambda = 3" /> について、以下の結果が得られたとす。</p>
                <ul className="list-disc pl-5 mt-2 mb-2 space-y-1 text-sm">
                    <li>代数的重複度が <InlineMath math="5" />（ジョルダン細胞のサイズの合計が5）</li>
                    <li>幾何的重複度が <InlineMath math="2" />（固有ベクトルが2本 ＝ ジョルダン細胞は2個）</li>
                </ul>
                <p>
                    合計サイズ5を2個のブロックに分ける方法は、整数の分割を考えると<br />
                    「<InlineMath math="4 + 1 = 5" />」か「<InlineMath math="3 + 2 = 5" />」<br />
                    の2パターンしかない（ブロックは「4次と1次」か「3次と2次」のどちらか）。
                </p>
                <p>
                    ここで最小多項式を計算して、その因子が <InlineMath math="(t - 3)^3" />、つまり最大サイズが 3 だと判明したとす。<br />
                    これによって「4次と1次」の可能性が消え、ジョルダン細胞は「3次の細胞が1つと、2次の細胞が1つ（3+2）」であることが完全に特定できるのである。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ジョルダン標準形の計算手順」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「ジョルダン基底の構成」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="A" /> を代入して零行列になる最も次数の低い多項式を<strong>最小多項式</strong>という（Definition 7.3-1）。特性多項式もこの条件を満たし、最小多項式は特性多項式を割り切る（Theorem 7.3-1）。</li>
                    <li>特性多項式（代数的重複度）は細胞の<strong>合計サイズ</strong>を教え、幾何的重複度は細胞の<strong>個数</strong>を教え、最小多項式は細胞の<strong>最大サイズ</strong>を教える。</li>
                    <li>これら3つの情報を組み合わせることで、どのようなサイズのジョルダン細胞がいくつ並ぶのかを正確に決定することができる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
