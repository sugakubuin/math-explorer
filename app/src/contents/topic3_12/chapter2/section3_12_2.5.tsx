import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_5_1, Fig2_5_2 } from '../figures/Figures';

export default function AffineTheoremsMenelausCevaBarycentric() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                アフィン幾何の代表的な定理が、メネラウスの定理とチェバの定理です。どちらも三角形の辺を分ける比についての定理で、比はアフィン不変量ですから（Theorem 2.4-1）、アフィン幾何の定理として扱えます。この節では、三角形を基準とする座標系である重心座標を導入し、共線や共点の条件を行列式の計算に帰着させて、2 つの定理を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">重心座標</h2>

            <p className="leading-relaxed">
                アフィン独立な 3 点 <InlineMath math="A, B, C" /> は平面のアフィン座標系を与えます（Theorem 2.4-2）。点を <InlineMath math="A, B, C" /> のアフィン結合として表したときの係数を、その点の座標とします。
            </p>

            <ContentBox type="definition" title="Definition 2.5-1 (重心座標)">
                <p>平面のアフィン独立な 3 点 <InlineMath math="A, B, C" /> に対し、平面の任意の点 <InlineMath math="P" /> は</p>
                <BlockMath math="P = \alpha A + \beta B + \gamma C, \qquad \alpha + \beta + \gamma = 1" />
                <p>とただ 1 通りに表される。<InlineMath math="(\alpha, \beta, \gamma)" /> を <InlineMath math="P" /> の三角形 <InlineMath math="ABC" /> に関する<b>重心座標（barycentric coordinates）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (重心座標の計算)">
                <p><InlineMath math="A = (0, 0)" />、<InlineMath math="B = (4, 0)" />、<InlineMath math="C = (0, 4)" /> と <InlineMath math="P = (1, 2)" /> では、<InlineMath math="\overrightarrow{AP} = \beta\overrightarrow{AB} + \gamma\overrightarrow{AC}" /> より <InlineMath math="(1, 2) = (4\beta, 4\gamma)" />、<InlineMath math="\beta = 1/4" />、<InlineMath math="\gamma = 1/2" />、<InlineMath math="\alpha = 1 - 1/4 - 1/2 = 1/4" />。三角形 <InlineMath math="PBC" /> の面積は <InlineMath math="\frac{1}{2}|\det((3, -2), (-1, 2))| = 2" />、三角形 <InlineMath math="ABC" /> の面積は <InlineMath math="8" /> で、比 <InlineMath math="2/8 = 1/4" /> は <InlineMath math="\alpha" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例で見られた一致は、一般に成り立ちます。重心座標は、面積比として幾何学的に読み取れます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.5-1 (重心座標と面積比)">
                <p>点 <InlineMath math="P" /> の重心座標は、符号付き面積 <InlineMath math="[\,\cdot\,]" /> を用いて次で与えられる。</p>
                <BlockMath math="\alpha = \frac{[PBC]}{[ABC]}, \quad \beta = \frac{[APC]}{[ABC]}, \quad \gamma = \frac{[ABP]}{[ABC]}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[XYZ] = \frac{1}{2}\det(Y - X, Z - X)" /> と定める。<InlineMath math="\overrightarrow{AP} = \beta\overrightarrow{AB} + \gamma\overrightarrow{AC}" /> にクラメルの公式を用いると</p>
                <BlockMath math="\begin{aligned} \beta &= \frac{\det(\overrightarrow{AP}, \overrightarrow{AC})}{\det(\overrightarrow{AB}, \overrightarrow{AC})} = \frac{[APC]}{[ABC]} \\ \gamma &= \frac{\det(\overrightarrow{AB}, \overrightarrow{AP})}{\det(\overrightarrow{AB}, \overrightarrow{AC})} = \frac{[ABP]}{[ABC]} \end{aligned}" />
                <p>を得る。<InlineMath math="A" /> を原点に移して <InlineMath math="B = b" />、<InlineMath math="C = c" />、<InlineMath math="P = p" /> とすると、<InlineMath math="2[PBC] = \det(b - p, c - p) = \det(b, c) - \det(b, p) - \det(p, c)" /> であるから <InlineMath math="[PBC] = [ABC] - [ABP] - [APC]" />。<InlineMath math="\alpha = 1 - \beta - \gamma" /> に代入して <InlineMath math="\alpha = [PBC]/[ABC]" />。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                重心座標を使うと、三角形の重心に関する基本的な事実が簡単に証明できます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (三角形の重心)">
                <p>三角形 <InlineMath math="ABC" /> の 3 本の中線は 1 点 <InlineMath math="G = \frac{1}{3}(A + B + C)" /> で交わり、<InlineMath math="G" /> は各中線を頂点の側から <InlineMath math="2 : 1" /> に内分する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>辺 <InlineMath math="BC" /> の中点 <InlineMath math="M" /> の重心座標は <InlineMath math="(0, 1/2, 1/2)" /> である。直線 <InlineMath math="AM" /> は <InlineMath math="A = (1, 0, 0)" /> と <InlineMath math="M" /> を通り、点 <InlineMath math="(1 - t)A + tM = (1 - t, t/2, t/2)" /> の全体、すなわち <InlineMath math="\beta = \gamma" /> を満たす点の全体である。同様に、辺 <InlineMath math="CA" />、<InlineMath math="AB" /> の中点を通る中線はそれぞれ <InlineMath math="\gamma = \alpha" />、<InlineMath math="\alpha = \beta" /> を満たす点の全体である。3 つの条件を連立し <InlineMath math="\alpha + \beta + \gamma = 1" /> を用いると <InlineMath math="\alpha = \beta = \gamma = 1/3" /> を得て、3 中線は 1 点 <InlineMath math="G" /> で交わる。また <InlineMath math="G = \frac{1}{3}A + \frac{1}{3}(B + C) = \frac{1}{3}A + \frac{2}{3}M" /> で、<InlineMath math="AG : GM = 2 : 1" />。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.5-2 (中線の確認)">
                <p><InlineMath math="A = (0, 0)" />、<InlineMath math="B = (6, 0)" />、<InlineMath math="C = (0, 3)" /> では <InlineMath math="G = \frac{1}{3}(6, 3) = (2, 1)" />、辺 <InlineMath math="BC" /> の中点は <InlineMath math="M = (3, 3/2)" /> で、<InlineMath math="\frac{2}{3}M = (2, 1) = G" />、すなわち <InlineMath math="AG : GM = 2 : 1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<>三角形 <InlineMath math="A=(0,0),\,B=(6,0),\,C=(0,3)" /> の 3 本の中線と重心 <InlineMath math="G=(2,1)" />。</>}>
                <Fig2_5_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">メネラウスとチェバ</h2>

            <p className="leading-relaxed">
                辺の分け方を表す比には、向きを考えた符号付きの比が便利です。点が線分の内側にあるか外側にあるかを、符号で区別できます。
            </p>

            <ContentBox type="definition" title="Definition 2.5-2 (符号付き比)">
                <p>直線上の 3 点 <InlineMath math="A, P, B" />（<InlineMath math="P \neq B" />）に対し、</p>
                <BlockMath math="\overrightarrow{AP} = \lambda\overrightarrow{PB}" />
                <p>を満たす実数 <InlineMath math="\lambda" /> を<b>符号付き比（signed ratio）</b>といい、<InlineMath math="\overline{AP}/\overline{PB}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-3 (符号付き比の計算)">
                <p><InlineMath math="A = (0, 0)" />、<InlineMath math="B = (3, 0)" /> とする。<InlineMath math="P = (1, 0)" /> は線分 <InlineMath math="AB" /> の内部にあり <InlineMath math="\overrightarrow{AP} = (1, 0)" />、<InlineMath math="\overrightarrow{PB} = (2, 0)" /> より <InlineMath math="\overline{AP}/\overline{PB} = 1/2 > 0" />。<InlineMath math="P = (6, 0)" /> は外側にあり <InlineMath math="\overrightarrow{AP} = (6, 0)" />、<InlineMath math="\overrightarrow{PB} = (-3, 0)" /> より <InlineMath math="-2 < 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                メネラウスとチェバの定理は、どちらも「3 点が共線」「3 直線が共点」という条件を、3 つの比の積で述べます。その証明のために、まず共線条件を重心座標の行列式で表します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.5-2 (共線条件)">
                <p>三角形 <InlineMath math="ABC" /> に関する重心座標が <InlineMath math="(\alpha_i, \beta_i, \gamma_i)" />（<InlineMath math="i = 1, 2, 3" />）の 3 点が同一直線上にあるための必要十分条件は、次の行列式が <InlineMath math="0" /> になることである。座標を定数倍したものを用いてもよい。</p>
                <BlockMath math="\begin{vmatrix} \alpha_1 & \beta_1 & \gamma_1 \\ \alpha_2 & \beta_2 & \gamma_2 \\ \alpha_3 & \beta_3 & \gamma_3 \end{vmatrix} = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="P" /> に <InlineMath math="\hat{P} = (P, 1) \in \mathbb{R}^3" /> を対応させる。<InlineMath math="P = \alpha A + \beta B + \gamma C" />（<InlineMath math="\alpha + \beta + \gamma = 1" />）ならば <InlineMath math="\hat{P} = \alpha\hat{A} + \beta\hat{B} + \gamma\hat{C}" /> で、<InlineMath math="\hat{A}, \hat{B}, \hat{C}" /> は <InlineMath math="\mathbb{R}^3" /> の基底（アフィン独立性）であるから、<InlineMath math="(\alpha, \beta, \gamma)" /> は <InlineMath math="\hat{P}" /> の成分である。したがって行列式が <InlineMath math="0" /> であることは、<InlineMath math="\hat{P}_1, \hat{P}_2, \hat{P}_3" /> が一次従属であることと同値である。</p>
                <p>3 点が共線 <InlineMath math="P_i = P_0 + t_iv" /> ならば <InlineMath math="\hat{P}_i = \hat{P}_0 + t_i(v, 0)" /> は 2 つのベクトルの張る部分空間に入り、一次従属。逆に <InlineMath math="\sum c_i\hat{P}_i = 0" />（<InlineMath math="c_i" /> は自明でない）ならば、最後の成分から <InlineMath math="\sum c_i = 0" /> で、<InlineMath math="c_1(P_1 - P_0) + c_2(P_2 - P_0) = 0" /> かつ <InlineMath math="(c_1, c_2) \neq (0, 0)" />（そうでないと <InlineMath math="c_0 = 0" /> も従う）となり、<InlineMath math="P_1 - P_0" /> と <InlineMath math="P_2 - P_0" /> が平行、すなわち 3 点は共線である。定数倍は行列式を定数倍するだけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                準備ができたので、メネラウスの定理を証明します。以下、三角形 <InlineMath math="ABC" /> の辺の直線 <InlineMath math="BC, CA, AB" /> 上の、頂点でない点 <InlineMath math="D, E, F" /> に対し、3 つの符号付き比を <InlineMath math="x = \overline{BD}/\overline{DC}" />、<InlineMath math="y = \overline{CE}/\overline{EA}" />、<InlineMath math="z = \overline{AF}/\overline{FB}" /> と書きます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (メネラウスの定理)">
                <p>3 点 <InlineMath math="D, E, F" /> が同一直線上にあるための必要十分条件は、次が成り立つことである。</p>
                <BlockMath math="\frac{\overline{BD}}{\overline{DC}} \cdot \frac{\overline{CE}}{\overline{EA}} \cdot \frac{\overline{AF}}{\overline{FB}} = -1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\overrightarrow{BD} = x\overrightarrow{DC}" /> より <InlineMath math="D = (B + xC)/(1 + x)" /> で（<InlineMath math="x = -1" /> なら <InlineMath math="\overrightarrow{BC} = \overrightarrow{BD} + \overrightarrow{DC} = 0" /> となり不可能）、<InlineMath math="D" /> の重心座標は <InlineMath math="(0, 1, x)" /> に比例する。同様に <InlineMath math="E \sim (y, 0, 1)" />、<InlineMath math="F \sim (1, z, 0)" /> である。Proposition 2.5-2 により、<InlineMath math="D, E, F" /> が共線であることは次と同値である。</p>
                <BlockMath math="\begin{vmatrix} 0 & 1 & x \\ y & 0 & 1 \\ 1 & z & 0 \end{vmatrix} = 1 + xyz = 0" />
                <p>すなわち <InlineMath math="xyz = -1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                チェバの定理は、符号が逆の条件 <InlineMath math="xyz = 1" /> で、3 本の直線 <InlineMath math="AD, BE, CF" /> が 1 点で交わることを述べます。ただし、3 本が平行になる場合も同じ式で扱われます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.5-3 (チェバの定理)">
                <p>3 直線 <InlineMath math="AD, BE, CF" /> が 1 点で交わるか、または 3 本とも平行であるための必要十分条件は、次が成り立つことである。</p>
                <BlockMath math="\frac{\overline{BD}}{\overline{DC}} \cdot \frac{\overline{CE}}{\overline{EA}} \cdot \frac{\overline{AF}}{\overline{FB}} = 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直線 <InlineMath math="AD" /> は <InlineMath math="A = (1, 0, 0)" /> と <InlineMath math="D = \bigl(0, \frac{1}{1 + x}, \frac{x}{1 + x}\bigr)" /> を通る。条件 <InlineMath math="\gamma = x\beta" /> は <InlineMath math="\alpha + \beta + \gamma = 1" /> と合わせて直線を定め、その両点を満たすので、これが直線 <InlineMath math="AD" /> である。同様に直線 <InlineMath math="BE" /> は <InlineMath math="\alpha = y\gamma" />、直線 <InlineMath math="CF" /> は <InlineMath math="\beta = z\alpha" /> で与えられる。3 つの 1 次式をまとめた連立方程式</p>
                <BlockMath math="\begin{pmatrix} 0 & -x & 1 \\ 1 & 0 & -y \\ -z & 1 & 0 \end{pmatrix}\begin{pmatrix} \alpha \\ \beta \\ \gamma \end{pmatrix} = 0" />
                <p>が自明でない解をもつことは、係数行列の行列式 <InlineMath math="1 - xyz" /> が <InlineMath math="0" /> であることと同値である。解 <InlineMath math="(\alpha, \beta, \gamma)" /> の成分の和が <InlineMath math="0" /> でなければ、定数倍して和を <InlineMath math="1" /> にでき、3 直線の共通点が得られる。和が <InlineMath math="0" /> ならば、この解は、3 直線の共通の方向ベクトル（各直線の方向は成分の和が <InlineMath math="0" /> の斉次方程式の解）を与え、3 直線は平行である。逆に 3 直線が 1 点で交わるか平行ならば、同様に自明でない解が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な三角形で、メネラウスの定理を確かめます。
            </p>

            <ContentBox type="example" title="Example 2.5-4 (メネラウスの計算)">
                <p><InlineMath math="A = (0, 0)" />、<InlineMath math="B = (4, 0)" />、<InlineMath math="C = (0, 4)" /> と直線 <InlineMath math="x + 2y = 2" /> を考える。辺 <InlineMath math="AB" />（<InlineMath math="y = 0" />）との交点は <InlineMath math="F = (2, 0)" />、辺 <InlineMath math="CA" />（<InlineMath math="x = 0" />）との交点は <InlineMath math="E = (0, 1)" />、直線 <InlineMath math="BC" />（<InlineMath math="x + y = 4" />）との交点は <InlineMath math="D = (6, -2)" /> である。</p>
                <BlockMath math="\begin{aligned} \overrightarrow{BD} &= (2, -2) = -\tfrac{1}{3}(-6, 6) = -\tfrac{1}{3}\overrightarrow{DC}, \\ \overrightarrow{CE} &= (0, -3) = 3(0, -1) = 3\overrightarrow{EA}, \\ \overrightarrow{AF} &= (2, 0) = 1 \cdot (2, 0) = 1 \cdot \overrightarrow{FB} \end{aligned}" />
                <p>より <InlineMath math="x = -1/3" />、<InlineMath math="y = 3" />、<InlineMath math="z = 1" /> で <InlineMath math="xyz = -\frac{1}{3} \cdot 3 \cdot 1 = -1" /> となり、Theorem 2.5-2 と一致する。また重心の場合は <InlineMath math="x = y = z = 1" /> で、チェバの積は <InlineMath math="1" /> である（Theorem 2.5-1 と整合）。</p>
            </ContentBox>

            <Figure label="Figure 2.5-2" caption={<>三角形 <InlineMath math="ABC" /> と直線 <InlineMath math="x+2y=2" /> の 3 つの交点 <InlineMath math="D,E,F" />。</>}>
                <Fig2_5_2 />
            </Figure>

            <p className="leading-relaxed">
                この 2 つの定理の位置づけについて補足します。
            </p>

            <ContentBox type="remark" title="射影幾何との関係">
                <p>メネラウスの定理とチェバの定理は、アフィン幾何の定理として現れましたが、本来は射影幾何（Chapter 4、5）に属する定理です。チェバの定理で「3 直線が平行」になる場合は、射影平面では無限遠点で共点となる場合に当たり、メネラウスの定理の積 <InlineMath math="-1" /> とチェバの定理の積 <InlineMath math="1" /> の違いも、§5.1 の複比を使うと統一的に理解できます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>重心座標は、三角形を基準としたアフィン座標で、符号付き面積の比で与えられる（Proposition 2.5-1）。</li>
                    <li>三角形の 3 本の中線は重心で <InlineMath math="2 : 1" /> に交わる（Theorem 2.5-1）。</li>
                    <li>共線条件は重心座標の行列式 <InlineMath math="= 0" /> で表される（Proposition 2.5-2）。</li>
                    <li>メネラウスの定理は 3 つの符号付き比の積が <InlineMath math="-1" />、チェバの定理は積が <InlineMath math="1" /> である（Theorem 2.5-2、Theorem 2.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
