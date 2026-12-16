import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RegularCurvesAndArcLength() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                空間内を動く点の軌跡として曲線を考え、その「曲がり方」や「捩れ（ねじれ）方」を微積分で測るのが、微分幾何学の出発点です。そのためには、まず曲線を、微分できて、止まったり折れ曲がったりしない形で表す必要があります。この節では、正則曲線を定義し、曲線の長さを測る弧長を導入して、どんな正則曲線も、弧長を変数とする標準的なパラメータで表せることを示します。以下、曲線は <InlineMath math="\mathbb{R}^3" /> の中で考え、内積を <InlineMath math="\langle a, b \rangle" />、ノルムを <InlineMath math="|a|" />、外積を <InlineMath math="a \times b" /> と書きます。関数は、断りがなければ何回でも微分できる（<InlineMath math="C^\infty" /> 級）ものとします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則曲線と接ベクトル</h2>

            <p className="leading-relaxed">
                曲線を、区間から空間への写像としてとらえます。このとき、速度ベクトルが <InlineMath math="0" /> になる点では、曲線が一瞬止まって向きを変えることがあり、接線の方向が定まらなくなります。そこで、速度ベクトルが決して <InlineMath math="0" /> にならない曲線を考えます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (正則曲線)">
                <p>開区間 <InlineMath math="I \subset \mathbb{R}" /> から <InlineMath math="\mathbb{R}^3" /> への <InlineMath math="C^\infty" /> 級写像 <InlineMath math="\alpha : I \to \mathbb{R}^3" /> を、<b>パラメータ付き曲線（parametrized curve）</b>という。すべての <InlineMath math="t \in I" /> について、</p>
                <BlockMath math="\alpha'(t) \ne 0" />
                <p>が成り立つとき、<InlineMath math="\alpha" /> を<b>正則曲線（regular curve）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (正則曲線とそうでない曲線)">
                <p><InlineMath math="a > 0" />、<InlineMath math="b \in \mathbb{R}" /> に対し、<b>常螺旋（circular helix）</b> <InlineMath math="\alpha(t) = (a\cos t,\ a\sin t,\ bt)" /> を考える。</p>
                <BlockMath math="\alpha'(t) = (-a\sin t,\ a\cos t,\ b), \qquad |\alpha'(t)|^2 = a^2 + b^2 > 0" />
                <p>であるから、<InlineMath math="\alpha" /> は正則曲線である。一方、<InlineMath math="\beta(t) = (t^2, t^3, 0)" /> は、<InlineMath math="\beta'(t) = (2t, 3t^2, 0)" /> より <InlineMath math="\beta'(0) = 0" /> で、正則でない。この曲線は <InlineMath math="t = 0" /> で尖点（カスプ）をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正則曲線では、各点で接線の方向が定まります。速度ベクトルに関する用語を整理しておきます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (速度・速さ・接線)">
                <p>正則曲線 <InlineMath math="\alpha : I \to \mathbb{R}^3" /> に対し、<InlineMath math="\alpha'(t)" /> を点 <InlineMath math="\alpha(t)" /> での<b>速度ベクトル（velocity vector）</b>または<b>接ベクトル（tangent vector）</b>、<InlineMath math="|\alpha'(t)|" /> を<b>速さ（speed）</b>という。点 <InlineMath math="\alpha(t_0)" /> を通り、<InlineMath math="\alpha'(t_0)" /> の方向をもつ直線を、<b>接線（tangent line）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (常螺旋の速さと接線)">
                <p>Example 1.1-1 の常螺旋 <InlineMath math="\alpha" /> の速さは、すべての <InlineMath math="t" /> で <InlineMath math="\sqrt{a^2 + b^2}" /> で一定である。<InlineMath math="t = 0" /> では、<InlineMath math="\alpha(0) = (a, 0, 0)" />、<InlineMath math="\alpha'(0) = (0, a, b)" /> であるから、接線は <InlineMath math="s \mapsto (a,\ as,\ bs)" />（<InlineMath math="s \in \mathbb{R}" />）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弧長パラメータ</h2>

            <p className="leading-relaxed">
                同じ曲線でも、動く速さを変えれば、異なるパラメータ表示が得られます。曲線そのものの性質を調べるには、速さに左右されない「標準的な」パラメータがほしくなります。それが、曲線に沿って測った長さです。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (弧長)">
                <p>正則曲線 <InlineMath math="\alpha : I \to \mathbb{R}^3" /> と、基準点 <InlineMath math="t_0 \in I" /> に対し、</p>
                <BlockMath math="s(t) = \int_{t_0}^{t} |\alpha'(u)|\,du" />
                <p>を、<InlineMath math="t_0" /> から <InlineMath math="t" /> までの<b>弧長（arc length）</b>という。区間 <InlineMath math="[a, b]" /> に対応する曲線の長さは <InlineMath math="\displaystyle \int_a^b |\alpha'(u)|\,du" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (弧長の計算)">
                <p>常螺旋では <InlineMath math="|\alpha'(u)| = \sqrt{a^2 + b^2}" /> であるから、<InlineMath math="t_0 = 0" /> として、</p>
                <BlockMath math="s(t) = \sqrt{a^2 + b^2}\; t" />
                <p>である。1 周分（<InlineMath math="0 \leqq t \leqq 2\pi" />）の長さは <InlineMath math="2\pi\sqrt{a^2 + b^2}" /> で、<InlineMath math="b = 0" /> のとき、半径 <InlineMath math="a" /> の円周の長さ <InlineMath math="2\pi a" /> に一致する。また、懸垂線（けんすいせん） <InlineMath math="\gamma(t) = (t, \cosh t, 0)" /> では、<InlineMath math="|\gamma'(t)| = \sqrt{1 + \sinh^2 t} = \cosh t" /> で、<InlineMath math="s(t) = \sinh t" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                弧長 <InlineMath math="s" /> を新しいパラメータにとると、速さがつねに <InlineMath math="1" /> になります。そのようなパラメータ表示が、正則曲線であれば必ず存在することを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (弧長パラメータの存在)">
                <p>正則曲線 <InlineMath math="\alpha : I \to \mathbb{R}^3" /> に対し、弧長 <InlineMath math="s" /> は <InlineMath math="I" /> から、ある開区間 <InlineMath math="J" /> への <InlineMath math="C^\infty" /> 級の全単射で、逆写像 <InlineMath math="t = t(s)" /> も <InlineMath math="C^\infty" /> 級である。さらに、<InlineMath math="\beta(s) = \alpha(t(s))" /> は、</p>
                <BlockMath math="|\beta'(s)| = 1" />
                <p>を満たす。このような <InlineMath math="\beta" /> を、<InlineMath math="\alpha" /> の<b>弧長パラメータ表示（arc-length parametrization）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\alpha'(t)| = \sqrt{\langle \alpha'(t), \alpha'(t) \rangle}" /> は、根号の中が正であるから <InlineMath math="C^\infty" /> 級である。したがって <InlineMath math="s" /> は <InlineMath math="C^\infty" /> 級で、<InlineMath math="s'(t) = |\alpha'(t)| > 0" /> である。<InlineMath math="s" /> は狭義単調増加であるから、<InlineMath math="I" /> から像 <InlineMath math="J = s(I)" /> への全単射で、<InlineMath math="J" /> は開区間である。</p>
                <p className="mt-4"><InlineMath math="s' \ne 0" /> であるから、逆関数の定理により、逆写像 <InlineMath math="t(s)" /> は <InlineMath math="C^\infty" /> 級で、</p>
                <BlockMath math="t'(s) = \frac{1}{s'(t(s))} = \frac{1}{|\alpha'(t(s))|}" />
                <p>である。合成関数の微分により、</p>
                <BlockMath math="\beta'(s) = \alpha'(t(s))\,t'(s) = \frac{\alpha'(t(s))}{|\alpha'(t(s))|}" />
                <p>であるから、<InlineMath math="|\beta'(s)| = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.1-4 (弧長パラメータ表示)">
                <p>常螺旋では、<InlineMath math="c = \sqrt{a^2 + b^2}" /> として <InlineMath math="s = ct" /> であるから、</p>
                <BlockMath math="\beta(s) = \Bigl(a\cos\frac{s}{c},\ a\sin\frac{s}{c},\ \frac{bs}{c}\Bigr)" />
                <p>で、<InlineMath math="|\beta'(s)|^2 = (a^2 + b^2)/c^2 = 1" /> である。特に <InlineMath math="b = 0" /> のとき、半径 <InlineMath math="a" /> の円は <InlineMath math="\beta(s) = (a\cos(s/a),\ a\sin(s/a),\ 0)" /> と表される。</p>
            </ContentBox>

            <p className="leading-relaxed">
                弧長は、曲線に固有の量でなければなりません。パラメータの取り換えで長さが変わるようでは、「曲線の長さ」とはいえないからです。これを確かめておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (長さのパラメータ変換不変性)">
                <p><InlineMath math="\alpha : I \to \mathbb{R}^3" /> を正則曲線、<InlineMath math="\varphi : J \to I" /> を、<InlineMath math="\varphi'(\tau) \ne 0" /> を満たす <InlineMath math="C^\infty" /> 級の全単射とする。このとき <InlineMath math="\tilde{\alpha} = \alpha \circ \varphi" /> は正則曲線で、<InlineMath math="\varphi" /> で対応する区間の曲線の長さは等しい。</p>
                <BlockMath math="\int_{\tau_1}^{\tau_2} |\tilde{\alpha}'(\tau)|\,d\tau = \int_{\varphi([\tau_1, \tau_2])} |\alpha'(t)|\,dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>合成関数の微分により <InlineMath math="\tilde{\alpha}'(\tau) = \alpha'(\varphi(\tau))\,\varphi'(\tau) \ne 0" /> であるから、<InlineMath math="\tilde{\alpha}" /> は正則である。</p>
                <p className="mt-4"><InlineMath math="|\tilde{\alpha}'(\tau)| = |\alpha'(\varphi(\tau))|\,|\varphi'(\tau)|" /> である。<InlineMath math="\varphi'" /> は符号を変えないから、<InlineMath math="\varphi' > 0" /> のとき、置換積分 <InlineMath math="t = \varphi(\tau)" /> により、左辺は右辺に等しい。<InlineMath math="\varphi' < 0" /> のときは、<InlineMath math="|\varphi'| = -\varphi'" /> で、積分の向きがちょうど逆になるので、同じ値になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.1-5 (速さを変えた円周)">
                <p>円 <InlineMath math="\alpha(t) = (\cos t, \sin t, 0)" />（<InlineMath math="0 < t < 2\pi" />）と、<InlineMath math="\varphi(\tau) = \tau^2" />（<InlineMath math="0 < \tau < \sqrt{2\pi}" />）による <InlineMath math="\tilde{\alpha}(\tau) = (\cos \tau^2, \sin \tau^2, 0)" /> を考える。<InlineMath math="|\tilde{\alpha}'(\tau)| = 2\tau" /> であるから、<InlineMath math="\tilde{\alpha}" /> の長さは <InlineMath math="\displaystyle \int_0^{\sqrt{2\pi}} 2\tau\,d\tau = 2\pi" /> で、<InlineMath math="\alpha" /> の長さ <InlineMath math="2\pi" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="弧長パラメータと物理的な意味">
                <p>弧長パラメータ表示は、曲線の上を、一定の速さ 1 で動く点の運動に対応します。物理では、質点の運動の軌跡（曲線という幾何学的対象）と、その軌跡上での時間の進み方（パラメータの取り方）を分けて考えることが重要で、弧長はその前者だけを取り出すための標準的な時計の役割を果たします。以後、曲率や捩率（れいりつ）は、この弧長パラメータ表示を用いて定義します（§1.2、§1.3）。弧長パラメータ表示は、開区間上の正則曲線であれば存在しますが、具体的に積分を実行できて、逆関数が初等関数で書けるのは、常螺旋のような特別な場合に限られます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「正則曲線と弧長パラメータ」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「曲率と主法線ベクトル」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則曲線は、速度ベクトルがどの点でも <InlineMath math="0" /> でない <InlineMath math="C^\infty" /> 級の曲線である（Definition 1.1-1）。</li>
                    <li>弧長 <InlineMath math="\displaystyle s(t) = \int_{t_0}^t |\alpha'|" /> は、曲線の長さを測り、パラメータ変換で変わらない（Definition 1.1-3、Proposition 1.1-1）。</li>
                    <li>正則曲線は、速さが 1 の弧長パラメータ表示をもつ（Theorem 1.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
