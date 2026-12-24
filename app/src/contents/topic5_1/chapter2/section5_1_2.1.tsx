import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH21 } from '../figures/Figures';

export default function LocallyCompactGroupsHaarMeasure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 1 章では、<InlineMath math="\mathbb{R}^n" /> 上のフーリエ変換を、関数空間の間の写像として調べました。この章では、フーリエ変換が定義できる舞台を、<InlineMath math="\mathbb{R}^n" /> から、より一般の群へ広げます。<InlineMath math="\mathbb{R}^n" /> でフーリエ変換が働く理由は、平行移動に関して不変な測度（ルベーグ測度）と、積分の変数変換 <InlineMath math="\int f(x + y)\, dx = \int f(x)\, dx" /> があることです。これらを一般の群で実現するものが、ハール測度です。</p>

            <p className="leading-relaxed">この節では、位相群と局所コンパクト群を定義し、ハール測度の存在と一意性を示します。ハール測度が、群の作用に関する不変性を満たすことと、非可換な群では右不変性が一般には成り立たないこと（モジュラー関数）を、例で確かめます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所コンパクト群</h2>

            <ContentBox type="definition" title="Definition 2.1-1 (位相群と局所コンパクト群)">
                <p>群 <InlineMath math="G" /> が<b>位相群</b>（いそうぐん、topological group）であるとは、<InlineMath math="G" /> にハウスドルフ位相が与えられ、積 <InlineMath math="(x, y) \mapsto xy" /> と逆元 <InlineMath math="x \mapsto x^{-1}" /> が連続であることをいう。位相群 <InlineMath math="G" /> が<b>局所コンパクト群</b>（locally compact group）であるとは、単位元 <InlineMath math="e" /> がコンパクトな近傍をもつことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (局所コンパクト群の例)">
                <p>次は、局所コンパクト群である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>加法群 <InlineMath math="\mathbb{R}^n" />（通常の位相）。</li>
                    <li>整数のなす加法群 <InlineMath math="\mathbb{Z}" />（離散位相）。離散位相では、1 点がコンパクトな近傍である。</li>
                    <li>円周群 <InlineMath math="\mathbb{T} = \mathbb{R}/2\pi\mathbb{Z}" />。コンパクトである。</li>
                    <li>乗法群 <InlineMath math="\mathbb{R}^\times = \mathbb{R} \setminus \{0\}" />（<InlineMath math="\mathbb{R}" /> の相対位相）。</li>
                    <li>一般線形群 <InlineMath math="GL_n(\mathbb{R})" />（<InlineMath math="\mathbb{R}^{n^2}" /> の開部分集合としての位相）。</li>
                    <li><InlineMath math="ax + b" /> 群 <InlineMath math="G = \{(a, b) : a > 0,\ b \in \mathbb{R}\}" />。積を <InlineMath math="(a, b)(a', b') = (aa', ab' + b)" /> で定める。これは、直線 <InlineMath math="x \mapsto ax + b" /> の合成のなす群である。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">上の例のうち、最初の 4 つは可換群で、最後の 2 つは非可換群です。以下、<InlineMath math="G" /> は、可算個の開集合からなる基をもつ（第二可算な）局所コンパクト群とします。この仮定により、フビニの定理が使え、また、ボレル集合の議論が簡単になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハール測度</h2>

            <ContentBox type="definition" title="Definition 2.1-2 (ハール測度)">
                <p><InlineMath math="G" /> のボレル集合上の測度 <InlineMath math="\mu" /> が<b>ラドン測度</b>であるとは、コンパクト集合上で有限であり、ボレル集合に対して外部正則、開集合に対して内部正則であることをいう。零でないラドン測度 <InlineMath math="\mu" /> が<b>左ハール測度</b>（left Haar measure）であるとは、すべてのボレル集合 <InlineMath math="E" /> と <InlineMath math="x \in G" /> について、次が成り立つことをいう。</p>
                <BlockMath math="\mu(xE) = \mu(E)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (ハール測度の例)">
                <p><InlineMath math="\mathbb{R}^n" /> のルベーグ測度、<InlineMath math="\mathbb{Z}" /> の数え上げ測度、<InlineMath math="\mathbb{T}" /> の <InlineMath math="d\theta" /> は、ハール測度である。<InlineMath math="\mathbb{R}^\times" /> では <InlineMath math="dx/|x|" /> が、ハール測度である。実際、<InlineMath math="c \in \mathbb{R}^\times" /> に対し <InlineMath math="x \mapsto cx" /> で <InlineMath math="d(cx)/|cx| = dx/|x|" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.1-3 (<InlineMath math="ax + b" /> 群の左ハール測度)</span>}>
                <p><InlineMath math="ax + b" /> 群で、<InlineMath math="d\mu = a^{-2}\, da\, db" /> は、左ハール測度である。実際、左から <InlineMath math="(a_0, b_0)" /> をかけると、<InlineMath math="(a, b) \mapsto (a_0 a,\ a_0 b + b_0)" /> で、<InlineMath math="da' = a_0\, da" />、<InlineMath math="db' = a_0\, db" />、<InlineMath math="a'^2 = a_0^2 a^2" /> なので、<InlineMath math="a'^{-2}\, da'\, db' = a^{-2}\, da\, db" /> である。</p>
                <p>数値で確かめる。<InlineMath math="E = [1, 2] \times [0, 1]" /> とすると、<InlineMath math="\displaystyle \mu(E) = \displaystyle \int_1^2 a^{-2}\, da \cdot 1 = \frac{1}{2}" /> である。<InlineMath math="(2, 1)" /> を左からかけた像 <InlineMath math="(2, 1)E" /> は、<InlineMath math="[2, 4] \times [1, 3]" /> で、次が成り立つ。</p>
                <BlockMath math="\mu\bigl((2, 1)E\bigr) = \int_2^4 \frac{da}{a^2} \cdot 2 = \Bigl(\frac{1}{2} - \frac{1}{4}\Bigr) \cdot 2 = \frac{1}{2}" />
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<><InlineMath math="ax + b" /> 群の長方形 <InlineMath math="E = [1, 2] \times [0, 1]" /> と、左から <InlineMath math="(2, 1)" /> をかけた像 <InlineMath math="[2, 4] \times [1, 3]" />。左ハール測度 <InlineMath math="a^{-2}\, da\, db" /> で測ると、どちらも <InlineMath math="1/2" /> である。</>}>
                <FigH21 />
            </Figure>

            <p className="leading-relaxed">ハール測度は、存在して、定数倍を除き一意に定まります。これが、「群上の積分」を考えられる理由です。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (ハール測度の存在と一意性)">
                <p>局所コンパクト群 <InlineMath math="G" /> には、左ハール測度が存在する。また、2 つの左ハール測度 <InlineMath math="\mu" />、<InlineMath math="\nu" /> に対し、ある定数 <InlineMath math="c > 0" /> が存在して <InlineMath math="\mu = c\nu" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <b>存在</b>は、次の方針で示される。<InlineMath math="C_c^+" /> を、非負で零でない連続関数でコンパクト台をもつものの全体とする。<InlineMath math="f, \varphi \in C_c^+" /> に対し、<InlineMath math="(f : \varphi)" /> を、<InlineMath math="\displaystyle f \le \sum_j c_j\, \varphi(x_j^{-1} \cdot)" /> となる有限和の係数の和 <InlineMath math="\sum c_j" /> の下限とし、<InlineMath math="f_0 \in C_c^+" /> を固定して <InlineMath math="I_\varphi(f) = (f : \varphi)/(f_0 : \varphi)" /> とおく。<InlineMath math="I_\varphi" /> は、左不変で劣加法的（れっかほうてき）で（すなわち <InlineMath math="I_\varphi(f + g) \le I_\varphi(f) + I_\varphi(g)" /> を満たし）、<InlineMath math="(f_0 : f)^{-1} \le I_\varphi(f) \le (f : f_0)" /> を満たす。右辺と左辺で与えられる区間の積は、チコノフの定理により、コンパクトである。<InlineMath math="\varphi" /> の台を単位元に縮めた列の集積点をとると、加法的で左不変な線形汎関数 <InlineMath math="I" /> が得られる。4-1 関数解析 の Theorem 5.2-4（コンパクト集合上の正の線形汎関数の表現）の証明は、台がコンパクトな連続関数にそのまま通用し、局所コンパクト空間上のリース＝マルコフの表現定理が得られる。これにより、<InlineMath math="I" /> は、ラドン測度 <InlineMath math="\mu" /> を表す。</p>
                <p className="mt-2"><b>一意性</b>を示す。<InlineMath math="\mu" />、<InlineMath math="\nu" /> を左ハール測度とし、<InlineMath math="f, g \in C_c^+" /> をとる。<InlineMath math="\mu" /> の左不変性（<InlineMath math="f(x) = f(yx')" /> の置換）、フビニの定理、<InlineMath math="\nu" /> の左不変性を順に使うと、次を得る。</p>
                <BlockMath math="\begin{aligned} \int g\, d\nu \int f\, d\mu &= \iint g(y) f(x)\, d\mu(x)\, d\nu(y) \\ &= \iint g(y) f(yx)\, d\mu(x)\, d\nu(y) \\ &= \iint g(x^{-1} y) f(y)\, d\nu(y)\, d\mu(x) \\ &= \int f(y) \Bigl( \int g(x^{-1} y)\, d\mu(x) \Bigr) d\nu(y) \end{aligned}" />
                <p className="mt-2">最後の括弧は、<InlineMath math="\mu" /> の左不変性（<InlineMath math="x \mapsto yx" />）により、<InlineMath math="y" /> によらない定数 <InlineMath math="c_g = \displaystyle \int g(x^{-1})\, d\mu(x)" /> に等しい。よって <InlineMath math="\displaystyle \int g\, d\nu \int f\, d\mu = c_g \int f\, d\nu" /> で、<InlineMath math="g" /> を 1 つ固定すれば、<InlineMath math="\int f\, d\mu = c \int f\, d\nu" />（<InlineMath math="c = c_g / \int g\, d\nu" />）が、すべての <InlineMath math="f" /> で成り立つ。上の局所コンパクト版の一意性により、<InlineMath math="\mu = c\nu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">左ハール測度は、右から群の元をかけた集合では、不変になるとは限りません。そのずれを測るものが、モジュラー関数です。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (モジュラー関数)">
                <p><InlineMath math="\mu" /> を左ハール測度とする。各 <InlineMath math="x \in G" /> に対し、<InlineMath math="\mu_x(E) = \mu(Ex)" /> も左ハール測度で、定数 <InlineMath math="\Delta(x) > 0" /> が存在して <InlineMath math="\mu(Ex) = \Delta(x)\, \mu(E)" /> である。<InlineMath math="\Delta : G \to \mathbb{R}_{>0}" /> は、群の準同型である。<InlineMath math="G" /> が可換、またはコンパクトならば、<InlineMath math="\Delta \equiv 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu_x(yE) = \mu(yEx) = \mu(Ex) = \mu_x(E)" /> なので、<InlineMath math="\mu_x" /> は左ハール測度である。Theorem 2.1-1 により、<InlineMath math="\mu_x = \Delta(x)\mu" /> となる定数 <InlineMath math="\Delta(x) > 0" /> がある。<InlineMath math="\mu(Exy) = \Delta(y)\mu(Ex) = \Delta(y)\Delta(x)\mu(E)" /> から、<InlineMath math="\Delta" /> は準同型である。可換のとき <InlineMath math="Ex = xE" /> なので <InlineMath math="\Delta(x) = 1" /> である。<InlineMath math="G" /> がコンパクトのとき、<InlineMath math="0 < \mu(G) < \infty" /> で、<InlineMath math="Gx = G" /> なので、<InlineMath math="\mu(G) = \Delta(x)\mu(G)" /> から <InlineMath math="\Delta(x) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="ax + b" /> 群で、右不変性が成り立たないことを、数値で確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.1-4 (<InlineMath math="ax + b" /> 群のモジュラー関数)</span>}>
                <p>Example 2.1-3 の <InlineMath math="E = [1, 2] \times [0, 1]" /> を、右から <InlineMath math="(a_0, b_0) = (2, 1)" /> にかける。<InlineMath math="(a, b)(2, 1) = (2a,\ a + b)" /> なので、像は <InlineMath math="a' \in [2, 4]" />、<InlineMath math="b' \in [a'/2,\ a'/2 + 1]" /> の平行四辺形で、<InlineMath math="\mu" /> で測ると <InlineMath math="\displaystyle \int_2^4 \frac{da'}{a'^2} \cdot 1 = \frac{1}{4}" /> である。<InlineMath math="\mu(E) = 1/2" /> なので、<InlineMath math="\Delta((2, 1)) = 1/2" /> である。一般に <InlineMath math="\Delta(a_0, b_0) = 1/a_0" /> である。<InlineMath math="\Delta \not\equiv 1" /> なので、<InlineMath math="ax + b" /> 群は、可換でもコンパクトでもなく、左ハール測度が右不変でない。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、次の節で何度も使う、台がコンパクトな連続関数の一様連続性を示します。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (連続関数の一様連続性)">
                <p><InlineMath math="f \in C_c(G)" /> とし、<InlineMath math="(L_y f)(x) = f(y^{-1}x)" /> とおく。<InlineMath math="y \to e" /> のとき、<InlineMath math="\|L_y f - f\|_\infty \to 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K = \operatorname{supp} f" />、<InlineMath math="V" /> を <InlineMath math="e" /> のコンパクトな近傍とし、<InlineMath math="L = K \cup VK" /> とおく。<InlineMath math="y \in V" /> なら <InlineMath math="\operatorname{supp} L_y f \subset VK \subset L" /> である。<InlineMath math="F(y, x) = f(y^{-1}x) - f(x)" /> は連続で、<InlineMath math="F(e, x) = 0" /> である。<InlineMath math="\varepsilon > 0" /> とする。各 <InlineMath math="x_0 \in L" /> に対して、<InlineMath math="e" /> の近傍 <InlineMath math="U_{x_0}" /> と <InlineMath math="x_0" /> の近傍 <InlineMath math="O_{x_0}" /> が存在して、<InlineMath math="U_{x_0} \times O_{x_0}" /> 上で <InlineMath math="|F| < \varepsilon" /> となる。<InlineMath math="L" /> のコンパクト性から有限個の <InlineMath math="O_{x_i}" /> が <InlineMath math="L" /> を覆い、<InlineMath math="\displaystyle U = V \cap \bigcap_i U_{x_i}" /> とおくと、<InlineMath math="y \in U" />、<InlineMath math="x \in L" /> で <InlineMath math="|F(y, x)| < \varepsilon" /> である。<InlineMath math="x \notin L" /> なら <InlineMath math="x \notin K" /> かつ <InlineMath math="x \notin \operatorname{supp} L_y f" /> なので、<InlineMath math="F(y, x) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な関数で、この性質を確かめます。</p>

            <ContentBox type="example" title="Example 2.1-5 (連続性の確認)">
                <p><InlineMath math="G = \mathbb{R}" />、<InlineMath math="f(x) = \max(1 - |x|, 0)" /> とする。<InlineMath math="|y| \le 1" /> のとき、<InlineMath math="|f(x - y) - f(x)| \le |y|" /> で、<InlineMath math="\|L_y f - f\|_\infty = |y|" /> である。<InlineMath math="y \to 0" /> で、この値は 0 に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">一様連続性は、次の節で、畳み込みの連続性と、近似単位元の議論に使います。</p>

            <ContentBox type="remark" title="ハール測度と群の構造">
                <p>ハール測度の存在は、アルフレッド・ハールが、1933 年に、可分な局所コンパクト群について証明しました。一般の場合の存在と一意性は、ヴェイユ（1940 年）によります。ここで、ハール測度が一意であるという事実が、群の上の解析の出発点です。たとえば、モジュラー関数 <InlineMath math="\Delta" /> が自明でない群（<InlineMath math="ax + b" /> 群など）では、左ハール測度と右ハール測度が一致せず、積分の変数変換に補正因子が現れます。非可換調和解析の難しさの一端が、この点にあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、局所コンパクト群の上の積分の土台を整えました。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>局所コンパクト群は、積と逆元が連続なハウスドルフ位相群で、単位元がコンパクトな近傍をもつ（Definition 2.1-1）。</li>
                    <li>左ハール測度は、定数倍を除き一意に存在する（Theorem 2.1-1）。</li>
                    <li>右ずれの補正因子がモジュラー関数 <InlineMath math="\Delta" /> で、可換群とコンパクト群では <InlineMath math="\Delta \equiv 1" /> である（Proposition 2.1-1）。</li>
                    <li><InlineMath math="C_c(G)" /> の関数は、群の平行移動に関して一様連続である（Proposition 2.1-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
