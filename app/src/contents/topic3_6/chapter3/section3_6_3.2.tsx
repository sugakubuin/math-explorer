import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TransversalityCondition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §3.1 では端点の <InlineMath math="x" /> 座標を固定し、値だけを自由にしました。この節では、終点が与えられた曲線の上を自由に動く問題を考えます。このときは積分区間そのものが変わるので、第一変分に区間の変化による項が加わります。その結果得られる端点での条件が横断性条件です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">端点が曲線上を動く問題</h2>

            <p className="leading-relaxed">
                点から曲線への最短経路を求めるには、曲線上のどこで終わるかも含めて最適化しなければなりません。そこで、関数と積分区間の右端を組にして動かします。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (端点が動く変分問題)">
                <p><InlineMath math="\phi" /> を <InlineMath math="C^1" /> 級関数とする。<InlineMath math="b > a" />、<InlineMath math="u \in C^2[a, b]" />、<InlineMath math="u(a) = \alpha" />、<InlineMath math="u(b) = \phi(b)" /> を満たす組 <InlineMath math="(b, u)" /> を許容な組とし、</p>
                <BlockMath math="J[b, u] = \int_a^b F(x, u, u')\,dx" />
                <p>の極値を許容な組の中で求める問題を、<b>右端点が曲線 <InlineMath math="y = \phi(x)" /> 上を動く変分問題</b>という。左端点は固定されている。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (原点から直線へ)">
                <p>原点から直線 <InlineMath math="x + y = 1" />（<InlineMath math="\phi = 1 - x" />）への最短経路を、直線 <InlineMath math="u = mx" />（<InlineMath math="m > -1" />）の中で探す。直線との交点は <InlineMath math="b = 1/(1 + m)" /> なので、長さは</p>
                <BlockMath math="J[b, u] = b\sqrt{1 + m^2} = \frac{\sqrt{1 + m^2}}{1 + m}" />
                <p>である。<InlineMath math="m" /> で微分すると</p>
                <BlockMath math="\frac{d}{dm}\frac{\sqrt{1 + m^2}}{1 + m} = \frac{m - 1}{\sqrt{1 + m^2}\,(1 + m)^2}" />
                <p>なので、<InlineMath math="m = 1" /> で最小値 <InlineMath math="\sqrt{2}/2" /> をとる。これは原点と直線の距離に等しく、最適な経路の傾き 1 は直線の傾き <InlineMath math="-1" /> と直交している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般の場合に、この直交性に当たる条件を導きます。証明では、変分 <InlineMath math="u + \varepsilon\eta" /> のグラフが曲線と交わる点を陰関数定理で追跡します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (横断性条件)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級とし、許容な組 <InlineMath math="(b^*, u^*)" /> について、<InlineMath math="u^*" /> は <InlineMath math="[a, b^* + \delta]" /> 上の <InlineMath math="C^2" /> 級関数に延長されていて、<InlineMath math="u^{*\prime}(b^*) \ne \phi'(b^*)" /> とする。<InlineMath math="\eta \in C^2[a, b^* + \delta]" />、<InlineMath math="\eta(a) = 0" /> と小さな <InlineMath math="\varepsilon" /> に対し、<InlineMath math="u_\varepsilon = u^* + \varepsilon\eta" /> のグラフと曲線の交点 <InlineMath math="b(\varepsilon)" />（<InlineMath math="b(0) = b^*" />）をとるとき、すべての <InlineMath math="\eta" /> で <InlineMath math="J[b(\varepsilon), u_\varepsilon] \ge J[b^*, u^*]" />（<InlineMath math="|\varepsilon|" /> が小さいとき）が成り立つとする。このとき、<InlineMath math="u^*" /> は <InlineMath math="[a, b^*]" /> で E-L 方程式を満たし、さらに</p>
                <BlockMath math="\Big[F + (\phi' - u')F_{u'}\Big]_{x = b^*} = 0" />
                <p>が成り立つ。この条件を<b>横断性条件（transversality condition）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（交点の追跡）</b> <InlineMath math="\Psi(\varepsilon, x) = u^*(x) + \varepsilon\eta(x) - \phi(x)" /> とおくと、<InlineMath math="\Psi(0, b^*) = 0" />、<InlineMath math="\partial_x\Psi(0, b^*) = u^{*\prime}(b^*) - \phi'(b^*) \ne 0" /> である。陰関数定理から、<InlineMath math="\varepsilon = 0" /> の近くで <InlineMath math="\Psi(\varepsilon, b(\varepsilon)) = 0" /> を満たす <InlineMath math="C^1" /> 級関数 <InlineMath math="b(\varepsilon)" /> がただ一つ定まり、</p>
                <BlockMath math="b'(0) = -\frac{\partial_\varepsilon\Psi}{\partial_x\Psi} = \frac{\eta(b^*)}{\phi'(b^*) - u^{*\prime}(b^*)}" />
                <p>である。言い換えると <InlineMath math="\eta(b^*) = (\phi' - u^{*\prime})b'(0)" /> である。</p>
                <p><b>Step 2（E-L 方程式）</b> <InlineMath math="\eta" /> が <InlineMath math="(a, b^*)" /> 内の小区間の外で 0 なら、<InlineMath math="\Psi(\varepsilon, b^*) = 0" /> なので一意性から <InlineMath math="b(\varepsilon) = b^*" /> であり、区間を固定した問題になる。仮定から <InlineMath math="\varepsilon \mapsto J[b^*, u_\varepsilon]" /> は 0 で極小なので <InlineMath math="\delta J[u^*; \eta] = 0" /> であり、Theorem 2.1-1 の証明と Lemma 2.1-1 から <InlineMath math="[a, b^*]" /> で E-L 方程式が成り立つ。</p>
                <p><b>Step 3（区間の変化を含む微分）</b> 一般の <InlineMath math="\eta" /> について <InlineMath math="\displaystyle \Phi(\varepsilon) = \int_a^{b(\varepsilon)}F(x, u_\varepsilon, u_\varepsilon')\,dx" /> とおく。被積分関数は <InlineMath math="(x, \varepsilon)" /> について <InlineMath math="C^1" /> 級なので、上端の変化の項を加えて微分でき、</p>
                <BlockMath math="\Phi'(0) = F\big|_{b^*}\,b'(0) + \int_a^{b^*}(F_u\eta + F_{u'}\eta')\,dx" />
                <p>である。積分を部分積分し、Step 2 の E-L 方程式と <InlineMath math="\eta(a) = 0" /> を使うと、積分は <InlineMath math="F_{u'}|_{b^*}\eta(b^*)" /> に等しい。Step 1 の関係を代入して</p>
                <BlockMath math="\Phi'(0) = b'(0)\Big[F + (\phi' - u^{*\prime})F_{u'}\Big]_{x = b^*}" />
                <p>を得る。</p>
                <p><b>Step 4（結論）</b> <InlineMath math="\eta = x - a" /> をとると <InlineMath math="\eta(b^*) \ne 0" /> なので <InlineMath math="b'(0) \ne 0" /> である。仮定から <InlineMath math="\Phi" /> は <InlineMath math="\varepsilon = 0" /> で極小なので <InlineMath math="\Phi'(0) = 0" /> であり、括弧内が 0 となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">横断性条件の幾何学的意味</h2>

            <p className="leading-relaxed">
                弧長汎関数では、横断性条件は Example 3.2-1 で見た直交性そのものになります。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (弧長の場合は直交条件)">
                <p><InlineMath math="F = \sqrt{1 + u'^2}" />、<InlineMath math="F_{u'} = u'/\sqrt{1 + u'^2}" /> なので</p>
                <BlockMath math="\begin{aligned} F + (\phi' - u')F_{u'} &= \frac{1 + u'^2 + (\phi' - u')u'}{\sqrt{1 + u'^2}} \\ &= \frac{1 + u'\phi'}{\sqrt{1 + u'^2}} \end{aligned}" />
                <p>である。横断性条件は <InlineMath math="1 + u'\phi' = 0" />、すなわち極値曲線の傾き <InlineMath math="u'" /> と曲線の傾き <InlineMath math="\phi'" /> の積が <InlineMath math="-1" /> であり、2 本の曲線が終点で直交することを表す。Example 3.2-1 では <InlineMath math="u' = 1" />、<InlineMath math="\phi' = -1" /> で確かに成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (鉛直線と水平線)">
                <p>(1) 終点が鉛直線 <InlineMath math="x = b" /> 上を動く場合は、<InlineMath math="x" /> 座標が固定され値だけが動くので、§3.1 の右端自由の問題である。鉛直線は <InlineMath math="y = \phi(x)" /> の形に書けないが、横断性条件を <InlineMath math="\phi'" /> で割って <InlineMath math="\phi' \to \infty" /> とした極限 <InlineMath math="F_{u'} = 0" /> は、自然境界条件（Theorem 3.1-1）と一致する。</p>
                <p>(2) 終点が水平線 <InlineMath math="y = c" /> 上を動く場合は <InlineMath math="\phi' = 0" /> なので、条件は</p>
                <BlockMath math="\big[F - u'F_{u'}\big]_{x = b^*} = 0" />
                <p>である。これはベルトラミの公式（Proposition 2.1-1）の量が終点で 0 になるという条件で、<InlineMath math="F" /> が <InlineMath math="x" /> を含まなければ曲線全体で 0 になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                横断性条件は、光の進み方とも深く結びついています。
            </p>

            <ContentBox type="remark" title="光の反射とフェルマーの原理">
                <p>光は所要時間が停留する経路を進むというのがフェルマーの原理です。屈折率 <InlineMath math="n(x, y)" /> の媒質中の光路は <InlineMath math="\int n\sqrt{1 + u'^2}\,dx" /> の極値曲線です。このラグランジアンでも横断性条件は <InlineMath math="n(1 + u'\phi')/\sqrt{1 + u'^2} = 0" /> となり、やはり直交条件になります。点光源から出て最短時間で到達する点の集まり（波面）に、光線が直交するのはこのためです。反射の法則（入射角と反射角が等しい）やスネルの屈折の法則も、経路が途中で鏡や境界面に触れる問題として同様に導けます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「横断性条件」の内容を、次にまとめます。続く §3.3 では「端点が動く問題の例」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>終点が曲線 <InlineMath math="y = \phi(x)" /> 上を動く問題では、関数と積分区間の端をともに動かす。</li>
                    <li>極値を与える曲線は、E-L 方程式と横断性条件 <InlineMath math="F + (\phi' - u')F_{u'} = 0" /> を満たす。</li>
                    <li>弧長の場合、横断性条件は極値曲線と終点の曲線が直交することを表す。</li>
                    <li>鉛直線上の端点では自然境界条件、水平線上の端点では <InlineMath math="F - u'F_{u'} = 0" /> となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
