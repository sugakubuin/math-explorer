import { InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function SymmetricMatrixEigenvalues() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「実対称行列は、必ず直交行列を用いて対角化することができる。」<br />
                これは線形代数学において最も重要な結論の一つである「スペクトル定理（Spectral Theorem）」の主張です。<br />
                本章では、この定理の背景にある数学的な構造を、2つの重要なステップに分けて完全に証明していきます。<br />
                まずは最初のステップ、<strong>「実対称行列の固有値はすべて実数になる」</strong>という事実の証明からです。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">補題：エルミート形式の実数性</h2>

            <ContentBox type="lemma" title="Lemma 11.1-1 （実対称行列のエルミート形式）">
                <p>実対称行列 <InlineMath math="A" /> と任意の <InlineMath math="\boldsymbol{x}\in\mathbb{C}^n" /> に対し、<InlineMath math="\boldsymbol{x}^*A\boldsymbol{x}" /> は実数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Lemma 11.1-1 は、固有値の実数性を示すための準備です。<InlineMath math="\boldsymbol{x}^*A\boldsymbol{x}" /> が <InlineMath math="1\times1" /> 行列であることを利用して示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{x}^*A\boldsymbol{x}" /> は <InlineMath math="1\times 1" /> 行列（スカラー）であるから、その複素共役は共役転置に等しい。<InlineMath math="A" /> は実対称であるから <InlineMath math="A^*=\overline{A}^T=A^T=A" /> であり、<InlineMath math="\overline{\boldsymbol{x}^*A\boldsymbol{x}}=(\boldsymbol{x}^*A\boldsymbol{x})^*=\boldsymbol{x}^*A^*\boldsymbol{x}=\boldsymbol{x}^*A\boldsymbol{x}" /> となる。自分自身の複素共役に等しい複素数は実数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                エルミート形式の値を、具体的な行列で計算してみましょう。
            </p>


            <ContentBox type="example" title="Example 11.1-1 （エルミート形式の計算）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" />、<InlineMath math="\boldsymbol{x}=(1,i)^T" /> とすると、<InlineMath math="A\boldsymbol{x}=(2+i,\,1+2i)^T" /> であり、<InlineMath math="\boldsymbol{x}^*=(1,\,-i)" /> であるから <InlineMath math="\boldsymbol{x}^*A\boldsymbol{x}=(2+i)+(-i)(1+2i)=2+i-i+2=4" /> となる。確かに実数である。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有値の実数性</h2>

            <p>
                一般に、成分がすべて実数である行列（実行列）であっても、特性方程式 <InlineMath math="\det(A - \lambda I) = 0" /> を解くと、複素数の解（虚数となる固有値）が現れることがあります。たとえば回転行列の一部などがその例です。<br />
                しかし、行列が<strong>対称（<InlineMath math="A^T = A" />）</strong>であるというただ一つの条件が加わるだけで、そのような複素数の固有値は一切現れず、すべての固有値が実数になることが保証されます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.1-1 （実対称行列の固有値はすべて実数）">
                <p>
                    <InlineMath math="A" /> を <InlineMath math="n \times n" /> の実対称行列（すなわち <InlineMath math="A^T = A" /> かつ各成分が実数）とする。<br />
                    このとき、<InlineMath math="A" /> の特性方程式の解（固有値）は<strong>すべて実数</strong>である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                Lemma 11.1-1 を使って、固有値の実数性を証明します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda\in\mathbb{C}" /> を <InlineMath math="A" /> の固有値、<InlineMath math="\boldsymbol{x}\in\mathbb{C}^n" />（<InlineMath math="\boldsymbol{x}\neq\boldsymbol{0}" />）を対応する固有ベクトルとする。<InlineMath math="A\boldsymbol{x}=\lambda\boldsymbol{x}" /> の両辺に左から <InlineMath math="\boldsymbol{x}^*" /> を掛けると <InlineMath math="\boldsymbol{x}^*A\boldsymbol{x}=\lambda\,\boldsymbol{x}^*\boldsymbol{x}=\lambda\|\boldsymbol{x}\|^2" /> となる。<InlineMath math="\|\boldsymbol{x}\|^2>0" /> であるから <InlineMath math="\lambda=\boldsymbol{x}^*A\boldsymbol{x}/\|\boldsymbol{x}\|^2" /> であり、Lemma 11.1-1 により分子は実数なので <InlineMath math="\lambda" /> は実数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                固有値が実数になることを、対称行列の具体例で確認しましょう。
            </p>


            <ContentBox type="example" title="Example 11.1-2 （固有値の確認）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> の特性方程式は <InlineMath math="t^2-4t+3=(t-1)(t-3)=0" /> であり、固有値 <InlineMath math="1,3" /> はともに実数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-3 （対称性が必要な例）">
                <p><InlineMath math="B=\begin{pmatrix}0&1\\-1&0\end{pmatrix}" /> は対称でなく、特性方程式 <InlineMath math="t^2+1=0" /> から固有値は <InlineMath math="\pm i" /> となり実数でない。実行列であるだけでは固有値が実数になるとは限らない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-4 （3次の実対称行列）">
                <p><InlineMath math="A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}" /> の特性多項式は、<InlineMath math="tI-A" /> の行列式を第1行で展開して <InlineMath math="(t-2)\left((t-2)^2-1\right)-(t-2)=(t-2)\left((t-2)^2-2\right)" /> となる。固有値は <InlineMath math="2,\,2\pm\sqrt{2}" /> であり、すべて実数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この証明が何に依存しているのかを、実対称性の役割という観点から補足します。
            </p>


            <ContentBox type="remark" title="この証明の意義">
                <p>
                    この証明は、<InlineMath math="A" /> が「実」かつ「対称」であるという性質（すなわち自己随伴 <InlineMath math="A^* = A" /> であること）をフル活用しています。<br />
                    物理学（量子力学など）においては、エルミート行列（複素空間における自己随伴行列）の固有値が必ず実数になるという定理が、「観測可能な物理量（エネルギーなど）の測定結果は必ず実数になる」という自然界の基本原理を数学的に保証しています。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「実対称行列の固有値」について見てきました。最後に、要点をまとめておきます。次の §11.2 では「実対称行列の固有ベクトルの直交性」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実対称行列の特性方程式を解いて得られる固有値は、どのような場合でも<strong>すべて実数</strong>となる。</li>
                    <li>この事実は、複素ベクトル空間における内積（エルミート内積）と、対称行列が自己随伴（<InlineMath math="A^*=A" />）である性質を組み合わせることで証明される。</li>
                    <li>これにより、実対称行列を扱う際には複素数を一切気にせず、実数の世界（<InlineMath math="\mathbb{R}^n" />）だけで議論を完結できることが保証された。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
