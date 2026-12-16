import React from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function TypesOfAdjointOperators() {
    return (
        <React.Fragment>
            <div className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
                <p>
                    前節で随伴作用素 <InlineMath math="T^*" /> を定義したことで、「元の変換 <InlineMath math="T" />」と「その随伴 <InlineMath math="T^*" />」の間の関係性によって、作用素をいくつかの特別なクラスに分類することができます。<br />
                    ここでは量子力学や微分方程式などの応用分野で極めて重要な3つのクラスを定義します。
                </p>

                <hr className="my-8 border-slate-200 dark:border-slate-700" />

                <h2 className="text-2xl font-bold mt-8 mb-6">各種作用素の定義と例</h2>

                <p className="leading-relaxed">
                    随伴作用素 <InlineMath math="T^*" /> が定まったので、<InlineMath math="T" /> と <InlineMath math="T^*" /> の関係によって作用素を分類してみましょう。特に、<InlineMath math="T^*" /> が <InlineMath math="T" /> 自身、<InlineMath math="-T" />、<InlineMath math="T^{-1}" /> のいずれかに一致する3つの場合が重要です。
                </p>

                <ContentBox type="definition" title="Definition 10.2-1 （自己随伴・歪自己随伴・ユニタリ作用素）">
                    <p>
                        内積空間 <InlineMath math="V" /> 上の線形変換（作用素） <InlineMath math="T" /> に対して、以下のように定義する。
                    </p>
                    <ol className="list-decimal pl-5 mt-2 space-y-4">
                        <li>
                            <b>自己随伴作用素（Self-adjoint Operator）：</b><br />
                            <InlineMath math="T" /> と <InlineMath math="T^*" /> が完全に一致する作用素。<br />
                            <BlockMath math="T^* = T" />
                            すなわち、任意の <InlineMath math="\boldsymbol{x}, \boldsymbol{y}" /> において <InlineMath math="\langle T\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, T\boldsymbol{y} \rangle" /> が成り立つ。<br />
                            <span className="text-sm text-slate-500">※（複素空間上の自己随伴作用素は、物理学等の文脈で「エルミート作用素 / Hermitian Operator」とも呼ばれる。）</span>
                        </li>
                        <li>
                            <b>歪自己随伴作用素（Skew-adjoint Operator）：</b><br />
                            随伴をとると符号が反転する作用素。<br />
                            <BlockMath math="T^* = -T" />
                            すなわち、任意の <InlineMath math="\boldsymbol{x}, \boldsymbol{y}" /> において <InlineMath math="\langle T\boldsymbol{x}, \boldsymbol{y} \rangle = -\langle \boldsymbol{x}, T\boldsymbol{y} \rangle" /> が成り立つ。<br />
                            <span className="text-sm text-slate-500">※（複素空間上では「歪エルミート作用素 / Skew-Hermitian Operator」とも呼ばれる。）</span>
                        </li>
                        <li>
                            <b>ユニタリ作用素（Unitary Operator・直交作用素 / Orthogonal Operator）：</b><br />
                            随伴が元の作用素の<b>逆変換</b>と一致する作用素。<br />
                            <BlockMath math="T^* T = T T^* = I \quad \iff \quad T^* = T^{-1}" />
                            すなわち、任意の <InlineMath math="\boldsymbol{x}, \boldsymbol{y}" /> において <InlineMath math="\langle T\boldsymbol{x}, T\boldsymbol{y} \rangle = \langle \boldsymbol{x}, \boldsymbol{y} \rangle" /> が成り立ち、変換によって<b>内積（長さや角度）を一切変えない（等長変換である）</b>という特徴を持つ。<br />
                            <span className="text-sm text-slate-500">※（実空間の文脈では「直交作用素」、複素空間の文脈では「ユニタリ作用素」と呼び分けるのが一般的である。）</span>
                        </li>
                    </ol>
                </ContentBox>

            <ContentBox type="example" title="Example 10.2-1 （自己随伴行列）">
                <p><InlineMath math="A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}" /> の共役転置は、転置 <InlineMath math="\begin{pmatrix}2&1+i\\1-i&3\end{pmatrix}" /> の各成分の複素共役をとった <InlineMath math="\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}" /> であり、<InlineMath math="A^*=A" /> を満たす。これはエルミート行列で、対角成分が実数である。実行列の場合は対称行列に対応する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.2-2 （歪自己随伴行列）">
                <p><InlineMath math="B=\begin{pmatrix}i&1\\-1&2i\end{pmatrix}" /> の転置は <InlineMath math="\begin{pmatrix}i&-1\\1&2i\end{pmatrix}" /> であり、複素共役をとると <InlineMath math="B^*=\begin{pmatrix}-i&-1\\1&-2i\end{pmatrix}=-B" /> となる。実行列の場合は交代行列に対応する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.2-3 （ユニタリ行列）">
                <p><InlineMath math="U=\frac{1}{\sqrt{2}}\begin{pmatrix}1&i\\i&1\end{pmatrix}" /> では <InlineMath math="U^*=\frac{1}{\sqrt{2}}\begin{pmatrix}1&-i\\-i&1\end{pmatrix}" /> であり、<InlineMath math="U^*U=\frac{1}{2}\begin{pmatrix}1+(-i)(i)&i-i\\-i+i&(-i)(i)+1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}" /> である。実行列の場合は直交行列に対応する。</p>
            </ContentBox>


                <hr className="my-8 border-slate-200 dark:border-slate-700" />

                <h2 className="text-2xl font-bold mt-8 mb-6">ユニタリ作用素の性質</h2>

            <ContentBox type="proposition" title="Proposition 10.2-1 （ユニタリ作用素の同値条件）">
                <p><InlineMath math="T" /> がユニタリであることは、すべての <InlineMath math="\boldsymbol{x},\boldsymbol{y}" /> で <InlineMath math="\langle T\boldsymbol{x},T\boldsymbol{y}\rangle=\langle\boldsymbol{x},\boldsymbol{y}\rangle" /> が成り立つことと同値であり、またすべての <InlineMath math="\boldsymbol{x}" /> で <InlineMath math="\|T\boldsymbol{x}\|=\|\boldsymbol{x}\|" /> が成り立つこととも同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ユニタリ作用素は、内積を保つ作用素として特徴づけられます。同値な条件を、順に示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> がユニタリなら <InlineMath math="\langle T\boldsymbol{x},T\boldsymbol{y}\rangle=\langle\boldsymbol{x},T^*T\boldsymbol{y}\rangle=\langle\boldsymbol{x},\boldsymbol{y}\rangle" /> である。これで <InlineMath math="\boldsymbol{y}=\boldsymbol{x}" /> とすればノルム保存を得る。逆にノルムが保存されるとき、実内積では <InlineMath math="\langle\boldsymbol{x},\boldsymbol{y}\rangle=\frac{1}{4}\left(\|\boldsymbol{x}+\boldsymbol{y}\|^2-\|\boldsymbol{x}-\boldsymbol{y}\|^2\right)" />（複素内積では分極恒等式 <InlineMath math="\displaystyle 4\langle\boldsymbol{x},\boldsymbol{y}\rangle=\sum_{k=0}^{3}i^{k}\|\boldsymbol{x}+i^{k}\boldsymbol{y}\|^{2}" /> による）から内積も保存される。内積が保存されるとき <InlineMath math="\langle\boldsymbol{x},T^*T\boldsymbol{y}-\boldsymbol{y}\rangle=0" /> がすべての <InlineMath math="\boldsymbol{x}" /> で成り立ち、<InlineMath math="\boldsymbol{x}=T^*T\boldsymbol{y}-\boldsymbol{y}" /> として <InlineMath math="T^*T\boldsymbol{y}=\boldsymbol{y}" /> を得る。よって <InlineMath math="T^*T=I" /> である。有限次元では <InlineMath math="T" /> が単射であるから全単射であり、<InlineMath math="T^*=T^{-1}" /> すなわち <InlineMath math="TT^*=I" /> も成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                回転がノルムを保つことを、具体的な計算で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 10.2-4 （回転によるノルムの保存）">
                <p><InlineMath math="R_{\pi/2}=\begin{pmatrix}0&-1\\1&0\end{pmatrix}" /> により <InlineMath math="(1,2)^T\mapsto(-2,1)^T" /> であり、<InlineMath math="\|(-2,1)\|=\sqrt{5}=\|(1,2)\|" /> となってノルムが保存される。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ユニタリ行列は、列ベクトルの組の性質としても特徴づけられます。
            </p>


            <ContentBox type="proposition" title="Proposition 10.2-2 （ユニタリ行列と正規直交基底）">
                <p>正方行列 <InlineMath math="U" /> がユニタリであることは、<InlineMath math="U" /> の列ベクトルが <InlineMath math="\mathbb{C}^n" /> の正規直交基底をなすことと同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="U^*U=I" /> を列ごとに読み解いて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> の第 <InlineMath math="j" /> 列を <InlineMath math="\boldsymbol{u}_j" /> とすると、<InlineMath math="U^*U" /> の <InlineMath math="(i,j)" /> 成分は <InlineMath math="\displaystyle \sum_k\overline{U_{ki}}U_{kj}=\langle\boldsymbol{u}_j,\boldsymbol{u}_i\rangle" /> に等しい。したがって <InlineMath math="U^*U=I" /> は <InlineMath math="\langle\boldsymbol{u}_j,\boldsymbol{u}_i\rangle=\delta_{ij}" /> と同値であり、<InlineMath math="n" /> 個の正規直交系は基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的なユニタリ行列で、列が正規直交基底をなすことを確認しましょう。
            </p>


            <ContentBox type="example" title="Example 10.2-5 （列ベクトルの確認）">
                <p>Example 10.2-3 の <InlineMath math="U" /> の列 <InlineMath math="\boldsymbol{u}_1=\frac{1}{\sqrt{2}}(1,i)^T" />、<InlineMath math="\boldsymbol{u}_2=\frac{1}{\sqrt{2}}(i,1)^T" /> について、<InlineMath math="\langle\boldsymbol{u}_1,\boldsymbol{u}_1\rangle=\frac{1}{2}(1+i\overline{i})=1" />、<InlineMath math="\langle\boldsymbol{u}_2,\boldsymbol{u}_2\rangle=\frac{1}{2}(i\overline{i}+1)=1" />、<InlineMath math="\langle\boldsymbol{u}_1,\boldsymbol{u}_2\rangle=\frac{1}{2}(1\cdot\overline{i}+i\cdot 1)=\frac{1}{2}(-i+i)=0" /> である。正規直交基底をなす。</p>
            </ContentBox>

                <p className="leading-relaxed">
                    ここまでの作用素の分類を、前章で扱った射影作用素の特徴づけと見比べておきます。
                </p>


                <ContentBox type="remark" title="直交射影との再会">
                    <p>
                        Chapter 8 の §8.5 で証明した「直交射影作用素の特徴づけ（<InlineMath math="P^2 = P" /> かつ <InlineMath math="\langle P\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, P\boldsymbol{y} \rangle" />）」を思い出してください。<br />
                        後者の条件はまさに「<InlineMath math="P = P^*" />」を意味しています。<br />
                        したがって、新しい言葉を使うと「（部分空間への）直交射影作用素とは、べき等（<InlineMath math="P^2=P" />）な<strong>自己随伴作用素</strong>のことである」と極めてシンプルに言い直すことができるのです。
                    </p>
                </ContentBox>



                <p className="leading-relaxed">
                    ここまでで、この節では「自己随伴・歪自己随伴・ユニタリ作用素」について見てきました。最後に、要点をまとめておきます。次の §10.3 では「正規作用素とスペクトル定理への橋渡し」を扱います。
                </p>

                {/* まとめ */}
                <ContentBox type="note" title="§10.2 のまとめ">
                    <ul className="list-disc list-inside space-y-1">
                        <li>作用素は、自分自身とその随伴作用素との関係によって分類される（Definition 10.2-1）。</li>
                        <li><InlineMath math="T^* = T" /> となる<strong>自己随伴作用素</strong>は、行列でいう<strong>対称行列・エルミート行列</strong>に対応する。</li>
                        <li><InlineMath math="T^* = -T" /> となる<strong>歪自己随伴作用素</strong>は、行列でいう<strong>交代行列・歪エルミート行列</strong>に対応する。</li>
                        <li><InlineMath math="T^* = T^{-1}" /> となる<strong>ユニタリ作用素</strong>（内積を変えない変換）は、行列でいう<strong>直交行列・ユニタリ行列</strong>に対応する。</li>
                    </ul>
                </ContentBox>
            </div>
        </React.Fragment>
    );
}
