import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EulerLagrangeDerivation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、最小元の存在を示しました。この節では、最小元が、どんな方程式を満たすかを調べます。関数の極小点では、微分が <InlineMath math="0" /> になります。汎関数の最小元では、任意の方向への微分が <InlineMath math="0" /> になり、これが偏微分方程式の弱形式を与えます。3-6 変分法 の Theorem 8.2-1 は、<InlineMath math="C^2" /> 級の最小元について、同じ方程式を導きました。ここでは、最小元が <InlineMath math="C^2" /> 級であることを仮定せず、<InlineMath math="W_0^{1,p}" /> の元として、直接、弱形式を導きます。</p>

            <p className="leading-relaxed">設定は、§5.3 と同じです。<InlineMath math="\Omega" /> は有界な開集合、<InlineMath math="1 < p < \infty" /> とし、<InlineMath math="f \in L^{p'}(\Omega)" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="p" /> ラプラス方程式の弱形式</h2>

            <ContentBox type="definition" title={<span>Definition 5.4-1 (<InlineMath math="p" /> ラプラス方程式の弱解)</span>}>
                <p><InlineMath math="u \in W_0^{1,p}(\Omega)" /> が、方程式 <InlineMath math="-\operatorname{div}(|\nabla u|^{p-2}\nabla u) = f" /> の<b>弱解</b>であるとは、すべての <InlineMath math="v \in W_0^{1,p}(\Omega)" /> について、次が成り立つことをいう。</p>
                <BlockMath math="\int_\Omega|\nabla u|^{p-2}\nabla u \cdot \nabla v\,dx = \int_\Omega fv\,dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (弱解の確認)">
                <p>(1) <InlineMath math="p = 2" /> では、<InlineMath math="\displaystyle \int\nabla u \cdot \nabla v = \int fv" /> で、第 2 章の弱形式と一致する。</p>
                <p>(2) <InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 4" />、<InlineMath math="f = 1" /> のとき、Example 5.3-2 の <InlineMath math="u_*" /> は、<InlineMath math="u_*' = \operatorname{sgn}(\tfrac{1}{2} - x)\,|\tfrac{1}{2} - x|^{1/3}" /> なので、<InlineMath math="u_*'^3 = \dfrac{1}{2} - x" /> である。<InlineMath math="v \in W_0^{1,4}(0, 1)" /> に対し、部分積分すると、<InlineMath math="\displaystyle \int_0^1u_*'^3v'\,dx = \Bigl[\bigl(\tfrac{1}{2} - x\bigr)v\Bigr]_0^1 + \int_0^1v\,dx = \int_0^1v\,dx" /> で、これは確かに弱形式を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">最小元が、弱解であること、そして、逆も成り立つことを示します。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (最小元と弱解の同値性)">
                <p><InlineMath math="u \in W_0^{1,p}(\Omega)" /> について、次の 2 つは同値である。</p>
                <p>(1) <InlineMath math="u" /> は、<InlineMath math="\displaystyle I[u] = \displaystyle \int_\Omega\Bigl(\frac{1}{p}|\nabla u|^p - fu\Bigr)dx" /> の、<InlineMath math="W_0^{1,p}" /> での最小元である。</p>
                <p>(2) <InlineMath math="u" /> は、<InlineMath math="p" /> ラプラス方程式 <InlineMath math="-\operatorname{div}(|\nabla u|^{p-2}\nabla u) = f" /> の弱解である。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。最小元 <InlineMath math="u" /> に、方向 <InlineMath math="v" /> の変分 <InlineMath math="u + \varepsilon v" /> を加え、<InlineMath math="\varphi(\varepsilon) = I[u + \varepsilon v]" /> が <InlineMath math="\varepsilon = 0" /> で最小になることを使います。<InlineMath math="\varepsilon" /> で微分する操作が、積分記号の下で許されることを、被積分関数の評価で確かめるのが、証明の中心です。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v \in W_0^{1,p}" /> を固定し、<InlineMath math="\varphi(\varepsilon) = I[u + \varepsilon v]" /> とおく。<InlineMath math="\varphi" /> は、<InlineMath math="\varepsilon" /> について凸である。<InlineMath math="|\varepsilon| \le 1" /> のとき、被積分関数の <InlineMath math="\varepsilon" /> による微分は、<InlineMath math="|\nabla u + \varepsilon\nabla v|^{p-2}(\nabla u + \varepsilon\nabla v) \cdot \nabla v - fv" /> で、その絶対値は、<InlineMath math="(|\nabla u| + |\nabla v|)^{p-1}|\nabla v| + |f||v|" /> 以下である。この関数は、ヘルダーの不等式（指数 <InlineMath math="p'" /> と <InlineMath math="p" />）により、可積分である。したがって、優収束定理により、微分と積分が交換でき、次を得る。</p>
                <BlockMath math="\varphi'(0) = \int_\Omega|\nabla u|^{p-2}\nabla u \cdot \nabla v\,dx - \int_\Omega fv\,dx" />
                <p>(1) ならば、<InlineMath math="\varphi" /> は <InlineMath math="\varepsilon = 0" /> で最小値をとるので、<InlineMath math="\varphi'(0) = 0" /> で、(2) を得る。逆に、(2) ならば、すべての <InlineMath math="v" /> について <InlineMath math="\varphi'(0) = 0" /> である。<InlineMath math="\varphi" /> は凸なので、<InlineMath math="\varphi(1) \ge \varphi(0) + \varphi'(0) = \varphi(0)" /> で、つまり <InlineMath math="I[u + v] \ge I[u]" /> である。<InlineMath math="v" /> は任意なので、<InlineMath math="u" /> は最小元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果と Theorem 5.3-2 から、非線形な方程式の弱解の、存在と一意性が従います。</p>

            <ContentBox type="corollary" title={<span>Corollary 5.4-1 (<InlineMath math="p" /> ラプラス方程式の可解性)</span>}>
                <p><InlineMath math="f \in L^{p'}(\Omega)" /> とする。このとき、<InlineMath math="p" /> ラプラス方程式 <InlineMath math="-\operatorname{div}(|\nabla u|^{p-2}\nabla u) = f" /> の弱解 <InlineMath math="u \in W_0^{1,p}" /> が、ただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.3-2 により、<InlineMath math="I" /> の最小元がただ一つ存在し、Theorem 5.4-1 により、それは、弱解である。弱解は、Theorem 5.4-1 の逆から、最小元でもあるので、弱解の一意性は、最小元の一意性による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の汎関数</h2>

            <p className="leading-relaxed">一般の <InlineMath math="F(x, s, \xi)" /> についても、同じ方法で、弱い形のオイラー＝ラグランジュ方程式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (一般のオイラー＝ラグランジュ方程式)">
                <p><InlineMath math="F = F(x, s, \xi)" /> は、<InlineMath math="(s, \xi)" /> について <InlineMath math="C^1" /> 級で、ある定数 <InlineMath math="C" /> について、次を満たすとする。</p>
                <BlockMath math="\begin{aligned}|F| &\le C(1 + |s|^p + |\xi|^p), \\ |F_s| + |F_\xi| &\le C(1 + |s|^{p-1} + |\xi|^{p-1})\end{aligned}" />
                <p><InlineMath math="u" /> が、<InlineMath math="I[u] = \int F(x, u, \nabla u)\,dx" /> の、<InlineMath math="W_0^{1,p}" /> での最小元ならば、すべての <InlineMath math="v \in W_0^{1,p}" /> について、次が成り立つ。</p>
                <BlockMath math="\int_\Omega\bigl(F_s(x, u, \nabla u)\,v + F_\xi(x, u, \nabla u) \cdot \nabla v\bigr)\,dx = 0" />
            </ContentBox>

            <p className="leading-relaxed">証明は、Theorem 5.4-1 と同じ形です。成長条件と平均値の定理から、微分と積分の順序を入れ替えて、<InlineMath math="\varphi'(0) = 0" /> が弱形式に当たることを示します。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi(\varepsilon) = I[u + \varepsilon v]" /> とおく。平均値の定理により、<InlineMath math="|\varepsilon| \le 1" /> で、<InlineMath math="\dfrac{F(x, u + \varepsilon v, \nabla u + \varepsilon\nabla v) - F(x, u, \nabla u)}{\varepsilon}" /> は、ある <InlineMath math="\theta \in (0, 1)" /> について、<InlineMath math="F_s(\cdot)v + F_\xi(\cdot) \cdot \nabla v" />（<InlineMath math="\cdot" /> は <InlineMath math="(x, u + \theta\varepsilon v, \nabla u + \theta\varepsilon\nabla v)" />）に等しい。成長条件から、この絶対値は、<InlineMath math="C(1 + |u|^{p-1} + |v|^{p-1} + |\nabla u|^{p-1} + |\nabla v|^{p-1})(|v| + |\nabla v|)" /> 以下で、ヘルダーの不等式により可積分である。優収束定理により、<InlineMath math="\varphi'(0)" /> は、示すべき積分に等しい。<InlineMath math="\varphi" /> は <InlineMath math="\varepsilon = 0" /> で最小なので、<InlineMath math="\varphi'(0) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">反応項をもつ汎関数で、方程式と最小値を、具体的に確かめます。</p>

            <ContentBox type="example" title="Example 5.4-2 (反応項をもつ 1 次元の問題)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 2" />、<InlineMath math="F = \dfrac{1}{2}\xi^2 + \dfrac{1}{2}s^2 - s" /> とする。<InlineMath math="F_s = s - 1" />、<InlineMath math="F_\xi = \xi" /> なので、Theorem 5.4-2 の方程式は、<InlineMath math="\displaystyle \int_0^1(u'v' + (u - 1)v)\,dx = 0" />、つまり、<InlineMath math="-u'' + u = 1" />（<InlineMath math="u(0) = u(1) = 0" />）の弱形式である。解は、<InlineMath math="u(x) = 1 - \dfrac{\cosh(x - 1/2)}{\cosh(1/2)}" /> である。<InlineMath math="v = u" /> とすると、<InlineMath math="\int(u'^2 + u^2) = \int u" /> なので、最小値は <InlineMath math="I[u] = \dfrac{1}{2}\int(u'^2 + u^2) - \int u = -\dfrac{1}{2}\int u" /> である。<InlineMath math="\displaystyle \int_0^1u\,dx = 1 - 2\tanh\dfrac{1}{2} \approx 0.0758" /> なので、<InlineMath math="I[u] \approx -0.0379" /> となる。反応項 <InlineMath math="\frac{1}{2}s^2" /> のために、反応のない場合の最小値 <InlineMath math="-\dfrac{1}{24} \approx -0.0417" /> より、少し大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の結果から、方程式と最小元の関係を、整理します。</p>

            <ContentBox type="remark" title="正則性と必要条件・十分条件">
                <p>Theorem 5.4-2 の方程式は、最小元であるための必要条件です。<InlineMath math="F" /> が <InlineMath math="(s, \xi)" /> について凸であれば、Theorem 5.4-1 の後半と同様に、十分条件にもなります。<InlineMath math="F" /> が凸でないと、弱解は、最小元でなく、鞍点や極大点でもありえます。次の節では、そのような臨界点を、山岳定理で見つけます。</p>
                <p>弱解は、<InlineMath math="W_0^{1,p}" /> の元として得られただけで、古典解であるとは限りません。<InlineMath math="p" /> ラプラス方程式の弱解は、<InlineMath math="C^{1,\alpha}" /> 級（勾配がヘルダー連続）になる、という結果が知られていますが（ウーレンベック、ディベネデット）、<InlineMath math="p \ne 2" /> では、2 階微分はなめらかになりません。たとえば、Example 5.3-2 の <InlineMath math="u_*" /> は、<InlineMath math="x = 1/2" /> で <InlineMath math="u_*'' = \infty" /> となり、<InlineMath math="C^2" /> 級ではありません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、最小元が弱形式を満たすことを示し、<InlineMath math="p" /> ラプラス方程式の弱解の存在と一意性を得ました。次の §5.5 では、最小元でない臨界点を、山岳定理で見つけます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最小元は、汎関数の第 1 変分が <InlineMath math="0" /> になる、<InlineMath math="\varphi'(0) = 0" /> から、弱形式を満たす（Theorem 5.4-1、Theorem 5.4-2）。</li>
                    <li><InlineMath math="F" /> が凸のとき、弱解は最小元でもある。したがって、<InlineMath math="p" /> ラプラス方程式の弱解は、ただ一つ存在する（Corollary 5.4-1）。</li>
                    <li>弱解の正則性は、<InlineMath math="p \ne 2" /> では低く、<InlineMath math="C^2" /> 級にならないことがある。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
