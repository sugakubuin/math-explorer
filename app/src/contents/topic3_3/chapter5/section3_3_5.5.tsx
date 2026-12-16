import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_5_1, Fig5_5_2 } from '../figures/Figures';

export default function NDimensionalLebesgue() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                直積測度を繰り返し作ると、<InlineMath math="n" /> 次元空間 <InlineMath math="\mathbb{R}^n" /> 上の体積を表す測度が得られます。この節では <InlineMath math="n" /> 次元ルベーグ測度を定め、その平行移動不変性と正則性を示した後、線形変換による体積の変化と、多変数の変数変換公式を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="n" /> 次元ルベーグ測度</h2>

            <p className="leading-relaxed">
                Proposition 5.1-3 と同じ議論により、<InlineMath math="\mathcal{B}(\mathbb{R}^{n-1}) \otimes \mathcal{B}(\mathbb{R}) = \mathcal{B}(\mathbb{R}^n)" /> が成り立ちます（<InlineMath math="\mathbb{R}^n = \mathbb{R}^{n-1} \times \mathbb{R}" /> とみます）。そこで、ボレル集合族上で直積測度を帰納的に作り、最後に完備化します。
            </p>

            <ContentBox type="definition" title={<span>Definition 5.5-1 (<InlineMath math="n" /> 次元ルベーグ測度)</span>}>
                <p><InlineMath math="\mathcal{B}(\mathbb{R})" /> 上のルベーグ測度を <InlineMath math="\mu_1" /> とし、<InlineMath math="\mathcal{B}(\mathbb{R}^n)" /> 上の測度を</p>
                <BlockMath math="\mu_n = \mu_{n-1} \otimes \mu_1 \quad (n \ge 2)" />
                <p>で帰納的に定める（Theorem 5.2-1）。<InlineMath math="\mu_n = \mu_1 \otimes \dots \otimes \mu_1" /> の完備化を<b><InlineMath math="n" /> 次元ルベーグ測度（<InlineMath math="n" />-dimensional Lebesgue measure）</b>といい、<InlineMath math="\lambda_n" />、<InlineMath math="\lambda^n" />、<InlineMath math="\mathcal{L}^n" /> などと書く。その可測集合を <InlineMath math="n" /> 次元ルベーグ可測集合といい、その全体を <InlineMath math="\mathcal{L}_n" /> と書く。<InlineMath math="\lambda_n" /> に関する積分を <InlineMath math="\int f(x) \, dx" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (直方体の体積と超平面)">
                <p>直方体 <InlineMath math="\displaystyle R = \prod_{i=1}^n [a_i, b_i]" /> は可測長方形 <InlineMath math="\displaystyle \prod_{i=1}^{n-1} [a_i, b_i] \times [a_n, b_n]" /> なので、帰納法により</p>
                <BlockMath math="\begin{aligned} \lambda_n(R) &= \lambda_{n-1}\Bigl(\prod_{i=1}^{n-1} [a_i, b_i]\Bigr)(b_n - a_n) \\ &= \prod_{i=1}^n (b_i - a_i) \end{aligned}" />
                <p>である。超平面 <InlineMath math="H = \{x \in \mathbb{R}^n \mid x_n = 0\} = \mathbb{R}^{n-1} \times \{0\}" /> については</p>
                <BlockMath math="\lambda_n(H) = \lambda_{n-1}(\mathbb{R}^{n-1}) \cdot \lambda_1(\{0\}) = \infty \cdot 0 = 0" />
                <p>であり、<InlineMath math="H" /> は零集合である。開直方体や半開直方体も、境界が有限個の超平面の部分集合なので、同じ体積をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                1次元ルベーグ測度の平行移動不変性（Proposition 1.4-2）と正則性（Theorem 1.4-2）は、<InlineMath math="n" /> 次元でも成り立ちます。1次元では外測度の定義から正則性を示しましたが、ここでは直積として定義したので、別の議論を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (平行移動不変性と正則性)">
                <p>(1) <InlineMath math="E \in \mathcal{L}_n" />、<InlineMath math="a \in \mathbb{R}^n" /> について、<InlineMath math="E + a \in \mathcal{L}_n" /> であり、<InlineMath math="\lambda_n(E + a) = \lambda_n(E)" /> である。</p>
                <p>(2) <InlineMath math="E \in \mathcal{L}_n" /> と <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="F \subset E \subset U" />、<InlineMath math="\lambda_n(U \setminus F) < \varepsilon" /> をみたす閉集合 <InlineMath math="F" /> と開集合 <InlineMath math="U" /> が存在する。特に <InlineMath math="\lambda_n(E)" /> は、<InlineMath math="E" /> を含む開集合の測度の下限であり、<InlineMath math="E" /> に含まれるコンパクト集合の測度の上限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 平行移動 <InlineMath math="x \mapsto x + a" /> は同相写像なので、ボレル集合をボレル集合に移す。ボレル集合 <InlineMath math="E" /> について <InlineMath math="\nu(E) = \lambda_n(E + a)" /> とおくと <InlineMath math="\nu" /> は測度であり、半開直方体 <InlineMath math="\prod (a_i, b_i]" /> 上で <InlineMath math="\lambda_n" /> と一致する（Example 5.5-1）。半開直方体全体は <InlineMath math="\mathcal{B}(\mathbb{R}^n)" /> を生成する <InlineMath math="\pi" /> 系で、<InlineMath math="(-k, k]^n \uparrow \mathbb{R}^n" /> の測度は有限なので、Theorem 1.2-2 より <InlineMath math="\nu = \lambda_n" /> である。一般の <InlineMath math="E = B \cup M" />（<InlineMath math="B" /> はボレル集合、<InlineMath math="M" /> はボレル零集合 <InlineMath math="N" /> の部分集合）については、<InlineMath math="M + a \subset N + a" /> で <InlineMath math="\lambda_n(N + a) = 0" /> なので、主張が従う。</p>
                <p>(2) まず <InlineMath math="\rho" /> を <InlineMath math="\mathcal{B}(\mathbb{R}^n)" /> 上の有限測度とし、<InlineMath math="\mathcal{G}" /> を、任意の <InlineMath math="\varepsilon > 0" /> に対して閉集合 <InlineMath math="F \subset E" /> と開集合 <InlineMath math="U \supset E" /> で <InlineMath math="\rho(U \setminus F) < \varepsilon" /> となるものがとれるボレル集合 <InlineMath math="E" /> 全体とする。開集合 <InlineMath math="U" /> は閉集合 <InlineMath math="F_j = \{x \mid \mathrm{dist}(x, U^c) \ge 1/j\}" /> の増大列の和なので、連続性より <InlineMath math="U \in \mathcal{G}" /> である。<InlineMath math="\mathcal{G}" /> は補集合で閉じている（<InlineMath math="F" /> と <InlineMath math="U" /> の補集合を入れ替える）。<InlineMath math="E_k \in \mathcal{G}" /> について <InlineMath math="F_k \subset E_k \subset U_k" />、<InlineMath math="\rho(U_k \setminus F_k) < \varepsilon / 2^{k+1}" /> ととり、<InlineMath math="\displaystyle U = \bigcup_k U_k" />、<InlineMath math="F = F_1 \cup \dots \cup F_m" /> とする。<InlineMath math="m" /> を大きくとれば <InlineMath math="\displaystyle \rho(\bigcup_k F_k \setminus F) < \varepsilon / 2" /> となるので</p>
                <BlockMath math="\rho(U \setminus F) \le \sum_k \rho(U_k \setminus F_k) + \frac{\varepsilon}{2} < \varepsilon" />
                <p>であり、<InlineMath math="\displaystyle \bigcup_k E_k \in \mathcal{G}" /> である。よって <InlineMath math="\mathcal{G}" /> は開集合を含む <InlineMath math="\sigma" />-加法族であり、すべてのボレル集合を含む。</p>
                <p>次に <InlineMath math="E" /> をボレル集合とし、<InlineMath math="B_k = (-k, k)^n" />、<InlineMath math="\rho_k(A) = \lambda_n(A \cap B_k)" /> とする。<InlineMath math="\rho_k" /> は有限測度なので、開集合 <InlineMath math="U_k \supset E" /> で <InlineMath math="\rho_k(U_k \setminus E) < \varepsilon / 2^{k+1}" /> となるものがある。<InlineMath math="\displaystyle U = \bigcup_k (U_k \cap B_k)" /> は <InlineMath math="E" /> を含む開集合で、<InlineMath math="\lambda_n(U \setminus E) < \varepsilon / 2" /> である。<InlineMath math="E^c" /> にも同じ議論を適用して開集合 <InlineMath math="W \supset E^c" />、<InlineMath math="\lambda_n(W \setminus E^c) < \varepsilon/2" /> をとり、<InlineMath math="F = W^c" /> とすれば、<InlineMath math="F \subset E" /> は閉集合で <InlineMath math="\lambda_n(E \setminus F) < \varepsilon / 2" /> である。よって <InlineMath math="\lambda_n(U \setminus F) < \varepsilon" /> となる。一般の <InlineMath math="E = B \cup M" />（<InlineMath math="M \subset N" />、<InlineMath math="N" /> はボレル零集合）については、<InlineMath math="B \cup N" /> の外側の開集合と <InlineMath math="B" /> の内側の閉集合をとればよい。</p>
                <p>最後の主張は、<InlineMath math="\lambda_n(U) \le \lambda_n(E) + \varepsilon" /> と、閉集合 <InlineMath math="F" /> がコンパクト集合 <InlineMath math="F \cap [-m, m]^n" /> の増大列の和であることと連続性から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                一意性定理を使う同じ議論で、相似拡大による体積の変化もわかります。
            </p>

            <ContentBox type="example" title="Example 5.5-2 (球の体積と相似拡大)">
                <p><InlineMath math="r > 0" /> とする。相似拡大 <InlineMath math="x \mapsto rx" /> は直方体 <InlineMath math="\prod [a_i, b_i]" /> を <InlineMath math="\prod [ra_i, rb_i]" /> に移すので、体積は <InlineMath math="r^n" /> 倍になる。ボレル集合 <InlineMath math="E" /> について <InlineMath math="\lambda_n(rE)" /> と <InlineMath math="r^n \lambda_n(E)" /> はどちらも測度で、半開直方体上で一致するので、Theorem 1.2-2 より</p>
                <BlockMath math="\lambda_n(rE) = r^n \lambda_n(E)" />
                <p>である。半径 <InlineMath math="r" /> の球は <InlineMath math="B(0, r) = r B(0, 1)" /> なので、<InlineMath math="\lambda_n(B(0, r)) = r^n \lambda_n(B(0, 1))" /> となり、球の体積は <InlineMath math="r^n" /> に比例する。<InlineMath math="n = 2" /> では Example 5.2-2 より <InlineMath math="\lambda_2(B(0, r)) = \pi r^2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形変換と変数変換公式</h2>

            <p className="leading-relaxed">
                相似拡大は線形変換の特別な場合です。一般の正則な線形変換では、体積は行列式の絶対値倍になります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (線形変換による体積の変化)">
                <p><InlineMath math="T" /> を <InlineMath math="n" /> 次の正則行列とする。<InlineMath math="E \in \mathcal{L}_n" /> ならば <InlineMath math="T(E) \in \mathcal{L}_n" /> であり、次が成り立つ。</p>
                <BlockMath math="\lambda_n(T(E)) = |\det T| \, \lambda_n(E)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 平行移動不変な測度。<InlineMath math="\nu" /> を <InlineMath math="\mathcal{B}(\mathbb{R}^n)" /> 上の平行移動不変な測度で、有界集合上で有限なものとし、<InlineMath math="Q = [0, 1)^n" />、<InlineMath math="c = \nu(Q)" /> とおく。<InlineMath math="Q" /> は辺の長さ <InlineMath math="1/m" /> の半開立方体の平行移動 <InlineMath math="m^n" /> 個の互いに素な和なので、それぞれの <InlineMath math="\nu" /> の値は <InlineMath math="c/m^n" /> である。有理数を端点とする半開直方体は、適当な <InlineMath math="m" /> についてそのような立方体の互いに素な和なので、そこで <InlineMath math="\nu = c\lambda_n" /> である。そのような直方体全体は <InlineMath math="\mathcal{B}(\mathbb{R}^n)" /> を生成する <InlineMath math="\pi" /> 系なので、Theorem 1.2-2 より <InlineMath math="\nu = c \lambda_n" /> である。</p>
                <p>(2) <InlineMath math="T" /> は同相写像なので、ボレル集合 <InlineMath math="E" /> について <InlineMath math="\nu_T(E) = \lambda_n(T(E))" /> は測度である。<InlineMath math="T(E + a) = T(E) + Ta" /> と Proposition 5.5-1 より平行移動不変であり、有界集合の像は有界なので有界集合上で有限である。(1) より</p>
                <BlockMath math="\lambda_n(T(E)) = c(T) \lambda_n(E), \quad c(T) = \lambda_n(T(Q))" />
                <p>である。零集合の像は零集合になるので、<InlineMath math="E \in \mathcal{L}_n" /> についても主張は <InlineMath math="c(T)" /> を係数として成り立つ。さらに <InlineMath math="c(ST) = \lambda_n(S(T(Q))) = c(S) c(T)" /> である。</p>
                <p>(3) 正則行列は基本変形行列の積に書けるので、<InlineMath math="c" /> と <InlineMath math="|\det|" /> がともに乗法的であることから、基本変形行列について <InlineMath math="c(T) = |\det T|" /> を示せばよい。第 <InlineMath math="i" /> 座標を <InlineMath math="a \neq 0" /> 倍する行列では、<InlineMath math="T(Q)" /> は第 <InlineMath math="i" /> 辺が長さ <InlineMath math="|a|" /> の区間の直方体なので <InlineMath math="c(T) = |a|" /> である。2つの座標を入れ替える行列では <InlineMath math="T(Q) = Q" /> なので <InlineMath math="c(T) = 1" /> である。せん断 <InlineMath math="x_i \mapsto x_i + t x_j" />（<InlineMath math="i \neq j" />）では <InlineMath math="\det T = 1" /> であり、<InlineMath math="T(Q)" /> は他の座標を <InlineMath math="[0, 1)" /> の範囲で固定したとき、<InlineMath math="x_i" /> 方向の切り口が長さ <InlineMath math="1" /> の区間 <InlineMath math="[t x_j, t x_j + 1)" /> になる。Theorem 5.2-1 より <InlineMath math="\displaystyle c(T) = \int_{[0, 1)^{n-1}} 1 \, dx = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                2次元では、単位正方形の像は2つの列ベクトルが張る平行四辺形です。
            </p>

            <ContentBox type="example" title="Example 5.5-3 (平行四辺形の面積)">
                <p><InlineMath math="T = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}" /> とする。単位正方形 <InlineMath math="[0, 1]^2" /> の像は、列ベクトル <InlineMath math="(2, 1)" /> と <InlineMath math="(1, 3)" /> が張る平行四辺形である。<InlineMath math="\det T = 2 \cdot 3 - 1 \cdot 1 = 5" /> なので、Theorem 5.5-1 よりその面積は <InlineMath math="5 \cdot 1 = 5" /> である。直接計算でも、平行四辺形の面積 <InlineMath math="|2 \cdot 3 - 1 \cdot 1|" /> と一致する。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>線形変換による面積の変化。<InlineMath math="T=\begin{pmatrix}2&1\\1&3\end{pmatrix}" /> は単位正方形を平行四辺形に写し、面積は <InlineMath math="\det T=5" /> 倍になる。</>}>
                <Fig5_5_1 />
            </Figure>

            <p className="leading-relaxed">
                非線形な変換でも、各点の近くでは微分（線形写像）で近似できるので、局所的な体積の変化率は <InlineMath math="|\det D\Phi|" /> になると予想されます。これを積分の形で述べたものが変数変換公式です。以下、<InlineMath math="\mathbb{R}^n" /> のノルムを <InlineMath math="\displaystyle \|x\|_\infty = \max_i |x_i|" /> とし、行列 <InlineMath math="A = (a_{ij})" /> のノルムを <InlineMath math="\displaystyle \|A\| = \max_i \sum_j |a_{ij}|" /> とします。このとき <InlineMath math="\|Ax\|_\infty \le \|A\| \|x\|_\infty" /> であり、中心 <InlineMath math="a" />、辺の長さ <InlineMath math="2r" /> の閉立方体は <InlineMath math="\{x \mid \|x - a\|_\infty \le r\}" /> と書けます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (変数変換公式)">
                <p><InlineMath math="U, V \subset \mathbb{R}^n" /> を開集合、<InlineMath math="\Phi : U \to V" /> を <InlineMath math="C^1" /> 級微分同相写像（全単射で、<InlineMath math="\Phi" /> と <InlineMath math="\Phi^{-1}" /> がともに <InlineMath math="C^1" /> 級）とし、<InlineMath math="J_\Phi(x) = \det D\Phi(x)" /> とする。<InlineMath math="V" /> 上の非負値可測関数 <InlineMath math="f" /> について</p>
                <BlockMath math="\int_V f(y) \, dy = \int_U f(\Phi(x)) \, |J_\Phi(x)| \, dx" />
                <p>が成り立つ。<InlineMath math="f" /> が可積分な場合も、両辺が意味をもち等号が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 立方体の像の評価。<InlineMath math="Q \subset U" /> を中心 <InlineMath math="a" />、辺の長さ <InlineMath math="2r" /> の閉立方体、<InlineMath math="T" /> を正則行列とし、<InlineMath math="\displaystyle h = \sup_{z \in Q} \|T^{-1} D\Phi(z)\|" /> とする。<InlineMath math="\Psi = T^{-1} \circ \Phi" /> の各成分に平均値の定理を使うと、<InlineMath math="x \in Q" /> について <InlineMath math="\|\Psi(x) - \Psi(a)\|_\infty \le h r" /> である。よって <InlineMath math="\Psi(Q)" /> は辺の長さ <InlineMath math="2hr" /> の立方体に含まれ、<InlineMath math="\Phi(Q) = T(\Psi(Q))" /> と Theorem 5.5-1 より</p>
                <BlockMath math="\lambda_n(\Phi(Q)) \le |\det T| \, h^n \lambda_n(Q)" />
                <p>である。</p>
                <p>(2) 立方体での不等式。閉立方体 <InlineMath math="Q \subset U" /> について <InlineMath math="\displaystyle \lambda_n(\Phi(Q)) \le \int_Q |J_\Phi| \, dx" /> を示す。<InlineMath math="\varepsilon > 0" /> をとる。<InlineMath math="Q" /> はコンパクトなので、<InlineMath math="D\Phi" /> は <InlineMath math="Q" /> 上一様連続で、<InlineMath math="\|D\Phi^{-1}\|" /> は有界である。よって <InlineMath math="\delta > 0" /> を、<InlineMath math="x, z \in Q" />、<InlineMath math="\|x - z\|_\infty \le \delta" /> ならば <InlineMath math="\|D\Phi(x)^{-1} D\Phi(z)\| \le 1 + \varepsilon" /> となるようにとれる。<InlineMath math="Q" /> を辺の長さ <InlineMath math="\delta" /> 以下の閉立方体 <InlineMath math="Q_1, \dots, Q_m" /> に分割し（境界は零集合）、<InlineMath math="x_k \in Q_k" /> を <InlineMath math="|J_\Phi|" /> が <InlineMath math="Q_k" /> で最小となる点とする。(1) を <InlineMath math="T = D\Phi(x_k)" /> として適用すると</p>
                <BlockMath math="\begin{aligned} \lambda_n(\Phi(Q_k)) &\le (1 + \varepsilon)^n |J_\Phi(x_k)| \lambda_n(Q_k) \\ &\le (1 + \varepsilon)^n \int_{Q_k} |J_\Phi| \, dx \end{aligned}" />
                <p>であり、<InlineMath math="k" /> について和をとって <InlineMath math="\varepsilon \to 0" /> とすればよい。</p>
                <p>(3) 開集合とボレル集合。開集合 <InlineMath math="W \subset U" /> は、内部が互いに素な可算個の閉立方体の和に書ける（辺の長さ <InlineMath math="1" /> 以下の2進立方体で <InlineMath math="W" /> に含まれる極大なものをとる）。境界は零集合なので、(2) から <InlineMath math="\displaystyle \lambda_n(\Phi(W)) \le \int_W |J_\Phi| \, dx" /> である。次に、<InlineMath math="U_j \uparrow U" /> を閉包が <InlineMath math="U" /> に含まれる有界開集合の列とする。ボレル集合 <InlineMath math="E \subset U_j" /> について、Proposition 5.5-1 より開集合 <InlineMath math="E \subset W \subset U_j" /> を <InlineMath math="\lambda_n(W \setminus E)" /> がいくらでも小さくなるようにとれる。<InlineMath math="|J_\Phi|" /> は <InlineMath math="\overline{U_j}" /> 上で有界なので、<InlineMath math="\displaystyle \int_W |J_\Phi| \to \int_E |J_\Phi|" /> となり、<InlineMath math="\displaystyle \lambda_n(\Phi(E)) \le \int_E |J_\Phi| \, dx" /> を得る。一般のボレル集合 <InlineMath math="E \subset U" /> には <InlineMath math="E \cap U_j \uparrow E" /> と連続性を使う。特に零集合の像は零集合なので、この不等式は <InlineMath math="E \in \mathcal{L}_n" /> でも成り立つ。</p>
                <p>(4) 非負値関数。<InlineMath math="A \subset V" /> を可測集合として <InlineMath math="f = \mathbf{1}_A" /> とし、<InlineMath math="E = \Phi^{-1}(A)" /> に (3) を適用すると</p>
                <BlockMath math="\int_V \mathbf{1}_A \, dy = \lambda_n(\Phi(E)) \le \int_U \mathbf{1}_A(\Phi(x)) |J_\Phi(x)| \, dx" />
                <p>である。加法性で単関数に、単関数の増大列と単調収束定理で非負値可測関数に広げると、<InlineMath math="\displaystyle \int_V f \, dy \le \int_U (f \circ \Phi) |J_\Phi| \, dx" /> を得る。</p>
                <p>(5) 等号。(4) を <InlineMath math="\Phi^{-1} : V \to U" /> と関数 <InlineMath math="g = (f \circ \Phi)|J_\Phi|" /> に適用する。連鎖律より <InlineMath math="D\Phi(\Phi^{-1}(y)) \, D\Phi^{-1}(y) = I" /> なので <InlineMath math="|J_\Phi(\Phi^{-1}(y))| \, |J_{\Phi^{-1}}(y)| = 1" /> であり</p>
                <BlockMath math="\int_U g \, dx \le \int_V g(\Phi^{-1}(y)) |J_{\Phi^{-1}}(y)| \, dy = \int_V f \, dy" />
                <p>となる。(4) と合わせて等号が成り立つ。可積分な <InlineMath math="f" /> については <InlineMath math="f^\pm" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                変数変換公式の代表的な応用が極座標です。境界の半直線などは零集合なので、積分には影響しません。
            </p>

            <ContentBox type="example" title="Example 5.5-4 (極座標とガウス積分)">
                <p><InlineMath math="U = (0, \infty) \times (0, 2\pi)" />、<InlineMath math="\Phi(r, \theta) = (r\cos\theta, r\sin\theta)" /> とすると、<InlineMath math="\Phi" /> は <InlineMath math="U" /> から <InlineMath math="V = \mathbb{R}^2 \setminus \{(x, 0) \mid x \ge 0\}" /> への <InlineMath math="C^1" /> 級微分同相写像であり</p>
                <BlockMath math="J_\Phi = \det \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix} = r" />
                <p>である。除いた半直線は零集合なので、変数変換公式とトネリの定理より</p>
                <BlockMath math="\begin{aligned} \int_{\mathbb{R}^2} e^{-(x^2 + y^2)} \, dx \, dy &= \int_0^{2\pi} \int_0^\infty e^{-r^2} r \, dr \, d\theta \\ &= 2\pi \cdot \frac{1}{2} = \pi \end{aligned}" />
                <p>である。一方、<InlineMath math="e^{-(x^2 + y^2)} = e^{-x^2} e^{-y^2}" /> なので、トネリの定理より左辺は <InlineMath math="\displaystyle (\int_{\mathbb{R}} e^{-x^2} \, dx)^2" /> に等しい。よって <InlineMath math="\displaystyle \int_{\mathbb{R}} e^{-x^2} \, dx = \sqrt{\pi}" /> であり、Example 5.4-1 と一致する。</p>
            </ContentBox>

            <Figure label="Figure 5.5-2" caption={<>極座標。長方形 <InlineMath math="dr\times d\theta" /> は、面積がおよそ <InlineMath math="r\,dr\,d\theta" /> の扇形の一部に写る。</>}>
                <Fig5_5_2 />
            </Figure>

            <p className="leading-relaxed">次に、単位球の体積を求めます。</p>

            <ContentBox type="example" title="Example 5.5-5 (単位球の体積)">
                <p>3次元の極座標 <InlineMath math="\Phi(r, \theta, \varphi) = (r\sin\theta\cos\varphi, \ r\sin\theta\sin\varphi, \ r\cos\theta)" /> は、<InlineMath math="U = (0, \infty) \times (0, \pi) \times (0, 2\pi)" /> から、<InlineMath math="\mathbb{R}^3" /> から半平面 <InlineMath math="\{(x, 0, z) \mid x \ge 0\}" /> を除いた集合への <InlineMath math="C^1" /> 級微分同相写像であり、ヤコビアンは <InlineMath math="J_\Phi = r^2 \sin\theta" /> である。除いた半平面は零集合なので、単位球 <InlineMath math="B" /> について</p>
                <BlockMath math="\begin{aligned} \lambda_3(B) &= \int_0^{2\pi} \int_0^\pi \int_0^1 r^2 \sin\theta \, dr \, d\theta \, d\varphi \\ &= 2\pi \cdot 2 \cdot \frac{1}{3} = \frac{4\pi}{3} \end{aligned}" />
                <p>である。Example 5.5-2 より、半径 <InlineMath math="r" /> の球の体積は <InlineMath math="4\pi r^3 / 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、リーマン積分の理論との関係を整理しておきます。
            </p>

            <ContentBox type="remark" title="微分積分学との関係">
                <p>微分積分学の重積分の変数変換公式は、有界な閉領域（ジョルダン可測集合）上の連続関数について述べられ、広義積分は極限で別に扱いました。Theorem 5.5-2 は、開集合上の任意の非負値可測関数や可積分関数について一度に成り立ち、ガウス積分のような非有界領域の積分も特別扱いせずに計算できます。また §5.1 の Remark のとおり <InlineMath math="\mathcal{L} \otimes \mathcal{L} \neq \mathcal{L}_2" /> ですが、<InlineMath math="\mathcal{B}(\mathbb{R}^2) \subset \mathcal{L} \otimes \mathcal{L} \subset \mathcal{L}_2" /> なので、<InlineMath math="\lambda \otimes \lambda" /> を <InlineMath math="\mathcal{L} \otimes \mathcal{L}" /> 上で作って完備化しても、同じ <InlineMath math="\lambda_2" /> が得られます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「<InlineMath math="n" />次元ルベーグ測度」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第6章では「ルベーグ積分と微分」を学びます。
            </p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> 次元ルベーグ測度 <InlineMath math="\lambda_n" /> は、1次元ルベーグ測度の直積の完備化であり、直方体の体積は辺の長さの積である。</li>
                    <li><InlineMath math="\lambda_n" /> は平行移動不変で、開集合と閉集合（コンパクト集合）による近似が成り立つ。</li>
                    <li>正則行列 <InlineMath math="T" /> について <InlineMath math="\lambda_n(T(E)) = |\det T| \lambda_n(E)" /> であり、<InlineMath math="C^1" /> 級微分同相写像について変数変換公式 <InlineMath math="\displaystyle \int_V f = \int_U (f \circ \Phi) |\det D\Phi|" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
