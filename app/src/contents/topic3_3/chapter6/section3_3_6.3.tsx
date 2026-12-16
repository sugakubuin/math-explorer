import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1 } from '../figures/Figures';

export default function LebesgueDifferentiation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                連続関数 <InlineMath math="f" /> については、平均 <InlineMath math="\displaystyle \frac{1}{2h}\int_{x-h}^{x+h} f" /> が <InlineMath math="h \to 0" /> で <InlineMath math="f(x)" /> に収束します。この節では、可積分関数でも「ほとんどすべての点で」同じことが成り立つこと（ルベーグの微分定理）と、単調関数がほとんど至るところ微分可能であること（ルベーグの定理）を示します。どちらの証明でも、区間による被覆から互いに素な区間を選び出すヴィタリの被覆補題が鍵になります。この節では <InlineMath math="\lambda" /> をルベーグ測度、<InlineMath math="\lambda^*" /> をルベーグ外測度とし、区間 <InlineMath math="I" /> の長さを <InlineMath math="|I|" /> と書きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヴィタリの被覆補題と極大関数</h2>

            <p className="leading-relaxed">
                区間の族が集合を覆っていても、区間どうしが重なっていると、長さの和で集合の測度を評価できません。そこで重なりのない区間を選び出し、それらを定数倍に拡大すれば元の和集合を覆えることを示します。区間 <InlineMath math="I" /> と同じ中心をもち、長さが <InlineMath math="k" /> 倍の区間を <InlineMath math="kI" /> と書きます。また、集合 <InlineMath math="E" /> の<b>ヴィタリ被覆</b>とは、正の長さの閉区間の族 <InlineMath math="\mathcal{V}" /> で、各 <InlineMath math="x \in E" /> と各 <InlineMath math="\eta > 0" /> に対して <InlineMath math="x \in I" />、<InlineMath math="|I| < \eta" /> となる <InlineMath math="I \in \mathcal{V}" /> が存在するもののことです。
            </p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (ヴィタリの被覆補題)">
                <p>(1) 有限版：<InlineMath math="\mathbb{R}" /> の有界な開区間の有限族 <InlineMath math="J_1, \dots, J_N" /> から、互いに素な部分族 <InlineMath math="I_1, \dots, I_m" /> を選んで</p>
                <BlockMath math="\bigcup_{j=1}^N J_j \subset \bigcup_{k=1}^m 3I_k" />
                <p>とできる。</p>
                <p>(2) 無限版：<InlineMath math="\lambda^*(E) < \infty" /> である <InlineMath math="E \subset \mathbb{R}" /> と、<InlineMath math="E" /> のヴィタリ被覆 <InlineMath math="\mathcal{V}" /> について、任意の <InlineMath math="\eta > 0" /> に対し、互いに素な有限個の <InlineMath math="I_1, \dots, I_N \in \mathcal{V}" /> で <InlineMath math="\displaystyle \lambda^*(E \setminus \bigcup_{k} I_k) < \eta" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 族の中で最も長い区間を <InlineMath math="I_1" /> とし、<InlineMath math="I_1" /> と交わらない区間の中で最も長いものを <InlineMath math="I_2" /> とする。以下同様に、それまでに選んだ区間のどれとも交わらない区間の中で最も長いものを選び、そのような区間がなくなったら止める。選ばれなかった区間 <InlineMath math="J" /> は、選ばれたどれかと交わる。<InlineMath math="J" /> と最初に交わる選ばれた区間を <InlineMath math="I_k" /> とすると、<InlineMath math="I_k" /> を選んだ時点で <InlineMath math="J" /> も候補だったので <InlineMath math="|J| \le |I_k|" /> である。<InlineMath math="J" /> の点と <InlineMath math="I_k" /> の中心の距離は <InlineMath math="|I_k|/2 + |J| \le 3|I_k|/2" /> 以下なので、<InlineMath math="J \subset 3I_k" /> である。</p>
                <p>(2) <InlineMath math="E \subset G" />、<InlineMath math="\lambda(G) < \infty" /> となる開集合 <InlineMath math="G" /> をとり、<InlineMath math="G" /> に含まれる区間だけを残しても、<InlineMath math="\mathcal{V}" /> は <InlineMath math="E" /> のヴィタリ被覆である。<InlineMath math="I_1 \in \mathcal{V}" /> を任意に選ぶ。互いに素な <InlineMath math="I_1, \dots, I_n" /> を選んだとき、<InlineMath math="\displaystyle E \subset \bigcup_{k \le n} I_k" /> ならば終了する。そうでなければ、和集合は閉集合なので、その外の <InlineMath math="E" /> の点の近くの短い区間をとれば</p>
                <BlockMath math="k_n = \sup\{|I| \mid I \in \mathcal{V}, \ I \cap I_k = \emptyset \ (k \le n)\} > 0" />
                <p>である。<InlineMath math="I_1, \dots, I_n" /> と交わらず <InlineMath math="|I_{n+1}| > k_n/2" /> となる <InlineMath math="I_{n+1} \in \mathcal{V}" /> を選ぶ。この操作が終了しない場合、<InlineMath math="I_n" /> は <InlineMath math="G" /> に含まれ互いに素なので <InlineMath math="\displaystyle \sum_n |I_n| \le \lambda(G) < \infty" /> であり、<InlineMath math="\displaystyle \sum_{n > N} |I_n| < \eta/5" /> となる <InlineMath math="N" /> がとれる。</p>
                <p><InlineMath math="\displaystyle x \in E \setminus \bigcup_{k \le N} I_k" /> とし、<InlineMath math="x" /> を含み <InlineMath math="I_1, \dots, I_N" /> と交わらない <InlineMath math="I \in \mathcal{V}" /> をとる。<InlineMath math="I" /> がすべての <InlineMath math="I_n" /> と交わらなければ、すべての <InlineMath math="n" /> で <InlineMath math="|I| \le k_n < 2|I_{n+1}|" /> となり、<InlineMath math="|I_n| \to 0" /> に反する。そこで <InlineMath math="I" /> と交わる最初の <InlineMath math="I_n" /> をとると、<InlineMath math="n > N" /> で <InlineMath math="|I| \le k_{n-1} < 2|I_n|" /> である。<InlineMath math="x" /> と <InlineMath math="I_n" /> の中心の距離は <InlineMath math="|I| + |I_n|/2 < 5|I_n|/2" /> なので <InlineMath math="x \in 5I_n" /> である。よって</p>
                <BlockMath math="\lambda^*\Bigl(E \setminus \bigcup_{k \le N} I_k\Bigr) \le \sum_{n > N} 5|I_n| < \eta" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有限版の選び方を、具体的な区間で実行してみます。
            </p>

            <ContentBox type="example" title="Example 6.3-1 (被覆補題の確認)">
                <p>区間 <InlineMath math="(0, 2)" />、<InlineMath math="(1, 4)" />、<InlineMath math="(3, 5)" />、<InlineMath math="(4.5, 5.5)" /> の長さはそれぞれ <InlineMath math="2, 3, 2, 1" /> である。最も長い <InlineMath math="(1, 4)" /> を選ぶと、<InlineMath math="(0, 2)" /> と <InlineMath math="(3, 5)" /> はこれと交わるので候補から外れ、交わらない <InlineMath math="(4.5, 5.5)" /> が選ばれる。3倍に拡大すると</p>
                <BlockMath math="3(1, 4) = (-2, 7), \quad 3(4.5, 5.5) = (3.5, 6.5)" />
                <p>であり、その和は元の区間の和集合 <InlineMath math="(0, 5.5)" /> を覆う。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ある点の近くでの平均の大きさを、すべての区間について一斉に押さえる関数を導入します。区間上で可積分になるように、局所可積分関数を考えます。<InlineMath math="f" /> が<b>局所可積分</b>であるとは、すべての有界区間上で可積分であることをいい、その全体を <InlineMath math="L^1_{\mathrm{loc}}(\mathbb{R})" /> と書きます。
            </p>

            <ContentBox type="definition" title="Definition 6.3-1 (ハーディ＝リトルウッドの極大関数)">
                <p><InlineMath math="f \in L^1_{\mathrm{loc}}(\mathbb{R})" /> について</p>
                <BlockMath math="Mf(x) = \sup_{I \ni x} \frac{1}{|I|} \int_I |f| \, d\lambda" />
                <p>を <InlineMath math="f" /> の<b>ハーディ＝リトルウッドの極大関数（maximal function）</b>という。上限は <InlineMath math="x" /> を含む有界な開区間 <InlineMath math="I" /> 全体についてとる。<InlineMath math="Mf(x) > t" /> となる区間 <InlineMath math="I" /> の点はすべて <InlineMath math="Mf > t" /> をみたすので、<InlineMath math="\{Mf > t\}" /> は開集合であり、<InlineMath math="Mf" /> はボレル可測である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (極大関数の計算)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" /> とし、<InlineMath math="x > 1" /> とする。<InlineMath math="x \in I = (u, v)" /> とすると、<InlineMath math="u \le 0" /> のとき平均は <InlineMath math="1/(v - u) < 1/x" /> である。<InlineMath math="0 < u < 1" /> のとき平均は <InlineMath math="(1 - u)/(v - u) < (1 - u)/(x - u) \le 1/x" /> である（最後の不等式は <InlineMath math="x \ge 1" /> と同値）。<InlineMath math="u \ge 1" /> のとき平均は <InlineMath math="0" /> である。<InlineMath math="I" /> を <InlineMath math="[0, x]" /> に近づければ平均は <InlineMath math="1/x" /> に近づくので</p>
                <BlockMath math="Mf(x) = \frac{1}{x} \quad (x > 1)" />
                <p>である。同様に <InlineMath math="x < 0" /> では <InlineMath math="Mf(x) = 1/(1 - x)" />、<InlineMath math="0 \le x \le 1" /> では <InlineMath math="Mf(x) = 1" /> である。<InlineMath math="\displaystyle \int_1^\infty dx/x = \infty" /> なので、<InlineMath math="f \in L^1" /> であっても <InlineMath math="Mf \notin L^1(\mathbb{R})" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>極大関数。<InlineMath math="f=\mathbf{1}_{[0,1]}" /> の極大関数は、<InlineMath math="x>1" /> で <InlineMath math="1/x" />、<InlineMath math="x<0" /> で <InlineMath math="1/(1-x)" />、<InlineMath math="[0,1]" /> で <InlineMath math="1" /> である。</>}>
                <Fig6_3_1 />
            </Figure>

            <p className="leading-relaxed">
                このように <InlineMath math="Mf" /> は一般に可積分になりません。しかし、マルコフの不等式（Proposition 3.2-2）と同じ形の評価は、定数倍を除いて成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (極大関数の弱型 (1, 1) 評価)">
                <p><InlineMath math="f \in L^1(\mathbb{R})" /> と <InlineMath math="t > 0" /> について</p>
                <BlockMath math="\lambda(\{Mf > t\}) \le \frac{3}{t} \|f\|_1" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K \subset \{Mf > t\}" /> をコンパクト集合とする。各 <InlineMath math="x \in K" /> について、<InlineMath math="x" /> を含む有界開区間 <InlineMath math="I_x" /> で <InlineMath math="\displaystyle \int_{I_x} |f| > t|I_x|" /> となるものがある。<InlineMath math="K" /> はコンパクトなので有限個の <InlineMath math="I_x" /> で覆われ、それに有限版ヴィタリの被覆補題（Lemma 6.3-1 (1)）を適用して、互いに素な <InlineMath math="I_1, \dots, I_m" /> で <InlineMath math="K \subset \bigcup 3I_k" /> となるものを得る。よって</p>
                <BlockMath math="\begin{aligned} \lambda(K) &\le 3 \sum_{k=1}^m |I_k| < \frac{3}{t} \sum_{k=1}^m \int_{I_k} |f| \\ &\le \frac{3}{t} \|f\|_1 \end{aligned}" />
                <p>である。<InlineMath math="\{Mf > t\}" /> は開集合なので、正則性（Theorem 1.4-2）より <InlineMath math="\lambda(\{Mf > t\})" /> は含まれるコンパクト集合の測度の上限であり、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.3-2 の極大関数で、評価を確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (弱型評価の確認)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" />（<InlineMath math="\|f\|_1 = 1" />）とする。<InlineMath math="Mf \le 1" /> なので、<InlineMath math="t \ge 1" /> では <InlineMath math="\{Mf > t\} = \emptyset" /> である。<InlineMath math="0 < t < 1" /> では、Example 6.3-2 より <InlineMath math="x > 1" /> で <InlineMath math="1/x > t \iff x < 1/t" />、<InlineMath math="x < 0" /> で <InlineMath math="1/(1 - x) > t \iff x > 1 - 1/t" /> なので</p>
                <BlockMath math="\{Mf > t\} = \Bigl(1 - \frac{1}{t}, \ \frac{1}{t}\Bigr) \subset \Bigl(-\frac{1}{t}, \ \frac{1}{t}\Bigr)" />
                <p>である。よって <InlineMath math="\lambda(\{Mf > t\}) = 2/t - 1 \le 2/t \le 3/t" /> であり、Theorem 6.3-1 の評価をみたす。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルベーグの微分定理</h2>

            <p className="leading-relaxed">
                弱型評価を用いると、連続関数で成り立つ平均の収束を、可積分関数に「ほとんど至るところ」の形で広げることができます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ルベーグの微分定理)">
                <p><InlineMath math="f \in L^1_{\mathrm{loc}}(\mathbb{R})" /> ならば、a.e. の <InlineMath math="x" /> について</p>
                <BlockMath math="\lim_{h \to +0} \frac{1}{2h} \int_{x-h}^{x+h} |f(y) - f(x)| \, dy = 0" />
                <p>が成り立つ。これが成り立つ点 <InlineMath math="x" /> を <InlineMath math="f" /> の<b>ルベーグ点（Lebesgue point）</b>という。特に、a.e. の <InlineMath math="x" /> で <InlineMath math="\displaystyle \frac{1}{2h} \int_{x-h}^{x+h} f(y) \, dy \to f(x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自然数 <InlineMath math="R" /> を固定する。<InlineMath math="|x| < R" />、<InlineMath math="0 < h < 1" /> のとき、積分の範囲は <InlineMath math="(-R-1, R+1)" /> に含まれるので、<InlineMath math="f" /> を <InlineMath math="f \mathbf{1}_{(-R-1, R+1)} \in L^1(\mathbb{R})" /> に取り替えてよい。<InlineMath math="R" /> について可算和をとれば、<InlineMath math="f \in L^1(\mathbb{R})" /> の場合に示せば十分である。</p>
                <p>関数 <InlineMath math="\varphi" /> について</p>
                <BlockMath math="\Omega\varphi(x) = \limsup_{h \to +0} \frac{1}{2h} \int_{x-h}^{x+h} |\varphi(y) - \varphi(x)| \, dy" />
                <p>とおく。<InlineMath math="g" /> がコンパクト台をもつ連続関数ならば、連続性から <InlineMath math="\Omega g = 0" /> である。<InlineMath math="\varepsilon > 0" /> とし、<InlineMath math="\|f - g\|_1 < \varepsilon" /> となるそのような <InlineMath math="g" /> をとる（Theorem 4.5-2）。<InlineMath math="\varphi = f - g" /> とおくと、三角不等式より <InlineMath math="\Omega f \le \Omega \varphi + \Omega g = \Omega \varphi" /> であり、さらに</p>
                <BlockMath math="\begin{aligned} &\frac{1}{2h} \int_{x-h}^{x+h} |\varphi(y) - \varphi(x)| \, dy \\ &\le \frac{1}{2h} \int_{x-h}^{x+h} |\varphi| + |\varphi(x)| \\ &\le M\varphi(x) + |\varphi(x)| \end{aligned}" />
                <p>なので、<InlineMath math="\Omega f \le M\varphi + |\varphi|" /> である。よって <InlineMath math="t > 0" /> について</p>
                <BlockMath math="\{\Omega f > 2t\} \subset \{M\varphi > t\} \cup \{|\varphi| > t\}" />
                <p>であり、弱型評価（Theorem 6.3-1）とマルコフの不等式（Proposition 3.2-2）より</p>
                <BlockMath math="\lambda^*(\{\Omega f > 2t\}) \le \frac{3}{t}\|\varphi\|_1 + \frac{1}{t}\|\varphi\|_1 < \frac{4\varepsilon}{t}" />
                <p>である。<InlineMath math="\varepsilon" /> は任意なので <InlineMath math="\lambda^*(\{\Omega f > 2t\}) = 0" /> であり、<InlineMath math="t = 1/(2k)" /> として <InlineMath math="k" /> について和をとると、<InlineMath math="\{\Omega f > 0\}" /> は外測度 <InlineMath math="0" /> の集合、すなわち零集合である。<InlineMath math="\Omega f(x) = 0" /> となる点がルベーグ点である。最後の主張は</p>
                <BlockMath math="\begin{aligned} &\Bigl|\frac{1}{2h} \int_{x-h}^{x+h} f(y) \, dy - f(x)\Bigr| \\ &\le \frac{1}{2h} \int_{x-h}^{x+h} |f(y) - f(x)| \, dy \end{aligned}" />
                <p>から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                不連続点はルベーグ点にならないことがありますが、そのような点は零集合に限られます。
            </p>

            <ContentBox type="example" title="Example 6.3-4 (ルベーグ点の判定)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" /> とする。<InlineMath math="x \neq 0, 1" /> ならば、十分小さい <InlineMath math="h" /> について <InlineMath math="f" /> は <InlineMath math="(x - h, x + h)" /> 上で定数なので、被積分関数は <InlineMath math="0" /> であり、<InlineMath math="x" /> はルベーグ点である。<InlineMath math="x = 0" /> では <InlineMath math="f(0) = 1" /> であり、<InlineMath math="0 < h < 1" /> について</p>
                <BlockMath math="\frac{1}{2h} \int_{-h}^{h} |f(y) - 1| \, dy = \frac{1}{2h} \cdot h = \frac{1}{2}" />
                <p>なので、<InlineMath math="0" /> はルベーグ点ではない。平均 <InlineMath math="\displaystyle \frac{1}{2h}\int_{-h}^h f = \frac{1}{2}" /> も <InlineMath math="f(0) = 1" /> と一致しない。<InlineMath math="x = 1" /> も同様である。例外集合 <InlineMath math="\{0, 1\}" /> は零集合である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                特性関数に適用すると、可測集合はほとんどすべての点で「密度 <InlineMath math="1" />」をもつことがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (ルベーグの密度定理)">
                <p><InlineMath math="A \subset \mathbb{R}" /> をルベーグ可測集合とすると、a.e. の <InlineMath math="x \in A" /> について</p>
                <BlockMath math="\lim_{h \to +0} \frac{\lambda(A \cap (x - h, x + h))}{2h} = 1" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = \mathbf{1}_A \in L^1_{\mathrm{loc}}(\mathbb{R})" /> に Theorem 6.3-2 を適用すると、a.e. の <InlineMath math="x" /> で</p>
                <BlockMath math="\frac{1}{2h} \int_{x-h}^{x+h} \mathbf{1}_A = \frac{\lambda(A \cap (x - h, x + h))}{2h} \to \mathbf{1}_A(x)" />
                <p>である。<InlineMath math="x \in A" /> ならば右辺は <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                境界の点では密度が <InlineMath math="1" /> にならないことがありますが、それは例外集合に含まれます。
            </p>

            <ContentBox type="example" title="Example 6.3-5 (密度の計算)">
                <p><InlineMath math="A = [0, \infty)" /> とする。<InlineMath math="x = 0" /> では <InlineMath math="\lambda(A \cap (-h, h)) = h" /> なので、密度は <InlineMath math="h/(2h) = 1/2" /> である。<InlineMath math="x > 0" /> では、<InlineMath math="h < x" /> のとき <InlineMath math="(x - h, x + h) \subset A" /> なので密度は <InlineMath math="1" /> である。密度が <InlineMath math="1" /> にならない <InlineMath math="A" /> の点は <InlineMath math="0" /> だけであり、零集合である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調関数の微分可能性</h2>

            <p className="leading-relaxed">
                次に、単調関数の微分可能性を調べます。差分商の上極限・下極限を<b>ディニ微分</b>といい、<InlineMath math="h \to +0" /> について</p>
            <BlockMath math="\begin{aligned} D^+ f(x) &= \limsup \frac{f(x + h) - f(x)}{h}, \\ D_+ f(x) &= \liminf \frac{f(x + h) - f(x)}{h}, \\ D^- f(x) &= \limsup \frac{f(x) - f(x - h)}{h}, \\ D_- f(x) &= \liminf \frac{f(x) - f(x - h)}{h} \end{aligned}" />
            <p className="leading-relaxed">
                と定めます。<InlineMath math="f" /> が <InlineMath math="x" /> で微分可能であることは、4つのディニ微分が一致して有限であることと同値です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-3 (ルベーグの定理（単調関数の微分可能性）)">
                <p><InlineMath math="[a, b]" /> 上の単調増加関数 <InlineMath math="f" /> は a.e. で微分可能であり、<InlineMath math="f'" /> は可積分で</p>
                <BlockMath math="\int_a^b f' \, d\lambda \le f(b) - f(a)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（ディニ微分の比較）</b>：有理数 <InlineMath math="u > v > 0" /> について</p>
                <BlockMath math="E = \{x \in (a, b) \mid D^+ f(x) > u > v > D_- f(x)\}" />
                <p>とおき、<InlineMath math="s = \lambda^*(E) = 0" /> を示す。<InlineMath math="\varepsilon > 0" /> とし、<InlineMath math="E \subset G \subset (a, b)" />、<InlineMath math="\lambda(G) < s + \varepsilon" /> となる開集合 <InlineMath math="G" /> をとる。各 <InlineMath math="x \in E" /> では <InlineMath math="D_- f(x) < v" /> なので、いくらでも小さい <InlineMath math="h > 0" /> で <InlineMath math="[x - h, x] \subset G" />、<InlineMath math="f(x) - f(x - h) < vh" /> となる。これらの区間は <InlineMath math="E" /> のヴィタリ被覆なので、Lemma 6.3-1 (2) より互いに素な <InlineMath math="I_k = [x_k - h_k, x_k]" />（<InlineMath math="k \le N" />）で <InlineMath math="\lambda^*(E \setminus \bigcup I_k) < \varepsilon" /> となるものがある。</p>
                <BlockMath math="\sum_{k=1}^N (f(x_k) - f(x_k - h_k)) < v \sum_k h_k \le v\lambda(G) < v(s + \varepsilon)" />
                <p>である。<InlineMath math="\displaystyle A = E \cap \bigcup_k (x_k - h_k, x_k)" /> とすると、端点は有限個なので <InlineMath math="\lambda^*(A) > s - \varepsilon" /> である。各 <InlineMath math="y \in A" /> では <InlineMath math="D^+ f(y) > u" /> なので、いくらでも小さい <InlineMath math="l > 0" /> で、<InlineMath math="[y, y + l]" /> がある <InlineMath math="I_k" /> に含まれ <InlineMath math="f(y + l) - f(y) > ul" /> となる。再び Lemma 6.3-1 (2) より、互いに素な <InlineMath math="J_j = [y_j, y_j + l_j]" />（<InlineMath math="j \le M" />）で <InlineMath math="\lambda^*(A \setminus \bigcup J_j) < \varepsilon" />、したがって <InlineMath math="\displaystyle \sum_j l_j > s - 2\varepsilon" /> となるものがある。各 <InlineMath math="I_k" /> に含まれる <InlineMath math="J_j" /> は互いに素なので、<InlineMath math="f" /> の単調性からそれらの増分の和は <InlineMath math="I_k" /> での増分以下である。よって</p>
                <BlockMath math="\begin{aligned} u(s - 2\varepsilon) &< \sum_j (f(y_j + l_j) - f(y_j)) \\ &\le \sum_k (f(x_k) - f(x_k - h_k)) < v(s + \varepsilon) \end{aligned}" />
                <p>となる。<InlineMath math="\varepsilon \to 0" /> として <InlineMath math="us \le vs" /> を得て、<InlineMath math="u > v" /> より <InlineMath math="s = 0" /> である。<InlineMath math="D_- f \ge 0" /> なので、<InlineMath math="u, v" /> について可算和をとると、<InlineMath math="D^+ f \le D_- f" /> が a.e. で成り立つ。</p>
                <p><b>Step 2（ディニ微分の一致）</b>：<InlineMath math="g(x) = -f(-x)" /> は <InlineMath math="[-b, -a]" /> 上の単調増加関数で、<InlineMath math="D^+ g(-x) = D^- f(x)" />、<InlineMath math="D_- g(-x) = D_+ f(x)" /> である。<InlineMath math="g" /> に Step 1 を適用すると <InlineMath math="D^- f \le D_+ f" /> a.e. を得る。よって a.e. で</p>
                <BlockMath math="D^+ f \le D_- f \le D^- f \le D_+ f \le D^+ f" />
                <p>となり、4つのディニ微分は一致する。その共通の値を <InlineMath math="Df(x) \in [0, \infty]" /> とする。</p>
                <p><b>Step 3（有限性と積分の評価）</b>：<InlineMath math="x > b" /> で <InlineMath math="f(x) = f(b)" /> とおき、<InlineMath math="g_n(x) = n(f(x + 1/n) - f(x))" /> とする。<InlineMath math="f" /> は単調なのでボレル可測であり、<InlineMath math="g_n \ge 0" /> は可測で、a.e. で <InlineMath math="g_n \to Df" /> である。ファトゥの補題（Lemma 3.4-1）より</p>
                <BlockMath math="\begin{aligned} \int_a^b Df \, d\lambda &\le \liminf_n \int_a^b g_n \, d\lambda \\ &= \liminf_n \Bigl(f(b) - n\int_a^{a + 1/n} f \, d\lambda\Bigr) \\ &\le f(b) - f(a) \end{aligned}" />
                <p>である。2行目は平行移動不変性から <InlineMath math="\displaystyle \int_a^b f(x + 1/n) \, dx = \int_{a+1/n}^{b+1/n} f" /> を用い、3行目は <InlineMath math="f \ge f(a)" /> による。右辺は有限なので <InlineMath math="Df < \infty" /> a.e.（Corollary 3.2-1）であり、<InlineMath math="f" /> は a.e. で微分可能で、<InlineMath math="f' = Df" /> は可積分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.3-3 の不等式は、一般には等号になりません。
            </p>

            <ContentBox type="example" title="Example 6.3-6 (不等式が等号にならない例)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f = \mathbf{1}_{[1/2, 1]}" /> は単調増加である。<InlineMath math="x \neq 1/2" /> では <InlineMath math="f" /> は <InlineMath math="x" /> の近くで定数なので <InlineMath math="f'(x) = 0" /> であり、<InlineMath math="f' = 0" /> a.e. である。よって</p>
                <BlockMath math="\int_0^1 f' \, d\lambda = 0 < 1 = f(1) - f(0)" />
                <p>となる。跳びによる増加は導関数に現れない。§6.5 では、連続な単調関数でも等号が成り立たない例を見る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ジョルダンの分解定理を通して、結論は有界変動関数に広がります。
            </p>

            <ContentBox type="corollary" title="Corollary 6.3-2 (有界変動関数の微分可能性)">
                <p><InlineMath math="f \in BV([a, b])" /> ならば、<InlineMath math="f" /> は a.e. で微分可能であり、<InlineMath math="f'" /> は可積分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ジョルダンの分解定理（Theorem 6.1-1）より <InlineMath math="f = g - h" />（<InlineMath math="g, h" /> は単調増加）と書ける。Theorem 6.3-3 より <InlineMath math="g, h" /> はともに a.e. で微分可能で、<InlineMath math="g', h'" /> は可積分である。2つの例外集合の和も零集合なので、a.e. で <InlineMath math="f' = g' - h'" /> であり、<InlineMath math="|f'| \le g' + h'" /> より <InlineMath math="f'" /> は可積分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                単調でない有界変動関数の例で、導関数を確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-7 (導関数の計算)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f(x) = |x - 1/2|" /> は、リプシッツ関数なので有界変動である（Example 6.1-3）。<InlineMath math="x < 1/2" /> では <InlineMath math="f(x) = 1/2 - x" /> で <InlineMath math="f'(x) = -1" />、<InlineMath math="x > 1/2" /> では <InlineMath math="f(x) = x - 1/2" /> で <InlineMath math="f'(x) = 1" /> である。<InlineMath math="x = 1/2" /> では右微分係数 <InlineMath math="1" /> と左微分係数 <InlineMath math="-1" /> が異なり、微分可能でない。例外集合 <InlineMath math="\{1/2\}" /> は零集合であり、<InlineMath math="f'" /> は有界なので可積分である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.3-3 の意義を、連続関数の一般論と比べておきます。
            </p>

            <ContentBox type="remark" title="至るところ微分不可能な連続関数との対比">
                <p><InlineMath math="C^1" /> 級関数が微分可能であることは定義から明らかですが、Theorem 6.3-3 は単調性という大まかな条件だけから、ほとんど至るところの微分可能性を導きます。一方、連続性だけでは微分可能性はまったく保証されず、ワイエルシュトラス関数 <InlineMath math="\displaystyle \sum_n a^n \cos(b^n \pi x)" />（<InlineMath math="0 < a < 1" />、<InlineMath math="b" /> は奇数で <InlineMath math="ab > 1 + 3\pi/2" />）は、連続でありながらどの点でも微分可能ではありません。Corollary 6.3-2 より、このような関数はどの区間上でも有界変動ではありません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ルベーグの微分定理」の内容を、次にまとめます。続く §6.4 では「微分積分学の基本定理（ルベーグ版）」に進みます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>区間の族から互いに素な区間を選び、拡大して元の集合を覆える（ヴィタリの被覆補題）。これから極大関数の弱型評価 <InlineMath math="\lambda(\{Mf > t\}) \le 3\|f\|_1/t" /> が従う。</li>
                    <li>局所可積分関数について、a.e. の点はルベーグ点であり、区間上の平均は <InlineMath math="f(x)" /> に収束する（ルベーグの微分定理）。可測集合は a.e. の点で密度 <InlineMath math="1" /> をもつ。</li>
                    <li>単調関数と有界変動関数は a.e. で微分可能で導関数は可積分であり、単調増加関数では <InlineMath math="\displaystyle \int_a^b f' \le f(b) - f(a)" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
