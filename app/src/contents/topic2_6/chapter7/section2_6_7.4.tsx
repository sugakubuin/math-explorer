import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StabilityApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本節では、Chapter 7 で学んだ線形化とリャプノフ関数の方法を、二つの代表的なモデルに適用します。一つは単振り子で、真下と真上の平衡点の安定性を、それぞれに合った方法で判定します。もう一つは捕食者と被食者の個体数の変化を表すロトカ＝ヴォルテラ方程式で、保存量を手がかりに解の振る舞いを解析します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単振り子の平衡点の安定性</h2>

            <p>
                振り子の自律系 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -\sin y_1" /> の平衡点は <InlineMath math="(n\pi, 0)" /> でした（Example 7.1-3）。<InlineMath math="y_1" /> を <InlineMath math="2\pi" /> ずらしても方程式は変わらないので、真下の <InlineMath math="(0, 0)" /> と真上の <InlineMath math="(\pi, 0)" /> を調べれば十分です。まず真下の平衡点を考えます。
            </p>

            <ContentBox type="example" title="Example 7.4-1 (下方の平衡点)">
                <p><InlineMath math="(0, 0)" /> のヤコビ行列の固有値は <InlineMath math="\pm i" /> なので（Example 7.2-3）、線形化では安定性を判定できない。しかし Example 7.3-5 より、エネルギー <InlineMath math="E" /> はリャプノフ関数なので、<InlineMath math="(0, 0)" /> は安定である。</p>
                <p className="mt-2">さらに、<InlineMath math="(0, 0)" /> は漸近安定でない。<InlineMath math="\dot{E} = 0" /> より、<InlineMath math="E" /> は各解に沿って一定である。<InlineMath math="(0, 0)" /> の近くの点 <InlineMath math="\boldsymbol{y}_0 \neq (0, 0)" /> から出発した解 <InlineMath math="\boldsymbol{\phi}" /> が <InlineMath math="(0, 0)" /> に収束したとすると、<InlineMath math="E" /> の連続性より <InlineMath math="E(\boldsymbol{\phi}(t)) \to E(0, 0) = 0" /> となる。しかし <InlineMath math="E(\boldsymbol{\phi}(t)) = E(\boldsymbol{y}_0) > 0" /> は一定なので矛盾する。したがって、摩擦のない振り子は真下の近くで揺れ続け、静止状態には戻らない。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (上方の平衡点)">
                <p><InlineMath math="(\pi, 0)" /> が不安定であることを示す。<InlineMath math="z = y_1 - \pi" /> とおくと、<InlineMath math="\sin(z + \pi) = -\sin z" /> より方程式は</p>
                <BlockMath math="z' = y_2, \quad y_2' = \sin z" />
                <p className="mt-2">となる。<InlineMath math="\varepsilon = 1" /> とし、任意の <InlineMath math="\delta > 0" /> に対し <InlineMath math="0 < s < \min(\delta, 1)" /> をとって、初期値 <InlineMath math="(z, y_2) = (s, 0)" /> の解を考える。この解がすべての <InlineMath math="t \geq 0" /> で <InlineMath math="|(z(t), y_2(t))| < 1" /> をみたすと仮定して矛盾を導く。このとき <InlineMath math="|z(t)| < 1 < \pi/2" /> である。</p>
                <p className="mt-2"><InlineMath math="T" /> を、<InlineMath math="[0, t]" /> 上で <InlineMath math="z \geq s" /> となる <InlineMath math="t" /> の上限とする。<InlineMath math="[0, T)" /> では <InlineMath math="s \leq z < \pi/2" /> であり、<InlineMath math="\sin" /> はこの範囲で増加するので <InlineMath math="y_2' = \sin z \geq \sin s > 0" /> である。<InlineMath math="y_2(0) = 0" /> より <InlineMath math="y_2(t) \geq t\sin s" /> となり、<InlineMath math="z' = y_2" /> より</p>
                <BlockMath math="z(t) \geq s + \frac{t^2}{2}\sin s" />
                <p className="mt-2">である。<InlineMath math="T < \infty" /> ならば、連続性より <InlineMath math="z(T) \geq s + \frac{T^2}{2}\sin s > s" /> となり、<InlineMath math="T" /> の少し先でも <InlineMath math="z > s" /> であって <InlineMath math="T" /> の定義に反する。よって <InlineMath math="T = \infty" /> であり、<InlineMath math="z(t) \to \infty" /> となって <InlineMath math="|z(t)| < 1" /> に反する。</p>
                <p className="mt-2">したがって、<InlineMath math="(\pi, 0)" /> のいくら近くから出発しても、距離 1 の外に出ていく解があり、<InlineMath math="(\pi, 0)" /> は不安定である。倒立した振り子は、わずかなずれでも倒れてしまう。</p>

            </ContentBox>

            <p>
                Example 7.4-2 のヤコビ行列の固有値は <InlineMath math="\pm 1" />（鞍点）であり、線形化の示唆とも一致しています。次に、摩擦がある場合と比べてみましょう。
            </p>

            <ContentBox type="example" title="Example 7.4-3 (摩擦のある振り子との比較)">
                <p>摩擦のある振り子 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -\sin y_1 - \gamma y_2" />（<InlineMath math="\gamma > 0" />）では、下方の平衡点 <InlineMath math="(0, 0)" /> は漸近安定である（Example 7.2-4）。エネルギー <InlineMath math="E" /> は <InlineMath math="\dot{E} = -\gamma y_2^2 \leq 0" /> をみたすので（Example 7.3-6）、解に沿って単調に減少し、解は揺れながら真下の静止状態に近づいていく。上方の平衡点 <InlineMath math="(\pi, 0)" /> のヤコビ行列は</p>
                <BlockMath math="J = \begin{pmatrix} 0 & 1 \\ 1 & -\gamma \end{pmatrix}" />
                <p className="mt-2">であり、<InlineMath math="\det J = -1 < 0" /> なので固有値は異符号の実数で、線形化は鞍点になる。摩擦があってもなくても、倒立状態の型は変わらない。</p>

            </ContentBox>

            <p>
                振り子の例から、平衡点の安定性はエネルギーの地形と深く関係していることがわかります。
            </p>

            <ContentBox type="remark" title="ポテンシャルエネルギーと安定性">
                <p>振り子の位置エネルギーは <InlineMath math="1 - \cos y_1" /> で、真下（<InlineMath math="y_1 = 0" />）で極小、真上（<InlineMath math="y_1 = \pi" />）で極大になります。一般に、エネルギーが保存される力学系 <InlineMath math="y'' = -U'(y)" /> では、エネルギー <InlineMath math="E = y'^2/2 + U(y)" /> がリャプノフ関数の候補になり、位置エネルギー <InlineMath math="U" /> の狭義極小点は安定な平衡点になります（ラグランジュ＝ディリクレの定理）。谷底に置いた球が谷底の近くにとどまり、山頂に置いた球が転がり落ちるという直観が、数学的に正当化されているわけです。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロトカ＝ヴォルテラ方程式</h2>

            <p>
                次に、2種類の生物の個体数の相互作用を考えます。被食者（たとえば小魚）は捕食者がいなければ指数関数的に増え、捕食者（たとえばサメ）は被食者がいなければ指数関数的に減る、という状況をモデル化します。
            </p>

            <ContentBox type="definition" title="Definition 7.4-1 (ロトカ＝ヴォルテラ方程式)">
                <p>正の定数 <InlineMath math="a, b, c, d" /> を用いて、被食者の個体数 <InlineMath math="x(t)" /> と捕食者の個体数 <InlineMath math="y(t)" /> が</p>
                <BlockMath math="x' = ax - bxy, \quad y' = -cy + dxy" />
                <p className="mt-2">をみたすとき、この自律系を<b>ロトカ＝ヴォルテラ方程式（Lotka-Volterra equations）</b>または<b>捕食者・被食者モデル（predator-prey model）</b>という。<InlineMath math="a" /> は被食者の増加率、<InlineMath math="c" /> は捕食者の減少率、<InlineMath math="bxy" /> と <InlineMath math="dxy" /> は捕食による被食者の減少と捕食者の増加を表す。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.4-4 (平衡点と原点の不安定性)">
                <p>平衡点は <InlineMath math="x(a - by) = 0" /> かつ <InlineMath math="y(dx - c) = 0" /> をみたす点であり、<InlineMath math="(0, 0)" /> と <InlineMath math="(c/d, a/b)" /> の二つである。ヤコビ行列は</p>
                <BlockMath math="D\boldsymbol{f}(x, y) = \begin{pmatrix} a - by & -bx \\ dy & -c + dx \end{pmatrix}" />
                <p className="mt-2">である。原点では <InlineMath math="\operatorname{diag}(a, -c)" /> となり、固有値 <InlineMath math="a > 0" />、<InlineMath math="-c < 0" /> の鞍点型である。実際、初期値 <InlineMath math="(\varepsilon, 0)" /> の解は <InlineMath math="(\varepsilon e^{at}, 0)" /> であり（<InlineMath math="y = 0" /> なら <InlineMath math="x' = ax" />）、<InlineMath math="\varepsilon" /> がいくら小さくても原点から離れていくので、原点は不安定である。正の平衡点 <InlineMath math="(c/d, a/b)" /> では</p>
                <BlockMath math="J = \begin{pmatrix} 0 & -bc/d \\ ad/b & 0 \end{pmatrix}" />
                <p className="mt-2">であり、固有多項式は <InlineMath math="\lambda^2 + ac" />、固有値は <InlineMath math="\pm i\sqrt{ac}" /> である。線形化は中心になり、安定性を判定できない。</p>

            </ContentBox>

            <p>
                <InlineMath math="x" /> 軸と <InlineMath math="y" /> 軸はそれぞれ解の軌道からなるので（<InlineMath math="y = 0" /> や <InlineMath math="x = 0" /> の解）、Proposition 7.1-2 より、第1象限 <InlineMath math="x > 0" />、<InlineMath math="y > 0" /> から出発した解は第1象限にとどまります。第1象限の解には、次の保存量があります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (保存量)">
                <p>第1象限 <InlineMath math="x > 0" />、<InlineMath math="y > 0" /> で</p>
                <BlockMath math="H(x, y) = dx - c\ln x + by - a\ln y" />
                <p className="mt-2">とおくと、ロトカ＝ヴォルテラ方程式の第1象限の解 <InlineMath math="(x(t), y(t))" /> に沿って <InlineMath math="H(x(t), y(t))" /> は一定である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律と方程式より</p>
                <BlockMath math="\begin{aligned} \frac{d}{dt}H &= \left(d - \frac{c}{x}\right)x' + \left(b - \frac{a}{y}\right)y' \\ &= (dx - c)(a - by) + (by - a)(dx - c) = 0 \end{aligned}" />
                <p className="mt-2">である。ここで <InlineMath math="x' = x(a - by)" />、<InlineMath math="y' = y(dx - c)" /> を使った。導関数が 0 なので <InlineMath math="H" /> は一定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                保存量があることは、振り子のエネルギー保存とよく似ています。そこで Example 7.4-1 と同じ考え方で、正の平衡点の安定性を判定します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (正の平衡点の安定性)">
                <p>ロトカ＝ヴォルテラ方程式の平衡点 <InlineMath math="(x^*, y^*) = (c/d, a/b)" /> は安定であるが、漸近安定でない。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U = (0, \infty) \times (0, \infty)" /> 上で <InlineMath math="V(x, y) = H(x, y) - H(x^*, y^*)" /> とおく。<InlineMath math="g(x) = dx - c\ln x" /> とすると <InlineMath math="g'(x) = d - c/x" /> は <InlineMath math="x < x^*" /> で負、<InlineMath math="x > x^*" /> で正であるから、<InlineMath math="g" /> は <InlineMath math="x^*" /> で狭義の最小値をとる。同様に <InlineMath math="h(y) = by - a\ln y" /> は <InlineMath math="y^*" /> で狭義の最小値をとる。<InlineMath math="V = (g(x) - g(x^*)) + (h(y) - h(y^*))" /> なので、<InlineMath math="V(x^*, y^*) = 0" /> であり、それ以外の点では <InlineMath math="V > 0" /> である。よって <InlineMath math="V" /> は正定値であり、Proposition 7.4-1 より <InlineMath math="\dot{V} = 0" /> である。Theorem 7.3-1 (1) より <InlineMath math="(x^*, y^*)" /> は安定である。</p>
                <p className="mt-2"><InlineMath math="(x^*, y^*)" /> と異なる点から出発した解が <InlineMath math="(x^*, y^*)" /> に収束したとすると、<InlineMath math="V" /> の連続性より <InlineMath math="V \to 0" /> となるが、<InlineMath math="V" /> は解に沿って一定で正なので矛盾する。よって漸近安定でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実際、第1象限の解の軌道は <InlineMath math="H" /> の等高線に沿っており、正の平衡点のまわりを回る閉曲線になります（等高線が閉曲線になることの証明は省略し、ここでは周期解であることを仮定して議論します）。周期解の時間平均について、次の美しい性質が成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (時間平均)">
                <p><InlineMath math="(x(t), y(t))" /> を第1象限にある周期 <InlineMath math="T > 0" /> の解とする。このとき</p>
                <BlockMath math="\frac{1}{T}\int_0^T x(t)\,dt = \frac{c}{d}, \quad \frac{1}{T}\int_0^T y(t)\,dt = \frac{a}{b}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x > 0" /> なので <InlineMath math="(\ln x)' = x'/x = a - by" /> である。<InlineMath math="0" /> から <InlineMath math="T" /> まで積分すると、周期性より <InlineMath math="\ln x(T) - \ln x(0) = 0" /> であるから</p>
                <BlockMath math="0 = aT - b\int_0^T y(t)\,dt" />
                <p className="mt-2">となり、<InlineMath math="y" /> の時間平均は <InlineMath math="a/b" /> である。同様に <InlineMath math="(\ln y)' = -c + dx" /> を積分すると、<InlineMath math="x" /> の時間平均は <InlineMath math="c/d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な係数で、平衡点と振動の様子を計算してみましょう。
            </p>

            <ContentBox type="example" title="Example 7.4-5 (係数がすべて 1 の場合)">
                <p><InlineMath math="a = b = c = d = 1" /> とすると、方程式は <InlineMath math="x' = x - xy" />、<InlineMath math="y' = -y + xy" /> であり、正の平衡点は <InlineMath math="(1, 1)" />、保存量は <InlineMath math="H = x - \ln x + y - \ln y" /> である。<InlineMath math="H(1, 1) = 2" /> であり、たとえば <InlineMath math="(1.1, 1)" /> を通る軌道では <InlineMath math="H = 1.1 - \ln 1.1 + 1 \approx 2.0047" /> となる。線形化の固有値は <InlineMath math="\pm i" /> なので、線形化方程式の解は周期 <InlineMath math="2\pi" /> の円運動である。平衡点の十分近くの軌道では、非線形の項の影響は小さく、振動の周期はおよそ <InlineMath math="2\pi \approx 6.28" /> となる。Proposition 7.4-2 より、振動の大きさによらず、個体数の時間平均はつねに <InlineMath math="(1, 1)" /> である。</p>

            </ContentBox>

            <p>
                このモデルは、実際のデータを説明するために考え出されました。その経緯と、時間平均の性質から導かれる興味深い結論を紹介します。
            </p>

            <ContentBox type="remark" title="ヴォルテラの原理">
                <p>イタリアの生物学者ダンコナは、第一次世界大戦中にアドリア海の漁業が縮小した時期に、水揚げされる魚のうちサメなどの捕食者の割合が増えていたことに気づきました。数学者ヴォルテラはこれを説明するためにこのモデルを考えました（ロトカも独立に同じ方程式を得ています）。漁獲が両方の種を同じ割合 <InlineMath math="e" /> で減らすとすると、<InlineMath math="a" /> は <InlineMath math="a - e" /> に、<InlineMath math="c" /> は <InlineMath math="c + e" /> に変わり、時間平均 <InlineMath math="(c/d, a/b)" /> は <InlineMath math="((c + e)/d, (a - e)/b)" /> になります。つまり漁獲を増やすと被食者の平均は増え、捕食者の平均は減ります。漁業が縮小すると捕食者の割合が増えるというダンコナの観察は、この「ヴォルテラの原理」で説明されます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「応用例」を学びました。大切な点を次に整理します。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>摩擦のない振り子の下方の平衡点は、エネルギーをリャプノフ関数として安定であり、エネルギー保存により漸近安定でない。</li>
                    <li>上方の平衡点は、近くから出発した解が必ず離れていくので不安定である。</li>
                    <li>摩擦があると下方の平衡点は漸近安定になり、エネルギーは単調に減少する。</li>
                    <li>ロトカ＝ヴォルテラ方程式は保存量 <InlineMath math="H = dx - c\ln x + by - a\ln y" /> をもち、正の平衡点は安定だが漸近安定でない（Theorem 7.4-1）。</li>
                    <li>周期解の個体数の時間平均は平衡点の座標に等しい（Proposition 7.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
