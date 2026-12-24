import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH41 } from '../figures/Figures';

export default function HardyLittlewoodMaximalOperator() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 4 章では、調和解析の中心的な道具である、特異積分作用素の理論を展開します。その出発点が、ハーディ＝リトルウッドの極大作用素です。3-3 測度論 §6.3 では、<InlineMath math="\mathbb{R}" /> 上で、極大関数の弱 <InlineMath math="(1, 1)" /> 型評価を、区間に対するヴィタリの被覆補題で示しました。この節では、これを <InlineMath math="\mathbb{R}^n" /> に拡張し、補間（Theorem 1.4-1）で <InlineMath math="L^p" /> 有界性を導き、ルベーグの微分定理の <InlineMath math="\mathbb{R}^n" /> 版と、放射状に減少する核による評価を示します。最後に、特異積分の理論の基本となる、カルデロン＝ジグムント分解を与えます。</p>

            <p className="leading-relaxed">以下、<InlineMath math="B(x, r)" /> は中心 <InlineMath math="x" />、半径 <InlineMath math="r" /> の開球とし、<InlineMath math="|E|" /> は <InlineMath math="E" /> のルベーグ測度とします。<InlineMath math="|B(x, r)| = v_nr^n" />（<InlineMath math="v_n" /> は単位球の体積）です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極大作用素の弱 <InlineMath math="(1, 1)" /> 型評価</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (ハーディ＝リトルウッドの極大作用素)">
                <p><InlineMath math="f \in L^1_{\mathrm{loc}}(\mathbb{R}^n)" /> に対して、<InlineMath math="f" /> の<b>極大関数</b>（maximal function）<InlineMath math="Mf" /> を、次で定める。</p>
                <BlockMath math="Mf(x) = \sup_{r > 0}\frac{1}{|B(x, r)|}\int_{B(x, r)}|f(y)|\, dy" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (区間の指示関数の極大関数)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f = \mathbf{1}_{[0, 1]}" /> とする。<InlineMath math="0 \le x \le 1" /> では、小さい <InlineMath math="r" /> をとれば平均が 1 になるので <InlineMath math="Mf(x) = 1" /> である。<InlineMath math="x > 1" /> では、<InlineMath math="r = x" />（区間 <InlineMath math="[0, 2x]" />）で最大になり、<InlineMath math="Mf(x) = \dfrac{1}{2x}" /> である。<InlineMath math="x < 0" /> では、<InlineMath math="r = 1 - x" /> で最大になり、<InlineMath math="Mf(x) = \dfrac{1}{2(1 - x)}" /> である。<InlineMath math="Mf \notin L^1" /> で、<InlineMath math="\displaystyle \int_1^\infty\frac{dx}{2x} = \infty" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<><InlineMath math="f = \mathbf{1}_{[0, 1]}" /> とその極大関数 <InlineMath math="Mf" />。<InlineMath math="[0, 1]" /> の外では <InlineMath math="1/(2x)" />（<InlineMath math="x > 1" />）と <InlineMath math="1/(2(1 - x))" />（<InlineMath math="x < 0" />）の形で減衰し、積分可能でない。</>}>
                <FigH41 />
            </Figure>

            <p className="leading-relaxed">弱型評価の証明に、次の被覆補題を使います。</p>

            <ContentBox type="lemma" title="Lemma 4.1-1 (ヴィタリの被覆補題)">
                <p><InlineMath math="\mathbb{R}^n" /> の球の有限族 <InlineMath math="\{B_i\}" /> に対し、互いに交わらない部分族 <InlineMath math="\{B_{i_j}\}" /> で、次を満たすものがある。ここで <InlineMath math="3B" /> は、<InlineMath math="B" /> と同じ中心をもち、半径を 3 倍にした球である。</p>
                <BlockMath math="\bigcup_i B_i \subset \bigcup_j 3B_{i_j}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>半径が最大の球 <InlineMath math="B_{i_1}" /> を選ぶ。<InlineMath math="B_{i_1}" /> と交わる球を除き、残りから、半径が最大の球 <InlineMath math="B_{i_2}" /> を選ぶ。これを繰り返す。族は有限なので、手続きは有限回で終わる。除かれた球 <InlineMath math="B" /> は、ある選ばれた球 <InlineMath math="B_{i_j}" /> と交わり、その半径は <InlineMath math="B" /> の半径以上である。したがって <InlineMath math="B \subset 3B_{i_j}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">極大作用素 <InlineMath math="Mf" /> は、点ごとに、平均の最大値を取る操作です。その評価が、この節の中心となる次の定理です。</p>

            <ContentBox type="theorem" title={<span>Theorem 4.1-1 (極大作用素の弱 <InlineMath math="(1, 1)" /> 型評価)</span>}>
                <p><InlineMath math="f \in L^1(\mathbb{R}^n)" />、<InlineMath math="t > 0" /> に対して、次が成り立つ。</p>
                <BlockMath math="\bigl|\{x : Mf(x) > t\}\bigr| \le \frac{3^n}{t}\,\|f\|_1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E_t = \{Mf > t\}" /> は開集合（<InlineMath math="Mf" /> は下半連続）である。<InlineMath math="K \subset E_t" /> をコンパクト集合とする。各 <InlineMath math="x \in K" /> に対し、<InlineMath math="\displaystyle \int_{B_x}|f| > t|B_x|" /> となる球 <InlineMath math="B_x" /> (<InlineMath math="x" /> を中心とする) がある。有限個の球 <InlineMath math="B_1, \dots, B_N" /> で <InlineMath math="K" /> を覆い、Lemma 4.1-1 を適用して、互いに交わらない部分族 <InlineMath math="B_{i_j}" /> を選ぶ。次の評価を得る。</p>
                <BlockMath math="\begin{aligned} |K| &\le \sum_j|3B_{i_j}| = 3^n\sum_j|B_{i_j}| \\ &\le \frac{3^n}{t}\sum_j\int_{B_{i_j}}|f| \le \frac{3^n}{t}\|f\|_1 \end{aligned}" />
                <p className="mt-2">測度の内部正則性により、<InlineMath math="|E_t|" /> は、このような <InlineMath math="|K|" /> の上限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.1-1 の評価を、Example 4.1-1 の関数 <InlineMath math="f" /> で具体的に計算して確かめます。</p>

            <ContentBox type="example" title="Example 4.1-2 (弱型評価の確認)">
                <p>Example 4.1-1 の <InlineMath math="f" /> で、<InlineMath math="|\{Mf > t\}|" /> を計算する。<InlineMath math="t < 1/2" /> のとき、<InlineMath math="[0, 1]" /> と、<InlineMath math="1 < x < 1/(2t)" /> と、<InlineMath math="1 - 1/(2t) < x < 0" /> の和集合で、測度は <InlineMath math="\dfrac{1}{t} - 1" /> である。<InlineMath math="1/2 \le t < 1" /> のときは <InlineMath math="[0, 1]" /> だけで、測度は 1 である。したがって、<InlineMath math="t|\{Mf > t\}| = 1 - t < 1" /> で、<InlineMath math="\|f\|_1 = 1" /> と比べると、定数 <InlineMath math="3^n = 3" /> は、この例では 1 でも十分である。</p>
            </ContentBox>

            <p className="leading-relaxed">弱 <InlineMath math="(1, 1)" /> 型評価から、<InlineMath math="L^p" />（<InlineMath math="1 < p \le \infty" />）での有界性が従います。</p>

            <ContentBox type="corollary" title={<span>Corollary 4.1-1 (極大作用素の <InlineMath math="L^p" /> 有界性)</span>}>
                <p><InlineMath math="1 < p \le \infty" /> ならば、<InlineMath math="\|Mf\|_p \le C_{n, p}\|f\|_p" /> である。<InlineMath math="p < \infty" /> のとき、定数は <InlineMath math="C_{n, p} = 2\bigl(p\,3^n/(p - 1)\bigr)^{1/p}" /> ととれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> は劣線形で、<InlineMath math="\|Mf\|_\infty \le \|f\|_\infty" />（<InlineMath math="A_1 = 1" />）で、Theorem 4.1-1 により、弱 <InlineMath math="(1, 1)" /> 型（<InlineMath math="A_0 = 3^n" />）である。Theorem 1.4-1 の <InlineMath math="p_1 = \infty" /> の評価で <InlineMath math="p_0 = 1" /> とすれば、<InlineMath math="\|Mf\|_p^p \le \dfrac{p\,2^p\,3^n}{p - 1}\|f\|_p^p" /> で、主張の定数を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 4.1-1 の定数を、<InlineMath math="n = 1" />、<InlineMath math="p = 2" /> の場合に、具体的に評価します。</p>

            <ContentBox type="example" title="Example 4.1-3 (定数の評価)">
                <p><InlineMath math="n = 1" />、<InlineMath math="p = 2" /> のとき、<InlineMath math="C_{1, 2}^2 = 4 \cdot 2 \cdot 3 = 24" /> で、<InlineMath math="\|Mf\|_2 \le \sqrt{24}\|f\|_2" /> である（Example 1.4-4）。<InlineMath math="n = 2" />、<InlineMath math="p = 2" /> では、<InlineMath math="C^2 = 4 \cdot 2 \cdot 9 = 72" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルベーグの微分定理と放射状減少核</h2>

            <p className="leading-relaxed">弱型評価の応用として、<InlineMath math="\mathbb{R}^n" /> でのルベーグの微分定理を示します。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (ルベーグの微分定理)">
                <p><InlineMath math="f \in L^1_{\mathrm{loc}}(\mathbb{R}^n)" /> ならば、ほとんどすべての <InlineMath math="x" /> で、次が成り立つ。</p>
                <BlockMath math="\lim_{r \to 0}\frac{1}{|B(x, r)|}\int_{B(x, r)}f(y)\, dy = f(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所性から、<InlineMath math="f \in L^1" /> としてよい。<InlineMath math="\displaystyle \Omega f(x) = \displaystyle \limsup_{r \to 0}\left|\frac{1}{|B(x, r)|}\int_{B(x, r)}f - f(x)\right|" /> とおく。<InlineMath math="g \in C_c" /> に対しては、連続性から <InlineMath math="\Omega g = 0" /> である。<InlineMath math="\Omega f \le M(f - g) + |f - g|" /> なので、Theorem 4.1-1 により、次が成り立つ。</p>
                <BlockMath math="|\{\Omega f > 2t\}| \le |\{M(f - g) > t\}| + |\{|f - g| > t\}| \le \frac{3^n + 1}{t}\|f - g\|_1" />
                <p className="mt-2"><InlineMath math="C_c" /> は <InlineMath math="L^1" /> で稠密なので、右辺はいくらでも小さくでき、<InlineMath math="|\{\Omega f > 2t\}| = 0" />（すべての <InlineMath math="t > 0" />）である。よって <InlineMath math="\Omega f = 0" /> がほとんどすべての点で成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.1-2（ルベーグの微分定理）を、指示関数 <InlineMath math="\mathbf{1}_{[0, 1]}" /> で確かめます。</p>

            <ContentBox type="example" title="Example 4.1-4 (微分定理の確認)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" /> とする。<InlineMath math="x = 1/2" /> では、<InlineMath math="r < 1/2" /> のとき平均が 1 なので、極限は <InlineMath math="f(1/2) = 1" /> である。不連続点 <InlineMath math="x = 0" /> では、平均は <InlineMath math="r \to 0" /> で <InlineMath math="1/2" /> で、<InlineMath math="f(0) = 1" /> と一致しない。しかし、<InlineMath math="x = 0" /> は、測度 0 の例外集合である。</p>
            </ContentBox>

            <p className="leading-relaxed">極大関数は、畳み込みによる近似の収束を制御する、普遍的な評価でもあります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (放射状に減少する核による評価)">
                <p><InlineMath math="K(x) = k(|x|)" /> を、<InlineMath math="k \ge 0" /> が非増加で <InlineMath math="K \in L^1(\mathbb{R}^n)" /> とし、<InlineMath math="K_\varepsilon(x) = \varepsilon^{-n}K(x/\varepsilon)" /> とおく。このとき、すべての <InlineMath math="f \in L^1_{\mathrm{loc}}" /> で、次が成り立つ。</p>
                <BlockMath math="\sup_{\varepsilon > 0}|(K_\varepsilon * f)(x)| \le \|K\|_1\, Mf(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K_\varepsilon" /> も同じ形なので、<InlineMath math="\varepsilon = 1" /> のみ示す。<InlineMath math="\displaystyle K(y) = \displaystyle \int_0^\infty\mathbf{1}_{\{K > u\}}(y)\, du" /> で、各 <InlineMath math="\{K > u\}" /> は、<InlineMath math="0" /> を中心とする球 <InlineMath math="B_u" /> である（<InlineMath math="k" /> が非増加であるため、境界を除いて）。したがって、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} |K * f(x)| &\le \int_0^\infty\int_{B_u}|f(x - y)|\, dy\, du \\ &\le Mf(x)\int_0^\infty|B_u|\, du = \|K\|_1Mf(x) \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 4.1-1 の評価が、ポアソン核とガウス核という、調和解析で最もよく使う 2 つの近似核に適用できることを確かめます。</p>

            <ContentBox type="example" title="Example 4.1-5 (ポアソン核とガウス核)">
                <p><InlineMath math="n = 1" /> のポアソン核 <InlineMath math="P(x) = \dfrac{1}{\pi(1 + x^2)}" /> は、放射状に減少し、<InlineMath math="\|P\|_1 = 1" /> である。したがって、調和関数としての拡張 <InlineMath math="u(x, \varepsilon) = P_\varepsilon * f(x)" /> は、<InlineMath math="|u(x, \varepsilon)| \le Mf(x)" /> を満たす。ガウス核 <InlineMath math="G(x) = (4\pi)^{-n/2}e^{-|x|^2/4}" />（熱核）も同様で、<InlineMath math="\|G\|_1 = 1" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カルデロン＝ジグムント分解</h2>

            <p className="leading-relaxed">最後に、特異積分作用素の弱型評価の鍵になる、関数の分解を示します。関数を、有界な「良い部分」と、小さな立方体に台をもつ平均 0 の「悪い部分」に分けます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-3 (カルデロン＝ジグムント分解)">
                <p><InlineMath math="f \in L^1(\mathbb{R}^n)" />、<InlineMath math="\alpha > 0" /> とする。互いに交わらない二進立方体 <InlineMath math="Q_j" /> が存在して、次を満たす。</p>
                <BlockMath math="\begin{aligned} &\alpha < \frac{1}{|Q_j|}\int_{Q_j}|f| \le 2^n\alpha, \\ &|f| \le \alpha \quad (\text{a.e. on } \mathbb{R}^n \setminus \textstyle\bigcup_j Q_j), \\ &\sum_j|Q_j| \le \frac{\|f\|_1}{\alpha} \end{aligned}" />
                <p>したがって、<InlineMath math="f = g + b" />、<InlineMath math="\displaystyle b = \sum_jb_j" /> と分けられる。<InlineMath math="|g| \le 2^n\alpha" /> で、<InlineMath math="b_j" /> は <InlineMath math="Q_j" /> に台をもち、<InlineMath math="\displaystyle \int b_j = 0" />、<InlineMath math="\displaystyle \|b_j\|_1 \le 2\int_{Q_j}|f|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二進立方体（辺が <InlineMath math="2^{-m}" /> で、頂点が <InlineMath math="2^{-m}\mathbb{Z}^n" /> の点の立方体）のうち、平均 <InlineMath math="\displaystyle \dfrac{1}{|Q|}\displaystyle \int_Q|f|" /> が <InlineMath math="\alpha" /> を超えるものを考える。<InlineMath math="|Q| \ge \|f\|_1/\alpha" /> の立方体では、平均が <InlineMath math="\alpha" /> 以下なので、条件を満たす立方体は、大きさが有界で、極大なものがとれ、これらが互いに交わらない <InlineMath math="Q_j" /> である。<InlineMath math="Q_j" /> の親 <InlineMath math="\tilde{Q}_j" /> は条件を満たさないので、<InlineMath math="\displaystyle \dfrac{1}{|Q_j|}\displaystyle \int_{Q_j}|f| \le \dfrac{2^n}{|\tilde{Q}_j|}\int_{\tilde{Q}_j}|f| \le 2^n\alpha" /> である。<InlineMath math="\displaystyle \sum_j|Q_j| \le \alpha^{-1}\sum_j\displaystyle \int_{Q_j}|f| \le \|f\|_1/\alpha" /> である。<InlineMath math="\displaystyle \bigcup_jQ_j" /> の外では、すべての二進立方体の平均が <InlineMath math="\alpha" /> 以下で、ルベーグの微分定理（二進立方体版）から <InlineMath math="|f| \le \alpha" /> がほとんどすべての点で成り立つ。</p>
                <p className="mt-2"><InlineMath math="g = f" />（<InlineMath math="\bigcup Q_j" /> の外）、<InlineMath math="\displaystyle g = \dfrac{1}{|Q_j|}\displaystyle \int_{Q_j}f" />（<InlineMath math="Q_j" /> 上）、<InlineMath math="b_j = (f - g)\mathbf{1}_{Q_j}" /> とおけば、分解の性質を得る。<InlineMath math="\displaystyle \|b_j\|_1 \le \displaystyle \int_{Q_j}|f| + |Q_j||g| \le 2\int_{Q_j}|f|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.1-3（カルデロン＝ジグムント分解）を、1 次元の簡単な関数で、実際に行ってみます。</p>

            <ContentBox type="example" title="Example 4.1-6 (分解の具体例)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f = 8\cdot\mathbf{1}_{[0, 1/4]}" />、<InlineMath math="\alpha = 2" /> とする。<InlineMath math="\|f\|_1 = 2" /> である。二進区間 <InlineMath math="[0, 1/4]" />（平均 8）、<InlineMath math="[0, 1/2]" />（平均 4）は平均が <InlineMath math="2" /> を超え、<InlineMath math="[0, 1]" />（平均 <InlineMath math="2" />）は超えない。極大なものは <InlineMath math="Q_1 = [0, 1/2]" /> で、平均 <InlineMath math="4 \le 2\alpha = 4" /> である。<InlineMath math="\sum|Q_j| = \dfrac{1}{2} \le \dfrac{\|f\|_1}{\alpha} = 1" /> である。<InlineMath math="g = 4\cdot\mathbf{1}_{[0, 1/2]}" /> で、<InlineMath math="b = f - g" /> は、<InlineMath math="[0, 1/4]" /> で <InlineMath math="4" />、<InlineMath math="(1/4, 1/2]" /> で <InlineMath math="-4" /> をとり、<InlineMath math="\displaystyle \int b = 0" />、<InlineMath math="\displaystyle \|b\|_1 = 2 \le 2\int_{Q_1}|f| = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、極大作用素の役割と、さらに先の話題を述べます。</p>

            <ContentBox type="remark" title="極大作用素の役割と一般化">
                <p>極大作用素は、ルベーグの微分定理だけでなく、フーリエ級数の収束（カールソンの定理）、特異積分の評価、ハーディ空間の特徴づけなど、調和解析の全体に現れます。<InlineMath math="Mf" /> の重み付き評価（マッケンハウプトの <InlineMath math="A_p" /> 条件）も、重要な理論です。また、カルデロン＝ジグムント分解は、次の節以降で、弱 <InlineMath math="(1, 1)" /> 型評価の証明に使います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、極大作用素の評価と、関数を分解する技術を準備しました。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極大関数 <InlineMath math="Mf" /> は、弱 <InlineMath math="(1, 1)" /> 型（定数 <InlineMath math="3^n" />）かつ <InlineMath math="L^p" /> 有界である（Theorem 4.1-1、Corollary 4.1-1）。</li>
                    <li>ルベーグの微分定理が <InlineMath math="\mathbb{R}^n" /> で成り立つ（Theorem 4.1-2）。</li>
                    <li>放射状に減少する核による畳み込みは <InlineMath math="Mf" /> で評価される（Proposition 4.1-1）。</li>
                    <li>カルデロン＝ジグムント分解は、<InlineMath math="f" /> を有界な部分と平均 0 の部分に分ける（Theorem 4.1-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
