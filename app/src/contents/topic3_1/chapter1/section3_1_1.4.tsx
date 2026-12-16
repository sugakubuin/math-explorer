import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function VectorCalculusIdentities() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.1〜§1.3 で勾配・発散・回転の3つの微分演算子がそろいました。本節では、これらを組み合わせたときに成り立つ公式を整理します。まず三重積の代数公式を確認し、次に2階微分の恒等式、積の微分公式、ラプラシアンへと進みます。これらは Chapter 2 の座標変換の公式や Chapter 6・7 の応用で繰り返し使います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三重積の代数公式</h2>

            <p>
                3つのベクトルから内積と外積でつくる量を三重積といいます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (スカラー三重積)">
                <p><InlineMath math="\mathbf{A}, \mathbf{B}, \mathbf{C} \in \mathbb{R}^3" /> に対して</p>
                <BlockMath math="\mathbf{A} \cdot (\mathbf{B} \times \mathbf{C}) = \det\begin{pmatrix} A_1 & A_2 & A_3 \\ B_1 & B_2 & B_3 \\ C_1 & C_2 & C_3 \end{pmatrix}" />
                <p className="mt-2">が成り立つ。特に</p>
                <BlockMath math="\mathbf{A} \cdot (\mathbf{B} \times \mathbf{C}) = \mathbf{B} \cdot (\mathbf{C} \times \mathbf{A}) = \mathbf{C} \cdot (\mathbf{A} \times \mathbf{B})" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>外積の定義より</p>
                <BlockMath math="\begin{aligned} \mathbf{A} \cdot (\mathbf{B} \times \mathbf{C}) &= A_1(B_2 C_3 - B_3 C_2) + A_2(B_3 C_1 - B_1 C_3) \\ &\quad + A_3(B_1 C_2 - B_2 C_1) \end{aligned}" />
                <p className="mt-2">であり、これは右辺の行列式の第1行に関する余因子展開に一致する。行を <InlineMath math="(\mathbf{A}, \mathbf{B}, \mathbf{C}) \to (\mathbf{B}, \mathbf{C}, \mathbf{A})" /> と巡回させる置換は、2回の行の入れ替えで実現できる偶置換なので、行列式の値は変わらない（線形代数学）。よって3つの表示は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                行列式の絶対値は3つのベクトルが張る平行六面体の体積なので、スカラー三重積の絶対値もその体積です。
            </p>

            <ContentBox type="example" title="Example 1.4-1 (スカラー三重積の計算)">
                <p><InlineMath math="\mathbf{A} = (1, 0, 0)" />、<InlineMath math="\mathbf{B} = (1, 2, 0)" />、<InlineMath math="\mathbf{C} = (1, 1, 3)" /> とする。行列式は下三角行列の対角成分の積で <InlineMath math="1 \cdot 2 \cdot 3 = 6" /> である。別の表示で確かめると、<InlineMath math="\mathbf{C} \times \mathbf{A} = (1 \cdot 0 - 3 \cdot 0,\ 3 \cdot 1 - 1 \cdot 0,\ 1 \cdot 0 - 1 \cdot 1) = (0, 3, -1)" /> なので <InlineMath math="\mathbf{B} \cdot (\mathbf{C} \times \mathbf{A}) = 0 + 6 + 0 = 6" /> である。この3本のベクトルが張る平行六面体の体積は <InlineMath math="6" /> である。</p>

            </ContentBox>

            <p>
                次に、外積を2回とる場合の公式です。右辺の形から BAC-CAB 則と呼ばれます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (ベクトル三重積（BAC-CAB 則）)">
                <p><InlineMath math="\mathbf{A}, \mathbf{B}, \mathbf{C} \in \mathbb{R}^3" /> に対して</p>
                <BlockMath math="\mathbf{A} \times (\mathbf{B} \times \mathbf{C}) = \mathbf{B}(\mathbf{A} \cdot \mathbf{C}) - \mathbf{C}(\mathbf{A} \cdot \mathbf{B})" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1成分を比べる。<InlineMath math="\mathbf{B} \times \mathbf{C} = (B_2 C_3 - B_3 C_2,\ B_3 C_1 - B_1 C_3,\ B_1 C_2 - B_2 C_1)" /> なので、左辺の第1成分は</p>
                <BlockMath math="\begin{aligned} &A_2(B_1 C_2 - B_2 C_1) - A_3(B_3 C_1 - B_1 C_3) \\ &\quad = B_1(A_2 C_2 + A_3 C_3) - C_1(A_2 B_2 + A_3 B_3) \\ &\quad = B_1(A_2 C_2 + A_3 C_3) + B_1 A_1 C_1 \\ &\qquad - C_1 A_1 B_1 - C_1(A_2 B_2 + A_3 B_3) \\ &\quad = B_1(\mathbf{A} \cdot \mathbf{C}) - C_1(\mathbf{A} \cdot \mathbf{B}) \end{aligned}" />
                <p className="mt-2">である。2行目では <InlineMath math="B_1 A_1 C_1 - C_1 A_1 B_1 = 0" /> を加えた。これは右辺の第1成分である。第2・第3成分も、添字を <InlineMath math="1 \to 2 \to 3 \to 1" /> と巡回させた同じ計算で示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な数値でも確かめておきます。
            </p>

            <ContentBox type="example" title="Example 1.4-2 (ベクトル三重積の計算)">
                <p><InlineMath math="\mathbf{A} = (1, 2, 3)" />、<InlineMath math="\mathbf{B} = \mathbf{e}_2" />、<InlineMath math="\mathbf{C} = \mathbf{e}_3" /> とする。<InlineMath math="\mathbf{B} \times \mathbf{C} = \mathbf{e}_1" /> なので、左辺は <InlineMath math="\mathbf{A} \times \mathbf{e}_1 = (2 \cdot 0 - 3 \cdot 0,\ 3 \cdot 1 - 1 \cdot 0,\ 1 \cdot 0 - 2 \cdot 1) = (0, 3, -2)" /> である。右辺は <InlineMath math="\mathbf{A} \cdot \mathbf{C} = 3" />、<InlineMath math="\mathbf{A} \cdot \mathbf{B} = 2" /> より <InlineMath math="3\mathbf{e}_2 - 2\mathbf{e}_3 = (0, 3, -2)" /> であり、両辺は一致する。</p>

            </ContentBox>

            <p>
                外積は、和やスカラー倍については行列の積と同じように扱えますが、結合法則は成り立ちません。
            </p>

            <ContentBox type="remark" title="外積は結合的でない">
                <p><InlineMath math="\mathbf{e}_1 \times (\mathbf{e}_1 \times \mathbf{e}_2) = \mathbf{e}_1 \times \mathbf{e}_3 = -\mathbf{e}_2" /> ですが、<InlineMath math="(\mathbf{e}_1 \times \mathbf{e}_1) \times \mathbf{e}_2 = \mathbf{0} \times \mathbf{e}_2 = \mathbf{0}" /> です。したがって <InlineMath math="\mathbf{A} \times \mathbf{B} \times \mathbf{C}" /> のように括弧を省くことはできません。BAC-CAB 則は、括弧の位置ごとに正しい展開を与える公式です。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2階微分の恒等式</h2>

            <p>
                勾配・発散・回転を2回続けて作用させると、必ず <InlineMath math="\mathbf{0}" /> や <InlineMath math="0" /> になる組み合わせがあります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (2階微分の基本恒等式)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合とする。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> が <InlineMath math="U" /> 上の <InlineMath math="C^2" /> 級スカラー場ならば、<InlineMath math="\mathrm{rot}(\nabla f) = \mathbf{0}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbf{F}" /> が <InlineMath math="U" /> 上の <InlineMath math="C^2" /> 級ベクトル場ならば、<InlineMath math="\mathrm{div}(\mathrm{rot}\,\mathbf{F}) = 0" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\nabla f = (f_x, f_y, f_z)" /> の回転の第1成分は <InlineMath math="\partial f_z/\partial y - \partial f_y/\partial z = f_{zy} - f_{yz}" /> である。<InlineMath math="f" /> は <InlineMath math="C^2" /> 級なので2階偏導関数は微分の順序によらず（実解析）、この値は <InlineMath math="0" /> である。第2・第3成分も <InlineMath math="f_{xz} - f_{zx} = 0" />、<InlineMath math="f_{yx} - f_{xy} = 0" /> である。</p>
                <p className="mt-2">(2) 回転の定義より</p>
                <BlockMath math="\begin{aligned} \mathrm{div}(\mathrm{rot}\,\mathbf{F}) &= \frac{\partial}{\partial x}\left(\frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z}\right) \\ &\quad + \frac{\partial}{\partial y}\left(\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x}\right) + \frac{\partial}{\partial z}\left(\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y}\right) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="F_3" /> を含む項は <InlineMath math="\partial^2 F_3/\partial x\partial y - \partial^2 F_3/\partial y\partial x = 0" /> であり、<InlineMath math="F_1" />、<InlineMath math="F_2" /> を含む項も同様に打ち消し合う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                数値例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.4-3 (恒等式の確認)">
                <p>(1) <InlineMath math="f = x^2 y z^3" /> とすると <InlineMath math="\nabla f = (2xyz^3, x^2 z^3, 3x^2 y z^2)" /> である。回転の第1成分は <InlineMath math="\partial(3x^2 y z^2)/\partial y - \partial(x^2 z^3)/\partial z = 3x^2 z^2 - 3x^2 z^2 = 0" /> であり、他の成分も同様に <InlineMath math="0" /> になる。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbf{F} = (xy, yz, zx)" /> とすると</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{F} = (0 - y,\ 0 - z,\ 0 - x) = (-y, -z, -x)" />
                <p className="mt-2">であり、<InlineMath math="\mathrm{div}(-y, -z, -x) = 0 + 0 + 0 = 0" /> である。</p>

            </ContentBox>

            <p>
                この恒等式には、物理的な意味と、逆向きの問題があります。
            </p>

            <ContentBox type="remark" title="恒等式の意味と逆向きの問題">
                <p><InlineMath math="\mathrm{rot}(\nabla f) = \mathbf{0}" /> は「ポテンシャルから生じる力の場には渦がない」こと、<InlineMath math="\mathrm{div}(\mathrm{rot}\,\mathbf{F}) = 0" /> は「渦から生じる場には湧き出しがない」ことを表します。逆に「回転が <InlineMath math="\mathbf{0}" /> なら勾配場か」「発散が <InlineMath math="0" /> なら回転場か」という問いは、場が定義された領域の形に依存します。前者は §3.4、後者は §7.4 で扱います。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積の微分公式</h2>

            <p>
                スカラー場やベクトル場の積の微分は、1変数の積の微分法則から導かれます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (積の微分公式)">
                <p><InlineMath math="f, g" /> を <InlineMath math="C^1" /> 級スカラー場、<InlineMath math="\mathbf{F}" /> を <InlineMath math="C^1" /> 級ベクトル場とする。このとき次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\nabla(fg) = f\nabla g + g\nabla f" /></p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{div}(f\mathbf{F}) = f\,\mathrm{div}\,\mathbf{F} + \nabla f \cdot \mathbf{F}" /></p>
                <p className="mt-2">(3) <InlineMath math="\mathrm{rot}(f\mathbf{F}) = f\,\mathrm{rot}\,\mathbf{F} + \nabla f \times \mathbf{F}" /></p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 第1成分は <InlineMath math="\partial(fg)/\partial x = f\,\partial g/\partial x + g\,\partial f/\partial x" /> であり、他の成分も同様である。</p>
                <p className="mt-2">(2)</p>
                <BlockMath math="\begin{aligned} \mathrm{div}(f\mathbf{F}) &= \sum_{i=1}^3 \frac{\partial(fF_i)}{\partial x_i} \\ &= f\sum_{i=1}^3 \frac{\partial F_i}{\partial x_i} + \sum_{i=1}^3 \frac{\partial f}{\partial x_i} F_i \\ &= f\,\mathrm{div}\,\mathbf{F} + \nabla f \cdot \mathbf{F} \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(3) 第1成分は</p>
                <BlockMath math="\begin{aligned} \frac{\partial(fF_3)}{\partial y} - \frac{\partial(fF_2)}{\partial z} &= f\left(\frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z}\right) \\ &\quad + \left(\frac{\partial f}{\partial y} F_3 - \frac{\partial f}{\partial z} F_2\right) \end{aligned}" />
                <p className="mt-2">であり、括弧の中はそれぞれ <InlineMath math="\mathrm{rot}\,\mathbf{F}" /> と <InlineMath math="\nabla f \times \mathbf{F}" /> の第1成分である。第2・第3成分も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式を使うと、Example 1.2-3 の計算が見通しよくなります。
            </p>

            <ContentBox type="example" title={<span>Example 1.4-4 (<InlineMath math="r^n \mathbf{r}" /> の発散)</span>}>
                <p><InlineMath math="\mathbf{r} \neq \mathbf{0}" /> で <InlineMath math="\partial r/\partial x = x/r" /> などが成り立つので、<InlineMath math="\nabla r = \mathbf{r}/r" /> であり、連鎖律より <InlineMath math="\nabla r^n = n r^{n-1}\nabla r = n r^{n-2}\mathbf{r}" /> である。Proposition 1.4-3 (2) と <InlineMath math="\mathrm{div}\,\mathbf{r} = 3" /> より</p>
                <BlockMath math="\begin{aligned} \mathrm{div}(r^n \mathbf{r}) &= r^n \cdot 3 + n r^{n-2}\,\mathbf{r} \cdot \mathbf{r} \\ &= 3r^n + n r^n = (n + 3) r^n \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="n = -3" /> とすると <InlineMath math="\mathrm{div}(\mathbf{r}/r^3) = 0" /> となり、Example 1.2-3 が再現される。</p>

            </ContentBox>

            <p>
                2つのベクトル場の外積についても、発散と回転の公式があります。回転の公式では、<InlineMath math="\mathbf{G} \cdot \nabla = G_1\partial/\partial x + G_2\partial/\partial y + G_3\partial/\partial z" /> という微分作用素を各成分に作用させた <InlineMath math="(\mathbf{G} \cdot \nabla)\mathbf{F}" /> を用います。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-4 (外積の微分公式)">
                <p><InlineMath math="\mathbf{F}, \mathbf{G}" /> を <InlineMath math="C^1" /> 級ベクトル場とする。このとき次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{div}(\mathbf{F} \times \mathbf{G}) = \mathbf{G} \cdot \mathrm{rot}\,\mathbf{F} - \mathbf{F} \cdot \mathrm{rot}\,\mathbf{G}" /></p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{rot}(\mathbf{F} \times \mathbf{G}) = \mathbf{F}\,\mathrm{div}\,\mathbf{G} - \mathbf{G}\,\mathrm{div}\,\mathbf{F} + (\mathbf{G} \cdot \nabla)\mathbf{F} - (\mathbf{F} \cdot \nabla)\mathbf{G}" /></p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\mathbf{F} \times \mathbf{G} = (F_2 G_3 - F_3 G_2,\ F_3 G_1 - F_1 G_3,\ F_1 G_2 - F_2 G_1)" /> を微分して積の微分法則を使うと、<InlineMath math="\mathbf{G}" /> の成分が微分されずに残る項は</p>
                <BlockMath math="\begin{aligned} &G_1\left(\frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z}\right) + G_2\left(\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x}\right) + G_3\left(\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y}\right) \\ &\quad = \mathbf{G} \cdot \mathrm{rot}\,\mathbf{F} \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="\mathbf{F}" /> の成分が微分されずに残る項は</p>
                <BlockMath math="\begin{aligned} &F_1\left(\frac{\partial G_2}{\partial z} - \frac{\partial G_3}{\partial y}\right) + F_2\left(\frac{\partial G_3}{\partial x} - \frac{\partial G_1}{\partial z}\right) + F_3\left(\frac{\partial G_1}{\partial y} - \frac{\partial G_2}{\partial x}\right) \\ &\quad = -\mathbf{F} \cdot \mathrm{rot}\,\mathbf{G} \end{aligned}" />
                <p className="mt-2">となる。</p>
                <p className="mt-2">(2) 第1成分を計算する。<InlineMath math="(\mathbf{F} \times \mathbf{G})_2 = F_3 G_1 - F_1 G_3" />、<InlineMath math="(\mathbf{F} \times \mathbf{G})_3 = F_1 G_2 - F_2 G_1" /> なので</p>
                <BlockMath math="\begin{aligned} &\frac{\partial}{\partial y}(F_1 G_2 - F_2 G_1) - \frac{\partial}{\partial z}(F_3 G_1 - F_1 G_3) \\ &\quad = F_1\left(\frac{\partial G_2}{\partial y} + \frac{\partial G_3}{\partial z}\right) - G_1\left(\frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}\right) \\ &\qquad + G_2\frac{\partial F_1}{\partial y} + G_3\frac{\partial F_1}{\partial z} - F_2\frac{\partial G_1}{\partial y} - F_3\frac{\partial G_1}{\partial z} \end{aligned}" />
                <p className="mt-2">である。右辺に <InlineMath math="F_1\,\partial G_1/\partial x - F_1\,\partial G_1/\partial x" /> と <InlineMath math="G_1\,\partial F_1/\partial x - G_1\,\partial F_1/\partial x" /> を加えて整理すると</p>
                <BlockMath math="F_1\,\mathrm{div}\,\mathbf{G} - G_1\,\mathrm{div}\,\mathbf{F} + (\mathbf{G} \cdot \nabla) F_1 - (\mathbf{F} \cdot \nabla) G_1" />
                <p className="mt-2">となり、これは右辺の第1成分である。第2・第3成分も添字を巡回させて同様に示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (2) の公式は少し複雑ですが、§7.4 でベクトルポテンシャルの存在を示すときに使います。
            </p>

            <ContentBox type="example" title="Example 1.4-5 (外積の発散の確認)">
                <p><InlineMath math="\mathbf{F} = (0, 0, x)" />、<InlineMath math="\mathbf{G} = (y, 0, 0)" /> とする。<InlineMath math="\mathbf{F} \times \mathbf{G} = (0 \cdot 0 - x \cdot 0,\ x \cdot y - 0 \cdot 0,\ 0 \cdot 0 - 0 \cdot y) = (0, xy, 0)" /> なので、左辺は <InlineMath math="\mathrm{div}(0, xy, 0) = x" /> である。右辺について、<InlineMath math="\mathrm{rot}\,\mathbf{F} = (0, -1, 0)" />、<InlineMath math="\mathrm{rot}\,\mathbf{G} = (0, 0, -1)" /> なので <InlineMath math="\mathbf{G} \cdot \mathrm{rot}\,\mathbf{F} = 0" />、<InlineMath math="\mathbf{F} \cdot \mathrm{rot}\,\mathbf{G} = -x" /> であり、右辺は <InlineMath math="0 - (-x) = x" /> となって一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラプラシアン</h2>

            <p>
                勾配の発散は、物理や微分方程式で最も重要な微分作用素を与えます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (ラプラシアン)">
                <p><InlineMath math="C^2" /> 級スカラー場 <InlineMath math="f" /> に対して</p>
                <BlockMath math="\Delta f = \nabla^2 f = \mathrm{div}(\nabla f) = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2} + \frac{\partial^2 f}{\partial z^2}" />
                <p className="mt-2">と定め、<InlineMath math="\Delta" /> を<b>ラプラシアン（ラプラス作用素、Laplacian）</b>という。<InlineMath math="\Delta f = 0" /> をみたす <InlineMath math="f" /> を<b>調和関数（harmonic function）</b>という。<InlineMath math="C^2" /> 級ベクトル場 <InlineMath math="\mathbf{F}" /> に対しては、成分ごとに <InlineMath math="\Delta\mathbf{F} = (\Delta F_1, \Delta F_2, \Delta F_3)" /> と定め、これを<b>ベクトルラプラシアン</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-6 (ラプラシアンの計算)">
                <p>(1) <InlineMath math="f = x^2 - y^2" /> では <InlineMath math="\Delta f = 2 - 2 + 0 = 0" /> であり、<InlineMath math="f" /> は調和関数である。</p>
                <p className="mt-2">(2) <InlineMath math="r \neq 0" /> で <InlineMath math="\nabla r = \mathbf{r}/r" /> なので、Example 1.4-4（<InlineMath math="n = -1" />）より <InlineMath math="\Delta r = \mathrm{div}(r^{-1}\mathbf{r}) = 2r^{-1} = 2/r" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\nabla(1/r) = -\mathbf{r}/r^3" /> なので、Example 1.4-4（<InlineMath math="n = -3" />）より <InlineMath math="\Delta(1/r) = -\mathrm{div}(\mathbf{r}/r^3) = 0" />（<InlineMath math="r \neq 0" />）である。<InlineMath math="1/r" /> は原点以外で調和関数である。</p>

            </ContentBox>

            <p>
                回転を2回作用させると、勾配・発散・ラプラシアンで書き直せます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-5 (回転の回転)">
                <p><InlineMath math="\mathbf{F}" /> を <InlineMath math="C^2" /> 級ベクトル場とすると</p>
                <BlockMath math="\mathrm{rot}(\mathrm{rot}\,\mathbf{F}) = \nabla(\mathrm{div}\,\mathbf{F}) - \Delta\mathbf{F}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{G} = \mathrm{rot}\,\mathbf{F}" /> とおくと、<InlineMath math="G_2 = \partial F_1/\partial z - \partial F_3/\partial x" />、<InlineMath math="G_3 = \partial F_2/\partial x - \partial F_1/\partial y" /> である。<InlineMath math="\mathrm{rot}\,\mathbf{G}" /> の第1成分は</p>
                <BlockMath math="\frac{\partial G_3}{\partial y} - \frac{\partial G_2}{\partial z} = \frac{\partial^2 F_2}{\partial x\partial y} - \frac{\partial^2 F_1}{\partial y^2} - \frac{\partial^2 F_1}{\partial z^2} + \frac{\partial^2 F_3}{\partial x\partial z}" />
                <p className="mt-2">である。ここに <InlineMath math="\partial^2 F_1/\partial x^2 - \partial^2 F_1/\partial x^2" /> を加え、2階偏導関数の順序交換を用いると</p>
                <BlockMath math="\frac{\partial}{\partial x}\left(\frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}\right) - \left(\frac{\partial^2 F_1}{\partial x^2} + \frac{\partial^2 F_1}{\partial y^2} + \frac{\partial^2 F_1}{\partial z^2}\right)" />
                <p className="mt-2">となる。これは <InlineMath math="\nabla(\mathrm{div}\,\mathbf{F}) - \Delta\mathbf{F}" /> の第1成分である。第2・第3成分も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式は、BAC-CAB 則で <InlineMath math="\mathbf{A} = \mathbf{B} = \nabla" /> とおいた形に見えるため、覚えやすい形をしています。
            </p>

            <ContentBox type="example" title="Example 1.4-7 (回転の回転の確認)">
                <p><InlineMath math="\mathbf{F} = (0, 0, x^2 + y^2)" /> とする。<InlineMath math="\mathrm{rot}\,\mathbf{F} = (2y, -2x, 0)" /> であり、もう一度回転をとると</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}(2y, -2x, 0) &= (0 - 0,\ 0 - 0,\ -2 - 2) \\ &= (0, 0, -4) \end{aligned}" />
                <p className="mt-2">である。右辺は、<InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> かつ <InlineMath math="\Delta\mathbf{F} = (0, 0, \Delta(x^2 + y^2)) = (0, 0, 4)" /> なので、<InlineMath math="\mathbf{0} - (0, 0, 4) = (0, 0, -4)" /> となって一致する。</p>

            </ContentBox>

            <p>
                ラプラシアンは、このあとの多くの分野で中心的な役割を果たします。
            </p>

            <ContentBox type="remark" title="ラプラシアンと偏微分方程式">
                <p>静電ポテンシャルは電荷のない所でラプラス方程式 <InlineMath math="\Delta\phi = 0" /> を、電荷密度 <InlineMath math="\rho" /> のある所でポアソン方程式 <InlineMath math="\Delta\phi = -\rho/\varepsilon_0" /> をみたします。熱方程式 <InlineMath math="\partial u/\partial t = \kappa\Delta u" /> や波動方程式 <InlineMath math="\partial^2 u/\partial t^2 = c^2\Delta u" /> にもラプラシアンが現れます。これらの方程式の解法は微分方程式で扱います。Chapter 2 では、ラプラシアンを円柱座標や球座標で表す公式を導きます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ベクトル演算の公式」の内容を、次にまとめます。次の第2章では「曲線座標系」を学びます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スカラー三重積は行列式に等しく巡回置換で不変であり、ベクトル三重積は BAC-CAB 則 <InlineMath math="\mathbf{A} \times (\mathbf{B} \times \mathbf{C}) = \mathbf{B}(\mathbf{A} \cdot \mathbf{C}) - \mathbf{C}(\mathbf{A} \cdot \mathbf{B})" /> で展開される。</li>
                    <li><InlineMath math="C^2" /> 級の場について <InlineMath math="\mathrm{rot}(\nabla f) = \mathbf{0}" />、<InlineMath math="\mathrm{div}(\mathrm{rot}\,\mathbf{F}) = 0" /> が成り立つ。</li>
                    <li>積の微分公式 <InlineMath math="\mathrm{div}(f\mathbf{F}) = f\,\mathrm{div}\,\mathbf{F} + \nabla f \cdot \mathbf{F}" />、<InlineMath math="\mathrm{rot}(f\mathbf{F}) = f\,\mathrm{rot}\,\mathbf{F} + \nabla f \times \mathbf{F}" /> と、外積の発散・回転の公式が成り立つ。</li>
                    <li>ラプラシアンは <InlineMath math="\Delta f = \mathrm{div}(\nabla f)" /> であり、<InlineMath math="\mathrm{rot}(\mathrm{rot}\,\mathbf{F}) = \nabla(\mathrm{div}\,\mathbf{F}) - \Delta\mathbf{F}" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
