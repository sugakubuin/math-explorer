import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StationaryPhaseAndSteepestDescent() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">指数が純虚数の積分では、被積分関数の大きさは変わらず、激しい振動による打ち消し合いが起こります。本節では、振動積分の停留位相法と、複素平面で積分路を選び直す最急降下法を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指数が実数の場合は、大きさの違いによって1点の近くが支配的になりました。指数が純虚数の場合は、大きさはどこでも同じです。代わりに、速い振動の正と負が打ち消し合うことで、寄与の大部分が消えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">停留位相法</h2>
            <p className="leading-relaxed">打ち消し合いが起こらないのは、位相の変化が止まる点の近くだけです。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (停留点がない場合)">
                <p><InlineMath math="g \in C^1[a,b]" />、<InlineMath math="\psi \in C^2[a,b]" /> で <InlineMath math="\psi' \ne 0" /> ならば、<InlineMath math="x \to \infty" /> で次が成り立つ。</p>
                <BlockMath math="\int_a^bg(t)\,e^{ix\psi(t)}dt = O(1/x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e^{ix\psi} = (e^{ix\psi})'/(ix\psi')" /> と書いて部分積分する。境界の項と残りの積分は、いずれも <InlineMath math="1/x" /> に有界な量を掛けたものになる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、主要な寄与は <InlineMath math="\psi' = 0" /> の点から生じます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (停留位相法)">
                <p><InlineMath math="g" />、<InlineMath math="\psi" /> は <InlineMath math="[a,b]" /> で滑らかで、<InlineMath math="\psi'" /> の零点はただ1つの内点 <InlineMath math="c" /> だけとする。<InlineMath math="\psi''(c) \ne 0" />、<InlineMath math="g(c) \ne 0" /> のとき、<InlineMath math="\epsilon = \mathrm{sgn}\,\psi''(c)" /> として次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\int_a^bg(t)\,e^{ix\psi(t)}dt \\ &\sim g(c)\,\sqrt{\frac{2\pi}{x\,|\psi''(c)|}}\; e^{i(x\psi(c) + \epsilon\pi/4)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c" /> から離れた部分は Lemma 2.4-1 より <InlineMath math="O(1/x)" /> なので、<InlineMath math="c" /> の近くだけを考える。そこで <InlineMath math="\psi(t) - \psi(c) = \epsilon u^2" /> となる滑らかな変数 <InlineMath math="u" /> がとれ、積分は <InlineMath math="\int h(u)e^{i\epsilon xu^2}du" />（<InlineMath math="h" /> は台がコンパクト）に <InlineMath math="e^{ix\psi(c)}" /> を掛けたものになる。<InlineMath math="h(0) = g(c)\sqrt{2/|\psi''(c)|}" /> である。<InlineMath math="h(u) - h(0)\chi(u) = u\,k(u)" />（<InlineMath math="\chi" /> は <InlineMath math="0" /> の近くで <InlineMath math="1" /> の切断関数）と書くと、<InlineMath math="uk" /> の項は部分積分により <InlineMath math="O(1/x)" /> である。残りはフレネル積分</p>
                <BlockMath math="\int_{-\infty}^\infty e^{i\epsilon xu^2}du = \sqrt{\frac{\pi}{x}}\,e^{i\epsilon\pi/4}" />
                <p>で評価できる。この値は、コーシーの積分定理により積分路を角 <InlineMath math="\epsilon\pi/4" /> だけ回転して、ガウス積分に帰着すると得られる（円弧の部分の寄与は <InlineMath math="0" /> に近づく）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">減り方は <InlineMath math="x^{-1/2}" /> で、停留点のない場合の <InlineMath math="x^{-1}" /> より遅くなります。</p>

            <ContentBox type="example" title={<span>Example 2.4-1 (ベッセル関数 <InlineMath math="J_0" />)</span>}>
                <p><InlineMath math="\displaystyle J_0(x) = \dfrac1\pi\displaystyle\int_0^\pi\cos(x\sin\theta)\,d\theta" /> では、位相 <InlineMath math="\sin\theta" /> の停留点は <InlineMath math="\pi/2" /> で、2階微分は <InlineMath math="-1" /> である。定理の実部をとると次を得る。</p>
                <BlockMath math="J_0(x) \sim \sqrt{\frac{2}{\pi x}}\cos\left(x - \frac\pi4\right)" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">停留点の近くでは位相がほとんど変化しないため、打ち消し合いが起こりません。その幅は <InlineMath math="x^{-1/2}" /> の程度で、主要項の大きさもこれで決まります。位相の2階微分の符号は、結果の位相のずれに反映されます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最急降下法</h2>
            <p className="leading-relaxed">被積分関数が正則なら、積分路を変えても値は変わりません。そこで、振動せずに大きさが急速に減る道を選びます。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (鞍点と最急降下路)">
                <p>正則関数 <InlineMath math="\phi" /> に対し、<InlineMath math="\phi'(z_0) = 0" /> となる点 <InlineMath math="z_0" /> を<b>鞍点（saddle point）</b>という。<InlineMath math="z_0" /> を通り、<InlineMath math="\mathrm{Im}\,\phi" /> が一定で、<InlineMath math="z_0" /> から離れるにつれて <InlineMath math="\mathrm{Re}\,\phi" /> が減少する曲線を<b>最急降下路</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (2次関数)">
                <p><InlineMath math="\phi(z) = z^2" /> の鞍点は <InlineMath math="0" /> である。<InlineMath math="\mathrm{Im}\,\phi = 2xy = 0" /> の曲線は実軸と虚軸で、虚軸上では <InlineMath math="\mathrm{Re}\,\phi = -y^2" /> が減少する。虚軸が最急降下路である。</p>
            </ContentBox>
            <p className="leading-relaxed">最急降下路の上では、積分はラプラスの方法の形になります。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (最急降下法)">
                <p><InlineMath math="\phi, g" /> を正則、<InlineMath math="z_0" /> を <InlineMath math="\phi''(z_0) \ne 0" /> の鞍点で <InlineMath math="g(z_0) \ne 0" /> とする。積分路 <InlineMath math="C" /> が <InlineMath math="z_0" /> を通る最急降下路であるとき、<InlineMath math="x \to \infty" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\int_Cg(z)\,e^{x\phi(z)}dz \\ &\sim g(z_0)\,e^{x\phi(z_0)}\,\kappa\, \sqrt{\frac{2\pi}{x\,|\phi''(z_0)|}} \end{aligned}" />
                <p>ここで <InlineMath math="\kappa" /> は、<InlineMath math="z_0" /> での <InlineMath math="C" /> の向きを表す絶対値 <InlineMath math="1" /> の接ベクトルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> を <InlineMath math="z(t)" />（<InlineMath math="z(0) = z_0" />）と表す。<InlineMath math="f(t) = \phi(z(t)) - \phi(z_0)" /> は <InlineMath math="\mathrm{Im}\,\phi" /> が一定なので実数値で、<InlineMath math="t = 0" /> でのみ最大値 <InlineMath math="0" /> をとる。<InlineMath math="f''(0) = \phi''(z_0)z'(0)^2 < 0" /> である。実変数の積分</p>
                <BlockMath math="e^{x\phi(z_0)}\int g(z(t))\,z'(t)\,e^{xf(t)}dt" />
                <p>に Theorem 2.2-2 を適用する。<InlineMath math="\kappa = z'(0)/|z'(0)|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実際には、与えられた道を最急降下路を通る道に変形してから使います。</p>

            <ContentBox type="example" title="Example 2.4-3 (階乗の逆数)">
                <p>コーシーの積分公式より <InlineMath math="1/n! = \dfrac{1}{2\pi i}\displaystyle\oint e^zz^{-n-1}dz" /> である。鞍点は <InlineMath math="z = n" /> にあるので、円周 <InlineMath math="|z| = n" /> をとると</p>
                <BlockMath math="\frac{1}{n!} = \frac{e^n}{2\pi n^n} \int_{-\pi}^{\pi}e^{n(e^{i\theta} - 1 - i\theta)}d\theta" />
                <p>となる。指数の実部は <InlineMath math="\theta = 0" /> で最大で、主要項は <InlineMath math="\dfrac{e^n}{n^n\sqrt{2\pi n}}" /> となる。スターリングの公式と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">2つの方法は、別のものではありません。複素平面で道を選び直せば、振動する積分は減衰する積分に変わります。停留位相法の停留点は、最急降下法では鞍点として現れます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="波の伝わる速さ">
                <p>分散性の波は、さまざまな波数の振動を重ね合わせた積分で表されます。停留位相法を適用すると、時刻 <InlineMath math="t" />、位置 <InlineMath math="x" /> では、群速度が <InlineMath math="x/t" /> に等しい波数の成分だけが残ることがわかります。群速度がエネルギーの伝わる速さである理由が、ここにあります。</p>
            </ContentBox>
            <p className="leading-relaxed">本章の積分の方法は、いずれも、寄与が集中する点を見つけるという共通の考えに基づいています。次節では、積分ではなく微分方程式の解の漸近的な形を調べます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>停留点のない振動積分は <InlineMath math="O(1/x)" /> である（Lemma 2.4-1）。</li>
                    <li>停留点の寄与は <InlineMath math="x^{-1/2}" /> の大きさで、位相が <InlineMath math="\pm\pi/4" /> ずれる（Theorem 2.4-1）。</li>
                    <li>鞍点を通る最急降下路に沿うと、ラプラスの方法が使える（Definition 2.4-1、Theorem 2.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
