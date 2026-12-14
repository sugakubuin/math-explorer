import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ModularityOfJ() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">格子 <InlineMath math="\Lambda_\tau = \mathbb{Z} + \tau\mathbb{Z}" /> の <InlineMath math="j" /> 不変量を、<InlineMath math="\tau" /> の関数 <InlineMath math="j(\tau)" /> とみます。基底の取り替えで格子の相似類は変わらないので、この関数はモジュラー群で不変です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">第5章では、<InlineMath math="j" /> が楕円曲線の同型類を完全に区別することを見ました。その値を <InlineMath math="\tau" /> の関数として調べると、分類の空間そのものの座標が得られます。解析的な性質を順に確かめていきます。</p>
            <p className="leading-relaxed">変数を <InlineMath math="\tau" /> に取ることで、曲線の族全体を1つの関数で扱えます。個々の曲線ではなく、曲線がどう動くかを調べるのが、ここからの視点です。</p>
            <p className="leading-relaxed">不変であることは、値が格子の相似類だけで決まることから従います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">不変性と正則性</h2>

            <ContentBox type="theorem" title={<span>Theorem 8.2-1 (<InlineMath math="j" /> 関数のモジュラー性)</span>}>
                <p><InlineMath math="j(\tau)" /> は <InlineMath math="\mathbb{H}" /> 上の正則関数で、すべての <InlineMath math="\gamma \in \mathrm{SL}_2(\mathbb{Z})" /> に対して次を満たす。</p>
                <BlockMath math="j(\gamma\tau) = j(\tau)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G_4, G_6" /> の級数は <InlineMath math="\mathbb{H}" /> のコンパクト集合上で一様収束するので、<InlineMath math="\tau" /> の正則関数である。Proposition 3.5-1 より <InlineMath math="\Delta \ne 0" /> だから <InlineMath math="j" /> は正則である。Proposition 5.4-1 より <InlineMath math="\Lambda_{\gamma\tau}" /> は <InlineMath math="\Lambda_\tau" /> に相似なので、<InlineMath math="j" /> の値は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに <InlineMath math="j(\tau + 1) = j(\tau)" /> なので、<InlineMath math="Q = e^{2\pi i\tau}" /> の関数として展開できます。</p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (アイゼンシュタイン級数の展開)">
                <p><InlineMath math="\displaystyle \sigma_m(n) = \sum_{d \mid n}d^m" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} g_2 &= \frac{4\pi^4}{3}\Bigl(1 + 240\sum_{n \ge 1}\sigma_3(n)Q^n\Bigr) \\ g_3 &= \frac{8\pi^6}{27}\Bigl(1 - 504\sum_{n \ge 1}\sigma_5(n)Q^n\Bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>4-2 複素解析II の Theorem 7.4-2 のコタンジェントの展開をくり返し微分すると、<InlineMath math="k \ge 2" /> で</p>
                <BlockMath math="\sum_{m \in \mathbb{Z}}\frac{1}{(\tau + m)^{2k}} = \frac{(2\pi i)^{2k}}{(2k - 1)!}\sum_{d \ge 1}d^{2k-1}Q^d" />
                <p>を得る。<InlineMath math="G_{2k}" /> の和を、<InlineMath math="m\tau + n" /> の <InlineMath math="m = 0" /> の部分（<InlineMath math="2\zeta(2k)" />、<InlineMath math="\zeta" /> はリーマンのゼータ関数）と <InlineMath math="m \ne 0" /> の部分に分け、後者にこの式を使う。<InlineMath math="\zeta(4) = \pi^4/90" />、<InlineMath math="\zeta(6) = \pi^6/945" /> を代入する。この2つの値は、展開 <InlineMath math="\displaystyle \pi z\cot\pi z = 1 - 2\sum_{k \ge 1}\zeta(2k)z^{2k}" /> と、<InlineMath math="x\cot x = 1 - x^2/3 - x^4/45 - 2x^6/945 - \cdots" /> の係数を比べて得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この展開から、<InlineMath math="j" /> の主要な項が得られます。</p>

            <ContentBox type="corollary" title={<span>Corollary 8.2-1 (<InlineMath math="j" /> の <InlineMath math="Q" /> 展開)</span>}>
                <p><InlineMath math="\mathrm{Im}\,\tau" /> が大きいとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} j(\tau) &= \frac1Q + 744 \\ &\quad + 196884\,Q + O(Q^2) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 8.2-1 の括弧内を <InlineMath math="E_4, E_6" /> とすると <InlineMath math="\Delta = (64\pi^{12}/27)(E_4^3 - E_6^2)" /> である。展開すると</p>
                <BlockMath math="\begin{aligned} E_4^3 &= 1 + 720Q + 179280Q^2 + \cdots \\ \frac{E_4^3 - E_6^2}{1728} &= Q - 24Q^2 + 252Q^3 + \cdots \end{aligned}" />
                <p>となる。<InlineMath math="j" /> は上の式を下の式で割ったものなので、割り算を実行すれば結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">展開の係数がすべて整数であることは、定義の式からは見えにくい事実です。主要項 <InlineMath math="1/Q" /> は、<InlineMath math="\tau" /> の虚部が大きくなるとき、つまり格子が非常に細長くなるとき、<InlineMath math="j" /> が無限大になることを示します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">値の取り方</h2>

            <ContentBox type="theorem" title={<span>Theorem 8.2-2 (<InlineMath math="j" /> の全単射性)</span>}>
                <p><InlineMath math="j" /> は、<InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> の軌道の全体と <InlineMath math="\mathbb{C}" /> の間の全単射を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単射性は Theorem 3.5-1 と Proposition 5.4-1 による。全射性を示す。<InlineMath math="j" /> は定数でない正則関数なので、像 <InlineMath math="j(\mathbb{H})" /> は開集合である。像が閉であることを示す。<InlineMath math="j(\tau_n) \to w" /> とし、<InlineMath math="\tau_n \in \mathcal{F}" /> としてよい。Corollary 8.2-1 より <InlineMath math="\mathrm{Im}\,\tau \to \infty" /> で <InlineMath math="|j| \to \infty" /> だから、<InlineMath math="\tau_n" /> は有界で、<InlineMath math="\mathcal{F}" /> の点に収束する部分列がある。よって <InlineMath math="w" /> は像に属する。<InlineMath math="\mathbb{C}" /> は連結なので像は <InlineMath math="\mathbb{C}" /> 全体である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これは、一意化定理（Theorem 5.2-2）の別の証明にもなっています。</p>

            <ContentBox type="example" title="Example 8.2-1 (虚軸上の値)">
                <p><InlineMath math="\tau = it" />（<InlineMath math="t \ge 1" />）では <InlineMath math="Q" /> が実数なので <InlineMath math="j" /> も実数である。Theorem 8.2-2 より単射だから単調で、<InlineMath math="t = 1" /> の <InlineMath math="1728" /> から <InlineMath math="\infty" /> まで増加する。<InlineMath math="t = 2" /> では <InlineMath math="Q = e^{-4\pi}" /> で、展開の3項から <InlineMath math="j(2i) \approx 287496" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">全単射性から、任意の複素数は、基本領域の点での <InlineMath math="j" /> の値としてちょうど1回現れます（境界の同一視を除きます）。特別な点 <InlineMath math="i" /> と <InlineMath math="\rho" /> では、値がそれぞれ <InlineMath math="1728" /> と <InlineMath math="0" /> になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">モジュラー関数</h2>

            <ContentBox type="definition" title="Definition 8.2-1 (モジュラー関数)">
                <p><InlineMath math="\mathbb{H}" /> 上の有理型関数 <InlineMath math="f" /> が <InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> で不変で、<InlineMath math="Q" /> の関数として <InlineMath math="Q = 0" /> で有理型であるとき、<InlineMath math="f" /> を<b>モジュラー関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-2 (基本の例)">
                <p><InlineMath math="j" /> はモジュラー関数で、<InlineMath math="Q = 0" /> に1位の極をもつ。<InlineMath math="j" /> の有理式もすべてモジュラー関数である。</p>
            </ContentBox>
            <p className="leading-relaxed">実は、これで尽きます。</p>

            <ContentBox type="theorem" title="Theorem 8.2-3 (モジュラー関数の決定)">
                <p>すべてのモジュラー関数は、<InlineMath math="j" /> の有理式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は軌道上で定数なので、Theorem 8.2-2 により <InlineMath math="F(w) = f(j^{-1}(w))" /> が定まる。<InlineMath math="j'(\tau) \ne 0" /> の点の近くで <InlineMath math="F" /> は有理型である。<InlineMath math="i, \rho" /> の軌道の像 <InlineMath math="1728, 0" /> では、<InlineMath math="F" /> は穴あき近傍で有理型で、増大が高々べきの程度だから有理型に延びる。<InlineMath math="w = \infty" /> では <InlineMath math="1/w" /> が <InlineMath math="Q" /> と同程度の局所座標になるので、<InlineMath math="Q = 0" /> で有理型という条件から <InlineMath math="F" /> は <InlineMath math="\infty" /> でも有理型である。球面上の有理型関数は有理関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、有理型関数が球面の上では有理関数に限るという事実と同じ構造をもちます。<InlineMath math="j" /> は、商の空間と複素平面を結ぶ座標の役割を果たしています。1つの関数が、不変な関数の全体を生み出すのです。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="モジュラー形式へ">
                <p><InlineMath math="g_2(\tau)" /> や <InlineMath math="\Delta(\tau)" /> は不変ではなく、<InlineMath math="f(\gamma\tau) = (c\tau + d)^wf(\tau)" /> という重さ <InlineMath math="w" /> の変換則に従います。このような正則関数がモジュラー形式で、有限次元の空間をなします。その理論と数論への応用は、モジュラー形式で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="j(\tau)" /> はモジュラー群で不変な正則関数である（Theorem 8.2-1）。</li>
                    <li><InlineMath math="j = Q^{-1} + 744 + 196884Q + \cdots" /> と展開できる（Proposition 8.2-1、Corollary 8.2-1）。</li>
                    <li><InlineMath math="j" /> は軌道の全体と <InlineMath math="\mathbb{C}" /> を1対1に対応させる（Theorem 8.2-2）。</li>
                    <li>モジュラー関数は <InlineMath math="j" /> の有理式である（Definition 8.2-1、Theorem 8.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
