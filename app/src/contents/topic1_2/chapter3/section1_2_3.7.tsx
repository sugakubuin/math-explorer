import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SurfaceOfRevolutionAndPappus() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">定積分の応用として、曲線や図形の長さと体積を扱いました。本節では、曲線を回転してできる曲面の面積を求めます。さらに、重心を使うと回転体の計算が驚くほど簡単になることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転面の面積</h2>
            <p className="leading-relaxed">曲線を細かい線分に分け、各線分を回転した帯の面積を足し合わせます。半径 <InlineMath math="r_1, r_2" />、斜辺の長さ <InlineMath math="l" /> の円錐台の側面積は <InlineMath math="\pi (r_1 + r_2) l" /> です。この近似の極限を面積の定義とします。</p>

            <p className="leading-relaxed">体積の場合は、薄い円板の体積を足し合わせました。表面積では、同じように円柱の側面を使うと、正しい値になりません。面の傾きの分だけ、実際の帯は幅が広いからです。そのため、斜めの帯で近似する必要があります。</p>

            <ContentBox type="definition" title="Definition 3.7-1 （回転面の面積）">
                <p><InlineMath math="f" /> を <InlineMath math="[a, b]" /> 上の <InlineMath math="C^1" /> 級関数（微分可能で導関数が連続な関数、§2.5）で <InlineMath math="f(x) \geq 0" /> とする。曲線 <InlineMath math="y = f(x)" /> を <InlineMath math="x" /> 軸の周りに回転してできる曲面の面積 <InlineMath math="S" /> を、次の積分で定める。</p>
                <BlockMath math="S = 2\pi \int_a^b f(x) \sqrt{1 + f'(x)^2}\, dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.7-1 （球の表面積）">
                <p><InlineMath math="f(x) = \sqrt{r^2 - x^2}" /> とする。<InlineMath math="-r < x < r" /> では <InlineMath math="f'(x) = -x/f(x)" /> なので <InlineMath math="\sqrt{1 + f'(x)^2} = r / f(x)" /> であり、被積分関数 <InlineMath math="f \sqrt{1 + f'^2}" /> は定数 <InlineMath math="r" /> になる。</p>
                <p>端点 <InlineMath math="x = \pm r" /> では <InlineMath math="f'" /> が定義されないので、定義をそのまま使えない。そこで、小さい <InlineMath math="\delta > 0" /> に対し区間 <InlineMath math="[-r + \delta, r - \delta]" /> の部分の面積 <InlineMath math="2\pi r (2r - 2\delta)" /> を求め、<InlineMath math="\delta \to +0" /> とした極限を面積とすると、次の値を得る。</p>
                <BlockMath math="S = \lim_{\delta \to +0} 2\pi r (2r - 2\delta) = 4\pi r^2" />
                <p>このように積分区間の端で極限をとる積分を<strong>広義積分</strong>（こうぎせきぶん）といい、微分積分学II で詳しく扱う。</p>
            </ContentBox>
            <p className="leading-relaxed">被積分関数は「回転する円周の長さ <InlineMath math="2\pi f" />」と「曲線の長さの要素 <InlineMath math="ds = \sqrt{1 + f'^2}\, dx" />」の積です。<InlineMath math="ds" /> の代わりに <InlineMath math="dx" /> を使うのは誤りです。<InlineMath math="dx" /> では曲線の傾きが反映されません。</p>

            <ContentBox type="example" title="Example 3.7-2 （円錐の側面積）">
                <p><InlineMath math="f(x) = kx" />（<InlineMath math="0 \leq x \leq h" />、<InlineMath math="k > 0" />）を回転する。</p>
                <BlockMath math="S = 2\pi \int_0^h kx \sqrt{1 + k^2}\, dx = \pi k h^2 \sqrt{1 + k^2}" />
                <p>底面の半径 <InlineMath math="r = kh" />、母線の長さ <InlineMath math="l = h \sqrt{1 + k^2}" /> を使うと <InlineMath math="S = \pi r l" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">重心とパップス・ギュルダンの定理</h2>
            <p className="leading-relaxed">回転体の体積や面積は、図形の大きさ（面積や長さ）と、平均の位置の2つだけで決まります。その平均の位置が重心です。重心は、図形を一様な板や針金とみなしたときに、つり合いがとれる点です。</p>

            <ContentBox type="definition" title="Definition 3.7-2 （図形と曲線の重心）">
                <p>連続関数 <InlineMath math="0 \leq g(x) \leq f(x)" /> にはさまれた領域 <InlineMath math="D" />（<InlineMath math="a \leq x \leq b" />）の面積を <InlineMath math="A > 0" /> とする。次の値を <InlineMath math="D" /> の<b>重心（図心、centroid）</b>の <InlineMath math="y" /> 座標という。</p>
                <BlockMath math="\bar{y}_D = \frac{1}{A} \int_a^b \frac{f(x)^2 - g(x)^2}{2}\, dx" />
                <p>また、長さ <InlineMath math="L" /> の曲線 <InlineMath math="y = f(x)" /> の重心の <InlineMath math="y" /> 座標を、次で定める。</p>
                <BlockMath math="\bar{y}_C = \frac{1}{L} \int_a^b f(x) \sqrt{1 + f'(x)^2}\, dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.7-3 （半円板と半円弧の重心）">
                <p>上半円板（半径 <InlineMath math="r" />）では <InlineMath math="f(x) = \sqrt{r^2 - x^2}" />、<InlineMath math="g(x) = 0" />、<InlineMath math="A = \pi r^2 / 2" /> で、<InlineMath math="\displaystyle \int_{-r}^{r} \frac{r^2 - x^2}{2}\, dx = \frac{2 r^3}{3}" /> である。よって <InlineMath math="\bar{y}_D = 4r / (3\pi)" /> となる。</p>
                <p>半円弧では <InlineMath math="L = \pi r" /> で、Example 3.7-1 と同様に <InlineMath math="f\sqrt{1 + f'^2} = r" /> なので積分は <InlineMath math="2 r^2" /> となり、<InlineMath math="\bar{y}_C = 2r / \pi" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">対称な図形では、重心は対称軸の上にあるので、片方の座標は計算せずに分かります。重心の定義を使うと、次の定理はほとんど式の書き換えです。それでも、計算の手間を大きく減らします。</p>

            <ContentBox type="theorem" title="Theorem 3.7-1 （パップス・ギュルダンの定理）">
                <p>Definition 3.7-2 の状況で、<InlineMath math="x" /> 軸の周りの回転を考える。</p>
                <p>(1) 領域 <InlineMath math="D" /> の回転体の体積は、面積と重心が描く円周の長さの積である。</p>
                <BlockMath math="V = A \cdot 2\pi \bar{y}_D" />
                <p>(2) 曲線の回転面の面積は、曲線の長さと重心が描く円周の長さの積である。</p>
                <BlockMath math="S = L \cdot 2\pi \bar{y}_C" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 回転体の <InlineMath math="x" /> における断面は、外径 <InlineMath math="f(x)" />、内径 <InlineMath math="g(x)" /> の円環である。</p>
                <BlockMath math="V = \pi \int_a^b (f^2 - g^2)\, dx = 2\pi \int_a^b \frac{f^2 - g^2}{2}\, dx" />
                <p>右辺は定義により <InlineMath math="2\pi A \bar{y}_D" /> である。</p>
                <p>(2) Definition 3.7-1 の積分は、定義により <InlineMath math="2\pi L \bar{y}_C" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、回転軸と交わらない図形であれば、グラフにはさまれた形でなくても成り立ちます。代表例がトーラスです。</p>

            <ContentBox type="example" title="Example 3.7-4 （トーラス）">
                <p>中心が軸から距離 <InlineMath math="R" />、半径 <InlineMath math="r" />（<InlineMath math="r < R" />）の円板を回転する。この円板は、上下の半円 <InlineMath math="f(x) = R + \sqrt{r^2 - x^2}" /> と <InlineMath math="g(x) = R - \sqrt{r^2 - x^2}" />（<InlineMath math="-r \leq x \leq r" />）にはさまれた領域で、重心の高さは対称性により <InlineMath math="R" /> である。</p>
                <BlockMath math="V = \pi r^2 \cdot 2\pi R = 2\pi^2 R r^2" />
                <p>表面積は、円周を上下の2曲線に分けて足すと <InlineMath math="S = 2\pi r \cdot 2\pi R = 4\pi^2 R r" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">定理は逆向きにも使えます。体積や表面積が先にわかれば、重心が求まります。半円板を回転すると球になるので、<InlineMath math="\bar{y}_D = (4\pi r^3/3) / (\pi^2 r^2) = 4r/(3\pi)" /> と、積分せずに Example 3.7-3 の値が得られます。</p>

            <ContentBox type="remark" title="無限に広い面と有限の体積">
                <p><InlineMath math="y = 1/x" />（<InlineMath math="x \geq 1" />）を <InlineMath math="x" /> 軸の周りに回転した、どこまでも続く立体を考えます。<InlineMath math="1 \leq x \leq t" /> の部分の体積は <InlineMath math="\displaystyle \pi \int_1^t \frac{dx}{x^2} = \pi\left(1 - \frac{1}{t}\right)" /> で、<InlineMath math="t \to \infty" /> で <InlineMath math="\pi" /> に近づきます。</p>
                <p>一方、同じ部分の表面積は <InlineMath math="\sqrt{1 + f'^2} \geq 1" /> より <InlineMath math="\displaystyle 2\pi \int_1^t \frac{dx}{x} = 2\pi \log t" /> 以上で、<InlineMath math="t \to \infty" /> で限りなく大きくなります。体積は有限なのに表面積は無限大になるこの立体は、「ガブリエルのラッパ」あるいは「トリチェリのトランペット」と呼ばれます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>回転面の面積は <InlineMath math="\displaystyle 2\pi \int_a^b f \sqrt{1 + f'^2}\, dx" /> で定める（Definition 3.7-1）。</li>
                    <li>回転体の体積は、図形の面積と重心が描く円周の長さの積である（Theorem 3.7-1）。</li>
                    <li>回転面の面積は、曲線の長さと重心が描く円周の長さの積である（Theorem 3.7-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
