import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function DiagonalizableSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §6.1 では連立系の解の構造を一般的に調べました。本節では係数行列 <InlineMath math="A" /> が定数の場合に、基本解行列を具体的に求めます。1次元の方程式 <InlineMath math="y' = ay" /> の解が <InlineMath math="e^{ax}c" /> であったように、連立系 <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の解は行列の指数関数 <InlineMath math="e^{Ax}" /> を使って <InlineMath math="e^{Ax}\boldsymbol{c}" /> と書けます。<InlineMath math="A" /> が対角化可能なときは、固有値と固有ベクトルからこれを計算できます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列指数関数</h2>

            <p>
                指数関数のべき級数 <InlineMath math="e^a = \sum a^k/k!" /> の <InlineMath math="a" /> を正方行列に置き換えて、行列の指数関数を定義します。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (定数係数連立系と行列指数関数)">
                <p><InlineMath math="A" /> を実数を成分とする <InlineMath math="n \times n" /> 定数行列とするとき、<InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> を<b>定数係数の斉次連立系</b>という。<InlineMath math="n \times n" /> 行列 <InlineMath math="B" /> に対し</p>
                <BlockMath math="e^B = \sum_{k=0}^{\infty}\frac{B^k}{k!} = I + B + \frac{B^2}{2!} + \cdots" />
                <p className="mt-2">（各成分ごとの級数の和、<InlineMath math="B^0 = I" />）を<b>行列指数関数（matrix exponential）</b>といい、<InlineMath math="\exp B" /> とも書く。級数が収束することは Proposition 6.2-1 で示す。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (行列指数関数の計算)">
                <p>(1) <InlineMath math="A = \begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}" /> のとき <InlineMath math="A^k = \begin{pmatrix} a^k & 0 \\ 0 & b^k \end{pmatrix}" /> であるから</p>
                <BlockMath math="e^{Ax} = \begin{pmatrix} \sum (ax)^k/k! & 0 \\ 0 & \sum (bx)^k/k! \end{pmatrix} = \begin{pmatrix} e^{ax} & 0 \\ 0 & e^{bx} \end{pmatrix}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) <InlineMath math="N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> のとき <InlineMath math="N^2 = O" /> であり、<InlineMath math="k \geq 2" /> で <InlineMath math="N^k = O" /> となるので、<InlineMath math="e^{Nx} = I + Nx = \begin{pmatrix} 1 & x \\ 0 & 1 \end{pmatrix}" /> である。これは Example 6.1-4 の基本解行列に一致する。</p>

            </ContentBox>

            <p>
                行列指数関数が実際に微分方程式の解を与えることを示すため、級数の収束と微分の公式を確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (行列指数関数の性質)">
                <p><InlineMath math="A" /> を <InlineMath math="n \times n" /> 実行列とする。</p>
                <p className="mt-2">(1) 任意の実数 <InlineMath math="x" /> について、<InlineMath math="e^{Ax}" /> の各成分の級数は絶対収束する。</p>
                <p className="mt-2">(2) <InlineMath math="e^{Ax}" /> は <InlineMath math="x" /> について微分可能で、<InlineMath math="\dfrac{d}{dx}e^{Ax} = Ae^{Ax}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="P" /> を正則行列とすると、<InlineMath math="e^{(P^{-1}AP)x} = P^{-1}e^{Ax}P" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle a = \max_{i,j}|a_{ij}|" /> とおく。<InlineMath math="k \geq 1" /> について <InlineMath math="|(A^k)_{ij}| \leq n^{k-1}a^k" /> であることを帰納法で示す。<InlineMath math="k = 1" /> では明らかであり、<InlineMath math="k" /> で成り立てば</p>
                <BlockMath math="\begin{aligned} |(A^{k+1})_{ij}| &= \left|\sum_{l=1}^{n}(A^k)_{il}a_{lj}\right| \\ &\leq n \cdot n^{k-1}a^k \cdot a = n^ka^{k+1} \end{aligned}" />
                <p className="mt-2">となる。よって <InlineMath math="e^{Ax}" /> の <InlineMath math="(i, j)" /> 成分は <InlineMath math="x" /> のべき級数 <InlineMath math="\displaystyle \sum_k(A^k)_{ij}x^k/k!" /> であり、係数は <InlineMath math="n^{k-1}a^k/k!" /> で抑えられる。<InlineMath math="\displaystyle \sum_kn^{k-1}a^k|x|^k/k!" /> は収束するので（指数関数の級数と同様）、各成分の級数は任意の <InlineMath math="x" /> で絶対収束する。</p>
                <p className="mt-2">(2) (1) より各成分は収束半径が無限大のべき級数なので、項別に微分できる（2-3 実解析 §8.3）。</p>
                <BlockMath math="\begin{aligned} \frac{d}{dx}\sum_{k=0}^{\infty}\frac{A^kx^k}{k!} &= \sum_{k=1}^{\infty}\frac{A^kx^{k-1}}{(k-1)!} \\ &= A\sum_{k=0}^{\infty}\frac{A^kx^k}{k!} = Ae^{Ax} \end{aligned}" />
                <p className="mt-2">(3) <InlineMath math="(P^{-1}AP)^k = P^{-1}A^kP" /> であるから、部分和について <InlineMath math="\displaystyle \sum_{k=0}^{m}(P^{-1}AP)^kx^k/k! = P^{-1}\left(\sum_{k=0}^{m}A^kx^k/k!\right)P" /> が成り立つ。右辺の各成分は部分和の成分の有限個の線形結合なので、<InlineMath math="m \to \infty" /> の極限をとれば (3) を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                微分の公式 <InlineMath math="\frac{d}{dx}e^{Ax} = Ae^{Ax}" /> は、スカラーの <InlineMath math="\frac{d}{dx}e^{ax} = ae^{ax}" /> と同じ形です。これから、<InlineMath math="e^{Ax}" /> が基本解行列であることがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (行列指数関数による解)">
                <p><InlineMath math="e^{Ax}" /> は <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の基本解行列で、<InlineMath math="x = 0" /> で単位行列になるものである。初期値問題 <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" />、<InlineMath math="\boldsymbol{y}(0) = \boldsymbol{c}" /> の解は <InlineMath math="\boldsymbol{y} = e^{Ax}\boldsymbol{c}" /> であり、</p>
                <BlockMath math="\det e^{Ax} = e^{x\operatorname{tr}A}" />
                <p>が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 6.2-1 (2) より <InlineMath math="(e^{Ax}\boldsymbol{c})' = Ae^{Ax}\boldsymbol{c}" /> なので、<InlineMath math="e^{Ax}\boldsymbol{c}" /> は解であり、<InlineMath math="x = 0" /> での値は <InlineMath math="I\boldsymbol{c} = \boldsymbol{c}" /> である。Theorem 3.4-2 の一意性より、これが初期値問題のただ一つの解である。<InlineMath math="e^{Ax}" /> の各列は解であり、<InlineMath math="\det e^{A \cdot 0} = \det I = 1" /> であるから、Theorem 6.1-2 のリウヴィルの公式より <InlineMath math="\det e^{Ax} = e^{x\operatorname{tr}A} \neq 0" /> である。よって列は一次独立で、<InlineMath math="e^{Ax}" /> は基本解行列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ただし、級数の定義から <InlineMath math="e^{Ax}" /> を直接計算するのは一般には大変です。<InlineMath math="A" /> が対角化できる場合には、固有値と固有ベクトルから簡単に計算できます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対角化可能な場合</h2>

            <p>
                <InlineMath math="A" /> の固有ベクトル <InlineMath math="\boldsymbol{v}" /> の方向では、<InlineMath math="A" /> は単に固有値 <InlineMath math="\lambda" /> 倍として働きます。したがって <InlineMath math="e^{\lambda x}\boldsymbol{v}" /> は解になるはずです。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (対角化可能な場合の基本解系)">
                <p><InlineMath math="n \times n" /> 実行列 <InlineMath math="A" /> が、一次独立な実固有ベクトル <InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n" />（固有値 <InlineMath math="\lambda_1, \ldots, \lambda_n" />、重複してもよい）をもつとする。このとき <InlineMath math="e^{\lambda_1x}\boldsymbol{v}_1, \ldots, e^{\lambda_nx}\boldsymbol{v}_n" /> は <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の一次独立な解であり、一般解は</p>
                <BlockMath math="\boldsymbol{y} = c_1e^{\lambda_1x}\boldsymbol{v}_1 + \cdots + c_ne^{\lambda_nx}\boldsymbol{v}_n" />
                <p className="mt-2">である。さらに <InlineMath math="P = (\boldsymbol{v}_1 \ \cdots \ \boldsymbol{v}_n)" />、<InlineMath math="\Lambda = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)" /> とすると、<InlineMath math="e^{Ax} = Pe^{\Lambda x}P^{-1}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(e^{\lambda_kx}\boldsymbol{v}_k)' = \lambda_ke^{\lambda_kx}\boldsymbol{v}_k = e^{\lambda_kx}A\boldsymbol{v}_k = A(e^{\lambda_kx}\boldsymbol{v}_k)" /> であるから、各 <InlineMath math="e^{\lambda_kx}\boldsymbol{v}_k" /> は解である。これらを並べた行列の <InlineMath math="x = 0" /> での値は <InlineMath math="P" /> であり、<InlineMath math="\boldsymbol{v}_k" /> は一次独立なので <InlineMath math="\det P \neq 0" /> である。Theorem 6.1-2 より、これらの解は一次独立であり、一般解は上の形に書ける。</p>
                <p className="mt-2"><InlineMath math="AP = P\Lambda" /> より <InlineMath math="P^{-1}AP = \Lambda" /> であるから、Proposition 6.2-1 (3) より <InlineMath math="e^{\Lambda x} = P^{-1}e^{Ax}P" />、すなわち <InlineMath math="e^{Ax} = Pe^{\Lambda x}P^{-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="A" /> が相異なる <InlineMath math="n" /> 個の実固有値をもつ場合は、対応する固有ベクトルが一次独立になる（線形代数学）ので、この定理が使えます。具体例で計算しましょう。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (相異なる固有値の場合)">
                <p><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}" /> の固有多項式は <InlineMath math="\lambda^2 - 3\lambda - 4 = (\lambda - 4)(\lambda + 1)" /> であり、固有値は <InlineMath math="4" /> と <InlineMath math="-1" /> である。<InlineMath math="(A - 4I)\boldsymbol{v} = \boldsymbol{0}" /> の第1行 <InlineMath math="-3v_1 + 2v_2 = 0" /> から <InlineMath math="\boldsymbol{v}_1 = (2, 3)^\top" />、<InlineMath math="(A + I)\boldsymbol{v} = \boldsymbol{0}" /> の第1行 <InlineMath math="2v_1 + 2v_2 = 0" /> から <InlineMath math="\boldsymbol{v}_2 = (1, -1)^\top" /> を得る。実際 <InlineMath math="A\boldsymbol{v}_1 = (8, 12)^\top = 4\boldsymbol{v}_1" />、<InlineMath math="A\boldsymbol{v}_2 = (-1, 1)^\top = -\boldsymbol{v}_2" /> である。Theorem 6.2-2 より一般解は</p>
                <BlockMath math="\boldsymbol{y} = c_1e^{4x}\begin{pmatrix} 2 \\ 3 \end{pmatrix} + c_2e^{-x}\begin{pmatrix} 1 \\ -1 \end{pmatrix}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<><InlineMath math="A=\begin{pmatrix}1&2\\3&2\end{pmatrix}" /> の相平面（鞍点）。固有値 <InlineMath math="4" /> の方向 <InlineMath math="(2,3)" />（赤）は遠ざかり、固有値 <InlineMath math="-1" /> の方向 <InlineMath math="(1,-1)" />（青）は近づく。</>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">初期値問題を解きます。</p>

            <ContentBox type="example" title="Example 6.2-3 (初期値問題)">
                <p>Example 6.2-2 の <InlineMath math="A" /> で、<InlineMath math="\boldsymbol{y}(0) = (1, 0)^\top" /> をみたす解を求める。<InlineMath math="x = 0" /> を代入すると <InlineMath math="2c_1 + c_2 = 1" />、<InlineMath math="3c_1 - c_2 = 0" /> となり、<InlineMath math="c_1 = 1/5" />、<InlineMath math="c_2 = 3/5" /> である。よって</p>
                <BlockMath math="\boldsymbol{y} = \frac{1}{5}e^{4x}\begin{pmatrix} 2 \\ 3 \end{pmatrix} + \frac{3}{5}e^{-x}\begin{pmatrix} 1 \\ -1 \end{pmatrix}" />
                <p className="mt-2">である。<InlineMath math="x \to \infty" /> では第2項が消え、解は固有ベクトル <InlineMath math="(2, 3)^\top" /> の方向に沿って大きくなっていく。</p>

            </ContentBox>

            <p>
                Example 6.2-3 の最後に述べたことを、一般的な見方としてまとめておきます。
            </p>

            <ContentBox type="remark" title="固有ベクトル方向の伸縮">
                <p>Theorem 6.2-2 の一般解では、初期値を固有ベクトルの線形結合 <InlineMath math="\sum c_k\boldsymbol{v}_k" /> に分解すると、各成分が独立に <InlineMath math="e^{\lambda_kx}" /> 倍されていきます。固有値が正の方向には指数関数的に伸び、負の方向には縮みます。Example 6.2-2 では <InlineMath math="(2, 3)^\top" /> 方向に伸び、<InlineMath math="(1, -1)^\top" /> 方向に縮むので、相平面上の解の軌道は双曲線のような形になります。このような平衡点の形（鞍点）は、§7.2 で安定性と関連づけて分類します。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">重固有値の場合</h2>

            <p>
                固有値が重複していても、固有ベクトルが <InlineMath math="n" /> 個とれれば（対角化可能なら）Theorem 6.2-2 が使えます。固有ベクトルが足りない場合には、新しい形の解が現れます。
            </p>

            <ContentBox type="example" title="Example 6.2-4 (対角化可能な重固有値)">
                <p><InlineMath math="A = 2I = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}" /> は2重の固有値 <InlineMath math="2" /> をもつが、すべての零でないベクトルが固有ベクトルなので、<InlineMath math="\boldsymbol{e}_1 = (1, 0)^\top" />、<InlineMath math="\boldsymbol{e}_2 = (0, 1)^\top" /> をとれる。Theorem 6.2-2 より一般解は <InlineMath math="\boldsymbol{y} = c_1e^{2x}\boldsymbol{e}_1 + c_2e^{2x}\boldsymbol{e}_2 = e^{2x}\boldsymbol{c}" /> であり、<InlineMath math="e^{Ax} = e^{2x}I" /> である。軌道は原点から放射状に伸びる半直線である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.2-5 (対角化できない場合)">
                <p><InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}" /> の固有値は <InlineMath math="2" />（2重）であるが、<InlineMath math="\ker(A - 2I)" /> は <InlineMath math="\boldsymbol{e}_1" /> の定数倍だけなので、一次独立な固有ベクトルは一つしかなく、対角化できない。帰納法により</p>
                <BlockMath math="A^k = \begin{pmatrix} 2^k & k2^{k-1} \\ 0 & 2^k \end{pmatrix}" />
                <p className="mt-2">である（<InlineMath math="A^{k+1} = A^kA" /> の <InlineMath math="(1, 2)" /> 成分は <InlineMath math="2^k + k2^k = (k + 1)2^k" />）。<InlineMath math="(1, 2)" /> 成分の級数は <InlineMath math="\displaystyle \sum_{k \geq 1}k2^{k-1}x^k/k! = x\sum_{k \geq 1}(2x)^{k-1}/(k-1)! = xe^{2x}" /> であるから</p>
                <BlockMath math="e^{Ax} = e^{2x}\begin{pmatrix} 1 & x \\ 0 & 1 \end{pmatrix}" />
                <p className="mt-2">となる。第2列の解 <InlineMath math="e^{2x}(x, 1)^\top" /> には、<InlineMath math="xe^{2x}" /> という形の関数が現れている。</p>

            </ContentBox>

            <p>
                Example 6.2-5 の <InlineMath math="xe^{2x}" /> は、§4.2 で特性方程式が重根をもつ場合に現れた解と同じ形をしています。
            </p>

            <ContentBox type="remark" title="ジョルダン標準形と重根との対応">
                <p>対角化できない行列も、ジョルダン標準形（2-1 線形代数学II 第7章）<InlineMath math="J = P^{-1}AP" /> に変換できます。ジョルダン細胞は <InlineMath math="\lambda I + N" />（<InlineMath math="N" /> はべき零）の形をしており、Example 6.2-5 と同じ計算で <InlineMath math="e^{Jx}" /> の成分は <InlineMath math="x^ke^{\lambda x}" /> の形になります。これは §4.2 の重根の場合の解 <InlineMath math="x^ke^{\lambda x}" /> に対応しています。一般の <InlineMath math="e^{Ax}" /> の計算はより進んだ微分方程式論で扱います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「対角化可能な場合の解法」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「複素固有値の場合」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>行列指数関数 <InlineMath math="e^{Ax} = \sum A^kx^k/k!" /> は成分ごとに収束し、<InlineMath math="\frac{d}{dx}e^{Ax} = Ae^{Ax}" /> をみたす（Proposition 6.2-1）。</li>
                    <li><InlineMath math="e^{Ax}" /> は <InlineMath math="\Phi(0) = I" /> となる基本解行列であり、<InlineMath math="\boldsymbol{y}(0) = \boldsymbol{c}" /> の解は <InlineMath math="e^{Ax}\boldsymbol{c}" /> である（Theorem 6.2-1）。</li>
                    <li><InlineMath math="A" /> が一次独立な固有ベクトル <InlineMath math="\boldsymbol{v}_k" /> をもてば、<InlineMath math="e^{\lambda_kx}\boldsymbol{v}_k" /> が基本解系をなし、<InlineMath math="e^{Ax} = Pe^{\Lambda x}P^{-1}" /> である（Theorem 6.2-2）。</li>
                    <li>対角化できない場合は <InlineMath math="xe^{\lambda x}" /> の形の解が現れ、§4.2 の重根に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
