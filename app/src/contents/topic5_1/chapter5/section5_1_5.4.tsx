import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EllipticSymbolsParametrix() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">定数係数の楕円型作用素（たとえば <InlineMath math="-\Delta + 1" />）は、フーリエ変換で、多項式 <InlineMath math="|\xi|^2 + 1" /> による割り算で、逆作用素をもちます。変数係数では、フーリエ変換が使えませんが、擬微分作用素の合成公式（Theorem 5.3-1）を使えば、「ほぼ逆」の作用素が構成できます。それが、パラメトリックスです。この節では、楕円型の記号を定義し、パラメトリックスを漸近和で構成して、楕円型作用素の正則性（解の滑らかさ）を証明します。</p>

            <p className="leading-relaxed">結論は、楕円型作用素 <InlineMath math="P" /> に対して、<InlineMath math="Pu" /> が <InlineMath math="H^s" /> に属するなら、<InlineMath math="u" /> は <InlineMath math="H^{s+m}" /> に属し、さらに、<InlineMath math="u" /> の特異台は、<InlineMath math="Pu" /> の特異台と一致する、というものです。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円型記号</h2>

            <ContentBox type="definition" title="Definition 5.4-1 (楕円型記号)">
                <p><InlineMath math="a \in S^m_{\rho, \delta}" /> が<b>楕円型</b>であるとは、ある <InlineMath math="c > 0" /> と <InlineMath math="R > 0" /> が存在して、次が成り立つことをいう。</p>
                <BlockMath math="|a(x, \xi)| \ge c\,\langle\xi\rangle^m \qquad (|\xi| \ge R,\ x \in \mathbb{R}^n)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (楕円型と非楕円型)">
                <p><InlineMath math="-\Delta + 1" /> の記号 <InlineMath math="|\xi|^2 + 1 = \langle\xi\rangle^2" /> は、<InlineMath math="S^2" /> で楕円型である。<InlineMath math="P = -\dfrac{d}{dx}\bigl(c(x)\dfrac{d}{dx}\bigr) + 1" />（<InlineMath math="c = 2 + \sin x \ge 1" />）の記号 <InlineMath math="p = c\xi^2 - ic'\xi + 1" /> は、<InlineMath math="|p| \ge \operatorname{Re}p = c\xi^2 + 1 \ge \xi^2 + 1" /> なので楕円型である。波動作用素 <InlineMath math="\partial_t^2 - \partial_x^2" /> の記号 <InlineMath math="-\tau^2 + \xi^2" /> は、<InlineMath math="\tau = \pm\xi" /> で 0 になるので楕円型でない。</p>
            </ContentBox>

            <p className="leading-relaxed">楕円型記号の逆数は、再び記号になります。</p>

            <ContentBox type="lemma" title="Lemma 5.4-1 (逆数の記号)">
                <p><InlineMath math="a \in S^m_{\rho, \delta}" /> が楕円型とし、<InlineMath math="\chi \in C^\infty" /> を、<InlineMath math="|\xi| \le R" /> で <InlineMath math="0" />、<InlineMath math="|\xi| \ge 2R" /> で <InlineMath math="1" /> とする。このとき、<InlineMath math="b_0 = \chi/a \in S^{-m}_{\rho, \delta}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\xi| \ge R" /> で <InlineMath math="|a| \ge c\langle\xi\rangle^m" /> なので、<InlineMath math="1/a" /> が定義され、<InlineMath math="|1/a| \le c^{-1}\langle\xi\rangle^{-m}" /> である。<InlineMath math="\partial(1/a) = -\partial a/a^2" /> を繰り返し使うと、<InlineMath math="\partial_\xi^\alpha\partial_x^\beta(1/a)" /> は、<InlineMath math="a" /> の微分の積を <InlineMath math="a^{-k-1}" /> で割った形の和になる。各項の次数は <InlineMath math="-m - \rho|\alpha| + \delta|\beta|" /> で、<InlineMath math="S^{-m}_{\rho, \delta}" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 5.4-1 の逆数の評価を、<InlineMath math="a = c(x)\xi^2 + 1" /> で具体的に確かめます。</p>

            <ContentBox type="example" title="Example 5.4-2 (逆数の計算)">
                <p><InlineMath math="a = c(x)\xi^2 + 1" />（<InlineMath math="c \ge 1" />、<InlineMath math="c' \le 1" />）では、<InlineMath math="\partial_x(1/a) = -c'\xi^2/(c\xi^2 + 1)^2" /> で、<InlineMath math="|\xi| \to \infty" /> で <InlineMath math="-c'/(c^2\xi^2)" /> に近づく。これは <InlineMath math="\xi^{-2}" /> 程度で、<InlineMath math="1/a" /> 自身と同じ次数 <InlineMath math="-2" /> である（<InlineMath math="\delta = 0" /> では、<InlineMath math="x" /> の微分で次数が上がらない）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメトリックス</h2>

            <ContentBox type="theorem" title="Theorem 5.4-1 (パラメトリックスの存在)">
                <p><InlineMath math="a \in S^m_{\rho, \delta}" /> が楕円型ならば、<InlineMath math="b \in S^{-m}_{\rho, \delta}" /> が存在して、次が成り立つ。ここで <InlineMath math="R_1, R_2" /> は、<InlineMath math="S^{-\infty}" /> の記号をもつ平滑化作用素である。</p>
                <BlockMath math="\operatorname{Op}(b)\operatorname{Op}(a) = \mathrm{Id} + R_1, \qquad \operatorname{Op}(a)\operatorname{Op}(b) = \mathrm{Id} + R_2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) Lemma 5.4-1 の <InlineMath math="b_0 = \chi/a" /> をとる。Theorem 5.3-1 により、<InlineMath math="\operatorname{Op}(b_0)\operatorname{Op}(a) = \operatorname{Op}(b_0a + \cdots)" /> で、記号は <InlineMath math="b_0a = 1 - (1 - \chi)" />（<InlineMath math="1 - \chi \in S^{-\infty}" />）に、1 つ低い次数の項を足したものである。したがって、<InlineMath math="\operatorname{Op}(b_0)\operatorname{Op}(a) = \mathrm{Id} - \operatorname{Op}(r)" />、<InlineMath math="r \in S^{-(\rho - \delta)}_{\rho, \delta}" /> である。<InlineMath math="r^{\circ k}" /> を <InlineMath math="k" /> 回の合成の記号とすると、<InlineMath math="r^{\circ k} \in S^{-k(\rho - \delta)}" /> で、漸近和 <InlineMath math="\displaystyle \sum_{k \ge 0}r^{\circ k}" />（Proposition 5.1-2）を <InlineMath math="s" /> とおくと、<InlineMath math="(\mathrm{Id} + \operatorname{Op}(s))(\mathrm{Id} - \operatorname{Op}(r)) = \mathrm{Id} + (\text{平滑化})" /> である。<InlineMath math="b_L = s\circ b_0" />（左パラメトリックス）とする。同様に、右パラメトリックス <InlineMath math="b_R" /> を構成すると、<InlineMath math="b_L - b_R" /> は平滑化作用素で、<InlineMath math="b = b_L" /> が両側のパラメトリックスになる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.4-1 のパラメトリックスの最初の項を、変数係数の 2 階作用素で、具体的に求めます。</p>

            <ContentBox type="example" title="Example 5.4-3 (パラメトリックスの低次項)">
                <p><InlineMath math="P = -\dfrac{d}{dx}\bigl(c\dfrac{d}{dx}\bigr) + 1" />、<InlineMath math="c = 2 + \sin x" /> とする。<InlineMath math="x = 0" /> では <InlineMath math="c = 2" />、<InlineMath math="c' = 1" /> である。最初の近似 <InlineMath math="b_0 = 1/(c\xi^2)" />（<InlineMath math="|\xi|" /> 大）に対して、合成公式で <InlineMath math="b_0p = 1 - \dfrac{ic'}{c\xi} + \dfrac{1}{c\xi^2}" /> で、<InlineMath math="-i\partial_\xi b_0\,\partial_xp" /> の項は <InlineMath math="\dfrac{2ic'}{c\xi}" /> である。2 つの <InlineMath math="\xi^{-1}" /> の項の和は <InlineMath math="\dfrac{ic'}{c\xi}" /> で、これを打ち消す補正 <InlineMath math="b_1" /> は、<InlineMath math="b_1 = -\dfrac{ic'}{c^2\xi^3}" /> である。<InlineMath math="x = 0" /> では <InlineMath math="b \approx \dfrac{1}{2\xi^2} - \dfrac{i}{4\xi^3}" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円型正則性</h2>

            <p className="leading-relaxed">パラメトリックスから、解の滑らかさが従います。擬微分作用素 <InlineMath math="\operatorname{Op}(a)" /> は、随伴の合成公式（Proposition 5.3-1）を使って、<InlineMath math="\mathcal{S}'" /> に双対で作用します。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (楕円型正則性)">
                <p><InlineMath math="P = \operatorname{Op}(a)" />（<InlineMath math="a \in S^m_{\rho, \delta}" /> 楕円型）とし、<InlineMath math="u \in \mathcal{S}'" /> が、ある <InlineMath math="s_0" /> で <InlineMath math="u \in H^{s_0}" /> とする。<InlineMath math="Pu \in H^s" /> ならば、<InlineMath math="u \in H^{s+m}" /> であり、次の評価が成り立つ。</p>
                <BlockMath math="\|u\|_{H^{s+m}} \le C\bigl(\|Pu\|_{H^s} + \|u\|_{H^{s_0}}\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.4-1 により、<InlineMath math="u = \operatorname{Op}(b)Pu - R_1u" /> である。Corollary 5.3-2 により、<InlineMath math="\operatorname{Op}(b) : H^s \to H^{s+m}" /> は有界で、<InlineMath math="\|\operatorname{Op}(b)Pu\|_{H^{s+m}} \le C\|Pu\|_{H^s}" /> である。<InlineMath math="R_1" /> は、<InlineMath math="S^{-\infty}" /> の記号の作用素で、任意の <InlineMath math="s_1" /> に対し <InlineMath math="H^{s_0} \to H^{s_1}" /> が有界なので、<InlineMath math="\|R_1u\|_{H^{s+m}} \le C\|u\|_{H^{s_0}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.4-2（楕円型正則性）の例として、<InlineMath math="-d^2/dx^2 + 1" /> の方程式を調べます。</p>

            <ContentBox type="example" title="Example 5.4-4 (正則性の例)">
                <p><InlineMath math="P = -\dfrac{d^2}{dx^2} + 1" />（<InlineMath math="m = 2" />）、<InlineMath math="f = e^{-|x|} \in H^s" />（<InlineMath math="s < 3/2" />）に対し、<InlineMath math="Pu = f" /> の解 <InlineMath math="u" /> は、<InlineMath math="\hat{u} = \hat{f}/(1 + \xi^2) = 2/(1 + \xi^2)^2" /> で、<InlineMath math="u \in H^{s+2}" />（<InlineMath math="s + 2 < 7/2" />）である。<InlineMath math="u" /> は <InlineMath math="C^2" /> で、3 階の導関数が <InlineMath math="x = 0" /> で跳ぶ。解は、右辺より 2 階滑らかになる。</p>
            </ContentBox>

            <p className="leading-relaxed">楕円型正則性から、<InlineMath math="u" /> の特異台と <InlineMath math="Pu" /> の特異台が一致します。これが次の系です。</p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (特異台の保存)">
                <p><InlineMath math="P" /> が楕円型で、<InlineMath math="\displaystyle u \in \bigcup_sH^s" />（たとえば <InlineMath math="u \in \mathcal{E}'" />）ならば、<InlineMath math="\operatorname{sing\,supp}u = \operatorname{sing\,supp}Pu" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\subset" /> の向き：<InlineMath math="u = \operatorname{Op}(b)Pu - R_1u" /> で、擬局所性（Corollary 5.2-1）により、<InlineMath math="\operatorname{sing\,supp}\operatorname{Op}(b)Pu \subset \operatorname{sing\,supp}Pu" /> で、<InlineMath math="R_1u \in C^\infty" /> なので、<InlineMath math="\operatorname{sing\,supp}u \subset \operatorname{sing\,supp}Pu" /> である。<InlineMath math="\supset" /> の向きは、<InlineMath math="P" /> の擬局所性から、<InlineMath math="\operatorname{sing\,supp}Pu \subset \operatorname{sing\,supp}u" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特異性が、楕円型作用素では広がらないことを、<InlineMath math="Pu = \delta_0" /> の解で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-5 (特異性の伝播しない例)">
                <p><InlineMath math="P = -2\dfrac{d^2}{dx^2} + 1" /> に対し、<InlineMath math="Pu = \delta_0" /> の解は <InlineMath math="u = \dfrac{1}{2\sqrt{2}}e^{-|x|/\sqrt{2}}" /> である（<InlineMath math="u'" /> の <InlineMath math="x = 0" /> での跳びが <InlineMath math="-1/2" /> なので、<InlineMath math="-2\cdot(-1/2) = 1" /> となる）。<InlineMath math="\operatorname{sing\,supp}u = \{0\} = \operatorname{sing\,supp}\delta_0" /> である。特異性は、<InlineMath math="x = 0" /> にとどまり、動かない。波動作用素（楕円型でない）では、特異性が伝播して、この性質が成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、楕円型の理論のその先を述べます。</p>

            <ContentBox type="remark" title="楕円型理論とその先">
                <p>楕円型正則性は、ワイルの補題（調和関数は滑らか）の一般化です。擬微分作用素の理論は、さらに、特異性を波面集合（余接束上の集合）で追跡する超局所解析へ進み、ヒルベルト空間 <InlineMath math="H^s" /> の評価を、局所的・方向別に精密にします。双曲型作用素では、波面集合が、ハミルトン流（主記号 <InlineMath math="a_0" /> のハミルトン方程式）に沿って伝播します（特異性の伝播定理）。アティヤ＝シンガーの指数定理も、楕円型擬微分作用素の理論の上にあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、擬微分作用素の「逆」を構成し、楕円型作用素の解の正則性を証明しました。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>楕円型記号は、<InlineMath math="|\xi|" /> が大きいところで <InlineMath math="|a| \ge c\langle\xi\rangle^m" /> を満たす記号で、その逆数は <InlineMath math="S^{-m}" /> の記号になる（Definition 5.4-1、Lemma 5.4-1）。</li>
                    <li>楕円型作用素には、パラメトリックスが存在する（Theorem 5.4-1）。</li>
                    <li>楕円型正則性：<InlineMath math="Pu \in H^s" /> なら <InlineMath math="u \in H^{s+m}" /> で、特異台は保存される（Theorem 5.4-2、Corollary 5.4-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
