import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1, Fig4_3_2 } from '../figures/Figures';

export default function AreaFormulas() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                グリーンの定理の右辺の被積分関数 <InlineMath math="\partial Q/\partial x - \partial P/\partial y" /> が <InlineMath math="1" /> になるように <InlineMath math="P, Q" /> を選ぶと、左辺の線積分は領域の面積を与えます。本節では、この面積公式とその応用を扱います。以下、領域 <InlineMath math="D" /> はグリーンの定理が成り立つもの（単純領域、またはそれに分割できる領域）とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線積分による面積公式</h2>

            <p className="leading-relaxed">面積は二重積分で定義される量ですが、グリーンの定理を使うと、境界の情報だけで計算できます。被積分関数が定数 <InlineMath math="1" /> になる <InlineMath math="P, Q" /> の選び方は1通りではないので、公式も複数あります。問題に合わせて、計算が簡単になるものを選びます。</p>

            <p>
                面積を境界上の線積分で表す公式です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (線積分による面積公式)">
                <p>グリーンの定理が成り立つ有界閉領域 <InlineMath math="D" /> の面積 <InlineMath math="|D|" /> は</p>
                <BlockMath math="|D| = \oint_{\partial D} x\,dy = -\oint_{\partial D} y\,dx = \frac{1}{2}\oint_{\partial D} (x\,dy - y\,dx)" />
                <p className="mt-2">で与えられる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P = 0" />、<InlineMath math="Q = x" /> とすると <InlineMath math="\partial Q/\partial x - \partial P/\partial y = 1" /> なので、グリーンの定理より <InlineMath math="\displaystyle \oint_{\partial D} x\,dy = \iint_D 1\,dx\,dy = |D|" /> である。<InlineMath math="P = -y" />、<InlineMath math="Q = 0" /> としても被積分関数は <InlineMath math="1" /> なので、<InlineMath math="\displaystyle -\oint_{\partial D} y\,dx = |D|" /> である。3つ目の式は、この2つの平均である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                3つ目の対称な形が、計算では便利なことが多いです。
            </p>

            <ContentBox type="example" title="Example 4.3-1 (楕円の面積)">
                <p>楕円 <InlineMath math="x^2/a^2 + y^2/b^2 \le 1" /> の境界を <InlineMath math="(a\cos t, b\sin t)" />（<InlineMath math="0 \le t \le 2\pi" />）と表すと</p>
                <BlockMath math="x\,dy - y\,dx = (a\cos t \cdot b\cos t + b\sin t \cdot a\sin t)\,dt = ab\,dt" />
                <p className="mt-2">なので、面積は <InlineMath math="(1/2) \cdot 2\pi ab = \pi ab" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (アステロイドの面積)">
                <p>アステロイド <InlineMath math="(a\cos^3 t, a\sin^3 t)" />（<InlineMath math="0 \le t \le 2\pi" />、<InlineMath math="a > 0" />）の囲む領域の面積を求める。<InlineMath math="dx = -3a\cos^2 t\sin t\,dt" />、<InlineMath math="dy = 3a\sin^2 t\cos t\,dt" /> なので</p>
                <BlockMath math="\begin{aligned} x\,dy - y\,dx &= 3a^2(\cos^4 t\sin^2 t + \sin^4 t\cos^2 t)\,dt \\ &= 3a^2\sin^2 t\cos^2 t\,dt = \frac{3a^2}{4}\sin^2 2t\,dt \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\displaystyle \int_0^{2\pi} \sin^2 2t\,dt = \pi" /> なので、面積は <InlineMath math="(1/2) \cdot (3a^2/4) \cdot \pi = 3\pi a^2/8" /> である。境界は <InlineMath math="t = 0, \pi/2, \pi, 3\pi/2" /> で尖点をもつが、区分的に滑らかである。</p>

            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>アステロイド <InlineMath math="(a\cos^3t,a\sin^3t)" />（<InlineMath math="a=1" />）。尖点を4つもち、囲む面積は <InlineMath math="3\pi a^2/8" /> である。</>}>
                <Fig4_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">境界がパラメータ表示されている場合には、面積公式を使うと、領域を不等式で表し直す必要がありません。楕円やアステロイドのように、<InlineMath math="y" /> を <InlineMath math="x" /> の式で解くと根号が現れる図形では、特に有効です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">多角形の面積</h2>

            <p>
                境界が線分からなる多角形では、面積公式は頂点の座標だけの式になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (多角形の面積公式（靴ひもの公式）)">
                <p>頂点 <InlineMath math="(x_1, y_1), \ldots, (x_m, y_m)" /> を反時計回りに結んだ単純多角形を <InlineMath math="D" /> とし、<InlineMath math="D" /> にグリーンの定理が成り立つとする。<InlineMath math="(x_{m+1}, y_{m+1}) = (x_1, y_1)" /> とおくと、<InlineMath math="D" /> の面積は</p>
                <BlockMath math="|D| = \frac{1}{2}\sum_{k=1}^m (x_k y_{k+1} - x_{k+1} y_k)" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.3-1 の3つ目の式を使い、境界を各辺に分ける。<InlineMath math="k" /> 番目の辺を <InlineMath math="(x(t), y(t)) = (x_k + t\Delta x, y_k + t\Delta y)" />（<InlineMath math="0 \le t \le 1" />、<InlineMath math="\Delta x = x_{k+1} - x_k" />、<InlineMath math="\Delta y = y_{k+1} - y_k" />）と表すと</p>
                <BlockMath math="\begin{aligned} x\,y' - y\,x' &= (x_k + t\Delta x)\Delta y - (y_k + t\Delta y)\Delta x \\ &= x_k\Delta y - y_k\Delta x \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="t" /> を含む項は打ち消し合う。これは定数なので、辺上の積分は <InlineMath math="x_k\Delta y - y_k\Delta x = x_k y_{k+1} - x_{k+1} y_k" /> である。すべての辺について加えて <InlineMath math="1/2" /> を掛ければよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式は、靴ひもを交差させて結ぶように頂点の座標を掛け合わせることから、靴ひもの公式と呼ばれます。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (三角形の面積)">
                <p>三角形 <InlineMath math="(0, 0)" />、<InlineMath math="(4, 0)" />、<InlineMath math="(1, 3)" /> はこの順で反時計回りである。公式の各項は <InlineMath math="0 \cdot 0 - 4 \cdot 0 = 0" />、<InlineMath math="4 \cdot 3 - 1 \cdot 0 = 12" />、<InlineMath math="1 \cdot 0 - 0 \cdot 3 = 0" /> なので、面積は <InlineMath math="12/2 = 6" /> である。底辺 <InlineMath math="4" />、高さ <InlineMath math="3" /> から求めた面積 <InlineMath math="4 \cdot 3/2 = 6" /> と一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">多角形の公式は、頂点の座標を順に代入するだけで使えるので、測量や計算機による面積の計算に向いています。頂点を時計回りに並べると符号が逆になるので、順序に注意してください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">極座標による面積</h2>

            <p>
                原点から見て境界が <InlineMath math="r = g(\theta)" /> と表される領域では、面積公式は極座標の積分になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-3 (極座標の面積公式)">
                <p><InlineMath math="g" /> を <InlineMath math="[0, 2\pi]" /> 上の正の <InlineMath math="C^1" /> 級関数で <InlineMath math="g(0) = g(2\pi)" /> をみたすものとし、境界が <InlineMath math="(g(\theta)\cos\theta, g(\theta)\sin\theta)" />（<InlineMath math="0 \le \theta \le 2\pi" />）で表される領域 <InlineMath math="D" /> にグリーンの定理が成り立つとする。このとき</p>
                <BlockMath math="|D| = \frac{1}{2}\int_0^{2\pi} g(\theta)^2\,d\theta" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = g\cos\theta" />、<InlineMath math="y = g\sin\theta" /> とすると、<InlineMath math="x' = g'\cos\theta - g\sin\theta" />、<InlineMath math="y' = g'\sin\theta + g\cos\theta" /> である。</p>
                <BlockMath math="\begin{aligned} x\,y' - y\,x' &= g\cos\theta(g'\sin\theta + g\cos\theta) \\ &\quad - g\sin\theta(g'\cos\theta - g\sin\theta) \\ &= g^2(\cos^2\theta + \sin^2\theta) = g^2 \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="g'" /> を含む項は打ち消し合う。境界は <InlineMath math="\theta" /> の増加とともに反時計回りにたどられるので、Proposition 4.3-1 より主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式は、極座標の面積要素 <InlineMath math="r\,dr\,d\theta" /> を <InlineMath math="0 \le r \le g(\theta)" /> で積分した値 <InlineMath math="\displaystyle \int_0^{2\pi} g^2/2\,d\theta" /> とも一致します。
            </p>

            <ContentBox type="example" title="Example 4.3-4 (カージオイドの面積)">
                <p>カージオイド <InlineMath math="r = 1 + \cos\theta" /> の囲む面積は</p>
                <BlockMath math="\begin{aligned} \frac{1}{2}\int_0^{2\pi} (1 + \cos\theta)^2\,d\theta &= \frac{1}{2}\int_0^{2\pi} (1 + 2\cos\theta + \cos^2\theta)\,d\theta \\ &= \frac{1}{2}(2\pi + 0 + \pi) = \frac{3\pi}{2} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\theta = \pi" /> で <InlineMath math="g = 0" /> となるが、その1点を除けば公式の計算はそのまま成り立つ。</p>

            </ContentBox>

            <Figure label="Figure 4.3-2" caption={<>カージオイド <InlineMath math="r=1+\cos\theta" />。囲む面積は <InlineMath math="3\pi/2" /> である。</>}>
                <Fig4_3_2 />
            </Figure>

            <p>
                境界をたどるだけで面積がわかるという事実は、実用的な器具にもなっています。
            </p>

            <ContentBox type="remark" title="プラニメーター">
                <p>プラニメーター（面積計）は、図面上の図形の境界を針でなぞるだけで、その面積を測る器具です。なぞる間に車輪が回転した量が、境界に沿った線積分 <InlineMath math="\oint (x\,dy - y\,dx)/2" /> に比例するように設計されており、グリーンの定理を機械で実現したものといえます。地図上の土地の面積や、グラフの下の面積を測るのに使われてきました。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「面積の計算公式」を学びました。大切な点を次に整理します。続く §4.4 では「ベクトル形式での解釈」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>面積は <InlineMath math="\oint x\,dy = -\oint y\,dx = (1/2)\oint (x\,dy - y\,dx)" /> で計算できる。</li>
                    <li>多角形の面積は靴ひもの公式 <InlineMath math="\displaystyle (1/2)\sum_k (x_k y_{k+1} - x_{k+1} y_k)" /> で与えられる。</li>
                    <li>極座標で <InlineMath math="r = g(\theta)" /> と表される曲線が囲む面積は <InlineMath math="\displaystyle (1/2)\int_0^{2\pi} g^2\,d\theta" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
