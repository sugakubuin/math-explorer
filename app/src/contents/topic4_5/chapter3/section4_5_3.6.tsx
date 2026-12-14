import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StronglyConvexFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">狭義凸でも、最小点が存在するとは限りません（<InlineMath math="e^x" /> がその例です）。「少なくとも2次関数の分だけ曲がっている」という定量的な条件を課すと、存在と一意性がまとめて保証されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ふつうの凸性は、直線的な部分を許します。そのため、最小点が複数あったり、無限の彼方に逃げたりします。下に向かって一定以上の曲がりをもつことを要求すると、こうした現象が排除されます。</p>
            <p className="leading-relaxed">これが強凸性です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">強凸性の定義</h2>

            <ContentBox type="definition" title="Definition 3.6-1 (強凸関数)">
                <p><InlineMath math="\mu > 0" /> とする。<InlineMath math="f : \mathbb{R}^n \to (-\infty, +\infty]" /> が、<InlineMath math="x, y" /> と <InlineMath math="t \in [0,1]" /> に対し</p>
                <BlockMath math="\begin{aligned} f((1-t)x + ty) &\le (1-t)f(x) + tf(y) \\ &\quad - \frac{\mu}{2}t(1-t)\|x - y\|^2 \end{aligned}" />
                <p>を満たすとき、<InlineMath math="f" /> は <b><InlineMath math="\mu" />-強凸（<InlineMath math="\mu" />-strongly convex）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-1 (2次関数)">
                <p><InlineMath math="f(x) = \mu\|x\|^2/2" /> では、恒等式</p>
                <BlockMath math="\begin{aligned} &(1-t)\|x\|^2 + t\|y\|^2 \\ &\quad - \|(1-t)x + ty\|^2 \\ &\quad = t(1-t)\|x - y\|^2 \end{aligned}" />
                <p>より、定義の不等式が等号で成り立つ。<InlineMath math="x^4" /> は狭義凸だが、原点の近くで曲がりが弱く、どの <InlineMath math="\mu > 0" /> でも強凸でない。</p>
            </ContentBox>
            <p className="leading-relaxed">上の恒等式から、強凸性は通常の凸性に言い換えられます。</p>

            <ContentBox type="proposition" title="Proposition 3.6-1 (強凸性の言い換え)">
                <p><InlineMath math="f" /> が <InlineMath math="\mu" />-強凸であることは、<InlineMath math="f - \mu\|\cdot\|^2/2" /> が凸であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g = f - \mu\|\cdot\|^2/2" /> の凸性の不等式を書き下し、Example 3.6-1 の恒等式を使うと、定義の不等式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって微分できる場合は、第1節の判定法がそのまま使えます。</p>

            <ContentBox type="corollary" title="Corollary 3.6-1 (微分による判定)">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}^n" /> で微分可能とする。<InlineMath math="\mu" />-強凸性は、次のすべての <InlineMath math="x, y" /> に対する不等式と同値である。</p>
                <BlockMath math="\langle\nabla f(x) - \nabla f(y), x - y\rangle \ge \mu\|x - y\|^2" />
                <p><InlineMath math="f \in C^2" /> ならば、<InlineMath math="\nabla^2 f(x) - \mu I" /> がすべての <InlineMath math="x" /> で半正定値であることとも同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g = f - \mu\|\cdot\|^2/2" /> に Theorem 3.1-1 と Theorem 3.1-2 を適用する。<InlineMath math="\nabla g = \nabla f - \mu x" />、<InlineMath math="\nabla^2 g = \nabla^2 f - \mu I" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定数 <InlineMath math="\mu" /> は、曲がりの強さの下限を表します。大きいほど最小点の位置がはっきりと定まります。最適化アルゴリズムの収束の速さは、この定数に大きく左右されます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最小値の存在と一意性</h2>

            <ContentBox type="theorem" title="Theorem 3.6-1 (強凸関数の最小点)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> が <InlineMath math="\mu" />-強凸ならば、最小点 <InlineMath math="x^*" /> がただ1つ存在し、すべての <InlineMath math="x" /> で次が成り立つ。</p>
                <BlockMath math="f(x) \ge f(x^*) + \frac{\mu}{2}\|x - x^*\|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g = f - \mu\|\cdot\|^2/2" /> は Proposition 3.6-1 より <InlineMath math="\Gamma_0" /> に属するので、Theorem 3.3-1 よりアフィン下界をもつ。よって <InlineMath math="f" /> は強圧的で、Theorem 3.2-3 より最小点 <InlineMath math="x^*" /> がある。<InlineMath math="x \in \mathrm{dom}\,f" /> と <InlineMath math="0 < t < 1" /> に対し、強凸性より</p>
                <BlockMath math="\begin{aligned} f(x^*) &\le f((1-t)x^* + tx) \\ &\le (1-t)f(x^*) + tf(x) \\ &\quad - \frac{\mu}{2}t(1-t)\|x - x^*\|^2 \end{aligned}" />
                <p>である。整理して <InlineMath math="t" /> で割り、<InlineMath math="t \to 0" /> とすれば不等式を得る。一意性はこの不等式から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">さらに、最小点から離れた点の値は、距離の2乗の割合以上に大きくなります。値が最小値に近ければ、点も最小点に近いと結論できるのです。</p>

            <p className="leading-relaxed">任意の凸関数に2次の項を加えると、強凸になります。</p>

            <ContentBox type="example" title="Example 3.6-2 (正則化)">
                <p>凸関数 <InlineMath math="h \in \Gamma_0" /> と点 <InlineMath math="z" /> に対し、<InlineMath math="h(x) + \|x - z\|^2/2" /> は <InlineMath math="1" />-強凸である。よって最小点がただ1つ存在する。この最小点が、Chapter 8 の近接作用素である。</p>
            </ContentBox>
            <p className="leading-relaxed">正則化という言葉は、解が不安定だったり、複数あったりする問題に項を加えて、扱いやすくする操作を指します。2次の項はその最も代表的な例です。加える項の大きさを小さくしていくと、もとの問題の解との関係が調べられます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="正則化と条件数">
                <p>目的関数に <InlineMath math="\lambda\|x\|^2" /> を加える方法は、統計ではリッジ回帰、数値解析ではチホノフ正則化と呼ばれます。解が一意になり、データの小さな変化に対して安定になります。勾配のリプシッツ定数と <InlineMath math="\mu" /> の比は条件数と呼ばれ、反復法の収束の速さを左右します。</p>
            </ContentBox>
            <p className="leading-relaxed">2次の項を加える操作は、後の章の近接写像でも中心的な役割を果たします。凸関数の問題を、解が必ずただ1つある問題に置き換える手段だと考えてください。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mu" />-強凸性は、2次関数の分の余裕をもつ凸性である（Definition 3.6-1）。</li>
                    <li><InlineMath math="f" /> が <InlineMath math="\mu" />-強凸なのは、<InlineMath math="f - \mu\|x\|^2/2" /> が凸のときである（Proposition 3.6-1）。</li>
                    <li>閉真強凸関数は、ただ1つの最小点をもち、2次の増大条件を満たす（Theorem 3.6-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
