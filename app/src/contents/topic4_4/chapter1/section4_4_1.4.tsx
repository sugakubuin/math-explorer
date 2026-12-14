import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ReflectionAndDuplication() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ガンマ関数には、関数等式のほかに2種類の重要な公式があります。<InlineMath math="s" /> と <InlineMath math="1-s" /> の値を結ぶ相反公式と、<InlineMath math="2s" /> の値を分解する倍数公式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関数等式は、引数を <InlineMath math="1" /> だけずらした値の関係でした。ここで扱うのは、引数を折り返したり、2倍や定数倍したりしたときの関係です。どれも、ガンマ関数の特別な性質を表しています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">相反公式</h2>

            <ContentBox type="theorem" title="Theorem 1.4-1 (相反公式)">
                <p><InlineMath math="s \notin \mathbb{Z}" /> に対して次が成り立つ。この公式を反射公式ともいう。</p>
                <BlockMath math="\Gamma(s)\,\Gamma(1-s) = \frac{\pi}{\sin\pi s}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="0 < s < 1" /> とする。Theorem 1.3-1 と Proposition 1.3-1 より、左辺は</p>
                <BlockMath math="B(s, 1-s) = \int_0^\infty\frac{u^{s-1}}{1+u}\,du" />
                <p>である。この積分を <InlineMath math="I" /> とする。<InlineMath math="z^{s-1}/(1+z)" /> を、正の実軸に切れ目を入れた鍵穴形の道で積分する。大小の円周の寄与は極限で <InlineMath math="0" /> になり、切れ目の下側では <InlineMath math="z^{s-1}" /> が <InlineMath math="e^{2\pi i(s-1)}" /> 倍になる。留数定理より</p>
                <BlockMath math="(1 - e^{2\pi is})\,I = 2\pi i\,e^{\pi i(s-1)}" />
                <p>である。整理すると <InlineMath math="I = \pi/\sin\pi s" /> となる。両辺は <InlineMath math="\mathbb{C} \setminus \mathbb{Z}" /> で正則なので、一致の定理により全域で成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="s = 1/2" /> とすると <InlineMath math="\Gamma(1/2)^2 = \pi" /> となり、ガウス積分の値が再び得られます。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (正弦の無限積)">
                <p>すべての <InlineMath math="s \in \mathbb{C}" /> で次が成り立つ。</p>
                <BlockMath math="\sin\pi s = \pi s\prod_{n=1}^\infty\left(1 - \frac{s^2}{n^2}\right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Gamma(1-s) = -s\Gamma(-s)" /> より、相反公式は次のように書き直せる。</p>
                <BlockMath math="\sin\pi s = -\frac{\pi}{s}\cdot\frac{1}{\Gamma(s)\,\Gamma(-s)}" />
                <p>Theorem 1.2-2 の積を <InlineMath math="s" /> と <InlineMath math="-s" /> について掛けると、指数の因子は打ち消し合い</p>
                <BlockMath math="\frac{1}{\Gamma(s)\,\Gamma(-s)} = -s^2\prod_{n=1}^\infty\left(1 - \frac{s^2}{n^2}\right)" />
                <p>となる。これを代入すればよい。整数の点では両辺とも <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">相反公式の右辺は初等関数なので、超越的なガンマ関数の2つの値の積が、三角関数で表されることになります。一方の値がわかれば、もう一方もわかります。半分の範囲の値を調べれば十分だという意味でもあります。</p>

            <p className="leading-relaxed">虚軸方向の大きさも、相反公式からわかります。</p>

            <ContentBox type="example" title="Example 1.4-1 (直線上の絶対値)">
                <p><InlineMath math="s = 1/2 + iy" /> では <InlineMath math="1 - s = \overline{s}" /> である。<InlineMath math="\sin(\pi/2 + \pi iy) = \cosh\pi y" /> より次を得る。</p>
                <BlockMath math="\left|\Gamma\left(\tfrac12 + iy\right)\right|^2 = \frac{\pi}{\cosh\pi y}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">虚軸に平行な方向では、ガンマ関数の絶対値は指数的に小さくなります。この速い減衰は、ガンマ関数を含む複素積分を扱うときに、積分路の遠方の寄与を無視できる根拠になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">倍数公式</h2>

            <ContentBox type="theorem" title="Theorem 1.4-2 (ルジャンドルの倍数公式)">
                <p>次が有理型関数の等式として成り立つ。</p>
                <BlockMath math="\Gamma(2s) = \frac{2^{2s-1}}{\sqrt{\pi}}\, \Gamma(s)\,\Gamma\left(s + \tfrac12\right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Re}\,s > 0" /> とする。<InlineMath math="B(s,s)" /> の積分で <InlineMath math="t = (1+x)/2" /> と置換し、対称性を使ってから <InlineMath math="u = x^2" /> と置くと</p>
                <BlockMath math="B(s, s) = 2^{1-2s}\,B\left(\tfrac12, s\right)" />
                <p>を得る。両辺を Theorem 1.3-1 でガンマ関数に直すと</p>
                <BlockMath math="\frac{\Gamma(s)^2}{\Gamma(2s)} = 2^{1-2s}\,\frac{\sqrt{\pi}\,\Gamma(s)}{\Gamma(s + 1/2)}" />
                <p>となる。整理すれば公式である。一致の定理により全域に延びる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特別な値で、公式の整合性を確認します。</p>

            <ContentBox type="example" title="Example 1.4-2 (積の値)">
                <p><InlineMath math="s = 1/4" /> とすると、<InlineMath math="\Gamma(1/2) = \sqrt{\pi}" /> より <InlineMath math="\Gamma(1/4)\Gamma(3/4) = \pi\sqrt2" /> となる。これは相反公式の値と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">倍数公式は、任意の整数倍に一般化できます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-3 (ガウスの乗法公式)">
                <p>正の整数 <InlineMath math="m" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\prod_{k=0}^{m-1}\Gamma\left(s + \frac km\right) \\ &= (2\pi)^{(m-1)/2}\,m^{1/2 - ms}\,\Gamma(ms) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x > 0" /> に対し <InlineMath math="\displaystyle f(x) = m^{x-1}\prod_{k=0}^{m-1}\Gamma((x+k)/m)/C" />、<InlineMath math="\displaystyle C = \prod_{j=1}^{m}\Gamma(j/m)" /> とおく。<InlineMath math="f(1) = 1" /> で、<InlineMath math="\log f" /> は凸である。<InlineMath math="x" /> を <InlineMath math="x+1" /> にすると積の因子が1つ入れ替わり、<InlineMath math="f(x+1) = m\cdot(x/m)f(x) = xf(x)" /> となる。Theorem 1.1-3 より <InlineMath math="f = \Gamma" /> である。</p>
                <p>定数 <InlineMath math="C" /> を求める。<InlineMath math="\omega = e^{2\pi i/m}" /> とし、<InlineMath math="\displaystyle (z^m-1)/(z-1) = \prod_{j=1}^{m-1}(z - \omega^j)" /> で <InlineMath math="z = 1" /> として絶対値をとると、<InlineMath math="|1-\omega^j| = 2\sin(\pi j/m)" /> より次を得る。</p>
                <BlockMath math="\prod_{j=1}^{m-1}\sin\frac{\pi j}{m} = \frac{m}{2^{m-1}}" />
                <p>これと相反公式から</p>
                <BlockMath math="C^2 = \prod_{j=1}^{m-1}\frac{\pi}{\sin(\pi j/m)} = \frac{(2\pi)^{m-1}}{m}" />
                <p>である。<InlineMath math="x = ms" /> を代入して整理し、一致の定理を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="m = 2" /> とすれば、倍数公式に戻ります。</p>

            <ContentBox type="example" title={<span>Example 1.4-3 (<InlineMath math="m = 3" /> の定数)</span>}>
                <p><InlineMath math="s = 1/3" /> とすると、左辺は <InlineMath math="\Gamma(1/3)\Gamma(2/3)\Gamma(1)" /> である。右辺は <InlineMath math="2\pi\cdot3^{-1/2}\,\Gamma(1)" /> で、相反公式の値 <InlineMath math="\pi/\sin(\pi/3) = 2\pi/\sqrt3" /> と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">倍数公式は、偶数番目と奇数番目の因子に積を分けるという操作に対応しています。階乗で考えると、<InlineMath math="(2n)!" /> を偶数の積と奇数の積に分けるのと同じです。その連続版がこの公式です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ゼータ関数との関係">
                <p>相反公式と倍数公式は、リーマンのゼータ関数の関数等式を整った形に書くために欠かせません。<InlineMath math="\pi^{-s/2}\Gamma(s/2)\zeta(s)" /> という組み合わせが、<InlineMath math="s" /> と <InlineMath math="1-s" /> で同じ値をとります。この話題は解析的数論で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">3つの公式の証明では、留数定理、ベータ関数の置換、ボーア＝モレルップの定理という、それぞれ異なる道具を使いました。ここまで、正確な等式を扱いました。次章では、引数が大きいときの近似に移ります。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\Gamma(s)\Gamma(1-s) = \pi/\sin\pi s" /> が成り立つ（Theorem 1.4-1）。</li>
                    <li>相反公式と積表示から、正弦の無限積が得られる（Corollary 1.4-1）。</li>
                    <li>倍数公式と乗法公式は、<InlineMath math="\Gamma(ms)" /> を <InlineMath math="m" /> 個の値の積に分解する（Theorem 1.4-2、Theorem 1.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
