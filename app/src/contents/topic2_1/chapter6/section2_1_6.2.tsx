import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function DiagonalizationProcedureAndApplication() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、どのような行列が対角化できるかの条件を学びました。<br />
                ここでは、与えられた行列を実際に対角化する具体的な手順と、それがもたらす強力な応用のひとつ（行列のべき乗の計算）について見ていきます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対角化の手順と計算例</h2>

            <ContentBox type="remark" title="対角化の具体的な計算手順">
                <p>
                    <InlineMath math="n \times n" /> 正方行列 <InlineMath math="A" /> を対角化するためには、以下のステップを踏みます。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-3">
                    <li>
                        <strong>固有値を求める：</strong><br />
                        特性方程式 <InlineMath math="\det(A - \lambda I) = 0" /> を解いて、固有値 <InlineMath math="\lambda_1, \lambda_2, \dots, \lambda_n" /> をすべて求めます（重解があれば重複して数えます）。
                    </li>
                    <li>
                        <strong>固有ベクトルを求める：</strong><br />
                        各固有値 <InlineMath math="\lambda_i" /> について、連立方程式 <InlineMath math="(A - \lambda_i I)\boldsymbol{v} = \boldsymbol{0}" /> を解き、線形独立な固有ベクトル <InlineMath math="\boldsymbol{p}_1, \boldsymbol{p}_2, \dots, \boldsymbol{p}_n" /> を基底として選び出します。<br />
                        （もし <InlineMath math="n" /> 本の独立なベクトルが取れなければ、その時点で対角化は「不可能」と結論づけられます。）
                    </li>
                    <li>
                        <strong>変換行列 <InlineMath math="P" /> を作る：</strong><br />
                        見つけた <InlineMath math="n" /> 本の固有ベクトルを列ベクトルとして並べて、行列 <InlineMath math="P = (\boldsymbol{p}_1, \boldsymbol{p}_2, \dots, \boldsymbol{p}_n)" /> を作ります。
                    </li>
                    <li>
                        <strong>結果を確認する（対角行列 <InlineMath math="D" />）：</strong><br />
                        この <InlineMath math="P" /> を用いて <InlineMath math="P^{-1}AP" /> を計算すると、対角線上に対応する固有値が並んだ対角行列 <InlineMath math="D" /> になります。
                        <BlockMath math="P^{-1} A P = D = \begin{pmatrix} \lambda_1 & & \huge{0} \\ & \ddots & \\ \huge{0} & & \lambda_n \end{pmatrix}" />
                    </li>
                </ol>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>対角化の可換図式。座標を <InlineMath math="P^{-1}" /> で変換すると、<InlineMath math="A" /> の作用が対角行列 <InlineMath math="D" /> の作用になる。</>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">
                手順を、具体的な行列で実行してみましょう。
            </p>



            <ContentBox type="example" title="Example 6.2-1 （対角化の具体例）">
                <p>次の行列 <InlineMath math="A" /> を対角化する。</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 3 \\ 2 & 2 \end{pmatrix}" />

                <h3 className="text-lg font-bold mt-4 mb-2">Step 1: 固有値</h3>
                <BlockMath math="\begin{aligned}
                                    \det(A - \lambda I) &= \det\begin{pmatrix} 1-\lambda & 3 \\ 2 & 2-\lambda \end{pmatrix} \\
                                    &= (1-\lambda)(2-\lambda) - 6 \\
                                    &= \lambda^2 - 3\lambda - 4 = 0
                                \end{aligned}" />
                <BlockMath math="(\lambda - 4)(\lambda + 1) = 0" />
                <p>より、固有値は <InlineMath math="\lambda_1 = 4" /> と <InlineMath math="\lambda_2 = -1" /> である。（相異なる2つの固有値なので、対角化できることが保証されている。）</p>

                <h3 className="text-lg font-bold mt-4 mb-2">Step 2: 固有ベクトル</h3>
                <p className="font-bold"><InlineMath math="\lambda_1 = 4" /> のとき</p>
                <BlockMath math="\begin{pmatrix} 1-4 & 3 \\ 2 & 2-4 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} -3 & 3 \\ 2 & -2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}" />
                <p>ここから <InlineMath math="-3x + 3y = 0 \Rightarrow x = y" />。固有ベクトルとして <InlineMath math="\boldsymbol{p}_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}" /> を選ぶ。</p>

                <p className="font-bold mt-4"><InlineMath math="\lambda_2 = -1" /> のとき</p>
                <BlockMath math="\begin{pmatrix} 1-(-1) & 3 \\ 2 & 2-(-1) \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 2 & 3 \\ 2 & 3 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}" />
                <p>ここから <InlineMath math="2x + 3y = 0" />。固有ベクトルとして <InlineMath math="\boldsymbol{p}_2 = \begin{pmatrix} -3 \\ 2 \end{pmatrix}" /> を選ぶ。</p>

                <h3 className="text-lg font-bold mt-4 mb-2">Step 3: 変換行列 P と対角化</h3>
                <p>求めたベクトルを横に並べて <InlineMath math="P" /> を作る。</p>
                <BlockMath math="P = \begin{pmatrix} 1 & -3 \\ 1 & 2 \end{pmatrix}" />
                <p>この <InlineMath math="P" /> は逆行列を持つ（<InlineMath math="\det P = 2 - (-3) = 5 \neq 0" />）。<br />計算すると、<InlineMath math="P^{-1} A P" /> は対角線上に固有値 <InlineMath math="4" /> と <InlineMath math="-1" /> が並ぶ対角行列になる。</p>
                <BlockMath math="P^{-1} A P = \begin{pmatrix} 4 & 0 \\ 0 & -1 \end{pmatrix}" />
                <p className="text-sm text-slate-500 mt-2">
                    ※ <InlineMath math="P" /> の列ベクトルの順番を逆にすると、対角行列の固有値の順番も逆になる。対応関係が合っていればどちらでも正解である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 （3次行列の対角化）">
                <p><InlineMath math="A=\begin{pmatrix}1&1&0\\0&2&1\\0&0&3\end{pmatrix}" /> の固有値は対角成分 <InlineMath math="1,2,3" /> であり、固有ベクトルは <InlineMath math="(1,0,0)^T" />、<InlineMath math="(1,1,0)^T" />、<InlineMath math="(1,2,2)^T" /> である。これらを並べて <InlineMath math="P=\begin{pmatrix}1&1&1\\0&1&2\\0&0&2\end{pmatrix}" /> とすると、<InlineMath math="AP" /> の各列は <InlineMath math="(1,0,0)^T" />、<InlineMath math="(2,2,0)^T" />、<InlineMath math="(3,6,6)^T" /> であり、これは <InlineMath math="P\,\mathrm{diag}(1,2,3)" /> の各列 <InlineMath math="1\cdot(1,0,0)^T" />、<InlineMath math="2\cdot(1,1,0)^T" />、<InlineMath math="3\cdot(1,2,2)^T" /> に一致する。<InlineMath math="P" /> は上三角で対角成分が <InlineMath math="1,1,2" /> であるから <InlineMath math="\det P=2\neq 0" /> であり、<InlineMath math="P^{-1}AP=\mathrm{diag}(1,2,3)" /> となる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列のべき乗への応用</h2>

            <p>
                対角化がもたらす最大の恩恵の一つが、「行列のべき乗（<InlineMath math="A^n" />）」を少ない計算量で求められることです。<br />
                行列を何百乗もする計算（マルコフ過程や力学系の時間発展などで頻繁に登場します）は通常膨大な計算量になりますが、対角化を利用すれば固有値のべき乗の計算に帰着します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 （対角化を用いた行列のべき乗）">
                <p>
                    行列 <InlineMath math="A" /> が正則行列 <InlineMath math="P" /> によって対角化され、<InlineMath math="P^{-1} A P = D" /> であるとする。<br />
                    このとき、任意の自然数 <InlineMath math="k" /> に対して <InlineMath math="A" /> の <InlineMath math="k" /> 乗は以下のように計算できる。
                </p>
                <BlockMath math="A^k = P D^k P^{-1}" />
                <p>
                    ここで <InlineMath math="D^k" /> は対角行列のべき乗であり、単に各対角成分（固有値）を <InlineMath math="k" /> 乗するだけでよい。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                べき乗が簡単になる理由は、対角行列の <InlineMath math="k" /> 乗が対角成分の <InlineMath math="k" /> 乗を並べるだけで得られる点にあります。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="P^{-1} A P = D" /> の両辺の左から <InlineMath math="P" />、右から <InlineMath math="P^{-1}" /> を掛けると、
                </p>
                <BlockMath math="A = P D P^{-1}" />
                <p>
                    となる。これを用いて <InlineMath math="A" /> の2乗を計算してみる。
                </p>
                <BlockMath math="A^2 = (P D P^{-1}) (P D P^{-1})" />
                <p>
                    行列の積の結合法則より、真ん中の <InlineMath math="P^{-1}" /> と <InlineMath math="P" /> が隣り合って打ち消し合う（<InlineMath math="P^{-1}P = I" />）。
                </p>
                <BlockMath math="A^2 = P D (P^{-1} P) D P^{-1} = P D I D P^{-1} = P D^2 P^{-1}" />
                <p>
                    同様の操作を <InlineMath math="k" /> 回繰り返すと、間の <InlineMath math="P^{-1}P" /> がすべて消滅し、最終的に
                </p>
                <BlockMath math="A^k = \underbrace{(P D P^{-1})(P D P^{-1})\cdots(P D P^{-1})}_{k \text{回}} = P D^k P^{-1}" />
                <p>
                    となる。<br />
                    さらに対角行列の積の性質から、
                </p>
                <BlockMath math="D^k = \begin{pmatrix} \lambda_1 & & 0 \\ & \ddots & \\ 0 & & \lambda_n \end{pmatrix}^k = \begin{pmatrix} \lambda_1^k & & 0 \\ & \ddots & \\ 0 & & \lambda_n^k \end{pmatrix}" />
                <p>
                    となるため、 <InlineMath math="n" /> 個の数のべき乗を計算する問題に帰着される。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                べき乗の公式を、実際の行列で使ってみましょう。
            </p>


            <ContentBox type="example" title="Example 6.2-3 （行列のべき乗の計算）">
                <p>Example 6.2-1 の <InlineMath math="A" /> では <InlineMath math="P=\begin{pmatrix}1&-3\\1&2\end{pmatrix}" />、<InlineMath math="P^{-1}=\frac{1}{5}\begin{pmatrix}2&3\\-1&1\end{pmatrix}" />、<InlineMath math="D=\mathrm{diag}(4,-1)" /> である。<InlineMath math="A^n=PD^nP^{-1}" /> を計算すると、<InlineMath math="D^nP^{-1}=\frac{1}{5}\begin{pmatrix}2\cdot 4^n&3\cdot 4^n\\-(-1)^n&(-1)^n\end{pmatrix}" /> であり、<InlineMath math="A^n=\frac{1}{5}\begin{pmatrix}2\cdot 4^n+3(-1)^n&3\cdot 4^n-3(-1)^n\\2\cdot 4^n-2(-1)^n&3\cdot 4^n+2(-1)^n\end{pmatrix}" /> となる。確認として <InlineMath math="n=1" /> では <InlineMath math="\frac{1}{5}\begin{pmatrix}5&15\\10&10\end{pmatrix}=A" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-4 （フィボナッチ数列）">
                <p>フィボナッチ数列 <InlineMath math="F_0=0" />、<InlineMath math="F_1=1" />、<InlineMath math="F_{n+2}=F_{n+1}+F_n" /> に対し、<InlineMath math="\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=M^n\begin{pmatrix}1\\0\end{pmatrix}" />（<InlineMath math="M=\begin{pmatrix}1&1\\1&0\end{pmatrix}" />）が成り立つ。<InlineMath math="M" /> の特性方程式 <InlineMath math="t^2-t-1=0" /> から固有値は <InlineMath math="\varphi=\frac{1+\sqrt{5}}{2}" />、<InlineMath math="\psi=\frac{1-\sqrt{5}}{2}" /> で、固有ベクトルは <InlineMath math="(\varphi,1)^T" />、<InlineMath math="(\psi,1)^T" /> である。<InlineMath math="(1,0)^T=\frac{1}{\sqrt{5}}\left((\varphi,1)^T-(\psi,1)^T\right)" /> と分解できるので、<InlineMath math="M^n(1,0)^T=\frac{1}{\sqrt{5}}\left(\varphi^n(\varphi,1)^T-\psi^n(\psi,1)^T\right)" /> となり、第2成分から <InlineMath math="F_n=\frac{1}{\sqrt{5}}(\varphi^n-\psi^n)" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、行列のべき乗が現れる場面を補足します。
            </p>


            <ContentBox type="remark" title="行列のべき乗の応用">
                <p>行列のべき乗は、漸化式の一般項を求める計算に使えます。例えば、フィボナッチ数列のような三項間の線形な漸化式 <InlineMath math="a_{n+2} = pa_{n+1} + qa_n" /> は、2次の正方行列のべき乗で書き直せます。また、微分方程式で使う行列指数関数の計算も、行列のべき乗が基礎になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「対角化の手順と応用」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「同時対角化」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対角化の手順は、(1)特性方程式を解く、(2)固有ベクトルを求める、(3)それらを並べて <InlineMath math="P" /> を作る、というプロセスの集大成である。</li>
                    <li>対角化 <InlineMath math="A = P D P^{-1}" /> を用いることで、複雑な行列計算 <InlineMath math="A^k" /> を、対角成分を <InlineMath math="k" /> 乗するだけの計算 <InlineMath math="P D^k P^{-1}" /> に置き換えることができる（Proposition 6.2-1）。</li>
                    <li>フィボナッチ数列の一般項のように、漸化式は行列のべき乗に帰着して解ける（Example 6.2-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
