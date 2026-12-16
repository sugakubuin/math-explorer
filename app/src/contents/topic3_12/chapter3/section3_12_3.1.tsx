import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConicStandardFormsAndClassification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                楕円・放物線・双曲線は、古代ギリシャ以来、円錐曲線として研究されてきました。座標を導入すると、これらは 2 変数の 2 次方程式の解集合として統一的に扱えます。この節では、線形代数学の二次形式の対角化（2-1 線形代数学II の Theorem 12.3-1）とシルベスターの慣性法則（2-1 線形代数学II の Theorem 12.4-1）を使って、平面の 2 次曲線を合同変換によって標準形に直し、判別式で分類します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次曲線と行列表示</h2>

            <p className="leading-relaxed">
                一般の 2 次方程式は 2 次の項、1 次の項、定数項からなります。2 次の項は 2-1 線形代数学II の Definition 12.1-1 の二次形式であり、1 次の項と定数項も合わせると、<InlineMath math="3 \times 3" /> の対称行列で表せます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (二次曲線)">
                <p><InlineMath math="a, b, c" /> が同時には <InlineMath math="0" /> でない実数 <InlineMath math="a, b, c, d, e, f" /> に対し、方程式</p>
                <BlockMath math="ax^2 + 2bxy + cy^2 + 2dx + 2ey + f = 0" />
                <p>の、<InlineMath math="\mathbb{R}^2" /> における解集合を<b>二次曲線（conic）</b>、<b>円錐曲線</b>という。2 次の部分の行列 <InlineMath math="A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}" /> と、拡大行列 <InlineMath math="\tilde{A} = \begin{pmatrix} a & b & d \\ b & c & e \\ d & e & f \end{pmatrix}" /> を用いると、方程式は <InlineMath math="\hat{x}^{\mathsf{T}}\tilde{A}\hat{x} = 0" />（<InlineMath math="\hat{x} = (x, y, 1)^{\mathsf{T}}" />）と書ける。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (行列表示)">
                <p><InlineMath math="5x^2 - 6xy + 5y^2 = 8" /> は <InlineMath math="2b = -6" />、<InlineMath math="f = -8" /> で、</p>
                <BlockMath math="A = \begin{pmatrix} 5 & -3 \\ -3 & 5 \end{pmatrix}, \qquad \tilde{A} = \begin{pmatrix} 5 & -3 & 0 \\ -3 & 5 & 0 \\ 0 & 0 & -8 \end{pmatrix}" />
                <p>である。円 <InlineMath math="x^2 + y^2 = 1" /> は <InlineMath math="A = I" />、<InlineMath math="f = -1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                座標の取り替え（回転と平行移動）は、これらの行列を合同変換するだけです。そのとき保たれる量が、分類の手がかりになります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (合同変換による不変量)">
                <p><InlineMath math="P" /> を直交行列として <InlineMath math="x = Py + q" /> と座標変換すると、2 次の部分の行列は <InlineMath math="A' = P^{\mathsf{T}}AP" /> となる。このとき <InlineMath math="\det A" />、<InlineMath math="\mathrm{tr}\,A" />、<InlineMath math="\det\tilde{A}" /> は変わらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{x} = \tilde{P}\hat{y}" />（<InlineMath math="\tilde{P} = \begin{pmatrix} P & q \\ 0 & 1 \end{pmatrix}" />）を <InlineMath math="\hat{x}^{\mathsf{T}}\tilde{A}\hat{x}" /> に代入すると、新しい拡大行列は <InlineMath math="\tilde{A}' = \tilde{P}^{\mathsf{T}}\tilde{A}\tilde{P}" /> である。ブロックに分けて計算すると、左上の <InlineMath math="2 \times 2" /> ブロックは <InlineMath math="P^{\mathsf{T}}AP" /> となる。<InlineMath math="P^{\mathsf{T}} = P^{-1}" /> であるから <InlineMath math="P^{\mathsf{T}}AP" /> は <InlineMath math="A" /> と相似で、行列式とトレースは等しい。また <InlineMath math="\det\tilde{P} = \det P = \pm 1" /> より</p>
                <BlockMath math="\det\tilde{A}' = (\det\tilde{P})^2\det\tilde{A} = \det\tilde{A}" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準形と分類</h2>

            <p className="leading-relaxed">
                2-1 線形代数学II の Theorem 12.3-1 によれば、実対称行列 <InlineMath math="A" /> は直交行列で対角化できます。これを使って <InlineMath math="xy" /> の項を消し、続いて平方完成で 1 次の項を消すと、二次曲線は 5 種類の標準形に帰着されます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (二次曲線の標準形)">
                <p>適当な合同変換により、二次曲線は次のいずれかに移る。</p>
                <p>(1) 楕円：<InlineMath math="\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1" />（<InlineMath math="a, b > 0" />）。</p>
                <p>(2) 双曲線：<InlineMath math="\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1" />（<InlineMath math="a, b > 0" />）。</p>
                <p>(3) 放物線：<InlineMath math="y^2 = 4px" />（<InlineMath math="p > 0" />）。</p>
                <p>(4) 退化した場合：交わる 2 直線 <InlineMath math="x^2/a^2 - y^2/b^2 = 0" />、平行な 2 直線 <InlineMath math="x^2 = a^2" />、1 点 <InlineMath math="x^2/a^2 + y^2/b^2 = 0" />、空集合 <InlineMath math="x^2/a^2 + y^2/b^2 = -1" /> または <InlineMath math="x^2 = -a^2" />、1 直線（重複）<InlineMath math="x^2 = 0" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2-1 線形代数学II の Theorem 12.3-1 より、直交行列 <InlineMath math="P" />（必要なら列の符号を換えて <InlineMath math="\det P = 1" /> とする）で <InlineMath math="P^{\mathsf{T}}AP = \mathrm{diag}(\lambda_1, \lambda_2)" /> とできる。座標を回転すると、方程式は</p>
                <BlockMath math="\lambda_1x^2 + \lambda_2y^2 + 2d'x + 2e'y + f = 0" />
                <p>の形になる。<InlineMath math="A \neq 0" /> なので <InlineMath math="\lambda_1, \lambda_2" /> は同時には <InlineMath math="0" /> でない。</p>
                <p><b>(i) <InlineMath math="\lambda_1\lambda_2 \neq 0" /> のとき。</b>平方完成して平行移動すると <InlineMath math="\lambda_1X^2 + \lambda_2Y^2 = k" /> となる。<InlineMath math="k \neq 0" /> の場合、両辺を <InlineMath math="k" /> で割ると、<InlineMath math="\lambda_1/k" />、<InlineMath math="\lambda_2/k" /> がともに正なら楕円、異符号なら双曲線（必要なら <InlineMath math="X, Y" /> を入れ替える）、ともに負なら空集合である。<InlineMath math="k = 0" /> の場合、<InlineMath math="\lambda_1, \lambda_2" /> が同符号なら 1 点、異符号なら交わる 2 直線である。</p>
                <p><b>(ii) 一方が <InlineMath math="0" /> のとき。</b>たとえば <InlineMath math="\lambda_2 = 0" /> として、<InlineMath math="x" /> について平方完成すると <InlineMath math="\lambda_1X^2 + 2e'y + f' = 0" /> となる。<InlineMath math="e' \neq 0" /> なら <InlineMath math="y" /> 方向の平行移動で定数項を消せて <InlineMath math="X^2 = -2e'y/\lambda_1" /> の形（放物線）で、座標軸の入れ替えと符号反転で <InlineMath math="y^2 = 4px" /> の形になる。<InlineMath math="e' = 0" /> のとき、<InlineMath math="\lambda_1X^2 = -f'" /> で、右辺の符号により平行な 2 直線、空集合、1 直線（重複）のいずれかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                標準化の手順を、Example 3.1-1 の曲線で実行してみます。
            </p>

            <ContentBox type="example" title="Example 3.1-2 (楕円の標準化)">
                <p><InlineMath math="A = \begin{pmatrix} 5 & -3 \\ -3 & 5 \end{pmatrix}" /> の固有値は <InlineMath math="2" />（固有ベクトル <InlineMath math="(1, 1)" />）と <InlineMath math="8" />（固有ベクトル <InlineMath math="(1, -1)" />）である。<InlineMath math="X = (x + y)/\sqrt{2}" />、<InlineMath math="Y = (x - y)/\sqrt{2}" /> とおくと</p>
                <BlockMath math="2X^2 + 8Y^2 = (x + y)^2 + 4(x - y)^2 = 5x^2 - 6xy + 5y^2" />
                <p>であるから、方程式は <InlineMath math="2X^2 + 8Y^2 = 8" />、すなわち <InlineMath math="X^2/4 + Y^2 = 1" /> となる。これは <InlineMath math="a = 2" />、<InlineMath math="b = 1" /> の楕円である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                標準形に直さなくても、行列式だけで曲線の型を判定できることを示します。Proposition 3.1-1 により、判定に使う量は座標の取り方によりません。
            </p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (判別式による分類)">
                <p>二次曲線が非退化（<InlineMath math="\det\tilde{A} \neq 0" />）のとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="\det A > 0" /> ならば、楕円型（楕円または空集合）である。</p>
                <p>(2) <InlineMath math="\det A < 0" /> ならば、双曲線である。</p>
                <p>(3) <InlineMath math="\det A = 0" /> ならば、放物線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-1 の証明の各場合に対し、Proposition 3.1-1 により <InlineMath math="\det A = \lambda_1\lambda_2" /> と <InlineMath math="\det\tilde{A}" /> は座標変換で不変であるから、標準形で調べればよい。(i) の場合、拡大行列は <InlineMath math="\mathrm{diag}(\lambda_1, \lambda_2, -k)" /> で <InlineMath math="\det\tilde{A} = -\lambda_1\lambda_2k" /> であるから、非退化は <InlineMath math="k \neq 0" /> と同値で、楕円・空集合のとき <InlineMath math="\lambda_1\lambda_2 > 0" />、双曲線のとき <InlineMath math="\lambda_1\lambda_2 < 0" /> である。(ii) の場合、拡大行列は <InlineMath math="\begin{pmatrix} \lambda_1 & 0 & 0 \\ 0 & 0 & e' \\ 0 & e' & f' \end{pmatrix}" /> で <InlineMath math="\det\tilde{A} = -\lambda_1e'^2" /> であるから、非退化は <InlineMath math="e' \neq 0" />、すなわち放物線と同値で、このとき <InlineMath math="\det A = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (放物線の標準化)">
                <p><InlineMath math="x^2 - 2xy + y^2 - 4x - 4y = 0" /> では <InlineMath math="A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}" />、<InlineMath math="\det A = 0" />、</p>
                <BlockMath math="\det\tilde{A} = \begin{vmatrix} 1 & -1 & -2 \\ -1 & 1 & -2 \\ -2 & -2 & 0 \end{vmatrix} = -16 \neq 0" />
                <p>であるから、Corollary 3.1-1 により放物線である。実際、<InlineMath math="u = (x - y)/\sqrt{2}" />、<InlineMath math="v = (x + y)/\sqrt{2}" /> とおくと <InlineMath math="x^2 - 2xy + y^2 = 2u^2" />、<InlineMath math="-4(x + y) = -4\sqrt{2}\,v" /> で、方程式は <InlineMath math="2u^2 = 4\sqrt{2}\,v" />、すなわち <InlineMath math="u^2 = 2\sqrt{2}\,v" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                実数体上の分類と、アフィン幾何・射影幾何での分類との関係を補足します。
            </p>

            <ContentBox type="remark" title="慣性法則とアフィン分類・射影分類">
                <p>実数体上の分類は、2-1 線形代数学II の Theorem 12.4-1（シルベスターの慣性法則）の符号数による分類を、座標の取り替えの範囲で細かくしたものです。アフィン変換（拡大・縮小を含む）まで許すと、楕円・双曲線・放物線は、それぞれ 1 種類（<InlineMath math="x^2 + y^2 = 1" />、<InlineMath math="x^2 - y^2 = 1" />、<InlineMath math="y = x^2" />）にまとまります。さらに射影変換まで許すと、楕円・双曲線・放物線は 1 種類に統一されます（§5.4）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二次曲線は <InlineMath math="3 \times 3" /> の拡大行列 <InlineMath math="\tilde{A}" /> で表され、<InlineMath math="\det A" />、<InlineMath math="\det\tilde{A}" /> は座標変換で不変である。</li>
                    <li>直交行列による対角化と平方完成で、標準形（楕円・双曲線・放物線・退化）に直せる（Theorem 3.1-1）。</li>
                    <li>非退化な二次曲線は、<InlineMath math="\det A" /> の符号で楕円型・双曲線・放物線に分類される（Corollary 3.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
