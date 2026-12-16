import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HigherDimensionWave() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                音や光の波は 3 次元空間を伝わり、水面の波は 2 次元に広がります。<InlineMath math="n" /> 次元の波動方程式は <InlineMath math="u_{tt} = c^2\Delta u" />（<InlineMath math="\Delta = \sum\partial^2/\partial x_i^2" />）です。この節では、3 次元の球対称な解が 1 次元の問題に帰着することを示し、波が通り過ぎた後に静けさが戻る（ホイヘンスの原理）かどうかが次元によって異なることを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">部屋の中で手をたたくと、音は球面状に広がり、通り過ぎた後には残りません。一方、池に石を落とすと、波が通った後も水面はしばらく揺れ続けます。この違いは空間の次元から生まれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">3 次元の球対称解</h2>

            <p className="leading-relaxed">
                初期値が原点からの距離 <InlineMath math="r = |x|" /> だけに依存するとき、解も <InlineMath math="r" /> と <InlineMath math="t" /> だけに依存すると考えられます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (3 次元の球対称解)">
                <p>(1) 球対称な関数 <InlineMath math="u = u(r, t)" />（<InlineMath math="r > 0" /> で <InlineMath math="C^2" />）について <InlineMath math="\Delta u = \frac{1}{r}(ru)_{rr}" /> である。したがって <InlineMath math="u" /> が 3 次元波動方程式の解なら、<InlineMath math="v = ru" /> は 1 次元波動方程式 <InlineMath math="v_{tt} = c^2v_{rr}" /> を満たす。</p>
                <p>(2) 初期値 <InlineMath math="u = f(r)" />、<InlineMath math="u_t = g(r)" /> に対し、<InlineMath math="F(s) = sf(|s|)" />、<InlineMath math="G(s) = sg(|s|)" />（<InlineMath math="s \in \mathbb{R}" />、奇関数）が <InlineMath math="C^2" />、<InlineMath math="C^1" /> 級なら、<InlineMath math="r > 0" /> で</p>
                <BlockMath math="\begin{aligned} u(r, t) &= \frac{F(r + ct) + F(r - ct)}{2r} \\ &\quad + \frac{1}{2cr}\int_{r-ct}^{r+ct}G(s)\,ds \end{aligned}" />
                <p>は球対称な解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\partial r/\partial x_i = x_i/r" /> から <InlineMath math="u_{x_i} = u_rx_i/r" />、さらに微分して <InlineMath math="i" /> について和をとると</p>
                <BlockMath math="\Delta u = u_{rr} + \frac{2}{r}u_r" />
                <p>である。一方 <InlineMath math="(ru)_{rr} = (u + ru_r)_r = 2u_r + ru_{rr}" /> なので、<InlineMath math="\Delta u = (ru)_{rr}/r" /> である。<InlineMath math="u_{tt} = c^2\Delta u" /> に <InlineMath math="r" /> を掛けると <InlineMath math="v_{tt} = c^2v_{rr}" /> となる。</p>
                <p>(2) <InlineMath math="F, G" /> に対するダランベールの公式の解を <InlineMath math="V(s, t)" /> とすると（Theorem 6.2-1）、<InlineMath math="V" /> は 1 次元波動方程式を満たし、初期値の奇性から <InlineMath math="V(0, t) = 0" /> である。<InlineMath math="u = V(r, t)/r" /> とおくと (1) の計算を逆にたどって 3 次元の方程式を満たし、<InlineMath math="t = 0" /> で <InlineMath math="u = F(r)/r = f(r)" />、<InlineMath math="u_t = G(r)/r = g(r)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">球対称という仮定は、空間の次元を実質的に1つに減らす役割をもちます。</p>

            <p className="leading-relaxed">
                この公式を使うと、3 次元では波が通り過ぎた後に完全に静止することがわかります。
            </p>

            <ContentBox type="example" title="Example 6.5-1 (ホイヘンスの原理)">
                <p><InlineMath math="f = 0" /> とし、<InlineMath math="g" /> を半径 <InlineMath math="a" /> の球の内部で 1、外部で 0 とする。<InlineMath math="G(s) = s" />（<InlineMath math="|s| < a" />）、<InlineMath math="0" />（<InlineMath math="|s| > a" />）であり、Proposition 6.5-1 の公式は不連続な <InlineMath math="g" /> にも弱い意味で使える。<InlineMath math="r > a" /> の点で考えると</p>
                <p>(i) <InlineMath math="ct < r - a" /> では区間 <InlineMath math="[r - ct, r + ct]" /> は <InlineMath math="(a, \infty)" /> に含まれ、<InlineMath math="u = 0" /> である（波はまだ届いていない）。</p>
                <p>(ii) <InlineMath math="ct > r + a" /> では区間は <InlineMath math="[-a, a]" /> を含み、奇関数 <InlineMath math="G" /> の積分は <InlineMath math="\displaystyle \int_{-a}^{a}s\,ds = 0" /> なので、<InlineMath math="u = 0" /> である（波は通り過ぎた）。</p>
                <p>よって各点で波が存在するのは時間 <InlineMath math="2a/c" /> の間だけで、その後は完全に静止する。1 次元で同じ初速度（区間 <InlineMath math="[-a, a]" /> で 1）を与えると、ダランベールの公式から <InlineMath math="ct > |x| + a" /> で <InlineMath math="u = \frac{1}{2c}\cdot 2a = a/c" /> となり、変位が残り続ける。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">3次元の球対称な場合には、<InlineMath math="ru" /> を考えると1次元の波動方程式になり、ダランベールの公式がそのまま使えました。2次元では同じ手は使えません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">次元による違い</h2>

            <p className="leading-relaxed">
                2 次元では、初速度 <InlineMath math="g" />、初期変位 0 の解はポアソンの公式
            </p>

            <BlockMath math="u(x, t) = \frac{1}{2\pi c}\int_{|y-x|<ct}\frac{g(y)\,dy}{\sqrt{c^2t^2 - |y - x|^2}}" />

            <p className="leading-relaxed">
                で与えられます（証明は 3 次元のキルヒホッフの公式から 1 つの変数を消去する「降下法」によります。偏微分方程式で扱います）。これを使って、2 次元の波の振る舞いを調べます。
            </p>

            <ContentBox type="example" title="Example 6.5-2 (2 次元の波の尾)">
                <p><InlineMath math="g" /> を半径 <InlineMath math="a" /> の円板の内部で 1、外部で 0 とし、中心 <InlineMath math="x = 0" /> で <InlineMath math="ct > a" /> の時刻を考える。極座標 <InlineMath math="|y| = \rho" /> で積分すると</p>
                <BlockMath math="\begin{aligned} u(0, t) &= \frac{1}{2\pi c}\int_0^a\frac{2\pi\rho\,d\rho}{\sqrt{c^2t^2 - \rho^2}} \\ &= \frac{1}{c}\Big(ct - \sqrt{c^2t^2 - a^2}\Big) \end{aligned}" />
                <p>である。これは <InlineMath math="ct > a" /> で決して 0 にならず、<InlineMath math="t \to \infty" /> で <InlineMath math="a^2/(2c^2t)" /> のように緩やかに減衰する。2 次元では波が通り過ぎた後も「尾」が残る。水面に石を投げると、波紋の内側もしばらく揺れ続けるのはこのためである。</p>
            </ContentBox>

            <p className="leading-relaxed">音声で会話ができるのは、空間が3次元で、信号が尾を引かずに伝わるからだと考えることもできます。次の章では、波とは対照的な性質をもつ拡散の現象を扱います。</p>

            <p className="leading-relaxed">
                以上の例は、一般の次元について次のようにまとめられます。
            </p>

            <ContentBox type="remark" title="次元の偶奇とホイヘンスの原理">
                <p>点 <InlineMath math="x" /> での解が、初期値の球面 <InlineMath math="|y - x| = ct" /> 上の値だけで決まり、内部の値によらないことをホイヘンスの原理（強い意味）といいます。この原理は 3 以上の奇数次元で成り立ち、1 次元と偶数次元では成り立ちません。3 次元で音声が明瞭に伝わるのは、各瞬間の音がその時刻にだけ届き、残響が重ならないからです。一般の次元での解の公式（キルヒホッフの公式など）とその証明は、偏微分方程式で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「高次元への拡張」を学びました。大切な点を次に整理します。次の第7章では「熱方程式」を学びます。
            </p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>3 次元の球対称な解 <InlineMath math="u(r, t)" /> では <InlineMath math="ru" /> が 1 次元波動方程式を満たし、ダランベール型の公式で解ける。</li>
                    <li>3 次元では、局在した初期値による波は通り過ぎた後に完全に消える（ホイヘンスの原理）。</li>
                    <li>1 次元では変位が残り、2 次元では緩やかに減衰する尾が残る。</li>
                    <li>ホイヘンスの原理は 3 以上の奇数次元で成り立ち、1 次元と偶数次元では成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
