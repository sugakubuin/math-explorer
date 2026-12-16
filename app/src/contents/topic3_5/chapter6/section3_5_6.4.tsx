import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WaveUniqueness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §6.3 では級数解の存在を示しました。この節では、エネルギー保存則（Proposition 6.3-1）を使って、解が一意であること、さらに初期値の小さな変化に対して解が少ししか変わらないことを示します。これで有限な弦の問題が適切であることがわかります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">微分方程式の問題が物理現象の模型として意味をもつには、解があるだけでは不十分です。解がただ1つに定まり、測定の誤差程度の違いが結果を大きく変えないことが必要です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性定理</h2>

            <p className="leading-relaxed">
                2 つの解の差は、初期値も境界値も 0 の問題の解になります。その解のエネルギーは 0 のまま保存されるので、差は 0 です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (波動方程式の初期境界値問題の解の一意性)">
                <p><InlineMath math="u_1, u_2" /> を <InlineMath math="[0, L] \times [0, T]" /> で <InlineMath math="C^2" /> 級の関数とし、どちらも <InlineMath math="u_{tt} = c^2u_{xx}" /> と同じ初期条件 <InlineMath math="u(x, 0) = f(x)" />、<InlineMath math="u_t(x, 0) = g(x)" />、同じ境界条件 <InlineMath math="u(0, t) = h_0(t)" />、<InlineMath math="u(L, t) = h_1(t)" /> を満たすとする。このとき <InlineMath math="u_1 = u_2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = u_1 - u_2" /> は波動方程式を満たし、<InlineMath math="w(x, 0) = w_t(x, 0) = 0" />、<InlineMath math="w(0, t) = w(L, t) = 0" /> である。Proposition 6.3-1 から、<InlineMath math="w" /> のエネルギーは一定で</p>
                <BlockMath math="\begin{aligned} E_w(t) &= E_w(0) \\ &= \frac{1}{2}\int_0^L\big(w_t(x, 0)^2 + c^2w_x(x, 0)^2\big)\,dx \\ &= 0 \end{aligned}" />
                <p>である（<InlineMath math="w(x, 0) = 0" /> から <InlineMath math="w_x(x, 0) = 0" />）。被積分関数は連続で 0 以上なので、<InlineMath math="w_t = w_x = 0" /> がすべての点で成り立つ。よって <InlineMath math="w" /> は定数で、<InlineMath math="w(x, 0) = 0" /> から <InlineMath math="w = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">境界条件の違いは、証明の中の境界の項にだけ現れます。</p>

            <p className="leading-relaxed">
                同じ議論は、境界項が消える他の境界条件にも使えます。
            </p>

            <ContentBox type="example" title="Example 6.4-1 (ノイマン条件での一意性)">
                <p>両端が自由な弦 <InlineMath math="u_x(0, t) = u_x(L, t) = 0" /> でも、Proposition 6.3-1 の証明の境界項 <InlineMath math="[c^2u_xu_t]_0^L" /> は <InlineMath math="u_x = 0" /> から 0 になり、エネルギーは保存される。差 <InlineMath math="w" /> について <InlineMath math="E_w \equiv 0" /> から <InlineMath math="w" /> は定数で、<InlineMath math="w(x, 0) = 0" /> から <InlineMath math="w = 0" /> である。よってノイマン条件の初期境界値問題でも解は一意である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この証明法は、波動方程式に限らない一般的な手法です。
            </p>

            <ContentBox type="remark" title="エネルギー法の汎用性">
                <p>差の満たす斉次問題について、0 以上で時間とともに増えない量（エネルギー）を見つけ、初期に 0 なら常に 0 であることから一意性を導く方法をエネルギー法といいます。熱方程式でも <InlineMath math="\int u^2\,dx" /> が減少すること（Proposition 7.1-1）から同様に一意性が示せます。解の具体的な形を知らなくても使えるので、係数が変数に依存する方程式や高次元の領域でも有効です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解が1つに定まることがわかったので、次は初期値をわずかに変えた場合を考えます。同じ量を使って、差がどれだけ広がりうるかを見積もります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">連続依存性と適切問題</h2>

            <p className="leading-relaxed">
                エネルギー保存則は、一意性だけでなく、解の差の大きさの評価も与えます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (連続依存性)">
                <p><InlineMath math="u_1, u_2" /> を、境界条件 <InlineMath math="u(0, t) = u(L, t) = 0" /> と初期値 <InlineMath math="(f_1, g_1)" />、<InlineMath math="(f_2, g_2)" /> に対する <InlineMath math="C^2" /> 解とする。</p>
                <BlockMath math="E_w(0) = \frac{1}{2}\int_0^L\big((g_1 - g_2)^2 + c^2(f_1' - f_2')^2\big)\,dx" />
                <p>とおくと、すべての <InlineMath math="t" /> で</p>
                <BlockMath math="\sup_{0\le x\le L}|u_1(x, t) - u_2(x, t)| \le \frac{\sqrt{2L}}{c}\sqrt{E_w(0)}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = u_1 - u_2" /> のエネルギーは保存されるので <InlineMath math="E_w(t) = E_w(0)" /> であり、特に <InlineMath math="\displaystyle \int_0^Lw_x^2\,dx \le 2E_w(0)/c^2" /> である。<InlineMath math="w(0, t) = 0" /> とシュワルツの不等式から</p>
                <BlockMath math="\begin{aligned} |w(x, t)| &= \Big|\int_0^xw_x(s, t)\,ds\Big| \\ &\le \sqrt{x}\Big(\int_0^Lw_x^2\,ds\Big)^{1/2} \\ &\le \sqrt{L}\cdot\frac{\sqrt{2E_w(0)}}{c} \end{aligned}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">評価の式は、差が時間の経過とともに急激に大きくなることはないと述べています。</p>

            <p className="leading-relaxed">
                具体的な摂動（せつどう）で、評価がどの程度の精度かを確かめます。
            </p>

            <ContentBox type="example" title="Example 6.4-2 (評価の精度)">
                <p>初速度は同じで、初期変位の差が <InlineMath math="\varepsilon\sin(\pi x/L)" /> とする。差 <InlineMath math="w = \varepsilon\sin(\pi x/L)\cos(\pi ct/L)" /> の最大値は <InlineMath math="\varepsilon" /> である。一方</p>
                <BlockMath math="E_w(0) = \frac{c^2}{2}\int_0^L\frac{\varepsilon^2\pi^2}{L^2}\cos^2\frac{\pi x}{L}\,dx = \frac{c^2\varepsilon^2\pi^2}{4L}" />
                <p>なので、Proposition 6.4-1 の右辺は <InlineMath math="\frac{\sqrt{2L}}{c}\cdot\frac{c\varepsilon\pi}{2\sqrt{L}} = \frac{\pi\varepsilon}{\sqrt{2}} \approx 2.22\varepsilon" /> である。評価は実際の値 <InlineMath math="\varepsilon" /> の約 2.2 倍で、確かに上から抑えている。</p>
            </ContentBox>

            <p className="leading-relaxed">エネルギーという1つの量を追うだけで、解の式を使わずに重要な性質が得られました。この方法は、解を具体的に書けない方程式でも有効です。</p>

            <p className="leading-relaxed">
                以上で、有限な弦の問題について適切性の 3 条件がそろいました。
            </p>

            <ContentBox type="remark" title="適切問題の 3 条件">
                <p>両端を固定した弦の初期境界値問題について、解の存在（Theorem 6.3-1）、一意性（Theorem 6.4-1）、データへの連続依存性（Proposition 6.4-1）が示されました。ただし連続依存性は、初期値の導関数を含むエネルギーで測ったものです。初期変位を最大値ノルムで少し変えても、導関数が大きく変わると解の差は大きくなりえます。どのノルムで連続依存性を測るかは、適切性を議論するときの重要な選択です（§9.4）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「エネルギー保存則と一意性」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §6.5 では「高次元への拡張」を扱います。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>波動方程式の初期境界値問題の <InlineMath math="C^2" /> 解は、エネルギー法により一意である。</li>
                    <li>エネルギー法は、境界項が消えるノイマン条件などにもそのまま使える。</li>
                    <li>解の差の最大値は、初期値の差のエネルギーの平方根で抑えられる（連続依存性）。</li>
                    <li>存在・一意性・連続依存性がそろい、有限な弦の問題は適切である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
