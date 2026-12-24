import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompositionFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">微分作用素の合成は、微分作用素です。擬微分作用素の類 <InlineMath math="\Psi^m_{\rho, \delta}" /> も、合成と随伴作用素に関して閉じています。その記号は、元の記号の微分を使った漸近展開で書かれ、最初の項は、記号の積です。この節では、合成公式、随伴作用素の記号、交換子の記号を述べ、次数 0 の擬微分作用素が <InlineMath math="L^2" /> 上で有界であることを示します。最後に、<InlineMath math="L^2" /> ベースのソボレフ空間 <InlineMath math="H^s" /> を導入し、<InlineMath math="\Psi^m" /> の作用素が <InlineMath math="H^s" /> から <InlineMath math="H^{s-m}" /> への有界作用素であることを導きます。</p>

            <p className="leading-relaxed">合成公式の証明は、振動積分の技術を必要とするので、ここでは、方針を述べ、要点を示す形で証明を与えます（証明の概略）。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合成公式</h2>

            <ContentBox type="theorem" title="Theorem 5.3-1 (合成公式)">
                <p><InlineMath math="a \in S^{m_1}_{\rho, \delta}" />、<InlineMath math="b \in S^{m_2}_{\rho, \delta}" /> とする。このとき、<InlineMath math="\operatorname{Op}(a)\operatorname{Op}(b) = \operatorname{Op}(c)" /> となる記号 <InlineMath math="c \in S^{m_1 + m_2}_{\rho, \delta}" /> があり、次の漸近展開をもつ。</p>
                <BlockMath math="c(x, \xi) \sim \sum_\alpha\frac{1}{\alpha!}\,\partial_\xi^\alpha a(x, \xi)\;D_x^\alpha b(x, \xi)" />
                <p>ここで <InlineMath math="D_x = -i\partial_x" /> で、<InlineMath math="\alpha" /> の項は、<InlineMath math="S^{m_1 + m_2 - (\rho - \delta)|\alpha|}_{\rho, \delta}" /> に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <InlineMath math="u \in \mathcal{S}" /> に対し、<InlineMath math="\widehat{\operatorname{Op}(b)u}(\eta) = (2\pi)^{-n}\displaystyle \iint e^{-iy \cdot \eta + iy \cdot \xi}b(y, \xi)\hat{u}(\xi)\, d\xi\, dy" /> である。これを <InlineMath math="\operatorname{Op}(a)" /> の定義に代入し、<InlineMath math="\eta = \xi + \zeta" /> と変数変換すると、次の記号が得られる。</p>
                <BlockMath math="\begin{aligned} c(x, \xi) &= \frac{1}{(2\pi)^n}\iint e^{-iy \cdot \zeta} \\ &\quad \times a(x, \xi + \zeta)\,b(x + y, \xi)\, dy\, d\zeta \end{aligned}" />
                <p className="mt-2">（振動積分として解釈する。）<InlineMath math="a(x, \xi + \zeta)" /> を <InlineMath math="\zeta" /> についてテイラー展開すると、<InlineMath math="\displaystyle \sum_{|\alpha| < N}\frac{\zeta^\alpha}{\alpha!}\partial_\xi^\alpha a(x, \xi) + R_N" /> である。<InlineMath math="\zeta^\alpha e^{-iy \cdot \zeta} = (i\partial_y)^\alpha e^{-iy \cdot \zeta}" /> と部分積分により、<InlineMath math="\displaystyle \frac{1}{(2\pi)^n}\iint e^{-iy \cdot \zeta}\zeta^\alpha b(x + y, \xi)\, dy\, d\zeta = D_x^\alpha b(x, \xi)" /> で、主張の和の各項を得る。剰余項 <InlineMath math="R_N" /> は、<InlineMath math="\zeta" /> に関する積分の部分積分を繰り返し、<InlineMath math="\partial_\xi^N a \in S^{m_1 - \rho N}" />、<InlineMath math="\partial_x^Nb \in S^{m_2 + \delta N}" /> の評価を使って、<InlineMath math="S^{m_1 + m_2 - (\rho - \delta)N}_{\rho, \delta}" /> に属することが示される。詳細は省略する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.3-1 の合成公式を、1 階の微分作用素と、掛け算作用素の合成で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-1 (微分作用素の合成)">
                <p><InlineMath math="n = 1" />、<InlineMath math="a(\xi) = \xi" />、<InlineMath math="b(x) = \sin x" /> とする。<InlineMath math="\operatorname{Op}(a)\operatorname{Op}(b)u = -i(\sin x\cdot u)' = \sin x\cdot(-iu') - i\cos x\cdot u" /> なので、記号は <InlineMath math="c(x, \xi) = \xi\sin x - i\cos x" /> である。公式の最初の 2 項は、<InlineMath math="\alpha = 0" /> で <InlineMath math="\xi\sin x" />、<InlineMath math="\alpha = 1" /> で <InlineMath math="\partial_\xi a\cdot D_xb = 1\cdot(-i\cos x)" /> で、これに一致する。<InlineMath math="\partial_\xi^2a = 0" /> なので、展開は 2 項で終わる。</p>
            </ContentBox>

            <p className="leading-relaxed">合成の次は、随伴です。擬微分作用素の随伴も、再び擬微分作用素になります。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (随伴作用素)">
                <p><InlineMath math="a \in S^m_{\rho, \delta}" /> に対し、<InlineMath math="L^2" /> の内積に関する随伴 <InlineMath math="\operatorname{Op}(a)^*" /> は、<InlineMath math="\operatorname{Op}(a^*)" />、<InlineMath math="a^* \in S^m_{\rho, \delta}" /> で、次の展開をもつ。</p>
                <BlockMath math="a^*(x, \xi) \sim \sum_\alpha\frac{1}{\alpha!}\,\partial_\xi^\alpha D_x^\alpha\overline{a(x, \xi)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <InlineMath math="\langle\operatorname{Op}(a)u, v\rangle = \displaystyle \iint e^{i(x - y)\cdot\xi}a(x, \xi)u(y)\overline{v(x)}\, dy\, d\xi\,dx\,(2\pi)^{-n}" /> を、<InlineMath math="u" /> と <InlineMath math="v" /> の役割を入れ替えて読むと、<InlineMath math="\operatorname{Op}(a)^*" /> の記号 <InlineMath math="a^*(y, \xi) = (2\pi)^{-n}\displaystyle \iint e^{-ix \cdot \zeta}\overline{a(y + x, \xi + \zeta)}\, dx\, d\zeta" /> を得る。これを、Theorem 5.3-1 と同じ方法で展開すると、主張になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 5.3-1 の随伴を、1 階の作用素 <InlineMath math="c(x)\xi" /> で具体的に計算します。</p>

            <ContentBox type="example" title="Example 5.3-2 (1 階作用素の随伴)">
                <p><InlineMath math="n = 1" />、<InlineMath math="a(x, \xi) = c(x)\xi" /> とする。<InlineMath math="\operatorname{Op}(a)u = -ic\,u'" /> で、部分積分により <InlineMath math="\langle -icu', v\rangle = \langle u, -i(\bar{c}v)'\rangle" /> なので、<InlineMath math="\operatorname{Op}(a)^*v = -i(\bar{c}v)' = \bar{c}\,(-iv') - i\bar{c}'v" /> である。公式では、<InlineMath math="\alpha = 0" /> の項 <InlineMath math="\bar{c}\xi" /> と、<InlineMath math="\alpha = 1" /> の項 <InlineMath math="\partial_\xi D_x(\bar{c}\xi) = -i\bar{c}'" /> で、<InlineMath math="a^* = \bar{c}\xi - i\bar{c}'" /> となり、直接計算と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">合成公式から、交換子の次数が下がることがわかります。これが次の系です。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (交換子)">
                <p><InlineMath math="a \in S^{m_1}" />、<InlineMath math="b \in S^{m_2}" />（<InlineMath math="\rho = 1" />、<InlineMath math="\delta = 0" />）に対し、交換子 <InlineMath math="[\operatorname{Op}(a), \operatorname{Op}(b)]" /> は、<InlineMath math="\operatorname{Op}(c)" />、<InlineMath math="c \in S^{m_1 + m_2 - 1}" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &c - (-i)\{a, b\} \in S^{m_1 + m_2 - 2}, \\ &\{a, b\} = \sum_j\bigl(\partial_{\xi_j}a\,\partial_{x_j}b - \partial_{x_j}a\,\partial_{\xi_j}b\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.3-1 で <InlineMath math="\operatorname{Op}(a)\operatorname{Op}(b)" /> と <InlineMath math="\operatorname{Op}(b)\operatorname{Op}(a)" /> の記号の展開を比べる。<InlineMath math="\alpha = 0" /> の項 <InlineMath math="ab" /> は等しいので打ち消し合う。<InlineMath math="|\alpha| = 1" /> の項は、<InlineMath math="\displaystyle \sum_j\bigl(\partial_{\xi_j}a\,D_{x_j}b - \partial_{\xi_j}b\,D_{x_j}a\bigr) = -i\{a, b\}" /> である。<InlineMath math="|\alpha| \ge 2" /> の項は、<InlineMath math="S^{m_1 + m_2 - 2}" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 5.3-1 の交換子を、<InlineMath math="a = \xi" />、<InlineMath math="b = \sin x" /> で具体的に計算します。</p>

            <ContentBox type="example" title="Example 5.3-3 (交換子の計算)">
                <p><InlineMath math="a = \xi" />、<InlineMath math="b = \sin x" />（<InlineMath math="n = 1" />）では、<InlineMath math="\{a, b\} = \cos x" /> で、交換子は <InlineMath math="[\operatorname{Op}(\xi), \sin x] = -i\cos x" /> で、Example 5.3-1 の結果と一致する（展開が 2 項で終わるので、誤差項はない）。次数は <InlineMath math="m_1 + m_2 - 1 = 1 + 0 - 1 = 0" /> で、原作用素より 1 階低い。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^2" /> 有界性とソボレフ空間</h2>

            <ContentBox type="definition" title={<span>Definition 5.3-1 (ソボレフ空間 <InlineMath math="H^s" />)</span>}>
                <p><InlineMath math="s \in \mathbb{R}" /> に対し、<b>ソボレフ空間</b> <InlineMath math="H^s(\mathbb{R}^n)" /> を、<InlineMath math="u \in \mathcal{S}'" /> で <InlineMath math="\hat{u} \in L^2_{\mathrm{loc}}" /> かつ次のノルムが有限なものの全体とする。</p>
                <BlockMath math="\|u\|_{H^s} = \left(\frac{1}{(2\pi)^n}\int\langle\xi\rangle^{2s}|\hat{u}(\xi)|^2\, d\xi\right)^{1/2}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-4 (ソボレフ空間の例)">
                <p><InlineMath math="H^0 = L^2" />（プランシュレルの等式）で、<InlineMath math="H^1" /> のノルムは、<InlineMath math="\|u\|_{H^1}^2 = \|u\|_2^2 + \|u'\|_2^2" />（<InlineMath math="n = 1" />）である。<InlineMath math="\delta_0 \in H^s" /> となるのは、<InlineMath math="\displaystyle \int\langle\xi\rangle^{2s}d\xi < \infty" />、すなわち <InlineMath math="s < -1/2" />（<InlineMath math="n = 1" />）のときである。<InlineMath math="e^{-|x|}" /> は、<InlineMath math="\hat{u} = 2/(1 + \xi^2)" /> から、<InlineMath math="\langle\xi\rangle^{2s - 4}" /> が可積分、すなわち <InlineMath math="s < 3/2" /> のとき <InlineMath math="H^s" /> に属する。</p>
            </ContentBox>

            <p className="leading-relaxed">次数 0 の擬微分作用素は、<InlineMath math="L^2" /> 上の有界作用素になります。これが、擬微分作用素の理論の中心となる定理です。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.3-2 (<InlineMath math="L^2" /> 有界性)</span>}>
                <p><InlineMath math="a \in S^0_{\rho, \delta}" />（<InlineMath math="0 \le \delta < \rho \le 1" />）ならば、<InlineMath math="\operatorname{Op}(a)" /> は、<InlineMath math="L^2(\mathbb{R}^n)" /> 上の有界作用素に拡張される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) まず、<InlineMath math="a \in S^{-n-1}_{\rho, \delta}" /> の場合、核の評価（Theorem 5.2-2 と、<InlineMath math="|K(x, y)| \le C\displaystyle \int\langle\xi\rangle^{-n-1}d\xi" />）により、<InlineMath math="\displaystyle \sup_x\displaystyle \int|K|\, dy" /> と <InlineMath math="\displaystyle \sup_y\displaystyle \int|K|\, dx" /> が有限で、シューアの判定法（<InlineMath math="\displaystyle \|Tu\|_2^2 \le \sup_x\int|K|dy\cdot\sup_y\int|K|dx\cdot\|u\|_2^2" />）により有界である。したがって、<InlineMath math="S^{-\infty}" /> の作用素（平滑化作用素）は、有界である。</p>
                <p className="mt-2">一般の <InlineMath math="a \in S^0_{\rho, \delta}" /> には、<b>平方根の技巧</b>を使う。<InlineMath math="M > \sup|a|" /> をとると、<InlineMath math="M^2 - |a|^2 \ge c > 0" /> で、<InlineMath math="b_0 = (M^2 - |a|^2)^{1/2} \in S^0_{\rho, \delta}" /> である。Theorem 5.3-1 と Proposition 5.3-1 により、<InlineMath math="M^2 - \operatorname{Op}(a)^*\operatorname{Op}(a) = \operatorname{Op}(b_0)^*\operatorname{Op}(b_0) + \operatorname{Op}(r_1)" />、<InlineMath math="r_1 \in S^{-(\rho - \delta)}_{\rho, \delta}" /> である。<InlineMath math="b_0" /> を、<InlineMath math="b_1, b_2, \dots" />（次数が <InlineMath math="-(\rho - \delta)j" />）で順に補正し、<InlineMath math="b \sim \sum b_j" /> とすると、剰余を <InlineMath math="S^{-\infty}" /> に入れられる：<InlineMath math="M^2 - \operatorname{Op}(a)^*\operatorname{Op}(a) = \operatorname{Op}(b)^*\operatorname{Op}(b) + R" />（<InlineMath math="R" /> は平滑化作用素）。よって、<InlineMath math="\|\operatorname{Op}(a)u\|_2^2 = M^2\|u\|_2^2 - \|\operatorname{Op}(b)u\|_2^2 - \langle Ru, u\rangle \le (M^2 + \|R\|)\|u\|_2^2" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.3-2 の有界性を、<InlineMath math="\langle\xi\rangle^{-1}" /> を記号とする作用素で確かめます。</p>

            <ContentBox type="example" title={<span>Example 5.3-5 (<InlineMath math="\langle\xi\rangle^{-1}" /> の作用)</span>}>
                <p><InlineMath math="a = \langle\xi\rangle^{-1} \in S^{-1}" /> では、<InlineMath math="|a| \le 1" /> で、<InlineMath math="\|\operatorname{Op}(a)u\|_2 \le \|u\|_2" /> である。<InlineMath math="\|\operatorname{Op}(a)u\|_{H^1} = \|u\|_{L^2}" />（等長）で、<InlineMath math="\operatorname{Op}(a)" /> は、<InlineMath math="L^2" /> から <InlineMath math="H^1" /> への等長写像である。</p>
            </ContentBox>

            <p className="leading-relaxed">次数 <InlineMath math="m" /> の作用素は、ソボレフ空間を、次数 <InlineMath math="m" /> だけ滑らかさの低い空間に写します。これが次の系です。</p>

            <ContentBox type="corollary" title={<span>Corollary 5.3-2 (<InlineMath math="H^s" /> 上の有界性)</span>}>
                <p><InlineMath math="a \in S^m_{\rho, \delta}" /> ならば、すべての <InlineMath math="s \in \mathbb{R}" /> で、<InlineMath math="\operatorname{Op}(a)" /> は、<InlineMath math="H^s" /> から <InlineMath math="H^{s-m}" /> への有界作用素に拡張される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Lambda^t = \operatorname{Op}(\langle\xi\rangle^t)" /> とおくと、<InlineMath math="\|u\|_{H^s} = \|\Lambda^su\|_2" /> である。<InlineMath math="\Lambda^{s-m}\operatorname{Op}(a)\Lambda^{-s}" /> は、Theorem 5.3-1 により <InlineMath math="S^0_{\rho, \delta}" /> の作用素で、Theorem 5.3-2 により <InlineMath math="L^2" /> で有界である。<InlineMath math="\|\operatorname{Op}(a)u\|_{H^{s-m}} = \|\Lambda^{s-m}\operatorname{Op}(a)\Lambda^{-s}\Lambda^su\|_2 \le C\|u\|_{H^s}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 5.3-2 を、変数係数の 2 階の微分作用素に当てはめます。</p>

            <ContentBox type="example" title="Example 5.3-6 (変数係数の 2 階作用素)">
                <p><InlineMath math="P = -\dfrac{d}{dx}\bigl(c(x)\dfrac{d}{dx}\bigr) + 1" />、<InlineMath math="c(x) = 2 + \sin x" /> は、<InlineMath math="|c| \le 3" />、<InlineMath math="|c'| \le 1" /> なので、<InlineMath math="u \in H^2" /> に対し、<InlineMath math="\|Pu\|_2 \le 3\|u''\|_2 + \|u'\|_2 + \|u\|_2 \le 5\|u\|_{H^2}" /> である。したがって、<InlineMath math="P : H^2 \to L^2" /> は有界で、Corollary 5.3-2 の（<InlineMath math="m = 2" />、<InlineMath math="s = 2" />）の場合の例である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、合成公式の意味と応用を述べます。</p>

            <ContentBox type="remark" title="合成公式の意味と応用">
                <p>合成公式の最初の項が記号の積であることは、擬微分作用素の「主記号」の計算が、普通の関数の積と同じであることを意味します。補正項が、<InlineMath math="\rho - \delta" /> だけ次数が下がることから、交換子は、1 階低い作用素になります。この性質は、偏微分方程式で、変数係数を「凍結」して近似する方法や、エネルギー評価（交換子の評価による）の基礎です。<InlineMath math="L^2" /> 有界性（カルデロン＝ヴァイヤンクールの定理）は、<InlineMath math="\rho = \delta" /> の場合（<InlineMath math="\delta < 1" />）にも成り立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、擬微分作用素が、合成と随伴で閉じていることと、ソボレフ空間上の有界性を確かめました。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>合成の記号は、<InlineMath math="c \sim \sum\frac{1}{\alpha!}\partial_\xi^\alpha a\,D_x^\alpha b" /> で、最初の項は積 <InlineMath math="ab" /> である（Theorem 5.3-1、証明は概略）。</li>
                    <li>随伴の記号は、<InlineMath math="a^* \sim \sum\frac{1}{\alpha!}\partial_\xi^\alpha D_x^\alpha\bar{a}" /> で、交換子の主記号は <InlineMath math="-i\{a, b\}" /> である（Proposition 5.3-1、Corollary 5.3-1）。</li>
                    <li><InlineMath math="S^0_{\rho, \delta}" /> の作用素は <InlineMath math="L^2" /> で有界で、<InlineMath math="\Psi^m" /> の作用素は <InlineMath math="H^s \to H^{s-m}" /> で有界である（Theorem 5.3-2、Corollary 5.3-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
