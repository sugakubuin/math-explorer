import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function MatrixFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                行列に対して「2乗（<InlineMath math="A^2" />）」や「逆行列（<InlineMath math="A^{-1}" />）」といった操作が定義できることは既に学びました。<br />
                では、行列の「ルート（<InlineMath math="\sqrt{A}" />）」や、「指数関数（<InlineMath math="e^A" />）」、「サイン・コサイン（<InlineMath math="\sin A, \cos A" />）」といった関数は定義できるのでしょうか？<br />
                <strong>スペクトル分解</strong>の強力な代数構造（射影行列の性質）を用いると、これらが自然に定義できるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列関数の定義と計算</h2>

            <p>
                スペクトル分解 <InlineMath math="A = \lambda_1 P_1 + \dots + \lambda_k P_k" /> の本質は、各 <InlineMath math="P_i" /> が持つ「互いに混ざらない（<InlineMath math="P_i P_j = O" />）」「何度掛けても変わらない（<InlineMath math="P_i^2 = P_i" />）」という性質にあります。<br />
                試しに、<InlineMath math="A" /> を2乗してみましょう。
            </p>
            <BlockMath math="\begin{aligned} A^2 &= ( \lambda_1 P_1 + \dots + \lambda_k P_k ) ( \lambda_1 P_1 + \dots + \lambda_k P_k ) \\ &= \sum_{i=1}^k \sum_{j=1}^k \lambda_i \lambda_j P_i P_j \end{aligned}" />
            <p>
                ここで、<InlineMath math="i \neq j" /> のクロスタームは <InlineMath math="P_i P_j = O" /> によりすべて消滅します。残るのは <InlineMath math="i=j" /> の項だけであり、さらに <InlineMath math="P_i^2 = P_i" /> です。
                <BlockMath math="= \sum_{i=1}^k \lambda_i^2 P_i^2 = \sum_{i=1}^k \lambda_i^2 P_i = \lambda_1^2 P_1 + \dots + \lambda_k^2 P_k" />
                <strong>「行列を2乗する」ことは「各固有値をそれぞれ2乗する」ことと完全に一致</strong>しました。全く同じ議論で、自然数 <InlineMath math="m" /> に対するべき乗 <InlineMath math="A^m" /> や、逆行列 <InlineMath math="A^{-1}" />（固有値がすべて非ゼロの場合）も、ただ単に「係数部分をべき乗・逆数にするだけ」で計算できます。
            </p>

            <ContentBox type="definition" title="Definition 13.3-1 （スペクトル分解による行列関数）">
                <p>
                    実対称行列（または正規行列） <InlineMath math="A" /> がスペクトル分解 <InlineMath math="\displaystyle A = \sum_{i=1}^k \lambda_i P_i" /> を持つとする。<br />
                    この行列のすべての固有値 <InlineMath math="\lambda_1, \dots, \lambda_k" /> の上で定義された任意のスカラー関数 <InlineMath math="f(x)" /> に対して、<b>行列関数 <InlineMath math="f(A)" /></b> を次のように定義する。
                </p>
                <BlockMath math="f(A) = \sum_{i=1}^k f(\lambda_i) P_i" />
                <p>
                    つまり、関数 <InlineMath math="f" /> の効果を「射影行列 <InlineMath math="P_i" /> はそのまま保ち、各固有空間のスケール因子（固有値）の部分だけに適用する」という定義である。
                </p>
                
                <p>スペクトル分解は一意である（Proposition 13.1-1）ので、<InlineMath math="f(A)" /> は分解の取り方によらずただ一つに定まる。</p>
                
            </ContentBox>

            <ContentBox type="example" title="Example 13.3-1 （行列の指数関数）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> のスペクトル分解は <InlineMath math="A=3P_1+1\cdot P_2" />（<InlineMath math="P_1=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}" />、<InlineMath math="P_2=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}" />）であるから</p>
                <BlockMath math="e^A=e^3P_1+e^1P_2=\frac{1}{2}\begin{pmatrix}e^3+e&e^3-e\\e^3-e&e^3+e\end{pmatrix}" />
                <p className="mt-2">となる。無限級数 <InlineMath math="\displaystyle \sum_m A^m/m!" /> を直接計算することなく、有限個の行列の和として成分が求まる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 13.3-2 （行列の平方根）">
                <p><InlineMath math="A=\begin{pmatrix}5&4\\4&5\end{pmatrix}" /> の固有値は <InlineMath math="9" />（固有ベクトル <InlineMath math="(1,1)^T" />）と <InlineMath math="1" />（固有ベクトル <InlineMath math="(1,-1)^T" />）であり、<InlineMath math="A=9P_1+1\cdot P_2" />（<InlineMath math="P_1,P_2" /> は Example 13.3-1 と同じ）である。<InlineMath math="f(x)=\sqrt{x}" /> とすると</p>
                <BlockMath math="\sqrt{A}=3P_1+1\cdot P_2=\frac{1}{2}\begin{pmatrix}3+1&3-1\\3-1&3+1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}" />
                <p className="mt-2">となる。確認すると、<InlineMath math="\begin{pmatrix}2&1\\1&2\end{pmatrix}^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}=A" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列関数の性質</h2>

            <ContentBox type="proposition" title="Proposition 13.3-1 （行列関数の代数的性質）">
                <p><InlineMath math="\displaystyle A=\sum_{i=1}^k\lambda_iP_i" /> を実対称行列（または正規行列）のスペクトル分解とし、<InlineMath math="f,g" /> を固有値の上で定義された関数とする。このとき、<InlineMath math="(f+g)(A)=f(A)+g(A)" />、<InlineMath math="(fg)(A)=f(A)g(A)" /> が成り立ち、<InlineMath math="f(A)" /> の固有値は <InlineMath math="A" /> の固有値 <InlineMath math="\lambda" /> に対する <InlineMath math="f(\lambda)" />（重複度も同じ）である。特に</p>
                <BlockMath math="\det e^A=e^{\mathrm{tr}A}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                和と積が固有値の対応として表されることを、射影の性質に基づいて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>和については定義から直ちに従う。積については、<InlineMath math="P_iP_j=\delta_{ij}P_i" /> より</p>
                <BlockMath math="\begin{aligned} f(A)g(A) &= \sum_{i,j}f(\lambda_i)g(\lambda_j)P_iP_j \\ &= \sum_if(\lambda_i)g(\lambda_i)P_i = (fg)(A) \end{aligned}" />
                <p className="mt-2">である。固有値については、<InlineMath math="A" /> の正規直交な固有ベクトル <InlineMath math="\boldsymbol{q}_1,\dots,\boldsymbol{q}_n" />（対応する固有値を <InlineMath math="\lambda_{(1)},\dots,\lambda_{(n)}" />、重複を込める）をとると、<InlineMath math="\boldsymbol{q}_m" /> は <InlineMath math="\lambda_{(m)}" /> に等しい固有値の射影 <InlineMath math="P_i" /> では不変、それ以外では <InlineMath math="P_i\boldsymbol{q}_m=\boldsymbol{0}" /> であるから <InlineMath math="f(A)\boldsymbol{q}_m=f(\lambda_{(m)})\boldsymbol{q}_m" /> となる。よって <InlineMath math="f(A)" /> の固有値は <InlineMath math="f(\lambda_{(1)}),\dots,f(\lambda_{(n)})" /> である。<InlineMath math="f=\exp" /> のとき、行列式は固有値の積であるから <InlineMath math="\displaystyle \det e^A=\prod_me^{\lambda_{(m)}}=e^{\sum_m\lambda_{(m)}}=e^{\mathrm{tr}A}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                行列関数の性質を、行列式とトレースの関係で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 13.3-3 （行列式とトレースの関係）">
                <p>Example 13.3-1 の <InlineMath math="e^A" /> について、固有値は <InlineMath math="e^3,\ e^1" /> であるから <InlineMath math="\det e^A=e^3\cdot e^1=e^4" /> である。一方 <InlineMath math="\mathrm{tr}A=2+2=4" /> より <InlineMath math="e^{\mathrm{tr}A}=e^4" /> であり、Proposition 13.3-1 の <InlineMath math="\det e^A=e^{\mathrm{tr}A}" /> と一致する。成分から直接計算しても、<InlineMath math="\dfrac{1}{4}\{(e^3+e)^2-(e^3-e)^2\}=\dfrac{1}{4}\cdot 4e^4=e^4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                行列関数と微分方程式の関係を補足します。
            </p>


            <ContentBox type="remark" title="行列関数と線形微分方程式">
                <p>スカラー関数の恒等式は、行列関数にも引き継がれます。例えば <InlineMath math="\sin^2x+\cos^2x=1" /> から、Proposition 13.3-1 と <InlineMath math="\displaystyle \sum_iP_i=I" /> により、次が従います。</p>
                <BlockMath math="\begin{aligned} \sin^2A+\cos^2A &= \sum_i(\sin^2\lambda_i+\cos^2\lambda_i)P_i \\ &= I \end{aligned}" />
                <p>また、<InlineMath math="\sin A" />、<InlineMath math="\cos A" /> や <InlineMath math="e^{tA}" /> を使うと、線形微分方程式系の解を表せます。詳しくは微分方程式で扱います。</p>
            </ContentBox>




            <p className="leading-relaxed">
                ここまでで、この節では「行列関数の定義と計算」について見てきました。最後に、要点をまとめておきます。次の §13.4 では「正定値行列と行列の平方根」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§13.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スペクトル分解の直交性（<InlineMath math="P_i P_j = O" />）により、行列の「べき乗」は、単なる「各固有値のべき乗」に分解できる。</li>
                    <li>これを拡張することで、任意の関数 <InlineMath math="f" /> に対する<strong>行列関数</strong>は、<InlineMath math="f(A) = \sum f(\lambda_i) P_i" /> として自然に定義される（Definition 13.3-1）。</li>
                    <li>この手法を用いれば、行列の指数関数（<InlineMath math="e^A" />）や三角関数、平方根といった複雑な操作を、通常のスカラー計算と全く同じ直感で（しかも有限回の計算で）扱うことが可能になる。</li>
                    <li>行列関数は和と積を保ち、<InlineMath math="f(A)" /> の固有値は <InlineMath math="f(\lambda_i)" /> であり、特に <InlineMath math="\det e^A=e^{\mathrm{tr}A}" /> が成り立つ（Proposition 13.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
