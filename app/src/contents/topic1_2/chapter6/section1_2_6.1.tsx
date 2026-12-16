import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function DoubleIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">1変数の定積分は、曲線の下側の面積を表していました。これを2変数関数に広げると、曲面の下側の体積を表す積分が得られます。本章では、この多変数関数の積分である重積分（Multiple Integral）と、その具体的な計算方法を学びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 二重積分の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">二重積分の定義</h2>

            <p>
                「細かく分割して足し合わせる」というリーマン和の考え方を、1次元の区間から2次元の領域へと拡張します。
            </p>

            <p className="leading-relaxed">違いは、積分する範囲の形にあります。1次元では区間だけを考えれば十分でしたが、平面の領域には、長方形、円、三角形など、様々な形があります。そのため、関数だけでなく、領域の形が計算の難しさを左右します。</p>

            <ContentBox type="definition" title="Definition 6.1-1 （二重リーマン積分 / Double Integral）">
                <p>
                    <InlineMath math="xy" /> 平面上の有界な閉領域 <InlineMath math="D" /> 上で定義された関数 <InlineMath math="f(x, y)" /> を考える。
                    領域 <InlineMath math="D" /> を小さな小領域 <InlineMath math="\Delta S_1, \Delta S_2, \dots, \Delta S_n" /> に分割し、それぞれの面積を <InlineMath math="\Delta A_i" /> とする。
                    各小領域から代表点 <InlineMath math="(x_i, y_i)" /> を選び、<strong>リーマン和</strong>
                </p>
                <BlockMath math="\sum_{i=1}^n f(x_i, y_i) \Delta A_i" />
                <p>
                    を作る。小領域の大きさ（小領域に含まれる2点の距離の上限で、小領域の<strong>直径</strong>という）の最大値を限りなく <InlineMath math="0" /> に近づけたとき、分割の仕方や代表点の選び方によらずリーマン和が一定の値に近づくならば、関数 <InlineMath math="f" /> は領域 <InlineMath math="D" /> 上で<strong>積分可能</strong>であるという。<br />
                    この極限値を <InlineMath math="f(x,y)" /> の <InlineMath math="D" /> 上の<strong>二重積分</strong>といい、次のように表す。
                </p>
                <BlockMath math="\iint_D f(x, y) \, dx dy \quad \text{または} \quad \iint_D f(x, y) \, dA" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 （リーマン和による二重積分の計算）">
                <p>
                    <InlineMath math="D = [0, 1] \times [0, 1]" />（<InlineMath math="0 \leq x \leq 1" />、<InlineMath math="0 \leq y \leq 1" /> の正方形）上で <InlineMath math="f(x, y) = xy" /> を考える。<InlineMath math="D" /> を縦横 <InlineMath math="n" /> 等分して <InlineMath math="n^2" /> 個の小正方形（面積 <InlineMath math="1/n^2" />）に分け、各小正方形の右上の角 <InlineMath math="(i/n, j/n)" /> を代表点にとると
                </p>
                <BlockMath math="\begin{aligned} \sum_{i=1}^n \sum_{j=1}^n \frac{i}{n} \cdot \frac{j}{n} \cdot \frac{1}{n^2} &= \left( \frac{1}{n^2} \sum_{i=1}^n i \right)^2 \\ &= \left( \frac{n+1}{2n} \right)^2 \to \frac{1}{4} \end{aligned}" />
                <p>
                    となる。<InlineMath math="f" /> は連続なので積分可能であることが知られており（1変数の Theorem 3.2-1 と同様）、<InlineMath math="\displaystyle \iint_D xy \, dx dy = \frac{1}{4}" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">1変数の定積分が面積を表したように、二重積分は体積を表します。</p>

            <ContentBox type="remark" title="二重積分の幾何学的な意味">
                <p>
                    <InlineMath math="f(x,y) \ge 0" /> のとき、<InlineMath math="f(x_i, y_i) \Delta A_i" /> は「底面積が <InlineMath math="\Delta A_i" />、高さが <InlineMath math="f(x_i, y_i)" /> の細長い直方体の体積」を表します。<br />
                    これを極限まで足し合わせた二重積分 <InlineMath math="\displaystyle \iint_D f(x, y) \, dx dy" /> は、領域 <InlineMath math="D" /> の上と曲面 <InlineMath math="z = f(x,y)" /> の下で囲まれた<strong>立体の体積</strong>になります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">次の性質は、和の極限として定義されたことから従います。1変数の定積分がもつ性質と、同じ形をしています。以下、関数は積分可能とします。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 （二重積分の線形性と大小比較）">
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>
                        <strong>線形性：</strong><br />
                        <BlockMath math="\begin{aligned} &\iint_D \{ \alpha f(x,y) + \beta g(x,y) \} \, dx dy \\ = &\  \alpha \iint_D f(x,y) \, dx dy + \beta \iint_D g(x,y) \, dx dy\end{aligned}" />
                    </li>
                    <li>
                        <strong>面積との関係：</strong> <InlineMath math="f(x,y) = 1" /> を積分すると、領域 <InlineMath math="D" /> の<strong>面積</strong>になる。<br />
                        <BlockMath math="\iint_D 1 \, dx dy = (\text{領域 } D \text{ の面積})" />
                    </li>
                    <li>
                        <strong>領域の分割（加法性）：</strong> 領域 <InlineMath math="D" /> を <InlineMath math="D_1" /> と <InlineMath math="D_2" /> に（境界を除いて重ならないように）分割したとき、<br />
                        <BlockMath math="\begin{aligned} &\iint_D f(x,y) \, dx dy \\ = &\  \iint_{D_1} f(x,y) \, dx dy + \iint_{D_2} f(x,y) \, dx dy\end{aligned}" />
                    </li>
                    <li>
                        <strong>大小比較：</strong> <InlineMath math="D" /> 上で常に <InlineMath math="f(x, y) \geq g(x, y)" /> ならば、
                        <BlockMath math="\iint_D f(x,y) \, dx dy \geq \iint_D g(x,y) \, dx dy" />
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    線形性と大小比較は、同じ分割と代表点に対するリーマン和について同じ関係が成り立つことから、極限をとって得られる（1変数の Proposition 3.2-1、3.2-2 と同じ議論）。
                    <InlineMath math="f = 1" /> のリーマン和は小領域の面積の和で、つねに <InlineMath math="D" /> の面積に等しい。
                    加法性は、<InlineMath math="D_1" /> と <InlineMath math="D_2" /> の境界に沿った分割を使うと、リーマン和が2つの部分に分かれることから得られる。境界にまたがる小領域の扱いなど細部の議論は微分積分学II で行う。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 累次積分とフビニの定理
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">累次積分とフビニの定理</h2>

            <p>
                極限を用いた定義の通りに計算するのは現実的ではありません。
                二重積分を「1変数の積分を2回繰り返す（累次積分）」ことで計算可能にする大定理が<strong>フビニの定理</strong>です。
            </p>

            <p className="leading-relaxed">考え方は、パンを薄く切って体積を求めるのと同じです。<InlineMath math="x" /> を固定して切ると、断面の面積は <InlineMath math="y" /> についての1変数の積分で表されます。その断面積を、<InlineMath math="x" /> の方向に積分すれば、全体の体積になります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 （フビニの定理 / Fubini's Theorem）">
                <p>
                    積分領域 <InlineMath math="D" /> が長方形領域 <InlineMath math="D = \{ (x,y) \mid a \le x \le b, \, c \le y \le d \}" /> であり、関数 <InlineMath math="f(x,y)" /> が <InlineMath math="D" /> 上で連続であるとき、二重積分はどちらの変数から積分しても等しい。
                </p>
                <BlockMath math="\begin{aligned} \iint_D f(x, y) \, dx dy &= \int_a^b \left( \int_c^d f(x,y) \, dy \right) dx \\ &= \int_c^d \left( \int_a^b f(x,y) \, dx \right) dy\end{aligned}" />
                <p className="mt-2">
                    内側の積分では、偏微分のときと同様に、もう一方の変数を定数とみなして1変数の積分を行う。このように1変数の積分を繰り返したものを<strong>累次積分</strong>（るいじせきぶん）という。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    <InlineMath math="[a, b]" /> と <InlineMath math="[c, d]" /> をそれぞれ分割して <InlineMath math="D" /> を小長方形 <InlineMath math="[x_{i-1}, x_i] \times [y_{j-1}, y_j]" /> に分け、代表点を <InlineMath math="(\xi_i, \eta_j)" /> とする。リーマン和は
                </p>
                <BlockMath math="\sum_{i} \left( \sum_{j} f(\xi_i, \eta_j) \Delta y_j \right) \Delta x_i" />
                <p>
                    と並べ替えられる。かっこの中は、<InlineMath math="x = \xi_i" /> を固定した1変数関数のリーマン和なので、分割が細かければ <InlineMath math="\displaystyle A(\xi_i) = \int_c^d f(\xi_i, y)\,dy" /> に近い。すると全体は <InlineMath math="A(x)" /> のリーマン和に近く、<InlineMath math="\displaystyle \int_a^b A(x)\,dx" /> に近づく。
                    「近い」ことを分割によらず一様に保証するには、連続関数の一様連続性（§3.2 で連続関数の積分可能性の証明に使った性質）が必要で、その詳細は微分積分学II で扱う。和を <InlineMath math="j" /> について先にまとめれば、もう一方の順序の式が得られる。
                </p>
                <p>
                    幾何学的には、<InlineMath math="A(x)" /> は <InlineMath math="x" /> を固定して立体を切ったときの切り口の面積であり、それを <InlineMath math="x" /> について積分すると体積になる、という §3.6 の体積の求め方と同じ考え方である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">長方形の上の積分で、2つの順序の結果が一致することを確かめます。</p>

            <ContentBox type="example" title="Example 6.1-2 （長方形上の累次積分）">
                <p>
                    <InlineMath math="D = [0, 1] \times [0, 2]" /> 上で <InlineMath math="\displaystyle \iint_D (x + y) \, dx dy" /> を求める。先に <InlineMath math="y" /> で積分すると
                </p>
                <BlockMath math="\int_0^1 \left[ xy + \frac{y^2}{2} \right]_{y=0}^{y=2} dx = \int_0^1 (2x + 2) \, dx = 3" />
                <p>
                    である。先に <InlineMath math="x" /> で積分すると <InlineMath math="\displaystyle \int_0^2 \left( \frac{1}{2} + y \right) dy = 1 + 2 = 3" /> となり、一致する。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 一般的な領域での累次積分
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">一般的な領域での積分と積分順序の交換</h2>

            <p>
                長方形でない一般的な領域 <InlineMath math="D" /> でも、同様に累次積分に直すことができます。領域の境界が関数で表される場合、内側の積分の区間は<strong>変数を含む式</strong>になります。
            </p>

            <ContentBox type="definition" title="Definition 6.1-2 （縦線領域と横線領域）">
                <p>
                    連続関数 <InlineMath math="g_1(x) \leq g_2(x)" /> を用いて
                </p>
                <BlockMath math="D = \{ (x, y) \mid a \le x \le b, \ g_1(x) \le y \le g_2(x) \}" />
                <p>
                    と表される領域を<strong>縦線領域</strong>という。同様に、連続関数 <InlineMath math="h_1(y) \leq h_2(y)" /> を用いて <InlineMath math="c \le y \le d" />、<InlineMath math="h_1(y) \le x \le h_2(y)" /> と表される領域を<strong>横線領域</strong>という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 （三角形の領域）">
                <p>
                    3点 <InlineMath math="(0, 0), (1, 0), (1, 1)" /> を頂点とする三角形は、<InlineMath math="0 \le x \le 1" />、<InlineMath math="0 \le y \le x" /> と表せるので縦線領域であり、<InlineMath math="0 \le y \le 1" />、<InlineMath math="y \le x \le 1" /> とも表せるので横線領域でもある。
                </p>
            </ContentBox>

            <p className="leading-relaxed">このような領域では、長方形の場合と同じように累次積分で計算できます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-2 （縦線領域・横線領域での累次積分）">
                <p><InlineMath math="f(x, y)" /> を <InlineMath math="D" /> 上の連続関数とする。<InlineMath math="D" /> が上の縦線領域ならば</p>
                <BlockMath math="\begin{aligned} &\iint_D f(x,y) \, dx dy \\ &\quad = \int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x,y) \, dy \right) dx \end{aligned}" />
                <p>であり（先に <InlineMath math="y" />、後から <InlineMath math="x" /> で積分する）、<InlineMath math="D" /> が上の横線領域ならば</p>
                <BlockMath math="\begin{aligned} &\iint_D f(x,y) \, dx dy \\ &\quad = \int_c^d \left( \int_{h_1(y)}^{h_2(y)} f(x,y) \, dx \right) dy \end{aligned}" />
                <p>である（先に <InlineMath math="x" />、後から <InlineMath math="y" /> で積分する）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    縦線領域の場合を考える。<InlineMath math="D" /> を含む長方形 <InlineMath math="R = [a, b] \times [c, d]" /> をとり、<InlineMath math="D" /> の外では <InlineMath math="0" /> とした関数 <InlineMath math="\tilde{f}" /> を考えると、<InlineMath math="D" /> 上の積分は <InlineMath math="R" /> 上の <InlineMath math="\tilde{f}" /> の積分に等しい。
                    <InlineMath math="\tilde{f}" /> に Theorem 6.1-1 と同じ議論を使うと、<InlineMath math="x" /> を固定した内側の積分は <InlineMath math="\tilde{f} = 0" /> の部分を除いて <InlineMath math="g_1(x)" /> から <InlineMath math="g_2(x)" /> までの積分になり、主張の式を得る。
                    <InlineMath math="\tilde{f}" /> は <InlineMath math="D" /> の境界で連続でないので、この議論を正当化するには、境界の曲線の面積が <InlineMath math="0" /> であることを使う。その詳細は微分積分学II で扱う。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>同じ領域 <InlineMath math="D" /> を、縦の線分で切る場合と、横の線分で切る場合。どちらで切るかによって、累次積分の順序と積分範囲が決まる。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">積分順序の交換を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-4 （積分順序の交換とその効果）">
                <p>
                    <InlineMath math="\displaystyle I = \int_0^1 \left( \int_y^1 e^{x^2} \, dx \right) dy" /> を計算せよ。
                    ただし、<InlineMath math="e^{x^2}" /> の原始関数は、これまでに学んだ関数の組み合わせでは表せない（§3.3）ので、このままの順序では内側の積分が計算できない。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    まず積分領域 <InlineMath math="D" /> を図示（特定）する。<br />
                    与えられた式から、<InlineMath math="D" /> は <InlineMath math="0 \le y \le 1, \,\, y \le x \le 1" /> である。<br />
                    これを <InlineMath math="x" /> を外側に持ってきて「縦線領域」として表し直すと、<InlineMath math="x" /> の範囲は <InlineMath math="0 \le x \le 1" /> であり、各 <InlineMath math="x" /> において <InlineMath math="y" /> は <InlineMath math="0 \le y \le x" /> を動く。<br />
                    すなわち <InlineMath math="D = \{ (x,y) \mid 0 \le x \le 1, \, 0 \le y \le x \}" /> と同じ領域である。
                </p>
                <p>この順序で累次積分を書き直して計算する：</p>
                <BlockMath math="\begin{aligned} I &= \int_0^1 \left( \int_0^x e^{x^2} \, dy \right) dx \\ &= \int_0^1 \Big[ e^{x^2} y \Big]_{y=0}^{y=x} \, dx \\ &= \int_0^1 x e^{x^2} \, dx \end{aligned}" />
                <p>
                    ここで <InlineMath math="u = x^2" /> と置換積分すると <InlineMath math="du = 2x \, dx" /> なので：
                </p>
                <BlockMath math="I = \frac{1}{2} \int_0^1 e^u \, du = \frac{1}{2} \Big[ e^u \Big]_0^1 = \frac{e - 1}{2}" />
                <p>順序を交換したことで、積分を実行できた。</p>
            </ContentBox>

            <p className="leading-relaxed">この例では、もとの順序のままでは、内側の積分の原始関数を具体的な式で表せません。順序を入れ替えると、内側で生じる因子 <InlineMath math="x" /> が、外側の積分をちょうど置換積分できる形にします。順序を変えるときは、式を形式的に入れ替えるのではなく、領域の図を描いて、区間を読み直すことが大切です。この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平面上の領域 <InlineMath math="D" /> における極限和として<strong>二重積分</strong>が定義され、曲面下の体積を表す（Definition 6.1-1）。</li>
                    <li><strong>フビニの定理</strong>により、二重積分は1変数関数の積分を2回繰り返す（累次積分）ことで計算できる（Theorem 6.1-1）。</li>
                    <li>長方形でない領域では、内側の積分区間が関数の式となる。積分の計算が困難な場合は、<strong>積分順序の交換</strong>（領域 <InlineMath math="D" /> の記述し直し）によって計算可能になることが多い（Example 6.1-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
