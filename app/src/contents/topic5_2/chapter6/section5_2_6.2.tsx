import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ReactionDiffusion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">熱方程式に、反応項 <InlineMath math="f(u)" /> を加えた方程式 <InlineMath math="\partial_tu = \Delta u + f(u)" /> を、<b>反応拡散方程式</b>といいます。化学反応、個体群の増減、燃焼など、広い現象の基本的な模型です。拡散は、<InlineMath math="u" /> をならして減らす働きをし、反応項は、<InlineMath math="u" /> を増やしたり、減らしたりします。両者の競合から、解の爆発や、定常解の安定・不安定が生まれます。</p>

            <p className="leading-relaxed">この節では、<InlineMath math="\Omega" /> を有界な開集合とし、ディリクレ境界条件 <InlineMath math="u = 0" />（<InlineMath math="\partial\Omega" /> 上）のもとで、次の初期値問題を考えます。<InlineMath math="L^2" /> の内積を <InlineMath math="(\cdot, \cdot)" />、<InlineMath math="-\Delta" /> の第 1 固有値を <InlineMath math="\lambda_1" />、規格化した第 1 固有関数を <InlineMath math="\varphi_1" />（<InlineMath math="\varphi_1 > 0" />、<InlineMath math="\int\varphi_1\,dx = 1" />）とします。</p>

            <BlockMath math="\partial_tu = \Delta u + f(u), \qquad u(0) = u_0" />

            <p className="leading-relaxed">解の存在は、<InlineMath math="f" /> がなめらかであれば、時間局所的には、半群の方法で、確かめられます。ここでは、解の大域的な振る舞いに注目します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解の爆発</h2>

            <ContentBox type="definition" title="Definition 6.2-1 (有限時間爆発)">
                <p>解 <InlineMath math="u" /> の最大存在時間を <InlineMath math="T^*" /> とする。<InlineMath math="T^* < \infty" /> で、<InlineMath math="t \to T^*" /> のとき <InlineMath math="\|u(t)\|_{L^\infty} \to \infty" /> となるとき、<InlineMath math="u" /> は<b>有限時間で爆発する</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (常微分方程式の爆発)">
                <p>空間変数によらない解 <InlineMath math="u = y(t)" /> では、方程式は <InlineMath math="y' = y^2" />（<InlineMath math="f(u) = u^2" />）となる。<InlineMath math="y(0) = y_0 > 0" /> の解は、<InlineMath math="y(t) = \dfrac{1}{1/y_0 - t}" /> で、<InlineMath math="t \to 1/y_0" /> で <InlineMath math="+\infty" /> に発散する。たとえば <InlineMath math="y_0 = 2" /> では、<InlineMath math="T^* = \dfrac{1}{2}" /> で爆発する。</p>
            </ContentBox>

            <p className="leading-relaxed">偏微分方程式では、拡散が爆発を抑えます。それでも、初期値が十分大きければ、爆発します。これを、カプランの方法で示します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (カプランの爆発定理)">
                <p><InlineMath math="f(u) = u^p" />（<InlineMath math="p > 1" />）とし、<InlineMath math="u \ge 0" /> を、<InlineMath math="\Omega" /> 上のなめらかな解とする（<InlineMath math="[0, T^*)" /> で <InlineMath math="C^{2,1}" /> 級）。<InlineMath math="\displaystyle y(t) = \displaystyle \int_\Omega u(x, t)\varphi_1(x)\,dx" /> について、<InlineMath math="y(0)^{p-1} > \lambda_1" /> ならば、解は有限時間で爆発し、次が成り立つ。</p>
                <BlockMath math="T^* \le \int_{y(0)}^\infty\frac{ds}{s^p - \lambda_1s}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>方程式に <InlineMath math="\varphi_1" /> をかけて積分する。<InlineMath math="u = 0 = \varphi_1" />（<InlineMath math="\partial\Omega" /> 上）より、グリーンの公式（発散定理）から <InlineMath math="\displaystyle \int\Delta u\,\varphi_1 = \int u\,\Delta\varphi_1 = -\lambda_1y" /> なので、<InlineMath math="y' = -\lambda_1y + \displaystyle \int u^p\varphi_1\,dx" /> である。<InlineMath math="\varphi_1\,dx" /> は、全質量 <InlineMath math="1" /> の確率測度なので、イェンセンの不等式（<InlineMath math="s \mapsto s^p" /> は凸）から、<InlineMath math="\displaystyle \int u^p\varphi_1 \ge y^p" /> である。よって <InlineMath math="y' \ge y^p - \lambda_1y" /> である。</p>
                <p><InlineMath math="y(0)^{p-1} > \lambda_1" /> なら、右辺は <InlineMath math="y(0)" /> で正で、<InlineMath math="y" /> は増加し、右辺は正のままである。変数分離すると、<InlineMath math="\displaystyle \int_{y(0)}^{y(t)}\dfrac{ds}{s^p - \lambda_1s} \ge t" /> で、左辺は、<InlineMath math="y(t) \to \infty" /> でも、有限の値 <InlineMath math="\displaystyle \int_{y(0)}^\infty\dfrac{ds}{s^p - \lambda_1s}" /> に収まる。したがって、<InlineMath math="t" /> はこの値より大きくなれず、<InlineMath math="y" /> は、この時刻までに発散する。<InlineMath math="y(t) \le \|u(t)\|_{L^\infty}" /> なので、<InlineMath math="u" /> も爆発する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">爆発時刻の評価を、具体的な初期値で計算します。</p>

            <ContentBox type="example" title="Example 6.2-2 (1 次元の爆発時刻の評価)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="f(u) = u^2" />、<InlineMath math="u_0 = 20\sin\pi x" /> とする。<InlineMath math="\lambda_1 = \pi^2" />、<InlineMath math="\varphi_1 = \dfrac{\pi}{2}\sin\pi x" />（<InlineMath math="\displaystyle \int_0^1\varphi_1 = 1" />）で、<InlineMath math="\displaystyle y(0) = \displaystyle \int_0^120\sin\pi x \cdot \frac{\pi}{2}\sin\pi x\,dx = 5\pi \approx 15.71" /> である。<InlineMath math="y(0) > \pi^2 \approx 9.87" /> なので、Theorem 6.2-1 により、解は爆発し、爆発時刻は、次を満たす。</p>
                <BlockMath math="T^* \le \int_{y_0}^\infty\frac{ds}{s^2 - \pi^2s} = \frac{1}{\pi^2}\ln\frac{y_0}{y_0 - \pi^2} = \frac{1}{\pi^2}\ln\frac{15.71}{5.84} \approx 0.100" />
                <p>一方、<InlineMath math="u_0 = 5\sin\pi x" /> では、<InlineMath math="y(0) = \dfrac{5\pi}{4} \approx 3.93 < \pi^2" /> で、この定理は使えず、この方法では、爆発するかどうかは分からない。初期値がさらに小さければ、拡散が反応に勝ち、解は消えていく（Theorem 6.2-3 で、<InlineMath math="u_* = 0" /> は線形安定な定常解である）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定常解の安定性</h2>

            <p className="leading-relaxed">爆発しない場合に、解が、時間とともにどこへ向かうかを調べます。まず、時間によらない解（定常解）と、その安定性を定義します。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (定常解と線形安定性)">
                <p><InlineMath math="u_*" /> が、<InlineMath math="-\Delta u_* = f(u_*)" />、<InlineMath math="u_*|_{\partial\Omega} = 0" /> を満たすとき、<InlineMath math="u_*" /> を<b>定常解</b>という。<InlineMath math="u_*" /> のまわりの<b>線形化作用素</b>を、<InlineMath math="\mathcal{L}\phi = -\Delta\phi - f'(u_*)\phi" />（<InlineMath math="\phi \in H_0^1" />）で定め、その最小の固有値を <InlineMath math="\nu_1" /> とする。<InlineMath math="\nu_1 > 0" /> のとき <InlineMath math="u_*" /> は<b>線形安定</b>、<InlineMath math="\nu_1 < 0" /> のとき<b>線形不安定</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.2-3 (ロジスティック型方程式の定常解 <InlineMath math="0" />)</span>}>
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="f(u) = \mu u(1 - u)" />（<InlineMath math="\mu > 0" />）とする。<InlineMath math="u_* = 0" /> は定常解で、<InlineMath math="f'(0) = \mu" /> なので、<InlineMath math="\mathcal{L}\phi = -\phi'' - \mu\phi" /> の最小固有値は、<InlineMath math="\nu_1 = \pi^2 - \mu" /> である。<InlineMath math="\mu = 5" /> では <InlineMath math="\nu_1 \approx 4.87 > 0" /> で線形安定、<InlineMath math="\mu = 12" /> では <InlineMath math="\nu_1 \approx -2.13 < 0" /> で線形不安定である。<InlineMath math="\mu = \pi^2" /> で、安定性が入れ替わり、<InlineMath math="\mu > \pi^2" /> では、正の定常解が現れる（Example 6.1-3 の <InlineMath math="\mu = 12" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">反応拡散方程式は、エネルギーが減少する、勾配系の構造をもちます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (リャプノフ汎関数)">
                <p><InlineMath math="\displaystyle F(s) = \displaystyle \int_0^sf(\sigma)\,d\sigma" /> とし、<InlineMath math="\displaystyle E[u] = \displaystyle \int_\Omega\Bigl(\frac{1}{2}|\nabla u|^2 - F(u)\Bigr)dx" /> とおく。<InlineMath math="u" /> が、<InlineMath math="[0, T^*)" /> で、なめらかな解（<InlineMath math="u_t = 0" /> on <InlineMath math="\partial\Omega" />）ならば、次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}E[u(t)] = -\int_\Omega u_t^2\,dx \le 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dfrac{d}{dt}E = \displaystyle \int(\nabla u \cdot \nabla u_t - f(u)u_t)\,dx" /> である。<InlineMath math="u_t = 0" />（<InlineMath math="\partial\Omega" /> 上）なので、部分積分により <InlineMath math="\displaystyle \int\nabla u \cdot \nabla u_t = -\int\Delta u\,u_t" /> となり、<InlineMath math="\dfrac{d}{dt}E = -\displaystyle \int(\Delta u + f(u))u_t\,dx = -\int u_t^2\,dx" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">リャプノフ汎関数の減少を、線形の場合の解で確かめます。</p>

            <ContentBox type="example" title="Example 6.2-4 (線形の場合のエネルギー減少)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="f(u) = \mu u" />（<InlineMath math="\mu < \pi^2" />）、<InlineMath math="u = e^{-(\pi^2-\mu)t}\sin\pi x" /> とする。<InlineMath math="u_t = -(\pi^2 - \mu)u" /> で、<InlineMath math="E[u] = \dfrac{1}{2}\int(u_x^2 - \mu u^2) = \dfrac{1}{4}(\pi^2 - \mu)e^{-2(\pi^2-\mu)t}" /> である。これを <InlineMath math="t" /> で微分すると、<InlineMath math="\dfrac{d}{dt}E = -\dfrac{1}{2}(\pi^2 - \mu)^2e^{-2(\pi^2-\mu)t}" /> で、一方 <InlineMath math="-\int u_t^2 = -(\pi^2 - \mu)^2\cdot\dfrac{1}{2}e^{-2(\pi^2-\mu)t}" /> で、両者は一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">線形安定な定常解の近くでは、解は、指数的にその定常解に近づきます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-3 (線形化による安定性)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f \in C^2" /> とし、<InlineMath math="u_*" /> を線形安定な定常解（<InlineMath math="\nu_1 > 0" />）とする。このとき、<InlineMath math="\|u_0 - u_*\|_{H^1}" /> が十分小さければ、解は大域的に存在し、<InlineMath math="0 < \nu < \nu_1" /> について、次が成り立つ。</p>
                <BlockMath math="\|u(t) - u_*\|_{L^2} \le Ce^{-\nu t}\|u_0 - u_*\|_{L^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）<InlineMath math="w = u - u_*" /> とおくと、<InlineMath math="w_t = -\mathcal{L}w + N(w)" />、<InlineMath math="N(w) = f(u_* + w) - f(u_*) - f'(u_*)w" /> である。<InlineMath math="\mathcal{L}" /> は、自己共役で、最小固有値 <InlineMath math="\nu_1" /> をもつので、半群 <InlineMath math="e^{-t\mathcal{L}}" /> は、<InlineMath math="\|e^{-t\mathcal{L}}\| \le e^{-\nu_1t}" /> を満たす（§3.3 と同じ議論）。1 次元では <InlineMath math="H_0^1 \subset L^\infty" /> なので、<InlineMath math="|N(w)| \le C|w|^2" /> で、<InlineMath math="\|N(w)\|_{L^2} \le C\|w\|_{L^\infty}\|w\|_{L^2}" /> である。デュアメルの公式（Theorem 3.3-2）<InlineMath math="\displaystyle w(t) = e^{-t\mathcal{L}}w_0 + \displaystyle \int_0^te^{-(t-s)\mathcal{L}}N(w(s))\,ds" /> に、グロンウォールの不等式を使うと、<InlineMath math="w" /> が小さい間は、<InlineMath math="\|w(t)\| \le Ce^{-\nu t}\|w_0\|" /> が成り立つ。この評価から、<InlineMath math="w" /> は小さいままで、解は大域的に存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の結果から、解の長時間挙動について、補足します。</p>

            <ContentBox type="remark" title="爆発と大域存在の境目">
                <p><InlineMath math="f(u) = u^p" /> の問題では、初期値の大きさが、爆発と大域存在の境目を決めます。Theorem 6.2-1 と Example 6.2-2 で見たように、大きな初期値は爆発し、小さな初期値は、解が消えます。全空間 <InlineMath math="\mathbb{R}^n" /> の方程式 <InlineMath math="u_t = \Delta u + u^p" /> では、<b>藤田の臨界指数</b> <InlineMath math="p = 1 + \dfrac{2}{n}" /> が、すべての正の解が爆発するか否かの境目になります。</p>
                <p>Theorem 6.2-2 のリャプノフ汎関数は、解の長時間挙動を調べる出発点です。<InlineMath math="E" /> が下に有界ならば、解は、定常解の集合に近づきます（ラサールの不変原理）。ただし、解が定常解に収束するか、定常解の間を行き来するか、といった詳細は、一般には、定常解の個数や、<InlineMath math="E" /> の臨界点の構造で決まります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、解が有限時間で爆発する条件と、定常解の安定性の判定を示しました。次の §6.3 では、解が不連続になる保存則の方程式を、エントロピー条件で扱います。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>反応拡散方程式 <InlineMath math="u_t = \Delta u + u^p" /> の解は、初期値が大きいと、有限時間で爆発する。カプランの方法は、<InlineMath math="y = \int u\varphi_1" /> に対する不等式 <InlineMath math="y' \ge y^p - \lambda_1y" /> から、これを示す（Theorem 6.2-1）。</li>
                    <li>定常解の安定性は、線形化作用素の最小固有値 <InlineMath math="\nu_1" /> の符号で決まる（Definition 6.2-2、Theorem 6.2-3）。<InlineMath math="E[u] = \int(\frac{1}{2}|\nabla u|^2 - F(u))" /> は、時間とともに減るリャプノフ汎関数である（Theorem 6.2-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
