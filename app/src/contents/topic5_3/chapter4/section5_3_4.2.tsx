import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RabinowitzGlobalBifurcation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">クランドール＝ラビノヴィッツの定理（Theorem 4.1-1）は、分岐点の近くでの、解の枝の形を教えてくれました。しかし、枝が分岐点からどこまで伸びるかは、何も言いません。この節では、ラビノヴィッツの大域的分岐定理を証明します。この定理は、固有値が重複していても、代数的重複度が奇数でありさえすれば、分岐点から出る解の連結成分が、無限遠まで伸びるか、別の分岐点に戻ることを主張します。</p>

            <p className="leading-relaxed">証明は、前章のルレ＝シャウダー写像度（2.4 節）の、固有値のところで起こる符号の跳びと、連結成分についての位相的な補題の 2 つでできています。方針は、結論が成り立たないと仮定して、連結成分を含む有界な開集合を作り、その上で写像度の整合性が合わないことを示す、背理法です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連結成分の位相的な補題</h2>

            <p className="leading-relaxed">まず、コンパクトな距離空間での、連結成分についての、2 つの補題を示します。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (成分と準成分)">
                <p><InlineMath math="K" /> をコンパクトな距離空間、<InlineMath math="C" /> を <InlineMath math="K" /> の連結成分とする。このとき、<InlineMath math="C" /> を含む <InlineMath math="K" /> の開かつ閉な部分集合（clopen 集合）全体の共通部分は、<InlineMath math="C" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> を含む clopen 集合全体を <InlineMath math="\{A_\alpha\}" />、<InlineMath math="Q = \bigcap A_\alpha" /> とする。<InlineMath math="C \subset Q" /> で、<InlineMath math="Q" /> は閉集合である。<InlineMath math="Q" /> が連結であることを示す。<InlineMath math="Q = A \cup B" />（<InlineMath math="A" />、<InlineMath math="B" /> は互いに交わらない <InlineMath math="Q" /> の閉部分集合、したがって <InlineMath math="K" /> の閉集合）とする。<InlineMath math="K" /> は距離空間なので、互いに交わらない開集合 <InlineMath math="U \supset A" />、<InlineMath math="V \supset B" /> がある。<InlineMath math="K \setminus (U \cup V)" /> はコンパクトで、<InlineMath math="K \setminus Q = \bigcup(K \setminus A_\alpha)" /> に含まれるので、有限個で覆われ、<InlineMath math="W = A_{\alpha_1} \cap \cdots \cap A_{\alpha_n}" /> は clopen で、<InlineMath math="C \subset W \subset U \cup V" /> である。</p>
                <p><InlineMath math="C" /> は連結で、<InlineMath math="C \subset Q = A \cup B" /> なので、<InlineMath math="C \subset A" /> か <InlineMath math="C \subset B" /> である。<InlineMath math="C \subset A" /> とする。<InlineMath math="W \cap U = W \setminus V" /> は、開かつ閉で、<InlineMath math="C" /> を含むので、<InlineMath math="Q \subset W \cap U \subset U" /> である。したがって <InlineMath math="B \subset Q \cap V \subset U \cap V = \emptyset" /> である。<InlineMath math="C \subset B" /> のときも同じである。よって <InlineMath math="Q" /> は連結で、<InlineMath math="C" /> を含むので、<InlineMath math="C" /> の極大性から <InlineMath math="Q = C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">続けて、連結成分を含む clopen 集合を取れることを示します。</p>

            <ContentBox type="lemma" title="Lemma 4.2-2 (clopen 集合による分離)">
                <p><InlineMath math="K" /> をコンパクトな距離空間、<InlineMath math="C" /> を <InlineMath math="K" /> の連結成分、<InlineMath math="\mathcal{U}" /> を <InlineMath math="C" /> を含む <InlineMath math="K" /> の開集合とする。このとき、<InlineMath math="C \subset W \subset \mathcal{U}" /> を満たす clopen 集合 <InlineMath math="W \subset K" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 4.2-1 により、<InlineMath math="C" /> を含む clopen 集合 <InlineMath math="A_\alpha" /> について、<InlineMath math="\bigcap A_\alpha = C \subset \mathcal{U}" /> である。コンパクト集合 <InlineMath math="K \setminus \mathcal{U}" /> は、開集合 <InlineMath math="K \setminus A_\alpha" /> たちで覆われるので、有限個で覆われる。<InlineMath math="W = A_{\alpha_1} \cap \cdots \cap A_{\alpha_n}" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像度の <InlineMath math="\lambda" /> に関する不変性</h2>

            <p className="leading-relaxed">ルレ＝シャウダー写像度のホモトピー不変性（Theorem 2.4-1 (4)）は、領域 <InlineMath math="\Omega" /> を固定した場合の性質でした。ここでは、パラメータ <InlineMath math="\lambda" /> とともに領域が動く場合を扱います。<InlineMath math="\mathcal{O} \subset \mathbb{R} \times X" /> に対して、<InlineMath math="\mathcal{O}_\lambda = \{u : (\lambda, u) \in \mathcal{O}\}" /> と書きます。</p>

            <ContentBox type="lemma" title="Lemma 4.2-3 (領域が動く場合のホモトピー不変性)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="G: \mathbb{R} \times X \to X" /> を連続で、有界集合の像が相対コンパクトな写像、<InlineMath math="F = I - G" /> とする。<InlineMath math="\mathcal{O} \subset \mathbb{R} \times X" /> を有界な開集合とし、区間 <InlineMath math="[\lambda_1, \lambda_2]" /> のすべての <InlineMath math="\lambda" /> について、<InlineMath math="\partial\mathcal{O}" /> の点 <InlineMath math="(\lambda, u)" /> で <InlineMath math="F(\lambda, u) = 0" /> となるものはないとする。このとき、<InlineMath math="d(\lambda) = \deg_{LS}(F(\lambda, \cdot), \mathcal{O}_\lambda, 0)" /> は、<InlineMath math="[\lambda_1, \lambda_2]" /> で一定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial(\mathcal{O}_\lambda) \subset (\partial\mathcal{O})_\lambda" /> なので、<InlineMath math="d(\lambda)" /> は定義される。<InlineMath math="d" /> が局所的に一定であることを示せば、区間の連結性から一定である。<InlineMath math="\lambda_0 \in [\lambda_1, \lambda_2]" /> とし、<InlineMath math="\{u : (\lambda_0, u) \in \overline{\mathcal{O}},\ F(\lambda_0, u) = 0\}" /> を <InlineMath math="Z_0" /> とおく。<InlineMath math="Z_0" /> はコンパクトで、<InlineMath math="\mathcal{O}_{\lambda_0}" /> に含まれる（境界に零点がない）。<InlineMath math="Z_0 \subset \Omega" />、<InlineMath math="\overline{\Omega} \subset \mathcal{O}_{\lambda_0}" /> を満たす有界な開集合 <InlineMath math="\Omega" /> を取る。<InlineMath math="\{\lambda_0\} \times \overline{\Omega}" /> はコンパクトで <InlineMath math="\mathcal{O}" /> に含まれるので、ある <InlineMath math="\tau > 0" /> について、<InlineMath math="[\lambda_0 - \tau, \lambda_0 + \tau] \times \overline{\Omega} \subset \mathcal{O}" /> である。</p>
                <p><InlineMath math="\tau" /> を小さく取れば、<InlineMath math="|\lambda - \lambda_0| \le \tau" /> のとき、<InlineMath math="\overline{\mathcal{O}}" /> の点 <InlineMath math="(\lambda, u)" /> の零点は、<InlineMath math="u \in \Omega" /> を満たす。そうでないとすると、<InlineMath math="\lambda_n \to \lambda_0" />、零点 <InlineMath math="u_n \notin \Omega" /> があり、<InlineMath math="u_n = G(\lambda_n, u_n)" /> のコンパクト性から、<InlineMath math="u_n \to u^*" /> で、<InlineMath math="(\lambda_0, u^*) \in \overline{\mathcal{O}}" />、<InlineMath math="F(\lambda_0, u^*) = 0" />、<InlineMath math="u^* \notin \Omega" /> となり、<InlineMath math="Z_0 \subset \Omega" /> に反する。よって、これらの <InlineMath math="\lambda" /> で、加法性（Theorem 2.4-1 (3)）により、<InlineMath math="d(\lambda) = \deg_{LS}(F(\lambda, \cdot), \Omega, 0)" /> で、右辺は、固定した <InlineMath math="\Omega" /> の上のホモトピー不変性（Theorem 2.4-1 (4)）により、<InlineMath math="|\lambda - \lambda_0| \le \tau" /> で一定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数の跳び</h2>

            <p className="leading-relaxed">次に、<InlineMath math="\lambda" /> が固有値に相当する値（特性値）を通過するときの、写像度の符号の変化を調べます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (特性値と代数的重複度)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="L: X \to X" /> をコンパクトな線形作用素とする。<InlineMath math="\mu \neq 0" /> について、<InlineMath math="I - \mu L" /> が単射でないとき、<InlineMath math="\mu" /> を <InlineMath math="L" /> の<b>特性値</b>という（<InlineMath math="1/\mu" /> が <InlineMath math="L" /> の固有値であることと同値である）。その<b>代数的重複度</b>を、一般固有空間の次元</p>
                <BlockMath math="m(\mu) = \dim\bigcup_{k \ge 1}\ker(I - \mu L)^k" />
                <p>で定める（有限である）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (特性値の例)">
                <p><InlineMath math="X = \mathbb{R}^2" />、<InlineMath math="L = \begin{pmatrix}1 & 0\\0 & 1/2\end{pmatrix}" /> とする。<InlineMath math="I - \mu L" /> が特異になるのは <InlineMath math="\mu = 1" /> と <InlineMath math="\mu = 2" /> で、どちらも代数的重複度は 1 である。一方、<InlineMath math="L' = \begin{pmatrix}1 & 1\\0 & 1\end{pmatrix}" /> では、<InlineMath math="\mu = 1" /> だけが特性値で、<InlineMath math="I - L' = \begin{pmatrix}0 & -1\\0 & 0\end{pmatrix}" />、<InlineMath math="(I - L')^2 = 0" /> なので、<InlineMath math="\ker(I - L')" /> は 1 次元、<InlineMath math="\ker(I - L')^2 = \mathbb{R}^2" /> は 2 次元で、<InlineMath math="m(1) = 2" /> である。幾何的な重複度（固有空間の次元）は 1 でも、代数的重複度は 2 になる。</p>
            </ContentBox>

            <p className="leading-relaxed">以下では、<InlineMath math="F(\lambda, u) = u - \lambda Lu - H(\lambda, u)" /> の形の写像を扱います。ここで <InlineMath math="L" /> はコンパクトな線形作用素、<InlineMath math="H: \mathbb{R} \times X \to X" /> は連続で、有界集合の像が相対コンパクトで、<InlineMath math="u \to 0" /> のとき <InlineMath math="\lambda" /> が有界な範囲で一様に <InlineMath math="\|H(\lambda, u)\| = o(\|u\|)" /> とします。次の補題は、<InlineMath math="\mu" /> の前後での、原点の近くの写像度の比を与えます。</p>

            <ContentBox type="lemma" title="Lemma 4.2-4 (指数の跳び)">
                <p><InlineMath math="\mu > 0" /> を <InlineMath math="L" /> の特性値、<InlineMath math="m = m(\mu)" /> とする。<InlineMath math="\delta > 0" /> を十分小さく取れば、<InlineMath math="[\mu - \delta, \mu + \delta]" /> に、<InlineMath math="\mu" /> 以外の特性値はない。さらに、<InlineMath math="\varepsilon > 0" /> が十分小さければ、<InlineMath math="\lambda = \mu \pm \delta" /> で、<InlineMath math="F(\lambda, \cdot)" /> は <InlineMath math="\overline{B}_\varepsilon \setminus \{0\}" /> に零点をもたず、</p>
                <BlockMath math="\begin{aligned} &\deg_{LS}\bigl(F(\mu + \delta, \cdot), B_\varepsilon, 0\bigr) \\ &\quad = (-1)^m\,\deg_{LS}\bigl(F(\mu - \delta, \cdot), B_\varepsilon, 0\bigr) = \pm 1 \end{aligned}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>特性値は、<InlineMath math="L" /> のコンパクト性により、孤立している（<InlineMath math="0" /> 以外の固有値は <InlineMath math="0" /> にしか集積しない）。<InlineMath math="\delta" /> を、<InlineMath math="[\mu - \delta, \mu + \delta]" /> に <InlineMath math="\mu" /> 以外の特性値がないように取る。<InlineMath math="\lambda = \mu \pm \delta" /> では、<InlineMath math="I - \lambda L" /> は単射で、リース＝シャウダー理論（4-1 関数解析 の Theorem 9.5-3）により、有界な逆をもつ。<InlineMath math="c_\lambda = \|(I - \lambda L)^{-1}\|" /> とおき、<InlineMath math="\varepsilon" /> を、<InlineMath math="\|u\| \le \varepsilon" /> で <InlineMath math="\|H(\lambda, u)\| \le \|u\|/(2c_\lambda)" /> となるように取る。</p>
                <p><InlineMath math="F_t(u) = u - \lambda Lu - tH(\lambda, u)" />（<InlineMath math="0 \le t \le 1" />）の零点 <InlineMath math="u" /> について、<InlineMath math="\|u\| \le \|(I - \lambda L)^{-1}\|\,t\|H(\lambda, u)\| \le \|u\|/2" /> なので、<InlineMath math="u = 0" /> である。よって <InlineMath math="\partial B_\varepsilon" /> 上に零点はなく、ホモトピー不変性（Theorem 2.4-1 (4)）により、<InlineMath math="\deg_{LS}(F(\lambda, \cdot), B_\varepsilon, 0) = \deg_{LS}(I - \lambda L, B_\varepsilon, 0)" /> である。</p>
                <p>Theorem 2.4-3 により、これは <InlineMath math="(-1)^{\beta(\lambda)}" /> で、<InlineMath math="\beta(\lambda)" /> は、<InlineMath math="\lambda L" /> の 1 より大きい固有値の代数的重複度の総和である。<InlineMath math="\lambda L" /> の固有値 <InlineMath math="\lambda\kappa > 1" /> は、<InlineMath math="L" /> の固有値 <InlineMath math="\kappa > 0" /> で <InlineMath math="1/\kappa < \lambda" /> を満たすもの、すなわち、<InlineMath math="(0, \lambda)" /> にある特性値 <InlineMath math="1/\kappa" /> に対応する。<InlineMath math="(\mu - \delta, \mu + \delta)" /> にある特性値は <InlineMath math="\mu" /> だけなので、<InlineMath math="\beta(\mu + \delta) = \beta(\mu - \delta) + m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラビノヴィッツの大域的分岐定理</h2>

            <ContentBox type="theorem" title="Theorem 4.2-1 (ラビノヴィッツの大域的分岐定理)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="F(\lambda, u) = u - \lambda Lu - H(\lambda, u)" /> とし、<InlineMath math="L" /> はコンパクトな線形作用素、<InlineMath math="H" /> は上の条件を満たすとする。<InlineMath math="F(\lambda, 0) = 0" /> である。<InlineMath math="Z_0 = \{(\lambda, u) : F(\lambda, u) = 0,\ u \neq 0\}" />（非自明解）、<InlineMath math="S = \overline{Z_0}" />（<InlineMath math="\mathbb{R} \times X" /> での閉包）とする。<InlineMath math="\mu \neq 0" /> を、代数的重複度が<b>奇数</b>の、<InlineMath math="L" /> の特性値とする。このとき、<InlineMath math="(\mu, 0) \in S" /> で、<InlineMath math="S" /> の連結成分 <InlineMath math="\mathcal{C}" /> で <InlineMath math="(\mu, 0)" /> を含むものは、次のどちらかを満たす。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathcal{C}" /> は <InlineMath math="\mathbb{R} \times X" /> で有界でない。</li>
                    <li><InlineMath math="\mathcal{C}" /> は、<InlineMath math="\nu \neq \mu" /> の別の点 <InlineMath math="(\nu, 0)" /> を含む。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu > 0" /> として示す（<InlineMath math="\mu < 0" /> は、<InlineMath math="(\lambda, L, H)" /> を <InlineMath math="(-\lambda, -L, H(-\cdot, \cdot))" /> に置き換えれば同じである）。</p>
                <p><b>(0) 準備。</b><InlineMath math="F = I - G" />（<InlineMath math="G(\lambda, u) = \lambda Lu + H(\lambda, u)" />）で、<InlineMath math="G" /> は有界集合の像が相対コンパクトである。<InlineMath math="R > 0" /> について、<InlineMath math="S \cap ([-R, R] \times \overline{B}_R)" /> はコンパクトである（零点列 <InlineMath math="(\lambda_n, u_n)" /> で、<InlineMath math="u_n = G(\lambda_n, u_n)" /> が収束部分列をもつため）。また、<InlineMath math="(\nu, 0) \in S" /> ならば、<InlineMath math="I - \nu L" /> は単射でない。実際、<InlineMath math="I - \nu L" /> が単射なら有界な逆をもち、<InlineMath math="(\lambda, u)" /> が非自明解で <InlineMath math="(\lambda, u) \to (\nu, 0)" /> とすると、<InlineMath math="\|u\| \le \|(I - \nu L)^{-1}\|\bigl(|\lambda - \nu|\|L\|\|u\| + o(\|u\|)\bigr) < \|u\|" /> となり矛盾する。</p>
                <p><InlineMath math="\delta" />、<InlineMath math="\varepsilon_0" /> を Lemma 4.2-4 のものとする。</p>
                <p><b>(1) <InlineMath math="(\mu, 0) \in S" />。</b>そうでないとすると、ある <InlineMath math="\varepsilon \le \varepsilon_0" /> について、<InlineMath math="[\mu - \delta, \mu + \delta] \times \overline{B}_\varepsilon" /> に非自明解がない。すると、各 <InlineMath math="\lambda \in [\mu - \delta, \mu + \delta]" /> について、<InlineMath math="\partial B_\varepsilon" /> 上に零点がなく、ホモトピー不変性により <InlineMath math="\deg_{LS}(F(\lambda, \cdot), B_\varepsilon, 0)" /> は <InlineMath math="\lambda" /> によらない。これは Lemma 4.2-4（<InlineMath math="m" /> が奇数なので符号が反転する）に反する。</p>
                <p><b>(2) 背理法の仮定。</b><InlineMath math="\mathcal{C}" /> が有界で、<InlineMath math="(\nu, 0)" />（<InlineMath math="\nu \neq \mu" />）を含まないと仮定する。<InlineMath math="R" /> を、<InlineMath math="\mathcal{C} \subset (-R, R) \times B_R" /> となるように取り、<InlineMath math="K = S \cap ([-R, R] \times \overline{B}_R)" />（コンパクト）とおく。<InlineMath math="\mathcal{C}" /> は、<InlineMath math="K" /> の連結成分でもある。<InlineMath math="\{(\nu, 0) : \nu \text{ は特性値}, |\nu| \le R\} \setminus \{(\mu, 0)\}" /> は有限集合で、(0) から、<InlineMath math="S" /> の中の自明解は <InlineMath math="(\nu, 0)" />（<InlineMath math="\nu" /> は特性値）に限られ、仮定からどれも <InlineMath math="\mathcal{C}" /> に属さない。<InlineMath math="\mathcal{C}" /> はコンパクトなので、これらの点との距離は正である。<InlineMath math="\eta > 0" /> を、その距離の半分より小さく、かつ <InlineMath math="\{x : \operatorname{dist}(x, \mathcal{C}) < \eta\} \subset (-R, R) \times B_R" /> となるように取る。</p>
                <p>Lemma 4.2-2 により、clopen 集合 <InlineMath math="W \subset K" /> で、<InlineMath math="\mathcal{C} \subset W \subset \{\operatorname{dist}(\cdot, \mathcal{C}) < \eta\}" /> となるものがある。<InlineMath math="W" /> と <InlineMath math="K \setminus W" /> はコンパクトで互いに交わらないので、<InlineMath math="d = \operatorname{dist}(W, K \setminus W) > 0" /> である。<InlineMath math="0 < \eta' < \min\{d/2, \eta\}" /> を取り、<InlineMath math="\mathcal{O} = \{x \in \mathbb{R} \times X : \operatorname{dist}(x, W) < \eta'\}" /> とおく。<InlineMath math="\mathcal{O}" /> は有界な開集合で、<InlineMath math="\overline{\mathcal{O}} \subset [-R, R] \times \overline{B}_R" /> である。<InlineMath math="S \cap \overline{\mathcal{O}} = W" /> である（<InlineMath math="\overline{\mathcal{O}}" /> の点で <InlineMath math="S" /> に属するものは <InlineMath math="K" /> に属し、<InlineMath math="K \setminus W" /> からの距離が <InlineMath math="d - \eta' > 0" /> であることから、<InlineMath math="W" /> に属する）。特に、<InlineMath math="\partial\mathcal{O} \cap S = \emptyset" /> で、<InlineMath math="W" /> に含まれる自明解は <InlineMath math="(\mu, 0)" /> だけである。</p>
                <p><b>(3) 境界のない球の除去。</b><InlineMath math="\delta" /> を（必要なら小さくして）、<InlineMath math="[\mu - \delta, \mu + \delta] \times B_{\varepsilon_0} \subset \mathcal{O}" /> となるように取り直す。<InlineMath math="\overline{\mathcal{O}}" /> の非自明解 <InlineMath math="(\lambda, u)" /> で、<InlineMath math="\lambda \in [a, \mu - \delta] \cup [\mu + \delta, b]" />（<InlineMath math="[a, b]" /> は後で決める）、<InlineMath math="0 < \|u\| \le \varepsilon" /> となるものは、<InlineMath math="\varepsilon" /> が小さければ存在しない。実際、存在する <InlineMath math="\varepsilon = 1/n \to 0" /> の列が取れるとすると、その極限 <InlineMath math="(\lambda^*, 0)" /> は <InlineMath math="S \cap \overline{\mathcal{O}} = W" /> に属し、(2) から <InlineMath math="\lambda^* = \mu" /> となるが、<InlineMath math="\lambda^* \in [a, \mu - \delta] \cup [\mu + \delta, b]" /> に反する。そこで、<InlineMath math="\varepsilon \le \varepsilon_0" /> をそのように取る。<InlineMath math="a < \mu < b" /> は、<InlineMath math="\mathcal{O}" /> の <InlineMath math="\lambda" /> 方向の射影の外にあるように取る（<InlineMath math="\mathcal{O}" /> は有界）。</p>
                <p><InlineMath math="\mathcal{O}_\lambda = \{u : (\lambda, u) \in \mathcal{O}\}" />、<InlineMath math="Q_\lambda = \mathcal{O}_\lambda \cap \{\|u\| > \varepsilon\}" /> とおく。</p>
                <p><b>(4) 外側の写像度。</b><InlineMath math="\lambda \in [a, \mu - \delta]" /> で、<InlineMath math="\partial Q_\lambda" /> 上に <InlineMath math="F(\lambda, \cdot)" /> の零点はない（<InlineMath math="\partial\mathcal{O}" /> 上に非自明解がなく、<InlineMath math="\|u\| = \varepsilon" /> 上にも (3) により零点がなく、<InlineMath math="u = 0" /> は <InlineMath math="\partial Q_\lambda" /> に含まれない）。よって、<InlineMath math="\mathcal{Q} = \{(\lambda, u) \in \mathcal{O} : \|u\| > \varepsilon\}" />（<InlineMath math="\mathcal{Q}_\lambda = Q_\lambda" />）に Lemma 4.2-3 を適用して、<InlineMath math="\deg_{LS}(F(\lambda, \cdot), Q_\lambda, 0)" /> は <InlineMath math="\lambda \in [a, \mu - \delta]" /> で一定で、<InlineMath math="Q_a = \emptyset" /> なので <InlineMath math="0" /> である。同様に、<InlineMath math="\lambda \in [\mu + \delta, b]" /> でも <InlineMath math="0" /> である。</p>
                <p><b>(5) 内側の写像度。</b><InlineMath math="\lambda \in [\mu - \delta, \mu + \delta]" /> では、<InlineMath math="\{\lambda\} \times \{0\}" /> は <InlineMath math="\mathcal{O}" /> の内部にあり、<InlineMath math="\partial\mathcal{O}_\lambda" /> 上に零点はない。よって、Lemma 4.2-3 により、<InlineMath math="d(\lambda) = \deg_{LS}(F(\lambda, \cdot), \mathcal{O}_\lambda, 0)" /> は、この区間で一定である。<InlineMath math="\lambda = \mu \pm \delta" /> では、<InlineMath math="\mathcal{O}_\lambda" /> の零点は、<InlineMath math="B_\varepsilon" /> の中の <InlineMath math="0" /> と、<InlineMath math="Q_\lambda" /> の中の非自明解だけで、<InlineMath math="\{\|u\| = \varepsilon\}" /> 上に零点はない。加法性（Theorem 2.4-1 (3)）により、</p>
                <BlockMath math="\begin{aligned} d(\mu \pm \delta) &= \deg_{LS}\bigl(F(\mu \pm \delta, \cdot), Q_{\mu \pm \delta}, 0\bigr) \\ &\quad + \deg_{LS}\bigl(F(\mu \pm \delta, \cdot), B_\varepsilon, 0\bigr) \end{aligned}" />
                <p>で、第 1 項は (4) から <InlineMath math="0" /> である。したがって、<InlineMath math="d(\mu - \delta) = d(\mu + \delta)" /> から、<InlineMath math="\deg_{LS}(F(\mu - \delta, \cdot), B_\varepsilon, 0) = \deg_{LS}(F(\mu + \delta, \cdot), B_\varepsilon, 0)" /> となる。これは、Lemma 4.2-4（<InlineMath math="m" /> が奇数なので符号が反転する、値は <InlineMath math="\pm 1" />）に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、振り子の方程式に適用します。<InlineMath math="F(\lambda, u) = u'' + \lambda\sin u" /> を、<InlineMath math="u = \lambda K\sin u" /> の形に直します。ここで <InlineMath math="K = (-d^2/dx^2)^{-1}" /> です。</p>

            <ContentBox type="example" title="Example 4.2-2 (振り子の方程式への適用)">
                <p><InlineMath math="X = C[0, \pi]" />、<InlineMath math="K: X \to X" /> を、<InlineMath math="Kf = v" />、<InlineMath math="-v'' = f" />、<InlineMath math="v(0) = v(\pi) = 0" /> で定める。<InlineMath math="K" /> はグリーン関数による積分作用素で、アスコリ＝アルツェラの定理（2-3 実解析 の Theorem 7.5-1）により、コンパクトである。<InlineMath math="L = K" />、<InlineMath math="H(\lambda, u) = \lambda K(\sin u - u)" /> とおく。<InlineMath math="|\sin u - u| \le |u|^3/6" /> なので、<InlineMath math="\|H(\lambda, u)\| = O(|\lambda|\|u\|^3)" /> で、仮定を満たす。方程式 <InlineMath math="-u'' = \lambda\sin u" />（境界条件つき）は、<InlineMath math="u - \lambda Lu - H(\lambda, u) = 0" /> と同値である。</p>
                <p><InlineMath math="L" /> の固有値は、<InlineMath math="1/k^2" />、固有関数は <InlineMath math="\sin kx" />（<InlineMath math="k = 1, 2, \ldots" />）で、<InlineMath math="K" /> は <InlineMath math="L^2" /> で対称なので、一般固有空間は固有空間に等しく、各特性値 <InlineMath math="\mu = k^2" /> の代数的重複度は 1 で、奇数である。Theorem 4.2-1 により、<InlineMath math="(k^2, 0)" /> から出る <InlineMath math="S" /> の連結成分 <InlineMath math="\mathcal{C}_k" /> は、有界でないか、別の <InlineMath math="(j^2, 0)" /> を含む。</p>
                <p>後者は起こらない。非自明解 <InlineMath math="u" /> は、<InlineMath math="u(0) = 0" /> で <InlineMath math="u'(0) \neq 0" /> である（<InlineMath math="u'(0) = 0" /> なら、初期値問題の一意性から <InlineMath math="u \equiv 0" />）ので、零点はすべて単純で、<InlineMath math="(0, \pi)" /> の内部の零点の個数が、解の連続な変化で保たれる。<InlineMath math="(k^2, 0)" /> の近くの解は <InlineMath math="s\sin kx" /> に近く、内部の零点がちょうど <InlineMath math="k - 1" /> 個なので、<InlineMath math="\mathcal{C}_k" /> の非自明解はすべて <InlineMath math="k - 1" /> 個の内部零点をもつ。<InlineMath math="(j^2, 0)" />（<InlineMath math="j \neq k" />）の近くの解は、<InlineMath math="j - 1" /> 個の零点をもつので、<InlineMath math="\mathcal{C}_k" /> に属さない。よって <InlineMath math="\mathcal{C}_k" /> は有界でない。</p>
            </ContentBox>

            <p className="leading-relaxed">実際の枝の様子を、<InlineMath math="k = 1" /> の厳密解で確かめます。</p>

            <ContentBox type="example" title={<span>Example 4.2-3 (<InlineMath math="k = 1" /> の枝の拡がり)</span>}>
                <p><InlineMath math="\mathcal{C}_1" /> の解は、最大振幅 <InlineMath math="\theta_0 \in (0, \pi)" /> で表され、<InlineMath math="\lambda = \bigl(2K(\sin(\theta_0/2))/\pi\bigr)^2" />、<InlineMath math="u'(0) = \sqrt{2\lambda(1 - \cos\theta_0)}" /> である（Example 4.1-3 の厳密解）。<InlineMath math="\theta_0 \to \pi" /> のとき、<InlineMath math="\sin(\theta_0/2) \to 1" /> で、<InlineMath math="K \to \infty" /> なので、<InlineMath math="\lambda \to \infty" /> である。値は、<InlineMath math="\theta_0 = 1" /> で <InlineMath math="\lambda = 1.1371" />、<InlineMath math="u'(0) = 1.0225" />。<InlineMath math="\theta_0 = 2" /> で <InlineMath math="\lambda = 1.7660" />、<InlineMath math="u'(0) = 2.2365" />。<InlineMath math="\theta_0 = 3" /> で <InlineMath math="\lambda = 6.6112" />、<InlineMath math="u'(0) = 5.1296" />。<InlineMath math="\theta_0 = 3.14" /> で <InlineMath math="\lambda = 29.43" />、<InlineMath math="u'(0) = 10.85" /> である。<InlineMath math="\lambda" /> と <InlineMath math="\|u'\|" /> が限りなく大きくなるので、<InlineMath math="\mathcal{C}_1" /> は有界でない。</p>
                <p><InlineMath math="k = 2" /> の枝は、<InlineMath math="x \mapsto 2x" /> のスケーリングにより、<InlineMath math="\lambda = 4\lambda_1(\theta_0)" /> となる（1 つの山が 2 つに繰り返される）。たとえば <InlineMath math="\theta_0 = 1" /> では <InlineMath math="\lambda = 4.548" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">例から、定理の仮定と結論の関係を整理します。</p>

            <ContentBox type="remark" title="定理の限界と変形">
                <p>定理は、連結成分 <InlineMath math="\mathcal{C}" /> が有界でないとき、<InlineMath math="\lambda" /> の方向に伸びるか、<InlineMath math="u" /> の方向に伸びるかを区別しません。たとえば、解に事前評価があれば（<InlineMath math="\|u\|" /> が <InlineMath math="\lambda" /> の関数で押さえられる）、<InlineMath math="\lambda" /> の方向に無限に伸びることがわかります。また、枝が <InlineMath math="\lambda" /> の負の側へ伸びることも許されます。</p>
                <p>代数的重複度が偶数のとき（たとえば、重複度 2 の固有値）は、符号が反転しないので、分岐が起こらない例があります。たとえば <InlineMath math="X = \mathbb{R}^2" />、<InlineMath math="L = I" />（<InlineMath math="\mu = 1" />、代数的重複度 2）、<InlineMath math="H(\lambda, u) = |u|^2Ju" />（<InlineMath math="J" /> は <InlineMath math="90" /> 度の回転）とすると、<InlineMath math="F(\lambda, u) = (1 - \lambda)u - |u|^2Ju" /> で、<InlineMath math="F = 0" /> に <InlineMath math="u" /> との内積をとると <InlineMath math="(1 - \lambda)|u|^2 = 0" /> なので <InlineMath math="\lambda = 1" /> で、そのとき <InlineMath math="|u|^2Ju = 0" /> から <InlineMath math="u = 0" /> となり、非自明解は存在しません。</p>
                <p>解の符号や零点の数のような、位相的な情報が連結成分に沿って保たれることは、Example 4.2-2 のように、枝を別の分岐点から区別して、無限遠まで伸びることを示す標準的な手段です。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、分岐の局所理論と大域理論がそろいました。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクトな距離空間では、連結成分は、それを含む clopen 集合の共通部分である（Lemma 4.2-1）。連結成分を含む開集合の中に、clopen な部分集合を取れる（Lemma 4.2-2）。</li>
                    <li>領域が <InlineMath math="\lambda" /> とともに動いても、境界に零点がなければ、写像度は一定である（Lemma 4.2-3）。特性値 <InlineMath math="\mu" /> の前後で、原点の近くのルレ＝シャウダー写像度は、<InlineMath math="(-1)^{m(\mu)}" /> 倍になる（Lemma 4.2-4）。</li>
                    <li>ラビノヴィッツの大域的分岐定理（Theorem 4.2-1）: 代数的重複度が奇数の特性値 <InlineMath math="\mu" /> から、非自明解の連結成分が出て、有界でないか、別の自明解 <InlineMath math="(\nu, 0)" /> を含む。証明は、有界な開集合 <InlineMath math="\mathcal{O}" /> を作り、写像度が一致することと符号が反転することの矛盾による。</li>
                    <li>振り子の方程式では、零点の個数の保存により、各 <InlineMath math="k" /> について枝が無限遠まで伸びる（Example 4.2-2）。<InlineMath math="k = 1" /> の枝では <InlineMath math="\lambda \to \infty" /> である（Example 4.2-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
