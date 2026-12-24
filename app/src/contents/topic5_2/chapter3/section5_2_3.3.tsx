import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParabolicSemigroup() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">熱方程式 <InlineMath math="\partial_tu + Lu = 0" /> は、<InlineMath math="u" /> を、<InlineMath math="L^2" /> の中を動く曲線 <InlineMath math="t \mapsto u(t)" /> とみなすと、<InlineMath math="u' = -Au" /> という、無限次元の常微分方程式に見えます。スカラーの方程式 <InlineMath math="c' = -\lambda c" /> の解が <InlineMath math="c(t) = e^{-\lambda t}c(0)" /> であったように、この方程式の解は、「<InlineMath math="e^{-tA}" />」を初期値に作用させたものになるはずです。この節では、その作用素 <InlineMath math="e^{-tA}" /> を、固有関数展開で定義し、性質を調べます。</p>

            <p className="leading-relaxed">設定は、§3.1 と同じです。<InlineMath math="B" /> は対称で、<InlineMath math="H_0^1(\Omega)" /> 上で有界かつ強圧的とし、<InlineMath math="\{w_k\}" />、<InlineMath math="\lambda_k" /> は Theorem 2.5-1 の固有関数と固有値です。<InlineMath math="u \in L^2" /> に対し、<InlineMath math="u_k = (u, w_k)" /> とおきます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成作用素</h2>

            <p className="leading-relaxed">まず、<InlineMath math="L" /> にディリクレ境界条件を課した、<InlineMath math="L^2" /> 上の作用素 <InlineMath math="A" /> を定めます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (ディリクレ境界条件の作用素)">
                <p><InlineMath math="u \in H_0^1(\Omega)" /> に対し、ある <InlineMath math="f \in L^2(\Omega)" /> が存在して、すべての <InlineMath math="v \in H_0^1(\Omega)" /> について、次が成り立つとき、<InlineMath math="u \in D(A)" /> とし、<InlineMath math="Au = f" /> と定める。</p>
                <BlockMath math="B[u, v] = (f, v)" />
                <p>こうして定まる <InlineMath math="A: D(A) \subset L^2 \to L^2" /> を、<b>ディリクレ境界条件の作用素</b>という。<InlineMath math="D(A)" /> を <InlineMath math="A" /> の定義域という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (区間での定義域)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="\displaystyle B[u, v] = \displaystyle \int_0^1u'v'dx" /> とする。<InlineMath math="u \in D(A)" /> で <InlineMath math="Au = f" /> ならば、<InlineMath math="v \in C_c^\infty(0, 1)" /> について <InlineMath math="\displaystyle \int_0^1u'v'dx = \int_0^1fv\,dx" /> なので、<InlineMath math="u'" /> の弱導関数は <InlineMath math="-f \in L^2" /> である。よって <InlineMath math="u \in H^2(0, 1)" /> で、<InlineMath math="Au = -u''" /> となる。逆に、<InlineMath math="u \in H^2 \cap H_0^1" /> なら、部分積分により <InlineMath math="u \in D(A)" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="D(A) = H^2(0, 1) \cap H_0^1(0, 1), \qquad Au = -u''" />
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="A" /> は、固有関数の基底で、対角化されます。</p>

            <ContentBox type="proposition" title={<span>Proposition 3.3-1 (作用素 <InlineMath math="A" /> の対角化)</span>}>
                <p>次が成り立つ。</p>
                <BlockMath math="D(A) = \Bigl\{u \in L^2 : \sum_{k=1}^\infty\lambda_k^2u_k^2 < \infty\Bigr\}, \qquad Au = \sum_{k=1}^\infty\lambda_ku_kw_k" />
                <p>特に、<InlineMath math="A" /> は自己共役で、<InlineMath math="(Au, u) \ge \lambda_1\|u\|^2" /> を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。<InlineMath math="Au = f" /> の両辺と固有関数 <InlineMath math="w_k" /> の内積を取ると、<InlineMath math="B" /> の対称性から、<InlineMath math="(f, w_k) = \lambda_ku_k" /> が得られます。これが、<InlineMath math="A" /> を、固有関数の係数の言葉で書き直す鍵になります。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in D(A)" />、<InlineMath math="Au = f" /> とする。<InlineMath math="v = w_k" /> とおくと、<InlineMath math="B" /> の対称性と固有関数の定義から、<InlineMath math="(f, w_k) = B[u, w_k] = B[w_k, u] = \lambda_k(w_k, u) = \lambda_ku_k" /> となる。よって、<InlineMath math="\displaystyle \sum_k\lambda_k^2u_k^2 = \sum_kf_k^2 = \|f\|^2 < \infty" /> で、<InlineMath math="\displaystyle Au = \sum_k\lambda_ku_kw_k" /> である。</p>
                <p>逆に、<InlineMath math="\displaystyle \sum_k\lambda_k^2u_k^2 < \infty" /> とする。<InlineMath math="\lambda_k \ge \lambda_1 > 0" /> なので、<InlineMath math="\displaystyle \sum_k\lambda_ku_k^2 < \infty" /> でもある。<InlineMath math="\{w_k/\sqrt{\lambda_k}\}" /> は <InlineMath math="H_0^1" /> の、<InlineMath math="B" /> に関する正規直交基底（Theorem 2.5-1）なので、級数 <InlineMath math="\sum u_kw_k" /> は <InlineMath math="H_0^1" /> で収束し、<InlineMath math="u \in H_0^1" /> である。<InlineMath math="f = \sum\lambda_ku_kw_k \in L^2" /> とおくと、<InlineMath math="v \in H_0^1" /> について、<InlineMath math="\displaystyle B[u, v] = \sum_k\lambda_ku_kv_k = (f, v)" /> となる。よって <InlineMath math="u \in D(A)" /> である。<InlineMath math="A" /> は、正規直交基底 <InlineMath math="\{w_k\}" /> で、実数 <InlineMath math="\lambda_k" /> をかける対角作用素なので、自己共役で、<InlineMath math="(Au, u) = \sum\lambda_ku_k^2 \ge \lambda_1\|u\|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解半群</h2>

            <p className="leading-relaxed">対角化を使って、<InlineMath math="e^{-tA}" /> を定義します。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (熱半群)">
                <p><InlineMath math="t \ge 0" /> と <InlineMath math="g \in L^2" /> に対し、次で定まる作用素 <InlineMath math="S(t): L^2 \to L^2" /> を、<b>熱半群</b>（解半群）という。</p>
                <BlockMath math="S(t)g = \sum_{k=1}^\infty e^{-\lambda_kt}g_kw_k" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (固有関数への作用)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" /> では、<InlineMath math="S(t)\bigl(\sqrt{2}\sin k\pi x\bigr) = e^{-k^2\pi^2t}\sqrt{2}\sin k\pi x" /> である。つまり、固有関数は、<InlineMath math="S(t)" /> で形を変えず、固有値で決まる速さで、縮むだけである。たとえば <InlineMath math="g = \sin\pi x + \sin 3\pi x" /> なら、<InlineMath math="S(t)g = e^{-\pi^2t}\sin\pi x + e^{-9\pi^2t}\sin 3\pi x" /> で、<InlineMath math="t = 0.1" /> では、第 2 項は、第 1 項の <InlineMath math="e^{-8\pi^2 \cdot 0.1} \approx 3.7 \times 10^{-4}" /> 倍の大きさしかなく、ほとんど <InlineMath math="\sin\pi x" /> の形になる。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="S(t)" /> の基本的な性質を、まとめます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (熱半群の性質)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="S(0) = I" />、<InlineMath math="S(t + s) = S(t)S(s)" />（<InlineMath math="t, s \ge 0" />）。</p>
                <p>(2) <InlineMath math="\|S(t)\| \le e^{-\lambda_1t}" />。</p>
                <p>(3) 各 <InlineMath math="g \in L^2" /> について、<InlineMath math="t \mapsto S(t)g" /> は、<InlineMath math="[0, \infty)" /> から <InlineMath math="L^2" /> への連続写像である。</p>
                <p>(4) <InlineMath math="g \in L^2" />、<InlineMath math="t > 0" /> ならば、<InlineMath math="S(t)g \in D(A)" /> で、<InlineMath math="\dfrac{d}{dt}S(t)g = -AS(t)g" /> が成り立つ。さらに、次の評価が成り立つ。</p>
                <BlockMath math="\|AS(t)g\|_{L^2} \le \frac{1}{et}\|g\|_{L^2}" />
            </ContentBox>

            <p className="leading-relaxed">証明は、固有関数の係数についての、指数関数の計算に帰着します。たとえば、半群性は <InlineMath math="e^{-\lambda_k(t+s)} = e^{-\lambda_kt}e^{-\lambda_ks}" /> から、減衰の評価は <InlineMath math="\lambda_k \ge \lambda_1" /> から従います。</p>

            <ContentBox type="proof" title="Proof">
                <p>(1) は、<InlineMath math="e^{-\lambda_k(t+s)} = e^{-\lambda_kt}e^{-\lambda_ks}" /> から従う。(2) は、<InlineMath math="\|S(t)g\|^2 = \sum e^{-2\lambda_kt}g_k^2 \le e^{-2\lambda_1t}\|g\|^2" /> である。</p>
                <p>(3) <InlineMath math="t_0 \ge 0" /> とする。<InlineMath math="\displaystyle \|S(t)g - S(t_0)g\|^2 = \sum_k(e^{-\lambda_kt} - e^{-\lambda_kt_0})^2g_k^2" /> で、各項は <InlineMath math="0" /> に収束し、<InlineMath math="4g_k^2" /> 以下で押さえられる。<InlineMath math="\sum g_k^2 < \infty" /> なので、項別の極限（優収束定理）により、<InlineMath math="t \to t_0" /> で <InlineMath math="0" /> に収束する。</p>
                <p>(4) <InlineMath math="\displaystyle \sup_{\lambda > 0}\lambda e^{-\lambda t} = \dfrac{1}{et}" />（<InlineMath math="\lambda = 1/t" /> で最大）なので、<InlineMath math="\displaystyle \sum_k\lambda_k^2e^{-2\lambda_kt}g_k^2 \le \dfrac{1}{(et)^2}\sum g_k^2" /> である。よって <InlineMath math="S(t)g \in D(A)" />（Proposition 3.3-1）で、評価が成り立つ。微分については、<InlineMath math="\dfrac{e^{-\lambda_k(t+h)} - e^{-\lambda_kt}}{h} + \lambda_ke^{-\lambda_kt}" /> が、<InlineMath math="|h| \le t/2" /> で、<InlineMath math="\lambda_ke^{-\lambda_kt/2}" /> の定数倍以下で押さえられ、項別の極限により、<InlineMath math="\frac{d}{dt}S(t)g = -\sum\lambda_ke^{-\lambda_kt}g_kw_k = -AS(t)g" /> が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(4) は、熱方程式の<b>平滑化作用</b>を表します。初期値 <InlineMath math="g" /> が <InlineMath math="L^2" /> の元にすぎなくても、<InlineMath math="t > 0" /> では、解は <InlineMath math="D(A)" /> に入ります。同様に、<InlineMath math="A^k" /> を何度かけても有限なので、解は、空間変数について、無限回微分可能になります。</p>

            <ContentBox type="example" title="Example 3.3-3 (不連続な初期値の平滑化)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="g = 1" /> とする。<InlineMath math="g \in L^2" /> だが、境界条件 <InlineMath math="g(0) = g(1) = 0" /> を満たさない。<InlineMath math="\displaystyle g_k = \sqrt{2}\displaystyle \int_0^1\sin k\pi x\,dx = \dfrac{\sqrt{2}(1 - (-1)^k)}{k\pi}" /> なので、次が成り立つ。</p>
                <BlockMath math="S(t)g = \sum_{k\text{ は奇数}}\frac{4}{k\pi}\,e^{-k^2\pi^2t}\sin k\pi x" />
                <p><InlineMath math="t > 0" /> では、<InlineMath math="e^{-k^2\pi^2t}" /> が、<InlineMath math="k" /> のどんな冪よりも速く <InlineMath math="0" /> になるので、この級数は何回でも項別に微分でき、<InlineMath math="S(t)g" /> は無限回微分可能な関数になる。一方、<InlineMath math="t \to 0" /> では、<InlineMath math="\|AS(t)g\| = \|(S(t)g)''\| \to \infty" /> で、その増大は、Theorem 3.3-1 の評価 <InlineMath math="1/(et)" /> の範囲に収まる（実際の大きさは、<InlineMath math="t^{-3/4}" /> の程度である）。</p>
            </ContentBox>

            <p className="leading-relaxed">解半群と、前の節までの弱解は、一致します。右辺があるときは、次のように表されます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (デュアメルの公式)">
                <p><InlineMath math="f \in L^2(0, T; L^2)" />、<InlineMath math="g \in L^2" /> のとき、初期値問題 <InlineMath math="\partial_tu + Lu = f" />、<InlineMath math="u(0) = g" /> の弱解は、次の式で与えられる。</p>
                <BlockMath math="u(t) = S(t)g + \int_0^tS(t - s)f(s)\,ds" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> を弱解とする。弱解の方程式で <InlineMath math="v = w_k" /> とすると、<InlineMath math="\dfrac{d}{dt}(u(t), w_k) + \lambda_k(u(t), w_k) = f_k(t)" /> で、<InlineMath math="(u(0), w_k) = g_k" /> である。これは Proposition 3.1-1 と同じ常微分方程式なので、解は一意的で、<InlineMath math="\displaystyle (u(t), w_k) = e^{-\lambda_kt}g_k + \int_0^te^{-\lambda_k(t-s)}f_k(s)\,ds" /> である。<InlineMath math="\{w_k\}" /> は基底なので、<InlineMath math="u(t)" /> の展開係数がすべて決まり、右辺は、<InlineMath math="\displaystyle S(t)g + \int_0^tS(t - s)f(s)\,ds" /> の展開係数に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">熱半群の性質を、時間の向きという観点から、見直します。</p>

            <ContentBox type="remark" title="逆向きの時間と不適切性">
                <p>熱半群 <InlineMath math="S(t)" /> は、<InlineMath math="t" /> が増える向きにしか使えません。<InlineMath math="S(t)" /> の係数 <InlineMath math="e^{-\lambda_kt}" /> は、高い固有値ほど速く小さくなります。たとえば、<InlineMath math="\|w_k\| = 1" /> ですが、<InlineMath math="\|S(t)w_k\| = e^{-\lambda_kt} \to 0" />（<InlineMath math="k \to \infty" />）なので、<InlineMath math="S(t)" /> の逆写像は、有界ではありません。<InlineMath math="S(t)g" /> から <InlineMath math="g" /> を復元するには、<InlineMath math="e^{\lambda_kt}" /> をかける必要があり、<InlineMath math="S(t)g" /> に含まれる高い振動数の成分の、わずかな誤差が、限りなく拡大されます。これは、熱方程式を過去に向かって解く問題が、データのわずかな誤差で解が大きく変わる、<b>不適切</b>（ill-posed）な問題であることを表します。</p>
                <p>熱半群は、ヒレ＝吉田の定理（4-1 関数解析 の Theorem 12.2-1）の枠組みでも説明できます。<InlineMath math="-A" /> は、縮小半群 <InlineMath math="S(t)" /> の生成作用素です。固有関数展開という具体的な方法は、<InlineMath math="A" /> の定義域をはっきり書ける点で、この定理を使うよりも具体的です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、熱方程式の解を、半群 <InlineMath math="S(t)" /> で表しました。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ディリクレ境界条件の作用素 <InlineMath math="A" /> は、固有関数の基底で対角化され、自己共役で、<InlineMath math="A \ge \lambda_1" /> である（Proposition 3.3-1）。</li>
                    <li>熱半群 <InlineMath math="S(t)g = \sum e^{-\lambda_kt}g_kw_k" /> は、半群の性質と、<InlineMath math="\|S(t)\| \le e^{-\lambda_1t}" /> を満たし、<InlineMath math="t > 0" /> で解を <InlineMath math="D(A)" /> に押し込む（Theorem 3.3-1）。</li>
                    <li>弱解は、デュアメルの公式 <InlineMath math="\displaystyle u(t) = S(t)g + \int_0^tS(t - s)f(s)\,ds" /> で与えられる（Theorem 3.3-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
