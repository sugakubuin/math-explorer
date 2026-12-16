import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function QuadraticFormsStandardization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                二次形式 <InlineMath math="q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}" /> は、多項式の中に <InlineMath math="c_{ij} x_i x_j" /> という「異なる変数が掛け合わさった項（クロスターム・交差項）」が含まれているため、その関数の形（定値性など）を直感的に把握することが非常に困難です。<br />
                しかし、前章で学んだ<strong>スペクトル定理（実対称行列の直交対角化）</strong>を用いることで、この複雑な二次形式から「クロスタームを完全に消し去る」座標変換を行うことができます。<br />
                これを二次形式の<strong>「標準化（Standardization）」</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準形への変換</h2>

            <p>
                「標準形」とは、すべての項が単独の変数の2乗（<InlineMath math="\lambda x^2" /> の形）だけで構成され、<InlineMath math="xy" /> や <InlineMath math="yz" /> のような交差項が一切存在しない、最も単純な形のことです。
            </p>

            <ContentBox type="theorem" title="Theorem 12.3-1 （直交行列による二次形式の標準化）">
                <p>
                    <InlineMath math="n" /> 変数の任意の二次形式 <InlineMath math="q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}" /> は、適当な<strong>直交行列 <InlineMath math="Q" /></strong> （<InlineMath math="Q^T Q = I" />）を用いた変数変換 <InlineMath math="\boldsymbol{x} = Q \boldsymbol{y}" /> により、以下の<strong>標準形（Standard Form）</strong>に変換することができる。
                </p>
                <BlockMath math="q(\boldsymbol{x}) = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \dots + \lambda_n y_n^2" />
                <p>
                    ここで、<InlineMath math="\lambda_1, \dots, \lambda_n" /> は対称行列 <InlineMath math="A" /> の<strong>固有値</strong>であり、<InlineMath math="\boldsymbol{y} = (y_1, \dots, y_n)^T" /> は新しい座標系における変数ベクトルである。<br />
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 12.3-1 は、スペクトル定理を二次形式の言葉で述べ直したものです。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    この証明は、スペクトル定理を用いれば、数行の代数計算で完了する。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-4">
                    <li>
                        <strong>対称行列の直交対角化：</strong><br />
                        <InlineMath math="A" /> は <InlineMath math="n \times n" /> の実対称行列である。Chapter 11のスペクトル定理（Theorem 11.3-1）より、<InlineMath math="A" /> は直交行列 <InlineMath math="Q" /> を用いて対角化可能である。<br />
                        すなわち、<InlineMath math="Q^T A Q = \Lambda" /> （対角成分が固有値 <InlineMath math="\lambda_1, \dots, \lambda_n" /> である対角行列）となる <InlineMath math="Q" /> が存在する。
                    </li>
                    <li>
                        <strong>変数変換の導入：</strong><br />
                        ここで、<InlineMath math="Q" /> は正則行列（可逆）なので、新しい変数ベクトル <InlineMath math="\boldsymbol{y}" /> を用いて <InlineMath math="\boldsymbol{x} = Q\boldsymbol{y}" /> という座標変換を定義する。
                    </li>
                    <li>
                        <strong>二次形式への代入と計算：</strong><br />
                        二次形式 <InlineMath math="q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}" /> に <InlineMath math="\boldsymbol{x} = Q\boldsymbol{y}" /> を代入する。<br />
                        このとき転置の性質 <InlineMath math="(XY)^T = Y^T X^T" /> を用いる。
                        <BlockMath math="\boldsymbol{x}^T A \boldsymbol{x} = (Q\boldsymbol{y})^T A (Q\boldsymbol{y}) = \boldsymbol{y}^T Q^T A Q \boldsymbol{y}" />
                    </li>
                    <li>
                        <strong>対角行列への置き換え：</strong><br />
                        式の中に現れた <InlineMath math="Q^T A Q" /> は、ステップ1で用意した対角行列 <InlineMath math="\Lambda" /> そのものである。<br />
                        これを代入する。
                        <BlockMath math="\boldsymbol{y}^T Q^T A Q \boldsymbol{y} = \boldsymbol{y}^T \Lambda \boldsymbol{y}" />
                    </li>
                    <li>
                        <strong>成分展開：</strong><br />
                        最後に対角行列 <InlineMath math="\Lambda" /> とベクトル <InlineMath math="\boldsymbol{y}" /> の積を成分で展開する。対角行列のため非対角成分はすべて <InlineMath math="0" /> となり、クロスターム（<InlineMath math="y_i y_j" />）は出現しない。
                        <BlockMath math="\begin{aligned} \boldsymbol{y}^T \Lambda \boldsymbol{y} &= (y_1, \dots, y_n) \begin{pmatrix} \lambda_1 & & O \\ & \ddots & \\ O & & \lambda_n \end{pmatrix} \begin{pmatrix} y_1 \\ \vdots \\ y_n \end{pmatrix} \\ &= \lambda_1 y_1^2 + \dots + \lambda_n y_n^2 \end{aligned}" />
                        これにより、任意の二次形式が直交変換によって標準形へと変形できることが証明された。

                    </li>
                </ol>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                標準化を、具体的な二次形式で実行してみましょう。
            </p>


            <ContentBox type="example" title="Example 12.3-1 （2変数の標準化）">
                <p><InlineMath math="q(x,y)=3x^2+2xy+3y^2" /> の対称行列は <InlineMath math="A=\begin{pmatrix}3&1\\1&3\end{pmatrix}" /> である。特性方程式 <InlineMath math="(3-\lambda)^2-1=0" /> より固有値は <InlineMath math="4,\ 2" /> で、対応する単位固有ベクトルは <InlineMath math="(1,1)^T/\sqrt{2}" />、<InlineMath math="(1,-1)^T/\sqrt{2}" /> である。これらを列とする <InlineMath math="Q=\dfrac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}" /> は直交行列であり <InlineMath math="Q^TAQ=\mathrm{diag}(4,2)" /> となる。新しい変数を <InlineMath math="u=(x+y)/\sqrt{2}" />、<InlineMath math="v=(x-y)/\sqrt{2}" /> とすると</p>
                <BlockMath math="q=4u^2+2v^2" />
                <p className="mt-2">となる。確認すると、<InlineMath math="4u^2+2v^2=2(x+y)^2+(x-y)^2=3x^2+2xy+3y^2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.3-2 （退化した標準形）">
                <p><InlineMath math="q(x,y,z)=(x+y+z)^2" /> の対称行列は、すべての成分が <InlineMath math="1" /> の <InlineMath math="3\times 3" /> 行列 <InlineMath math="A" /> である。<InlineMath math="A" /> の階数は <InlineMath math="1" /> であり、固有値は <InlineMath math="3,\ 0,\ 0" /> である（<InlineMath math="A(1,1,1)^T=3(1,1,1)^T" />）。単位固有ベクトル <InlineMath math="(1,1,1)^T/\sqrt{3}" /> に対応する新しい変数 <InlineMath math="u=(x+y+z)/\sqrt{3}" /> を用いると標準形は <InlineMath math="q=3u^2" /> となる。確認すると、<InlineMath math="3u^2=(x+y+z)^2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">主軸定理と最大・最小</h2>


            <ContentBox type="remark" title="主軸定理（Principal Axes Theorem）と幾何学的意味">
                <p>
                    この二次形式の標準化は、幾何学的には<strong>「主軸定理」</strong>とも呼ばれます。<br />
                    例えば <InlineMath math="n=2" /> の場合、<InlineMath math="q(x,y) = 1" /> という等式は一般に「斜めを向いた楕円（または双曲線）」を表します。この傾きを生んでいる元凶がクロスターム（<InlineMath math="xy" /> の項）です。
                </p>
                <p>
                    直交行列 <InlineMath math="Q" /> を用いた変換（<InlineMath math="\boldsymbol{x} = Q\boldsymbol{y}" />）は、図形の形や大きさを一切変えない純粋な「回転」を表します（<InlineMath math="\det Q = 1" /> の場合）。<br />
                    つまり、「うまく座標軸を傾けて（回転させて）から図形を眺め直すと、全く傾きのない、縦横にまっすぐ伸びた楕円（標準形 <InlineMath math="\lambda_1 y_1^2 + \lambda_2 y_2^2 = 1" />）に見える」ことが、二次形式の標準化の幾何学的な意味です。<br />
                    そして、この新しい座標軸のことを<strong>「主軸（Principal Axes）」</strong>と呼び、その方向ベクトルこそが元の行列 <InlineMath math="A" /> の<strong>「固有ベクトル」</strong>です。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                主軸定理の見方を、楕円と双曲線で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 12.3-3 （楕円の標準形）">
                <p><InlineMath math="5x^2+4xy+2y^2=1" /> の対称行列は <InlineMath math="A=\begin{pmatrix}5&2\\2&2\end{pmatrix}" /> であり、<InlineMath math="\mathrm{tr}\,A=7" />、<InlineMath math="\det A=6" /> より特性方程式は <InlineMath math="\lambda^2-7\lambda+6=(\lambda-1)(\lambda-6)=0" />、固有値は <InlineMath math="6,\ 1" /> である。回転後の座標 <InlineMath math="(u,v)" /> で標準形は <InlineMath math="6u^2+v^2=1" /> となり、半軸の長さが <InlineMath math="1/\sqrt{6}" /> と <InlineMath math="1" /> の楕円である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.3-4 （双曲線の標準形）">
                <p><InlineMath math="x^2+4xy+y^2=1" /> の対称行列は <InlineMath math="A=\begin{pmatrix}1&2\\2&1\end{pmatrix}" /> であり、特性方程式 <InlineMath math="(1-\lambda)^2-4=0" /> より固有値は <InlineMath math="3,\ -1" /> である。標準形は <InlineMath math="3u^2-v^2=1" /> となり、固有値の符号が異なるので双曲線である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                標準形が得られると、単位球面上での最大値と最小値が固有値で決まることが読み取れます。
            </p>


            <ContentBox type="proposition" title="Proposition 12.3-1 （単位球面上の最大・最小）">
                <p><InlineMath math="A" /> を実対称行列とし、固有値の最小値を <InlineMath math="\lambda_{\min}" />、最大値を <InlineMath math="\lambda_{\max}" /> とする。<InlineMath math="\|\boldsymbol{x}\|=1" /> のとき</p>
                <BlockMath math="\lambda_{\min}\leq\boldsymbol{x}^TA\boldsymbol{x}\leq\lambda_{\max}" />
                <p className="mt-2">が成り立ち、等号は対応する固有ベクトルで成立する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                標準形に変換し、係数と制約条件から評価して示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>Theorem 12.3-1 により <InlineMath math="\boldsymbol{x}=Q\boldsymbol{y}" /> とすると <InlineMath math="q=\sum\lambda_iy_i^2" /> である。<InlineMath math="Q" /> は直交行列であるから <InlineMath math="\|\boldsymbol{y}\|=\|\boldsymbol{x}\|=1" />、すなわち <InlineMath math="\sum y_i^2=1" /> である。よって</p>
                <BlockMath math="\lambda_{\min}=\lambda_{\min}\sum y_i^2\leq\sum\lambda_iy_i^2\leq\lambda_{\max}\sum y_i^2=\lambda_{\max}" />
                <p className="mt-2">である。<InlineMath math="\boldsymbol{y}" /> を <InlineMath math="\lambda_{\max}" /> に対応する標準基底ベクトル <InlineMath math="\boldsymbol{e}_i" /> にとれば、<InlineMath math="\boldsymbol{x}=Q\boldsymbol{e}_i" />（<InlineMath math="Q" /> の第 <InlineMath math="i" /> 列、すなわち固有ベクトル）で右の等号が成立する。左の等号も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                最大値と最小値を、具体的に求めてみましょう。
            </p>


            <ContentBox type="example" title="Example 12.3-5 （最大値と最小値）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> の固有値は <InlineMath math="3,\ 1" /> である。<InlineMath math="\|\boldsymbol{x}\|=1" /> のとき、<InlineMath math="q=2x^2+2xy+2y^2" /> の最大値は <InlineMath math="3" /> で、<InlineMath math="\boldsymbol{x}=(1,1)/\sqrt{2}" /> のとき <InlineMath math="q=1+1+1=3" /> となる。最小値は <InlineMath math="1" /> で、<InlineMath math="\boldsymbol{x}=(1,-1)/\sqrt{2}" /> のとき <InlineMath math="q=1-1+1=1" /> となる。</p>
            </ContentBox>



            <p className="leading-relaxed">
                この節では「標準形への変換」を学びました。大切な点を次に整理します。続く §12.4 では「シルベスターの慣性法則」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§12.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>交差項（<InlineMath math="x_i x_j" />）を含む複雑な二次形式は、直交行列を用いた変数変換 <InlineMath math="\boldsymbol{x} = Q\boldsymbol{y}" /> によって、2乗の項（<InlineMath math="y_i^2" />）のみからなる<strong>標準形</strong>に完全に整理できる（Theorem 12.3-1）。</li>
                    <li>この標準形の各項の係数は、まさに元の対称行列の<strong>固有値</strong> <InlineMath math="\lambda_i" /> である。</li>
                    <li>幾何学的には、これは「固有ベクトルの方向」に新しい座標軸を傾け直す（主軸変換・回転する）ことで、図形を最も見やすい真正面から捉え直す操作に相当する。</li>
                    <li>単位球面上で二次形式がとる値の範囲は <InlineMath math="[\lambda_{\min},\lambda_{\max}]" /> であり、端点は固有ベクトルで達成される（Proposition 12.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
