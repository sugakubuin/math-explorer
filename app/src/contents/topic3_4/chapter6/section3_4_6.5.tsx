import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_5_1 } from '../figures/Figures';

export default function LaplaceControlSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                制御工学では、入力 <InlineMath math="u(t)" /> を受けて出力 <InlineMath math="y(t)" /> を返す装置を「システム」と呼び、その性質をラプラス変換で調べます。§6.4 で見たように、初期値が 0 の線形な定数係数システムでは出力の変換が入力の変換に一定の関数を掛けたものになります。この関数（伝達関数）の極の位置から、システムが安定かどうかが判定できます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">伝達関数と安定性</h2>

            <p className="leading-relaxed">
                Proposition 6.4-1 の状況を一般化して、システムを伝達関数で表します。
            </p>

            <ContentBox type="definition" title="Definition 6.5-1 (伝達関数とインパルス応答)">
                <p>初期値がすべて 0 の線形時不変システムで、入力 <InlineMath math="u" /> の変換 <InlineMath math="U" /> と出力 <InlineMath math="y" /> の変換 <InlineMath math="Y" /> が</p>
                <BlockMath math="Y(s) = G(s)U(s)" />
                <p>を満たすとき、<InlineMath math="G" /> をシステムの<b>伝達関数（transfer function）</b>という。<InlineMath math="g = \mathcal{L}^{-1}[G]" /> を<b>インパルス応答</b>といい、畳み込み定理より出力は <InlineMath math="y = g * u" /> である。<InlineMath math="\deg P < \deg Q" /> の有理関数 <InlineMath math="G = P/Q" /> を<b>厳密にプロパー（strictly proper）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (積分器)">
                <p>システム <InlineMath math="y' = u" />、<InlineMath math="y(0) = 0" /> を変換すると <InlineMath math="sY = U" /> なので、伝達関数は <InlineMath math="G(s) = 1/s" />、インパルス応答は <InlineMath math="g(t) = 1" /> である。出力は <InlineMath math="\displaystyle y(t) = \int_0^tu(\tau)d\tau" /> であり、単位ステップ入力 <InlineMath math="u = H" />（<InlineMath math="U = 1/s" />）に対しては <InlineMath math="Y = 1/s^2" />、すなわちランプ出力 <InlineMath math="y(t) = t" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有界な入力に対して出力が有界にとどまるかどうかは、システムを設計するときの最も基本的な要請です。
            </p>

            <ContentBox type="definition" title="Definition 6.5-2 (BIBO 安定性)">
                <p>インパルス応答 <InlineMath math="g" /> を持つシステム <InlineMath math="y = g * u" /> が、ある定数 <InlineMath math="C" /> について、有界で区分的に連続なすべての入力 <InlineMath math="u" /> に対し</p>
                <BlockMath math="\sup_{t\ge 0}|y(t)| \le C\sup_{t\ge 0}|u(t)|" />
                <p>を満たすとき、システムは <b>BIBO 安定（bounded-input bounded-output stable）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-2 (1次遅れ系)">
                <p><InlineMath math="G(s) = 1/(s + 1)" /> のインパルス応答は <InlineMath math="g(t) = e^{-t}" /> である。<InlineMath math="|u| \le K" /> ならば</p>
                <BlockMath math="|y(t)| \le \int_0^te^{-(t - \tau)}|u(\tau)|\,d\tau \le K(1 - e^{-t}) \le K" />
                <p>なので、<InlineMath math="\displaystyle C = \|g\|_1 = \int_0^\infty e^{-t}dt = 1" /> として BIBO 安定である。<InlineMath math="u = H" /> のとき <InlineMath math="y = 1 - e^{-t}" /> であり、この定数は最良である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有理関数の伝達関数では、BIBO 安定性は極の位置だけで判定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (BIBO 安定性の判定)">
                <p><InlineMath math="G = P/Q" /> を厳密にプロパーな有理関数とし、<InlineMath math="g" /> を Proposition 6.3-1 の逆変換とする。次の3条件は同値である。</p>
                <p>(a) システムは BIBO 安定である。</p>
                <p>(b) <InlineMath math="g \in L^1(0, \infty)" /> である。</p>
                <p>(c) <InlineMath math="G" /> のすべての極の実部が負である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>(c) <InlineMath math="\Rightarrow" /> (b)</b>：<InlineMath math="\displaystyle g(t) = \sum_k(\text{多項式})\,e^{s_kt}" /> である（Proposition 6.3-1 の証明）。<InlineMath math="\displaystyle -\delta = \max_k\mathrm{Re}\,s_k < 0" /> とすると、<InlineMath math="|g(t)| \le Ce^{-\delta t/2}" /> となる定数 <InlineMath math="C" /> があり、<InlineMath math="g" /> は可積分である。</p>
                <p><b>(b) <InlineMath math="\Rightarrow" /> (a)</b>：<InlineMath math="\displaystyle |y(t)| \le \int_0^t|g(t - \tau)||u(\tau)|d\tau \le \|g\|_1\sup|u|" /> である。</p>
                <p><b>(a) <InlineMath math="\Rightarrow" /> (b)</b>：BIBO 安定の定数を <InlineMath math="C" /> とし、<InlineMath math="T > 0" /> を固定する。<InlineMath math="g" /> は恒等的に 0 でない限り（そのとき (b) は自明）、<InlineMath math="[0, T]" /> に有限個の零点しか持たない（指数多項式なので、一致の定理による）。<InlineMath math="0 \le \tau \le T" /> で <InlineMath math="u(\tau) = \overline{g(T - \tau)}/|g(T - \tau)|" />（零点では 0）、<InlineMath math="\tau > T" /> で <InlineMath math="u = 0" /> とおくと、<InlineMath math="u" /> は区分的に連続で <InlineMath math="|u| \le 1" /> であり</p>
                <BlockMath math="y(T) = \int_0^Tg(T - \tau)u(\tau)\,d\tau = \int_0^T|g(t)|\,dt" />
                <p>となる。よって <InlineMath math="\displaystyle \int_0^T|g| \le C" /> であり、<InlineMath math="T \to \infty" /> として <InlineMath math="\|g\|_1 \le C" /> を得る。</p>
                <p><b>(b) <InlineMath math="\Rightarrow" /> (c)</b>：<InlineMath math="g \in L^1" /> ならば <InlineMath math="\mathcal{L}[g]" /> は <InlineMath math="\mathrm{Re}\,s \ge 0" /> で絶対収束し、<InlineMath math="|\mathcal{L}[g](s)| \le \|g\|_1" /> であり、<InlineMath math="\mathrm{Re}\,s > 0" /> で正則である（Theorem 6.1-1）。<InlineMath math="G" /> の極を除いた右半平面 <InlineMath math="D" /> は連結な開集合で、<InlineMath math="\mathcal{L}[g]" /> と <InlineMath math="G" /> は <InlineMath math="\mathrm{Re}\,s" /> が十分大きいところで一致するので、一致の定理（複素解析）より <InlineMath math="D" /> 全体で一致する。もし極 <InlineMath math="s_k" /> が <InlineMath math="\mathrm{Re}\,s_k \ge 0" /> を満たすなら、<InlineMath math="s = s_k + \varepsilon" />（<InlineMath math="\varepsilon > 0" /> は小さい実数）は <InlineMath math="D" /> に属し、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="|G(s)| \to \infty" /> となるが、これは <InlineMath math="|G(s)| = |\mathcal{L}[g](s)| \le \|g\|_1" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                安定な例と、虚軸上に極を持つ不安定な例を比べます。
            </p>

            <ContentBox type="example" title="Example 6.5-3 (安定な系と不安定な系)">
                <p>(1) <InlineMath math="G(s) = \frac{1}{s^2 + 2s + 3}" /> の極は <InlineMath math="-1 \pm i\sqrt{2}" /> で、実部が負なので BIBO 安定である。ヘヴィサイドの展開定理より、インパルス応答は <InlineMath math="g(t) = \frac{1}{\sqrt{2}}e^{-t}\sin(\sqrt{2}\,t)" /> であり、指数的に減衰する。</p>
                <p>(2) <InlineMath math="G(s) = \frac{1}{s^2 + 1}" /> の極 <InlineMath math="\pm i" /> は虚軸上にあり、BIBO 安定でない。実際、有界な入力 <InlineMath math="u = \sin t" /> に対する出力は <InlineMath math="\frac{1}{2}(\sin t - t\cos t)" />（Example 6.4-4）であり、有界でない。インパルス応答 <InlineMath math="g = \sin t" /> 自体は有界だが、可積分でないことが不安定性の原因である。</p>
            </ContentBox>

            <Figure label="Figure 6.5-1" caption={<>伝達関数の極。<InlineMath math="1/(s^2+2s+3)" /> の極 <InlineMath math="-1\pm i\sqrt{2}" /> は左半平面にあり安定、<InlineMath math="1/(s^2+1)" /> の極 <InlineMath math="\pm i" /> は虚軸上にあり安定でない。</>}>
                <Fig6_5_1 />
            </Figure>

            <p className="leading-relaxed">
                2次の分母については、根を求めなくても係数の符号だけで安定性が判定できます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (2次系の安定条件)">
                <p><InlineMath math="a" />、<InlineMath math="b" /> を実数とする。<InlineMath math="s^2 + as + b = 0" /> の2つの根の実部がともに負であるための必要十分条件は、<InlineMath math="a > 0" /> かつ <InlineMath math="b > 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>根を <InlineMath math="r_1" />、<InlineMath math="r_2" /> とすると、根と係数の関係より <InlineMath math="r_1 + r_2 = -a" />、<InlineMath math="r_1r_2 = b" /> である。</p>
                <p>(i) 根が実数のとき：両方が負ならば <InlineMath math="a > 0" />、<InlineMath math="b > 0" /> である。逆に <InlineMath math="b > 0" /> なら2根は同符号で、<InlineMath math="a > 0" /> から和が負なので両方負である。</p>
                <p>(ii) 根が共役な虚数 <InlineMath math="\alpha \pm i\beta" />（<InlineMath math="\beta \neq 0" />）のとき：<InlineMath math="b = \alpha^2 + \beta^2 > 0" /> は常に成り立ち、実部 <InlineMath math="\alpha = -a/2" /> が負であることは <InlineMath math="a > 0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                係数の符号を見るだけで判定できることを、3つの例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.5-4 (安定性の判定)">
                <p>(1) <InlineMath math="s^2 + 2s + 3" />：<InlineMath math="a = 2 > 0" />、<InlineMath math="b = 3 > 0" /> なので安定（根は <InlineMath math="-1 \pm i\sqrt{2}" />）。</p>
                <p>(2) <InlineMath math="s^2 - s + 1" />：<InlineMath math="a = -1 < 0" /> なので不安定（根は <InlineMath math="(1 \pm i\sqrt{3})/2" /> で実部が正）。</p>
                <p>(3) <InlineMath math="s^2 + s - 2" />：<InlineMath math="b = -2 < 0" /> なので不安定（<InlineMath math="(s + 2)(s - 1)" /> で根 <InlineMath math="1" /> が正）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フィードバック制御</h2>

            <p className="leading-relaxed">
                出力を測定して入力に戻すことで、システムの振る舞いを変えることができます。これがフィードバック制御です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.5-2 (閉ループ伝達関数)">
                <p>伝達関数 <InlineMath math="G" /> のシステムの出力 <InlineMath math="Y" /> を、伝達関数 <InlineMath math="H" /> を通して入力側に戻し、目標入力 <InlineMath math="U" /> との差 <InlineMath math="E = U - HY" /> を <InlineMath math="G" /> に入力する。このとき、<InlineMath math="1 + GH \neq 0" /> となる <InlineMath math="s" /> で</p>
                <BlockMath math="Y = \frac{G}{1 + GH}\,U" />
                <p>が成り立つ。<InlineMath math="G/(1 + GH)" /> を<b>閉ループ伝達関数</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y = GE = G(U - HY)" /> より <InlineMath math="(1 + GH)Y = GU" /> である。<InlineMath math="1 + GH \neq 0" /> で割ればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ゲインの値によって、閉ループ系の応答の性質がどう変わるかを見ます。
            </p>

            <ContentBox type="example" title="Example 6.5-5 (比例フィードバックの設計)">
                <p><InlineMath math="G(s) = \frac{1}{s(s + 1)}" />（モーターの位置制御などのモデル）に、定数 <InlineMath math="K" /> のフィードバック <InlineMath math="H = K" /> を施すと</p>
                <BlockMath math="\frac{G}{1 + KG} = \frac{1}{s^2 + s + K}" />
                <p>である。<InlineMath math="G" /> 自身は極 <InlineMath math="s = 0" /> を持つので BIBO 安定でないが、Proposition 6.5-1 より閉ループ系は <InlineMath math="K > 0" /> で安定になる。閉ループ極は <InlineMath math="s = (-1 \pm \sqrt{1 - 4K})/2" /> であり、</p>
                <p>(1) <InlineMath math="0 < K < 1/4" />：相異なる2つの負の実根（過減衰、振動しない）</p>
                <p>(2) <InlineMath math="K = 1/4" />：重根 <InlineMath math="-1/2" />（臨界減衰）</p>
                <p>(3) <InlineMath math="K > 1/4" />：実部 <InlineMath math="-1/2" /> の共役複素根（不足減衰、減衰振動）</p>
                <p>に分かれる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-6 (ステップ応答)">
                <p>Example 6.5-5 で <InlineMath math="K = 1" /> とし、単位ステップ入力を加える。<InlineMath math="Y = \frac{1}{s(s^2 + s + 1)} = \frac{1}{s} - \frac{s + 1}{(s + 1/2)^2 + 3/4}" /> と分解し、推移法則を使うと</p>
                <BlockMath math="y(t) = 1 - e^{-t/2}\Big(\cos\frac{\sqrt{3}t}{2} + \frac{1}{\sqrt{3}}\sin\frac{\sqrt{3}t}{2}\Big)" />
                <p>である。<InlineMath math="y(0) = 0" /> であり、<InlineMath math="t \to \infty" /> で振動しながら 1 に近づく。<InlineMath math="y'" /> は指数的に減衰して可積分なので最終値定理（Proposition 6.2-4）が使え、<InlineMath math="sY(s) = \frac{1}{s^2 + s + 1} \to 1" />（<InlineMath math="s \to +0" />）からも定常値 1 が確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、フィードバックの役割と実用上の発展について述べます。
            </p>

            <ContentBox type="remark" title="フィードバックの役割">
                <p>Example 6.5-5 のように、開ループでは安定でない系も、フィードバックのゲインを適切に選ぶことで安定化できます。さらにゲインによって、応答の速さや振動の程度を調整できます。実用では、比例（P）・積分（I）・微分（D）の3つの動作を組み合わせた PID 制御が広く使われ、高次の系の安定性はラウス＝フルビッツの判定法や、<InlineMath math="G(i\omega)" /> の軌跡を使うナイキストの判定法で調べられます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「制御システムへの応用」を学びました。大切な点を次に整理します。次の第7章では「<InlineMath math="z" />変換」を学びます。
            </p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>伝達関数 <InlineMath math="G = Y/U" /> の逆変換がインパルス応答 <InlineMath math="g" /> であり、出力は <InlineMath math="y = g * u" /> である。</li>
                    <li>厳密にプロパーな有理関数では、BIBO 安定 <InlineMath math="\Leftrightarrow" /> <InlineMath math="g \in L^1" /> <InlineMath math="\Leftrightarrow" /> すべての極の実部が負、である。</li>
                    <li><InlineMath math="s^2 + as + b" /> の根の実部がすべて負であることは、<InlineMath math="a > 0" /> かつ <InlineMath math="b > 0" /> と同値である。</li>
                    <li>閉ループ伝達関数は <InlineMath math="G/(1 + GH)" /> であり、ゲインの選択で安定性と応答の性質を変えられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
