import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function MultivariableFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまでは「1つの入力（<InlineMath math="x" />）に対して1つの出力（<InlineMath math="y" />）が定まる」関数、すなわち<strong>1変数関数</strong>を扱ってきました。
                しかし、物理現象（空間上の温度や圧力）や経済モデル（複数の要因に依存する利益）など、現実の多くの対象は<strong>複数の変数</strong>によって決まります。
                本章では、変数が2つ以上ある「多変数関数」とその微分について学んでいきます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 多変数関数の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">多変数関数の定義</h2>

            <p>
                変数の数はいくつでも構いませんが、図示が容易で本質を捉えやすい<strong>2変数関数</strong>を主に扱います。
            </p>

            <p className="leading-relaxed">たとえば、長方形の面積は縦と横の2つの長さで決まり、地表の気温は緯度と経度の2つの数で決まります。定義は1変数の場合とほとんど同じで、違いは、入力が数の組になったことだけです。定義域は、数直線上の区間ではなく、平面上の領域になります。</p>

            <ContentBox type="definition" title="Definition 5.1-1 （2変数関数）">
                <p>
                    実数の組 <InlineMath math="(x, y)" /> の集合 <InlineMath math="D" /> 上の各点に対して、それぞれ1つの実数 <InlineMath math="z" /> を対応させる規則 <InlineMath math="f" /> を
                    <strong>2変数関数 (Function of two variables)</strong> といい、
                </p>
                <BlockMath math="z = f(x, y)" />
                <p>
                    と表す。このとき、集合 <InlineMath math="D" /> をこの関数の<strong>定義域</strong>という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 （2変数関数の例）">
                <p>
                    (1) 縦 <InlineMath math="x" />、横 <InlineMath math="y" /> の長方形の面積 <InlineMath math="f(x, y) = xy" /> は、<InlineMath math="D = \{(x, y) \mid x > 0, \ y > 0\}" /> を定義域とする2変数関数である。例えば <InlineMath math="f(2, 3) = 6" /> である。
                </p>
                <p>
                    (2) <InlineMath math="f(x, y) = \sqrt{1 - x^2 - y^2}" /> は、根号の中が <InlineMath math="0" /> 以上となる点全体、すなわち単位円板 <InlineMath math="D = \{(x, y) \mid x^2 + y^2 \leq 1\}" /> を定義域にとるのが自然である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">1変数関数ではグラフを描いて関数の様子をつかみました。2変数関数でも、グラフと、地図のような等高線を使って様子をつかみます。</p>

            <ContentBox type="definition" title="Definition 5.1-2 （グラフと等高線）">
                <ul className="list-disc pl-5 mt-2 space-y-4">
                    <li>
                        <strong>グラフ：</strong> 3次元空間 <InlineMath math="(x, y, z)" /> において、点 <InlineMath math="(x, y, f(x,y))" /> 全体が作る曲面を <InlineMath math="z = f(x,y)" /> の<strong>グラフ</strong>という。
                        1変数関数が曲線を描くのに対し、2変数関数は「曲面」を描く。
                    </li>
                    <li>
                        <strong>等高線：</strong> ある定数 <InlineMath math="c" /> に対して、<InlineMath math="f(x,y) = c" /> を満たす <InlineMath math="xy" /> 平面上の曲線を<strong>等高線 (Level curve)</strong> という。
                        地図の等高線と同じく、一定の「高さ」を持つ点を結んだものである。
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 （グラフと等高線の例）">
                <p>
                    関数 <InlineMath math="z = x^2 + y^2" /> について考える。
                    このグラフは原点 <InlineMath math="(0,0,0)" /> を頂点として上に広がる「放物面（お椀型）」となる。
                </p>
                <p className="mt-2">
                    等高線を描くために <InlineMath math="z = c" /> (<InlineMath math="c > 0" />) とおくと、方程式は
                </p>
                <BlockMath math="x^2 + y^2 = c" />
                <p>
                    となり、これは原点を中心とする半径 <InlineMath math="\sqrt{c}" /> の「同心円」になる。
                    等高線が円になることから、立体的な形（お椀型）を容易に想像できる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">3次元のグラフは紙の上に描きにくいので、等高線がよく使われます。地図の等高線と同じで、線が混み合っている場所は値の変化が急で、間隔が広い場所は緩やかです。この例では、原点から離れるほど円の間隔が狭くなり、斜面が急になることが読み取れます。</p>

            <Figure label="Figure 5.1-1" caption={<>2変数関数 <InlineMath math="f(x, y) = x^2 + y^2" /> のグラフ（曲面）と等高線。高さ <InlineMath math="f = c" /> の切り口を <InlineMath math="xy" /> 平面に射影したものが、等高線である。</>}>
                <Fig5_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 多変数関数の極限と連続性
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">多変数関数の極限と連続性</h2>

            <p>
                1変数関数の場合、点 <InlineMath math="x = a" /> に近づく方法は「右から」と「左から」の2通りだけでした。
                しかし、2変数関数の場合、平面上の点 <InlineMath math="(a, b)" /> に近づく方法は<strong>無数に（あらゆる方向や経路から）</strong>存在します。これが多変数関数の極限を複雑にする要因です。
            </p>

            <ContentBox type="definition" title="Definition 5.1-3 （2変数関数の極限）">
                <p>
                    点 <InlineMath math="(x, y)" /> が点 <InlineMath math="(a, b)" /> に近づくとき（<strong>近づき方・経路によらず</strong>）、関数 <InlineMath math="f(x, y)" /> が一定の値 <InlineMath math="L" /> に限りなく近づくならば、
                    この <InlineMath math="L" /> を極限値といい、次のように表す：
                </p>
                <BlockMath math="\lim_{(x,y) \to (a,b)} f(x,y) = L" />
                <p className="mt-2">
                    特に、近づく経路によって異なる値に近づく場合は、極限は存在しない。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 （極限が存在しない例）">
                <p>
                    関数 <InlineMath math="\displaystyle f(x,y) = \frac{xy}{x^2 + y^2}" /> の <InlineMath math="(x,y) \to (0,0)" /> における極限を調べよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>原点 <InlineMath math="(0,0)" /> への近づき方として、直線 <InlineMath math="y = mx" /> （原点を通る傾き <InlineMath math="m" /> の直線）に沿って近づく場合を考える。</p>
                <BlockMath math="\begin{aligned} \lim_{x \to 0} f(x, mx) &= \lim_{x \to 0} \frac{x(mx)}{x^2 + (mx)^2} \\ &= \lim_{x \to 0} \frac{mx^2}{x^2(1+m^2)} = \frac{m}{1+m^2} \end{aligned}" />
                <p>
                    この結果は、傾き <InlineMath math="m" /> の値によって異なる。
                    （例：<InlineMath math="m=1" /> なら <InlineMath math="1/2" />、<InlineMath math="m=2" /> なら <InlineMath math="2/5" /> に近づく）
                </p>
                <p>近づく経路によって行き先が変わるため、<strong>極限は存在しない</strong>。</p>
            </ContentBox>

            <p className="leading-relaxed">極限が存在しないことを示すには、近づき方を2つ選んで、異なる値が出ることを見れば十分です。反対に、存在することを示すには、いくつかの経路を調べるだけでは足りません。</p>

            <ContentBox type="example" title="Example 5.1-4 （極限が存在する例：極座標の利用）">
                <p>
                    関数 <InlineMath math="\displaystyle f(x,y) = \frac{x^2 y}{x^2 + y^2}" /> の <InlineMath math="(x,y) \to (0,0)" /> における極限を調べよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    近づく経路によらず極限が一致することを示すために、極座標 <InlineMath math="x = r\cos\theta, y = r\sin\theta" /> を用いる。
                    <InlineMath math="(x,y) \to (0,0)" /> は、<InlineMath math="\theta" /> の値（近づく方向）に関わらず <InlineMath math="r \to 0" /> となることに対応する。
                </p>
                <BlockMath math="\begin{aligned} f(r\cos\theta, r\sin\theta) &= \frac{(r\cos\theta)^2 (r\sin\theta)}{r^2 (\cos^2\theta + \sin^2\theta)} \\ &= \frac{r^3 \cos^2\theta \sin\theta}{r^2} \\ &= r \cos^2\theta \sin\theta \end{aligned}" />
                <p>
                    ここで、<InlineMath math="|\cos^2\theta \sin\theta| \le 1" /> であるから、<InlineMath math="0 \le |f(r\cos\theta, r\sin\theta)| \le r" /> が成り立つ。
                </p>
                <p>
                    <InlineMath math="r \to 0" /> のとき右辺は <InlineMath math="0" /> に収束するので、はさみうちの原理により、近づく方向 <InlineMath math="\theta" /> によらず極限値は <InlineMath math="0" /> となる。
                </p>
                <BlockMath math="\lim_{(x,y) \to (0,0)} \frac{x^2 y}{x^2 + y^2} = 0" />
            </ContentBox>

            <p className="leading-relaxed">この例のように、原点からの距離 <InlineMath math="r" /> だけで関数の大きさを上から抑えられれば、どの方向から近づいても同じ値になることが一度に示せます。極座標を使うと、この評価が見通しよくなります。</p>

            <ContentBox type="definition" title="Definition 5.1-4 （2変数関数の連続性）">
                <p>
                    関数 <InlineMath math="f(x, y)" /> が点 <InlineMath math="(a, b)" /> において極限値を持ち、かつその値が関数の値 <InlineMath math="f(a, b)" /> と等しいとき、
                    すなわち
                </p>
                <BlockMath math="\lim_{(x,y) \to (a,b)} f(x,y) = f(a,b)" />
                <p>
                    が成り立つとき、<InlineMath math="f(x, y)" /> は点 <InlineMath math="(a, b)" /> で<strong>連続 (Continuous)</strong> であるという。
                    定義域内のすべての点で連続な関数を、単に<strong>連続関数</strong>という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-5 （原点での連続性）">
                <p>
                    (1) <InlineMath math="f(x, y) = \dfrac{x^2 y}{x^2 + y^2}" />（<InlineMath math="(x, y) \neq (0, 0)" />）、<InlineMath math="f(0, 0) = 0" /> と定めると、Example 5.1-4 より極限は <InlineMath math="0 = f(0, 0)" /> なので、<InlineMath math="f" /> は原点で連続である。
                </p>
                <p>
                    (2) <InlineMath math="g(x, y) = \dfrac{xy}{x^2 + y^2}" />（<InlineMath math="(x, y) \neq (0, 0)" />）、<InlineMath math="g(0, 0) = 0" /> と定めると、Example 5.1-3 より原点での極限が存在しないので、<InlineMath math="g" /> は原点で連続でない。
                </p>
            </ContentBox>

            <p className="leading-relaxed">1変数の場合と同じく、連続関数の和・差・積・商（分母が <InlineMath math="0" /> でない点）や合成も連続になります。そのため、<InlineMath math="x" /> と <InlineMath math="y" /> の多項式、指数関数・三角関数などを組み合わせた式は、分母が <InlineMath math="0" /> にならない点で連続です。ただし、2変数の連続性には、1変数にはない注意点があります。</p>

            <ContentBox type="remark" title="各変数ごとの連続性との違い">
                <p>
                    上の例 (2) の <InlineMath math="g" /> は、<InlineMath math="y = 0" /> に固定すると <InlineMath math="g(x, 0) = 0" />、<InlineMath math="x = 0" /> に固定すると <InlineMath math="g(0, y) = 0" /> なので、どちらの変数について見ても原点で連続です。
                    それでも、直線 <InlineMath math="y = x" /> に沿って近づくと値は <InlineMath math="1/2" /> なので、2変数関数としては連続ではありません。
                    1つずつの変数について連続であることと、2変数関数として連続であることは、別のことなのです。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2変数の組 <InlineMath math="(x,y)" /> に対して1つの値 <InlineMath math="z" /> を決めるものが2変数関数である（Definition 5.1-1）。</li>
                    <li>2変数関数のグラフは空間内の「曲面」となり、平面上の「等高線」で立体形状を把握できる（Definition 5.1-2）。</li>
                    <li>多変数の極限において最も重要な点は、<strong>「あらゆる方向から近づいたとき」に極限が一致しなければならない</strong>ことである（Definition 5.1-3）。</li>
                    <li>近づく経路（例：<InlineMath math="y=mx" />）によって値が変わる場合、極限は存在しない。</li>
                    <li>極限値が関数の値と一致する点で、関数は連続である（Definition 5.1-4）。各変数ごとに連続でも、2変数関数として連続とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
