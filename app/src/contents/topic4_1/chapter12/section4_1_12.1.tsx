import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StronglyContinuousSemigroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">熱方程式や波動方程式のような時間発展の問題は、<InlineMath math="u'(t) = Au(t)" /> という常微分方程式の形に書けます。<InlineMath math="A" /> が行列なら解は <InlineMath math="e^{tA}x" /> です。<InlineMath math="A" /> が非有界な場合に、この指数関数にあたるものが作用素半群です。以下、<InlineMath math="X" /> はバナッハ空間とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強連続半群</h2>
            <p className="leading-relaxed">時間発展がもつべき性質を公理にします。</p>

            <ContentBox type="definition" title="Definition 12.1-1 (強連続半群)">
                <p><InlineMath math="T(t) \in B(X)" />（<InlineMath math="t \ge 0" />）が次を満たすとき、<b>強連続半群（strongly continuous semigroup）</b>、または<b><InlineMath math="C_0" />半群</b>という。</p>
                <p>(1)</p>
                <BlockMath math="T(0) = I" />
                <p>である。</p>
                <p>(2)</p>
                <BlockMath math="T(t+s) = T(t)T(s)" />
                <p>である。</p>
                <p>(3) 各 <InlineMath math="x \in X" /> で、<InlineMath math="t \to 0+" /> のとき</p>
                <BlockMath math="T(t)x \to x" />
                <p>である。</p>
                <p>すべての <InlineMath math="t" /> で <InlineMath math="\|T(t)\| \le 1" /> のとき<b>縮小半群</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.1-1 (有界な生成元と平行移動)">
                <p><InlineMath math="A \in B(X)" /> に対し <InlineMath math="T(t) = e^{tA}" /> は <InlineMath math="C_0" />半群で、ノルムについても連続である。<InlineMath math="L^p(\mathbb{R})" /> の平行移動 <InlineMath math="(T(t)f)(x) = f(x+t)" /> は <InlineMath math="C_0" />半群だが、ノルム連続ではない（§3.4 備考）。</p>
            </ContentBox>
            <p className="leading-relaxed">強連続性は <InlineMath math="t = 0" /> でだけ仮定していますが、ここから増大の速さが制限されます。</p>

            <ContentBox type="theorem" title="Theorem 12.1-1 (増大度の評価)">
                <p><InlineMath math="C_0" />半群に対し、定数 <InlineMath math="M \ge 1" /> と <InlineMath math="\omega \in \mathbb{R}" /> があって</p>
                <BlockMath math="\|T(t)\| \le Me^{\omega t} \quad (t \ge 0)" />
                <p>が成り立つ。また各 <InlineMath math="x" /> で <InlineMath math="t \mapsto T(t)x" /> は <InlineMath math="[0,\infty)" /> 上連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ある <InlineMath math="\delta > 0" /> で <InlineMath math="\displaystyle \sup_{[0,\delta]}\|T(t)\| = M < \infty" /> である。そうでなければ <InlineMath math="t_n \to 0" /> で <InlineMath math="\|T(t_n)\| \to \infty" /> となるが、各 <InlineMath math="x" /> で <InlineMath math="T(t_n)x \to x" /> なので一様有界性原理（Theorem 4.3-1）に反する。<InlineMath math="t = n\delta + r" />（<InlineMath math="0 \le r < \delta" />）と書けば <InlineMath math="\|T(t)\| \le M^{n+1} \le Me^{\omega t}" />（<InlineMath math="\omega = \log M/\delta" />）となる。連続性は、<InlineMath math="T(t+h)x - T(t)x = T(t)(T(h)x - x)" /> と、<InlineMath math="h > 0" /> に対する <InlineMath math="T(t)x - T(t-h)x = T(t-h)(T(h)x - x)" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成作用素</h2>
            <p className="leading-relaxed">半群の <InlineMath math="t = 0" /> での微分が、方程式の <InlineMath math="A" /> にあたります。</p>

            <ContentBox type="definition" title="Definition 12.1-2 (生成作用素)">
                <p>次の極限が存在する <InlineMath math="x" /> の全体を <InlineMath math="D(A)" /> とし、その極限を <InlineMath math="Ax" /> と定める。<InlineMath math="A" /> を半群の<b>生成作用素（generator）</b>という。</p>
                <BlockMath math="Ax = \lim_{h\to0+}\frac{T(h)x - x}{h}" />
            </ContentBox>

            <ContentBox type="example" title="Example 12.1-2 (平行移動の生成元)">
                <p>周期 <InlineMath math="2\pi" /> の関数とみた <InlineMath math="L^2(0,2\pi)" /> の平行移動 <InlineMath math="(T(t)f)(x) = f(x+t)" /> は、フーリエ係数 <InlineMath math="c_n" /> に <InlineMath math="e^{int}" /> を掛ける。差商の極限が存在するのは <InlineMath math="\sum n^2|c_n|^2 < \infty" /> のときに限るので、生成元は <InlineMath math="Af = f'" /> で、定義域は Example 10.7-3 の <InlineMath math="D(P)" /> である。</p>
                <p>掛け算半群 <InlineMath math="T(t)f = e^{-tm}f" />（<InlineMath math="m \ge 0" />）の生成元は <InlineMath math="-m" /> の掛け算で、定義域は <InlineMath math="\{f \mid mf \in L^2\}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">生成作用素を調べるには、バナッハ空間に値をとる関数の微積分が必要です。基本的な性質をまとめます。</p>

            <ContentBox type="proposition" title="Proposition 12.1-1 (ベクトル値関数の積分)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="u : [a,b] \to X" /> を連続とする。</p>
                <p>(1) リーマン和は分割の幅を <InlineMath math="0" /> に近づけると収束し、極限 <InlineMath math="\displaystyle \int_a^b u" /> は <InlineMath math="\displaystyle \|\int_a^b u\| \le \int_a^b \|u(t)\|\,dt" /> を満たす。</p>
                <p>(2) <InlineMath math="A" /> が閉作用素で、<InlineMath math="u(t) \in D(A)" /> かつ <InlineMath math="Au" /> が連続ならば、<InlineMath math="\displaystyle \int_a^b u \in D(A)" /> で次が成り立つ。有界作用素もこれに含まれる。</p>
                <BlockMath math="A\int_a^b u(t)\,dt = \int_a^b Au(t)\,dt" />
                <p>(3) <InlineMath math="\displaystyle \frac{d}{dt}\int_a^t u(s)\,ds = u(t)" /> である。</p>
                <p>(4) <InlineMath math="u" /> が連続微分可能ならば <InlineMath math="\displaystyle \int_a^b u' = u(b) - u(a)" /> である。特に <InlineMath math="u' = 0" /> ならば <InlineMath math="u" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="u" /> は一様連続なので、Proposition 5.2-1 と同じ細分の比較により、リーマン和はコーシー条件を満たす。<InlineMath math="X" /> は完備なので収束する。評価は和に対する三角不等式の極限である。</p>
                <p>(2) リーマン和 <InlineMath math="S_n" /> は <InlineMath math="D(A)" /> に属し、<InlineMath math="S_n \to \int u" />、<InlineMath math="AS_n \to \int Au" /> である。<InlineMath math="A" /> は閉なので結論を得る。</p>
                <p>(3) 差商と <InlineMath math="u(t)" /> の差のノルムは、<InlineMath math="t" /> と <InlineMath math="t+h" /> の間の <InlineMath math="\|u(s) - u(t)\|" /> の最大値以下で、<InlineMath math="0" /> に収束する。</p>
                <p>(4) <InlineMath math="\displaystyle v(t) = u(t) - \int_a^t u'" /> は (3) より <InlineMath math="v' = 0" /> を満たす。任意の <InlineMath math="F \in X^*" /> に対し、<InlineMath math="F(v(t))" /> の導関数は <InlineMath math="0" /> なので定数である。Corollary 4.2-1 より <InlineMath math="v" /> は定数で、<InlineMath math="v(a) = u(a)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">生成作用素は一般に非有界ですが、よい性質をもちます。</p>

            <ContentBox type="theorem" title="Theorem 12.1-2 (生成作用素の性質)">
                <p><InlineMath math="A" /> を <InlineMath math="C_0" />半群の生成作用素とする。</p>
                <p>(1) <InlineMath math="x \in D(A)" /> ならば <InlineMath math="T(t)x \in D(A)" /> で、次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}T(t)x = AT(t)x = T(t)Ax" />
                <p>(2) <InlineMath math="D(A)" /> は稠密で、<InlineMath math="A" /> は閉作用素である。</p>
                <p>(3) 同じ生成作用素をもつ <InlineMath math="C_0" />半群は一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(T(h) - I)T(t)x/h = T(t)(T(h)x - x)/h \to T(t)Ax" /> なので右微分が得られる。左微分は <InlineMath math="T(t-h)" /> の一様有界性と <InlineMath math="T(t)Ax" /> の連続性から同じ値になる。</p>
                <p>(2) <InlineMath math="\displaystyle x_t = \int_0^tT(s)x\,ds" /> とすると</p>
                <BlockMath math="\begin{aligned} \frac{T(h)x_t - x_t}{h} &= \frac1h\int_t^{t+h}T(s)x\,ds \\ &\quad - \frac1h\int_0^hT(s)x\,ds \end{aligned}" />
                <p>は <InlineMath math="T(t)x - x" /> に収束する。よって <InlineMath math="x_t \in D(A)" /> で、<InlineMath math="x_t/t \to x" /> より <InlineMath math="D(A)" /> は稠密である。<InlineMath math="x_n \to x" />、<InlineMath math="Ax_n \to y" /> とすると、(1) と Proposition 12.1-1 (4) より <InlineMath math="\displaystyle T(t)x_n - x_n = \int_0^tT(s)Ax_n\,ds" /> である。極限をとって <InlineMath math="t" /> で割り、<InlineMath math="t \to 0" /> とすると <InlineMath math="Ax = y" /> を得る。</p>
                <p>(3) <InlineMath math="S" /> も生成作用素 <InlineMath math="A" /> をもつとする。<InlineMath math="x \in D(A)" /> に対し <InlineMath math="s \mapsto T(t-s)S(s)x" /> の導関数は <InlineMath math="-T(t-s)AS(s)x + T(t-s)AS(s)x = 0" /> なので、<InlineMath math="s = 0" /> と <InlineMath math="s = t" /> の値は等しい（Proposition 12.1-1 (4)）。稠密性より <InlineMath math="T(t) = S(t)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レゾルベントとラプラス変換</h2>
            <p className="leading-relaxed">生成作用素のレゾルベントは、半群のラプラス変換になります。この節と以後の節では、慣例に従い <InlineMath math="R_\lambda = (\lambda - A)^{-1}" /> と書きます（第10章のレゾルベントとは符号が逆です）。</p>

            <ContentBox type="theorem" title="Theorem 12.1-3 (レゾルベントの積分表示)">
                <p><InlineMath math="\|T(t)\| \le Me^{\omega t}" /> とする。実数 <InlineMath math="\lambda > \omega" /> は <InlineMath math="A" /> のレゾルベント集合に属し</p>
                <BlockMath math="R_\lambda x = \int_0^\infty e^{-\lambda t}T(t)x\,dt" />
                <p>が成り立つ。また</p>
                <BlockMath math="\|R_\lambda^n\| \le M/(\lambda - \omega)^n" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="Rx" /> とすると積分は絶対収束する。<InlineMath math="(T(h) - I)Rx/h" /> は</p>
                <BlockMath math="\begin{aligned} &\frac{e^{\lambda h} - 1}{h}\int_h^\infty e^{-\lambda t}T(t)x\,dt \\ &\quad - \frac1h\int_0^h e^{-\lambda t}T(t)x\,dt \end{aligned}" />
                <p>に等しく、<InlineMath math="\lambda Rx - x" /> に収束する。よって <InlineMath math="(\lambda - A)Rx = x" /> である。<InlineMath math="x \in D(A)" /> では <InlineMath math="A" /> の閉性より <InlineMath math="ARx = RAx" /> なので <InlineMath math="R(\lambda - A)x = x" /> である。<InlineMath math="R" /> の合成を2重積分にして変数変換すると</p>
                <BlockMath math="R^nx = \int_0^\infty \frac{t^{n-1}}{(n-1)!}e^{-\lambda t}T(t)x\,dt" />
                <p>となり、ノルムを評価すれば最後の不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">掛け算半群で、この表示を直接確かめます。</p>

            <ContentBox type="example" title="Example 12.1-3 (掛け算半群のレゾルベント)">
                <p><InlineMath math="T(t)f = e^{-tm}f" /> では <InlineMath math="\displaystyle \int_0^\infty e^{-\lambda t}e^{-tm}\,dt = 1/(\lambda + m)" /> なので、<InlineMath math="R_\lambda f = f/(\lambda + m)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="解析半群">
                <p>熱半群のように、<InlineMath math="t > 0" /> で <InlineMath math="T(t)x" /> が常に <InlineMath math="D(A)" /> に入り、<InlineMath math="t" /> を複素数の扇形領域へ解析的に延ばせる半群を<b>解析半群</b>といいます。初期値が粗くても解が瞬時に滑らかになる、放物型方程式の性質に対応します。平行移動のような双曲型の半群には、この性質はありません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§12.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="C_0" />半群は指数関数型の評価 <InlineMath math="\|T(t)\| \le Me^{\omega t}" /> を満たす（Theorem 12.1-1）。</li>
                    <li>生成作用素は稠密に定義された閉作用素で、半群を一意に決める（Theorem 12.1-2）。</li>
                    <li>生成作用素のレゾルベントは、半群のラプラス変換である（Theorem 12.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
