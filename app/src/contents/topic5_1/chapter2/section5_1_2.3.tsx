import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CharactersAndGelfandTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed"><InlineMath math="\mathbb{R}" /> のフーリエ変換は、指数関数 <InlineMath math="e^{ix\xi}" /> との積分で定義されます。これらの指数関数は、<InlineMath math="e^{i(x + y)\xi} = e^{ix\xi}e^{iy\xi}" /> を満たす、連続な群準同型 <InlineMath math="\mathbb{R} \to S^1" /> です。一般の LCA 群 <InlineMath math="G" /> では、この役割を、指標が担います。この節では、指標の全体 <InlineMath math="\hat{G}" />（双対群）を定義し、<InlineMath math="L^1(G)" /> の乗法的線形汎関数（ゲルファント指標）が、ちょうど <InlineMath math="\hat{G}" /> に対応することを、バナッハ環の理論で示します。</p>

            <p className="leading-relaxed">ここで、<InlineMath math="S^1 = \{z \in \mathbb{C} : |z| = 1\}" /> は、乗法に関する単位円周です。群 <InlineMath math="G" /> は、前の節と同じく、第二可算な LCA 群で、加法で書きます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指標と双対群</h2>

            <ContentBox type="definition" title="Definition 2.3-1 (指標と双対群)">
                <p><InlineMath math="G" /> の<b>指標</b>（しひょう、character）とは、連続な群準同型 <InlineMath math="\chi : G \to S^1" /> をいう。指標の全体は、点ごとの積 <InlineMath math="(\chi\chi')(x) = \chi(x)\chi'(x)" /> に関して群をなし、これを <InlineMath math="G" /> の<b>双対群</b>（そうついぐん、dual group）といい、<InlineMath math="\hat{G}" /> で表す。<InlineMath math="\hat{G}" /> には、コンパクト集合上の一様収束の位相（コンパクト開位相）を与える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (有限巡回群の指標)">
                <p><InlineMath math="G = \mathbb{Z}/n\mathbb{Z}" /> とする。<InlineMath math="\chi" /> は、<InlineMath math="\chi(1) = \omega" /> で決まり、<InlineMath math="\omega^n = \chi(n) = 1" /> から <InlineMath math="\omega" /> は 1 の <InlineMath math="n" /> 乗根である。<InlineMath math="\chi_k(j) = e^{2\pi i jk/n}" />（<InlineMath math="k = 0, \dots, n - 1" />）が、すべての指標で、<InlineMath math="\hat{G} \cong \mathbb{Z}/n\mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">実数直線の指標は、指数関数に限られます。次の命題で、それを確かめます。</p>

            <ContentBox type="proposition" title={<span>Proposition 2.3-1 (<InlineMath math="\mathbb{R}" /> の指標)</span>}>
                <p><InlineMath math="\mathbb{R}" /> の指標は、ある <InlineMath math="\xi \in \mathbb{R}" /> により <InlineMath math="\chi_\xi(x) = e^{ix\xi}" /> と書ける。対応 <InlineMath math="\xi \mapsto \chi_\xi" /> は、<InlineMath math="\mathbb{R}" /> から <InlineMath math="\hat{\mathbb{R}}" /> への群の同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi" /> を指標とする。<InlineMath math="\chi(0) = 1" /> と連続性により、<InlineMath math="\displaystyle \int_0^a \chi(t)\, dt \ne 0" /> となる <InlineMath math="a > 0" /> がある。<InlineMath math="\displaystyle \chi(x)\displaystyle \int_0^a \chi(t)\, dt = \int_x^{x + a} \chi(t)\, dt" /> で、右辺は <InlineMath math="x" /> について微分可能なので、<InlineMath math="\chi" /> も微分可能である。<InlineMath math="\chi(x + h) = \chi(x)\chi(h)" /> から <InlineMath math="\chi'(x) = \chi'(0)\chi(x)" /> で、<InlineMath math="\chi(x) = e^{cx}" />（<InlineMath math="c = \chi'(0)" />）である。<InlineMath math="|\chi| = 1" /> から <InlineMath math="c" /> は純虚数で、<InlineMath math="c = i\xi" />（<InlineMath math="\xi \in \mathbb{R}" />）である。<InlineMath math="\chi_\xi\chi_\eta = \chi_{\xi + \eta}" /> から、対応は準同型で、単射・全射も明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">他の群の場合も、同様に調べます。</p>

            <ContentBox type="example" title="Example 2.3-2 (円周群と整数群の双対)">
                <p><InlineMath math="G = \mathbb{T} = \mathbb{R}/2\pi\mathbb{Z}" /> の指標は、商写像との合成で <InlineMath math="\mathbb{R}" /> の指標になる。したがって <InlineMath math="e^{ix\xi}" /> の形で、周期 <InlineMath math="2\pi" /> から <InlineMath math="\xi \in \mathbb{Z}" /> である。よって <InlineMath math="\hat{\mathbb{T}} \cong \mathbb{Z}" /> である。逆に、<InlineMath math="G = \mathbb{Z}" /> の指標は <InlineMath math="\chi(1) = e^{it}" /> で決まり、<InlineMath math="\hat{\mathbb{Z}} \cong \mathbb{T}" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フーリエ変換とゲルファント指標</h2>

            <ContentBox type="definition" title="Definition 2.3-2 (フーリエ変換)">
                <p><InlineMath math="f \in L^1(G)" /> に対し、<InlineMath math="f" /> の<b>フーリエ変換</b> <InlineMath math="\hat{f} : \hat{G} \to \mathbb{C}" /> を、次で定める。</p>
                <BlockMath math="\hat{f}(\chi) = \int_G f(x)\, \overline{\chi(x)}\, dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (離散フーリエ変換)">
                <p><InlineMath math="G = \mathbb{Z}/4\mathbb{Z}" />、<InlineMath math="f = (1, 2, 3, 4)" /> とする。<InlineMath math="\displaystyle \hat{f}(k) = \displaystyle \sum_{j=0}^{3} f(j)\, e^{-2\pi i jk/4}" /> を計算すると、<InlineMath math="\hat{f}(0) = 10" />、<InlineMath math="\hat{f}(1) = -2 + 2i" />、<InlineMath math="\hat{f}(2) = -2" />、<InlineMath math="\hat{f}(3) = -2 - 2i" /> である。二乗和は、<InlineMath math="\displaystyle \sum_k |\hat{f}(k)|^2 = 100 + 8 + 4 + 8 = 120" /> で、<InlineMath math="\displaystyle 4 \displaystyle \sum_j |f(j)|^2 = 4 \cdot 30 = 120" /> と一致する。<InlineMath math="G = \mathbb{R}" /> では、<InlineMath math="\hat{f}(\xi) = \int f(x) e^{-ix\xi}\, dx" /> で、第 1 章のフーリエ変換と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">フーリエ変換が畳み込みを積に変えることを、次の命題で示します。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (変換の基本性質)">
                <p><InlineMath math="f, g \in L^1(G)" />、<InlineMath math="\chi \in \hat{G}" /> とする。次が成り立つ。</p>
                <BlockMath math="|\hat{f}(\chi)| \le \|f\|_1, \qquad \widehat{f * g}(\chi) = \hat{f}(\chi)\, \hat{g}(\chi)" />
                <p>また、<InlineMath math="\hat{f}" /> は <InlineMath math="\hat{G}" /> 上で連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第 1 式の不等式は、<InlineMath math="|\chi| = 1" /> から明らかである。畳み込みの式は、フビニの定理と変数変換 <InlineMath math="x \mapsto x + y" /> で、次のように示される。</p>
                <BlockMath math="\begin{aligned} \widehat{f * g}(\chi) &= \iint f(y) g(x - y) \overline{\chi(x)}\, dy\, dx \\ &= \int f(y) \overline{\chi(y)}\, dy \int g(z) \overline{\chi(z)}\, dz \end{aligned}" />
                <p className="mt-2">連続性を示す。<InlineMath math="\chi_\alpha \to \chi" />（コンパクト集合上で一様）とし、<InlineMath math="\varepsilon > 0" /> に対し、コンパクト集合 <InlineMath math="K" /> を <InlineMath math="\displaystyle \int_{G \setminus K} |f| < \varepsilon" /> ととる。<InlineMath math="K" /> 上で <InlineMath math="\chi_\alpha \to \chi" /> は一様なので、<InlineMath math="\displaystyle |\hat{f}(\chi_\alpha) - \hat{f}(\chi)| \le \|f\|_1 \sup_K |\chi_\alpha - \chi| + 2\varepsilon" /> である。<InlineMath math="\alpha" /> について上極限をとると <InlineMath math="2\varepsilon" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整数群で、この性質を確かめます。</p>

            <ContentBox type="example" title="Example 2.3-4 (たたみ込みと変換の積)">
                <p><InlineMath math="G = \mathbb{Z}" />、<InlineMath math="f = (1, 2)" />、<InlineMath math="g = (1, 3)" />（Example 2.2-1）、<InlineMath math="\chi_t(m) = e^{imt}" /> とする。<InlineMath math="\hat{f}(\chi_t) = 1 + 2e^{-it}" />、<InlineMath math="\hat{g}(\chi_t) = 1 + 3e^{-it}" /> で、積は <InlineMath math="1 + 5e^{-it} + 6e^{-2it}" /> である。これは、<InlineMath math="f * g = (1, 5, 6)" /> の変換と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、バナッハ環の言葉で、<InlineMath math="\hat{G}" /> の別の描写を与えます。</p>

            <ContentBox type="definition" title="Definition 2.3-3 (ゲルファント指標)">
                <p>可換なバナッハ環 <InlineMath math="A" /> の<b>ゲルファント指標</b>（Gelfand character）とは、零でない代数準同型 <InlineMath math="\varphi : A \to \mathbb{C}" />（線形で <InlineMath math="\varphi(ab) = \varphi(a)\varphi(b)" />）をいう。その全体 <InlineMath math="\Delta(A)" /> に、汎弱位相（<InlineMath math="A^*" /> の弱 * 位相）を与える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-5 (有限次元の例)">
                <p><InlineMath math="A = \mathbb{C}^2" />（成分ごとの積）は、可換なバナッハ環で、ゲルファント指標は、2 つの座標射影 <InlineMath math="\varphi_1(a) = a_1" />、<InlineMath math="\varphi_2(a) = a_2" /> だけである。<InlineMath math="\varphi(e_1)\varphi(e_2) = \varphi(e_1e_2) = 0" /> と <InlineMath math="\varphi(e_i)^2 = \varphi(e_i)" /> から、<InlineMath math="(\varphi(e_1), \varphi(e_2)) \in \{(1, 0), (0, 1)\}" /> だからである。</p>
            </ContentBox>

            <p className="leading-relaxed">次の補題は、ゲルファント指標が自動的に有界になることを示します。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (ゲルファント指標の有界性)">
                <p><InlineMath math="A" /> を可換なバナッハ環、<InlineMath math="\varphi \in \Delta(A)" /> とする。すべての <InlineMath math="a \in A" /> について <InlineMath math="|\varphi(a)| \le \|a\|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\varphi(a)| > \|a\|" /> となる <InlineMath math="a" /> があるとする。<InlineMath math="b = a/\varphi(a)" /> とおくと、<InlineMath math="\varphi(b) = 1" />、<InlineMath math="\|b\| < 1" /> である。単位元を付加した環 <InlineMath math="A \oplus \mathbb{C}" />（ノルムは <InlineMath math="\|a\| + |\lambda|" />）で、<InlineMath math="\tilde\varphi(a + \lambda) = \varphi(a) + \lambda" /> は、準同型である。ノイマン級数 <InlineMath math="\displaystyle \sum_{k \ge 0} b^k" />（<InlineMath math="b^0" /> は単位元）が収束するので、<InlineMath math="1 - b" /> は可逆である。可逆元の像は 0 でないが、<InlineMath math="\tilde\varphi(1 - b) = 1 - \varphi(b) = 0" /> で矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いよいよ、ゲルファント指標と群の指標の対応を示します。</p>

            <ContentBox type="theorem" title={<span>Theorem 2.3-1 (<InlineMath math="\Delta(L^1(G))" /> と <InlineMath math="\hat{G}" />)</span>}>
                <p><InlineMath math="\chi \mapsto \varphi_\chi" />、<InlineMath math="\varphi_\chi(f) = \hat{f}(\chi)" /> は、<InlineMath math="\hat{G}" /> から <InlineMath math="\Delta(L^1(G))" /> への全単射である。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。群の指標 <InlineMath math="\chi" /> から、<InlineMath math="f \mapsto \hat{f}(\chi)" /> がゲルファント指標になることは、Proposition 2.3-2 から従います。逆に、ゲルファント指標は <InlineMath math="L^1(G)" /> 上の有界な線形汎関数なので、<InlineMath math="L^\infty(G)" /> の元で表されます。畳み込みとの可換性から、その元が指標になることを示します。</p>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.3-2 により、<InlineMath math="\varphi_\chi" /> は、準同型で、<InlineMath math="\hat{G}" /> の元の像として有界である。零でないことは、正の有限測度をもつコンパクト集合 <InlineMath math="K" /> に対し、<InlineMath math="f = \chi\mathbf{1}_K" /> とおくと <InlineMath math="\varphi_\chi(f) = |K| \ne 0" /> となることから従う。</p>
                <p className="mt-2"><b>単射</b>：<InlineMath math="\varphi_\chi = \varphi_{\chi'}" /> なら、すべての <InlineMath math="f \in L^1" /> で <InlineMath math="\displaystyle \int f(\overline{\chi} - \overline{\chi'})\, dx = 0" /> で、<InlineMath math="\chi = \chi'" /> がほとんどすべての点で成り立つ。両者は連続なので、すべての点で成り立つ。</p>
                <p className="mt-2"><b>全射</b>：<InlineMath math="\varphi \in \Delta(L^1(G))" /> とする。Lemma 2.3-1 により <InlineMath math="\|\varphi\| \le 1" /> である。<InlineMath math="G" /> は第二可算なので <InlineMath math="\sigma" /> コンパクトで、測度は <InlineMath math="\sigma" /> 有限である。3-3 測度論 §7.5 により、<InlineMath math="h \in L^\infty(G)" />、<InlineMath math="\|h\|_\infty \le 1" /> が存在して <InlineMath math="\varphi(f) = \displaystyle \int f(x) h(x)\, dx" /> と書ける。<InlineMath math="\varphi(g) \ne 0" /> となる <InlineMath math="g" /> を 1 つ固定する。</p>
                <p className="mt-2"><InlineMath math="\varphi(f * g) = \varphi(f)\varphi(g)" /> の両辺をフビニの定理で書き直すと、<InlineMath math="\displaystyle \int f(y) \Bigl( \int g(x) h(x + y)\, dx - h(y)\varphi(g) \Bigr) dy = 0" /> がすべての <InlineMath math="f \in L^1" /> で成り立つ。よって、ほとんどすべての <InlineMath math="y" /> で、次が成り立つ。</p>
                <BlockMath math="h(y)\varphi(g) = \int g(x)\, h(x + y)\, dx" />
                <p className="mt-2">右辺は、<InlineMath math="y" /> の連続関数である（<InlineMath math="|\text{右辺の差}| \le \|\tau g - g\|_1 \|h\|_\infty" /> と Proposition 2.2-1 による）。したがって、<InlineMath math="h" /> はほとんどすべての点で連続関数に等しく、以下 <InlineMath math="h" /> を、その連続な版とすると、上の式は、すべての <InlineMath math="y" /> で成り立つ。この式の右辺で <InlineMath math="x \mapsto x - z" /> と平行移動すれば、<InlineMath math="h(y + z)\varphi(g) = h(y)h(z)\varphi(g)" />、すなわち <InlineMath math="h(y + z) = h(y)h(z)" /> を得る。<InlineMath math="|h| \le 1" /> で、<InlineMath math="h(y_0) = 0" /> とすると、すべての <InlineMath math="y" /> で <InlineMath math="h(y) = h(y_0)h(y - y_0) = 0" /> となり <InlineMath math="\varphi = 0" /> に反するので、<InlineMath math="h" /> は零点をもたない。<InlineMath math="h(-y) = 1/h(y)" /> と <InlineMath math="|h(\pm y)| \le 1" /> から <InlineMath math="|h| = 1" /> である。よって <InlineMath math="\overline{h}" /> は指標で、<InlineMath math="\varphi = \varphi_{\overline{h}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整数群の場合に、ゲルファント指標を具体的に求めます。</p>

            <ContentBox type="example" title={<span>Example 2.3-6 (<InlineMath math="\ell^1(\mathbb{Z})" /> のゲルファント指標)</span>}>
                <p><InlineMath math="G = \mathbb{Z}" /> では、<InlineMath math="\ell^1(\mathbb{Z})" /> の元は、<InlineMath math="\displaystyle f = \sum_m f(m)\delta_m" /> で、<InlineMath math="\delta_m * \delta_n = \delta_{m+n}" /> である。ゲルファント指標は、<InlineMath math="\varphi(\delta_1) = z" /> で決まり、<InlineMath math="\varphi(\delta_{-1}) = 1/z" /> から、<InlineMath math="|z| \le 1" /> と <InlineMath math="|1/z| \le 1" /> により <InlineMath math="|z| = 1" /> である。<InlineMath math="\displaystyle \varphi(f) = \displaystyle \sum_m f(m) z^m" />（<InlineMath math="z \in S^1" />）で、<InlineMath math="\Delta(\ell^1(\mathbb{Z})) \cong \mathbb{T}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ゲルファント指標の空間の位相的な性質を、バナッハ＝アラオグルの定理を使って調べます。</p>

            <ContentBox type="theorem" title={<span>Theorem 2.3-2 (<InlineMath math="\hat{G}" /> は局所コンパクト)</span>}>
                <p><InlineMath math="\Delta(L^1(G))" /> に汎弱位相を入れると、局所コンパクトハウスドルフ空間となり、各 <InlineMath math="f \in L^1(G)" /> について、<InlineMath math="\hat{f}" /> は無限遠で 0 に近づく連続関数（<InlineMath math="\hat{f} \in C_0(\hat{G})" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B = \{\varphi \in (L^1)^* : \|\varphi\| \le 1\}" /> は、汎弱位相でコンパクト（バナッハ＝アラオグルの定理、4-1 関数解析 §5.4）で、ハウスドルフである。<InlineMath math="\Delta \cup \{0\}" /> は、条件 <InlineMath math="\varphi(f * g) = \varphi(f)\varphi(g)" /> が汎弱連続な条件の共通部分で、<InlineMath math="B" /> の閉集合であり、コンパクトである。<InlineMath math="\Delta = (\Delta \cup \{0\}) \setminus \{0\}" /> は、コンパクトハウスドルフ空間の開部分集合として、局所コンパクトハウスドルフである。<InlineMath math="\hat{f}(\varphi) = \varphi(f)" /> は、汎弱位相の定義から <InlineMath math="\Delta \cup \{0\}" /> 上連続で、<InlineMath math="\varphi = 0" /> で値 0 をとる。したがって <InlineMath math="\hat{f} \in C_0(\Delta)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理が、既知の事実を含むことを確かめます。</p>

            <ContentBox type="example" title="Example 2.3-7 (リーマン＝ルベーグの補題の一般化)">
                <p><InlineMath math="G = \mathbb{R}" /> では、Theorem 2.3-2 は、3-4 フーリエ解析 の Theorem 3.1-1 のリーマン＝ルベーグの補題 <InlineMath math="\hat{f}(\xi) \to 0" />（<InlineMath math="|\xi| \to \infty" />）を含む。<InlineMath math="G = \mathbb{Z}" /> では、<InlineMath math="\hat{f}(t) = \sum f(m)e^{-imt}" /> は <InlineMath math="\mathbb{T}" /> 上の連続関数で、<InlineMath math="\mathbb{T}" /> はコンパクトなので、0 への収束の条件は空である。一方、<InlineMath math="G = \mathbb{T}" /> では、<InlineMath math="\hat{f}(m) \to 0" />（<InlineMath math="|m| \to \infty" />）は、フーリエ係数の消滅を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">位相についての注意を、補足します。</p>

            <ContentBox type="remark" title="ゲルファントの位相と双対群の位相">
                <p>Theorem 2.3-2 の位相は、汎弱位相で、<InlineMath math="\hat{G}" /> のコンパクト開位相と一致することを示せます（<InlineMath math="L^1" /> の関数の平行移動の連続性と、コンパクト集合上の一様性から従います）。また、積と逆元が連続で、<InlineMath math="\hat{G}" /> は、LCA 群になります。ここでは、結果だけを述べ、証明は省きました。次の節では、<InlineMath math="G" /> の構造と <InlineMath math="\hat{G}" /> の構造の対応（ポントリャーギン双対性）を調べます。<InlineMath math="\mathbb{R}" /> の場合に、<InlineMath math="\hat{\mathbb{R}} \cong \mathbb{R}" /> で、変換の定義が、第 1 章のものと一致することを、Proposition 2.3-1 で見ました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、<InlineMath math="L^1(G)" /> の「スペクトル」が、双対群 <InlineMath math="\hat{G}" /> そのものであることを確かめました。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指標は連続な準同型 <InlineMath math="G \to S^1" /> で、その全体が双対群 <InlineMath math="\hat{G}" /> である（Definition 2.3-1）。</li>
                    <li><InlineMath math="\hat{\mathbb{R}} \cong \mathbb{R}" />、<InlineMath math="\hat{\mathbb{T}} \cong \mathbb{Z}" />、<InlineMath math="\hat{\mathbb{Z}} \cong \mathbb{T}" />、<InlineMath math="\widehat{\mathbb{Z}/n} \cong \mathbb{Z}/n" /> である（Proposition 2.3-1、Example 2.3-2、Example 2.3-1）。</li>
                    <li>フーリエ変換は畳み込みを積に変える（Proposition 2.3-2）。</li>
                    <li><InlineMath math="L^1(G)" /> のゲルファント指標は、<InlineMath math="\hat{G}" /> の元と 1 対 1 に対応する（Theorem 2.3-1）。</li>
                    <li><InlineMath math="\hat{G}" /> は局所コンパクトで、<InlineMath math="\hat{f} \in C_0(\hat{G})" /> である（Theorem 2.3-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
