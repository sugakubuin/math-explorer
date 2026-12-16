import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SingularValueDecompositionDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                行列の対角化は正方行列、しかも一定の条件を満たすもの（例えば対称行列や正規行列）に限られていました。
                しかし、<strong>特異値分解</strong> (<InlineMath math="\text{Singular Value Decomposition; SVD}" />) は、
                正方行列に限らず、<strong>任意の長方行列</strong>に対しても適用できる強力な分解手法です。
                本節では、特異値の定義から出発し、特異値分解の存在について定理とその証明を与えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特異値・特異ベクトル</h2>

            <p className="leading-relaxed">
                固有値は正方行列にしか定義できません。長方行列についても、「どの方向にどれだけ伸ばすか」を表す量を考えたいのですが、<InlineMath math="A^TA" /> は常に半正定値の正方行列になるので、その固有値を使うことができます。この発想から、特異値を次のように定義します。
            </p>

            <ContentBox type="definition" title="Definition 14.1-1 （特異値・左特異ベクトル・右特異ベクトル / Singular Value, Left/Right Singular Vector）">
                <p><InlineMath math="A" /> を <InlineMath math="m\times n" /> 実行列とする。<InlineMath math="A^TA" /> は <InlineMath math="n\times n" /> の実対称半正定値行列であるから、その固有値は大きい順に <InlineMath math="\lambda_1\geq\lambda_2\geq\dots\geq\lambda_n\geq 0" /> と並べられる。<InlineMath math="\sigma_i=\sqrt{\lambda_i}" /> を <InlineMath math="A" /> の<b>特異値（Singular Value）</b>と呼ぶ。また、対応する正規直交な固有ベクトル <InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_n" /> を<b>右特異ベクトル（Right Singular Vector）</b>、<InlineMath math="\sigma_i>0" /> に対して <InlineMath math="\boldsymbol{u}_i=A\boldsymbol{v}_i/\sigma_i" /> を<b>左特異ベクトル（Left Singular Vector）</b>と呼ぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 14.1-1 （特異値と固有値の違い）">
                <p><InlineMath math="A=\begin{pmatrix}3&0\\0&-2\end{pmatrix}" /> の固有値は <InlineMath math="3,\ -2" /> であり、負の値も含む。一方 <InlineMath math="A^TA=\mathrm{diag}(9,4)" /> の固有値は <InlineMath math="9,\ 4" /> であるから、特異値は <InlineMath math="\sigma_1=3" />、<InlineMath math="\sigma_2=2" /> であり、常に非負である。</p>
            </ContentBox>

            <p>
                特異値とは、行列の「伸縮の強さ」を表す量です。
                固有値が正方行列の「自己変換」の性質を反映するのに対して、特異値は<strong>任意の長方行列</strong>がどの方向にどれだけベクトルを伸ばすかを特徴づけます。
                次に、この特異値を用いた行列の分解を定義します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <h2 className="text-2xl font-bold mt-8 mb-6">特異値分解</h2>

            <p className="leading-relaxed">
                行列 <InlineMath math="A" /> を、直交行列と対角に近い行列の積として表すのが特異値分解です。
            </p>

            <ContentBox type="definition" title="Definition 14.1-2 （特異値分解 / Singular Value Decomposition, SVD）">
                <p className="leading-relaxed">
                    <InlineMath math="m \times n" /> 実行列 <InlineMath math="A" /> に対し、次のような直交行列 <InlineMath math="U" /> (<InlineMath math="m \times m" />)、直交行列 <InlineMath math="V" /> (<InlineMath math="n \times n" />)、および対角成分に特異値が並ぶ <InlineMath math="m \times n" /> 行列 <InlineMath math="\Sigma" /> への分解を<b>特異値分解</b>という。
                </p>
                <BlockMath math="A = U \Sigma V^T" />
                <p className="leading-relaxed">
                    ここで、<InlineMath math="\Sigma" /> は次のように定義される非対角成分がすべて <InlineMath math="0" /> の行列である。特異値を大きい順に <InlineMath math="\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0" /> (<InlineMath math="r = \mathrm{rank}(A)" />) とすると、
                </p>
                <BlockMath math="\Sigma = \begin{pmatrix} D & O \\ O & O \end{pmatrix}, \quad D = \mathrm{diag}(\sigma_1, \dots, \sigma_r)" />
                <p className="leading-relaxed">
                    と表される。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 14.1-2 （対角行列の特異値分解）">
                <p><InlineMath math="A=\begin{pmatrix}3&0\\0&-2\end{pmatrix}" /> では、<InlineMath math="U=\mathrm{diag}(1,-1)" />、<InlineMath math="\Sigma=\mathrm{diag}(3,2)" />、<InlineMath math="V=I" /> とすると <InlineMath math="U\Sigma V^T=\mathrm{diag}(3,-2)=A" /> となり、これが特異値分解である。負の固有値は <InlineMath math="U" /> の符号に吸収される。</p>
            </ContentBox>

            <p>
                この定義は「行列 <InlineMath math="A" /> による変換を、まず回転（<InlineMath math="V^T" />）→ 伸縮（<InlineMath math="\Sigma" />）→ 再び回転（<InlineMath math="U" />）という3ステップに分解する」と読むことができます。
                では、なぜこのような分解が<strong>常に</strong>可能なのでしょうか。次の定理がその存在を保証します。
            </p>


            <ContentBox type="theorem" title="Theorem 14.1-1 （任意の実行列の特異値分解の存在）">
                <p>任意の <InlineMath math="m\times n" /> 実行列 <InlineMath math="A" /> は特異値分解 <InlineMath math="A=U\Sigma V^T" /> をもつ。ここで <InlineMath math="U" /> は <InlineMath math="m\times m" /> 直交行列、<InlineMath math="V" /> は <InlineMath math="n\times n" /> 直交行列であり、<InlineMath math="\Sigma" /> は <InlineMath math="(i,i)" /> 成分が特異値 <InlineMath math="\sigma_i" />（<InlineMath math="\sigma_1\geq\dots\geq\sigma_r>0" />、<InlineMath math="r=\mathrm{rank}\,A" />）、その他の成分が <InlineMath math="0" /> の <InlineMath math="m\times n" /> 行列である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 14.1-1 の証明は、<InlineMath math="A^TA" /> のスペクトル分解から <InlineMath math="V" /> と <InlineMath math="\Sigma" /> を作り、<InlineMath math="U" /> を <InlineMath math="AV" /> から定めることで行います。
            </p>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    行列 <InlineMath math="A^T A" /> は <InlineMath math="n \times n" /> の実対称行列である。スペクトル定理（Theorem 11.3-1）より、<InlineMath math="A^T A" /> は直交行列 <InlineMath math="V" /> を用いて直交対角化可能である。
                    すなわち、
                </p>
                <BlockMath math="V^T (A^T A) V = \begin{pmatrix} D^2 & O \\ O & O \end{pmatrix}" />
                <p className="leading-relaxed">
                    を満たす <InlineMath math="n \times n" /> 直交行列 <InlineMath math="V = (\bm{v}_1, \dots, \bm{v}_n)" /> が存在する。
                    ここで、<InlineMath math="A^T A" /> の固有値は非負であり、正の固有値の個数は <InlineMath math="r = \mathrm{rank}(A)" /> に等しい（Proposition 14.1-1 の証明を参照）。この正の固有値を並べた対角行列を <InlineMath math="D^2" /> (<InlineMath math="D = \mathrm{diag}(\sigma_1, \dots, \sigma_r)" />, <InlineMath math="r = \mathrm{rank}(A)" />) とする。
                    このとき、
                </p>
                <BlockMath math="A^T A \bm{v}_i = \sigma_i^2 \bm{v}_i \quad (1 \leq i \leq r)" />
                <BlockMath math="A^T A \bm{v}_i = \bm{0} \quad (i > r)" />
                <p className="leading-relaxed">
                    が成り立つ。
                    次に、<InlineMath math="1 \leq i \leq r" /> に対して、新しいベクトル <InlineMath math="\bm{u}_i" /> を次のように定義する。
                </p>
                <BlockMath math="\bm{u}_i = \frac{1}{\sigma_i} A \bm{v}_i" />
                <p className="leading-relaxed">
                    これらのベクトルが正規直交系をなすことを確認する。
                </p>
                <BlockMath math="\begin{aligned} \bm{u}_i \cdot \bm{u}_j &= \bm{u}_i^T \bm{u}_j = \frac{1}{\sigma_i \sigma_j} \bm{v}_i^T A^T A \bm{v}_j \\ &= \frac{1}{\sigma_i \sigma_j} \bm{v}_i^T (\sigma_j^2 \bm{v}_j) = \frac{\sigma_j}{\sigma_i} \delta_{ij} \end{aligned}" />
                <p className="leading-relaxed">
                    したがって、<InlineMath math="i = j" /> のときは <InlineMath math="1" />、<InlineMath math="i \neq j" /> のときは <InlineMath math="0" /> となり、<InlineMath math="\{\bm{u}_1, \dots, \bm{u}_r\}" /> は正規直交系をなす。<br />
                    一方、<InlineMath math="i > r" /> については <InlineMath math="\|A \bm{v}_i\|^2 = \bm{v}_i^T A^T A \bm{v}_i = 0" /> より <InlineMath math="A \bm{v}_i = \bm{0}" /> である。
                </p>
                <p className="leading-relaxed mt-2">
                    次に、<InlineMath math="\mathbb{R}^m" /> の正規直交系 <InlineMath math="\{\bm{u}_1, \dots, \bm{u}_r\}" /> に適切な元を追加して、<InlineMath math="\mathbb{R}^m" /> の完全な正規直交基底へと拡張する。
                    拡張された基底を <InlineMath math="\{\bm{u}_1, \dots, \bm{u}_r, \bm{u}_{r+1}, \dots, \bm{u}_m\}" /> とし、これを列ベクトルとして並べた行列を <InlineMath math="U" /> とする。
                </p>
                <BlockMath math="U = (\bm{u}_1, \dots, \bm{u}_m)" />
                <p className="leading-relaxed">
                    <InlineMath math="U" /> は構成より <InlineMath math="m \times m" /> の直交行列である。
                </p>
                <p className="leading-relaxed mt-2">
                    最後に <InlineMath math="U^T A V" /> を計算する。
                </p>
                <BlockMath math="\begin{aligned} AV &= A (\bm{v}_1, \dots, \bm{v}_r, \bm{v}_{r+1}, \dots, \bm{v}_n) \\ &= (\sigma_1 \bm{u}_1, \dots, \sigma_r \bm{u}_r, \bm{0}, \dots, \bm{0}) \end{aligned}" />
                <p className="leading-relaxed">
                    であり、<InlineMath math="U^T" /> を左から掛けると、
                </p>
                <BlockMath math="U^T A V = \begin{pmatrix} \sigma_1 & & & 0 & \cdots & 0 \\ & \ddots & & \vdots & & \vdots \\ & & \sigma_r & 0 & \cdots & 0 \\ 0 & \cdots & 0 & 0 & \cdots & 0 \\ \vdots & & \vdots & \vdots & & \vdots \\ 0 & \cdots & 0 & 0 & \cdots & 0 \end{pmatrix} = \Sigma" />
                <p className="leading-relaxed">
                    となる。両辺の左から <InlineMath math="U" />、右から <InlineMath math="V^T" /> を掛ければ、<InlineMath math="A = U \Sigma V^T" /> が得られる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                非正方な行列で、実際に特異値分解を実行してみましょう。
            </p>


            <ContentBox type="example" title="Example 14.1-3 （2行3列の行列の特異値分解）">
                <p className="leading-relaxed">
                    <InlineMath math="m \neq n" /> の例として、
                </p>
                <BlockMath math="A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}" />
                <p className="leading-relaxed">
                    の特異値分解を考える。まず <InlineMath math="A^T A" /> を計算する。
                </p>
                <BlockMath math="A^T A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 1 \end{pmatrix}" />
                <p className="leading-relaxed">
                    <InlineMath math="A^T A" /> の固有方程式 <InlineMath math="\det(A^T A - \lambda I) = 0" /> を解くと、
                    <InlineMath math="\lambda = 3, 1, 0" /> となる。よって、特異値は <InlineMath math="\sigma_1 = \sqrt{3}, \sigma_2 = 1" /> であり、<InlineMath math="\Sigma" /> は次のようになる。
                </p>
                <BlockMath math="\Sigma = \begin{pmatrix} \sqrt{3} & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}" />
                <p className="leading-relaxed">
                    それぞれの固有値に対する正規化された固有ベクトル（右特異ベクトル）を求めると、
                </p>
                <BlockMath math="V = \begin{pmatrix} \frac{1}{\sqrt{6}} & -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{3}} \\ \frac{2}{\sqrt{6}} & 0 & -\frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{3}} \end{pmatrix}" />
                <p className="leading-relaxed">
                    左特異ベクトルは <InlineMath math="\bm{u}_i = \frac{1}{\sigma_i} A \bm{v}_i" /> (<InlineMath math="i=1,2" />) より、
                </p>
                <BlockMath math="\bm{u}_1 = \frac{1}{\sqrt{3}} \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} \begin{pmatrix} \frac{1}{\sqrt{6}} \\ \frac{2}{\sqrt{6}} \\ \frac{1}{\sqrt{6}} \end{pmatrix} = \begin{pmatrix} \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} \end{pmatrix}" />
                <BlockMath math="\bm{u}_2 = 1 \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} \begin{pmatrix} -\frac{1}{\sqrt{2}} \\ 0 \\ \frac{1}{\sqrt{2}} \end{pmatrix} = \begin{pmatrix} -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} \end{pmatrix}" />
                <p className="leading-relaxed">
                    これらを並べたものが <InlineMath math="U" /> となる。
                </p>
                <BlockMath math="U = \begin{pmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{pmatrix}" />
                <p className="leading-relaxed">
                    以上により、特異値分解 <InlineMath math="A = U \Sigma V^T" /> が得られる。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 14.1-4 （階数1の行列）">
                <p><InlineMath math="A=\begin{pmatrix}1&2\\2&4\end{pmatrix}" /> について <InlineMath math="A^TA=A^2=\begin{pmatrix}5&10\\10&20\end{pmatrix}" /> であり、トレース <InlineMath math="25" />、行列式 <InlineMath math="0" /> より固有値は <InlineMath math="25,\ 0" /> である。したがって特異値は <InlineMath math="\sigma_1=5" /> のみ（<InlineMath math="\sigma_2=0" />）である。<InlineMath math="\lambda_1=25" /> の単位固有ベクトルは <InlineMath math="\boldsymbol{v}_1=(1,2)^T/\sqrt{5}" /> であり、<InlineMath math="\boldsymbol{u}_1=A\boldsymbol{v}_1/5=(5,10)^T/(5\sqrt{5})=(1,2)^T/\sqrt{5}" /> となる。よって <InlineMath math="A=5\boldsymbol{u}_1\boldsymbol{v}_1^T=\begin{pmatrix}1&2\\2&4\end{pmatrix}" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">特異値と階数</h2>

            <ContentBox type="proposition" title="Proposition 14.1-1 （階数と特異値）">
                <p>実行列 <InlineMath math="A" /> の階数は、非零の特異値の個数に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                階数と特異値の個数の関係を、核の次元を調べて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\ker(A^TA)=\ker A" /> を示す。<InlineMath math="A\boldsymbol{x}=\boldsymbol{0}" /> なら <InlineMath math="A^TA\boldsymbol{x}=\boldsymbol{0}" /> である。逆に <InlineMath math="A^TA\boldsymbol{x}=\boldsymbol{0}" /> なら <InlineMath math="\|A\boldsymbol{x}\|^2=\boldsymbol{x}^TA^TA\boldsymbol{x}=0" /> より <InlineMath math="A\boldsymbol{x}=\boldsymbol{0}" /> である。次元定理から <InlineMath math="\mathrm{rank}\,A=\mathrm{rank}\,A^TA" /> である。<InlineMath math="A^TA" /> は実対称行列であるから直交対角化可能で、階数は非零固有値の個数（重複を込める）に等しい。非零固有値の個数は非零特異値の個数に等しいので、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                階数と特異値の関係を、具体的な行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 14.1-5 （階数の確認）">
                <p>Example 14.1-4 の <InlineMath math="A" /> は非零特異値が <InlineMath math="\sigma_1=5" /> の1個だけであり、実際に <InlineMath math="\mathrm{rank}\,A=1" />（第2行は第1行の2倍）である。</p>
            </ContentBox>



            <p className="leading-relaxed">
                特異値は固有値から作りましたが、もとの行列 <InlineMath math="A" /> の固有値とは別のものです。両者の関係を注意しておきます。
            </p>

            <ContentBox type="remark" title="対称でない行列での特異値と固有値">
                <p>
                    <InlineMath math="A" /> が実対称行列なら、<InlineMath math="A^TA = A^2" /> の固有値は <InlineMath math="\lambda_i^2" /> なので、特異値は固有値の絶対値 <InlineMath math="|\lambda_i|" /> に一致します。しかし、対称でない行列では、両者はまったく違うことがあります。たとえば
                </p>
                <BlockMath math="A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad A^TA = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}" />
                <p>
                    では、<InlineMath math="A" /> の固有値は <InlineMath math="0, 0" /> ですが、特異値は <InlineMath math="1, 0" /> です。固有値がすべて <InlineMath math="0" /> でも、<InlineMath math="A" /> は零行列ではありません。<InlineMath math="A" /> は <InlineMath math="\boldsymbol{e}_2" /> を長さ <InlineMath math="1" /> のベクトル <InlineMath math="\boldsymbol{e}_1" /> に写すからです。行列がベクトルをどれだけ伸ばすかを測るのは、固有値ではなく特異値です。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「特異値分解の定義と存在」を学びました。大切な点を次に整理します。続く §14.2 では「特異値の計算と幾何的意味」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§14.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>行列 <InlineMath math="A" /> の<strong>特異値</strong>とは、<InlineMath math="A^T A" /> の固有値の非負平方根 <InlineMath math="\sigma_i = \sqrt{\lambda_i}" /> のことである。</li>
                    <li>任意の <InlineMath math="m \times n" /> 実行列は、2つの直交行列 <InlineMath math="U, V" /> と特異値を並べた対角行列 <InlineMath math="\Sigma" /> を用いて <InlineMath math="A = U \Sigma V^T" /> と分解できる（<strong>特異値分解</strong>）。</li>
                    <li>特異値分解は正方行列に限らず長方行列にも適用でき、対角化よりも汎用性が高い。</li>
                    <li>行列の階数は非零特異値の個数に等しい（Proposition 14.1-1）。</li>
                </ul>
            </ContentBox>
        </section >
    );
}
