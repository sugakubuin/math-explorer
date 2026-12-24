import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PseudodifferentialOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">記号 <InlineMath math="a(x, \xi)" /> から、作用素を作ります。<InlineMath math="u \in \mathcal{S}(\mathbb{R}^n)" /> に対して、フーリエ反転公式 <InlineMath math="u(x) = (2\pi)^{-n}\int e^{ix \cdot \xi}\hat{u}(\xi)\, d\xi" /> の被積分関数に、記号 <InlineMath math="a(x, \xi)" /> をかけたものを、擬微分作用素と定義します。<InlineMath math="a" /> が <InlineMath math="\xi" /> の多項式なら、これは微分作用素です。この節では、擬微分作用素が <InlineMath math="\mathcal{S}" /> を <InlineMath math="\mathcal{S}" /> に写す連続な作用素であること、積分核の表示、および、対角線から離れたところで核が急速に減衰すること（擬局所性）を示します。</p>

            <p className="leading-relaxed">以下、<InlineMath math="a \in S^m_{\rho, \delta}" /> とし、<InlineMath math="0 \le \delta < \rho \le 1" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">作用素の定義</h2>

            <ContentBox type="definition" title="Definition 5.2-1 (擬微分作用素)">
                <p>記号 <InlineMath math="a \in S^m_{\rho, \delta}" /> に対し、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> 上の作用素 <InlineMath math="\operatorname{Op}(a)" /> を、次で定める。これを<b>擬微分作用素</b>（pseudodifferential operator）といい、その全体を <InlineMath math="\Psi^m_{\rho, \delta}" /> で表す。</p>
                <BlockMath math="\operatorname{Op}(a)u(x) = \frac{1}{(2\pi)^n}\int_{\mathbb{R}^n}e^{ix \cdot \xi}\,a(x, \xi)\,\hat{u}(\xi)\, d\xi" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (微分作用素と畳み込み作用素)">
                <p><InlineMath math="\displaystyle a(x, \xi) = \sum_\alpha a_\alpha(x)\xi^\alpha" /> なら、<InlineMath math="\displaystyle \operatorname{Op}(a)u = \sum_\alpha a_\alpha(x)D^\alpha u" />（<InlineMath math="D = -i\partial" />）である。たとえば <InlineMath math="P = -\dfrac{d}{dx}\left(c(x)\dfrac{d}{dx}\right) + 1" /> は、<InlineMath math="Pu = -c\,u'' - c'u' + u" /> なので、記号は <InlineMath math="p(x, \xi) = c(x)\xi^2 - ic'(x)\xi + 1" /> である。<InlineMath math="a(x, \xi) = a(\xi)" /> が <InlineMath math="x" /> によらない場合、<InlineMath math="\operatorname{Op}(a)u = \mathcal{F}^{-1}[a\hat{u}]" /> で、フーリエ乗数作用素である。<InlineMath math="a = \langle\xi\rangle^{-2}" />、<InlineMath math="n = 1" /> のとき、<InlineMath math="\mathcal{F}^{-1}\bigl[\dfrac{1}{1 + \xi^2}\bigr] = \dfrac{1}{2}e^{-|x|}" /> から、<InlineMath math="\operatorname{Op}(a)u = \dfrac{1}{2}e^{-|\cdot|} * u" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">記号から作用素を作る対応が働くためには、作用素がシュワルツ空間をシュワルツ空間に写す必要があります。次の定理が、それを保証します。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.2-1 (<InlineMath math="\mathcal{S}" /> 上の連続性)</span>}>
                <p><InlineMath math="a \in S^m_{\rho, \delta}" /> ならば、<InlineMath math="\operatorname{Op}(a)" /> は、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> から <InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> への連続な線形作用素である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in \mathcal{S}" /> に対し、<InlineMath math="\hat{u} \in \mathcal{S}" /> で、<InlineMath math="a" /> は多項式増大なので、積分は絶対収束する。<InlineMath math="x" /> について微分すると、<InlineMath math="\displaystyle \partial_x^\beta\bigl(e^{ix \cdot \xi}a\bigr) = e^{ix \cdot \xi}\sum_{\beta' \le \beta}\binom{\beta}{\beta'}(i\xi)^{\beta - \beta'}\partial_x^{\beta'}a" /> で、被積分関数の大きさは <InlineMath math="\langle\xi\rangle^{m + |\beta|}|\hat{u}(\xi)|" /> 程度なので、積分記号下の微分ができ、<InlineMath math="\operatorname{Op}(a)u \in C^\infty" /> である。<InlineMath math="x^\alpha e^{ix \cdot \xi} = (-i\partial_\xi)^\alpha e^{ix \cdot \xi}" /> と部分積分により、<InlineMath math="x^\alpha\partial_x^\beta\operatorname{Op}(a)u" /> は、<InlineMath math="e^{ix \cdot \xi}" /> に、<InlineMath math="\partial_\xi^\gamma\bigl(\xi^{\beta - \beta'}\partial_x^{\beta'}a\cdot\hat{u}\bigr)" />（<InlineMath math="\gamma \le \alpha" />）の形の項をかけたものの積分になる。これらは、<InlineMath math="\langle\xi\rangle^{m + |\beta|}\sum|\partial^\gamma\hat{u}|" /> で評価され、<InlineMath math="\langle\xi\rangle^{-n-1}" /> のかかる積分が、<InlineMath math="\hat{u}" /> のセミノルムで評価される。Theorem 3.2-1 により、<InlineMath math="\hat{u}" /> のセミノルムは <InlineMath math="u" /> のセミノルムで評価されるので、連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.2-1 の連続性を、ガウス関数への作用で確かめます。</p>

            <ContentBox type="example" title="Example 5.2-2 (ガウス関数への作用)">
                <p><InlineMath math="n = 1" />、<InlineMath math="a(\xi) = \xi" />、<InlineMath math="u = e^{-x^2/2}" /> とする。<InlineMath math="\operatorname{Op}(\xi)u = -iu' = ixe^{-x^2/2}" /> で、<InlineMath math="\mathcal{S}" /> の元である。また <InlineMath math="\widehat{u} = \sqrt{2\pi}e^{-\xi^2/2}" /> から、直接 <InlineMath math="\dfrac{1}{2\pi}\displaystyle \int e^{ix\xi}\xi\sqrt{2\pi}e^{-\xi^2/2}d\xi = ixe^{-x^2/2}" /> と確かめられる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分核と擬局所性</h2>

            <p className="leading-relaxed"><InlineMath math="\operatorname{Op}(a)" /> は、積分作用素 <InlineMath math="u \mapsto \int K(x, y)u(y)\,dy" /> の形に書けます。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (積分核)">
                <p><InlineMath math="\operatorname{Op}(a)" /> の<b>積分核</b>を、次の振動積分で定める。</p>
                <BlockMath math="K(x, y) = \frac{1}{(2\pi)^n}\int e^{i(x - y)\cdot\xi}\,a(x, \xi)\, d\xi" />
                <p>すなわち <InlineMath math="\operatorname{Op}(a)u(x) = \displaystyle \int K(x, y)u(y)\, dy" /> である。<InlineMath math="K(x, \cdot)" /> は、<InlineMath math="\xi \mapsto a(x, \xi)" /> の逆フーリエ変換を <InlineMath math="x - y" /> で評価したもので、超関数としての意味をもつ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (核の例)">
                <p><InlineMath math="a = \langle\xi\rangle^{-2}" />（<InlineMath math="n = 1" />）の核は、<InlineMath math="K(x, y) = \dfrac{1}{2}e^{-|x - y|}" /> で、<InlineMath math="x = y" /> で微分可能でなく（<InlineMath math="|x - y|" /> の尖り）、<InlineMath math="x \ne y" /> では滑らかで、指数的に減衰する。<InlineMath math="a = 1" /> では <InlineMath math="K = \delta(x - y)" /> で、<InlineMath math="a = \xi" /> では <InlineMath math="K = -i\delta'(x - y)" /> である。どちらも、対角線 <InlineMath math="x = y" /> に台をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">作用素を積分核で表すと、核は対角線 <InlineMath math="x = y" /> の外で滑らかで、急速に減衰します。これが次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (核の減衰)">
                <p><InlineMath math="a \in S^m_{\rho, \delta}" /> とする。核 <InlineMath math="K" /> は、<InlineMath math="\{x \ne y\}" /> で <InlineMath math="C^\infty" /> で、任意の <InlineMath math="N" /> と、<InlineMath math="x, y" /> の微分の任意の階数に対して、次が成り立つ。</p>
                <BlockMath math="|\partial_x^\beta\partial_y^\gamma K(x, y)| \le C\,|x - y|^{-N} \qquad (|x - y| \ge 1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x - y)^\alpha e^{i(x - y)\cdot\xi} = (-i\partial_\xi)^\alpha e^{i(x - y)\cdot\xi}" /> と部分積分により、<InlineMath math="(x - y)^\alpha K(x, y) = (2\pi)^{-n}\displaystyle \int e^{i(x - y)\cdot\xi}\bigl(i\partial_\xi\bigr)^\alpha a(x, \xi)\, d\xi" /> である。<InlineMath math="\bigl|\partial_\xi^\alpha a\bigr| \le C\langle\xi\rangle^{m - \rho|\alpha|}" /> なので、<InlineMath math="m - \rho|\alpha| < -n" /> となるように <InlineMath math="|\alpha|" /> を大きくとれば、積分は絶対収束し、<InlineMath math="|(x - y)^\alpha K| \le C" /> である。<InlineMath math="|\alpha|" /> をいくらでも大きくとれるので、任意の <InlineMath math="N" /> で <InlineMath math="|K| \le C|x - y|^{-N}" /> を得る。<InlineMath math="x, y" /> の微分は、<InlineMath math="a" /> に <InlineMath math="\xi" /> の多項式や <InlineMath math="\partial_x" /> をかけた記号（クラスが少し大きくなるだけ）を作るので、同じ評価が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 5.2-3 の核について、Theorem 5.2-2 の減衰の評価を、具体的な数値で確かめます。</p>

            <ContentBox type="example" title="Example 5.2-4 (核の評価の確認)">
                <p>Example 5.2-3 の <InlineMath math="K(x, y) = \dfrac{1}{2}e^{-|x - y|}" /> では、<InlineMath math="|x - y| = 5" /> で <InlineMath math="K = \dfrac{1}{2}e^{-5} \approx 0.00337" /> で、<InlineMath math="|x - y|^{-N}" />（たとえば <InlineMath math="N = 3" /> で <InlineMath math="0.008" />）で押さえられる。実際には、指数関数的に減衰し、任意のべきで評価できる。</p>
            </ContentBox>

            <p className="leading-relaxed">核が対角線の外で滑らかなことから、台の交わらない 2 つの関数の間の相互作用は、滑らかになります。これが擬局所性です。</p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (擬局所性)">
                <p><InlineMath math="\varphi, \psi \in C_c^\infty(\mathbb{R}^n)" /> で、<InlineMath math="\operatorname{supp}\varphi \cap \operatorname{supp}\psi = \emptyset" /> ならば、<InlineMath math="\varphi\operatorname{Op}(a)\psi" /> の核 <InlineMath math="\varphi(x)K(x, y)\psi(y)" /> は、<InlineMath math="C_c^\infty(\mathbb{R}^{2n})" /> に属する。特に、<InlineMath math="\varphi\operatorname{Op}(a)\psi" /> は、<InlineMath math="\mathcal{E}'" /> から <InlineMath math="C_c^\infty" /> への作用素として、滑らかにする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\operatorname{supp}\varphi \times \operatorname{supp}\psi" /> はコンパクトで、対角線と交わらない。その上で、Theorem 5.2-2 により <InlineMath math="K" /> は <InlineMath math="C^\infty" /> なので、積 <InlineMath math="\varphi(x)K(x, y)\psi(y)" /> は、コンパクト台をもつ滑らかな関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 5.2-1 の擬局所性を、デルタ関数に作用させて確かめます。</p>

            <ContentBox type="example" title="Example 5.2-5 (擬局所性の例)">
                <p><InlineMath math="a = \langle\xi\rangle^{-2}" /> の作用素 <InlineMath math="\operatorname{Op}(a)" /> を、<InlineMath math="u = \delta_0" />（原点のデルタ）に作用させる（乗数作用素は、畳み込みとして超関数にも作用する）と、<InlineMath math="\operatorname{Op}(a)\delta_0(x) = \dfrac{1}{2}e^{-|x|}" /> である。この関数は <InlineMath math="x = 0" /> で滑らかでないが、<InlineMath math="x \ne 0" /> では滑らかである。したがって、<InlineMath math="\operatorname{sing\,supp}\operatorname{Op}(a)\delta_0 = \{0\} = \operatorname{sing\,supp}\delta_0" /> で、特異台は増えない。</p>
            </ContentBox>

            <p className="leading-relaxed">擬局所性は、擬微分作用素が、特異性を「動かさない」ことを表します。</p>

            <ContentBox type="remark" title="他の定義の流儀">
                <p>ここでは、記号を <InlineMath math="x" /> の位置にかける左量子化 <InlineMath math="\operatorname{Op}(a)" /> を使いました。ほかに、右量子化（記号を積分変数 <InlineMath math="y" /> に依存させる）やワイル量子化（<InlineMath math="(x + y)/2" /> に依存させる）があり、どれも同じ作用素の類 <InlineMath math="\Psi^m_{\rho, \delta}" /> を与えますが、記号は少しずつ異なります。ワイル量子化は、記号の実数性と自己共役性が対応し、量子力学で自然です。この節の評価は、他の量子化でも、ほぼそのまま成り立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、擬微分作用素が <InlineMath math="\mathcal{S}" /> 上の連続な作用素であり、積分核が対角線の外で急減衰することを確かめました。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>擬微分作用素 <InlineMath math="\operatorname{Op}(a)u = (2\pi)^{-n}\int e^{ix \cdot \xi}a(x, \xi)\hat{u}\, d\xi" /> は、<InlineMath math="a" /> が多項式なら微分作用素である（Definition 5.2-1）。</li>
                    <li><InlineMath math="\operatorname{Op}(a)" /> は、<InlineMath math="\mathcal{S}" /> から <InlineMath math="\mathcal{S}" /> への連続な作用素である（Theorem 5.2-1）。</li>
                    <li>積分核は、対角線の外で滑らかで、急減衰する（Theorem 5.2-2）。擬局所性が従う（Corollary 5.2-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
