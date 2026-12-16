import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig14_2_1 } from '../figures/Figures';

export default function SingularValueComputation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、任意の行列 <InlineMath math="A" /> は <InlineMath math="A = U \Sigma V^T" /> という形に特異値分解できることを見ました。
                本節では、特異値の具体的な計算方法について再確認し、特異値分解が幾何学的に何を意味しているのかを解説します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算方法</h2>

            <ContentBox type="proposition" title="Proposition 14.2-1 （特異値と固有値の関係）">
                <p className="leading-relaxed">
                    行列 <InlineMath math="A \in \mathbb{R}^{m \times n}" /> の特異値分解を <InlineMath math="A = U \Sigma V^T" /> とするとき、非ゼロの特異値 <InlineMath math="\sigma_i" /> の2乗 <InlineMath math="\sigma_i^2" /> は、対称行列 <InlineMath math="A^T A" /> および <InlineMath math="AA^T" /> の非ゼロの固有値と一致する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                特異値が <InlineMath math="A^TA" /> や <InlineMath math="AA^T" /> の固有値の平方根であることを、分解の式から確かめます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    まず <InlineMath math="A^T A" /> について考える。<InlineMath math="A = U \Sigma V^T" /> を代入すると、
                </p>
                <BlockMath math="A^T A = (U \Sigma V^T)^T (U \Sigma V^T) = V \Sigma^T U^T U \Sigma V^T" />
                <p className="leading-relaxed">
                    <InlineMath math="U" /> は直交行列なので <InlineMath math="U^T U = I" /> である。したがって、
                </p>
                <BlockMath math="A^T A = V \Sigma^T \Sigma V^T" />
                <p className="leading-relaxed">
                    が成り立つ。
                    両辺の右から <InlineMath math="V" /> を掛けると（あるいは <InlineMath math="V^{-1} = V^T" /> であることから）、
                </p>
                <BlockMath math="(A^T A) V = V (\Sigma^T \Sigma)" />
                <p className="leading-relaxed">
                    となる。
                    ここで、<InlineMath math="\Sigma^T \Sigma" /> は <InlineMath math="n \times n" /> の対角行列であり、その対角成分は <InlineMath math="\sigma_1^2, \sigma_2^2, \dots, \sigma_r^2, 0, \dots, 0" /> である。
                    これはまさに <InlineMath math="A^T A" /> の固有値分解の形をしており、非ゼロの固有値が <InlineMath math="\sigma_i^2" /> であることが示される。
                </p>

                <p className="leading-relaxed mt-4">
                    次に <InlineMath math="A A^T" /> についても同様の計算を行う。
                </p>
                <BlockMath math="A A^T = (U \Sigma V^T) (U \Sigma V^T)^T = U \Sigma V^T V \Sigma^T U^T" />
                <p className="leading-relaxed">
                    <InlineMath math="V" /> も直交行列なので <InlineMath math="V^T V = I" /> であり、
                </p>
                <BlockMath math="A A^T = U \Sigma \Sigma^T U^T \iff (A A^T) U = U (\Sigma \Sigma^T)" />
                <p className="leading-relaxed">
                    となる。
                    <InlineMath math="\Sigma \Sigma^T" /> は <InlineMath math="m \times m" /> の対角行列であり、その非ゼロの対角成分は同様に <InlineMath math="\sigma_1^2, \dots, \sigma_r^2" /> である。
                    したがって、<InlineMath math="AA^T" /> の非ゼロの固有値も特異値の2乗に等しいことが示された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                特異値を、具体的な行列で計算してみましょう。
            </p>


            <ContentBox type="example" title="Example 14.2-1 （黄金比に関わる特異値）">
                <p><InlineMath math="A=\begin{pmatrix}1&1\\0&1\end{pmatrix}" /> について <InlineMath math="A^TA=\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}" /> であり、特性方程式は <InlineMath math="\lambda^2-3\lambda+1=0" /> より <InlineMath math="\lambda=\dfrac{3\pm\sqrt{5}}{2}" /> である。<InlineMath math="\left(\dfrac{1+\sqrt{5}}{2}\right)^2=\dfrac{3+\sqrt{5}}{2}" />、<InlineMath math="\left(\dfrac{\sqrt{5}-1}{2}\right)^2=\dfrac{3-\sqrt{5}}{2}" /> であるから、特異値は <InlineMath math="\sigma_1=\dfrac{1+\sqrt{5}}{2}" />（黄金比）、<InlineMath math="\sigma_2=\dfrac{\sqrt{5}-1}{2}" />（その逆数）である。積は <InlineMath math="\sigma_1\sigma_2=1=|\det A|" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 14.2-1" caption={<><InlineMath math="A=\begin{pmatrix}1&1\\0&1\end{pmatrix}" /> による単位円の像。半軸の長さは、特異値 <InlineMath math="\sigma_1=\frac{1+\sqrt{5}}{2}" />、<InlineMath math="\sigma_2=\frac{\sqrt{5}-1}{2}" /> である。</>}>
                <Fig14_2_1 />
            </Figure>

            <p className="leading-relaxed">特異値の別の性質を調べます。</p>

            <ContentBox type="example" title="Example 14.2-2 （特異値分解の完全な計算）">
                <p><InlineMath math="A=\begin{pmatrix}3&0\\4&5\end{pmatrix}" /> について <InlineMath math="A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}" /> であり、固有値は <InlineMath math="45,\ 5" />（固有ベクトル <InlineMath math="(1,1)^T" />、<InlineMath math="(1,-1)^T" />）である。よって特異値は <InlineMath math="\sigma_1=3\sqrt{5}" />、<InlineMath math="\sigma_2=\sqrt{5}" /> で、右特異ベクトルは <InlineMath math="\boldsymbol{v}_1=(1,1)^T/\sqrt{2}" />、<InlineMath math="\boldsymbol{v}_2=(1,-1)^T/\sqrt{2}" /> である。左特異ベクトルは <InlineMath math="\boldsymbol{u}_1=A\boldsymbol{v}_1/\sigma_1=(3,9)^T/(\sqrt{2}\cdot 3\sqrt{5})=(1,3)^T/\sqrt{10}" />、<InlineMath math="\boldsymbol{u}_2=A\boldsymbol{v}_2/\sigma_2=(3,-1)^T/(\sqrt{2}\cdot\sqrt{5})=(3,-1)^T/\sqrt{10}" /> となり、<InlineMath math="\boldsymbol{u}_1\cdot\boldsymbol{u}_2=(3-3)/10=0" /> で直交している。したがって</p>
                <BlockMath math="A=\frac{1}{\sqrt{10}}\begin{pmatrix}1&3\\3&-1\end{pmatrix}\begin{pmatrix}3\sqrt{5}&0\\0&\sqrt{5}\end{pmatrix}\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <p>
                計算方法を確認したところで、「SVDは結局何をしているのか」という幾何学的な視点で理解しておくことが重要です。
                特異値分解は、単なる行列の「因数分解」ではなく、線形写像の幾何学的意味を透明にするツールです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">幾何的解釈</h2>

            <ContentBox type="remark" title="特異値分解の幾何的解釈">
                <p className="leading-relaxed">
                    特異値分解 <InlineMath math="A = U \Sigma V^T" /> はベクトル <InlineMath math="\bm{x}" /> に対する行列 <InlineMath math="A" /> の作用 <InlineMath math="A\bm{x}" /> を3つのステップに分解できることを示しています。
                </p>
                <ol className="list-decimal pl-6 space-y-2 mt-2">
                    <li>
                        <strong>回転（直交変換） <InlineMath math="V^T" />：</strong>
                        最初に <InlineMath math="V^T" /> が作用します。これは座標軸の回転（および鏡映）を意味します。<InlineMath math="\mathbb{R}^n" /> 内の単位球は、別の向きを向いた単位球に変換されます。
                    </li>
                    <li>
                        <strong>スケール変換（対角行列） <InlineMath math="\Sigma" />：</strong>
                        次に、対角行列 <InlineMath math="\Sigma" /> が作用します。これは各座標軸方向に対して <InlineMath math="\sigma_i" /> 倍の引き伸ばし（または縮小）を行います。この操作により、単位球は超楕円体（ellipsoid）へと変形され、その各主軸の長さが特異値 <InlineMath math="\sigma_i" /> となります。このとき、余分な次元（<InlineMath math="m > n" /> の場合）は <InlineMath math="0" /> で埋められ、足りない次元（<InlineMath math="m < n" /> の場合）はつぶされます。
                    </li>
                    <li>
                        <strong>回転（直交変換） <InlineMath math="U" />：</strong>
                        最後に <InlineMath math="U" /> が作用し、できあがった超楕円体を <InlineMath math="\mathbb{R}^m" /> 空間内で再び回転（および鏡映）させ、最終的な姿勢を決定します。このときの楕円体の主軸の方向が、左特異ベクトルに対応します。
                    </li>
                </ol>
                <p className="leading-relaxed mt-2">
                    まとめると、「任意の線形写像は、ある直交座標系から別の直交座標系への<strong>各軸ごとのスケール変換</strong>として表現できる」というのがSVDの幾何学的真髄です。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                特異値は、最大の伸縮率としても特徴づけられます。
            </p>


            <ContentBox type="proposition" title="Proposition 14.2-2 （特異値と最大伸縮率）">
                <p><InlineMath math="A" /> を <InlineMath math="m\times n" /> 実行列、<InlineMath math="\sigma_1\geq\dots\geq\sigma_n\geq 0" /> を <InlineMath math="A^TA" /> の固有値の非負平方根とする。このとき、<InlineMath math="\|\boldsymbol{x}\|=1" /> の範囲で <InlineMath math="\|A\boldsymbol{x}\|" /> の最大値は <InlineMath math="\sigma_1" />、最小値は <InlineMath math="\sigma_n" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\|A\boldsymbol{x}\|^2" /> を <InlineMath math="A^TA" /> の二次形式として扱って示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|A\boldsymbol{x}\|^2=\boldsymbol{x}^T(A^TA)\boldsymbol{x}" /> であり、<InlineMath math="A^TA" /> は実対称行列である。Proposition 12.3-1 により、<InlineMath math="\|\boldsymbol{x}\|=1" /> のとき <InlineMath math="\lambda_{\min}\leq\|A\boldsymbol{x}\|^2\leq\lambda_{\max}" /> で、等号は対応する固有ベクトル（右特異ベクトル）で成立する。<InlineMath math="\lambda_{\max}=\sigma_1^2" />、<InlineMath math="\lambda_{\min}=\sigma_n^2" /> であるから主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                最大伸縮率を、Example 14.2-2 の行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 14.2-3 （最大伸縮率の確認）">
                <p>Example 14.2-2 の <InlineMath math="A=\begin{pmatrix}3&0\\4&5\end{pmatrix}" /> に対し、<InlineMath math="\boldsymbol{x}=\boldsymbol{v}_1=(1,1)^T/\sqrt{2}" /> とすると <InlineMath math="A\boldsymbol{x}=(3,9)^T/\sqrt{2}" /> であり、<InlineMath math="\|A\boldsymbol{x}\|=\sqrt{(9+81)/2}=\sqrt{45}=3\sqrt{5}=\sigma_1" /> となる。</p>
            </ContentBox>



            <p className="leading-relaxed">
                ここまでで、この節では「特異値の計算と幾何的意味」について見てきました。最後に、要点をまとめておきます。次の §14.3 では「低ランク近似とエッカート＝ヤングの定理」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§14.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>特異値 <InlineMath math="\sigma_i" /> の2乗は、<InlineMath math="A^T A" /> および <InlineMath math="AA^T" /> の非ゼロの固有値と一致する（Proposition 14.2-1）。</li>
                    <li>特異値分解は幾何学的に「回転 → スケール変換 → 回転」という3ステップの変換として解釈できる。</li>
                    <li>単位球が特異値分解によって超楕円体に変形され、その主軸の長さが特異値に対応する。</li>
                    <li>単位ベクトルの像の長さの最大値は最大特異値 <InlineMath math="\sigma_1" />、最小値は最小特異値であり、単位円の像は半軸の長さが特異値の楕円となる（Proposition 14.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
