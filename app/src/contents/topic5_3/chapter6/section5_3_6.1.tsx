import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigSemigroup } from '../figures/Figures';

export default function NonlinearSemigroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">熱方程式 <InlineMath math="u_t = u_{xx}" /> や、拡散と吸収を合わせた方程式は、時間とともに「何かが減っていく」という共通の構造をもちます。これを、関数空間 <InlineMath math="H" /> の中の点 <InlineMath math="u(t)" /> が、方程式 <InlineMath math="u'(t) + Au(t) = 0" /> に従って動く常微分方程式と見ると、演算子 <InlineMath math="A" /> に<b>単調性</b>があれば、解が存在し、初期値に連続に依存し、しかも 2 つの解の距離が時間とともに増えないことが示せます。線形の場合の半群（<InlineMath math="e^{-tA}" />）を、非線形に拡張した枠組みです。</p>

            <p className="leading-relaxed">この節では、ヒルベルト空間 <InlineMath math="H" /> で、単一値の単調作用素 <InlineMath math="A" /> に対し、<InlineMath math="u' + Au = 0" /> の解の存在を、<b>ヨシダ近似</b>という方法で証明します。<InlineMath math="A" /> をリプシッツ連続な作用素 <InlineMath math="A_\lambda" /> で近似すると、常微分方程式の通常の理論（ピカールの逐次近似）が使え、<InlineMath math="\lambda \to 0" /> の極限で、もとの方程式の解を得ます。この結果は、クランドール＝リゲットの生成定理の、ヒルベルト空間での単純な場合に当たります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調作用素とその分解</h2>

            <ContentBox type="definition" title="Definition 6.1-1 (極大単調作用素)">
                <p><InlineMath math="H" /> を実ヒルベルト空間、<InlineMath math="A: D(A) \to H" /> を、定義域 <InlineMath math="D(A) \subset H" /> をもつ作用素とする。すべての <InlineMath math="x, y \in D(A)" /> で、次が成り立つとき、<InlineMath math="A" /> を<b>単調</b>という。</p>
                <BlockMath math="(Ax - Ay,\ x - y) \ge 0" />
                <p>さらに、すべての <InlineMath math="\lambda > 0" /> で <InlineMath math="I + \lambda A" /> の値域が <InlineMath math="H" /> 全体であるとき、<InlineMath math="A" /> を<b>極大単調</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-1 (実数直線上の <InlineMath math="A(x) = x^3" />)</span>}>
                <p><InlineMath math="H = \mathbb{R}" />、<InlineMath math="D(A) = \mathbb{R}" />、<InlineMath math="A(x) = x^3" /> とする。<InlineMath math="x \mapsto x^3" /> は増加関数なので、<InlineMath math="(Ax - Ay)(x - y) \ge 0" /> で単調である。<InlineMath math="\lambda > 0" /> について、<InlineMath math="x \mapsto x + \lambda x^3" /> は、狭義増加、連続で、値域が <InlineMath math="\mathbb{R}" /> 全体なので、<InlineMath math="A" /> は極大単調である。たとえば、<InlineMath math="\lambda = 1" /> で、方程式 <InlineMath math="x + x^3 = 2" /> の解は <InlineMath math="x = 1" /> である。したがって、<InlineMath math="(I + A)^{-1}(2) = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">単調性からは、逆作用素 <InlineMath math="(I + \lambda A)^{-1}" /> が、縮小写像になることが分かります。この逆作用素を<b>レゾルベント</b>といい、ヨシダ近似は、これを使って作ります。</p>

            <ContentBox type="lemma" title="Lemma 6.1-1 (ヨシダ近似)">
                <p><InlineMath math="A" /> を極大単調作用素とし、<InlineMath math="\lambda > 0" /> について、レゾルベント <InlineMath math="J_\lambda = (I + \lambda A)^{-1}: H \to D(A)" /> と、<b>ヨシダ近似</b> <InlineMath math="A_\lambda = \dfrac{I - J_\lambda}{\lambda}" /> を定める。このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="\|J_\lambda x - J_\lambda y\| \le \|x - y\|" />（<InlineMath math="x, y \in H" />）。</p>
                <p>(2) <InlineMath math="A_\lambda x = A(J_\lambda x)" />。<InlineMath math="A_\lambda" /> は単調で、<InlineMath math="\|A_\lambda x - A_\lambda y\| \le \dfrac2\lambda\|x - y\|" /> を満たす。</p>
                <p>(3) <InlineMath math="x \in D(A)" /> ならば、<InlineMath math="\|A_\lambda x\| \le \|Ax\|" /> で、<InlineMath math="J_\lambda x \to x" />（<InlineMath math="\lambda \to 0" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x = J_\lambda x + \lambda A(J_\lambda x)" /> と書けるので、<InlineMath math="(x - y, J_\lambda x - J_\lambda y) = \|J_\lambda x - J_\lambda y\|^2 + \lambda\bigl(A(J_\lambda x) - A(J_\lambda y),\ J_\lambda x - J_\lambda y\bigr) \ge \|J_\lambda x - J_\lambda y\|^2" /> である。左辺は、コーシー＝シュワルツの不等式で <InlineMath math="\|x - y\|\|J_\lambda x - J_\lambda y\|" /> 以下なので、(1) が従う。</p>
                <p>(2) <InlineMath math="A_\lambda x = (x - J_\lambda x)/\lambda = A(J_\lambda x)" /> は、上の分解による。リプシッツ性は、<InlineMath math="\|A_\lambda x - A_\lambda y\| \le \bigl(\|x - y\| + \|J_\lambda x - J_\lambda y\|\bigr)/\lambda \le 2\|x - y\|/\lambda" /> である。単調性は、<InlineMath math="x - y = (J_\lambda x - J_\lambda y) + \lambda(A_\lambda x - A_\lambda y)" /> から、次のように従う。</p>
                <BlockMath math="(A_\lambda x - A_\lambda y,\ x - y) \ge \lambda\|A_\lambda x - A_\lambda y\|^2 \ge 0" />
                <p>(3) <InlineMath math="x \in D(A)" /> とする。<InlineMath math="x + \lambda Ax" /> に <InlineMath math="J_\lambda" /> を作用させると <InlineMath math="x" /> になるので、(1) から、<InlineMath math="\|J_\lambda x - x\| = \|J_\lambda x - J_\lambda(x + \lambda Ax)\| \le \lambda\|Ax\|" /> である。したがって <InlineMath math="\|A_\lambda x\| \le \|Ax\|" /> で、<InlineMath math="J_\lambda x \to x" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">もう 1 つ、極大単調作用素のグラフが、強弱の意味で閉じていることを示しておきます。ヨシダ近似の極限で、解が <InlineMath math="D(A)" /> に入ることを示すのに使います。</p>

            <ContentBox type="lemma" title="Lemma 6.1-2 (グラフの閉性)">
                <p><InlineMath math="A" /> を極大単調作用素とし、<InlineMath math="x_n \in D(A)" />、<InlineMath math="x_n \to x" />（強収束）、<InlineMath math="Ax_n \rightharpoonup y" />（弱収束）とする。このとき、<InlineMath math="x \in D(A)" /> で、<InlineMath math="Ax = y" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z \in D(A)" /> について、<InlineMath math="(Ax_n - Az, x_n - z) \ge 0" /> で、<InlineMath math="n \to \infty" /> とすると、<InlineMath math="(y - Az, x - z) \ge 0" /> である。極大性により、<InlineMath math="z + Az = x + y" /> を満たす <InlineMath math="z \in D(A)" /> が存在する。このとき、<InlineMath math="y - Az = z - x" /> で、上の不等式は <InlineMath math="-\|x - z\|^2 \ge 0" /> となり、<InlineMath math="z = x" /> である。よって、<InlineMath math="x \in D(A)" />、<InlineMath math="Ax = x + y - x = y" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調作用素の生成する発展</h2>

            <p className="leading-relaxed">以上の準備から、<InlineMath math="u' + Au = 0" /> の解の存在を示します。解の意味は、ほとんどすべての <InlineMath math="t" /> で微分可能な、リプシッツ連続な曲線です（<InlineMath math="H" /> はヒルベルト空間なので、リプシッツ連続な曲線は、ほとんどすべての <InlineMath math="t" /> で微分可能です）。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (単調作用素の生成する発展)">
                <p><InlineMath math="A" /> を極大単調作用素とし、<InlineMath math="u_0 \in D(A)" /> とする。このとき、次を満たす <InlineMath math="u: [0, \infty) \to H" /> がただ 1 つ存在する。</p>
                <BlockMath math="u' + Au = 0 \ (\text{ほとんどすべての } t), \qquad u(0) = u_0, \qquad u(t) \in D(A)" />
                <p>解は、リプシッツ連続で、<InlineMath math="\|u'(t)\| \le \|Au_0\|" /> である。さらに、<InlineMath math="u_0, v_0 \in D(A)" /> に対応する 2 つの解 <InlineMath math="u, v" /> について、次が成り立つ（縮小性）。</p>
                <BlockMath math="\|u(t) - v(t)\| \le \|u_0 - v_0\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(近似問題) <InlineMath math="\lambda > 0" /> について、<InlineMath math="A_\lambda" /> はリプシッツ連続なので、<InlineMath math="u_\lambda' + A_\lambda u_\lambda = 0" />、<InlineMath math="u_\lambda(0) = u_0" /> は、ピカールの逐次近似で、<InlineMath math="[0, \infty)" /> 上に、ただ 1 つの解 <InlineMath math="u_\lambda" /> をもつ。<InlineMath math="A_\lambda" /> は単調で、同じ方程式の 2 つの解 <InlineMath math="p, q" /> について、<InlineMath math="\dfrac{d}{dt}\|p - q\|^2 = -2(A_\lambda p - A_\lambda q, p - q) \le 0" /> である。<InlineMath math="q(t) = u_\lambda(t + h)" />、<InlineMath math="p(t) = u_\lambda(t)" /> とすると、<InlineMath math="\|u_\lambda(t + h) - u_\lambda(t)\| \le \|u_\lambda(h) - u_\lambda(0)\|" /> である。<InlineMath math="h" /> で割って <InlineMath math="h \to 0" /> とすると、Lemma 6.1-1 (3) から、次を得る。</p>
                <BlockMath math="\|u_\lambda'(t)\| \le \|u_\lambda'(0)\| = \|A_\lambda u_0\| \le \|Au_0\| =: K" />
                <p>(コーシー列) <InlineMath math="\lambda, \mu > 0" /> について、<InlineMath math="u_\lambda - u_\mu = (J_\lambda u_\lambda - J_\mu u_\mu) + \lambda A_\lambda u_\lambda - \mu A_\mu u_\mu" /> である。<InlineMath math="A_\lambda u_\lambda = A(J_\lambda u_\lambda)" /> と <InlineMath math="A_\mu u_\mu = A(J_\mu u_\mu)" /> に単調性を使うと、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &(A_\lambda u_\lambda - A_\mu u_\mu,\ u_\lambda - u_\mu) \\ &\ge (A_\lambda u_\lambda - A_\mu u_\mu,\ \lambda A_\lambda u_\lambda - \mu A_\mu u_\mu) \\ &= \lambda a^2 + \mu b^2 - (\lambda + \mu)ab \end{aligned}" />
                <p>ここで <InlineMath math="a = \|A_\lambda u_\lambda\|" />、<InlineMath math="b = \|A_\mu u_\mu\|" />（どちらも <InlineMath math="K" /> 以下）である。<InlineMath math="a^2 - ab \ge -b^2/4" />、<InlineMath math="b^2 - ab \ge -a^2/4" /> から、右辺は <InlineMath math="-(\lambda b^2 + \mu a^2)/4 \ge -(\lambda + \mu)K^2/4" /> である。したがって、<InlineMath math="\dfrac{d}{dt}\|u_\lambda - u_\mu\|^2 \le (\lambda + \mu)K^2/2" /> で、<InlineMath math="u_\lambda(0) = u_\mu(0)" /> から、次を得る。</p>
                <BlockMath math="\|u_\lambda(t) - u_\mu(t)\|^2 \le \frac{(\lambda + \mu)K^2}{2}\,t" />
                <p>よって、<InlineMath math="\lambda \to 0" /> のとき、<InlineMath math="u_\lambda" /> は、<InlineMath math="[0, T]" /> 上で一様収束し、極限 <InlineMath math="u" /> は、リプシッツ定数 <InlineMath math="K" /> でリプシッツ連続である。</p>
                <p>(極限が解である) <InlineMath math="J_\lambda u_\lambda = u_\lambda - \lambda A_\lambda u_\lambda \to u" />（一様）で、<InlineMath math="A(J_\lambda u_\lambda) = A_\lambda u_\lambda" /> は <InlineMath math="K" /> 以下で有界なので、任意の <InlineMath math="t" /> で、弱収束する部分列がとれる。Lemma 6.1-2 により、<InlineMath math="u(t) \in D(A)" /> で、その弱極限は <InlineMath math="Au(t)" /> である（極限が一意なので、列全体が弱収束する）。<InlineMath math="\displaystyle u_\lambda(t) = u_0 - \int_0^tA_\lambda u_\lambda\,ds" /> を、任意の <InlineMath math="e \in H" /> との内積をとって <InlineMath math="\lambda \to 0" /> とすると、有界収束定理により、<InlineMath math="\displaystyle (u(t), e) = (u_0, e) - \int_0^t(Au(s), e)\,ds" /> である。<InlineMath math="u" /> はほとんどすべての <InlineMath math="t" /> で微分可能なので、<InlineMath math="u' + Au = 0" />（ほとんどすべての <InlineMath math="t" />）である。</p>
                <p>(一意性と縮小性) 2 つの解 <InlineMath math="u, v" /> について、<InlineMath math="\|u - v\|^2" /> はリプシッツ連続で、ほとんどすべての <InlineMath math="t" /> で、<InlineMath math="\dfrac{d}{dt}\|u - v\|^2 = -2(Au - Av, u - v) \le 0" /> である。したがって、<InlineMath math="\|u(t) - v(t)\| \le \|u_0 - v_0\|" /> で、<InlineMath math="u_0 = v_0" /> なら <InlineMath math="u = v" /> である。<InlineMath math="\|u'\| \le K" /> は、<InlineMath math="u_\lambda" /> のリプシッツ定数 <InlineMath math="K" /> からの極限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、解の縮小性と、<InlineMath math="\|u'(t)\| \le \|Au_0\|" /> を確かめます。</p>

            <ContentBox type="example" title="Example 6.1-2 (3 次の非線形項)">
                <p><InlineMath math="H = \mathbb{R}" />、<InlineMath math="A(x) = x^3" />（Example 6.1-1）の方程式 <InlineMath math="u' = -u^3" /> の解は、<InlineMath math="u(t) = (u_0^{-2} + 2t)^{-1/2}" /> である。<InlineMath math="u_0 = 1" /> では <InlineMath math="u(t) = (1 + 2t)^{-1/2}" /> で、<InlineMath math="u(\tfrac12) \approx 0.7071" />、<InlineMath math="u(1) \approx 0.5774" /> である。もう 1 つの初期値 <InlineMath math="v_0 = 2" /> では、<InlineMath math="v(t) = (\tfrac14 + 2t)^{-1/2}" /> で、<InlineMath math="v(1) \approx 0.6667" /> である。縮小性 <InlineMath math="|u(1) - v(1)| \approx 0.0893 \le |u_0 - v_0| = 1" /> が確かめられる。</p>
                <p>また、<InlineMath math="|u'(0)| = |-u_0^3| = 1 = \|Au_0\|" /> で、<InlineMath math="\|u'(t)\| \le \|Au_0\|" /> が等号になる（<InlineMath math="u'(t) = -u(t)^3" /> は、<InlineMath math="t" /> とともに小さくなる）。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<><InlineMath math="u' = -u^3" /> の 2 つの解 <InlineMath math="u_0 = 1" />（青）、<InlineMath math="v_0 = 2" />（赤）と、差 <InlineMath math="v - u" />（緑の破線）（Example 6.1-2。差は単調に減少し、<InlineMath math="t = 1" /> で <InlineMath math="0.0893" /> である）</>}>
                <FigSemigroup />
            </Figure>

            <ContentBox type="example" title="Example 6.1-3 (熱方程式)">
                <p><InlineMath math="H = L^2(0, 1)" />、<InlineMath math="D(A) = H^2(0, 1) \cap H_0^1(0, 1)" />、<InlineMath math="Au = -u''" /> とする。部分積分から <InlineMath math="(Au - Av, u - v) = \|(u - v)'\|^2 \ge 0" /> で単調である。<InlineMath math="\lambda > 0" /> について、<InlineMath math="(I + \lambda A)u = f" />、すなわち <InlineMath math="-\lambda u'' + u = f" />、<InlineMath math="u(0) = u(1) = 0" /> は、ラックス＝ミルグラムの定理（5-2 偏微分方程式 の Theorem 2.2-1）と楕円型の正則性から、<InlineMath math="H^2 \cap H_0^1" /> の解をもつので、<InlineMath math="A" /> は極大単調である。<InlineMath math="u_0 = \sin\pi x" /> のとき、Theorem 6.1-1 の解は <InlineMath math="u(t) = e^{-\pi^2t}\sin\pi x" /> で、<InlineMath math="u(0.1) = e^{-0.987}\sin\pi x \approx 0.3727\sin\pi x" />、<InlineMath math="u(0.2) \approx 0.1389\sin\pi x" /> である。<InlineMath math="\|u(t)\|_{L^2}" /> は、<InlineMath math="t" /> とともに単調に減少し、縮小性が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">単調作用素の理論は、もとのヨシダ近似から、さまざまな方向に広がります。</p>

            <ContentBox type="remark" title="クランドール＝リゲットの定理と非線形の拡散方程式">
                <p>上では、ヒルベルト空間、単一値の作用素、初期値が <InlineMath math="D(A)" /> にある場合を扱いました。一般のバナッハ空間で、集合値の<b>m-増分作用素</b>（accretive operator）に対して、<b>クランドール＝リゲットの定理</b>は、次の指数公式を示します。</p>
                <BlockMath math="S(t)u_0 = \lim_{n \to \infty}\Bigl(I + \tfrac tnA\Bigr)^{-n}u_0" />
                <p>これは、<InlineMath math="u' + Au \ni 0" /> の解を、レゾルベントの <InlineMath math="n" /> 回の繰り返し（陰的オイラー法の <InlineMath math="n" /> ステップ）の極限として与えます。初期値は、<InlineMath math="D(A)" /> の閉包にあればよく、<InlineMath math="u_0 \mapsto S(t)u_0" /> は、縮小半群をなします。</p>
                <p>応用として、多孔質媒質方程式 <InlineMath math="u_t = \Delta(|u|^{m-1}u)" />、p-ラプラシアンの熱方程式 <InlineMath math="u_t = \operatorname{div}(|\nabla u|^{p-2}\nabla u)" />、2 相の移動境界問題（ステファン問題）などが、この枠組みで扱えます。<InlineMath math="A" /> が、凸関数 <InlineMath math="\varphi" /> の劣微分 <InlineMath math="\partial\varphi" /> のとき、解は <InlineMath math="\varphi(u(t))" /> を減少させる勾配流で、次の §6.3 の散逸（さんいつ）系の構造につながります。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、単調性から、非線形の発展方程式の解の存在、一意性、縮小性が、一度に得られることを見ました。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単調作用素 <InlineMath math="A" /> で、<InlineMath math="I + \lambda A" /> の値域が全体であるものを、極大単調という。<InlineMath math="J_\lambda = (I + \lambda A)^{-1}" /> は縮小写像で、ヨシダ近似 <InlineMath math="A_\lambda = (I - J_\lambda)/\lambda" /> は、リプシッツ連続で単調、<InlineMath math="\|A_\lambda x\| \le \|Ax\|" /> である（Definition 6.1-1、Lemma 6.1-1）。</li>
                    <li>極大単調作用素のグラフは、強収束する <InlineMath math="x_n" /> と弱収束する <InlineMath math="Ax_n" /> の組について閉じている（Lemma 6.1-2）。</li>
                    <li><InlineMath math="u_0 \in D(A)" /> ならば、<InlineMath math="u' + Au = 0" /> は、ただ 1 つのリプシッツ連続な解をもち、<InlineMath math="\|u'\| \le \|Au_0\|" />、2 つの解の距離は増えない（Theorem 6.1-1）。<InlineMath math="A(x) = x^3" /> では <InlineMath math="u = (u_0^{-2} + 2t)^{-1/2}" />、熱方程式では <InlineMath math="u = e^{-\pi^2t}\sin\pi x" /> である（Example 6.1-2、6.1-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
