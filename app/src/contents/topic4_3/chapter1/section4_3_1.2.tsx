import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FirstAndSecondKindIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">楕円積分は無数にありますが、置換と部分積分を使うと、3つの基本形に帰着できます。本節では、そのうちの第一種と第二種を定義し、完全楕円積分の基本性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">多項式 <InlineMath math="P" /> の形や有理関数 <InlineMath math="R" /> の取り方は自由なので、楕円積分の種類は無限にあるように見えます。しかし実際には、置換によって平方根の中をそろえ、部分積分で次数を下げることができます。最後に残る形を特定しておけば、数表や数値計算はその形についてだけ用意すれば十分です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ルジャンドルの標準形</h2>

            <ContentBox type="definition" title="Definition 1.2-1 (第一種・第二種楕円積分)">
                <p><InlineMath math="0 \le k < 1" /> とする。次の <InlineMath math="F(\varphi, k)" /> を<b>第一種楕円積分</b>、<InlineMath math="E(\varphi, k)" /> を<b>第二種楕円積分</b>という。</p>
                <BlockMath math="\begin{aligned} F(\varphi, k) &= \int_0^{\varphi}\frac{d\theta}{\sqrt{1 - k^2\sin^2\theta}} \\ E(\varphi, k) &= \int_0^{\varphi}\sqrt{1 - k^2\sin^2\theta}\,d\theta \end{aligned}" />
                <p><InlineMath math="\varphi = \pi/2" /> のとき、<b>第一種・第二種の完全楕円積分</b>といい、<InlineMath math="K(k)" />、<InlineMath math="E(k)" /> と書く。<InlineMath math="k" /> を<b>母数（modulus）</b>、<InlineMath math="k' = \sqrt{1 - k^2}" /> を<b>補母数</b>といい、<InlineMath math="K'(k) = K(k')" />、<InlineMath math="E'(k) = E(k')" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (楕円の周長)">
                <p>長半径 <InlineMath math="a" />、短半径 <InlineMath math="b" /> の楕円の周長は <InlineMath math="4aE(k)" />、<InlineMath math="k = \sqrt{1 - b^2/a^2}" /> である。<InlineMath math="k" /> は離心率にあたる。<InlineMath math="b = a" /> なら <InlineMath math="k = 0" /> で、<InlineMath math="E(0) = \pi/2" /> より周長は <InlineMath math="2\pi a" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="x = \sin\theta" /> と置換すると、<InlineMath math="F(\varphi, k)" /> は次の<b>ヤコビの形</b>になります。</p>
            <BlockMath math="\int_0^{\sin\varphi}\frac{dx}{\sqrt{(1 - x^2)(1 - k^2x^2)}}" />
            <p className="leading-relaxed">母数 <InlineMath math="k" /> は、平方根の中の4つの根 <InlineMath math="\pm 1, \pm 1/k" /> の配置を決めるパラメータです。次の定理は、これらの形が基本的である理由を述べます。</p>

            <p className="leading-relaxed">数値計算の観点からは、母数の範囲を限定できることも重要です。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (標準形への帰着)">
                <p>任意の楕円積分は、初等関数と、第一種・第二種・第三種の楕円積分の1次結合で表せる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。第三種は次節で定義する。<InlineMath math="y^2 = P(x)" /> より <InlineMath math="R(x, y) = R_1(x) + R_2(x)/y" /> と書け、<InlineMath math="R_1" /> の積分は初等的である。1次分数変換で <InlineMath math="y^2 = (1 - x^2)(1 - k^2x^2)" /> としてよい。<InlineMath math="R_2" /> を奇関数と偶関数に分けると、奇の部分は <InlineMath math="u = x^2" /> により2次式の場合になる。偶の部分を <InlineMath math="x^2" /> の部分分数に分解し、部分積分で得られる漸化式を使って指数を下げると、残るのは <InlineMath math="dx/y" />、<InlineMath math="x^2dx/y" />、<InlineMath math="dx/((1 - nx^2)y)" /> の3種類である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積分区間を <InlineMath math="0" /> から <InlineMath math="\pi/2" /> までにしたものは、特に重要です。振り子の周期や楕円の周長など、1周期分の量はこの形になります。母数の関数として、どう変化するかを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">完全楕円積分の性質</h2>

            <ContentBox type="proposition" title="Proposition 1.2-1 (単調性と端の値)">
                <p><InlineMath math="K(k)" /> は <InlineMath math="[0, 1)" /> で単調増加、<InlineMath math="E(k)" /> は単調減少である。さらに次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &K(0) = E(0) = \frac{\pi}{2} \\ &\lim_{k\to 1}K(k) = \infty, \quad \lim_{k\to 1}E(k) = 1 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>被積分関数は <InlineMath math="k" /> に関してそれぞれ単調で、<InlineMath math="k = 0" /> では <InlineMath math="1" /> である。<InlineMath math="k \to 1" /> の極限を調べる。<InlineMath math="E" /> の被積分関数は <InlineMath math="\sqrt{\cos^2\theta + k'^2\sin^2\theta}" /> で、<InlineMath math="\cos\theta" /> との差は <InlineMath math="k'" /> 以下である。よって一様収束し、次を得る。</p>
                <BlockMath math="\lim_{k\to1}E(k) = \int_0^{\pi/2}\cos\theta\,d\theta = 1" />
                <p><InlineMath math="K" /> については、<InlineMath math="\delta > 0" /> に対し <InlineMath math="[0, \pi/2 - \delta]" /> で被積分関数が <InlineMath math="1/\cos\theta" /> に一様収束するので</p>
                <BlockMath math="\liminf_{k\to1}K(k) \ge \int_0^{\pi/2-\delta}\frac{d\theta}{\cos\theta}" />
                <p>である。右辺は <InlineMath math="\delta \to 0" /> でいくらでも大きくなる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な値は、べき級数で計算できます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (べき級数展開)">
                <p><InlineMath math="c_n = \dfrac{(2n-1)!!}{(2n)!!}" />（<InlineMath math="c_0 = 1" />）とすると、<InlineMath math="0 \le k < 1" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} K(k) &= \frac{\pi}{2}\sum_{n=0}^\infty c_n^2k^{2n} \\ E(k) &= -\frac{\pi}{2}\sum_{n=0}^\infty\frac{c_n^2k^{2n}}{2n-1} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二項定理より <InlineMath math="\displaystyle (1 - x)^{-1/2} = \sum c_nx^n" />、<InlineMath math="\displaystyle (1 - x)^{1/2} = -\sum c_nx^n/(2n - 1)" /> である。<InlineMath math="x = k^2\sin^2\theta" /> を代入すると、級数は <InlineMath math="\theta" /> について一様収束するので項別積分できる。ウォリスの積分 <InlineMath math="\displaystyle \int_0^{\pi/2}\sin^{2n}\theta\,d\theta = (\pi/2)c_n" /> を使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">はじめの数項を書くと、小さい母数での近似式が得られます。</p>

            <ContentBox type="example" title="Example 1.2-2 (振り子の周期の補正)">
                <p>Theorem 1.2-2 より <InlineMath math="K(k) = (\pi/2)(1 + k^2/4 + 9k^4/64 + \cdots)" /> である。最大の振れ角が <InlineMath math="10^\circ" /> なら <InlineMath math="k = \sin 5^\circ \approx 0.0872" /> で、周期は小振幅の値より約 <InlineMath math="0.19\%" /> 長い。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルジャンドルの関係式</h2>
            <p className="leading-relaxed"><InlineMath math="K" /> と <InlineMath math="E" /> は、母数で微分すると互いに移り合います。この関係から、母数 <InlineMath math="k" /> と補母数 <InlineMath math="k'" /> の積分を結ぶ美しい恒等式が得られます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (母数に関する微分)">
                <p><InlineMath math="0 < k < 1" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \frac{dE}{dk} &= \frac{E - K}{k} \\ \frac{dK}{dk} &= \frac{E - k'^2K}{kk'^2} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta = \sqrt{1 - k^2\sin^2\theta}" /> と書く。第1式は <InlineMath math="E" /> を積分記号下で微分し、<InlineMath math="E - K = -k^2\int\sin^2\theta/\Delta\,d\theta" /> を使えば従う。第2式では <InlineMath math="dK/dk = \int k\sin^2\theta/\Delta^3\,d\theta" /> である。恒等式</p>
                <BlockMath math="\frac{d}{d\theta}\frac{\sin\theta\cos\theta}{\Delta} = \frac{1}{k^2}\left(\Delta - \frac{k'^2}{\Delta^3}\right)" />
                <p>を <InlineMath math="0" /> から <InlineMath math="\pi/2" /> まで積分すると <InlineMath math="\int d\theta/\Delta^3 = E/k'^2" /> を得る。<InlineMath math="k^2\sin^2\theta = 1 - \Delta^2" /> と合わせると第2式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この2式を使うと、次の関係式は微分の計算で示せます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-3 (ルジャンドルの関係式)">
                <p><InlineMath math="0 < k < 1" /> で次が成り立つ。</p>
                <BlockMath math="EK' + E'K - KK' = \frac{\pi}{2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺を <InlineMath math="W(k)" /> とおく。<InlineMath math="dk'/dk = -k/k'" /> と Proposition 1.2-2 を使って微分すると、すべての項が打ち消し合い <InlineMath math="W'(k) = 0" /> となる。よって <InlineMath math="W" /> は定数である。<InlineMath math="k \to 0" /> とすると <InlineMath math="E - K = O(k^2)" />、<InlineMath math="K' = O(\log(1/k))" /> より <InlineMath math="(E - K)K' \to 0" /> であり、<InlineMath math="E'K \to 1 \cdot \pi/2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この関係式は、第4章で扱う格子の周期の関係式の原型です。</p>

            <ContentBox type="example" title="Example 1.2-3 (自己補的な母数)">
                <p><InlineMath math="k = k' = 1/\sqrt2" /> では <InlineMath math="K = K'" />、<InlineMath math="E = E'" /> なので、次が成り立つ。</p>
                <BlockMath math="2EK - K^2 = \frac{\pi}{2}" />
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="母数の記法の違い">
                <p>文献や数式ソフトでは、母数 <InlineMath math="k" /> の代わりにパラメータ <InlineMath math="m = k^2" /> を引数にする流儀があります。同じ記号 <InlineMath math="K(0.5)" /> でも値が異なるので、数値を利用するときは定義を確認してください。本トピックでは、一貫して母数 <InlineMath math="k" /> を使います。</p>
            </ContentBox>
            <p className="leading-relaxed">完全楕円積分は母数の関数として、単調性、級数展開、微分の関係式をもつ、よく性質のわかった関数です。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>楕円積分は3種類の標準形に帰着する（Theorem 1.2-1）。</li>
                    <li><InlineMath math="K(k)" />、<InlineMath math="E(k)" /> はべき級数で表せる（Theorem 1.2-2）。</li>
                    <li><InlineMath math="K, E" /> は微分で互いに移り合い、ルジャンドルの関係式を満たす（Proposition 1.2-2、Theorem 1.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
