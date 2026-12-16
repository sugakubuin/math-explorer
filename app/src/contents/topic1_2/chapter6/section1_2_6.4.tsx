import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1, Fig6_4_2 } from '../figures/Figures';

export default function PolarAndOtherCoordinates() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「円」や「球」のような丸い対称性を持った積分領域に対しては、通常の直交座標 <InlineMath math="(x,y,z)" /> のまま計算すると（<InlineMath math="\sqrt{a^2 - x^2}" /> のような平方根が現れるなどして）積分が非常に難しくなります。
                前節で学んだヤコビアンを用いた変数変換を用いて、これらに特化した座標系（極座標、円柱座標、球座標）へ適宜変更することが、重積分を突破する定石です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 極座標
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">極座標（2次元）</h2>

            <p className="leading-relaxed">平面の点は、原点からの距離と向きでも指定できます。円の内部という領域は、直交座標では根号を含む範囲になりますが、この指定の仕方では、距離と角度がそれぞれ一定の範囲を動く、という単純な形になります。</p>

            <ContentBox type="definition" title="Definition 6.4-1 （極座標 / Polar coordinates）">
                <p>
                    <InlineMath math="xy" /> 平面上の点 <InlineMath math="(x,y)" /> を、原点からの距離 <InlineMath math="r" /> と、<InlineMath math="x" /> 軸の正の向きから測った角度（偏角） <InlineMath math="\theta" /> によって <InlineMath math="(r, \theta)" /> と表す。
                </p>
                <BlockMath math="x = r \cos \theta, \quad y = r \sin \theta" />
                <p>ここで <InlineMath math="r \ge 0" />、<InlineMath math="0 \le \theta < 2\pi" /> とする（原点では <InlineMath math="\theta" /> は定まらない）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 （極座標による点の表し方）">
                <p>
                    点 <InlineMath math="(1, 1)" /> は <InlineMath math="r = \sqrt{2}" />、<InlineMath math="\theta = \pi/4" />、点 <InlineMath math="(0, -2)" /> は <InlineMath math="r = 2" />、<InlineMath math="\theta = 3\pi/2" /> である。
                    円板 <InlineMath math="x^2 + y^2 \leq a^2" /> は、極座標では長方形 <InlineMath math="0 \le r \le a" />、<InlineMath math="0 \le \theta \le 2\pi" /> に対応する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">極座標を変数変換とみて、ヤコビアンを計算します。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 （極座標のヤコビアンと二重積分公式）">
                <p>
                    極座標変換のヤコビアンは <InlineMath math="J = r" /> である。したがって、<InlineMath math="xy" /> 平面の領域 <InlineMath math="D" /> が <InlineMath math="r\theta" /> 平面の領域 <InlineMath math="E" /> に対応するとき、連続関数 <InlineMath math="f" /> について次が成り立つ。
                </p>
                <BlockMath math="\begin{aligned} &\iint_D f(x,y) \, dx dy \\ &\quad = \iint_E f(r\cos\theta, r\sin\theta) \, r \, dr d\theta \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <BlockMath math="\begin{aligned} J &= \frac{\partial(x,y)}{\partial(r,\theta)} = \det \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix} \\ &= r(\cos^2\theta + \sin^2\theta) = r \end{aligned}" />
                <p>
                    であり、<InlineMath math="r \ge 0" /> なので <InlineMath math="|J| = r" /> である。これを Theorem 6.3-1 に代入すればよい。<InlineMath math="r\theta" /> 平面の領域 <InlineMath math="E" /> の内部では、<InlineMath math="r>0" /> かつ <InlineMath math="0<\theta<2\pi" /> で、変換は1対1で <InlineMath math="J = r \neq 0" /> である。<InlineMath math="E" /> の境界の線分（<InlineMath math="r = 0" />、<InlineMath math="\theta = 0" />、<InlineMath math="\theta = 2\pi" /> の部分など）は <InlineMath math="r\theta" /> 平面で面積 <InlineMath math="0" /> なので、積分には影響しない。そのため、<InlineMath math="\theta" /> の範囲を <InlineMath math="0 \le \theta < 2\pi" /> としても <InlineMath math="0 \le \theta \le 2\pi" /> としても、結果は同じである。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">因子 <InlineMath math="r" /> が現れる理由は、図から理解できます。角度の幅が同じでも、原点から遠い場所ほど、弧は長くなります。そのため、小さな扇形の一部の面積は、距離に比例して大きくなります。</p>

            <Figure label="Figure 6.4-1" caption={<>極座標 <InlineMath math="(r, \theta)" /> と、微小領域の面積。縦 <InlineMath math="dr" />、横 <InlineMath math="r\,d\theta" /> の長方形とみなせるので、<InlineMath math="dA \approx r\,dr\,d\theta" /> となる。</>}>
                <Fig6_4_1 />
            </Figure>

            <p className="leading-relaxed">極座標への変換を使って、具体的な積分を計算します。</p>

            <ContentBox type="example" title="Example 6.4-2 （ガウス積分）">
                <p>
                    <InlineMath math="\displaystyle I(R) = \int_{-R}^{R} e^{-x^2} dx" /> とおき、<InlineMath math="R \to \infty" /> での極限（広義積分、§3.7）として、<InlineMath math="\displaystyle \int_{-\infty}^\infty e^{-x^2} dx = \lim_{R \to \infty} I(R)" /> と定める（被積分関数が正なので、両端を別々に動かしても同じ値になる）。この値を求める。これを<strong>ガウス積分</strong>という。<InlineMath math="e^{-x^2}" /> の原始関数は具体的な式で表せない（§3.3）ので、1変数のままでは計算できない。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>まず、半径 <InlineMath math="a" /> の円板 <InlineMath math="B_a = \{x^2 + y^2 \le a^2\}" /> 上の積分を極座標で計算する。<InlineMath math="t = r^2" /> と置換して</p>
                <BlockMath math="\begin{aligned} \iint_{B_a} e^{-(x^2+y^2)} \, dx dy &= \int_0^{2\pi} \left( \int_0^a e^{-r^2} r \, dr \right) d\theta \\ &= 2\pi \cdot \frac{1}{2}\left(1 - e^{-a^2}\right) \\ &= \pi \left(1 - e^{-a^2}\right) \end{aligned}" />
                <p>
                    である。次に、正方形 <InlineMath math="S_R = [-R, R]^2" /> 上ではフビニの定理（Theorem 6.1-1）より
                </p>
                <BlockMath math="\begin{aligned} \iint_{S_R} e^{-(x^2+y^2)} \, dx dy &= \int_{-R}^{R} e^{-x^2} dx \int_{-R}^{R} e^{-y^2} dy \\ &= I(R)^2 \end{aligned}" />
                <p>
                    となる。<InlineMath math="B_R \subset S_R \subset B_{\sqrt{2}R}" /> で被積分関数は正なので
                </p>
                <BlockMath math="\pi\left(1 - e^{-R^2}\right) \leq I(R)^2 \leq \pi\left(1 - e^{-2R^2}\right)" />
                <p>
                    である。<InlineMath math="R \to \infty" /> とすると両端は <InlineMath math="\pi" /> に近づくので、はさみうちの原理より <InlineMath math="I(R)^2 \to \pi" />。<InlineMath math="I(R) > 0" /> なので
                </p>
                <BlockMath math="\int_{-\infty}^\infty e^{-x^2} dx = \sqrt{\pi}" />
                <p>を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">指数関数 <InlineMath math="e^{-x^2}" /> の原始関数は、具体的な式では表せません。それでも、2つの積を平面上の積分とみなして極座標に移すと、因子 <InlineMath math="r" /> が加わって置換積分ができ、値が求まります。円の要素が見えない積分から <InlineMath math="\pi" /> が現れる、印象的な例です。この積分は、統計学の正規分布などで使われます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 円柱座標
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">円柱座標（3次元）</h2>

            <p className="leading-relaxed">空間では、対称性の形に応じて2種類の座標を使い分けます。軸の周りに回転しても形が変わらない領域には円柱座標、中心の周りのどの回転でも変わらない領域には球座標が適しています。</p>

            <ContentBox type="definition" title="Definition 6.4-2 （円柱座標 / Cylindrical coordinates）">
                <p>
                    空間内の点 <InlineMath math="(x,y,z)" /> の <InlineMath math="(x,y)" /> 平面部分だけを極座標で表し、<InlineMath math="z" /> 軸はそのままとした座標系。
                </p>
                <BlockMath math="x = r \cos \theta, \quad y = r \sin \theta, \quad z = z" />
                <p>点を <InlineMath math="(r, \theta, z)" /> で表したものを<strong>円柱座標</strong>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-3 （円柱座標による表し方）">
                <p>
                    点 <InlineMath math="(1, 1, 3)" /> の円柱座標は <InlineMath math="(\sqrt{2}, \pi/4, 3)" /> である。半径 <InlineMath math="a" />、高さ <InlineMath math="h" /> の円柱 <InlineMath math="x^2 + y^2 \le a^2" />、<InlineMath math="0 \le z \le h" /> は、<InlineMath math="0 \le r \le a" />、<InlineMath math="0 \le \theta \le 2\pi" />、<InlineMath math="0 \le z \le h" /> に対応する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">円柱座標のヤコビアンも、極座標と同じになります。</p>

            <ContentBox type="proposition" title="Proposition 6.4-2 （円柱座標のヤコビアン）">
                <p>
                    円柱座標のヤコビアンは <InlineMath math="J = r" /> であり、三重積分では微小体積を
                </p>
                <BlockMath math="dx dy dz = r \, dr d\theta dz" />
                <p>
                    で置き換える（Theorem 6.3-2）。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3行3列の行列式の定義（§6.3）より</p>
                <BlockMath math="\begin{aligned} J &= \det \begin{pmatrix} \cos\theta & -r\sin\theta & 0 \\ \sin\theta & r\cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix} \\ &= \cos\theta \cdot r\cos\theta - (-r\sin\theta) \sin\theta = r \end{aligned}" />
                <p>である。<InlineMath math="r\theta z" /> 空間の領域の境界（<InlineMath math="r = 0" />、<InlineMath math="\theta = 0" />、<InlineMath math="\theta = 2\pi" /> の面など）は体積 <InlineMath math="0" /> なので、Theorem 6.3-2 の適用に影響しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円柱座標は、円柱形の領域や、<InlineMath math="z" /> 軸の周りで回転させた図形（回転体）の積分に適しています。例えば上の円柱の体積は <InlineMath math="\displaystyle \int_0^h \int_0^{2\pi} \int_0^a r \, dr d\theta dz = \pi a^2 h" /> となります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 球座標
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">球座標（3次元）</h2>

            <p className="leading-relaxed">球のように、中心からの距離だけで形が決まる領域には、地球の緯度・経度のように角度を2つ使う座標が便利です。</p>

            <ContentBox type="definition" title="Definition 6.4-3 （球座標 / Spherical coordinates）">
                <p>
                    空間内の点を、原点からの距離 <InlineMath math="r" /> と、<InlineMath math="z" /> 軸の正の向きから測った角度 <InlineMath math="\varphi" />（余緯度。北極からの角度にあたる）、および <InlineMath math="xy" /> 平面上での角度 <InlineMath math="\theta" />（経度に相当）で表した座標系 <InlineMath math="(r, \theta, \varphi)" />。
                </p>
                <BlockMath math="\begin{aligned} x &= r \sin \varphi \cos \theta, \\ y &= r \sin \varphi \sin \theta, \\ z &= r \cos \varphi \end{aligned}" />
                <p className="mt-2">範囲は <InlineMath math="r \ge 0" />、<InlineMath math="0 \le \theta < 2\pi" />、<InlineMath math="0 \le \varphi \le \pi" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-4 （球座標による表し方）">
                <p>
                    点 <InlineMath math="(0, 0, 2)" /> は <InlineMath math="r = 2" />、<InlineMath math="\varphi = 0" />（<InlineMath math="\theta" /> は任意）、点 <InlineMath math="(1, 0, 0)" /> は <InlineMath math="r = 1" />、<InlineMath math="\varphi = \pi/2" />、<InlineMath math="\theta = 0" /> である。
                    半径 <InlineMath math="R" /> の球 <InlineMath math="x^2 + y^2 + z^2 \le R^2" /> は、<InlineMath math="0 \le r \le R" /> と角度の全範囲に対応する。
                </p>
            </ContentBox>

            <Figure label="Figure 6.4-2" caption={<>円柱座標 <InlineMath math="(r, \theta, z)" /> と球座標 <InlineMath math="(\rho, \varphi, \theta)" />。球座標の <InlineMath math="\varphi" /> は <InlineMath math="z" /> 軸からの角、<InlineMath math="\theta" /> は <InlineMath math="xy" /> 平面での角である。</>}>
                <Fig6_4_2 />
            </Figure>

            <p className="leading-relaxed">球座標でのヤコビアンは、次のようになります。</p>

            <ContentBox type="proposition" title="Proposition 6.4-3 （球座標のヤコビアン）">
                <p>
                    変数の順を <InlineMath math="(r, \theta, \varphi)" /> とすると、球座標のヤコビアンは <InlineMath math="J = -r^2 \sin \varphi" /> である。
                    <InlineMath math="0 \le \varphi \le \pi" /> では <InlineMath math="\sin\varphi \ge 0" /> なので <InlineMath math="|J| = r^2 \sin\varphi" /> であり、三重積分では微小体積を次で置き換える。
                </p>
                <BlockMath math="dx dy dz = r^2 \sin \varphi \,\, dr d\theta d\varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>偏導関数を並べると</p>
                <BlockMath math="\begin{pmatrix} \sin\varphi\cos\theta & -r\sin\varphi\sin\theta & r\cos\varphi\cos\theta \\ \sin\varphi\sin\theta & r\sin\varphi\cos\theta & r\cos\varphi\sin\theta \\ \cos\varphi & 0 & -r\sin\varphi \end{pmatrix}" />
                <p>である。§6.3 の行列式の定義で1行目について展開すると、3つの項はそれぞれ</p>
                <BlockMath math="\begin{aligned} &-r^2 \sin^3\varphi \cos^2\theta, \\ &-r^2 \sin\varphi \sin^2\theta, \\ &-r^2 \sin\varphi \cos^2\varphi \cos^2\theta \end{aligned}" />
                <p>
                    となる。<InlineMath math="\sin^2\varphi + \cos^2\varphi = 1" />、<InlineMath math="\cos^2\theta + \sin^2\theta = 1" /> を使って足すと、<InlineMath math="J = -r^2 \sin\varphi" /> を得る。<InlineMath math="r\theta\varphi" /> 空間の領域の境界（<InlineMath math="r = 0" />、<InlineMath math="\theta = 0, 2\pi" />、<InlineMath math="\varphi = 0, \pi" /> の面など）は体積 <InlineMath math="0" /> で、内部では <InlineMath math="J \neq 0" /> なので、Theorem 6.3-2 を適用できる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球座標を使って、球の体積を求めてみます。</p>

            <ContentBox type="example" title="Example 6.4-5 （球の体積の計算）">
                <p>
                    半径 <InlineMath math="R" /> の球 <InlineMath math="V" /> の体積 <InlineMath math="v" /> を積分で求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    積分領域 <InlineMath math="V" /> は球全体である。球座標に変換すると、各変数が定数の区間を動く領域になる。<br />
                    <InlineMath math="0 \le r \le R" />、 <InlineMath math="0 \le \theta \le 2\pi" />、 <InlineMath math="0 \le \varphi \le \pi" />。
                </p>
                <p>
                    体積は関数値 <InlineMath math="1" /> の三重積分で求まるため、微小体積要素を <InlineMath math="r^2 \sin \varphi \, dr d\theta d\varphi" /> に置き換えて、
                </p>
                <BlockMath math="\begin{aligned} v &= \iiint_V 1 \, dx dy dz \\ &= \int_0^{2\pi} d\theta \int_0^\pi d\varphi \int_0^R (r^2 \sin \varphi) \, dr \end{aligned}" />
                <p>
                    被積分関数が各変数の関数の積で、積分区間も定数なので、それぞれの積分の積として計算できる。
                </p>
                <BlockMath math="\begin{aligned} v &= \left( \int_0^{2\pi} d\theta \right) \left( \int_0^\pi \sin \varphi \, d\varphi \right) \\ &\quad \cdot \left( \int_0^R r^2 \, dr \right) \end{aligned}" />
                <p>各括弧を計算する：</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="\displaystyle \int_0^{2\pi} 1 \, d\theta = [\theta]_0^{2\pi} = 2\pi" /></li>
                    <li><InlineMath math="\displaystyle \int_0^\pi \sin \varphi \, d\varphi = [-\cos \varphi]_0^\pi = -(-1) - (-1) = 2" /></li>
                    <li><InlineMath math="\displaystyle \int_0^R r^2 \, dr = \left[\frac{1}{3}r^3\right]_0^R = \frac{1}{3}R^3" /></li>
                </ul>
                <p>したがって、すべて掛け合わせると</p>
                <BlockMath math="v = 2\pi \cdot 2 \cdot \frac{1}{3}R^3 = \frac{4}{3} \pi R^3" />
                <p>となり、球の体積の公式が導かれた。</p>
            </ContentBox>

            <p className="leading-relaxed">結果は、§3.6 で回転体として求めた球の体積と一致します。同じ量を違う方法で計算して一致することは、よい検算になります。</p>

            <ContentBox type="remark" title="球座標の記号の流儀">
                <p>
                    球座標で2つの角度にどの文字を使うかは、本によって異なります。この節では <InlineMath math="z" /> 軸からの角を <InlineMath math="\varphi" />、<InlineMath math="xy" /> 平面での角を <InlineMath math="\theta" /> としましたが、物理学の本では逆に <InlineMath math="z" /> 軸からの角を <InlineMath math="\theta" /> とすることが多くあります。
                    距離を <InlineMath math="\rho" /> と書く流儀もあります。ほかの本を読むときは、どの角がどの意味かを最初に確かめてください。
                </p>
            </ContentBox>

            <p className="leading-relaxed">これで本トピックは終わりです。1変数で学んだ、細かく分けて足し合わせて極限をとるという考え方が、多変数でもそのまま通用することを確かめました。この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円対称性がある二重積分では<strong>極座標</strong> <InlineMath math="(r, \theta)" /> に変換し、<InlineMath math="dxdy" /> を <InlineMath math="r \, dr d\theta" /> に置き換える（Proposition 6.4-1）。これを利用してガウス積分が解ける（Example 6.4-2）。</li>
                    <li><InlineMath math="z" /> 軸対称な三重積分では<strong>円柱座標</strong> <InlineMath math="(r, \theta, z)" /> に変換し、<InlineMath math="dxdydz" /> を <InlineMath math="r \, dr d\theta dz" /> に置き換える（Proposition 6.4-2）。</li>
                    <li>球対称な三重積分（半径が一定など）では<strong>球座標</strong> <InlineMath math="(r, \theta, \varphi)" /> に変換し、<InlineMath math="dxdydz" /> を <InlineMath math="r^2 \sin \varphi \, dr d\theta d\varphi" /> に置き換える（Proposition 6.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
