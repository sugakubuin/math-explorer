import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParabolicRegularity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">楕円型方程式では、右辺がなめらかなら、解もなめらかになりました（§2.3）。放物型方程式では、さらに強いことが成り立ちます。初期値が <InlineMath math="L^2" /> の元にすぎなくても、<InlineMath math="t > 0" /> の解は、空間についても時間についても、無限回微分可能です。熱が、時間とともに、でこぼこをならしていくためです。この節では、この平滑化作用を、前の節までの道具で定量的に示します。</p>

            <p className="leading-relaxed">設定は、§3.3 と同じです。<InlineMath math="A" /> はディリクレ境界条件の作用素で、<InlineMath math="\{w_k\}" />、<InlineMath math="\lambda_k" /> は固有関数と固有値です。<InlineMath math="u_k = (u, w_k)" /> と書き、<InlineMath math="A" /> の冪を、<InlineMath math="A^\alpha u = \sum\lambda_k^\alpha u_kw_k" />（<InlineMath math="\alpha \ge 0" />）で定めます。<InlineMath math="D(A^\alpha)" /> は、この級数が <InlineMath math="L^2" /> に入る <InlineMath math="u" /> の全体で、<InlineMath math="D(A^{1/2}) = H_0^1" /> です（Theorem 2.5-1 の <InlineMath math="B" /> についての正規直交基底による）。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平滑化の評価</h2>

            <ContentBox type="theorem" title="Theorem 3.5-1 (熱半群の平滑化評価)">
                <p><InlineMath math="\alpha \ge 0" /> とする。<InlineMath math="t > 0" /> ならば、<InlineMath math="S(t)" /> は <InlineMath math="L^2" /> を <InlineMath math="D(A^\alpha)" /> に写し、次が成り立つ。</p>
                <BlockMath math="\|A^\alpha S(t)g\|_{L^2} \le \Bigl(\frac{\alpha}{et}\Bigr)^\alpha\|g\|_{L^2}" />
                <p>ただし、<InlineMath math="\alpha = 0" /> のときは右辺の係数を <InlineMath math="1" /> とする。さらに、<InlineMath math="k = 0, 1, 2, \dots" /> について、<InlineMath math="\dfrac{d^k}{dt^k}S(t)g = (-A)^kS(t)g" /> で、<InlineMath math="t \mapsto S(t)g" /> は <InlineMath math="(0, \infty)" /> から <InlineMath math="L^2" /> への <InlineMath math="C^\infty" /> 級の写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \sup_{\lambda > 0}\lambda^\alpha e^{-\lambda t}" /> は、<InlineMath math="\lambda = \alpha/t" /> でとられ、その値は <InlineMath math="(\alpha/(et))^\alpha" /> である。よって、<InlineMath math="\displaystyle \|A^\alpha S(t)g\|^2 = \sum_k\lambda_k^{2\alpha}e^{-2\lambda_kt}g_k^2 \le (\alpha/(et))^{2\alpha}\|g\|^2" /> を得る。時間微分は、Theorem 3.3-1 の (4) の証明と同様に、項別の微分で、<InlineMath math="\lambda_k^ke^{-\lambda_kt}" /> を <InlineMath math="\lambda_k^ke^{-\lambda_kt/2}" /> の定数倍で押さえて、<InlineMath math="k" /> 階まで示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">初期値が境界条件を満たさない例で、<InlineMath math="t = 0" /> の近くでの様子を確かめます。</p>

            <ContentBox type="example" title="Example 3.5-1 (不連続な初期値での勾配の発散)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="g = 1" /> とする。<InlineMath math="\displaystyle S(t)g = \displaystyle \sum_{k\text{ は奇数}}\dfrac{4}{k\pi}e^{-k^2\pi^2t}\sin k\pi x" />（Example 3.3-3）なので、次が成り立つ。</p>
                <BlockMath math="\|\partial_xS(t)g\|_{L^2}^2 = 8\sum_{k\text{ は奇数}}e^{-2k^2\pi^2t}" />
                <p>この右辺は、<InlineMath math="t \to 0" /> で、<InlineMath math="\sqrt{2/(\pi t)}" /> に近い値になる。たとえば <InlineMath math="t = 0.01" /> では、右辺は <InlineMath math="7.979" /> で、<InlineMath math="\sqrt{2/(0.01\pi)} = 7.979" /> とほぼ一致する。Theorem 3.5-1 の <InlineMath math="\alpha = 1/2" /> の評価 <InlineMath math="\|A^{1/2}S(t)g\|^2 \le \dfrac{1}{2et}\|g\|^2" /> は、<InlineMath math="t = 0.01" /> で <InlineMath math="18.4" /> 以下を与え、確かに成り立っている。<InlineMath math="\|\partial_xS(t)g\|^2" /> は、<InlineMath math="t^{-1/2}" /> の程度で発散するが、<InlineMath math="t^{-1/2}" /> は <InlineMath math="(0, T)" /> で可積分なので、時間積分は有限で、<InlineMath math="u \in L^2(0, T; H_0^1)" /> とは矛盾しない。</p>
            </ContentBox>

            <p className="leading-relaxed">初期値が <InlineMath math="H_0^1" /> に入っていれば、勾配は、<InlineMath math="t = 0" /> の近くでも有界に保たれ、さらに、時間微分が <InlineMath math="L^2" /> の関数になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギー法による正則性</h2>

            <ContentBox type="theorem" title={<span>Theorem 3.5-2 (放物型方程式の <InlineMath math="H^1" /> 正則性)</span>}>
                <p><InlineMath math="g \in H_0^1(\Omega)" />、<InlineMath math="f \in L^2(0, T; L^2)" /> とする。このとき、弱解は、次を満たす。</p>
                <BlockMath math="u \in L^\infty(0, T; H_0^1) \cap L^2(0, T; D(A)), \qquad u' \in L^2(0, T; L^2)" />
                <p>さらに、次が成り立つ（<InlineMath math="C = 6" /> でよい）。</p>
                <BlockMath math="\begin{aligned}&\sup_{0 \le t \le T}B[u(t), u(t)] + \int_0^T\|u'\|^2dt + \int_0^T\|Au\|^2dt \\ &\quad \le C\Bigl(B[g, g] + \int_0^T\|f\|^2dt\Bigr)\end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ガレルキン近似 <InlineMath math="u_m" />（Proposition 3.1-1）の方程式の、第 <InlineMath math="k" /> 式に <InlineMath math="c_k'(t)" /> をかけて足すと、<InlineMath math="\|u_m'\|^2 + B[u_m, u_m'] = (f, u_m')" /> である。<InlineMath math="B" /> の対称性から、<InlineMath math="B[u_m, u_m'] = \dfrac{1}{2}\dfrac{d}{dt}B[u_m, u_m]" /> で、<InlineMath math="(f, u_m') \le \dfrac{1}{2}\|f\|^2 + \dfrac{1}{2}\|u_m'\|^2" /> なので、次を得る。</p>
                <BlockMath math="\|u_m'\|^2 + \frac{d}{dt}B[u_m, u_m] \le \|f\|^2" />
                <p><InlineMath math="0" /> から <InlineMath math="t" /> まで積分し、<InlineMath math="B[u_m(0), u_m(0)] \le B[g, g]" />（<InlineMath math="u_m(0)" /> は <InlineMath math="g" /> の <InlineMath math="B" /> に関する直交射影）を使うと、<InlineMath math="\displaystyle \sup_tB[u_m, u_m] + \int\|u_m'\|^2 \le B[g, g] + \int\|f\|^2" /> である。また、<InlineMath math="u_m" /> の方程式から、<InlineMath math="Au_m = P_mf - u_m'" /> なので、<InlineMath math="\|Au_m\| \le \|f\| + \|u_m'\|" /> である。</p>
                <p>以上の評価は、<InlineMath math="m" /> によらない。Theorem 3.1-1 の証明と同様に、弱収束する部分列をとると、極限は弱解 <InlineMath math="u" /> で、評価は（弱下半連続性により）極限でも成り立つ。弱解の方程式は、<InlineMath math="B[u, v] = (f - u', v)" /> と書けるので、<InlineMath math="u(t) \in D(A)" /> で、<InlineMath math="Au = f - u'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">評価の右辺が、どのように現れるかを、具体的な初期値で確かめます。</p>

            <ContentBox type="example" title="Example 3.5-2 (放物線の初期値でのエネルギーの散逸)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="f = 0" />、<InlineMath math="g = x(1 - x) \in H_0^1" /> とする。固有関数展開から、<InlineMath math="u' = -Au = -\sum\lambda_kg_ke^{-\lambda_kt}w_k" /> なので、全時間での積分は、次のようになる。</p>
                <BlockMath math="\begin{aligned}\int_0^\infty\|u'\|^2dt &= \sum_k\lambda_k^2g_k^2\int_0^\infty e^{-2\lambda_kt}dt \\ &= \frac{1}{2}\sum_k\lambda_kg_k^2 = \frac{1}{2}B[g, g]\end{aligned}" />
                <p><InlineMath math="\displaystyle B[g, g] = \displaystyle \int_0^1(1 - 2x)^2dx = \dfrac{1}{3}" /> なので、<InlineMath math="\displaystyle \int_0^\infty\|u'\|^2dt = \dfrac{1}{6}" /> である。これは、Theorem 3.5-2 の証明で現れる関係式 <InlineMath math="\displaystyle \int_0^T\|u'\|^2dt = \dfrac{1}{2}\bigl(B[g, g] - B[u(T), u(T)]\bigr)" />（<InlineMath math="f = 0" />）で、<InlineMath math="T \to \infty" /> とした場合にあたる。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、解の、空間・時間についての無限回の微分可能性を述べます。</p>

            <p className="leading-relaxed">解の無限回の微分可能性を、述べます。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.5-3 (内部での <InlineMath math="C^\infty" /> 正則性)</span>}>
                <p><InlineMath math="L = -\Delta" /> とし、<InlineMath math="f = 0" />、<InlineMath math="g \in L^2(\Omega)" /> とする。このとき、弱解 <InlineMath math="u" /> は、<InlineMath math="\Omega \times (0, \infty)" /> で <InlineMath math="C^\infty" /> 級で、<InlineMath math="\partial_tu = \Delta u" /> を、古典的な意味で満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）Theorem 3.5-1 により、<InlineMath math="t > 0" /> では、<InlineMath math="u(t) \in D(A^k)" />（すべての <InlineMath math="k" />）である。<InlineMath math="u(t) \in D(A^k)" /> ならば、<InlineMath math="A^ju \in L^2" />（<InlineMath math="j \le k" />）で、各 <InlineMath math="j" /> について、<InlineMath math="u" /> は <InlineMath math="-\Delta(A^{j-1}u) = A^ju" /> を超関数の意味で満たす。内部での高階の正則性（Theorem 2.3-2）を繰り返し使うと、<InlineMath math="u(t) \in H_{\mathrm{loc}}^{2k}(\Omega)" /> で、そのノルムは、<InlineMath math="\displaystyle \sum_{j \le k}\|A^ju\|" /> で（局所的に）押さえられる。したがって、Theorem 3.5-1 により、<InlineMath math="t \mapsto u(t)" /> は、<InlineMath math="(0, \infty)" /> から <InlineMath math="H_{\mathrm{loc}}^{2k}" /> への <InlineMath math="C^\infty" /> 級の写像である。<InlineMath math="k" /> は任意なので、ソボレフの埋め込み（Theorem 1.4-3）により、<InlineMath math="u" /> は、<InlineMath math="x" /> と <InlineMath math="t" /> について、同時に <InlineMath math="C^\infty" /> 級である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の結果が、方程式の型について何を示すのかを、整理します。</p>

            <ContentBox type="remark" title="放物型方程式の正則性と他の型との比較">
                <p>Theorem 3.5-1 の評価 <InlineMath math="\|A^kS(t)\| \le (k/(et))^k" /> は、<InlineMath math="k!" /> との比較から、<InlineMath math="t \mapsto S(t)g" /> が、実解析的であることまで導きます。熱方程式の解は、<InlineMath math="t > 0" /> で、時間について実解析的なのです。一方、初期値の滑らかさは、まったく要りません。この点が、次の章の波動方程式と、決定的に異なります。波動方程式では、初期値の特異性が、特性曲線に沿って、いつまでも残ります。</p>
                <p>ただし、Theorem 3.5-2 のように、<InlineMath math="t = 0" /> まで込めた正則性には、初期値の仮定が必要です。<InlineMath math="g \in D(A)" /> のような、境界条件との整合性（<b>適合条件</b>）がないと、<InlineMath math="t = 0" /> の近くで、解の微分が発散します（Example 3.5-1）。境界を含む領域での高次の正則性を示すには、境界での楕円型正則性（Theorem 2.3-3）が必要で、そのためには、境界の滑らかさが要ります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、熱方程式の解が、初期値より滑らかになることを、半群の評価とエネルギー法の 2 通りで示しました。次の第 4 章では、これと対照的な性質をもつ波動方程式を扱います。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>熱半群は、<InlineMath math="\|A^\alpha S(t)\| \le (\alpha/(et))^\alpha" /> という平滑化評価を満たし、<InlineMath math="t > 0" /> で <InlineMath math="D(A^\alpha)" /> に値をとる（Theorem 3.5-1）。</li>
                    <li><InlineMath math="g \in H_0^1" /> ならば、<InlineMath math="u \in L^\infty(H_0^1) \cap L^2(D(A))" />、<InlineMath math="u' \in L^2(L^2)" /> で、評価は、<InlineMath math="B[g, g]" /> と <InlineMath math="\|f\|" /> で決まる（Theorem 3.5-2）。</li>
                    <li><InlineMath math="f = 0" /> のとき、解は、<InlineMath math="t > 0" /> で、空間と時間について <InlineMath math="C^\infty" /> 級である（Theorem 3.5-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
