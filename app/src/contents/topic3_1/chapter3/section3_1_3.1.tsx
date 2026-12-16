import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function ParametricCurves() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 1・2 では場の微分を扱いました。本章からは場の積分に進みます。最初に扱うのは、曲線に沿った積分である線積分です。曲線と線積分は微分積分学にも現れますが、本章ではそれをベクトル解析の立場から整理し直し、保存場とポテンシャルの理論まで進めます。本節では、その土台となる曲線のパラメータ表示と弧長を確認します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータ曲線と接ベクトル</h2>

            <p>
                曲線を、時刻 <InlineMath math="t" /> における点の位置として表します。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (パラメータ曲線)">
                <p>閉区間 <InlineMath math="[a, b]" /> から <InlineMath math="\mathbb{R}^n" /> への連続写像 <InlineMath math="\mathbf{r} : [a, b] \to \mathbb{R}^n" /> を<b>パラメータ曲線（parametrized curve）</b>といい、<InlineMath math="\mathbf{r}(a)" /> を始点、<InlineMath math="\mathbf{r}(b)" /> を終点という。</p>
                <p className="mt-2">(1) <InlineMath math="\mathbf{r}" /> が <InlineMath math="C^1" /> 級で、すべての <InlineMath math="t" /> で <InlineMath math="\mathbf{r}'(t) \neq \mathbf{0}" /> であるとき、<b>正則曲線（滑らかな曲線、regular curve）</b>という。</p>
                <p className="mt-2">(2) 分点 <InlineMath math="a = t_0 < t_1 < \cdots < t_m = b" /> があって、各 <InlineMath math="[t_{k-1}, t_k]" /> 上で <InlineMath math="\mathbf{r}" /> が <InlineMath math="C^1" /> 級であり、分点を除いて <InlineMath math="\mathbf{r}'(t) \neq \mathbf{0}" /> であるとき、<b>区分的に滑らかな曲線（piecewise smooth curve）</b>という。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbf{r}(a) = \mathbf{r}(b)" /> のとき<b>閉曲線（closed curve）</b>という。<InlineMath math="\mathbf{r}" /> が <InlineMath math="[a, b]" /> 上で単射であるとき、または閉曲線で <InlineMath math="[a, b)" /> 上で単射であるとき、<b>単純曲線（simple curve）</b>という。</p>
                <p className="mt-2">以下、単に曲線といえば区分的に滑らかな曲線を指し、その像も同じ記号 <InlineMath math="C" /> で表す。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (正則な曲線と尖点)">
                <p>(1) 円 <InlineMath math="\mathbf{r}(t) = (\cos t, \sin t)" />（<InlineMath math="0 \le t \le 2\pi" />）は <InlineMath math="\mathbf{r}'(t) = (-\sin t, \cos t)" />、<InlineMath math="|\mathbf{r}'(t)| = 1" /> なので正則であり、単純閉曲線である。</p>
                <p className="mt-2">(2) 螺旋（つるまき線）<InlineMath math="\mathbf{r}(t) = (a\cos t, a\sin t, bt)" />（<InlineMath math="a > 0" />）は <InlineMath math="|\mathbf{r}'(t)| = \sqrt{a^2 + b^2} > 0" /> なので正則である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbf{r}(t) = (t^2, t^3)" />（<InlineMath math="-1 \le t \le 1" />）は <InlineMath math="C^1" /> 級だが <InlineMath math="\mathbf{r}'(0) = (0, 0)" /> なので正則でない。像は <InlineMath math="y = \pm|x|^{3/2}" /> であり、原点で尖っている（尖点）。<InlineMath math="[-1, 0]" /> と <InlineMath math="[0, 1]" /> に分ければ区分的に滑らかな曲線である。</p>

            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>正則な曲線と尖点。円と螺旋は、速度ベクトルが零にならない正則な曲線である。<InlineMath math="(t^2,t^3)" /> は、<InlineMath math="t=0" /> で速度ベクトルが <InlineMath math="\mathbf{0}" /> になり、原点が尖点になる。</>}>
                <Fig3_1_1 />
            </Figure>

            <p>
                正則な曲線では、速度ベクトルが曲線の向きを与えます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-2 (接ベクトル)">
                <p>曲線 <InlineMath math="\mathbf{r}" /> が <InlineMath math="C^1" /> 級である点 <InlineMath math="t" /> で、<InlineMath math="\mathbf{r}'(t)" /> を<b>接ベクトル（tangent vector）</b>という。<InlineMath math="\mathbf{r}'(t) \neq \mathbf{0}" /> のとき</p>
                <BlockMath math="\mathbf{T}(t) = \frac{\mathbf{r}'(t)}{|\mathbf{r}'(t)|}" />
                <p className="mt-2">を<b>単位接ベクトル（unit tangent vector）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (螺旋の単位接ベクトル)">
                <p>螺旋 <InlineMath math="\mathbf{r}(t) = (a\cos t, a\sin t, bt)" /> では</p>
                <BlockMath math="\mathbf{T}(t) = \frac{1}{\sqrt{a^2 + b^2}}(-a\sin t, a\cos t, b)" />
                <p className="mt-2">である。<InlineMath math="\mathbf{T}(t) \cdot \mathbf{e}_3 = b/\sqrt{a^2 + b^2}" /> は <InlineMath math="t" /> によらないので、螺旋の接線は <InlineMath math="z" /> 軸と一定の角をなす。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">単位接ベクトルは、曲線の進む向きだけを取り出したもので、速さの情報を含みません。同じ曲線を速くたどっても遅くたどっても、進む向きが同じならば単位接ベクトルは変わりません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">弧長</h2>

            <p>
                曲線の長さは、速さを時間で積分したものとして定義します。
            </p>

            <ContentBox type="definition" title="Definition 3.1-3 (弧長)">
                <p><InlineMath math="C^1" /> 級曲線 <InlineMath math="\mathbf{r} : [a, b] \to \mathbb{R}^n" /> の<b>弧長（arc length）</b>を</p>
                <BlockMath math="L = \int_a^b |\mathbf{r}'(t)|\,dt" />
                <p className="mt-2">と定める。区分的に滑らかな曲線では、各区間 <InlineMath math="[t_{k-1}, t_k]" /> の弧長の和と定める。また</p>
                <BlockMath math="s(t) = \int_a^t |\mathbf{r}'(\tau)|\,d\tau" />
                <p className="mt-2">を<b>弧長関数（arc length function）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (サイクロイドの弧長)">
                <p>サイクロイド <InlineMath math="\mathbf{r}(t) = (t - \sin t, 1 - \cos t)" />（<InlineMath math="0 \le t \le 2\pi" />）では <InlineMath math="\mathbf{r}'(t) = (1 - \cos t, \sin t)" /> なので</p>
                <BlockMath math="|\mathbf{r}'(t)|^2 = 2 - 2\cos t = 4\sin^2\frac{t}{2}" />
                <p className="mt-2">である。<InlineMath math="0 \le t \le 2\pi" /> で <InlineMath math="\sin(t/2) \ge 0" /> なので <InlineMath math="|\mathbf{r}'(t)| = 2\sin(t/2)" /> であり、</p>
                <BlockMath math="L = \int_0^{2\pi} 2\sin\frac{t}{2}\,dt = \left[-4\cos\frac{t}{2}\right]_0^{2\pi} = 4 + 4 = 8" />
                <p className="mt-2">である。両端 <InlineMath math="t = 0, 2\pi" /> では <InlineMath math="\mathbf{r}' = \mathbf{0}" /> だが、区分的に滑らかな曲線の条件はみたしている。</p>

            </ContentBox>

            <p>
                弧長は曲線の像だけで決まるべき量です。実際、パラメータの付け替えで値が変わらないことを示せます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (弧長のパラメータ不変性)">
                <p><InlineMath math="\mathbf{r} : [a, b] \to \mathbb{R}^n" /> を <InlineMath math="C^1" /> 級曲線、<InlineMath math="\varphi : [c, d] \to [a, b]" /> を <InlineMath math="C^1" /> 級の全単射で、すべての <InlineMath math="\tau" /> で <InlineMath math="\varphi'(\tau) \neq 0" /> をみたすものとする。このとき曲線 <InlineMath math="\tilde{\mathbf{r}} = \mathbf{r} \circ \varphi : [c, d] \to \mathbb{R}^n" /> の弧長は <InlineMath math="\mathbf{r}" /> の弧長に等しい。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi'" /> は連続で <InlineMath math="0" /> にならないので、中間値の定理より <InlineMath math="\varphi'" /> の符号は一定である。連鎖律より <InlineMath math="\tilde{\mathbf{r}}'(\tau) = \mathbf{r}'(\varphi(\tau))\varphi'(\tau)" /> なので、<InlineMath math="|\tilde{\mathbf{r}}'(\tau)| = |\mathbf{r}'(\varphi(\tau))|\,|\varphi'(\tau)|" /> である。</p>
                <p className="mt-2"><InlineMath math="\varphi' > 0" /> のとき、<InlineMath math="\varphi" /> は増加で <InlineMath math="\varphi(c) = a" />、<InlineMath math="\varphi(d) = b" /> である。置換積分 <InlineMath math="t = \varphi(\tau)" /> より</p>
                <BlockMath math="\int_c^d |\mathbf{r}'(\varphi(\tau))|\,\varphi'(\tau)\,d\tau = \int_a^b |\mathbf{r}'(t)|\,dt" />
                <p className="mt-2">である。<InlineMath math="\varphi' < 0" /> のとき、<InlineMath math="\varphi(c) = b" />、<InlineMath math="\varphi(d) = a" /> であり、<InlineMath math="|\varphi'| = -\varphi'" /> なので</p>
                <BlockMath math="\begin{aligned} &\int_c^d |\mathbf{r}'(\varphi(\tau))|\,(-\varphi'(\tau))\,d\tau \\ &\quad = -\int_b^a |\mathbf{r}'(t)|\,dt \\ &\quad = \int_a^b |\mathbf{r}'(t)|\,dt \end{aligned}" />
                <p className="mt-2">である。いずれの場合も弧長は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                向きを逆にしても弧長が変わらないのは、絶対値 <InlineMath math="|\varphi'|" /> が積分の上下の入れ替えによる符号を打ち消すためです。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (円周の2通りの表示)">
                <p>半径 <InlineMath math="R" /> の円周を <InlineMath math="\mathbf{r}(t) = (R\cos t, R\sin t)" />（<InlineMath math="0 \le t \le 2\pi" />）と表すと、速さは <InlineMath math="R" /> なので弧長は <InlineMath math="2\pi R" /> である。<InlineMath math="t = 2\tau" />（<InlineMath math="0 \le \tau \le \pi" />）と置き換えた <InlineMath math="\tilde{\mathbf{r}}(\tau) = (R\cos 2\tau, R\sin 2\tau)" /> では、速さは <InlineMath math="2R" /> で区間の長さは <InlineMath math="\pi" /> なので、弧長は <InlineMath math="2R \cdot \pi = 2\pi R" /> となり一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">弧長がパラメータの選び方によらないことは、長さが曲線そのものの量であることを意味します。一方、速度ベクトルはパラメータの選び方に依存します。この違いは、次節以降の線積分でも重要になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">弧長パラメータ</h2>

            <p>
                正則曲線は、弧長そのものをパラメータにとることができます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (弧長による再パラメータ化)">
                <p><InlineMath math="\mathbf{r} : [a, b] \to \mathbb{R}^n" /> を正則曲線、<InlineMath math="L" /> をその弧長とする。弧長関数 <InlineMath math="s : [a, b] \to [0, L]" /> は全単射であり、その逆関数 <InlineMath math="t = t(s)" /> は <InlineMath math="C^1" /> 級である。曲線 <InlineMath math="\boldsymbol{\gamma}(s) = \mathbf{r}(t(s))" />（<InlineMath math="0 \le s \le L" />）は</p>
                <BlockMath math="\left|\frac{d\boldsymbol{\gamma}}{ds}(s)\right| = 1" />
                <p className="mt-2">をみたす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\mathbf{r}'(t)|" /> は連続なので、微分積分学の基本定理より <InlineMath math="s" /> は <InlineMath math="C^1" /> 級で <InlineMath math="s'(t) = |\mathbf{r}'(t)|" /> である。正則性より <InlineMath math="s'(t) > 0" /> なので <InlineMath math="s" /> は狭義単調増加であり、<InlineMath math="s(a) = 0" />、<InlineMath math="s(b) = L" /> と中間値の定理より <InlineMath math="[a, b]" /> から <InlineMath math="[0, L]" /> への全単射である。1変数の逆関数の微分法より、逆関数 <InlineMath math="t(s)" /> は微分可能で <InlineMath math="t'(s) = 1/s'(t(s)) = 1/|\mathbf{r}'(t(s))|" /> であり、これは連続なので <InlineMath math="t(s)" /> は <InlineMath math="C^1" /> 級である。連鎖律より</p>
                <BlockMath math="\left|\frac{d\boldsymbol{\gamma}}{ds}\right| = |\mathbf{r}'(t(s))|\,t'(s) = 1" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                速さが常に <InlineMath math="1" /> なので、弧長パラメータ <InlineMath math="s" /> では「パラメータの増分」と「曲線上を進んだ距離」が一致します。
            </p>

            <ContentBox type="example" title="Example 3.1-5 (螺旋の弧長パラメータ)">
                <p>螺旋 <InlineMath math="\mathbf{r}(t) = (a\cos t, a\sin t, bt)" />（<InlineMath math="t \ge 0" />）では速さが <InlineMath math="c = \sqrt{a^2 + b^2}" /> で一定なので、<InlineMath math="s = ct" /> である。よって弧長パラメータ表示は</p>
                <BlockMath math="\boldsymbol{\gamma}(s) = \left(a\cos\frac{s}{c}, a\sin\frac{s}{c}, \frac{bs}{c}\right)" />
                <p className="mt-2">であり、<InlineMath math="|\boldsymbol{\gamma}'(s)|^2 = (a^2\sin^2(s/c) + a^2\cos^2(s/c) + b^2)/c^2 = (a^2 + b^2)/c^2 = 1" /> となる。</p>

            </ContentBox>

            <p>
                弧長パラメータは、曲線の形を調べる理論の出発点です。
            </p>

            <ContentBox type="remark" title="曲率と捩率への展開">
                <p>弧長パラメータ表示 <InlineMath math="\boldsymbol{\gamma}(s)" /> では、単位接ベクトル <InlineMath math="\mathbf{T} = \boldsymbol{\gamma}'(s)" /> の変化の速さ <InlineMath math="|\mathbf{T}'(s)|" /> が曲がり具合（曲率）を表します。空間曲線ではさらに、曲線が平面からねじれる度合い（捩率、れいりつ）が定義されます。フルネ＝セレの公式はこれらを結ぶ関係式であり、曲線や曲面の形の理論は微分幾何で本格的に扱います。本トピックでは弧長を積分の道具として使います。</p>

            </ContentBox>

            <p className="leading-relaxed">弧長の積分は、初等関数で表せないことも多くあります。楕円の周の長さがその例です。弧長パラメータは、実際の計算の道具というより、理論を簡潔に述べるための道具として使われます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パラメータ曲線は区間からの連続写像であり、<InlineMath math="\mathbf{r}' \neq \mathbf{0}" /> をみたす <InlineMath math="C^1" /> 級曲線が正則曲線、それを有限個つないだものが区分的に滑らかな曲線である。</li>
                    <li>弧長は <InlineMath math="\displaystyle L = \int_a^b |\mathbf{r}'(t)|\,dt" /> であり、導関数が <InlineMath math="0" /> にならない変数変換で不変である。</li>
                    <li>正則曲線は弧長で再パラメータ化でき、そのとき速さは <InlineMath math="1" /> になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
