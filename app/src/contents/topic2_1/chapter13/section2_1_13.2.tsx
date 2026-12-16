import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function NormalMatrixUnitaryDiagonalization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節では「実対称行列」に対するスペクトル分解を行いましたが、この分解理論を利用できるのは実対称行列だけではありません。<br />
                数学の舞台を複素数や内積空間（ユニタリ空間）へと拡張したとき、最も広くかつ自然にスペクトル分解を扱えるのが<strong>「正規行列（Normal Matrix）」</strong>なのです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規行列のスペクトル分解</h2>

            <p>
                Chapter 11の後半（11.4）で、実対称行列（<InlineMath math="A^T = A" />）の複素数版であるエルミート行列（<InlineMath math="A^* = A" />）や、直交行列（<InlineMath math="Q^T Q = I" />）の複素数版であるユニタリ行列（<InlineMath math="U^* U = I" />）、さらにはこれらを包括する「正規行列（<InlineMath math="AA^* = A^*A" />）」について学びました。
            </p>
            <p>
                Theorem 11.4-1において「正規行列であること」と「ユニタリ行列で対角化可能であること（= 正規直交な固有ベクトルの基底を持つこと）」が完全に同値であることを確認しました。
            </p>

            <ContentBox type="theorem" title="Theorem 13.2-1 （正規行列のスペクトル分解）">
                <p>
                    <InlineMath math="n \times n" /> の複素行列 <InlineMath math="A" /> について、次の3つは同値である。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><InlineMath math="A" /> は正規行列である（<InlineMath math="AA^* = A^*A" />）。</li>
                    <li><InlineMath math="A" /> はユニタリ行列によって対角化可能である。すなわち <InlineMath math="A = U \Lambda U^*" /> （<InlineMath math="U" /> はユニタリ行列、<InlineMath math="\Lambda" /> は複素数を対角成分に持つ対角行列）と書ける。</li>
                    <li>
                        <InlineMath math="A" /> は直交射影（エルミート射影とも言う）<InlineMath math="P_1, \dots, P_k" /> の線形結合として<strong>スペクトル分解</strong>できる。
                        <BlockMath math="A = \sum_{i=1}^k \lambda_i P_i" />
                        （ここで <InlineMath math="\lambda_i" /> は互いに異なる複素固有値で、<InlineMath math="P_i" /> たちは <InlineMath math="P_i^2 = P_i = P_i^*" />、<InlineMath math="P_i P_j = O" />、<InlineMath math="\sum P_i = I" /> を満たす）
                    </li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                正規行列についても、実対称行列と同様にスペクトル分解ができます。Theorem 11.4-1 を用いて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    Chapter 11のTheorem 11.4-1により 1 <InlineMath math="\iff" /> 2 は既に証明済みであるため、ここでは 2 <InlineMath math="\implies" /> 3 と 3 <InlineMath math="\implies" /> 1 を示す。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li>
                        <strong>2 <InlineMath math="\implies" /> 3 の証明：</strong><br />
                        <InlineMath math="A = U \Lambda U^*" /> と書けるとする。<InlineMath math="U = (\boldsymbol{u}_1, \dots, \boldsymbol{u}_n)" /> と列ベクトル（正規直交系）に分割すると、前節と全く同様に
                        <BlockMath math="A = \sum_{j=1}^n \lambda_{j}' \boldsymbol{u}_j \boldsymbol{u}_j^*" />
                        とかける（<InlineMath math="\lambda_{j}'" /> は重複ありの固有値）。<br />
                        重複する固有値をまとめ上げ、同じ固有値 <InlineMath math="\lambda_i" /> に属する <InlineMath math="\boldsymbol{u}_j \boldsymbol{u}_j^*" /> の和を <InlineMath math="P_i" /> と定義する。<br />
                        <InlineMath math="P_i^* = (\sum \boldsymbol{u}_j \boldsymbol{u}_j^*)^* = \sum (\boldsymbol{u}_j^*)^* \boldsymbol{u}_j^* = \sum \boldsymbol{u}_j \boldsymbol{u}_j^* = P_i" /> であり、エルミート射影である。他の性質（<InlineMath math="P_i P_j = O" /> 等）も正規直交系であることから同様に成り立ち、スペクトル分解 3 が導かれる。
                    </li>
                    <li>
                        <strong>3 <InlineMath math="\implies" /> 1 の証明：</strong><br />
                        <InlineMath math="A" /> がスペクトル分解 <InlineMath math="\displaystyle A = \sum_{i=1}^k \lambda_i P_i" /> を持つとする。<br />
                        射影の性質 <InlineMath math="P_i = P_i^*" /> を用いて <InlineMath math="A^*" /> を計算すると、
                        <BlockMath math="A^* = \left( \sum_{i=1}^k \lambda_i P_i \right)^* = \sum_{i=1}^k \overline{\lambda_i} P_i^* = \sum_{i=1}^k \overline{\lambda_i} P_i" />
                    </li>
                    <li>
                        ここで <InlineMath math="AA^*" /> と <InlineMath math="A^*A" /> を計算する。<InlineMath math="P_i P_j = O \ (i \neq j)" /> および <InlineMath math="P_i^2 = P_i" /> を用いると、
                        <BlockMath math="\begin{aligned} AA^* &= \left( \sum_{i=1}^k \lambda_i P_i \right) \left( \sum_{j=1}^k \overline{\lambda_j} P_j \right) \\ &= \sum_{i=1}^k \lambda_i \overline{\lambda_i} P_i = \sum_{i=1}^k |\lambda_i|^2 P_i \end{aligned}" />
                        <BlockMath math="\begin{aligned} A^*A &= \left( \sum_{i=1}^k \overline{\lambda_i} P_i \right) \left( \sum_{j=1}^k \lambda_j P_j \right) \\ &= \sum_{i=1}^k \overline{\lambda_i} \lambda_i P_i = \sum_{i=1}^k |\lambda_i|^2 P_i \end{aligned}" />
                    </li>
                    <li>
                        両者の結果は完全に一致した（<InlineMath math="AA^* = A^*A" />）。したがって、<InlineMath math="A" /> は正規行列である。
                    </li>
                </ol>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                複素固有値をもつ正規行列を、実際に分解してみましょう。
            </p>


            <ContentBox type="example" title="Example 13.2-1 （複素固有値をもつ正規行列）">
                <p><InlineMath math="A=\begin{pmatrix}1&1\\-1&1\end{pmatrix}" /> は <InlineMath math="AA^*=A^*A=2I" /> を満たす正規行列である。特性方程式は <InlineMath math="(1-\lambda)^2+1=0" /> で、固有値は <InlineMath math="1\pm i" /> である。<InlineMath math="1+i" /> の単位固有ベクトルは <InlineMath math="(1,i)^T/\sqrt{2}" />、<InlineMath math="1-i" /> のそれは <InlineMath math="(1,-i)^T/\sqrt{2}" /> であり</p>
                <BlockMath math="P_1=\frac{1}{2}\begin{pmatrix}1&-i\\i&1\end{pmatrix},\qquad P_2=\frac{1}{2}\begin{pmatrix}1&i\\-i&1\end{pmatrix}" />
                <p className="mt-2">となる。<InlineMath math="(1+i)P_1+(1-i)P_2" /> の成分は、<InlineMath math="(1,1)" /> 成分が <InlineMath math="\frac{1}{2}\{(1+i)+(1-i)\}=1" />、<InlineMath math="(1,2)" /> 成分が <InlineMath math="\frac{1}{2}\{(1+i)(-i)+(1-i)i\}=\frac{1}{2}\{(1-i)+(1+i)\}=1" />、<InlineMath math="(2,1)" /> 成分が <InlineMath math="\frac{1}{2}\{(1+i)i+(1-i)(-i)\}=-1" />、<InlineMath math="(2,2)" /> 成分が <InlineMath math="1" /> であり、<InlineMath math="A" /> に一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">随伴のスペクトル分解と応用</h2>

            <ContentBox type="proposition" title="Proposition 13.2-1 （随伴のスペクトル分解と固有値の特徴づけ）">
                <p>正規行列 <InlineMath math="\displaystyle A=\sum_i\lambda_iP_i" /> に対して <InlineMath math="\displaystyle A^*=\sum_i\overline{\lambda_i}P_i" /> である。したがって、<InlineMath math="A" /> がエルミート行列であることと固有値がすべて実数であることは同値であり、<InlineMath math="A" /> がユニタリ行列であることとすべての固有値の絶対値が <InlineMath math="1" /> であることは同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                随伴をとると何が起こるかを、分解の式に基づいて確かめます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P_i^*=P_i" /> であるから、両辺の随伴をとって <InlineMath math="\displaystyle A^*=\sum_i\overline{\lambda_i}P_i" /> を得る。<InlineMath math="A=A^*" /> なら <InlineMath math="\displaystyle \sum_i(\lambda_i-\overline{\lambda_i})P_i=O" /> であり、右から <InlineMath math="P_j" /> を掛けると <InlineMath math="(\lambda_j-\overline{\lambda_j})P_j=O" /> となる。<InlineMath math="P_j\neq O" /> なので <InlineMath math="\lambda_j=\overline{\lambda_j}" />、すなわち <InlineMath math="\lambda_j" /> は実数である。逆に固有値がすべて実なら <InlineMath math="A^*=A" /> は上式から従う。ユニタリ性については、Theorem 13.2-1 の証明と同様に <InlineMath math="\displaystyle A^*A=\sum_i|\lambda_i|^2P_i" /> であり、<InlineMath math="\displaystyle I=\sum_iP_i" /> と比較して右から <InlineMath math="P_j" /> を掛けると <InlineMath math="|\lambda_j|^2P_j=P_j" /> より <InlineMath math="|\lambda_j|=1" /> を得る。逆に <InlineMath math="|\lambda_i|=1" /> ならば <InlineMath math="\displaystyle A^*A=\sum_iP_i=I" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                随伴のスペクトル分解を、具体的な行列で計算してみましょう。
            </p>


            <ContentBox type="example" title="Example 13.2-2 （随伴の計算）">
                <p>Example 13.2-1 の <InlineMath math="A" /> について、<InlineMath math="A^*=(1-i)P_1+(1+i)P_2" /> の成分を計算すると、<InlineMath math="(1,2)" /> 成分は <InlineMath math="\frac{1}{2}\{(1-i)(-i)+(1+i)i\}=-1" />、<InlineMath math="(2,1)" /> 成分は <InlineMath math="\frac{1}{2}\{(1-i)i+(1+i)(-i)\}=1" />、対角成分は <InlineMath math="1" /> であるから <InlineMath math="A^*=\begin{pmatrix}1&-1\\1&1\end{pmatrix}" /> となる。これは <InlineMath math="A" /> が実行列であるので <InlineMath math="A^T" /> に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                スペクトル分解がもたらす利点を、まとめて補足します。
            </p>


            <ContentBox type="remark" title="正規行列に対するスペクトル分解の効用">
                <p>スペクトル分解を用いると、正規行列の随伴、べき乗、関数は、どれも固有値に対する同じ演算に帰着されます。例えば、随伴をとることは固有値の複素共役をとることに、<InlineMath math="m" /> 乗することは固有値を <InlineMath math="m" /> 乗することに対応します。この考え方が、次節の行列関数の定義につながります。</p>
            </ContentBox>




            <p className="leading-relaxed">
                この節では「正規行列のユニタリ対角化」を学びました。大切な点を次に整理します。続く §13.3 では「行列関数の定義と計算」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§13.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実対称行列のスペクトル分解は、そのまま複素数の世界の「<strong>正規行列（<InlineMath math="AA^* = A^*A" />）</strong>」へと自然に拡張される。</li>
                    <li>正規行列は、「完全な直交（エルミート）射影群による分解形式（<InlineMath math="A = \sum \lambda_i P_i" />）」をもつ行列として再定義することもできる（Theorem 13.2-1）。</li>
                    <li>この分解を通すと、<InlineMath math="A^*" /> の計算は「射影はそのままで、固有値だけを複素共役（<InlineMath math="\overline{\lambda_i}" />）にする」という非常に見通しの良い操作になる。</li>
                    <li>随伴のスペクトル分解は固有値を複素共役にとったものであり、エルミート性は固有値の実性、ユニタリ性は固有値の絶対値が <InlineMath math="1" /> であることと同値である（Proposition 13.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
