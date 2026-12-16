import { InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function HermitianAndNormalMatrices() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節までの「スペクトル定理（実対称行列版）」は、実数の世界（<InlineMath math="\mathbb{R}^n" />）における線形代数のハイライトでした。<br />
                しかし、量子力学をはじめとする現代物理学や高度な信号処理においては、複素数の世界（<InlineMath math="\mathbb{C}^n" />）を舞台にしなければならないことが多々あります。<br />
                本節では、実対称行列と直交行列の概念を複素数の世界へと拡張し、正規行列全体に対するスペクトル定理へと到達します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルミート行列・ユニタリ行列の定義</h2>

            <p>
                「実対称行列」に対応する複素数の表現が「エルミート行列」、「直交行列」に対応する表現が「ユニタリ行列」です。<br />
                これらはすでに Chapter 10 (§10.2) で作用素として登場していますが、行列の定義として改めて明確化します。
            </p>

            <ContentBox type="definition" title="Definition 11.4-1 （エルミート行列・ユニタリ行列）">
                <p>
                    複素成分を持つ <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> について、以下の定義を与える。<br />
                    （※ ここで <InlineMath math="A^*" /> または <InlineMath math="A^\dagger" /> は、各成分の複素共役をとってから転置した<b>「共役転置行列（Conjugate Transpose）」</b>を表す。）
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-4">
                    <li>
                        <b>エルミート行列（Hermitian Matrix）：</b><br />
                        <InlineMath math="A^* = A" /> を満たす行列。<br />
                        自己随伴作用素の行列表現であり、実数成分のみからなるエルミート行列は実対称行列（<InlineMath math="A^T = A" />）そのものである。
                    </li>
                    <li>
                        <b>ユニタリ行列（Unitary Matrix）：</b><br />
                        <InlineMath math="U^* U = U U^* = I" /> （すなわち <InlineMath math="U^* = U^{-1}" />）を満たす行列。<br />
                        ユニタリ作用素の行列表現であり、<InlineMath math="\mathbb{C}^n" /> におけるエルミート内積（長さや角度）を保つ等長変換である。<br />
                        実数成分のみからなるユニタリ行列は直交行列（<InlineMath math="Q^T Q = I" />）そのものである。
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 11.4-1 （エルミート行列）">
                <p><InlineMath math="A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}" /> は <InlineMath math="A^*=A" /> を満たすエルミート行列である。特性多項式は <InlineMath math="t^2-5t+(6-(1-i)(1+i))=t^2-5t+4=(t-1)(t-4)" /> であるから、固有値は <InlineMath math="1,4" /> であり実数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.4-2 （ユニタリ行列）">
                <p><InlineMath math="U=\frac{1}{\sqrt{2}}\begin{pmatrix}1&i\\i&1\end{pmatrix}" /> はユニタリ行列であり（Example 10.2-3）、<InlineMath math="\mathrm{tr}\,U=\sqrt{2}" />、<InlineMath math="\det U=\frac{1}{2}(1-i^2)=1" /> から特性方程式は <InlineMath math="t^2-\sqrt{2}\,t+1=0" /> となる。固有値は <InlineMath math="\frac{1\pm i}{\sqrt{2}}" /> で、絶対値は <InlineMath math="\frac{\sqrt{2}}{\sqrt{2}}=1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                エルミート行列の定義を成分で書き下すと、対角成分について何がいえるかを補足します。
            </p>


            <ContentBox type="remark" title="エルミート行列の対角成分">
                <p>
                    エルミート行列の定義 <InlineMath math="A^* = A" /> を成分で書くと、第 <InlineMath math="(i, j)" /> 成分について <InlineMath math="\overline{a_{ji}} = a_{ij}" /> となります。<br />
                    特に対角成分（<InlineMath math="i = j" />）に注目すると、<InlineMath math="\overline{a_{ii}} = a_{ii}" /> となります。<br />
                    「複素共役が自分自身と等しい」ということは、<strong>「エルミート行列の対角成分は必ず実数である」</strong>ということを意味しています。
                </p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">シューアの補題</h2>
            <ContentBox type="lemma" title="Lemma 11.4-1 （シューアの補題 / Schur's Lemma）">
                <p>
                    任意の <InlineMath math="n \times n" /> の複素行列 <InlineMath math="A" /> に対して、あるユニタリ行列 <InlineMath math="U" /> が存在して、<InlineMath math="U^* A U = T" /> （<InlineMath math="T" /> は上三角行列）とすることができる。<br />
                    すなわち、<strong>「どんな複素行列も、ユニタリ行列を用いて上三角化可能である」</strong>。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                シューアの補題は、すべての複素行列を、ユニタリ行列によって上三角行列にできることを保証します。固有ベクトルを1つ取り出し、帰納法で次数を下げて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n=1" /> のときは <InlineMath math="U=(1)" /> とすればよい。<InlineMath math="n\geq 2" /> とする。複素数の範囲で <InlineMath math="A" /> は固有値 <InlineMath math="\lambda_1" /> と単位固有ベクトル <InlineMath math="\boldsymbol{u}_1" /> をもつ。<InlineMath math="\boldsymbol{u}_1" /> を含む <InlineMath math="\mathbb{C}^n" /> の正規直交基底 <InlineMath math="\boldsymbol{u}_1,\dots,\boldsymbol{u}_n" />（Corollary 9.3-1）を列にもつユニタリ行列を <InlineMath math="U_1" /> とすると、<InlineMath math="A\boldsymbol{u}_1=\lambda_1\boldsymbol{u}_1" /> から <InlineMath math="U_1^*AU_1=\begin{pmatrix}\lambda_1&*\\\boldsymbol{0}&A'\end{pmatrix}" />（<InlineMath math="A'" /> は <InlineMath math="(n-1)" /> 次正方行列）となる。帰納法の仮定により <InlineMath math="V^*A'V=T'" />（<InlineMath math="V" /> はユニタリ、<InlineMath math="T'" /> は上三角）と書ける。<InlineMath math="U=U_1\begin{pmatrix}1&0\\0&V\end{pmatrix}" /> はユニタリ行列であり、<InlineMath math="U^*AU=\begin{pmatrix}\lambda_1&*V\\\boldsymbol{0}&T'\end{pmatrix}" /> は上三角行列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                シューア分解を、具体的な行列で計算してみましょう。
            </p>


            <ContentBox type="example" title="Example 11.4-3 （シューア分解の計算）">
                <p><InlineMath math="A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}" /> の固有値は <InlineMath math="\pm i" /> であり、単位固有ベクトルは <InlineMath math="i" /> に対して <InlineMath math="\frac{1}{\sqrt{2}}(1,i)^T" />、<InlineMath math="-i" /> に対して <InlineMath math="\frac{1}{\sqrt{2}}(i,1)^T" /> である。これらを並べた <InlineMath math="U=\frac{1}{\sqrt{2}}\begin{pmatrix}1&i\\i&1\end{pmatrix}" /> はユニタリ行列で、<InlineMath math="AU" /> の列は <InlineMath math="\frac{1}{\sqrt{2}}(i,-1)^T=i\cdot\frac{1}{\sqrt{2}}(1,i)^T" /> と <InlineMath math="\frac{1}{\sqrt{2}}(1,-i)^T=-i\cdot\frac{1}{\sqrt{2}}(i,1)^T" /> であるから、<InlineMath math="U^*AU=\mathrm{diag}(i,-i)" /> となる。この場合は上三角行列が対角行列になっている。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規行列のスペクトル定理</h2>

            <p>
                Chapter 10 (§10.3) で予告したように、自己随伴（対称・エルミート）、歪自己随伴（交代・歪エルミート）、ユニタリ（直交）のすべての作用素を含む上位概念が<strong>「正規作用素（正規行列）」</strong>です。<br />
                正規行列（<InlineMath math="AA^* = A^*A" />）であれば、実対称行列と同様に、ユニタリ行列によって対角化可能であることが証明されます。これが線形代数学における真のスペクトル定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 11.4-1 （正規行列のユニタリ対角化可能性 / Spectral Theorem）">
                <p>
                    <InlineMath math="n \times n" /> の複素行列 <InlineMath math="A" /> について、以下の3つの条件は互いに<strong>同値（必要十分条件）</strong>である。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><InlineMath math="A" /> は<strong>ユニタリ対角化可能</strong>である。つまり、あるユニタリ行列 <InlineMath math="U" /> と対角行列 <InlineMath math="D" /> が存在して <InlineMath math="U^* A U = D" /> となる。</li>
                    <li><InlineMath math="A" /> の各固有値に対応する固有ベクトルを集めて構築した、<InlineMath math="\mathbb{C}^n" /> の<strong>正規直交基底</strong>が存在する。</li>
                    <li><InlineMath math="A" /> は<strong>正規行列</strong>である（すなわち <InlineMath math="AA^* = A^*A" /> を満たす）。</li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 11.4-1 は、シューアの補題から、上三角行列が正規ならば対角行列であることを導くことで示されます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>（1 と 2 の同値）<InlineMath math="U^*AU=D" /> は <InlineMath math="AU=UD" /> と同値である。<InlineMath math="U" /> の列を <InlineMath math="\boldsymbol{u}_i" />、<InlineMath math="D" /> の対角成分を <InlineMath math="\lambda_i" /> とすると、これは各列で <InlineMath math="A\boldsymbol{u}_i=\lambda_i\boldsymbol{u}_i" /> となることを意味する。また <InlineMath math="U" /> がユニタリであることは、列が正規直交基底をなすこと（Proposition 10.2-2）と同値である。</p>
                <p className="mt-2">（1 ならば 3）<InlineMath math="A=UDU^*" /> とすると <InlineMath math="A^*=UD^*U^*" /> であり、<InlineMath math="AA^*=UDD^*U^*" />、<InlineMath math="A^*A=UD^*DU^*" /> である。対角行列同士の積は可換であるから <InlineMath math="DD^*=D^*D" /> であり、<InlineMath math="AA^*=A^*A" /> を得る。</p>
                <p className="mt-2">（3 ならば 1）<InlineMath math="A" /> が正規であるとする。Lemma 11.4-1 により <InlineMath math="U^*AU=T" />（上三角行列）となるユニタリ行列 <InlineMath math="U" /> がある。<InlineMath math="TT^*=U^*AA^*U=U^*A^*AU=T^*T" /> であるから <InlineMath math="T" /> も正規である。<InlineMath math="T" /> の <InlineMath math="(1,1)" /> 成分を比べると、<InlineMath math="\displaystyle (TT^*)_{11}=\sum_j|t_{1j}|^2" />、<InlineMath math="(T^*T)_{11}=|t_{11}|^2" /> であるから <InlineMath math="t_{1j}=0" />（<InlineMath math="j>1" />）である。第 <InlineMath math="k" /> 行まで対角成分以外が零と分かっているとき、<InlineMath math="\displaystyle (T^*T)_{kk}=\sum_{i\leq k}|t_{ik}|^2=|t_{kk}|^2" />、<InlineMath math="\displaystyle (TT^*)_{kk}=\sum_{j\geq k}|t_{kj}|^2" /> から <InlineMath math="t_{kj}=0" />（<InlineMath math="j>k" />）を得る。よって <InlineMath math="T" /> は対角行列であり、<InlineMath math="A" /> はユニタリ対角化可能である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                正規行列を、具体的にユニタリ対角化してみましょう。
            </p>


            <ContentBox type="example" title="Example 11.4-4 （正規行列のユニタリ対角化）">
                <p><InlineMath math="A=\begin{pmatrix}1&1\\-1&1\end{pmatrix}" /> は <InlineMath math="AA^*=A^*A=2I" /> を満たす正規行列である。特性方程式 <InlineMath math="(t-1)^2+1=0" /> から固有値は <InlineMath math="1\pm i" /> であり、固有ベクトルは <InlineMath math="(1,i)^T" />（固有値 <InlineMath math="1+i" />）、<InlineMath math="(1,-i)^T" />（固有値 <InlineMath math="1-i" />）である。内積は <InlineMath math="1\cdot 1+i\cdot\overline{(-i)}=1+i\cdot i=0" /> で直交し、正規化した <InlineMath math="(1,\pm i)^T/\sqrt{2}" /> を並べた行列でユニタリ対角化できる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.4-5 （正規でない行列）">
                <p><InlineMath math="A=\begin{pmatrix}1&1\\0&1\end{pmatrix}" /> は <InlineMath math="AA^*\neq A^*A" /> であり正規でない。固有値 <InlineMath math="1" /> の固有空間は1次元しかないので、ユニタリ対角化はできない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                対角化の結果から、エルミート行列などの固有値の性質が直ちに従います。
            </p>


            <ContentBox type="corollary" title="Corollary 11.4-1 （固有値の性質）">
                <p>エルミート行列の固有値は実数、ユニタリ行列の固有値は絶対値 <InlineMath math="1" />、歪エルミート行列の固有値は純虚数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正規行列のユニタリ対角化から、固有値の性質を読み取ります。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>これらの行列は正規であるから（Proposition 10.3-1）、Theorem 11.4-1 により <InlineMath math="A=UDU^*" /> と書ける。<InlineMath math="A^*=A" /> なら <InlineMath math="D^*=D" /> から <InlineMath math="\overline{d_i}=d_i" />（実数）、<InlineMath math="A^*A=I" /> なら <InlineMath math="D^*D=I" /> から <InlineMath math="|d_i|^2=1" />、<InlineMath math="A^*=-A" /> なら <InlineMath math="D^*=-D" /> から <InlineMath math="\overline{d_i}=-d_i" />（純虚数）を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                固有値の絶対値を、具体例で確認しましょう。
            </p>


            <ContentBox type="example" title="Example 11.4-6 （固有値の絶対値）">
                <p>Example 11.4-2 のユニタリ行列 <InlineMath math="U" /> の固有値 <InlineMath math="\frac{1\pm i}{\sqrt{2}}" /> は、<InlineMath math="\left|\frac{1\pm i}{\sqrt{2}}\right|^2=\frac{1+1}{2}=1" /> であり、絶対値が <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの結果を、対角化可能性の観点からまとめて補足します。
            </p>



            <ContentBox type="remark" title="対角化可能性のまとめ">
                <p>
                    「結局、どんな行列が対角化できるの？」という問いに対する答えが、ここで完結します。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>一般の行列：</strong> 代数的重複度 = 幾何的重複度 の場合のみ、一般の正則行列 <InlineMath math="P" /> で対角化可能。</li>
                    <li><strong>正規行列（<InlineMath math="AA^* = A^*A" />）：</strong> 実数でも複素数でも、必ず<strong>ユニタリ行列 <InlineMath math="U" /></strong> で（直交する固有ベクトルを用いて）対角化可能。対角成分は複素数になることがある。
                        <ul className="list-disc pl-5 mt-1 text-sm text-slate-600 dark:text-slate-400">
                            <li><strong>特例1（エルミート行列 <InlineMath math="A^*=A" />）：</strong> ユニタリ対角化可能であり、かつ対角成分（固有値）は必ず実数になる。</li>
                            <li><strong>特例2（実対称行列 <InlineMath math="A^T=A" />）：</strong> 直交行列 <InlineMath math="Q" /> で対角化可能であり、かつ対角成分は必ず実数になる。（これまで扱ってきた場合である。）</li>
                        </ul>
                    </li>
                </ul>
            </ContentBox>



            <p className="leading-relaxed">
                この節では「エルミート行列と正規行列」を学びました。大切な点を次に整理します。続く §11.5 では「レイリー商とミニマックス原理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複素数に拡張した際、実対称行列に相当するのが<strong>エルミート行列</strong>（<InlineMath math="A^* = A" />）、直交行列に相当するのが<strong>ユニタリ行列</strong>（<InlineMath math="U^* U = I" />）である（Definition 11.4-1）。</li>
                    <li>行列 <InlineMath math="A" /> がユニタリ行列を用いて対角化可能であるための必要十分条件は、<InlineMath math="A" /> が<strong>正規行列（<InlineMath math="AA^* = A^*A" />）</strong>であることである（Theorem 11.4-1：スペクトル定理）。</li>
                    <li>エルミート行列や実対称行列は正規行列の特別な部分集合であるため、ユニタリ（直交）対角化が保証されており、その強力な性質はすべてこの「正規性」から導出される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
