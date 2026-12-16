import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function SpectralDecompositionTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「行列を対角化できる」ということは、行列のもつ性質を理解する上で有力な手段でした。<br />
                本章では、この対角化可能性を<strong>「空間の直交射影の和（スペクトル分解）」</strong>という全く新しい幾何学的な視点から捉え直します。これにより、行列のべき乗や逆行列だけでなく、「行列の指数関数（<InlineMath math="e^A" />）」といったより高度な「行列関数」への扉が開かれます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトル分解定理</h2>

            <p>
                Chapter 11のスペクトル定理において、実対称行列 <InlineMath math="A" /> は直交行列 <InlineMath math="Q" /> を用いて <InlineMath math="A = Q \Lambda Q^T" /> と直交対角化できることを見ました。<br />
                この式を、列ベクトル <InlineMath math="\boldsymbol{q}_i" /> を用いて書き下し直すと、次のような幾何学的構造が現れます。
            </p>

            <ContentBox type="theorem" title="Theorem 13.1-1 （スペクトル分解定理 / Spectral Decomposition Theorem）">
                <p>
                    <InlineMath math="n \times n" /> の実対称行列 <InlineMath math="A" /> の固有値を <InlineMath math="\lambda_1, \lambda_2, \dots, \lambda_k" />（重複を除いた相異なる値）、それぞれの固有空間に対する直交射影行列を <InlineMath math="P_1, P_2, \dots, P_k" /> とする。<br />
                    このとき、行列 <InlineMath math="A" /> は固有値と直交射影行列の線形結合として次のように分解できる（分解の一意性は Proposition 13.1-1 で示す）。
                </p>
                <BlockMath math="A = \lambda_1 P_1 + \lambda_2 P_2 + \dots + \lambda_k P_k = \sum_{i=1}^k \lambda_i P_i" />
                <p>
                    ここで、射影行列 <InlineMath math="P_i" /> は以下の重要な性質（分解系列の性質）を満たす。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><InlineMath math="P_i^2 = P_i = P_i^T" /> （各 <InlineMath math="P_i" /> は直交射影行列である）</li>
                    <li><InlineMath math="i \neq j" /> ならば <InlineMath math="P_i P_j = O" /> （異空間への射影は互いに直交するため、連続して射影すると零行列になる）</li>
                    <li><InlineMath math="P_1 + P_2 + \dots + P_k = I" /> （すべての固有空間への射影を足し合わせると、元の空間全体を覆う恒等変換（完全性の関係）になる）</li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                スペクトル定理の式を、固有ベクトルごとの項に書き直すことで得られます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    対称行列 <InlineMath math="A" /> の重複を込めた固有値を並べた対角行列を <InlineMath math="\Lambda" />、対応する正規直交な固有ベクトルを列とする直交行列を <InlineMath math="Q = (\boldsymbol{q}_1, \boldsymbol{q}_2, \dots, \boldsymbol{q}_n)" /> とする。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li>
                        <InlineMath math="A = Q \Lambda Q^T" /> を列ベクトルと行ベクトルの積へと展開する。
                        <BlockMath math="A = (\boldsymbol{q}_1, \boldsymbol{q}_2, \dots, \boldsymbol{q}_n) \begin{pmatrix} \lambda_1 & & O \\ & \ddots & \\ O & & \lambda_n \end{pmatrix} \begin{pmatrix} \boldsymbol{q}_1^T \\ \boldsymbol{q}_2^T \\ \vdots \\ \boldsymbol{q}_n^T \end{pmatrix}" />
                        <BlockMath math="\begin{aligned} &= \lambda_1 \boldsymbol{q}_1 \boldsymbol{q}_1^T + \lambda_2 \boldsymbol{q}_2 \boldsymbol{q}_2^T + \dots + \lambda_n \boldsymbol{q}_n \boldsymbol{q}_n^T \\ &= \sum_{i=1}^n \lambda_i \boldsymbol{q}_i \boldsymbol{q}_i^T \end{aligned}" />
                    </li>
                    <li>
                        ここで、<InlineMath math="\boldsymbol{q}_i \boldsymbol{q}_i^T" /> は、ノルムが1のベクトル <InlineMath math="\boldsymbol{q}_i" /> が張る1次元の空間への<strong>（直交）射影行列</strong>である。
                    </li>
                    <li>
                        重複する固有値がある場合、同じ固有値 <InlineMath math="\lambda" /> に属するいくつかの <InlineMath math="\boldsymbol{q}_i \boldsymbol{q}_i^T" /> の和を一つの行列 <InlineMath math="P_\lambda" /> にまとめる。この <InlineMath math="P_\lambda" /> は、固有値 <InlineMath math="\lambda" /> の固有空間全体への直交射影行列となる。<br />
                        結果として、相異なる固有値 <InlineMath math="\lambda_1, \dots, \lambda_k" /> に対する射影行列 <InlineMath math="P_1, \dots, P_k" /> を用いて <InlineMath math="\displaystyle A = \sum_{i=1}^k \lambda_i P_i" /> と書ける。
                    </li>
                    <li>
                        各性質の確認：
                        <ul className="list-disc pl-5 mt-1 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                            <li><InlineMath math="P_i^2 = P_i" /> は、各 <InlineMath math="\boldsymbol{q}_j \boldsymbol{q}_j^T" /> が <InlineMath math="\boldsymbol{q}_j^T \boldsymbol{q}_j = 1" /> より射影行列であり、異なる列の積が次の計算で消えることから従う。</li>
                            <li><InlineMath math="\boldsymbol{q}_i" /> たちは互いに直交している（<InlineMath math="\boldsymbol{q}_i^T \boldsymbol{q}_j = 0" />）ので、<InlineMath math="(\boldsymbol{q}_i \boldsymbol{q}_i^T)(\boldsymbol{q}_j \boldsymbol{q}_j^T) = \boldsymbol{q}_i (\boldsymbol{q}_i^T \boldsymbol{q}_j) \boldsymbol{q}_j^T = 0" /> となり <InlineMath math="P_i P_j = O" />。</li>
                            <li>完全性の関係 <InlineMath math="\sum P_i = I" /> は、<InlineMath math="\sum \boldsymbol{q}_i \boldsymbol{q}_i^T = Q Q^T = I" /> （直交行列の性質）から直ちに従う。</li>
                        </ul>
                    </li>
                </ol>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                2次の実対称行列を、射影の和として表してみましょう。
            </p>


            <ContentBox type="example" title="Example 13.1-1 （2次の実対称行列のスペクトル分解）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> の固有値は <InlineMath math="3,\ 1" /> であり、対応する単位固有ベクトルは <InlineMath math="(1,1)^T/\sqrt{2}" />、<InlineMath math="(1,-1)^T/\sqrt{2}" /> である。したがって</p>
                <BlockMath math="P_1=\frac{1}{2}\begin{pmatrix}1\\1\end{pmatrix}\begin{pmatrix}1&1\end{pmatrix}=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix},\qquad P_2=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}" />
                <p className="mt-2">となる。実際、<InlineMath math="3P_1+1\cdot P_2=\dfrac{1}{2}\begin{pmatrix}3+1&3-1\\3-1&3+1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}=A" /> と成分が一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 13.1-2 （重複固有値をもつ場合）">
                <p><InlineMath math="A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}" /> の固有値は <InlineMath math="2" />（固有ベクトル <InlineMath math="(1,1,1)^T" />）と <InlineMath math="-1" />（重複度 <InlineMath math="2" />）である。全成分が <InlineMath math="1" /> の行列を <InlineMath math="J" /> とすると、固有値 <InlineMath math="2" /> の固有空間への射影は <InlineMath math="P_1=\dfrac{1}{3}J" /> である。固有値 <InlineMath math="-1" /> の固有空間は <InlineMath math="(1,1,1)^T" /> の直交補空間（2次元）であるから、その射影は <InlineMath math="P_2=I-P_1" /> である。実際</p>
                <BlockMath math="\begin{aligned} 2P_1+(-1)P_2 &= 2P_1-(I-P_1) \\ &= 3P_1-I = J-I = A \end{aligned}" />
                <p className="mt-2">となる。重複固有値 <InlineMath math="-1" /> に対する <InlineMath math="P_2" /> は階数 <InlineMath math="2" /> の射影行列であり、固有ベクトルの選び方によらず定まる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性と射影の公式</h2>

            <p>
                スペクトル分解が「行列の指紋」とも呼ばれるのは、この分解が（対角化の際の固有ベクトルの選び方のように自由度を持たず）その行列に対して本質的に一意的であるためです。
            </p>

            <ContentBox type="proposition" title="Proposition 13.1-1 （スペクトル分解の一意性）">
                <p>
                    ある行列 <InlineMath math="A" /> が、互いに異なるスカラー <InlineMath math="\mu_1, \dots, \mu_m" /> と、性質 1~3（<InlineMath math="P_i^2 = P_i, P_i P_j = O, \sum P_i = I" />）を満たす零でない対称行列の組 <InlineMath math="P_1', \dots, P_m'" /> を用いて
                    <BlockMath math="A = \sum_{i=1}^m \mu_i P_i'" />
                    と書けたと仮定する。このとき、<InlineMath math="\mu_i" /> は必ず <InlineMath math="A" /> の固有値（その全体）と一致し、対応する <InlineMath math="P_i'" /> はその固有空間への直交射影になり、分解はスペクトル分解と完全に一致する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                固有値ごとにまとめた分解が一意であることを、射影の性質を使って示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="j" /> を一つ選び、<InlineMath math="\displaystyle A=\sum_i\mu_iP_i'" /> の両辺に右から <InlineMath math="P_j'" /> を掛ける。<InlineMath math="P_i'P_j'=O" />（<InlineMath math="i\neq j" />）、<InlineMath math="P_j'^2=P_j'" /> より <InlineMath math="AP_j'=\mu_jP_j'" /> を得る。<InlineMath math="P_j'\neq O" /> なので、ある <InlineMath math="\boldsymbol{x}" /> について <InlineMath math="\boldsymbol{v}=P_j'\boldsymbol{x}\neq\boldsymbol{0}" /> であり、<InlineMath math="A\boldsymbol{v}=A P_j'\boldsymbol{x}=\mu_jP_j'\boldsymbol{x}=\mu_j\boldsymbol{v}" /> であるから、<InlineMath math="\mu_j" /> は <InlineMath math="A" /> の固有値であり、<InlineMath math="P_j'" /> の像は固有空間 <InlineMath math="W(\mu_j)" /> に含まれる。</p>
                <p className="mt-2">次に、<InlineMath math="\mu_j" /> が <InlineMath math="A" /> の固有値のすべてであり、<InlineMath math="\mathrm{Im}\,P_j'=W(\mu_j)" /> であることを示す。<InlineMath math="\boldsymbol{y}\neq\boldsymbol{0}" /> を <InlineMath math="A" /> の固有値 <InlineMath math="\lambda" /> の固有ベクトルとする。<InlineMath math="\displaystyle \sum_iP_i'=I" /> より <InlineMath math="\displaystyle \boldsymbol{y}=\sum_iP_i'\boldsymbol{y}" /> であり、<InlineMath math="\displaystyle A\boldsymbol{y}=\sum_i\mu_iP_i'\boldsymbol{y}" /> と <InlineMath math="\displaystyle A\boldsymbol{y}=\lambda\boldsymbol{y}=\sum_i\lambda P_i'\boldsymbol{y}" /> の左から <InlineMath math="P_l'" /> を掛けると <InlineMath math="(\mu_l-\lambda)P_l'\boldsymbol{y}=\boldsymbol{0}" /> を得る。すべての <InlineMath math="l" /> で <InlineMath math="\mu_l\neq\lambda" /> なら <InlineMath math="P_l'\boldsymbol{y}=\boldsymbol{0}" />（<InlineMath math="\forall l" />）となり <InlineMath math="\displaystyle \boldsymbol{y}=\sum_lP_l'\boldsymbol{y}=\boldsymbol{0}" /> と矛盾する。よって <InlineMath math="\lambda" /> はある <InlineMath math="\mu_l" /> に等しく、<InlineMath math="\mu_j" /> が固有値のすべてである。さらに <InlineMath math="\lambda=\mu_l" /> のとき、<InlineMath math="j\neq l" /> では <InlineMath math="\mu_j\neq\lambda" /> より <InlineMath math="P_j'\boldsymbol{y}=\boldsymbol{0}" /> であるから <InlineMath math="\boldsymbol{y}=P_l'\boldsymbol{y}\in\mathrm{Im}\,P_l'" /> である。したがって <InlineMath math="W(\mu_l)\subset\mathrm{Im}\,P_l'" /> であり、前段と合わせて <InlineMath math="\mathrm{Im}\,P_l'=W(\mu_l)" /> となる。<InlineMath math="P_l'" /> は対称な冪等（べきとう）行列であるから、像 <InlineMath math="W(\mu_l)" /> への直交射影である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                射影が互いに直交し冪等であることを、具体的に確かめましょう。
            </p>


            <ContentBox type="example" title="Example 13.1-3 （射影の性質の確認）">
                <p>Example 13.1-1 の <InlineMath math="P_1=\dfrac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}" />、<InlineMath math="P_2=\dfrac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}" /> について確認する。<InlineMath math="P_1P_2=\dfrac{1}{4}\begin{pmatrix}1-1&-1+1\\1-1&-1+1\end{pmatrix}=O" />、<InlineMath math="P_1+P_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I" />、<InlineMath math="P_1^2=\dfrac{1}{4}\begin{pmatrix}2&2\\2&2\end{pmatrix}=P_1" /> である。これらは Proposition 13.1-1 の仮定を満たし、<InlineMath math="A=3P_1+P_2" /> は <InlineMath math="A" /> のスペクトル分解である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                固有値がわかれば、固有空間への射影を多項式として求めることができます。
            </p>


            <ContentBox type="proposition" title="Proposition 13.1-2 （射影の多項式表示）">
                <p>実対称行列 <InlineMath math="A" /> の相異なる固有値を <InlineMath math="\lambda_1,\dots,\lambda_k" /> とすると、固有空間 <InlineMath math="W(\lambda_i)" /> への直交射影は</p>
                <BlockMath math="P_i=\prod_{j\neq i}\frac{A-\lambda_jI}{\lambda_i-\lambda_j}" />
                <p className="mt-2">で与えられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                各固有ベクトルに作用させて、右辺が射影になっていることを確認します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>右辺の行列を <InlineMath math="M_i" /> とおく。<InlineMath math="\boldsymbol{q}" /> を固有値 <InlineMath math="\lambda_l" /> の固有ベクトルとすると <InlineMath math="(A-\lambda_jI)\boldsymbol{q}=(\lambda_l-\lambda_j)\boldsymbol{q}" /> であるから、<InlineMath math="\displaystyle M_i\boldsymbol{q}=\prod_{j\neq i}\dfrac{\lambda_l-\lambda_j}{\lambda_i-\lambda_j}\,\boldsymbol{q}" /> である。<InlineMath math="l=i" /> のときこの積は <InlineMath math="1" /> であり、<InlineMath math="l\neq i" /> のときは <InlineMath math="j=l" /> の因子が <InlineMath math="0" /> となるので積は <InlineMath math="0" /> である。固有ベクトルは <InlineMath math="\mathbb{R}^n" /> を張るので、<InlineMath math="M_i" /> は <InlineMath math="W(\lambda_i)" /> 上で恒等写像、他の固有空間上で零写像となり、<InlineMath math="M_i=P_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                多項式による射影の表示を、具体例で計算してみましょう。
            </p>


            <ContentBox type="example" title="Example 13.1-4 （多項式表示による射影の計算）">
                <p>Example 13.1-1 の <InlineMath math="A" /> では <InlineMath math="\lambda_1=3" />、<InlineMath math="\lambda_2=1" /> であるから、<InlineMath math="P_1=\dfrac{A-1\cdot I}{3-1}=\dfrac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}" /> となり、Example 13.1-1 の <InlineMath math="P_1" /> に一致する。同様に <InlineMath math="P_2=\dfrac{A-3I}{1-3}=\dfrac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                「スペクトル」という言葉の由来を補足します。
            </p>




            <ContentBox type="remark" title="「スペクトル（Spectrum）」の語源">
                <p>
                    「スペクトル」とは、元々は光の波長（色）の成分を分解したものです（プリズムを通した虹や、元素の輝線スペクトルなど）。<br />
                    行列の「スペクトル分解」も、これと全く同じ発想です。複雑な行列（光）による変換を、いくつかの基本的な「色（固有空間という特定の方向）」へと分離し、それぞれの色がどれほどの「強さ（固有値 <InlineMath math="\lambda_i" />）」で現れるかを分析する、物理的な解釈です。
                </p>
            </ContentBox>



            <p className="leading-relaxed">
                以上で「スペクトル分解定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §13.2 では「正規行列のユニタリ対角化」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§13.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実対称行列は、異なる固有値ごとの「固有空間への直交射影 <InlineMath math="P_i" />」を用いて、その和 <InlineMath math="A = \sum \lambda_i P_i" /> の形に分解できる（<strong>スペクトル分解</strong>）。</li>
                    <li>この分解に現れる射影行列たちは、「自身を2乗しても変わらない（<InlineMath math="P_i^2 = P_i" />）」「互いに積をとると消える（<InlineMath math="P_i P_j = O" />）」「すべて足すと恒等行列（<InlineMath math="\sum P_i = I" />）」という強力な代数構造を持つ。</li>
                    <li>スペクトル分解は行列にとって本質的であり、ただ一通りにしか分解できない（一意性）。</li>
                    <li>射影は <InlineMath math="A" /> の多項式として <InlineMath math="\displaystyle P_i=\prod_{j\neq i}(A-\lambda_jI)/(\lambda_i-\lambda_j)" /> と書ける（Proposition 13.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
