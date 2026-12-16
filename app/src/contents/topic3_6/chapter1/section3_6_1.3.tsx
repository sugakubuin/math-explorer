import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FirstVariation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                多変数関数の最小点では、どの方向に微分しても 0 になりました。この節では、汎関数の方向微分にあたる第一変分を定義し、積分汎関数について計算公式を導きます。さらに、極小という局所的な概念を定め、極小点で第一変分が 0 になることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第一変分の定義</h2>

            <p className="leading-relaxed">
                変分 <InlineMath math="u + \varepsilon\eta" /> を考えると、<InlineMath math="J[u + \varepsilon\eta]" /> は <InlineMath math="\varepsilon" /> の関数です。その <InlineMath math="\varepsilon = 0" /> での微分係数が、<InlineMath math="\eta" /> 方向の変化率を表します。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (第一変分)">
                <p><InlineMath math="u \in \mathcal{A}" />、<InlineMath math="\eta \in C^2_0[a, b]" /> に対し、微分係数</p>
                <BlockMath math="\delta J[u; \eta] = \frac{d}{d\varepsilon}J[u + \varepsilon\eta]\Big|_{\varepsilon = 0}" />
                <p>が存在するとき、これを <InlineMath math="J" /> の <InlineMath math="u" /> における <InlineMath math="\eta" /> 方向の<b>第一変分（first variation）</b>という。関数解析では<b>ガトー微分（Gateaux derivative）</b>とも呼ばれる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (展開による計算)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1 u^2\,dx" /> とする。展開すると</p>
                <BlockMath math="\begin{aligned} J[u + \varepsilon\eta] &= J[u] + 2\varepsilon\int_0^1 u\eta\,dx \\ &\quad + \varepsilon^2\int_0^1\eta^2\,dx \end{aligned}" />
                <p>は <InlineMath math="\varepsilon" /> の 2 次式なので、<InlineMath math="\displaystyle \delta J[u; \eta] = 2\int_0^1 u\eta\,dx" /> である。たとえば <InlineMath math="u = 1" />、<InlineMath math="\eta = x(1 - x)" /> なら <InlineMath math="\delta J = 2 \cdot \frac{1}{6} = \frac{1}{3}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般の積分汎関数では、展開の代わりに積分記号下での微分を使います。以下、ラグランジアン <InlineMath math="F(x, u, p)" /> は <InlineMath math="[a, b] \times \mathbb{R} \times \mathbb{R}" /> 上で定義されているとします。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (積分汎関数の第一変分)">
                <p><InlineMath math="F" /> が <InlineMath math="C^1" /> 級で、<InlineMath math="\displaystyle J[u] = \int_a^b F(x, u, u')\,dx" /> とする。<InlineMath math="u \in \mathcal{A}" />、<InlineMath math="\eta \in C^2_0[a, b]" /> に対して</p>
                <BlockMath math="\delta J[u; \eta] = \int_a^b\big(F_u\eta + F_{u'}\eta'\big)\,dx" />
                <p>が成り立つ。ここで <InlineMath math="F_u" />、<InlineMath math="F_{u'}" /> は <InlineMath math="(x, u(x), u'(x))" /> で評価する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\phi(\varepsilon) = J[u + \varepsilon\eta]" />、<InlineMath math="G(x, \varepsilon) = F(x, u + \varepsilon\eta, u' + \varepsilon\eta')" /> とおく。連鎖律から</p>
                <BlockMath math="\begin{aligned} \frac{\partial G}{\partial\varepsilon} &= F_u(x, u + \varepsilon\eta, u' + \varepsilon\eta')\,\eta \\ &\quad + F_{u'}(x, u + \varepsilon\eta, u' + \varepsilon\eta')\,\eta' \end{aligned}" />
                <p>である。<InlineMath math="F" /> が <InlineMath math="C^1" /> 級で <InlineMath math="u, u', \eta, \eta'" /> が連続なので、<InlineMath math="G" /> と <InlineMath math="\partial G/\partial\varepsilon" /> は <InlineMath math="[a, b] \times [-1, 1]" /> 上で連続である。有界閉区間上の積分では、このとき微分と積分の順序を交換できるので、<InlineMath math="\displaystyle \phi'(\varepsilon) = \int_a^b\partial G/\partial\varepsilon\,dx" /> である。<InlineMath math="\varepsilon = 0" /> とおけば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                公式を弧長汎関数に使ってみます。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (弧長汎関数の第一変分)">
                <p><InlineMath math="F = \sqrt{1 + p^2}" /> では <InlineMath math="F_u = 0" />、<InlineMath math="F_{u'} = p/\sqrt{1 + p^2}" /> なので</p>
                <BlockMath math="\delta J[u; \eta] = \int_a^b\frac{u'\eta'}{\sqrt{1 + u'^2}}\,dx" />
                <p>である。<InlineMath math="[0, 1]" /> 上の <InlineMath math="u = x" /> では、<InlineMath math="u' = 1" /> を代入して</p>
                <BlockMath math="\delta J[x; \eta] = \frac{1}{\sqrt{2}}\int_0^1\eta'\,dx = \frac{\eta(1) - \eta(0)}{\sqrt{2}} = 0" />
                <p>であり、直線ではすべての方向の第一変分が 0 になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極値の必要条件</h2>

            <p className="leading-relaxed">
                最小点はクラス全体での最小を要求しますが、微分で調べられるのは近くの関数との比較だけです。そこで局所的な最小を定義します。関数の「近さ」の測り方が 2 通りあるので、極小も 2 種類あります。
            </p>

            <ContentBox type="definition" title="Definition 1.3-2 (弱極小と強極小)">
                <p><InlineMath math="u \in \mathcal{A}" /> とする。</p>
                <p>(1) ある <InlineMath math="\delta > 0" /> があって、<InlineMath math="\|v - u\|_{C^1} < \delta" /> を満たすすべての <InlineMath math="v \in \mathcal{A}" /> で <InlineMath math="J[v] \ge J[u]" /> となるとき、<InlineMath math="u" /> を<b>弱極小（weak local minimum）</b>という。</p>
                <p>(2) ある <InlineMath math="\delta > 0" /> があって、<InlineMath math="\max|v - u| < \delta" /> を満たすすべての <InlineMath math="v \in \mathcal{A}" /> で <InlineMath math="J[v] \ge J[u]" /> となるとき、<InlineMath math="u" /> を<b>強極小（strong local minimum）</b>という。</p>
                <p>不等号を逆にして弱極大・強極大を定める。<InlineMath math="\max|v - u| \le \|v - u\|_{C^1}" /> なので、強極小は弱極小である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (最小点は強極小)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1 u'^2\,dx" />、<InlineMath math="u(0) = u(1) = 0" /> とする。すべての許容関数で <InlineMath math="J[v] \ge 0 = J[0]" /> なので、<InlineMath math="u = 0" /> は最小点である。最小点は、どんな <InlineMath math="\delta" /> に対しても近くの関数より値が小さいので、強極小であり、したがって弱極小でもある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                弱極小では、近い関数の比較で導関数の近さまで要求するので、比較の対象が少なく、条件は弱くなります。どちらの意味でも、極小点では第一変分が 0 になります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (極値の必要条件)">
                <p><InlineMath math="u \in \mathcal{A}" /> が <InlineMath math="J" /> の弱極小（または弱極大）で、第一変分が存在するとする。このとき、すべての <InlineMath math="\eta \in C^2_0[a, b]" /> について</p>
                <BlockMath math="\delta J[u; \eta] = 0" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>弱極小の場合を示す。<InlineMath math="\eta \ne 0" /> とし、<InlineMath math="\phi(\varepsilon) = J[u + \varepsilon\eta]" /> とおく。Proposition 1.2-1 から <InlineMath math="u + \varepsilon\eta \in \mathcal{A}" /> で、</p>
                <BlockMath math="\|(u + \varepsilon\eta) - u\|_{C^1} = |\varepsilon|\,\|\eta\|_{C^1}" />
                <p>である。<InlineMath math="|\varepsilon| < \delta/\|\eta\|_{C^1}" /> ならこれは <InlineMath math="\delta" /> より小さいので、<InlineMath math="\phi(\varepsilon) \ge \phi(0)" /> である。よって <InlineMath math="\phi" /> は <InlineMath math="\varepsilon = 0" /> で極小となり、微分可能なので <InlineMath math="\phi'(0) = 0" />、すなわち <InlineMath math="\delta J[u; \eta] = 0" /> である。弱極大は <InlineMath math="-J" /> を考えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                第一変分が 0 になる関数には名前を付けておきます。
            </p>

            <ContentBox type="definition" title="Definition 1.3-3 (停留関数)">
                <p>すべての <InlineMath math="\eta \in C^2_0[a, b]" /> について <InlineMath math="\delta J[u; \eta] = 0" /> となる <InlineMath math="u \in \mathcal{A}" /> を、<InlineMath math="J" /> の<b>停留関数（stationary function）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (停留関数かどうかの判定)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1 u'^2\,dx" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> とする。Proposition 1.3-1 から <InlineMath math="\displaystyle \delta J[u; \eta] = 2\int_0^1 u'\eta'\,dx" /> である。</p>
                <p>(1) <InlineMath math="u = x" /> では <InlineMath math="\displaystyle \delta J = 2\int_0^1\eta'\,dx = 2(\eta(1) - \eta(0)) = 0" /> なので停留関数である。</p>
                <p>(2) <InlineMath math="u = x^2" />、<InlineMath math="\eta = \sin(\pi x)" /> では</p>
                <BlockMath math="\begin{aligned} \delta J &= 2\int_0^1 2x \cdot \pi\cos(\pi x)\,dx \\ &= 4\pi \cdot \Big(-\frac{2}{\pi^2}\Big) = -\frac{8}{\pi} \end{aligned}" />
                <p>である（<InlineMath math="\displaystyle \int_0^1 x\cos(\pi x)\,dx = -2/\pi^2" /> は部分積分で求まる）。0 でないので <InlineMath math="x^2" /> は停留関数でなく、Theorem 1.3-1 から極小でも極大でもない。実際、<InlineMath math="\varepsilon > 0" /> が小さければ <InlineMath math="J[x^2 + \varepsilon\eta] < J[x^2]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.3-1 は極値の候補を停留関数に絞り込みますが、停留関数がすべて極値であるわけではありません。
            </p>

            <ContentBox type="remark" title="必要条件と十分条件">
                <p>1 変数関数 <InlineMath math="x^3" /> は <InlineMath math="x = 0" /> で微分係数が 0 ですが、極値ではありません。汎関数でも同様で、停留関数が極小とは限りません。たとえば Example 4.1-3 では、停留関数 <InlineMath math="u = 0" /> の近くに値がより小さい関数があります。極小かどうかを判定するには、2 次の項である第二変分を調べる必要があります（Chapter 4）。まずは Chapter 2 で、停留関数を具体的に求める方法を導きます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「変分と第一変分」について見てきました。最後に、要点をまとめておきます。次の第2章では「オイラー＝ラグランジュ方程式」を学びます。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第一変分 <InlineMath math="\delta J[u; \eta]" /> は、<InlineMath math="J[u + \varepsilon\eta]" /> の <InlineMath math="\varepsilon = 0" /> での微分係数である。</li>
                    <li>積分汎関数では <InlineMath math="\delta J = \int (F_u\eta + F_{u'}\eta')\,dx" /> である。</li>
                    <li><InlineMath math="C^1" /> ノルムで近い関数との比較を弱極小、最大値ノルムで近い関数との比較を強極小という。</li>
                    <li>弱極小では、すべての変分方向で第一変分が 0 になる（停留関数）。</li>
                    <li>停留関数は極値の候補にすぎず、判定には第二変分が必要である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
