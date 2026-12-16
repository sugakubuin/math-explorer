import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function GreensTheoremProof() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.1 で述べたグリーンの定理の証明を完成させます。鍵になるのは、<InlineMath math="P" /> の項と <InlineMath math="Q" /> の項を別々に扱い、それぞれをフビニの定理と1変数の微分積分学の基本定理に帰着させることです。後半では、定理をより一般の領域に広げます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縦線型・横線型領域での証明</h2>

            <p className="leading-relaxed">定理の式は、<InlineMath math="P" /> に関する部分と <InlineMath math="Q" /> に関する部分の和です。それぞれを別々に示せば十分です。<InlineMath math="P" /> の項には <InlineMath math="y" /> に関する偏微分が現れるので、先に <InlineMath math="y" /> で積分できる形に領域を表すと都合がよくなります。<InlineMath math="Q" /> の項では、変数の役割が入れ替わります。</p>

            <p>
                まず、Theorem 4.1-1 で用いた領域の型に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (縦線型領域と横線型領域)">
                <p><InlineMath math="g_1 \le g_2" /> を <InlineMath math="[a, b]" /> 上の連続関数とし、</p>
                <BlockMath math="D = \{(x, y) \mid a \le x \le b,\ g_1(x) \le y \le g_2(x)\}" />
                <p className="mt-2">の境界が区分的に滑らかな単純閉曲線であるとき、<InlineMath math="D" /> を<b>縦線型領域（vertically simple region）</b>という。<InlineMath math="x" /> と <InlineMath math="y" /> の役割を入れ替えたもの <InlineMath math="\{c \le y \le d,\ k_1(y) \le x \le k_2(y)\}" /> を<b>横線型領域（horizontally simple region）</b>という。縦線型かつ横線型である領域を<b>単純領域（simple region）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (単純領域の例と反例)">
                <p>(1) 単位円板は <InlineMath math="-\sqrt{1 - x^2} \le y \le \sqrt{1 - x^2}" /> と <InlineMath math="-\sqrt{1 - y^2} \le x \le \sqrt{1 - y^2}" /> の2通りに表せるので、単純領域である。</p>
                <p className="mt-2">(2) 三角形 <InlineMath math="\{0 \le y \le x \le 1\}" /> は、<InlineMath math="0 \le x \le 1" />、<InlineMath math="0 \le y \le x" /> と、<InlineMath math="0 \le y \le 1" />、<InlineMath math="y \le x \le 1" /> の2通りに表せるので、単純領域である。</p>
                <p className="mt-2">(3) 円環 <InlineMath math="\{1 \le x^2 + y^2 \le 4\}" /> と直線 <InlineMath math="x = 0" /> の共通部分は2つの線分 <InlineMath math="-2 \le y \le -1" />、<InlineMath math="1 \le y \le 2" /> に分かれるので、縦線型ではない。同様に横線型でもない。</p>

            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>単純領域の例と反例。単位円板と三角形 <InlineMath math="0\le y\le x\le 1" /> は縦線型であり、円環は直線 <InlineMath math="x=0" /> との共通部分が2つの線分に分かれるので縦線型でない。</>}>
                <Fig4_2_1 />
            </Figure>

            <p>
                縦線型領域では、<InlineMath math="P" /> の項について次が成り立ちます。
            </p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (縦線型領域での等式)">
                <p><InlineMath math="D" /> を縦線型領域、<InlineMath math="P" /> を <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級関数とすると</p>
                <BlockMath math="\iint_D \frac{\partial P}{\partial y}\,dx\,dy = -\oint_{\partial D} P\,dx" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>フビニの定理（微分積分学）で <InlineMath math="y" /> について先に積分し、微分積分学の基本定理を用いると</p>
                <BlockMath math="\begin{aligned} \iint_D \frac{\partial P}{\partial y}\,dx\,dy &= \int_a^b \left(\int_{g_1(x)}^{g_2(x)} \frac{\partial P}{\partial y}\,dy\right)dx \\ &= \int_a^b \Big(P(x, g_2(x)) - P(x, g_1(x))\Big)\,dx \end{aligned}" />
                <p className="mt-2">である。一方、正の向きの境界 <InlineMath math="\partial D" /> は次の4つの部分からなる：下の境界 <InlineMath math="C_1" />（グラフ <InlineMath math="y = g_1(x)" /> を左から右へ）、右の線分 <InlineMath math="C_2" />（<InlineMath math="x = b" /> を下から上へ）、上の境界 <InlineMath math="C_3" />（グラフ <InlineMath math="y = g_2(x)" /> を右から左へ）、左の線分 <InlineMath math="C_4" />（<InlineMath math="x = a" /> を上から下へ）。<InlineMath math="C_2" />、<InlineMath math="C_4" /> は点に退化していてもよい。</p>
                <p className="mt-2"><InlineMath math="C_2" />、<InlineMath math="C_4" /> 上では <InlineMath math="x" /> が一定なので <InlineMath math="x'(t) = 0" /> であり、<InlineMath math="P\,dx" /> の積分は <InlineMath math="0" /> である。<InlineMath math="C_1" /> を区分的に滑らかなパラメータ表示 <InlineMath math="(x(t), g_1(x(t)))" />（<InlineMath math="\alpha \le t \le \beta" />、<InlineMath math="x(\alpha) = a" />、<InlineMath math="x(\beta) = b" />）で表すと、<InlineMath math="x \mapsto P(x, g_1(x))" /> は連続なので、置換積分より</p>
                <BlockMath math="\begin{aligned} \int_{C_1} P\,dx &= \int_\alpha^\beta P(x(t), g_1(x(t)))\,x'(t)\,dt \\ &= \int_a^b P(x, g_1(x))\,dx \end{aligned}" />
                <p className="mt-2">である。同様に、<InlineMath math="C_3" /> は <InlineMath math="x" /> が <InlineMath math="b" /> から <InlineMath math="a" /> へ動くので <InlineMath math="\displaystyle \int_{C_3} P\,dx = -\int_a^b P(x, g_2(x))\,dx" /> である。よって</p>
                <BlockMath math="\begin{aligned} \oint_{\partial D} P\,dx &= \int_a^b \Big(P(x, g_1(x)) - P(x, g_2(x))\Big)\,dx \\ &= -\iint_D \frac{\partial P}{\partial y}\,dx\,dy \end{aligned}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                横線型領域では、<InlineMath math="Q" /> の項について同様の等式が成り立ちます。ただし符号が異なります。
            </p>

            <ContentBox type="lemma" title="Lemma 4.2-2 (横線型領域での等式)">
                <p><InlineMath math="D" /> を横線型領域、<InlineMath math="Q" /> を <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級関数とすると</p>
                <BlockMath math="\iint_D \frac{\partial Q}{\partial x}\,dx\,dy = \oint_{\partial D} Q\,dy" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D = \{c \le y \le d,\ k_1(y) \le x \le k_2(y)\}" /> とする。フビニの定理で <InlineMath math="x" /> について先に積分すると</p>
                <BlockMath math="\iint_D \frac{\partial Q}{\partial x}\,dx\,dy = \int_c^d \Big(Q(k_2(y), y) - Q(k_1(y), y)\Big)\,dy" />
                <p className="mt-2">である。正の向きの境界では、右の境界 <InlineMath math="x = k_2(y)" /> は下から上へ（<InlineMath math="y" /> が <InlineMath math="c" /> から <InlineMath math="d" /> へ）、左の境界 <InlineMath math="x = k_1(y)" /> は上から下へたどられる。上下の水平な線分上では <InlineMath math="dy = 0" /> である。Lemma 4.2-1 の証明と同じ置換積分により</p>
                <BlockMath math="\begin{aligned} \oint_{\partial D} Q\,dy &= \int_c^d Q(k_2(y), y)\,dy \\ &\quad - \int_c^d Q(k_1(y), y)\,dy \end{aligned}" />
                <p className="mt-2">となり、主張を得る。Lemma 4.2-1 と符号が逆になるのは、縦線型では引かれる側の下の境界が <InlineMath math="x" /> の増加方向にたどられるのに対し、横線型では足される側の右の境界が <InlineMath math="y" /> の増加方向にたどられるためである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの補題の符号の違いは、境界を反時計回りにたどるという同じ約束から生じます。下側の境界は <InlineMath math="x" /> が増える向きに、右側の境界は <InlineMath math="y" /> が増える向きにたどります。下側が <InlineMath math="y" /> の小さい側、右側が <InlineMath math="x" /> の大きい側であることが、符号の違いになります。</p>

            <p>
                Lemma 4.2-1 を具体的な領域で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (三角形での確認)">
                <p>三角形 <InlineMath math="D = \{0 \le y \le x \le 1\}" /> で <InlineMath math="P = y^2" /> とする。左辺は</p>
                <BlockMath math="\iint_D 2y\,dx\,dy = \int_0^1 \int_0^x 2y\,dy\,dx = \int_0^1 x^2\,dx = \frac{1}{3}" />
                <p className="mt-2">である。境界は <InlineMath math="(0, 0) \to (1, 0) \to (1, 1) \to (0, 0)" /> とたどる。下の辺では <InlineMath math="P = 0" />、右の辺では <InlineMath math="dx = 0" /> である。斜辺 <InlineMath math="(1 - t, 1 - t)" />（<InlineMath math="0 \le t \le 1" />）では <InlineMath math="P\,dx = (1 - t)^2 \cdot (-1)\,dt" /> なので、<InlineMath math="\displaystyle \oint_{\partial D} P\,dx = -\int_0^1 (1 - t)^2\,dt = -1/3" /> である。よって <InlineMath math="\displaystyle -\oint_{\partial D} P\,dx = 1/3" /> となり、左辺と一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の領域への拡張</h2>

            <p>
                円環のように単純領域でない領域でも、いくつかの単純領域に切り分けられればグリーンの定理が成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (分割できる領域でのグリーンの定理)">
                <p>有界閉領域 <InlineMath math="D" /> が、有限個の単純領域 <InlineMath math="D_1, \ldots, D_m" /> に分割されているとする。すなわち <InlineMath math="D = D_1 \cup \cdots \cup D_m" /> であり、<InlineMath math="i \neq j" /> のとき <InlineMath math="D_i \cap D_j" /> は <InlineMath math="D_i, D_j" /> の境界の一部に含まれるとする。<InlineMath math="P, Q" /> を <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級関数とすると、グリーンの定理</p>
                <BlockMath math="\oint_{\partial D} P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="D_k" /> に Theorem 4.1-1 を適用して <InlineMath math="k = 1, \ldots, m" /> について加える。右辺の和は、<InlineMath math="D_i \cap D_j" /> が面積 <InlineMath math="0" /> の集合なので <InlineMath math="\displaystyle \iint_D" /> に等しい。左辺の和に現れる各 <InlineMath math="\partial D_k" /> は、<InlineMath math="\partial D" /> の一部と、他の小領域との共通の境界（切れ目）からなる。切れ目の曲線は隣り合う2つの小領域の境界に属し、それぞれの小領域を左手に見る向きでたどられるので、2回の線積分は互いに逆向きである。Proposition 3.3-1 (2) よりこれらは打ち消し合う。残るのは <InlineMath math="\partial D" /> の部分であり、そこでは各 <InlineMath math="D_k" /> の正の向きと <InlineMath math="D" /> の正の向きが一致するので、左辺の和は <InlineMath math="\displaystyle \oint_{\partial D}" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分割の議論で重要なのは、隣り合う部分の共通の境界が、互いに逆向きに2回たどられることです。その線積分は打ち消し合い、もとの領域の境界の分だけが残ります。二重積分のほうは、各部分の値を足せば全体の値になります。</p>

            <p>
                円環で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.2-3 (円環での確認)">
                <p>円環 <InlineMath math="D = \{1 \le x^2 + y^2 \le 4\}" /> は、座標軸で4つの部分に切り分けると、それぞれが単純領域になる。例えば第1象限の部分は、<InlineMath math="0 \le x \le 1" /> では <InlineMath math="\sqrt{1 - x^2} \le y \le \sqrt{4 - x^2}" />、<InlineMath math="1 \le x \le 2" /> では <InlineMath math="0 \le y \le \sqrt{4 - x^2}" /> と表され、縦線型である。<InlineMath math="P = -y" />、<InlineMath math="Q = x" /> とすると、右辺は被積分関数が <InlineMath math="2" /> なので、面積 <InlineMath math="4\pi - \pi = 3\pi" /> の <InlineMath math="2" /> 倍で <InlineMath math="6\pi" /> である。左辺は、外側の円を反時計回りにたどると <InlineMath math="x\,dy - y\,dx = 4\,dt" /> より <InlineMath math="8\pi" />、内側の円を時計回りにたどると <InlineMath math="-2\pi" /> であり、合計 <InlineMath math="6\pi" /> となって一致する。</p>

            </ContentBox>

            <p>
                本節では、扱う領域を具体的な形に制限しました。その理由を補足します。
            </p>

            <ContentBox type="remark" title="ジョルダン曲線定理">
                <p>「平面上の単純閉曲線は、平面を内側と外側の2つに分ける」という事実は直感的には明らかに見えますが、一般の連続な単純閉曲線に対する証明は難しく、ジョルダン曲線定理と呼ばれます。さらに、内側の領域が有限個の単純領域に分割できるとは限りません。本トピックでは、扱う領域を単純領域やそれに分割できる領域に限ることで、この問題を避けています。ジョルダン曲線定理は位相幾何学で扱います。</p>

            </ContentBox>

            <p className="leading-relaxed">全体を小片に分けて、内部の境界を打ち消し合わせるという考え方は、空間の積分定理を理解するときにも役立ちます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>縦線型領域では <InlineMath math="\displaystyle \iint_D P_y\,dx\,dy = -\oint_{\partial D} P\,dx" />、横線型領域では <InlineMath math="\displaystyle \iint_D Q_x\,dx\,dy = \oint_{\partial D} Q\,dy" /> が成り立ち、これらを組み合わせるとグリーンの定理が得られる。</li>
                    <li>証明はフビニの定理と微分積分学の基本定理に帰着する。縦・横の線分上では <InlineMath math="dx = 0" /> や <InlineMath math="dy = 0" /> となって寄与しない。</li>
                    <li>単純領域に分割できる領域では、内部の切れ目上の線積分が打ち消し合うので、グリーンの定理が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
