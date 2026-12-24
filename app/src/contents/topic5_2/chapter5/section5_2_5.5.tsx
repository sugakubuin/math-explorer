import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP55 } from '../figures/Figures';

export default function MountainPassTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">直接法は、エネルギー汎関数が、下に有界で、最小元が存在する場合に使えました。多くの非線形方程式では、そうではありません。たとえば、方程式 <InlineMath math="-\Delta u = |u|^{q-1}u" /> に対応するエネルギー <InlineMath math="\dfrac{1}{2}\int|\nabla u|^2 - \dfrac{1}{q+1}\int|u|^{q+1}" /> は、<InlineMath math="u" /> を大きくすると、いくらでも小さくなり、最小値をもちません。それでも、この方程式には、自明でない解があります。それは、エネルギーの最小点ではなく、<b>峠</b>（鞍点）になっています。</p>

            <p className="leading-relaxed">この節では、峠を見つける山岳定理を、パレ＝スメイルの条件とともに述べ、非線形楕円型方程式に応用します。以下、<InlineMath math="\Omega" /> は有界な開集合とし、<InlineMath math="H_0^1(\Omega)" /> のノルムを、<InlineMath math="\|u\| = \|\nabla u\|_{L^2}" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界点とパレ＝スメイルの条件</h2>

            <p className="leading-relaxed">最小点だけでなく、鞍点や極大点も含めて、汎関数の勾配が <InlineMath math="0" /> になる点を、次のように呼びます。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (臨界点と臨界値)">
                <p><InlineMath math="I: X \to \mathbb{R}" /> を、バナッハ空間 <InlineMath math="X" /> 上の <InlineMath math="C^1" /> 級の汎関数とする。<InlineMath math="I'(u) = 0" />（<InlineMath math="X^*" /> の元として）を満たす <InlineMath math="u \in X" /> を、<b>臨界点</b>といい、<InlineMath math="I(u)" /> を、<b>臨界値</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (1 変数の臨界点)">
                <p><InlineMath math="X = \mathbb{R}" />、<InlineMath math="I(t) = \dfrac{1}{4}t^4 - \dfrac{1}{2}t^2" /> とする。<InlineMath math="I'(t) = t^3 - t = 0" /> から、臨界点は <InlineMath math="t = 0, \pm 1" /> で、臨界値は、<InlineMath math="I(0) = 0" />、<InlineMath math="I(\pm 1) = -\dfrac{1}{4}" /> である。<InlineMath math="t = \pm 1" /> は最小点、<InlineMath math="t = 0" /> は極大点で、<InlineMath math="-1" /> から <InlineMath math="1" /> への道が通る最も低い峠は、<InlineMath math="t = 0" /> にある。</p>
            </ContentBox>

            <p className="leading-relaxed">峠を見つけるには、勾配が小さい点の列が、収束する部分列をもつ、という条件が必要です。</p>

            <ContentBox type="definition" title="Definition 5.5-2 (パレ＝スメイルの条件)">
                <p><InlineMath math="I \in C^1(X, \mathbb{R})" /> が、<b>パレ＝スメイルの条件</b>（(PS) 条件）を満たすとは、次のことをいう。点列 <InlineMath math="\{u_k\} \subset X" /> が、<InlineMath math="\{I[u_k]\}" /> が有界で、<InlineMath math="I'(u_k) \to 0" />（<InlineMath math="X^*" /> で）を満たすならば、<InlineMath math="\{u_k\}" /> は、収束する部分列をもつ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-2 ((PS) 条件が成り立たない例)">
                <p><InlineMath math="X = \mathbb{R}" />、<InlineMath math="I(t) = \arctan t" /> とする。<InlineMath math="I'(t) = \dfrac{1}{1 + t^2} > 0" /> なので、臨界点はない。<InlineMath math="u_k = k" /> とすると、<InlineMath math="I[u_k] \to \dfrac{\pi}{2}" />（有界）、<InlineMath math="I'(u_k) = \dfrac{1}{1 + k^2} \to 0" /> だが、<InlineMath math="\{u_k\}" /> は収束する部分列をもたない。したがって、(PS) 条件は成り立たない。一方、<InlineMath math="X = H_0^1" />、<InlineMath math="I(u) = \dfrac{1}{2}\|u\|^2" /> では、<InlineMath math="I'(u) = u" />（リースの表現定理）なので、<InlineMath math="I'(u_k) \to 0" /> は <InlineMath math="u_k \to 0" /> を意味し、(PS) 条件が成り立つ。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">山岳定理</h2>

            <p className="leading-relaxed"><InlineMath math="0" /> の近くは、エネルギーが低く、遠くにエネルギーが負の点があるとき、その間の峠に、臨界点があることを示します。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (山岳定理)">
                <p><InlineMath math="X" /> をバナッハ空間とし、<InlineMath math="I \in C^1(X, \mathbb{R})" /> が、(PS) 条件と、次の 2 つを満たすとする。</p>
                <p>(1) <InlineMath math="I(0) = 0" /> で、ある <InlineMath math="\rho > 0" />、<InlineMath math="a > 0" /> が存在して、<InlineMath math="\|u\| = \rho" /> ならば <InlineMath math="I[u] \ge a" /> である。</p>
                <p>(2) <InlineMath math="\|e\| > \rho" /> で、<InlineMath math="I[e] \le 0" /> となる <InlineMath math="e \in X" /> が存在する。</p>
                <p>このとき、次で定まる <InlineMath math="c" /> は、<InlineMath math="I" /> の臨界値で、<InlineMath math="c \ge a" /> である。</p>
                <BlockMath math="\begin{aligned}c &= \inf_{\gamma \in \Gamma}\max_{0 \le t \le 1}I[\gamma(t)], \\ \Gamma &= \{\gamma \in C([0, 1], X) : \gamma(0) = 0,\ \gamma(1) = e\}\end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）<InlineMath math="\gamma \in \Gamma" /> は、<InlineMath math="0" /> から <InlineMath math="e" /> への道で、<InlineMath math="\|\gamma(0)\| = 0 < \rho < \|e\| = \|\gamma(1)\|" /> なので、<InlineMath math="\|\gamma(t)\| = \rho" /> となる <InlineMath math="t" /> があり、<InlineMath math="\max I[\gamma] \ge a" /> である。よって <InlineMath math="c \ge a" /> である。<InlineMath math="c" /> が臨界値でないと仮定する。(PS) 条件と、勾配の流れを使って、次の変形補題が示される。ある <InlineMath math="\varepsilon \in (0, c/2)" /> と、連続写像 <InlineMath math="\eta: X \to X" /> で、(i) <InlineMath math="I[u] \notin [c - 2\varepsilon, c + 2\varepsilon]" /> ならば <InlineMath math="\eta(u) = u" />、(ii) <InlineMath math="I[\eta(u)] \le I[u]" />、(iii) <InlineMath math="I[u] \le c + \varepsilon" /> ならば <InlineMath math="I[\eta(u)] \le c - \varepsilon" /> を満たすものが存在する。<InlineMath math="I[0] = 0" />、<InlineMath math="I[e] \le 0" /> で、<InlineMath math="c - 2\varepsilon > 0" /> なので、(i) により <InlineMath math="\eta(0) = 0" />、<InlineMath math="\eta(e) = e" /> である。<InlineMath math="\gamma \in \Gamma" /> を、<InlineMath math="\max I[\gamma] \le c + \varepsilon" /> となるようにとると、<InlineMath math="\eta\circ\gamma \in \Gamma" /> で、(iii) から <InlineMath math="\max I[\eta\circ\gamma] \le c - \varepsilon" /> となり、<InlineMath math="c" /> の定義に反する。変形補題の証明は、常微分方程式の解の存在と、(PS) 条件による勾配の下からの評価を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">山岳定理の仮定を、1 次元の具体的な問題で確かめ、峠の高さを評価します。</p>

            <ContentBox type="example" title={<span>Example 5.5-3 (1 次元の方程式 <InlineMath math="-u'' = u^3" /> の峠の高さ)</span>}>
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="\displaystyle I[u] = \displaystyle \int_0^1\Bigl(\frac{1}{2}u'^2 - \frac{1}{4}u^4\Bigr)dx" /> とする。<InlineMath math="|u(x)|^2 \le x(1 - x)\|u\|^2 \le \dfrac{1}{4}\|u\|^2" /> と、ポアンカレの不等式 <InlineMath math="\|u\|_{L^2}^2 \le \|u\|^2/\pi^2" /> から、<InlineMath math="\displaystyle \int u^4 \le \dfrac{\|u\|^4}{4\pi^2}" /> で、<InlineMath math="I[u] \ge \dfrac{1}{2}r^2 - \dfrac{r^4}{16\pi^2}" />（<InlineMath math="r = \|u\|" />）である。右辺は <InlineMath math="r = 2\pi" /> で最大値 <InlineMath math="\pi^2" /> をとる。よって、<InlineMath math="\rho = 2\pi" />、<InlineMath math="a = \pi^2 \approx 9.87" /> とできる。</p>
                <p>次に、<InlineMath math="w = \sqrt{2}\sin\pi x" /> とする。<InlineMath math="\|w\|^2 = \pi^2" />、<InlineMath math="\displaystyle \int w^4 = \dfrac{3}{2}" /> なので、<InlineMath math="I[tw] = \dfrac{\pi^2}{2}t^2 - \dfrac{3}{8}t^4" /> である。これは、<InlineMath math="t = 4" /> で負（<InlineMath math="8\pi^2 - 96 < 0" />）で、<InlineMath math="\|4w\| = 4\pi > 2\pi" /> なので、<InlineMath math="e = 4w" /> が、Theorem 5.5-1 の (2) を満たす。道 <InlineMath math="\gamma(t) = 4tw" /> に沿った最大値は、<InlineMath math="t_*^2 = \dfrac{2\pi^2}{3}" /> での <InlineMath math="\dfrac{\pi^4}{6} \approx 16.23" /> である。したがって、山岳定理の臨界値 <InlineMath math="c" /> は、<InlineMath math="\pi^2 \approx 9.87 \le c \le \dfrac{\pi^4}{6} \approx 16.23" /> を満たす。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<><InlineMath math="I[tw] = \dfrac{\pi^2}{2}t^2 - \dfrac{3}{8}t^4" /> のグラフ（Example 5.5-3。<InlineMath math="\|u\| = 2\pi" /> の球面上では <InlineMath math="I \ge \pi^2" />。道に沿った最大値は <InlineMath math="\pi^4/6" />、<InlineMath math="t = 4" /> では負になる）</>}>
                <FigP55 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非線形楕円型方程式への応用</h2>

            <p className="leading-relaxed">山岳定理を、非線形の境界値問題に応用して、自明でない解の存在を示します。</p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (自明でない解の存在)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界な開集合とし、<InlineMath math="q > 1" /> とする。<InlineMath math="n \ge 3" /> のときは、さらに <InlineMath math="q < \dfrac{n + 2}{n - 2}" /> とする。このとき、境界値問題</p>
                <BlockMath math="-\Delta u = |u|^{q-1}u \ \text{ in } \Omega, \qquad u = 0 \ \text{ on } \partial\Omega" />
                <p>は、自明でない弱解 <InlineMath math="u \in H_0^1(\Omega)" />、<InlineMath math="u \ne 0" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle I[u] = \dfrac{1}{2}\|u\|^2 - \dfrac{1}{q+1}\displaystyle \int_\Omega|u|^{q+1}\,dx" /> とおく。仮定の <InlineMath math="q" /> では、<InlineMath math="q + 1 < 2^* = \dfrac{2n}{n - 2}" />（<InlineMath math="n \ge 3" />）で、ソボレフの埋め込み（Theorem 1.4-2）により、<InlineMath math="H_0^1 \subset L^{q+1}" /> は有界で、レリッヒ＝コンドラショフの定理（Theorem 1.5-1）により、コンパクトである。これにより <InlineMath math="I \in C^1" /> で、<InlineMath math="I'(u)v = \displaystyle \int\nabla u \cdot \nabla v - \int|u|^{q-1}uv" /> で、臨界点は、弱解である。</p>
                <p>(1) <InlineMath math="I[u] \ge \dfrac{1}{2}\|u\|^2 - C\|u\|^{q+1}" />（<InlineMath math="C" /> は埋め込みの定数）で、<InlineMath math="q + 1 > 2" /> なので、<InlineMath math="\|u\| = \rho" /> を、小さくとれば、<InlineMath math="I[u] \ge \dfrac{1}{4}\rho^2 =: a > 0" /> である。(2) <InlineMath math="w \ne 0" /> を固定すると、<InlineMath math="I[tw] = \dfrac{t^2}{2}\|w\|^2 - \dfrac{t^{q+1}}{q+1}\|w\|_{L^{q+1}}^{q+1} \to -\infty" />（<InlineMath math="t \to \infty" />）なので、<InlineMath math="e = tw" />（<InlineMath math="t" /> は大きく）が、(2) を満たす。</p>
                <p>(PS) 条件を示す。<InlineMath math="|I[u_k]| \le M" />、<InlineMath math="I'(u_k) \to 0" /> とする。<InlineMath math="I[u_k] - \dfrac{1}{q+1}I'(u_k)u_k = \Bigl(\dfrac{1}{2} - \dfrac{1}{q+1}\Bigr)\|u_k\|^2" /> で、左辺は <InlineMath math="M + o(1)\|u_k\|" /> 以下なので、<InlineMath math="q > 1" /> から <InlineMath math="\dfrac{1}{2} - \dfrac{1}{q+1} > 0" /> で、<InlineMath math="\{u_k\}" /> は有界である。部分列で <InlineMath math="u_k \rightharpoonup u" />（<InlineMath math="H_0^1" /> で弱収束）で、コンパクト性から <InlineMath math="u_k \to u" />（<InlineMath math="L^{q+1}" /> で強収束）となる。<InlineMath math="g(s) = |s|^{q-1}s" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\|u_k - u\|^2 &= \bigl(I'(u_k) - I'(u)\bigr)(u_k - u) \\ &\quad + \int_\Omega\bigl(g(u_k) - g(u)\bigr)(u_k - u)\,dx\end{aligned}" />
                <p>右辺の第 1 項は、<InlineMath math="I'(u_k) \to 0" /> と <InlineMath math="\{u_k - u\}" /> の有界性、および <InlineMath math="I'(u) \in X^*" /> と <InlineMath math="u_k - u \rightharpoonup 0" /> から、<InlineMath math="0" /> に収束する。第 2 項は、ヘルダーの不等式（指数 <InlineMath math="\dfrac{q+1}{q}" /> と <InlineMath math="q + 1" />）と、<InlineMath math="u_k \to u" />（<InlineMath math="L^{q+1}" />）から、<InlineMath math="0" /> に収束する。よって <InlineMath math="u_k \to u" />（<InlineMath math="H_0^1" /> で強収束）である。</p>
                <p>以上より、Theorem 5.5-1 が使えて、臨界値 <InlineMath math="c \ge a > 0" /> の臨界点 <InlineMath math="u" /> が存在する。<InlineMath math="I[0] = 0 < c = I[u]" /> なので、<InlineMath math="u \ne 0" /> で、<InlineMath math="u" /> は自明でない弱解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の結果から、指数 <InlineMath math="q" /> の範囲と、解の個数について、補足します。</p>

            <ContentBox type="remark" title="臨界指数と、解の多重性">
                <p><InlineMath math="q \ge \dfrac{n + 2}{n - 2}" />（<InlineMath math="n \ge 3" />）では、埋め込み <InlineMath math="H_0^1 \subset L^{q+1}" /> が、コンパクトでなくなり、(PS) 条件が壊れます。実際、<InlineMath math="\Omega" /> が星型領域で、<InlineMath math="q \ge \dfrac{n + 2}{n - 2}" /> のときは、自明でない解は存在しません（ポホザエフの恒等式）。この境目の指数 <InlineMath math="\dfrac{n + 2}{n - 2}" /> を、<b>臨界指数</b>といいます。</p>
                <p>この方程式には、符号を変える解や、無限に多くの解もあります。<InlineMath math="I" /> が偶関数であること（<InlineMath math="I[-u] = I[u]" />）を使った、対称な山岳定理が、その存在を示します。また、山岳定理の、峠の高さ <InlineMath math="c" /> は、道の取り方についての最小最大値として特徴づけられ、解のエネルギーの大きさを、上から評価する道具にもなります（Example 5.5-3）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、山岳定理を証明し、非線形楕円型方程式の弱解の存在に応用しました。次の第 6 章では、変分法とは別の方法で、非線形方程式を扱います。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>臨界点は、汎関数の勾配が <InlineMath math="0" /> になる点で、弱解に対応する。(PS) 条件は、勾配が小さい点列が、収束する部分列をもつ、という条件である（Definition 5.5-2）。</li>
                    <li>山岳定理は、(PS) 条件と、峠の幾何（<InlineMath math="I \ge a" /> の球面と、<InlineMath math="I \le 0" /> の点）のもとで、臨界値 <InlineMath math="\displaystyle c = \inf_\gamma\max I[\gamma]" /> の臨界点の存在を示す（Theorem 5.5-1）。</li>
                    <li>亜臨界のべき乗の非線形項をもつ方程式 <InlineMath math="-\Delta u = |u|^{q-1}u" /> は、山岳定理により、自明でない弱解をもつ（Theorem 5.5-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
