import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function EigenvalueCalculationExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Theorem 5.2-1 により、固有値を見つけるためには特性方程式 <InlineMath math="\det(A - \lambda I) = 0" /> を解けばよいことがわかりました。
                ここでは具体的な行列を用いて、固有値と固有ベクトルを計算する手順を確認します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算例</h2>

            <ContentBox type="example" title="Example 5.3-1 （2次行列の固有値・固有ベクトルの計算）">
                <p>次の行列 <InlineMath math="A" /> の固有値と固有ベクトルを求める。</p>
                <BlockMath math="A = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix}" />

                <h3 className="text-lg font-bold mt-4 mb-2">Step 1: 特性方程式を解いて固有値を求める</h3>
                <p>まず、<InlineMath math="A - \lambda I" /> を計算する。</p>
                <BlockMath math="A - \lambda I = \begin{pmatrix} 4 - \lambda & 2 \\ 1 & 3 - \lambda \end{pmatrix}" />
                <p>この行列式を <InlineMath math="0" /> と置く（特性方程式）。</p>
                <BlockMath math="\det(A - \lambda I) = (4 - \lambda)(3 - \lambda) - 2 \cdot 1 = 0" />
                <BlockMath math="12 - 7\lambda + \lambda^2 - 2 = 0" />
                <BlockMath math="\lambda^2 - 7\lambda + 10 = 0" />
                <p>これを因数分解すると、</p>
                <BlockMath math="(\lambda - 2)(\lambda - 5) = 0" />
                <p>よって、固有値は <InlineMath math="\lambda = 2, 5" /> と求まる。</p>

                <h3 className="text-lg font-bold mt-4 mb-2">Step 2: 各固有値に対応する固有ベクトルを求める</h3>
                <p>それぞれの固有値について、<InlineMath math="(A - \lambda I)\boldsymbol{v} = \boldsymbol{0}" /> を解く。</p>

                <p className="font-bold">ケース1: <InlineMath math="\lambda = 2" /> の場合</p>
                <BlockMath math="\begin{pmatrix} 4 - 2 & 2 \\ 1 & 3 - 2 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}" />
                <BlockMath math="\begin{pmatrix} 2 & 2 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}" />
                <p>
                    この連立方程式から <InlineMath math="x + y = 0" />、つまり <InlineMath math="y = -x" /> を得る。定数 <InlineMath math="c_1 \neq 0" /> を用いて、
                </p>
                <BlockMath math="\boldsymbol{v}_1 = c_1 \begin{pmatrix} 1 \\ -1 \end{pmatrix}" />

                <p className="font-bold mt-4">ケース2: <InlineMath math="\lambda = 5" /> の場合</p>
                <BlockMath math="\begin{pmatrix} 4 - 5 & 2 \\ 1 & 3 - 5 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}" />
                <BlockMath math="\begin{pmatrix} -1 & 2 \\ 1 & -2 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}" />
                <p>
                    この連立方程式から <InlineMath math="-x + 2y = 0" />、つまり <InlineMath math="x = 2y" /> を得る。定数 <InlineMath math="c_2 \neq 0" /> を用いて、
                </p>
                <BlockMath math="\boldsymbol{v}_2 = c_2 \begin{pmatrix} 2 \\ 1 \end{pmatrix}" />
            </ContentBox>

            <p className="leading-relaxed">
                続いて、3次の行列でも同じ手順を実行してみます。
            </p>



            <ContentBox type="example" title="Example 5.3-2 （3次行列の固有値・固有ベクトルの計算）">
                <p>次の行列 <InlineMath math="B" /> の固有ベクトルと固有値を求める（少し複雑になる）。</p>
                <BlockMath math="B = \begin{pmatrix} 1 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{pmatrix}" />

                <h3 className="text-lg font-bold mt-4 mb-2">Step 1: 特性方程式を解いて固有値を求める</h3>
                <p>サラスの公式や余因子展開を用いて <InlineMath math="\det(B - \lambda I) = 0" /> を計算する。</p>
                <BlockMath math="\det \begin{pmatrix} 1 - \lambda & -1 & 0 \\ -1 & 2 - \lambda & -1 \\ 0 & -1 & 1 - \lambda \end{pmatrix} = 0" />
                <p>
                    第1行について余因子展開する。
                </p>
                <BlockMath math="\begin{aligned} (1 - \lambda)\det\begin{pmatrix} 2 - \lambda & -1 \\ -1 & 1 - \lambda \end{pmatrix} - (-1)\det\begin{pmatrix} -1 & -1 \\ 0 & 1 - \lambda \end{pmatrix} \\ = 0 \end{aligned}" />
                <BlockMath math="\begin{aligned} &(1-\lambda) \{ (2-\lambda)(1-\lambda) - 1 \} + 1 \cdot \{ -(1-\lambda) - 0 \} \\ &\quad = 0 \end{aligned}" />
                <BlockMath math="(1-\lambda) \{ \lambda^2 - 3\lambda + 1 \} - (1-\lambda) = 0" />
                <p>
                    共通因数 <InlineMath math="(1-\lambda)" /> で括る。
                </p>
                <BlockMath math="(1-\lambda) \{ (\lambda^2 - 3\lambda + 1) - 1 \} = 0" />
                <BlockMath math="(1-\lambda)(\lambda^2 - 3\lambda) = 0" />
                <BlockMath math="-\lambda(1-\lambda)(\lambda - 3) = 0" />
                <p>
                    よって、固有値は <InlineMath math="\lambda = 0, 1, 3" /> の3つである。
                </p>

                <h3 className="text-lg font-bold mt-4 mb-2">Step 2: 固有ベクトルを求める</h3>
                <p className="font-bold"><InlineMath math="\lambda = 0" /> の場合</p>
                <p><InlineMath math="B\boldsymbol{v} = \boldsymbol{0}" /> を解く。<InlineMath math="x - y = 0, \, -x + 2y - z = 0, \, -y + z = 0" /> より <InlineMath math="x = y = z" /> となるので、</p>
                <BlockMath math="\boldsymbol{v}_1 = c_1 \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}" />

                <p className="font-bold mt-4"><InlineMath math="\lambda = 1" /> の場合</p>
                <p><InlineMath math="(B - I)\boldsymbol{v} = \boldsymbol{0}" /> を解く。<InlineMath math="-y = 0, \, -x + y - z = 0, \, -y = 0" /> より <InlineMath math="y = 0, x = -z" /> となるので、</p>
                <BlockMath math="\boldsymbol{v}_2 = c_2 \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix}" />

                <p className="font-bold mt-4"><InlineMath math="\lambda = 3" /> の場合</p>
                <p><InlineMath math="(B - 3I)\boldsymbol{v} = \boldsymbol{0}" /> を解く。<InlineMath math="-2x - y = 0, \, -x - y - z = 0, \, -y - 2z = 0" /> より <InlineMath math="y = -2x, z = x" /> となるので、</p>
                <BlockMath math="\boldsymbol{v}_3 = c_3 \begin{pmatrix} 1 \\ -2 \\ 1 \end{pmatrix}" />
            </ContentBox>



            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">固有値の和と積、三角行列</h2>

            <ContentBox type="proposition" title="Proposition 5.3-1 （固有値とトレース・行列式）">
                <p>複素数の範囲で重複度を込めた <InlineMath math="A" /> の固有値を <InlineMath math="\lambda_1,\dots,\lambda_n" /> とすると、<InlineMath math="\displaystyle \sum_{i=1}^n\lambda_i=\mathrm{tr}\,A" />、</p>
                <BlockMath math="\prod_{i=1}^n\lambda_i=\det A" />
                <p>が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 5.3-1 は、固有値の和と積が、それぞれトレースと行列式に一致することを述べています。特性多項式の根と係数の関係から導きます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>特性多項式は固有値を根にもつ <InlineMath math="n" /> 次のモニック多項式であるから、<InlineMath math="\displaystyle \Phi_A(t)=\prod_{i=1}^n(t-\lambda_i)=t^n-\left(\sum\lambda_i\right)t^{n-1}+\cdots+(-1)^n\prod\lambda_i" /> と因数分解される。これを Proposition 5.2-1 の <InlineMath math="\Phi_A(t)=t^n-(\mathrm{tr}\,A)t^{n-1}+\cdots+(-1)^n\det A" /> と比較すると、<InlineMath math="t^{n-1}" /> の係数から <InlineMath math="\sum\lambda_i=\mathrm{tr}\,A" />、定数項から <InlineMath math="\prod\lambda_i=\det A" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                固有値の和と積を、Example 5.3-1 の行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 5.3-3 （固有値の和と積の確認）">
                <p>Example 5.3-1 の <InlineMath math="A=\begin{pmatrix}4&2\\1&3\end{pmatrix}" /> では、固有値 <InlineMath math="2,5" /> について <InlineMath math="2+5=7=\mathrm{tr}\,A" />、<InlineMath math="2\cdot 5=10=\det A" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                三角行列では、固有値の計算の手間が大きく省けます。
            </p>


            <ContentBox type="proposition" title="Proposition 5.3-2 （三角行列の固有値）">
                <p>三角行列の固有値は対角成分である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                特性多項式が対角成分の積に因数分解されることを示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>上三角行列 <InlineMath math="A" /> に対し <InlineMath math="tI-A" /> も上三角行列であり、三角行列の行列式は対角成分の積であるから <InlineMath math="\displaystyle \Phi_A(t)=\prod_{i=1}^n(t-a_{ii})" /> となる。したがって根は <InlineMath math="a_{11},\dots,a_{nn}" /> である。下三角行列も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な三角行列で確かめます。
            </p>


            <ContentBox type="example" title="Example 5.3-4 （三角行列の固有値）">
                <p><InlineMath math="A=\begin{pmatrix}2&1&4\\0&3&5\\0&0&-1\end{pmatrix}" /> は上三角行列であるから、固有値は対角成分 <InlineMath math="2,\,3,\,-1" /> である。確認として <InlineMath math="\mathrm{tr}\,A=2+3-1=4" /> は固有値の和に等しく、<InlineMath math="\det A=2\cdot 3\cdot(-1)=-6" /> は固有値の積に等しい。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複素固有値</h2>

            <p>
                実行列であっても、特性方程式が実数の根を持たない場合（虚数解を持つ場合）があります。<br />
                幾何学的にはこれは「純粋な回転」など、どの実ベクトルの方向も変えてしまう変換で発生します。この場合、行列を複素数の世界（<InlineMath math="\mathbb{C}^n" />）で考えることで、<strong>複素固有値</strong>と<strong>複素固有ベクトル</strong>を得ます。
            </p>

            <ContentBox type="example" title="Example 5.3-5 （90度回転の行列と複素固有値）">
                <p>
                    平面を原点周りに90度（<InlineMath math="\pi/2" />）回転させる行列 <InlineMath math="R" /> を考える。
                </p>
                <BlockMath math="R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />
                <p>
                    この行列の特性方程式は次のようになる。
                </p>
                <BlockMath math="\det \begin{pmatrix} -\lambda & -1 \\ 1 & -\lambda \end{pmatrix} = (-\lambda)(-\lambda) - (-1)(1) = \lambda^2 + 1 = 0" />
                <p>
                    この方程式の解は <InlineMath math="\lambda = \pm i" />（<InlineMath math="i" /> は虚数単位）である。したがって実数の固有値は存在しない。<br />
                    これに対応する複素固有ベクトルを計算すると次のようになる。
                </p>
                <p className="font-bold mt-4"><InlineMath math="\lambda = i" /> の場合</p>
                <BlockMath math="\begin{aligned} \begin{pmatrix} -i & -1 \\ 1 & -i \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} &\Rightarrow \  x - iy = 0 \\ &\Rightarrow \ x = iy \end{aligned}" />
                <BlockMath math="\boldsymbol{v}_1 = c_1 \begin{pmatrix} i \\ 1 \end{pmatrix}" />

                <p className="font-bold mt-4"><InlineMath math="\lambda = -i" /> の場合</p>
                <BlockMath math="\begin{aligned} \begin{pmatrix} i & -1 \\ 1 & i \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} &\Rightarrow \ x + iy = 0 \\ &\Rightarrow \ x = -iy \end{aligned}" />
                <BlockMath math="\boldsymbol{v}_2 = c_2 \begin{pmatrix} -i \\ 1 \end{pmatrix}" />
                <p className="mt-2 text-sm text-slate-500">
                    このように、実行列の複素固有値と複素固有ベクトルは必ず「共役複素数」のペアで現れる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                複素固有値が現れる場合には、実ベクトルの範囲だけでは固有ベクトルが見つからないことがあります。この点を補足しておきます。
            </p>


            <ContentBox type="remark" title="実行列の複素固有値">
                <p>実行列でも、固有値が実数でない複素数になることがあります。そのような固有値に対しては、実数を成分とする固有ベクトルは存在しません。これは、平面の回転（<InlineMath math="0^\circ" /> と <InlineMath math="180^\circ" /> の回転を除く）が、平面上のどの方向も保たないことに対応しています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「固有値の計算例」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「固有空間と重複度」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>特性方程式 <InlineMath math="\det(A - \lambda I) = 0" /> を解くことで固有値が求まり、得られた各固有値 <InlineMath math="\lambda" /> につき連立方程式 <InlineMath math="(A - \lambda I)\boldsymbol{v} = \boldsymbol{0}" /> を解いて固有ベクトルを求める手順を確認した（Example 5.3-1, 5.3-2）。</li>
                    <li>純粋な回転行列など、実ベクトル上で「向きを変えない」方向を持たない行列の場合、固有値は特性方程式の虚数解として<strong>複素数</strong>の形で現れる（Example 5.3-5）。</li>
                    <li>実行列の複素固有値・固有ベクトルは必ず共役のペアとして存在する。</li>
                    <li>固有値の和はトレースに、積は行列式に等しく、三角行列の固有値は対角成分である（Proposition 5.3-1, 5.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
