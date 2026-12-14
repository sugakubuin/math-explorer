import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CauchyIntegralTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.2 で、正則関数であっても原始関数をもつとは限らないことを見ました。本節では、領域が「穴をもたない」形であれば、正則関数は必ず原始関数をもち、閉曲線上の積分が <InlineMath math="0" /> になることを示します。これがコーシーの積分定理です。証明の核心は、三角形の周に沿った積分を扱うグルサの補題です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">出発点には、最も単純な閉曲線である三角形を選びます。三角形は、同じ形の小さな三角形に分割できるという便利な性質をもちます。この性質が証明の鍵になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">グルサの補題</h2>

            <p>
                <InlineMath math="3" /> 点 <InlineMath math="z_1, z_2, z_3" /> の凸包を<b>閉三角形</b> <InlineMath math="T" /> といい、その周を <InlineMath math="z_1 \to z_2 \to z_3 \to z_1" /> とたどる閉曲線を <InlineMath math="\partial T" /> と書きます（3点が一直線上にある退化した場合も含めます）。
            </p>

            <ContentBox type="lemma" title="Lemma 4.3-1 (グルサの補題)">
                <p><InlineMath math="f" /> が開集合 <InlineMath math="U" /> 上で正則で、閉三角形 <InlineMath math="T" /> が <InlineMath math="U" /> に含まれるならば</p>
                <BlockMath math="\oint_{\partial T} f(z)\,dz = 0" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉三角形 <InlineMath math="S" /> に対し <InlineMath math="\displaystyle I(S) = \oint_{\partial S} f\,dz" /> とおき、<InlineMath math="S" /> の周の長さを <InlineMath math="p(S)" /> とする。<InlineMath math="T" /> の各辺の中点を結ぶと、<InlineMath math="T" /> は相似比 <InlineMath math="1/2" /> の4つの閉三角形 <InlineMath math="T^{(1)}, \ldots, T^{(4)}" /> に分かれる。各 <InlineMath math="T^{(j)}" /> の周を <InlineMath math="T" /> と同じ向きにたどると、内部の辺は隣り合う2つの三角形で逆向きに1回ずつたどられるので、Proposition 4.1-1 より</p>
                <BlockMath math="I(T) = I(T^{(1)}) + I(T^{(2)}) + I(T^{(3)}) + I(T^{(4)})" />
                <p className="mt-2">である。よって <InlineMath math="|I(T^{(j)})| \ge |I(T)|/4" /> となる <InlineMath math="j" /> があり、その <InlineMath math="T^{(j)}" /> を <InlineMath math="T_1" /> とする。同じ操作を繰り返して閉三角形の列 <InlineMath math="T \supset T_1 \supset T_2 \supset \cdots" /> を作ると</p>
                <BlockMath math="|I(T)| \le 4^n |I(T_n)|, \qquad p(T_n) = \frac{p(T)}{2^n}" />
                <p className="mt-2">である。各 <InlineMath math="T_n" /> から点 <InlineMath math="w_n" /> を選ぶと、<InlineMath math="m \ge n" /> なら <InlineMath math="w_m, w_n \in T_n" /> なので <InlineMath math="|w_m - w_n| \le p(T_n) \to 0" /> となり、<InlineMath math="w_n" /> はコーシー列である。その極限を <InlineMath math="z_*" /> とすると、各 <InlineMath math="T_n" /> は閉集合なので Proposition 1.4-1 より <InlineMath math="z_* \in T_n" /> がすべての <InlineMath math="n" /> で成り立ち、<InlineMath math="z_* \in T \subset U" /> である。</p>
                <p className="mt-2"><InlineMath math="f" /> は <InlineMath math="z_*" /> で複素微分可能なので、<InlineMath math="f(z) = f(z_*) + f'(z_*)(z - z_*) + \eta(z)(z - z_*)" />、<InlineMath math="\eta(z) \to 0" />（<InlineMath math="z \to z_*" />）と書ける。1次関数 <InlineMath math="f(z_*) + f'(z_*)(z - z_*)" /> は原始関数をもつので、Theorem 4.2-1 より閉曲線 <InlineMath math="\partial T_n" /> 上の積分は <InlineMath math="0" /> であり、</p>
                <BlockMath math="I(T_n) = \oint_{\partial T_n} \eta(z)(z - z_*)\,dz" />
                <p className="mt-2">である。<InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="0 < |z - z_*| < \delta" /> で <InlineMath math="|\eta(z)| < \varepsilon" /> となる <InlineMath math="\delta" /> をとる。<InlineMath math="n" /> が十分大きければ <InlineMath math="p(T_n) < \delta" /> であり、<InlineMath math="z \in \partial T_n" /> に対して <InlineMath math="|z - z_*| \le p(T_n)" /> である。ML 不等式より</p>
                <BlockMath math="|I(T_n)| \le \varepsilon\,p(T_n) \cdot p(T_n) = \frac{\varepsilon\,p(T)^2}{4^n}" />
                <p className="mt-2">となり、<InlineMath math="|I(T)| \le 4^n|I(T_n)| \le \varepsilon\,p(T)^2" /> を得る。<InlineMath math="\varepsilon" /> は任意なので <InlineMath math="I(T) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                後の応用（コーシーの積分公式）のために、1点だけで正則性が保証されない場合にも結論を拡張しておきます。
            </p>

            <ContentBox type="lemma" title="Lemma 4.3-2 (除外点を許すグルサの補題)">
                <p><InlineMath math="p \in U" /> とし、<InlineMath math="f" /> が開集合 <InlineMath math="U" /> 上で連続かつ <InlineMath math="U \setminus \{p\}" /> 上で正則であるとする。<InlineMath math="U" /> に含まれる任意の閉三角形 <InlineMath math="T" /> について</p>
                <BlockMath math="\oint_{\partial T} f\,dz = 0" />
                <p>が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> が退化している（3頂点が一直線上にある）場合は、<InlineMath math="\partial T" /> は同じ線分を往復する曲線になり、Proposition 4.1-1 より積分は <InlineMath math="0" /> である。以下 <InlineMath math="T" /> は退化していないとする。<InlineMath math="p \notin T" /> なら、開集合 <InlineMath math="U \setminus \{p\}" /> に Lemma 4.3-1 を適用すればよい。</p>
                <p className="mt-2"><InlineMath math="p" /> が頂点の場合、<InlineMath math="T" /> の頂点を <InlineMath math="p, b, c" /> とし、<InlineMath math="0 < t < 1" /> に対して <InlineMath math="b_t = p + t(b - p)" />、<InlineMath math="c_t = p + t(c - p)" /> とおく。<InlineMath math="T" /> は3つの閉三角形 <InlineMath math="(p, b_t, c_t)" />、<InlineMath math="(b_t, b, c)" />、<InlineMath math="(b_t, c, c_t)" /> に分かれ、内部の辺の積分は打ち消し合うので、<InlineMath math="\displaystyle \oint_{\partial T}" /> はこれら3つの周の積分の和である。後の2つは <InlineMath math="p" /> を含まない（<InlineMath math="p" /> は <InlineMath math="T" /> の頂点なので、<InlineMath math="T" /> の他の点の凸結合として表せない）ので、その積分は <InlineMath math="0" /> である。したがって、<InlineMath math="T_t" /> を頂点 <InlineMath math="p, b_t, c_t" /> の三角形とすると、ML 不等式より</p>
                <BlockMath math="\left|\oint_{\partial T} f\,dz\right| = \left|\oint_{\partial T_t} f\,dz\right| \le \max_T |f| \cdot t\,p(T)" />
                <p className="mt-2">である。<InlineMath math="t \to 0" /> として積分は <InlineMath math="0" /> である。</p>
                <p className="mt-2"><InlineMath math="p" /> が頂点でない <InlineMath math="T" /> の点の場合は、<InlineMath math="T" /> を <InlineMath math="p" /> を頂点とする3つの閉三角形 <InlineMath math="(p, z_1, z_2)" />、<InlineMath math="(p, z_2, z_3)" />、<InlineMath math="(p, z_3, z_1)" />（退化するものがあってもよい）に分けると、<InlineMath math="\displaystyle \oint_{\partial T}" /> はそれらの周の積分の和になり、前段より各項は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                グルサの補題では、<InlineMath math="f'" /> の連続性を仮定していないことが重要です。
            </p>

            <ContentBox type="remark" title="グリーンの定理による証明との比較">
                <p><InlineMath math="f = u + iv" /> の導関数 <InlineMath math="f'" /> が連続であると仮定すれば、<InlineMath math="u" />、<InlineMath math="v" /> は <InlineMath math="C^1" /> 級です。§4.1 で見た実の線積分による表示とグリーンの定理（ベクトル解析）を用いると、閉曲線 <InlineMath math="\gamma" /> が囲む領域 <InlineMath math="D" /> について</p>
                <BlockMath math="\begin{aligned} \oint_\gamma f\,dz &= \iint_D (-v_x - u_y)\,dx\,dy \\ &\quad + i\iint_D (u_x - v_y)\,dx\,dy \end{aligned}" />
                <p className="mt-2">となり、C-R 方程式より両方の被積分関数は <InlineMath math="0" /> です。これは見通しのよい議論ですが、<InlineMath math="f'" /> の連続性を仮定しなければなりません。グルサの方法はこの仮定を必要とせず、複素微分可能性だけから出発します。その結果、§5.1 で「正則関数は自動的に何回でも微分できる」ことが導かれます。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">星形領域におけるコーシーの積分定理</h2>

            <p>
                グルサの補題から原始関数を構成するには、1点からすべての点へ線分で到達できる領域が便利です。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (星形領域と凸集合)">
                <p>開集合 <InlineMath math="U" /> と点 <InlineMath math="c \in U" /> について、すべての <InlineMath math="z \in U" /> に対して線分 <InlineMath math="[c, z]" /> が <InlineMath math="U" /> に含まれるとき、<InlineMath math="U" /> は <InlineMath math="c" /> に関して<b>星形（star-shaped）</b>であるという。星形の開集合は <InlineMath math="c" /> を経由して任意の2点を折れ線で結べるので領域であり、<b>星形領域</b>という。任意の2点 <InlineMath math="z, w \in U" /> について <InlineMath math="[z, w] \subset U" /> となる集合を<b>凸（convex）</b>という。凸な開集合はその任意の点に関して星形である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (星形領域の例)">
                <p>開円板 <InlineMath math="D(a, r)" /> は凸である。実際 <InlineMath math="|z - a|, |w - a| < r" /> なら <InlineMath math="|(1 - t)z + tw - a| \le (1 - t)|z - a| + t|w - a| < r" /> である。上半平面も、虚部が1次式なので凸である。<InlineMath math="\Omega = \mathbb{C} \setminus (-\infty, 0]" /> は凸ではないが、<InlineMath math="c = 1" /> に関して星形である。実際 <InlineMath math="z \in \Omega" /> が実数でなければ線分 <InlineMath math="(1 - t) + tz" /> の虚部は <InlineMath math="t > 0" /> で <InlineMath math="0" /> でなく、<InlineMath math="z" /> が正の実数なら線分は正の実軸上にある。一方、円環 <InlineMath math="A = \{1 < |z| < 2\}" /> はどの点に関しても星形でない。<InlineMath math="c \in A" /> に対し <InlineMath math="-c \in A" /> であるが、線分 <InlineMath math="[c, -c]" /> は <InlineMath math="A" /> に含まれない原点を通るからである。</p>

            </ContentBox>

            <p>
                星形領域では、中心から線分に沿って積分することで原始関数が作れます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (星形領域におけるコーシーの積分定理)">
                <p><InlineMath math="U" /> を点 <InlineMath math="c" /> に関して星形の領域とし、<InlineMath math="p \in U" /> とする。<InlineMath math="f" /> が <InlineMath math="U" /> 上で連続かつ <InlineMath math="U \setminus \{p\}" /> 上で正則ならば、<InlineMath math="\displaystyle F(z) = \int_{[c, z]} f(\zeta)\,d\zeta" /> は <InlineMath math="f" /> の <InlineMath math="U" /> 上の原始関数であり、<InlineMath math="U" /> 内の任意の閉曲線 <InlineMath math="\gamma" /> に対して</p>
                <BlockMath math="\oint_\gamma f(z)\,dz = 0" />
                <p className="mt-2">が成り立つ。とくに <InlineMath math="f" /> が <InlineMath math="U" /> 上で正則なら、これらが成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z \in U" />、<InlineMath math="D(z, r) \subset U" /> とし、<InlineMath math="|h| < r" /> とする。頂点 <InlineMath math="c, z, z + h" /> の閉三角形 <InlineMath math="T" /> は <InlineMath math="U" /> に含まれる。実際 <InlineMath math="T" /> の点 <InlineMath math="\lambda c + \mu z + \nu(z + h)" />（<InlineMath math="\lambda, \mu, \nu \ge 0" />、<InlineMath math="\lambda + \mu + \nu = 1" />）は、<InlineMath math="\mu + \nu > 0" /> なら <InlineMath math="w = (\mu z + \nu(z + h))/(\mu + \nu) \in [z, z + h] \subset D(z, r) \subset U" /> を用いて <InlineMath math="\lambda c + (\mu + \nu)w \in [c, w]" /> と表され（<InlineMath math="\mu + \nu = 0" /> ならその点は <InlineMath math="c" /> である）、<InlineMath math="U" /> は <InlineMath math="c" /> に関して星形なので <InlineMath math="[c, w] \subset U" /> だからである。Lemma 4.3-2 より <InlineMath math="\displaystyle \oint_{\partial T} f\,d\zeta = 0" />、すなわち</p>
                <BlockMath math="\int_{[c, z]} f\,d\zeta + \int_{[z, z + h]} f\,d\zeta + \int_{[z + h, c]} f\,d\zeta = 0" />
                <p className="mt-2">である。Proposition 4.1-1 (3) より <InlineMath math="\displaystyle F(z + h) - F(z) = \int_{[z, z + h]} f\,d\zeta" /> となる。あとは Theorem 4.2-2 の証明の (2) <InlineMath math="\Rightarrow" /> (1) の部分と同じ評価により <InlineMath math="F'(z) = f(z)" /> である。閉曲線上の積分が <InlineMath math="0" /> であることは Theorem 4.2-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                円板は凸なので、どんな開集合上の正則関数も、局所的には原始関数をもちます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (局所原始関数)">
                <p><InlineMath math="f" /> が開集合 <InlineMath math="U" /> 上で正則ならば、<InlineMath math="U" /> に含まれる任意の開円板 <InlineMath math="D" /> の上で <InlineMath math="f" /> は原始関数をもち、<InlineMath math="D" /> 内の任意の閉曲線上の積分は <InlineMath math="0" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>開円板は凸であり（Example 4.3-1）、とくにその中心に関して星形なので、Theorem 4.3-1 を <InlineMath math="D" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実際の計算では、積分路を含み、被積分関数が正則であるような円板を見つければ、積分が <InlineMath math="0" /> であることがわかります。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-2 (積分が <InlineMath math="0" /> になる例)</span>}>
                <p><InlineMath math="\displaystyle \oint_{|z - 2| = 1} dz/(z^2 + 1)" /> を考える。被積分関数は <InlineMath math="z = \pm i" /> 以外で正則であり、<InlineMath math="|2 \mp i| = \sqrt{5} > 2" /> なので開円板 <InlineMath math="D(2, 2)" /> の上で正則である。円周 <InlineMath math="|z - 2| = 1" /> は <InlineMath math="D(2, 2)" /> に含まれるので、Corollary 4.3-1 より積分は <InlineMath math="0" /> である。同様に <InlineMath math="e^z/(z - 3)" /> は <InlineMath math="D(0, 2)" /> の上で正則で、<InlineMath math="|z| = 1" /> はこの円板に含まれるので、<InlineMath math="\displaystyle \oint_{|z| = 1} e^z/(z - 3)\,dz = 0" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単連結領域</h2>

            <p>
                星形でない領域でも、穴がなければ同じ結論が成り立つと期待されます。「穴がない」ことを、閉曲線が1点に縮められることとして定式化します。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (閉曲線のホモトピーと単連結領域)">
                <p><InlineMath math="U" /> を開集合とし、<InlineMath math="\gamma_0, \gamma_1 : [0, 1] \to U" /> を閉曲線とする。連続写像 <InlineMath math="H : [0, 1] \times [0, 1] \to U" /> で</p>
                <BlockMath math="\begin{aligned} H(t, 0) &= \gamma_0(t), \\ H(t, 1) &= \gamma_1(t), \\ H(0, s) &= H(1, s) \end{aligned}" />
                <p className="mt-2">（すべての <InlineMath math="t, s \in [0, 1]" />）を満たすものが存在するとき、<InlineMath math="\gamma_0" /> と <InlineMath math="\gamma_1" /> は <InlineMath math="U" /> 内で<b>閉曲線としてホモトープ（homotopic）</b>であるといい、<InlineMath math="H" /> を<b>ホモトピー（homotopy）</b>という。各 <InlineMath math="s" /> に対する <InlineMath math="t \mapsto H(t, s)" /> は連続な閉曲線で、<InlineMath math="\gamma_0" /> から <InlineMath math="\gamma_1" /> への連続的な変形を表す（途中の曲線は区分的に滑らかでなくてよい）。領域 <InlineMath math="U" /> 内の任意の閉曲線が、<InlineMath math="U" /> 内で定数曲線（1点にとどまる曲線）とホモトープであるとき、<InlineMath math="U" /> を<b>単連結領域（simply connected domain）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (星形領域は単連結)">
                <p><InlineMath math="U" /> が <InlineMath math="c" /> に関して星形なら、<InlineMath math="U" /> 内の閉曲線 <InlineMath math="\gamma" /> に対して <InlineMath math="H(t, s) = (1 - s)\gamma(t) + sc" /> とおく。<InlineMath math="H(t, s)" /> は線分 <InlineMath math="[c, \gamma(t)]" /> 上にあるので <InlineMath math="U" /> に含まれ、<InlineMath math="H" /> は連続で、<InlineMath math="H(t, 0) = \gamma(t)" />、<InlineMath math="H(t, 1) = c" />、<InlineMath math="H(0, s) = H(1, s)" /> を満たす。よって <InlineMath math="\gamma" /> は定数曲線 <InlineMath math="c" /> とホモトープであり、<InlineMath math="U" /> は単連結である。とくに円板、半平面、<InlineMath math="\mathbb{C}" />、<InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> は単連結である。</p>

            </ContentBox>

            <p>
                単連結領域についても、コーシーの積分定理が成り立ちます。
            </p>

            <ContentBox type="remark" title="単連結領域でのコーシーの積分定理">
                <p>一般の単連結領域 <InlineMath math="U" /> 上の正則関数 <InlineMath math="f" /> についても、<InlineMath math="U" /> 内の任意の閉曲線上の積分は <InlineMath math="0" /> になり、<InlineMath math="f" /> は <InlineMath math="U" /> 上で原始関数をもちます。証明の概略は次のとおりです。閉曲線 <InlineMath math="\gamma" /> を定数曲線へ変形するホモトピーの像はコンパクトなので、有限個の小円板で覆えます。各小円板の上では Corollary 4.3-1 により原始関数があるので、変形を細かく区切り、1段ごとの変形が小円板の中で行われるようにすれば、各段で積分値が変わらないことが原始関数を用いて確かめられます。最後の定数曲線上の積分は <InlineMath math="0" /> なので、もとの積分も <InlineMath math="0" /> です。この議論は §4.4 で経路変形原理（Theorem 4.4-1）として正確に述べて証明し、単連結領域でのコーシーの積分定理はその系（Corollary 4.4-1）として得られます。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>グルサの補題：正則関数の閉三角形の周に沿った積分は <InlineMath math="0" /> であり、<InlineMath math="f'" /> の連続性は仮定しなくてよい。1点での正則性を連続性に弱めても成り立つ。</li>
                    <li>星形領域上の正則関数は、中心からの線分に沿った積分として原始関数をもち、閉曲線上の積分は <InlineMath math="0" /> である。</li>
                    <li>正則関数は、各開円板の上で原始関数をもつ（局所原始関数）。</li>
                    <li>閉曲線を領域内で1点に連続変形できる領域を単連結領域といい、星形領域は単連結である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
