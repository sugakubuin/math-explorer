import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParabolicEnergyMethod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、放物型方程式の弱解の存在を示しました。この節では、弱解が、ただ一つしかないこと、そして、初期値や右辺のわずかな変化に対して、解も少ししか変わらないことを示します。道具は、解に <InlineMath math="u" /> 自身をかけて空間で積分する、エネルギー法です。</p>

            <p className="leading-relaxed">エネルギー法を弱解に適用するには、<InlineMath math="\langle u', u\rangle" /> が <InlineMath math="\dfrac{1}{2}\dfrac{d}{dt}\|u\|^2" /> に等しい、という微分の公式が必要です。弱解の <InlineMath math="u'" /> は <InlineMath math="H^{-1}" /> の元にすぎないので、この公式は、自明ではありません。この節の最初に、これを証明します。設定は §3.1 と同じです。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ライオンス＝マジェネスの補題</h2>

            <ContentBox type="lemma" title="Lemma 3.2-1 (ライオンス＝マジェネスの補題)">
                <p><InlineMath math="u \in L^2(0, T; H_0^1(\Omega))" /> で、<InlineMath math="u' \in L^2(0, T; H^{-1}(\Omega))" /> とする。このとき、<InlineMath math="u" /> は（修正により）<InlineMath math="C([0, T]; L^2(\Omega))" /> の元で、関数 <InlineMath math="t \mapsto \|u(t)\|_{L^2}^2" /> は絶対連続で、ほとんどすべての <InlineMath math="t" /> で、次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}\|u(t)\|_{L^2}^2 = 2\langle u'(t), u(t)\rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）<InlineMath math="u" /> を、<InlineMath math="t = 0" /> と <InlineMath math="t = T" /> で偶関数的に折り返して <InlineMath math="\mathbb{R}" /> 上に延長し、時間変数で、軟化子によってなめらかにした <InlineMath math="u_\varepsilon" /> を作る。<InlineMath math="u_\varepsilon" /> は、<InlineMath math="t" /> について <InlineMath math="C^\infty" /> で、<InlineMath math="H_0^1" /> に値をとり、<InlineMath math="\varepsilon \to 0" /> で、<InlineMath math="u_\varepsilon \to u" />（<InlineMath math="L^2(0, T; H_0^1)" />）、<InlineMath math="u_\varepsilon' \to u'" />（<InlineMath math="L^2(0, T; H^{-1})" />）となる。<InlineMath math="u_\varepsilon" /> については、通常の微分で <InlineMath math="\dfrac{d}{dt}\|u_\varepsilon\|^2 = 2(u_\varepsilon', u_\varepsilon) = 2\langle u_\varepsilon', u_\varepsilon\rangle" /> なので、積分すると、次を得る。</p>
                <BlockMath math="\|u_\varepsilon(t)\|^2 - \|u_\varepsilon(s)\|^2 = 2\int_s^t\langle u_\varepsilon', u_\varepsilon\rangle\,d\tau" />
                <p><InlineMath math="\varepsilon \to 0" /> とすると、右辺は <InlineMath math="\displaystyle 2\int_s^t\langle u', u\rangle\,d\tau" /> に収束し、ほとんどすべての <InlineMath math="s, t" /> について、同じ式が <InlineMath math="u" /> で成り立つ。これは、<InlineMath math="\|u(t)\|^2" /> が、絶対連続な関数に（零集合での修正で）一致することを示す。</p>
                <p><InlineMath math="u_\varepsilon - u_\delta" /> に同じ式を適用すると、<InlineMath math="\displaystyle \|u_\varepsilon(t) - u_\delta(t)\|^2 \le \|u_\varepsilon(s) - u_\delta(s)\|^2 + 2\int_0^T|\langle u_\varepsilon' - u_\delta', u_\varepsilon - u_\delta\rangle|\,d\tau" /> を得る。右辺の積分は、<InlineMath math="\varepsilon, \delta \to 0" /> で <InlineMath math="0" /> に収束し、<InlineMath math="s" /> を適切にとれば、第 1 項も小さい。よって <InlineMath math="\{u_\varepsilon\}" /> は <InlineMath math="C([0, T]; L^2)" /> のコーシー列で、その極限が <InlineMath math="u" /> の連続な修正である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題から、<InlineMath math="u(0)" /> が <InlineMath math="L^2" /> の元として意味をもち、Definition 3.1-2 の (2) は、<InlineMath math="u(0) = g" /> が <InlineMath math="L^2" /> で成り立つ、という通常の意味になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギー等式と一意性</h2>

            <p className="leading-relaxed">Lemma 3.2-1 を、弱解の方程式に適用します。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (エネルギー等式)">
                <p><InlineMath math="u" /> を、Definition 3.1-2 の弱解とする。このとき、すべての <InlineMath math="t \in [0, T]" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}&\frac{1}{2}\|u(t)\|_{L^2}^2 + \int_0^tB[u, u]\,d\tau \\ &\quad = \frac{1}{2}\|g\|_{L^2}^2 + \int_0^t(f, u)\,d\tau\end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>弱解の方程式で <InlineMath math="v = u(t) \in H_0^1" /> とおくと、ほとんどすべての <InlineMath math="t" /> で、<InlineMath math="\langle u', u\rangle + B[u, u] = (f, u)" /> である。Lemma 3.2-1 により、<InlineMath math="\langle u', u\rangle = \dfrac{1}{2}\dfrac{d}{dt}\|u\|^2" /> なので、<InlineMath math="0" /> から <InlineMath math="t" /> まで積分して、<InlineMath math="u(0) = g" /> を用いると、示すべき式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">エネルギー等式を、先ほどの具体的な解で確かめておきます。</p>

            <ContentBox type="example" title="Example 3.2-1 (エネルギー等式の確認)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="f = 0" />、<InlineMath math="g = \sin\pi x" /> の解 <InlineMath math="u = e^{-\pi^2t}\sin\pi x" />（Example 3.1-2）では、<InlineMath math="\|u(t)\|^2 = \dfrac{1}{2}e^{-2\pi^2t}" />、<InlineMath math="B[u, u] = \dfrac{\pi^2}{2}e^{-2\pi^2t}" /> である。したがって、次が成り立ち、エネルギー等式が確かめられる。</p>
                <BlockMath math="\begin{aligned}&\frac{1}{2}\|u(t)\|^2 + \int_0^tB[u, u]\,d\tau \\ &\quad = \frac{1}{4}e^{-2\pi^2t} + \frac{1}{4}\bigl(1 - e^{-2\pi^2t}\bigr) \\ &\quad = \frac{1}{4} = \frac{1}{2}\|g\|^2\end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">エネルギー等式から、一意性と、初期値・右辺への連続的な依存が従います。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (一意性と安定性)">
                <p><InlineMath math="u_1" />、<InlineMath math="u_2" /> を、それぞれデータ <InlineMath math="(f_1, g_1)" />、<InlineMath math="(f_2, g_2)" /> に対する弱解とする。このとき、すべての <InlineMath math="t \in [0, T]" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\|u_1(t) - u_2(t)\|_{L^2} \le{}& \|g_1 - g_2\|_{L^2} \\ &+ \int_0^t\|f_1(s) - f_2(s)\|_{L^2}\,ds\end{aligned}" />
                <p>特に、<InlineMath math="(f, g)" /> に対する弱解は、ただ一つである。</p>
            </ContentBox>

            <p className="leading-relaxed">証明のかぎは、2 つの解の差 <InlineMath math="w" /> が、データの差に対する弱解になることです。エネルギー等式の <InlineMath math="B[w, w] \ge 0" /> を捨てて、右辺の <InlineMath math="(F, w)" /> を、シュワルツの不等式で評価します。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = u_1 - u_2" /> は、データ <InlineMath math="(F, G) = (f_1 - f_2, g_1 - g_2)" /> の弱解である。Theorem 3.2-1 を微分した形、つまり <InlineMath math="\dfrac{1}{2}\dfrac{d}{dt}\|w\|^2 + B[w, w] = (F, w)" /> から、<InlineMath math="B[w, w] \ge 0" /> を使って、<InlineMath math="\dfrac{1}{2}\dfrac{d}{dt}\|w\|^2 \le \|F\|\,\|w\|" /> を得る。<InlineMath math="\eta_\varepsilon(t) = \sqrt{\|w(t)\|^2 + \varepsilon}" /> とおくと、<InlineMath math="\eta_\varepsilon' = \dfrac{1}{2\eta_\varepsilon}\dfrac{d}{dt}\|w\|^2 \le \|F\|" /> なので、<InlineMath math="\displaystyle \eta_\varepsilon(t) \le \eta_\varepsilon(0) + \int_0^t\|F\|\,ds" /> となる。<InlineMath math="\varepsilon \to 0" /> として、示すべき式を得る。<InlineMath math="(f_1, g_1) = (f_2, g_2)" /> ならば、右辺が <InlineMath math="0" /> なので、<InlineMath math="u_1 = u_2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">右辺が <InlineMath math="0" /> の場合には、解は、時間とともに指数的に小さくなります。減衰の速さは、第 1 固有値で決まります。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (指数的減衰)">
                <p><InlineMath math="f = 0" /> のとき、弱解は、次を満たす。ここで <InlineMath math="\lambda_1" /> は、<InlineMath math="L" /> の第 1 固有値である。</p>
                <BlockMath math="\|u(t)\|_{L^2} \le e^{-\lambda_1t}\|g\|_{L^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.5-2 により、<InlineMath math="B[v, v] \ge \lambda_1\|v\|^2" /> である。したがって、<InlineMath math="\dfrac{d}{dt}\|u\|^2 = -2B[u, u] \le -2\lambda_1\|u\|^2" /> で、<InlineMath math="\dfrac{d}{dt}\bigl(e^{2\lambda_1t}\|u\|^2\bigr) \le 0" /> となる。よって <InlineMath math="e^{2\lambda_1t}\|u(t)\|^2 \le \|g\|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">評価がどの程度鋭いかを、具体的な初期値で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (減衰評価の鋭さ)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="g = x(1 - x)" /> とする。<InlineMath math="\displaystyle \|g\|^2 = \displaystyle \int_0^1x^2(1 - x)^2dx = \dfrac{1}{30}" /> で、<InlineMath math="\lambda_1 = \pi^2" /> なので、Proposition 3.2-1 より、<InlineMath math="\|u(t)\| \le \dfrac{1}{\sqrt{30}}e^{-\pi^2t} \approx 0.1826\,e^{-\pi^2t}" /> である。</p>
                <p>一方、Example 3.1-3 の級数解で、<InlineMath math="t" /> が大きいときに残る項は <InlineMath math="k = 1" /> の項 <InlineMath math="\dfrac{8}{\pi^3}e^{-\pi^2t}\sin\pi x" /> で、その <InlineMath math="L^2" /> ノルムは <InlineMath math="\dfrac{8}{\sqrt{2}\pi^3}e^{-\pi^2t} \approx 0.1824\,e^{-\pi^2t}" /> である。評価は、ほぼ等号に近い。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の結果に、仮定が果たす役割を、確認しておきます。</p>

            <ContentBox type="remark" title="一意性が崩れる例と有界領域の仮定">
                <p>全空間 <InlineMath math="\mathbb{R}^n" /> 上の熱方程式では、増大度の条件がないと、一意性は成り立ちません。ティホノフは、<InlineMath math="|u(x, t)| \le Ce^{c|x|^{2 + \varepsilon}}" /> のように増大する、<InlineMath math="0" /> でない解で、初期値が <InlineMath math="0" /> のものを構成しました。この節の一意性は、<InlineMath math="u(t) \in L^2" /> という、空間での減衰の条件に支えられています。</p>
                <p>Lemma 3.2-1 は、方程式の線形性に依存しません。係数が時間に依存する場合や、非線形な項をもつ場合にも、エネルギー法は同じ形で使えます。第 6 章の反応拡散方程式では、その例を見ます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、弱解の一意性と安定性を、エネルギー法で示しました。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="u \in L^2(H_0^1)" />、<InlineMath math="u' \in L^2(H^{-1})" /> ならば、<InlineMath math="u \in C([0, T]; L^2)" /> で、<InlineMath math="\dfrac{d}{dt}\|u\|^2 = 2\langle u', u\rangle" /> が成り立つ（Lemma 3.2-1）。</li>
                    <li>弱解はエネルギー等式を満たし（Theorem 3.2-1）、初期値と右辺に連続的に依存して、ただ一つに決まる（Theorem 3.2-2）。</li>
                    <li>右辺が <InlineMath math="0" /> の解は、第 1 固有値 <InlineMath math="\lambda_1" /> の速さで、指数的に減衰する（Proposition 3.2-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
