import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig12_4_1 } from '../figures/Figures';

export default function Section2_2_12_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                解析学における「基本定理」は、常に「領域全体での積分（高次元）」と「その境界での積分（低次元）」を結びつける役割を果たします。
                1次元の場合の「関数の積分は、両端点（境界）での値の差に等しい」という微分積分学の基本定理を、2次元（平面）に拡張した最初の偉大な定理が<strong>グリーンの定理</strong>です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グリーンの定理</h2>

            <ContentBox type="theorem" title="Theorem 12.4-1 (グリーンの定理)">
                <p><InlineMath math="D \subset \mathbb{R}^2" /> を有界閉領域とし、その境界 <InlineMath math="\partial D" /> は区分的に滑らかな曲線（複数の成分をもってもよい）からなるとする。さらに <InlineMath math="D" /> は、内部が互いに交わらない有限個の閉領域 <InlineMath math="D_1, \dots, D_m" /> に分割でき、各 <InlineMath math="D_k" /> は縦線領域でもあり横線領域でもあるとする。<InlineMath math="\partial D" /> の向きは、領域 <InlineMath math="D" /> を左に見ながら進む向き（正の向き）とする。</p>
                <p className="mt-2"><InlineMath math="P(x,y)" />、<InlineMath math="Q(x,y)" /> が <InlineMath math="D" /> を含む開集合上で <InlineMath math="C^1" /> 級ならば、次の等式が成り立つ：</p>
                <BlockMath math="\oint_{\partial D}(P\,dx + Q\,dy) = \iint_D\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="D" /> が縦線領域 <InlineMath math="D = \{(x,y) : a \le x \le b,\ y_1(x) \le y \le y_2(x)\}" /> でもあり横線領域でもある場合を示す（<InlineMath math="y_1, y_2" /> は区分的に <InlineMath math="C^1" /> 級）。</p>
                <p className="mt-2"><InlineMath math="P" /> の部分。フビニの定理と微分積分学の基本定理より</p>
                <BlockMath math="\begin{aligned} &\iint_D\left(-\frac{\partial P}{\partial y}\right)dx\,dy \\ &\quad = -\int_a^b\Big[P(x, y_2(x)) - P(x, y_1(x))\Big]dx \\ &\quad = \int_a^b P(x, y_1(x))\,dx - \int_a^b P(x, y_2(x))\,dx \end{aligned}" />
                <p className="mt-2">である。一方、<InlineMath math="\partial D" /> は、下側の曲線 <InlineMath math="y = y_1(x)" />（<InlineMath math="x" /> が <InlineMath math="a" /> から <InlineMath math="b" /> へ）、右側の線分 <InlineMath math="x = b" />、上側の曲線 <InlineMath math="y = y_2(x)" />（<InlineMath math="x" /> が <InlineMath math="b" /> から <InlineMath math="a" /> へ）、左側の線分 <InlineMath math="x = a" /> からなる。縦の線分上では <InlineMath math="dx = 0" /> なので <InlineMath math="\displaystyle\int P\,dx = 0" /> であり、</p>
                <BlockMath math="\begin{aligned} \oint_{\partial D}P\,dx &= \int_a^b P(x, y_1(x))\,dx \\ &\quad + \int_b^a P(x, y_2(x))\,dx \\ &= -\iint_D\frac{\partial P}{\partial y}\,dx\,dy \end{aligned} \tag{1}" />
                <p className="mt-2">を得る。</p>
                <p className="mt-2"><InlineMath math="Q" /> の部分。<InlineMath math="D" /> を横線領域 <InlineMath math="D = \{(x,y) : c \le y \le d,\ x_1(y) \le x \le x_2(y)\}" /> とみて同様に計算する。右側の曲線 <InlineMath math="x = x_2(y)" /> は上向き（<InlineMath math="y" /> が <InlineMath math="c" /> から <InlineMath math="d" /> へ）、左側の曲線 <InlineMath math="x = x_1(y)" /> は下向きにたどり、横の線分上では <InlineMath math="dy = 0" /> であるから</p>
                <BlockMath math="\begin{aligned} \oint_{\partial D}Q\,dy &= \int_c^d Q(x_2(y), y)\,dy \\ &\quad - \int_c^d Q(x_1(y), y)\,dy \\ &= \iint_D\frac{\partial Q}{\partial x}\,dx\,dy \end{aligned} \tag{2}" />
                <p className="mt-2">となる。式 (1) と式 (2) を足せば、この場合の等式が得られる。</p>
                <p className="mt-2">一般の <InlineMath math="D" /> は、<InlineMath math="D_1, \dots, D_m" /> に分割される。各 <InlineMath math="D_k" /> に上の結果を適用して足し合わせる。二重積分の和は <InlineMath math="D" /> 上の二重積分に等しい。また、隣り合う <InlineMath math="D_k" /> の共通の境界は、それぞれの正の向きで逆向きにたどられるので、線積分の和では打ち消し合い、残るのは <InlineMath math="\partial D" /> 上の線積分だけである。よって等式が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 12.4-1" caption={<>グリーンの定理。領域 <InlineMath math="D" /> の境界 <InlineMath math="\partial D" /> は、領域を左に見て、反時計回りに向きを付ける。</>}>
                <Fig12_4_1 />
            </Figure>

            <p>
                定理の主張を、具体的な領域と関数で確かめます。
            </p>

            <ContentBox type="example" title="Example 12.4-1 (グリーンの定理の確認)">
                <p>単位円板 <InlineMath math="D" /> で <InlineMath math="P = -y" />、<InlineMath math="Q = x" /> とする。境界 <InlineMath math="(\cos t, \sin t)" />（<InlineMath math="0 \le t \le 2\pi" />）上で <InlineMath math="\displaystyle\oint P\,dx + Q\,dy = \int_0^{2\pi}\big(\sin^2 t + \cos^2 t\big)\,dt = 2\pi" /> である。一方、<InlineMath math="Q_x - P_y = 1 - (-1) = 2" /> であるから <InlineMath math="\displaystyle\iint_D 2\,dx\,dy = 2\pi" /> であり、両辺は一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.4-2 (閉曲線に沿った線積分の計算)">
                <p><InlineMath math="C" /> を正方形 <InlineMath math="[0,1]^2" /> の境界（反時計回り）として、<InlineMath math="\displaystyle\oint_C(x^2y\,dx + xy^2\,dy)" /> を求める。<InlineMath math="P = x^2y" />、<InlineMath math="Q = xy^2" /> であり、<InlineMath math="Q_x - P_y = y^2 - x^2" /> であるから、グリーンの定理より <InlineMath math="\displaystyle\iint_{[0,1]^2}(y^2 - x^2)\,dx\,dy = \frac{1}{3} - \frac{1}{3} = 0" /> を得る。</p>
            </ContentBox>

            <p>
                最後に、この定理の意味を整理しておきます。
            </p>

            <ContentBox type="remark" title="グリーンの定理の意味と一般性">
                <p><InlineMath math="Q_x = P_y" /> ならば、グリーンの定理より閉曲線に沿った線積分は <InlineMath math="0" /> になります。これが、平面における保存力場の判定条件 <InlineMath math="Q_x = P_y" /> の根拠です。また、グリーンの定理は、ストークスの定理や発散定理（ベクトル解析）の2次元版にあたります。なお、定理の仮定にある「縦線領域でも横線領域でもある領域に分割できる」という条件は、円板、長方形、多角形、円環など、通常扱う領域ではすべて満たされます。任意の単純閉曲線で囲まれた領域への一般化には、位相的な議論が追加で必要になります。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">面積の計算への応用</h2>

            <p>
                グリーンの定理は、二重積分を線積分に（あるいはその逆に）変換する強力なツールです。
                二重積分で面積を求めるとき、被積分関数は常に <InlineMath math="1" /> です（<InlineMath math="\displaystyle \iint_D 1 \, dx \, dy = \mathrm{Area}(D)" />）。
                もし <InlineMath math="\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1" /> となるような <InlineMath math="P, Q" /> をうまく選べば、<strong>境界の線積分だけで図形の面積が求まる</strong>ことになります。
            </p>

            <ContentBox type="corollary" title="Corollary 12.4-1 (線積分による面積の公式)">
                <p>
                    領域 <InlineMath math="D" /> の面積 <InlineMath math="S" /> は、その正の向きの境界 <InlineMath math="\partial D" /> 上の線積分を用いて次のように計算できる：
                </p>
                <BlockMath math="S = \oint_{\partial D} x \, dy = -\oint_{\partial D} y \, dx = \frac{1}{2}\oint_{\partial D} (x \, dy - y \, dx)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 12.4-1 において、<InlineMath math="(P, Q) = (0, x)" />、<InlineMath math="(-y, 0)" />、<InlineMath math="\left(-\dfrac{y}{2}, \dfrac{x}{2}\right)" /> とおくと、いずれの場合も <InlineMath math="Q_x - P_y = 1" /> である。したがって、それぞれ</p>
                <BlockMath math="\begin{aligned} \oint_{\partial D}x\,dy &= \iint_D 1\,dx\,dy, \\ -\oint_{\partial D}y\,dx &= \iint_D 1\,dx\,dy, \\ \frac{1}{2}\oint_{\partial D}(x\,dy - y\,dx) &= \iint_D 1\,dx\,dy \end{aligned}" />
                <p className="mt-2">となり、右辺は <InlineMath math="D" /> の面積 <InlineMath math="S" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式を、具体的な曲線で囲まれた領域の面積に適用します。
            </p>

            <ContentBox type="example" title="Example 12.4-3 (楕円の面積)">
                <p>
                    楕円 <InlineMath math="\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1" /> の面積 <InlineMath math="S" /> を求める。
                </p>
                <p className="font-bold text-slate-700 dark:text-slate-300 mt-4">[解答]</p>
                <p className="mt-2">
                    境界である楕円の周は、パラメータ <InlineMath math="t \in [0, 2\pi]" /> を用いて正の向き（反時計回り）に
                </p>
                <BlockMath math="x(t) = a \cos t, \quad y(t) = b \sin t" />
                <p className="mt-2">
                    と表される。<InlineMath math="dx = -a \sin t \, dt, \, dy = b \cos t \, dt" /> であるから、線積分による面積公式の第3式を用いると、
                </p>
                <BlockMath math="\begin{aligned}
                                    S &= \frac{1}{2}\oint_{\partial D} (x \, dy - y \, dx) \\
                                    &= \frac{1}{2} \int_0^{2\pi} \big[ (a \cos t)(b \cos t) - (b \sin t)(-a \sin t) \big] \, dt \\
                                    &= \frac{1}{2} \int_0^{2\pi} ab (\cos^2 t + \sin^2 t) \, dt \\
                                    &= \frac{1}{2} \int_0^{2\pi} ab \, dt \\
                                    &= \frac{1}{2} ab [t]_0^{2\pi} = \pi ab
                                \end{aligned}" />
                <p className="mt-2">
                    二重積分の変数変換（ヤコビアンの計算）を用いずとも、1変数の積分のみで楕円の面積が求まった。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.4-4 (アステロイドの面積)">
                <p>アステロイド <InlineMath math="x = a\cos^3 t" />、<InlineMath math="y = a\sin^3 t" />（<InlineMath math="0 \le t \le 2\pi" />）で囲まれた領域の面積を求める。<InlineMath math="x' = -3a\cos^2 t\sin t" />、<InlineMath math="y' = 3a\sin^2 t\cos t" /> であり、<InlineMath math="xy' - yx' = 3a^2\sin^2 t\cos^2 t(\cos^2 t + \sin^2 t) = 3a^2\sin^2 t\cos^2 t = \dfrac{3a^2}{4}\sin^2 2t" /> である。よって</p>
                <BlockMath math="S = \frac{1}{2}\int_0^{2\pi}\frac{3a^2}{4}\sin^2 2t\,dt = \frac{3a^2}{8}\cdot\pi = \frac{3\pi a^2}{8}" />
                <p className="mt-2">である。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「グリーンの定理」について見てきました。最後に、要点をまとめておきます。
            </p>

            <ContentBox type="note" title="§12.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>線積分・面積分は、通常の定積分・二重積分を「曲がった空間（多様体）」上に拡張した概念である。</li>
                    <li>保存力場におけるベクトル場の線積分は、ポテンシャル関数の両端での値の差となり、経路に依存しない。これは微分積分学の基本定理の自然な拡張である。</li>
                    <li>グリーンの定理は「領域全体での二重積分」と「境界に沿う線積分」を結びつける。これは「内部の回転（微小な渦）の総和は、境界に沿う巨視的な循環に等しい」というストークスの定理（次章で扱う）の2次元版である。</li>
                    <li>グリーンの定理を面積の計算に応用すると、境界の線積分だけで楕円やアステロイドの面積が求まる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
