import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function SolidAngleAndInverseSquare() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.2 で、逆二乗則の場 <InlineMath math="\mathbf{r}/r^3" /> は原点以外で発散が <InlineMath math="0" /> であることを見ました。それにもかかわらず、原点を囲む閉曲面を通る流束は <InlineMath math="0" /> になりません。本節では、この現象を立体角の概念を使って説明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">立体角</h2>

            <p>
                平面角を空間に一般化したのが立体角です。
            </p>

            <ContentBox type="definition" title="Definition 6.4-1 (立体角)">
                <p><InlineMath math="S" /> を原点を通らない向きつき曲面とする。</p>
                <BlockMath math="\Omega = \iint_S \frac{\mathbf{r} \cdot \mathbf{n}}{r^3}\,dS" />
                <p className="mt-2">を、原点から見た <InlineMath math="S" /> の<b>立体角（solid angle）</b>という。立体角の単位を<b>ステラジアン（steradian、sr）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (球面と球冠の立体角)">
                <p>(1) 原点中心、半径 <InlineMath math="R" /> の球面を外向きに向きづけると、<InlineMath math="\mathbf{n} = \mathbf{r}/R" /> なので <InlineMath math="\mathbf{r} \cdot \mathbf{n}/r^3 = R/R^3 = 1/R^2" /> である。立体角は <InlineMath math="(1/R^2) \cdot 4\pi R^2 = 4\pi" /> であり、半径によらない。</p>
                <p className="mt-2">(2) 同じ球面のうち天頂角 <InlineMath math="\phi \le \alpha" /> の部分（球冠）の立体角は</p>
                <BlockMath math="\int_0^{2\pi}\int_0^\alpha \frac{1}{R^2} \cdot R^2\sin\phi\,d\phi\,d\theta = 2\pi(1 - \cos\alpha)" />
                <p className="mt-2">である。<InlineMath math="\alpha = \pi/2" />（半球面）では <InlineMath math="2\pi" />、<InlineMath math="\alpha = \pi" /> では <InlineMath math="4\pi" /> になる。</p>

            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>球冠の立体角。天頂角 <InlineMath math="\phi\le\alpha" /> の部分（赤）の立体角は <InlineMath math="2\pi(1-\cos\alpha)" /> である。</>}>
                <Fig6_4_1 />
            </Figure>

            <p className="leading-relaxed">定義の被積分関数は、面積要素を原点からの距離の2乗で割り、法線と位置ベクトルのなす角の余弦を掛けた形です。遠い面ほど小さく見え、斜めから見た面ほど細く見えることを表しています。</p>

            <p>
                立体角の幾何学的な意味は、平面角との類推で理解できます。
            </p>

            <ContentBox type="remark" title="単位球面への投影としての立体角">
                <p>平面角（ラジアン）は、角を単位円で切り取った弧の長さです。同じように、曲面 <InlineMath math="S" /> が原点に対してなす立体角は、原点と <InlineMath math="S" /> の各点を結ぶ半直線が単位球面を切り取る部分の面積に（向きを考慮して）等しくなります。被積分関数の <InlineMath math="\mathbf{r} \cdot \mathbf{n}/r^3" /> は、面積要素 <InlineMath math="dS" /> を原点方向から見た見かけの面積 <InlineMath math="(\mathbf{r} \cdot \mathbf{n}/r)\,dS" /> に縮め、さらに距離の2乗で割って単位球面上の面積に換算したものです。空全体は <InlineMath math="4\pi" /> ステラジアンです。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">立体角は、原点からの見え方で決まります。原点から出る半直線と1回だけ交わり、向きのそろった面ならば、同じ方向の範囲を覆う限り、遠くにあっても近くにあっても同じ値になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">逆二乗則の場の流束</h2>

            <p>
                立体角は、逆二乗則の場 <InlineMath math="\mathbf{r}/r^3" /> の流束そのものです。まず発散を確認します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (逆二乗則の場の発散)">
                <p><InlineMath math="\mathbf{F} = \mathbf{r}/r^3" /> は <InlineMath math="\mathbb{R}^3 \setminus \{\mathbf{0}\}" /> 上の <InlineMath math="C^1" /> 級ベクトル場であり、そこで <InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r = \sqrt{x^2 + y^2 + z^2}" /> は <InlineMath math="\mathbf{r} \neq \mathbf{0}" /> で <InlineMath math="C^\infty" /> 級なので、<InlineMath math="\mathbf{F}" /> の各成分も <InlineMath math="C^\infty" /> 級である。Example 1.4-4 で <InlineMath math="n = -3" /> とすると、<InlineMath math="\mathrm{div}(r^{-3}\mathbf{r}) = (-3 + 3)r^{-3} = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                発散が <InlineMath math="0" /> でも、原点を囲むかどうかで流束が変わります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (逆二乗則の場の流束)">
                <p><InlineMath math="V" /> を標準領域（または標準領域に分割できる有界閉領域）とし、原点は <InlineMath math="\partial V" /> 上にないとする。<InlineMath math="\mathbf{F} = \mathbf{r}/r^3" /> の <InlineMath math="\partial V" /> を通る外向き流束は</p>
                <p className="mt-2">(1) 原点が <InlineMath math="V" /> の外部にあれば <InlineMath math="0" /> である。</p>
                <p className="mt-2">(2) 原点が <InlineMath math="V" /> の内部にあり、十分小さい <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="V" /> から原点中心、半径 <InlineMath math="\varepsilon" /> の開球を除いた立体 <InlineMath math="V_\varepsilon" /> も標準領域に分割できるならば、<InlineMath math="4\pi" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="V" /> は原点を含まない閉集合なので、<InlineMath math="\mathbb{R}^3 \setminus \{\mathbf{0}\}" /> は <InlineMath math="V" /> を含む開集合であり、<InlineMath math="\mathbf{F}" /> はその上で <InlineMath math="C^1" /> 級である。Theorem 6.2-1 と Proposition 6.4-1 より、流束は <InlineMath math="\displaystyle \iiint_V 0\,dV = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="V_\varepsilon" /> は原点を含まないので、(1) と同様に <InlineMath math="V_\varepsilon" /> の境界を通る外向き流束は <InlineMath math="0" /> である。<InlineMath math="V_\varepsilon" /> の境界は <InlineMath math="\partial V" /> と球面 <InlineMath math="S_\varepsilon = \{r = \varepsilon\}" /> からなり、<InlineMath math="S_\varepsilon" /> 上での <InlineMath math="V_\varepsilon" /> の外向き法線は原点を向く <InlineMath math="-\hat{\mathbf{e}}_r" /> である。よって</p>
                <BlockMath math="0 = \iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} - \iint_{S_\varepsilon} \mathbf{F} \cdot \hat{\mathbf{e}}_r\,dS" />
                <p className="mt-2">である。Example 6.4-1 (1) より第2項の積分は <InlineMath math="4\pi" /> なので、<InlineMath math="\displaystyle \iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} = 4\pi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明では、原点のまわりの小さな球をくり抜いて、発散定理が使える領域を作ります。残った領域では発散が <InlineMath math="0" /> なので、外側の面の流束は、小さな球面の流束に等しくなります。小さな球面の流束は直接計算でき、半径によらず <InlineMath math="4\pi" /> です。</p>

            <p>
                原点を囲む閉曲面の形によらず流束が <InlineMath math="4\pi" /> になるのは、どんな閉曲面も原点から見て空全体を覆っているからです。
            </p>

            <ContentBox type="example" title="Example 6.4-2 (立方体を通る流束)">
                <p>立方体 <InlineMath math="V = [-1, 1]^3" /> は原点を内部に含み、<InlineMath math="V_\varepsilon" />（<InlineMath math="\varepsilon < 1" />）も座標平面で8つに切り分ければ標準領域に分割できる。よって Theorem 6.4-1 より <InlineMath math="\mathbf{r}/r^3" /> の外向き流束は <InlineMath math="4\pi" /> である。立方体の6つの面は、座標軸の入れ替えと符号の反転によって互いに移り合い、この変換で <InlineMath math="\mathbf{r}/r^3" /> も対応して移るので、各面を通る流束は等しい。したがって各面が原点に対してなす立体角は <InlineMath math="4\pi/6 = 2\pi/3" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.4-3 (点電荷の電束)">
                <p>原点にある点電荷 <InlineMath math="Q" /> がつくる電場は <InlineMath math="\mathbf{E} = (Q/(4\pi\varepsilon_0))\,\mathbf{r}/r^3" /> である。Theorem 6.4-1 より、点電荷を内部に含む閉曲面を通る電束は、曲面の形によらず</p>
                <BlockMath math="\frac{Q}{4\pi\varepsilon_0} \cdot 4\pi = \frac{Q}{\varepsilon_0}" />
                <p className="mt-2">であり、点電荷を含まない閉曲面では <InlineMath math="0" /> である。これは、点電荷に対するガウスの法則（Theorem 6.3-2 の積分形）にほかならない。</p>

            </ContentBox>

            <p>
                原点での「湧き出し」は、通常の関数では表せない形で集中しています。
            </p>

            <ContentBox type="remark" title="デルタ関数との関係">
                <p><InlineMath math="\mathbf{r}/r^3" /> の発散は原点以外で <InlineMath math="0" /> なのに、原点を囲む閉曲面の流束は <InlineMath math="4\pi" /> です。これは、湧き出しのすべてが原点の1点に集中していることを意味します。物理学ではこれを <InlineMath math="\mathrm{div}(\mathbf{r}/r^3) = 4\pi\delta(\mathbf{r})" /> と書き、<InlineMath math="\delta" /> をディラックのデルタ関数と呼びます。デルタ関数は通常の関数ではなく、測度や超関数として扱う必要があります。その厳密な取り扱いは測度論やフーリエ解析で学びます。</p>

            </ContentBox>

            <p className="leading-relaxed">特異点をもつ場に積分定理を使うときは、まず特異点を除いた領域で考えます。</p>
            <p className="leading-relaxed">どの点が特異点かを、最初に確認してください。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>立体角は <InlineMath math="\displaystyle \Omega = \iint_S \mathbf{r} \cdot \mathbf{n}/r^3\,dS" /> であり、単位球面に投影した部分の面積に等しい。球冠の立体角は <InlineMath math="2\pi(1 - \cos\alpha)" />、全空間は <InlineMath math="4\pi" /> である。</li>
                    <li><InlineMath math="\mathbf{r}/r^3" /> は原点以外で発散が <InlineMath math="0" /> である。</li>
                    <li>閉曲面を通る <InlineMath math="\mathbf{r}/r^3" /> の流束は、原点が内部にあれば <InlineMath math="4\pi" />、外部にあれば <InlineMath math="0" /> である。証明では原点のまわりの小球をくり抜いて発散定理を使う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
