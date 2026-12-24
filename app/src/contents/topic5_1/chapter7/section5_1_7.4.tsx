import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NoncommutativeHarmonicAnalysis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでのフーリエ解析は、可換な群（<InlineMath math="\mathbb{R}^n" />、トーラス、有限アーベル群）の上の関数を、指標（1 次元表現）で展開するものでした。群が非可換になると、1 次元表現だけでは足りず、より高い次元の既約ユニタリ表現が必要になります。フーリエ変換の値は、数ではなく、行列（作用素）になります。これが、非可換調和解析の出発点です。</p>

            <p className="leading-relaxed">この節では、まず、コンパクト群について、ピーター・ワイルの定理（Theorem 2.5-2）から、反転公式とプランシュレルの等式を導きます。次に、可換でも有限でもない例として、ハイゼンベルク群を調べ、そのプランシュレルの等式を示します。最後に、ランダム行列理論と作用素環論との接続を、簡単な例で眺めます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト群のフーリエ変換</h2>

            <ContentBox type="definition" title="Definition 7.4-1 (コンパクト群のフーリエ変換)">
                <p><InlineMath math="G" /> をコンパクト群とし、ハール測度 <InlineMath math="\mu" /> を、<InlineMath math="\mu(G) = 1" /> と正規化する。<InlineMath math="f \in L^1(G)" /> と、<InlineMath math="G" /> の既約ユニタリ表現 <InlineMath math="(\pi, V_\pi)" />（次元 <InlineMath math="d_\pi" />）に対し、<InlineMath math="f" /> の<b>フーリエ変換</b>を、次の <InlineMath math="d_\pi \times d_\pi" /> 行列（<InlineMath math="V_\pi" /> 上の作用素）で定める。</p>
                <BlockMath math="\hat{f}(\pi) = \int_Gf(g)\,\pi(g)^*\, d\mu(g)" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.4-1 (<InlineMath math="S_3" /> のフーリエ変換)</span>}>
                <p>3 次対称群 <InlineMath math="S_3" />（位数 6）の既約表現は、自明表現（次元 1）、符号表現 <InlineMath math="\mathrm{sgn}" />（次元 1）、標準表現 <InlineMath math="\rho" />（次元 2）である。<InlineMath math="f = \mathbf{1}_T" />（<InlineMath math="T" /> は 3 個の互換の集合）に対し、<InlineMath math="\hat{f}(\mathrm{triv}) = \dfrac{3}{6} = \dfrac{1}{2}" />、<InlineMath math="\displaystyle \hat{f}(\mathrm{sgn}) = \dfrac{1}{6}\displaystyle \sum_{t \in T}\mathrm{sgn}(t) = -\dfrac{1}{2}" /> である。<InlineMath math="\displaystyle \hat{f}(\rho) = \dfrac{1}{6}\displaystyle \sum_{t \in T}\rho(t)^*" /> は、すべての <InlineMath math="\rho(g)" /> と可換（<InlineMath math="T" /> は共役で不変）で、<InlineMath math="\rho" /> が既約なので、シューアの補題により、スカラー行列である。そのトレースは <InlineMath math="\displaystyle \dfrac{1}{6}\sum_t\chi_\rho(t) = 0" /> なので、<InlineMath math="\hat{f}(\rho) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">有限群で見たフーリエ変換の枠組みは、コンパクト群でも、そのまま使えます。和が無限和になりますが、反転公式とプランシュレルの等式は、同じ形で成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (反転公式とプランシュレルの等式)">
                <p><InlineMath math="G" /> をコンパクト群、<InlineMath math="\hat{G}" /> を既約ユニタリ表現の同値類の集合とする。<InlineMath math="f \in L^2(G)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}f(g) &= \sum_{\pi \in \hat{G}}d_\pi\operatorname{tr}\bigl(\hat{f}(\pi)\pi(g)\bigr), \\ \|f\|_{L^2(G)}^2 &= \sum_{\pi \in \hat{G}}d_\pi\|\hat{f}(\pi)\|_{HS}^2\end{aligned}" />
                <p>ここで、<InlineMath math="\|A\|_{HS}^2 = \operatorname{tr}(A^*A)" /> は、ヒルベルト・シュミットノルムである。第 1 式の和は <InlineMath math="L^2" /> の意味で収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="\pi" /> の基底を固定し、行列要素を <InlineMath math="\pi_{ij}(g)" /> とする。Theorem 2.5-1 の直交関係により、<InlineMath math="\{\sqrt{d_\pi}\,\pi_{ij}\}" /> は、<InlineMath math="L^2(G)" /> の正規直交系で、Theorem 2.5-2（ピーター・ワイル）により、完全である。よって、任意の <InlineMath math="f \in L^2(G)" /> は、<InlineMath math="\displaystyle f = \displaystyle \sum_{\pi, i, j}d_\pi\langle f, \pi_{ij}\rangle\pi_{ij}" /> と展開でき、<InlineMath math="\displaystyle \|f\|_2^2 = \displaystyle \sum_{\pi, i, j}d_\pi|\langle f, \pi_{ij}\rangle|^2" /> である。ここで、<InlineMath math="\langle f, \pi_{ij}\rangle = \displaystyle \int f\overline{\pi_{ij}}\, d\mu = \int f(g)\bigl(\pi(g)^*\bigr)_{ji}\, d\mu = \hat{f}(\pi)_{ji}" /> である。よって、<InlineMath math="\displaystyle \sum_{i, j}\hat{f}(\pi)_{ji}\pi_{ij}(g) = \operatorname{tr}(\hat{f}(\pi)\pi(g))" /> と、<InlineMath math="\displaystyle \sum_{i, j}|\hat{f}(\pi)_{ji}|^2 = \|\hat{f}(\pi)\|_{HS}^2" /> から、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.4-1 の反転公式を、Example 7.4-1 の関数で確かめます。</p>

            <ContentBox type="example" title={<span>Example 7.4-2 (<InlineMath math="S_3" /> での確認)</span>}>
                <p>Example 7.4-1 の <InlineMath math="f = \mathbf{1}_T" /> では、反転公式から、<InlineMath math="f(g) = \dfrac{1}{2}\cdot1 + (-\dfrac{1}{2})\mathrm{sgn}(g) + 2\operatorname{tr}(0) = \dfrac{1 - \mathrm{sgn}(g)}{2}" /> である。互換では <InlineMath math="1" />、単位元と 3 次の巡回置換では <InlineMath math="0" /> となり、<InlineMath math="\mathbf{1}_T" /> と一致する。プランシュレルの等式は、左辺 <InlineMath math="\|f\|_2^2 = \dfrac{3}{6} = \dfrac{1}{2}" />、右辺 <InlineMath math="1\cdot\dfrac{1}{4} + 1\cdot\dfrac{1}{4} + 2\cdot0 = \dfrac{1}{2}" /> で成り立つ。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハイゼンベルク群</h2>

            <p className="leading-relaxed">コンパクトでない非可換群の最も基本的な例は、ハイゼンベルク群です。量子力学の正準交換関係に、対応しています。</p>

            <ContentBox type="definition" title="Definition 7.4-2 (ハイゼンベルク群とシュレーディンガー表現)">
                <p>集合 <InlineMath math="\mathbb{H} = \mathbb{R}^3" /> に、次の積を入れたものを<b>ハイゼンベルク群</b>という。</p>
                <BlockMath math="\begin{aligned}&(x, y, t)(x', y', t') \\ &= \Bigl(x + x',\, y + y',\, t + t' + \tfrac{1}{2}(xy' - x'y)\Bigr)\end{aligned}" />
                <p><InlineMath math="\lambda \in \mathbb{R}\setminus\{0\}" /> に対し、<InlineMath math="L^2(\mathbb{R})" /> への<b>シュレーディンガー表現</b> <InlineMath math="\pi_\lambda" /> を、次で定める。</p>
                <BlockMath math="\bigl[\pi_\lambda(x, y, t)\varphi\bigr](u) = e^{i\lambda(t + yu + xy/2)}\varphi(u + x)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-3 (積と逆元)">
                <p><InlineMath math="(1, 0, 0)(0, 2, 0) = (1, 2, 1)" /> で、<InlineMath math="(0, 2, 0)(1, 0, 0) = (1, 2, -1)" /> なので、<InlineMath math="\mathbb{H}" /> は非可換である。単位元は <InlineMath math="(0, 0, 0)" /> で、逆元は <InlineMath math="(x, y, t)^{-1} = (-x, -y, -t)" /> である。中心は、<InlineMath math="\{(0, 0, t)\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ハイゼンベルク群には、量子力学の位置と運動量に対応する、<InlineMath math="L^2(\mathbb{R})" /> 上のユニタリ表現があります。これがシュレーディンガー表現です。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (シュレーディンガー表現)">
                <p><InlineMath math="\pi_\lambda" /> は、<InlineMath math="L^2(\mathbb{R})" /> のユニタリ表現である。さらに、<InlineMath math="T_x\varphi(u) = \varphi(u + x)" />、<InlineMath math="M_y\varphi(u) = e^{i\lambda yu}\varphi(u)" /> とおくと、次が成り立つ。</p>
                <BlockMath math="T_xM_y = e^{i\lambda xy}M_yT_x" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi_\lambda(x, y, t)" /> は、位相因子の掛け算と、平行移動の合成なので、ユニタリである。<InlineMath math="\pi_\lambda(a)\pi_\lambda(b)\varphi(u)" />（<InlineMath math="a = (x, y, t)" />、<InlineMath math="b = (x', y', t')" />）を計算すると、位相は <InlineMath math="\lambda\bigl(t + t' + (y + y')u + \tfrac{xy}{2} + \tfrac{x'y'}{2} + xy'\bigr)" /> で、<InlineMath math="\varphi(u + x + x')" /> に作用する。一方、<InlineMath math="ab = \bigl(x + x', y + y', t + t' + \tfrac{xy' - x'y}{2}\bigr)" /> の位相は、<InlineMath math="\tfrac{xy' - x'y}{2} + \tfrac{(x + x')(y + y')}{2} = xy' + \tfrac{xy}{2} + \tfrac{x'y'}{2}" /> を含み、一致する。後半は、<InlineMath math="T_xM_y\varphi(u) = e^{i\lambda y(u + x)}\varphi(u + x) = e^{i\lambda xy}M_yT_x\varphi(u)" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 7.4-1 の交換関係を、具体的な数値で確かめます。</p>

            <ContentBox type="example" title="Example 7.4-4 (交換関係の確認)">
                <p><InlineMath math="\lambda = 1" />、<InlineMath math="x = 1" />、<InlineMath math="y = \pi" /> では、<InlineMath math="T_1M_\pi = e^{i\pi}M_\pi T_1 = -M_\pi T_1" /> である。実際、<InlineMath math="\varphi \equiv 1" /> に対し、<InlineMath math="T_1M_\pi\varphi(u) = e^{i\pi(u + 1)} = -e^{i\pi u}" />、<InlineMath math="M_\pi T_1\varphi(u) = e^{i\pi u}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">シュレーディンガー表現を使って、ハイゼンベルク群上の関数のフーリエ変換を作ると、プランシュレルの等式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (ハイゼンベルク群のプランシュレルの等式)">
                <p><InlineMath math="f \in \mathcal{S}(\mathbb{H})" /> とし、<InlineMath math="\displaystyle \pi_\lambda(f) = \displaystyle \int_{\mathbb{H}}f(x, y, t)\pi_\lambda(x, y, t)\, dx\,dy\,dt" /> とおく。このとき、次が成り立つ。</p>
                <BlockMath math="\int_{\mathbb{H}}|f|^2\, dx\,dy\,dt = \frac{1}{4\pi^2}\int_{\mathbb{R}}\|\pi_\lambda(f)\|_{HS}^2\,|\lambda|\, d\lambda" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f^\lambda(x, y) = \displaystyle \int f(x, y, t)e^{i\lambda t}\, dt" /> とおく。定義から、<InlineMath math="\pi_\lambda(f)\varphi(u) = \displaystyle \iint f^\lambda(x, y)e^{i\lambda(yu + xy/2)}\varphi(u + x)\, dx\,dy" /> で、<InlineMath math="v = u + x" /> とすると、これは、次の核をもつ積分作用素である。</p>
                <BlockMath math="K_\lambda(u, v) = \int f^\lambda(v - u, y)\,e^{i\lambda y(u + v)/2}\, dy" />
                <p><InlineMath math="s = v - u" />、<InlineMath math="w = (u + v)/2" /> とおくと、<InlineMath math="K_\lambda" /> は、<InlineMath math="f^\lambda" /> の <InlineMath math="y" /> についてのフーリエ変換の、<InlineMath math="(s, -\lambda w)" /> での値である。ヤコビアンは 1 で、<InlineMath math="w" /> の積分は、<InlineMath math="\eta = -\lambda w" /> の置換で <InlineMath math="\dfrac{1}{|\lambda|}" /> 倍の、<InlineMath math="\eta" /> の積分になる。3-4 フーリエ解析 の Theorem 3.4-1（プランシュレルの等式）で、<InlineMath math="\displaystyle \int|\widehat{f^\lambda(s, \cdot)}(\eta)|^2\, d\eta = 2\pi\int|f^\lambda(s, y)|^2\, dy" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned}\|\pi_\lambda(f)\|_{HS}^2 &= \iint|K_\lambda|^2\, du\,dv \\ &= \frac{2\pi}{|\lambda|}\iint|f^\lambda(s, y)|^2\, ds\,dy\end{aligned}" />
                <p><InlineMath math="|\lambda|" /> を掛けて <InlineMath math="\lambda" /> で積分し、<InlineMath math="t" /> についてのプランシュレルの等式 <InlineMath math="\displaystyle \int|f^\lambda|^2\, d\lambda = 2\pi\int|f|^2\, dt" /> を使うと、右辺は <InlineMath math="4\pi^2\|f\|_2^2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.4-2 を、変数分離した関数で確かめます。</p>

            <ContentBox type="example" title="Example 7.4-5 (ハイゼンベルク群での表現の分解)">
                <p><InlineMath math="f(x, y, t) = g(x, y)h(t)" /> の形では、<InlineMath math="f^\lambda(x, y) = g(x, y)\hat{h}(-\lambda)" />（<InlineMath math="\hat{h}" /> は <InlineMath math="h" /> のフーリエ変換）である。Theorem 7.4-2 の右辺は、<InlineMath math="\dfrac{1}{4\pi^2}\displaystyle \int\dfrac{2\pi}{|\lambda|}|\hat{h}(-\lambda)|^2\|g\|_2^2\,|\lambda|\, d\lambda = \dfrac{1}{2\pi}\|\hat{h}\|_2^2\|g\|_2^2 = \|h\|_2^2\|g\|_2^2" /> で、左辺 <InlineMath math="\|f\|_2^2 = \|g\|_2^2\|h\|_2^2" /> と一致する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ランダム行列と作用素環への展望</h2>

            <p className="leading-relaxed">非可換調和解析は、ランダム行列と作用素環の理論にも現れます。ここでは、最も簡単な例を調べます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (ユニタリ群の指標の直交性)">
                <p><InlineMath math="U(N)" /> のハール測度（確率測度）に関する期待値を <InlineMath math="\mathbb{E}" /> とする。標準表現（<InlineMath math="U \mapsto U" />）の指標 <InlineMath math="\operatorname{tr}U" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mathbb{E}\bigl|\operatorname{tr}U\bigr|^2 = 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>標準表現は、<InlineMath math="U(N)" /> の既約表現である（<InlineMath math="\mathbb{C}^N" /> に不変部分空間がないことは、<InlineMath math="U(N)" /> が <InlineMath math="\mathbb{C}^N" /> の任意の単位ベクトルを任意の単位ベクトルに写すことによる）。Theorem 2.5-1 の直交関係から、既約表現の指標は正規直交系で、<InlineMath math="\displaystyle \int|\chi_\pi|^2\, d\mu = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 7.4-2 の指標の直交性が、ユニタリ群のランダム行列の統計に使えることを、<InlineMath math="\operatorname{tr}U^2" /> の分散で見ます。</p>

            <ContentBox type="example" title="Example 7.4-6 (U の 2 乗のトレースの分散)">
                <p><InlineMath math="N \ge 2" /> とする。<InlineMath math="\operatorname{tr}(U^2) = \chi_{\mathrm{Sym}^2}(U) - \chi_{\Lambda^2}(U)" />（対称テンソルと交代テンソルの指標の差）である。<InlineMath math="\mathrm{Sym}^2" /> と <InlineMath math="\Lambda^2" /> は、既約で、互いに同値でない。これは次のようにしてわかる。対角行列 <InlineMath math="\mathrm{diag}(t_1, \ldots, t_N)" /> は、<InlineMath math="e_ie_j" />（<InlineMath math="i \le j" />）を <InlineMath math="t_it_j" /> 倍し、これらの重み <InlineMath math="t_it_j" /> は、<InlineMath math="(t_1, \ldots, t_N)" /> の関数として互いに異なる。したがって、<InlineMath math="\mathrm{Sym}^2" /> の不変部分空間 <InlineMath math="W \ne 0" /> は、いくつかの <InlineMath math="e_ie_j" /> を含み、<InlineMath math="W" /> は <InlineMath math="e_ie_j" /> の張る直線の直和である。<InlineMath math="e_i^2 \in W" /> ならば、<InlineMath math="e_i" /> を <InlineMath math="(e_i + e_j)/\sqrt{2}" /> に写すユニタリ行列を作用させて <InlineMath math="e_ie_j \in W" /> を得る。<InlineMath math="e_ie_j \in W" />（<InlineMath math="i \ne j" />）ならば、<InlineMath math="e_i \mapsto (e_i + e_j)/\sqrt{2}" />、<InlineMath math="e_j \mapsto (-e_i + e_j)/\sqrt{2}" /> で <InlineMath math="(e_j^2 - e_i^2)/2 \in W" /> となり、重み空間への射影で <InlineMath math="e_i^2, e_j^2 \in W" /> を得る。さらに、置換行列で添字を入れ替えると、すべての <InlineMath math="e_ke_l" /> が <InlineMath math="W" /> に入り、<InlineMath math="W = \mathrm{Sym}^2" /> である。<InlineMath math="\Lambda^2" /> も、重み <InlineMath math="t_it_j" />（<InlineMath math="i < j" />）が互いに異なり、置換行列で <InlineMath math="e_i \wedge e_j" /> を互いに移せるので、既約である。次元 <InlineMath math="N(N+1)/2" /> と <InlineMath math="N(N-1)/2" /> が異なるので、互いに同値でない。よって、指標の直交性から、<InlineMath math="\mathbb{E}|\operatorname{tr}U^2|^2 = 1 + 1 = 2" /> である。一般に、ディアコニスとシャハシャハニは、<InlineMath math="\mathbb{E}|\operatorname{tr}U^j|^2 = \min(j, N)" /> を示し、<InlineMath math="N \to \infty" /> で、<InlineMath math="\operatorname{tr}U^j" /> が、分散 <InlineMath math="j" /> の複素ガウス分布に収束することを導いた。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、非可換調和解析の広がりについて述べます。</p>

            <ContentBox type="remark" title="非可換調和解析の広がり">
                <p>ハイゼンベルク群の、<InlineMath math="\lambda \neq 0" /> の既約ユニタリ表現は、<InlineMath math="\pi_\lambda" /> に限られます（ストーン・フォン・ノイマンの定理）。これは、量子力学で、位置と運動量の交換関係 <InlineMath math="[Q, P] = i\hbar" /> を満たす既約表現が、本質的に 1 つであることに対応します。一般のリー群では、既約表現を、余随伴軌道で分類するキリロフの軌道法や、<InlineMath math="SL(2, \mathbb{R})" /> に対するハリシュ・チャンドラのプランシュレル公式があります（リー群とリー代数、表現論IIの内容）。有限群 <InlineMath math="G" /> では、群の左正則表現が生成する作用素環は、<InlineMath math="\displaystyle \bigoplus_{\pi}M_{d_\pi}(\mathbb{C})" /> と同型で、これは、Theorem 7.4-1 のプランシュレルの等式の代数的な言い換えです。無限離散群では、この作用素環（群フォン・ノイマン環、被約群 C* 環）が、作用素環論の主要な研究対象です。</p>
                <p>以上で、調和解析の概観を終えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、非可換な群のフーリエ変換と、ハイゼンベルク群のプランシュレルの等式を調べました。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクト群では、フーリエ変換は行列値で、ピーター・ワイルの定理から、反転公式とプランシュレルの等式 <InlineMath math="\|f\|_2^2 = \sum d_\pi\|\hat{f}(\pi)\|_{HS}^2" /> が従う（Theorem 7.4-1）。</li>
                    <li>ハイゼンベルク群は非可換で、シュレーディンガー表現 <InlineMath math="\pi_\lambda" /> は、<InlineMath math="T_xM_y = e^{i\lambda xy}M_yT_x" /> を満たし、プランシュレルの等式は <InlineMath math="\lambda" /> について連続的な和になる（Proposition 7.4-1、Theorem 7.4-2）。</li>
                    <li>ユニタリ群の指標の直交性は、ランダム行列の統計量の計算に使われる（Proposition 7.4-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
