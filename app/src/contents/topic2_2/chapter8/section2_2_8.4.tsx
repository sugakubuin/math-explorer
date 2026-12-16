import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_1 } from '../figures/Figures';

export default function Section2_2_8_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                陰関数定理が最も威力を発揮する幾何学的な応用の一つが、図形の接線や接平面、法線ベクトルの決定です。
                方程式 <InlineMath math="F(x,y)=0" /> や <InlineMath math="F(x,y,z)=0" /> の形で与えられた曲線や曲面に対して、それを陽関数に直すことなく、勾配ベクトルを直接用いてこれらの幾何学的対象を記述することができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線の接線と法線</h2>

            <p>
                平面上の曲線が方程式 <InlineMath math="F(x, y) = 0" /> で与えられている場合を考えます。
                前々節でも触れた通り、関数 <InlineMath math="F(x, y)" /> の勾配ベクトル <InlineMath math="\nabla F" /> は、等高線（この場合は <InlineMath math="F=0" /> というレベルセット）に対して常に垂直になります。
            </p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (陰関数表示された曲線の接線の方程式)">
                <p>
                    方程式 <InlineMath math="F(x, y) = 0" /> で表される曲線上の点 <InlineMath math="P(a, b)" /> （ただし <InlineMath math="\nabla F(a, b) \neq \mathbf{0}" />）における<strong>接線の方程式</strong>は次で与えられる：
                </p>
                <BlockMath math="F_x(a, b)(x - a) + F_y(a, b)(y - b) = 0" />
                <p className="mt-2">
                    また、同じ点における曲線の<strong>法線の方程式</strong>は次で与えられる：
                </p>
                <BlockMath math="F_y(a, b)(x - a) - F_x(a, b)(y - b) = 0" />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    （法線ベクトル <InlineMath math="\mathbf{n} = (F_x, F_y)" /> と並行な直線という意味。ベクトル方程式で書けば <InlineMath math="(x,y) = (a,b) + t(F_x, F_y)" />）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    点 <InlineMath math="(a, b)" /> で <InlineMath math="F_y \neq 0" /> と仮定する。このとき陰関数定理により局所的に <InlineMath math="y = f(x)" /> と書け、接線の傾きは
                </p>
                <BlockMath math="f'(a) = - \frac{F_x(a, b)}{F_y(a, b)}" />
                <p>である。よって接線の方程式は <InlineMath math="y - b = f'(a)(x - a)" /> であるから、</p>
                <BlockMath math="y - b = - \frac{F_x(a, b)}{F_y(a, b)} (x - a)" />
                <p>
                    両辺に <InlineMath math="F_y(a, b)" /> を掛けて移項すれば、<InlineMath math="F_x(a, b)(x - a) + F_y(a, b)(y - b) = 0" /> を得る。
                    （<InlineMath math="F_x \neq 0, F_y = 0" /> の場合は <InlineMath math="x = g(y)" /> として考えれば同様の結果を得る。）
                </p>
                <p className="mt-2">
                    法線は接線に直交する直線であり、その方向ベクトルは接線の法線ベクトル、すなわち <InlineMath math="\nabla F = (F_x, F_y)" /> と一致する。
                    これから法線の方程式が従う。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                接線の公式を具体的な曲線に適用します。あわせて、公式の仮定 <InlineMath math="\nabla F \neq \boldsymbol{0}" /> が破れる点でどうなるかも確認します。
            </p>

            <ContentBox type="example" title="Example 8.4-1 (楕円の接線)">
                <p>楕円 <InlineMath math="\dfrac{x^2}{4} + y^2 = 1" /> の点 <InlineMath math="\left(\sqrt{2}, \dfrac{1}{\sqrt{2}}\right)" /> における接線を求める。<InlineMath math="F = \dfrac{x^2}{4} + y^2 - 1" /> とおくと、<InlineMath math="\nabla F = \left(\dfrac{x}{2}, 2y\right)" /> は、この点で <InlineMath math="\left(\dfrac{\sqrt{2}}{2}, \sqrt{2}\right)" /> である。よって接線は <InlineMath math="\dfrac{\sqrt{2}}{2}(x - \sqrt{2}) + \sqrt{2}\left(y - \dfrac{1}{\sqrt{2}}\right) = 0" />、すなわち <InlineMath math="x + 2y = 2\sqrt{2}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>楕円 <InlineMath math="x^2/4+y^2=1" /> の点 <InlineMath math="(\sqrt{2},1/\sqrt{2})" /> における接線。勾配ベクトル <InlineMath math="\nabla F" /> は、曲線に垂直な法線方向を向く。</>}>
                <Fig8_4_1 />
            </Figure>

            <p className="leading-relaxed">特異点での挙動を調べます。</p>

            <ContentBox type="example" title="Example 8.4-2 (特異点での挙動)">
                <p>尖点をもつ曲線 <InlineMath math="y^2 = x^3" />、すなわち <InlineMath math="F = y^2 - x^3 = 0" /> を考える。<InlineMath math="\nabla F = (-3x^2, 2y)" /> は原点で <InlineMath math="\boldsymbol{0}" /> となるので、仮定 <InlineMath math="\nabla F \neq \boldsymbol{0}" /> が破れる。このとき接線の方程式 <InlineMath math="F_x(x - a) + F_y(y - b) = 0" /> は <InlineMath math="0 = 0" /> となり、接線を一意に定めることができない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲面の法線ベクトルと接平面</h2>

            <p>
                全く同じ議論が3次元空間内の曲面 <InlineMath math="F(x, y, z) = 0" /> に対しても拡張できます。<InlineMath math="F(x,y,z)" /> の勾配ベクトル <InlineMath math="\nabla F = (F_x, F_y, F_z)" /> が、等位面 <InlineMath math="F=0" /> の各点における法線ベクトルとして機能します。
            </p>

            <ContentBox type="proposition" title="Proposition 8.4-2 (陰関数表示された曲面の法線ベクトルと接平面)">
                <p>
                    方程式 <InlineMath math="F(x, y, z) = 0" /> で定まる曲面上の点 <InlineMath math="P(a, b, c)" /> を考える。
                    この点で <InlineMath math="\nabla F(a, b, c) \neq \mathbf{0}" /> であるとする。
                </p>
                <p className="mt-2">
                    このとき、曲面の点 <InlineMath math="P" /> における<strong>法線ベクトル</strong>（の1つ）は、勾配ベクトルに等しい：
                </p>
                <BlockMath math="\begin{aligned} \mathbf{n} &= \nabla F(a, b, c) \\ &= (F_x(a,b,c), F_y(a,b,c), F_z(a,b,c)) \end{aligned}" />
                <p className="mt-2">
                    また、点 <InlineMath math="P" /> における曲面の<strong>接平面の方程式</strong>は、点 <InlineMath math="P" /> を通り法線ベクトルが <InlineMath math="\mathbf{n}" /> の平面であるから次で与えられる：
                </p>
                <BlockMath math="\begin{aligned}
                                    &F_x(a,b,c)(x - a) + F_y(a,b,c)(y - b) \\ &\quad + F_z(a,b,c)(z - c) = 0
                                \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" /> を通り曲面上にある任意の <InlineMath math="C^1" /> 級曲線 <InlineMath math="\mathbf{r}(t)" />（<InlineMath math="\mathbf{r}(0) = P" />）を取る。曲面上で <InlineMath math="F(\mathbf{r}(t)) = 0" /> であるから、連鎖律（Theorem 5.1-1）で <InlineMath math="t = 0" /> において微分して <InlineMath math="\nabla F(P) \cdot \mathbf{r}'(0) = 0" /> を得る。したがって、曲面上の曲線の接ベクトルは、すべて <InlineMath math="\nabla F(P)" /> に直交する。</p>
                <p className="mt-2">逆に、<InlineMath math="\nabla F(P) \neq \boldsymbol{0}" /> であるから、たとえば <InlineMath math="F_z(P) \neq 0" /> として、Theorem 8.2-1 より <InlineMath math="P" /> の近傍で曲面は <InlineMath math="z = \varphi(x,y)" /> と表せる。<InlineMath math="\nabla F(P)" /> に直交する任意のベクトル <InlineMath math="\mathbf{v} = (v_1, v_2, v_3)" /> に対して、<InlineMath math="\mathbf{r}(t) = (a + tv_1,\ b + tv_2,\ \varphi(a + tv_1, b + tv_2))" /> は曲面上の曲線であり、<InlineMath math="\mathbf{r}'(0) = \mathbf{v}" /> をみたす（第3成分は、上の議論から <InlineMath math="v_3" /> に一致する）。よって、接ベクトル全体は <InlineMath math="\nabla F(P)" /> に直交するベクトル全体と一致し、接平面は <InlineMath math="\nabla F(P) \cdot (\mathbf{x} - P) = 0" />、法線は <InlineMath math="P + t\nabla F(P)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な球面で、この公式を確かめてみます。
            </p>

            <ContentBox type="example" title="Example 8.4-3 (球面上の接平面と法線)">
                <p>
                    球面 <InlineMath math="x^2 + y^2 + z^2 = 14" /> 上の点 <InlineMath math="P(1, 2, 3)" /> における接平面の方程式、および法線の方程式を満たす直線の媒介変数表示を求めよ。
                </p>
                <p className="mt-4 font-bold text-slate-700 dark:text-slate-300">解答:</p>
                <p className="mt-2">
                    <InlineMath math="F(x, y, z) = x^2 + y^2 + z^2 - 14 = 0" /> とする。勾配ベクトルを計算すると、
                </p>
                <BlockMath math="\nabla F(x, y, z) = (2x, 2y, 2z)" />
                <p>
                    点 <InlineMath math="P(1, 2, 3)" /> における勾配ベクトル（すなわち法線ベクトル）は、
                </p>
                <BlockMath math="\mathbf{n} = \nabla F(1, 2, 3) = (2(1), 2(2), 2(3)) = (2, 4, 6)" />
                <p className="mt-2">
                    （法線ベクトルとしては定数倍して <InlineMath math="(1, 2, 3)" /> としても良い。実際、原点中心の球の任意の点での法線ベクトルは、その点への位置ベクトルと平行になる。）
                </p>
                <p className="mt-2">
                    接平面の方程式は、法線ベクトルを <InlineMath math="(1, 2, 3)" /> として
                </p>
                <BlockMath math="\begin{aligned}
                                    1(x - 1) + 2(y - 2) + & 3(z - 3) = 0 \\
                                    &\implies x + 2y + 3z - 14 = 0
                                \end{aligned}" />
                <p className="mt-2">
                    法線の方程式（直線）の媒介変数表示は、媒介変数を <InlineMath math="t" /> として
                </p>
                <BlockMath math="\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix} + t \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}" />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    （すなわち <InlineMath math="x = 1+t, y = 2+2t, z = 3+3t" />）
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-4 (2曲面の交線の接線)">
                <p>球面 <InlineMath math="x^2 + y^2 + z^2 = 6" /> と平面 <InlineMath math="x + y + z = 0" /> の交円上の点 <InlineMath math="(1, -2, 1)" /> における接線の方向を求める。2つの曲面の法線ベクトルは <InlineMath math="\nabla F_1 = (2, -4, 2)" />、<InlineMath math="\nabla F_2 = (1, 1, 1)" /> である。交線の接ベクトルは両方に直交するので、その外積</p>
                <BlockMath math="(2, -4, 2) \times (1, 1, 1) = (-6, 0, 6)" />
                <p className="mt-2">の方向である。実際、この方向 <InlineMath math="(-1, 0, 1)" /> は平面の法線 <InlineMath math="(1,1,1)" /> と、球面の法線 <InlineMath math="(1,-2,1)" /> の両方に直交している。</p>
            </ContentBox>


            <p>
                最後に、グラフとして与えられた曲面との関係を述べておきます。
            </p>

            <ContentBox type="remark" title="曲面のグラフ表示との関係">
                <p>勾配が等位面に直交するという性質は、グラフ <InlineMath math="z = f(x,y)" /> の接平面の公式を含んでいます。<InlineMath math="F(x,y,z) = z - f(x,y)" /> とおくと <InlineMath math="\nabla F = (-f_x, -f_y, 1)" /> であり、接平面の方程式は <InlineMath math="z - f(a,b) = f_x(a,b)(x - a) + f_y(a,b)(y - b)" /> となって、全微分可能性の定義で現れた接平面に一致します。この考え方は、微分幾何における曲面論の出発点になります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「曲線・曲面の接線・法線への応用」について見てきました。最後に、要点をまとめておきます。次の第9章では「逆写像定理」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>方程式 <InlineMath math="F(x,y)=0" /> や <InlineMath math="F(x,y,z)=0" /> で表される図形の各点において、関数 <InlineMath math="F" /> の勾配ベクトル <InlineMath math="\nabla F" /> は、その図形の法線ベクトルとなる。</li>
                    <li>点 <InlineMath math="\mathbf{a}" /> における接線・接平面の方程式は、<InlineMath math="\nabla F(\mathbf{a}) \cdot (\mathbf{x} - \mathbf{a}) = 0" /> の形（内積＝0、すなわち勾配ベクトルに垂直なベクトル全体）として極めて美しく決定される。</li>
                    <li>この幾何学的知見は、ラグランジュの未定乗数法において「目的関数の勾配と制約図形の勾配（法線）が平行になる」という条件を直感的に裏付けるものである。</li>
                    <li>陰関数表示された曲線・曲面の接線・接平面は <InlineMath math="\nabla F" /> を法線ベクトルとして与えられ、<InlineMath math="\nabla F = \boldsymbol{0}" /> の特異点では定まらない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
