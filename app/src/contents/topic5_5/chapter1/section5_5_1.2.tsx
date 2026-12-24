import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigCMPaths } from '../figures/Figures';

export default function CameronMartinSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ガウス測度 <InlineMath math="\mu = N(0, Q)" /> を、ベクトル <InlineMath math="a" /> だけ平行移動した測度 <InlineMath math="\mu_a(B) = \mu(B - a)" /> を考えます。有限次元で <InlineMath math="Q" /> が正定値なら、<InlineMath math="\mu_a" /> は、いつでも <InlineMath math="\mu" /> に絶対連続で、密度関数の比が具体的に書けます。ところが、無限次元では、<InlineMath math="\mu_a" /> が <InlineMath math="\mu" /> と絶対連続になるのは、<InlineMath math="a" /> が特別な部分空間に属するときだけです。この部分空間を、キャメロン＝マーティン空間といいます。</p>

            <p className="leading-relaxed">この節では、まずキャメロン＝マーティン空間を定義し、ブラウン運動の場合に具体的に求めます。次に、平行移動で測度がどう変わるかを表すキャメロン＝マーティンの定理を証明します。最後に、ブラウン運動の確率過程論での扱いを、関数解析の言葉で位置づけます。以下、<InlineMath math="\mu = N(0, Q)" />、<InlineMath math="Qe_k = \lambda_k e_k" /> とし、簡単のため、すべての <InlineMath math="k" /> で <InlineMath math="\lambda_k > 0" />（<InlineMath math="Q" /> が単射）とします。単射でない場合は、<InlineMath math="(\ker Q)^\perp" /> に置き換えれば、同じ議論が通用します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">キャメロン＝マーティン空間</h2>

            <ContentBox type="definition" title="Definition 1.2-1 (キャメロン＝マーティン空間)">
                <p><InlineMath math="h \in H" /> の座標を <InlineMath math="h_k = \langle h, e_k \rangle" /> とする。次の集合 <InlineMath math="H_\mu" /> に、内積 <InlineMath math="\langle g, h \rangle_{H_\mu}" /> を入れたものを、<InlineMath math="\mu = N(0, Q)" /> の<b>キャメロン＝マーティン空間（Cameron-Martin space）</b>という。</p>
                <BlockMath math="\begin{aligned} &H_\mu = Q^{1/2}H = \Bigl\{h \in H : \sum_{k=1}^\infty\frac{h_k^2}{\lambda_k} < \infty\Bigr\}, \\ &\langle g, h \rangle_{H_\mu} = \sum_{k=1}^\infty\frac{g_k h_k}{\lambda_k} \end{aligned}" />
                <p>ここで <InlineMath math="Q^{1/2}e_k = \sqrt{\lambda_k}\,e_k" /> である。<InlineMath math="(\sqrt{\lambda_k}\,e_k)_k" /> は、<InlineMath math="H_\mu" /> の正規直交基底である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (ブラウン運動のキャメロン＝マーティン空間)">
                <p>Example 1.1-3 のブラウン運動の共分散作用素について、<InlineMath math="\omega_k = (k - \frac{1}{2})\pi" /> とおくと、<InlineMath math="\displaystyle \sqrt{\lambda_k}\,e_k(t) = \dfrac{\sqrt{2}\sin(\omega_k t)}{\omega_k} = \displaystyle\int_0^t\sqrt{2}\cos(\omega_k s)\, ds" /> である。関数列 <InlineMath math="(\sqrt{2}\cos(\omega_k s))_k" /> は、<InlineMath math="s \mapsto 1 - s" /> による <InlineMath math="e_k" /> の像（符号を除く）なので、<InlineMath math="L^2(0, 1)" /> の正規直交基底である。</p>
                <p>したがって、<InlineMath math="H_\mu" /> は、<InlineMath math="h(0) = 0" /> で、<InlineMath math="h" /> が絶対連続、<InlineMath math="h' \in L^2(0, 1)" /> を満たす関数の空間で、次が成り立つ。</p>
                <BlockMath math="\|h\|_{H_\mu} = \|h'\|_{L^2(0,1)}" />
                <p>例えば、<InlineMath math="h(t) = t" /> は、<InlineMath math="\|h\|_{H_\mu} = 1" /> で <InlineMath math="H_\mu" /> に属する。<InlineMath math="h(t) = \sqrt{t}" /> は、<InlineMath math="h'(t) = \dfrac{1}{2\sqrt{t}}" /> で、<InlineMath math="\displaystyle\int_0^1\frac{dt}{4t} = \infty" /> なので、<InlineMath math="H_\mu" /> に属さない。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>Example 1.2-1 の 2 つの関数。<InlineMath math="h(t) = t" />（青）は、<InlineMath math="\displaystyle\int_0^1 h'(t)^2\, dt = 1" /> でキャメロン＝マーティン空間に属する。<InlineMath math="h(t) = \sqrt{t}" />（赤）は、原点で傾きが無限大になり、<InlineMath math="\displaystyle\int_0^1 h'(t)^2\, dt = \infty" /> で属さない。</>}>
                <FigCMPaths />
            </Figure>

            <p className="leading-relaxed">キャメロン＝マーティン空間は、<InlineMath math="H" /> よりずっと小さい空間です。次の命題で、基本的な性質を確かめます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (キャメロン＝マーティン空間の性質)">
                <p><InlineMath math="H_\mu" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="H_\mu" /> はヒルベルト空間で、<InlineMath math="\|h\|_H \le \sqrt{\lambda_{\max}}\,\|h\|_{H_\mu}" /> である。ここで <InlineMath math="\displaystyle \lambda_{\max} = \max_k\lambda_k" /> とする。包含写像 <InlineMath math="H_\mu \hookrightarrow H" /> は、ヒルベルト＝シュミット作用素で、そのヒルベルト＝シュミットノルムの 2 乗は <InlineMath math="\mathrm{Tr}\,Q" /> である。</p>
                <p>(2) <InlineMath math="H_\mu" /> は <InlineMath math="H" /> で稠密である。</p>
                <p>(3) <InlineMath math="\dim H = \infty" /> ならば、<InlineMath math="\mu(H_\mu) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(\sqrt{\lambda_k}\,e_k)" /> が <InlineMath math="H_\mu" /> の正規直交基底なので、<InlineMath math="H_\mu" /> は <InlineMath math="\ell^2" /> と等長で、ヒルベルト空間である。<InlineMath math="\displaystyle \|h\|_H^2 = \displaystyle\sum_k h_k^2 \le \lambda_{\max}\sum_k\dfrac{h_k^2}{\lambda_k}" /> である。包含写像の正規直交基底 <InlineMath math="(\sqrt{\lambda_k}\,e_k)" /> での像のノルムの 2 乗和は <InlineMath math="\displaystyle\sum_k\lambda_k = \mathrm{Tr}\,Q" /> である。</p>
                <p>(2) <InlineMath math="H_\mu" /> は、有限個の <InlineMath math="e_k" /> の線形結合をすべて含むので、<InlineMath math="H" /> で稠密である。</p>
                <p>(3) <InlineMath math="\displaystyle X = \displaystyle\sum_k\sqrt{\lambda_k}\,\xi_k e_k" /> とすると、<InlineMath math="X_k = \sqrt{\lambda_k}\,\xi_k" /> で、<InlineMath math="\displaystyle \|X\|_{H_\mu}^2 = \displaystyle\sum_k X_k^2/\lambda_k = \sum_k\xi_k^2" /> である。大数の法則により、これはほとんど確実に <InlineMath math="\infty" /> になる。したがって、<InlineMath math="X \notin H_\mu" /> がほとんど確実に成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上の (3) は、ブラウン運動の道が、ほとんど確実にどこでも微分できないこと（確率過程論で学んだ性質）と対応しています。道は、エネルギー <InlineMath math="\displaystyle\int_0^1(h')^2" /> が有限な関数にはなりません。次に、キャメロン＝マーティン空間が、再生核ヒルベルト空間であることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (再生性)">
                <p><InlineMath math="f \in H" /> と <InlineMath math="h \in H_\mu" /> について、次が成り立つ。</p>
                <BlockMath math="Qf \in H_\mu, \qquad \langle Qf, h \rangle_{H_\mu} = \langle f, h \rangle_H" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(Qf)_k = \lambda_k f_k" /> なので、<InlineMath math="\displaystyle\sum_k(Qf)_k^2/\lambda_k = \sum_k\lambda_k f_k^2 \le \lambda_{\max}\|f\|^2" /> で、<InlineMath math="Qf \in H_\mu" /> である。内積は <InlineMath math="\displaystyle \langle Qf, h \rangle_{H_\mu} = \displaystyle\sum_k\dfrac{\lambda_k f_k h_k}{\lambda_k} = \sum_k f_k h_k = \langle f, h \rangle_H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 1.2-2 は一般的な主張なので、具体例で感触をつかみます。「ブラウン運動の再生核」を見ます。</p>

            <ContentBox type="example" title="Example 1.2-2 (ブラウン運動の再生核)">
                <p><InlineMath math="0 \le t \le 1" /> に対し、<InlineMath math="k_t(s) = \min(s, t)" /> は、<InlineMath math="k_t' = \mathbf{1}_{[0, t]}" /> なので <InlineMath math="H_\mu" /> に属し、<InlineMath math="\|k_t\|_{H_\mu}^2 = t" /> である。任意の <InlineMath math="h \in H_\mu" /> について、次が成り立つ。</p>
                <BlockMath math="\langle h, k_t \rangle_{H_\mu} = \int_0^1 h'(s)\,\mathbf{1}_{[0,t]}(s)\, ds = h(t)" />
                <p>つまり、<InlineMath math="k(s, t) = \min(s, t)" /> が、<InlineMath math="H_\mu" /> の再生核である。点 <InlineMath math="t" /> での評価は、形式的には <InlineMath math="f = \delta_t" /> との内積にあたり、<InlineMath math="Q\delta_t = \min(\cdot, t)" /> が Proposition 1.2-2 に対応する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">キャメロン＝マーティンの定理</h2>

            <p className="leading-relaxed">平行移動に対する測度の振る舞いを調べます。有限次元で <InlineMath math="N(a, Q)" /> の <InlineMath math="N(0, Q)" /> に対する密度は、<InlineMath math="\exp(\langle Q^{-1}a, x \rangle - \frac{1}{2}\langle Q^{-1}a, a \rangle)" /> です。無限次元では、<InlineMath math="\langle Q^{-1}a, x \rangle" /> を、座標ごとの和 <InlineMath math="\displaystyle\sum_k a_k x_k/\lambda_k" /> で定義します。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (キャメロン＝マーティンの定理)">
                <p><InlineMath math="\mu = N(0, Q)" />、<InlineMath math="a \in H" /> とし、<InlineMath math="\mu_a(B) = \mu(B - a)" />（<InlineMath math="N(a, Q)" />）とする。</p>
                <p>(1) <InlineMath math="a \in H_\mu" /> ならば、<InlineMath math="\mu_a" /> と <InlineMath math="\mu" /> は互いに絶対連続で、密度は次で与えられる。</p>
                <BlockMath math="\begin{aligned} &\frac{d\mu_a}{d\mu}(x) \\ &= \exp\Bigl(\sum_{k=1}^\infty\frac{a_k x_k}{\lambda_k} - \frac{1}{2}\|a\|_{H_\mu}^2\Bigr) \end{aligned}" />
                <p>ここで級数は、<InlineMath math="\mu" /> について <InlineMath math="L^2" /> とほとんど確実の意味で収束する。</p>
                <p>(2) <InlineMath math="a \notin H_\mu" /> ならば、<InlineMath math="\mu_a" /> と <InlineMath math="\mu" /> は互いに特異である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\mu" /> のもとで <InlineMath math="x_k = \sqrt{\lambda_k}\,\xi_k" /> なので、<InlineMath math="\displaystyle Y_n = \displaystyle\sum_{k \le n}\dfrac{a_k}{\sqrt{\lambda_k}}\,\xi_k" />、<InlineMath math="\displaystyle v_n = EY_n^2 = \displaystyle\sum_{k \le n}\dfrac{a_k^2}{\lambda_k}" /> とおく。<InlineMath math="(Y_n)" /> は、<InlineMath math="\xi_1, \ldots, \xi_n" /> が生成する<InlineMath math="\sigma" />加法族に関するマルチンゲールで、<InlineMath math="v_n \le \|a\|_{H_\mu}^2" /> なので <InlineMath math="L^2" /> で有界である。マルチンゲール収束定理（4-19 確率過程論 の Theorem 2.3-1）により、<InlineMath math="Y_n" /> は <InlineMath math="Y" /> に、<InlineMath math="L^2" /> とほとんど確実の意味で収束する。</p>
                <p><InlineMath math="\rho_n = \exp(Y_n - v_n/2)" /> は、正のマルチンゲールである。<InlineMath math="E\rho_n^2 = e^{v_n} \le e^{\|a\|^2_{H_\mu}}" /> なので、一様可積分で、<InlineMath math="\rho_n \to \rho = \exp(Y - \|a\|^2_{H_\mu}/2)" /> が <InlineMath math="L^1" /> で成り立つ。</p>
                <p><InlineMath math="h \in H" /> について、独立性と正規分布の特性関数から、次を得る。</p>
                <BlockMath math="\begin{aligned} &E\Bigl[e^{i\sum_{k \le n}h_k x_k}\rho_n\Bigr] \\ &= \prod_{k \le n}\exp\Bigl(ih_k a_k - \frac{\lambda_k h_k^2}{2}\Bigr) \end{aligned}" />
                <p><InlineMath math="n \to \infty" /> で、左辺は <InlineMath math="E[e^{i\langle x, h \rangle}\rho]" /> に、右辺は <InlineMath math="\exp(i\langle a, h \rangle - \frac{1}{2}\langle Qh, h \rangle)" /> に収束する（左辺は、<InlineMath math="\rho_n \to \rho" /> が <InlineMath math="L^1" /> で成り立つことと、有界収束による）。したがって、測度 <InlineMath math="\rho\,\mu" /> の特性関数は <InlineMath math="N(a, Q)" /> のものと一致し、Theorem 1.1-1 の一意性により <InlineMath math="\rho\,\mu = \mu_a" /> である。<InlineMath math="\rho > 0" /> なので、<InlineMath math="\mu \ll \mu_a" /> も成り立つ。</p>
                <p>(2) の概略。<InlineMath math="a \notin H_\mu" /> のとき、<InlineMath math="v_n \to \infty" /> である。<InlineMath math="\mu_a \ll \mu" /> と仮定し、密度を <InlineMath math="\rho" /> とすると、<InlineMath math="\rho_n = E_\mu[\rho \mid \mathcal{F}_n]" /> が、座標 <InlineMath math="x_1, \ldots, x_n" /> の上の密度比 <InlineMath math="\exp(Y_n - v_n/2)" /> に等しく、<InlineMath math="\rho_n \to \rho" /> が <InlineMath math="L^1" /> で成り立つ。不等式 <InlineMath math="|\sqrt{p} - \sqrt{q}|^2 \le |p - q|" /> により、<InlineMath math="E\sqrt{\rho_n} \to E\sqrt{\rho}" /> である。一方、<InlineMath math="Y_n \sim N(0, v_n)" /> なので <InlineMath math="E\sqrt{\rho_n} = e^{-v_n/8} \to 0" /> となり、<InlineMath math="\rho = 0" /> がほとんど確実に成り立つ。これは <InlineMath math="\displaystyle\int\rho\, d\mu = 1" /> に反する。一般の場合は、ルベーグ分解の絶対連続部分の密度に、同じ議論を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ブラウン運動で、この定理は、ドリフトをもつ場合の分布の変化を表します。</p>

            <ContentBox type="example" title="Example 1.2-3 (ドリフトつきブラウン運動)">
                <p><InlineMath math="\mu" /> を、<InlineMath math="L^2(0, 1)" /> 上のブラウン運動の分布 <InlineMath math="N(0, Q)" /> とし、<InlineMath math="a(t) = ct" />（<InlineMath math="c" /> は定数）をとる。<InlineMath math="a \in H_\mu" /> で <InlineMath math="\displaystyle \|a\|_{H_\mu}^2 = \displaystyle\int_0^1 c^2\, dt = c^2" /> である。級数 <InlineMath math="\displaystyle\sum_k a_k x_k/\lambda_k" /> は、確率積分 <InlineMath math="\displaystyle\int_0^1 a'(s)\, dB_s = cB_1" /> に等しく、密度は次で与えられる。</p>
                <BlockMath math="\frac{d\mu_a}{d\mu} = \exp\Bigl(cB_1 - \frac{c^2}{2}\Bigr)" />
                <p>これは、4-19 確率過程論 の Theorem 4.4-2（ギルサノフの定理）の、定数ドリフトの場合の結果である。</p>
                <p>例えば、事象 <InlineMath math="A = \{x : x(1) > 1\}" /> と <InlineMath math="c = 1" /> をとる。<InlineMath math="\mu(A) = P(B_1 > 1) = 1 - \Phi(1) \approx 0.1587" /> である。移動後は、<InlineMath math="\mu_a(A) = P(B_1 + 1 > 1) = P(B_1 > 0) = 0.5" /> である。密度を使った計算でも、次のように一致する。</p>
                <BlockMath math="\begin{aligned} \mu_a(A) &= E\bigl[e^{B_1 - 1/2};\ B_1 > 1\bigr] = \int_1^\infty\varphi(z - 1)\, dz \\ &= P(N(0,1) > 0) = 0.5 \end{aligned}" />
                <p>ここで <InlineMath math="\varphi" /> は、標準正規分布の密度関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ガウス測度を、ヒルベルト空間以外の空間で見る立場を紹介します。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (抽象ウィーナー空間)">
                <p><InlineMath math="E" /> を可分なバナッハ空間とし、<InlineMath math="\mu" /> を <InlineMath math="E" /> 上のボレル確率測度で、<InlineMath math="E" /> 上のすべての連続線形汎関数 <InlineMath math="\ell" /> が <InlineMath math="\mu" /> のもとで中心化された正規分布に従うものとする。このとき、次で定まる <InlineMath math="H_\mu \subset E" /> を、<InlineMath math="\mu" /> のキャメロン＝マーティン空間といい、3 つ組 <InlineMath math="(E, H_\mu, \mu)" /> を<b>抽象ウィーナー空間（abstract Wiener space）</b>という。</p>
                <BlockMath math="\begin{aligned} &H_\mu \\ &= \bigl\{h \in E : \|h\|_{H_\mu} = \sup\{\ell(h) : \ell \in E^*,\ E[\ell^2] \le 1\} < \infty\bigr\} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (ウィーナー空間)">
                <p><InlineMath math="E = C_0[0, 1]" />（<InlineMath math="f(0) = 0" /> の連続関数、最大値ノルム）上のウィーナー測度 <InlineMath math="\mu" /> を考える。<InlineMath math="\displaystyle \ell(h) = \displaystyle\int_0^1 h\, d\nu" />（<InlineMath math="\nu" /> は有限符号測度）とすると、<InlineMath math="\displaystyle \ell(h) = \displaystyle\int_0^1 h'(s)\,\nu([s, 1])\, ds" /> で、<InlineMath math="\displaystyle E[\ell^2] = \displaystyle\int_0^1\nu([s, 1])^2\, ds" /> である。コーシー＝シュワルツの不等式から、<InlineMath math="\|h\|_{H_\mu} \le \|h'\|_{L^2}" /> で、等号は <InlineMath math="\nu([s, 1]) \propto h'(s)" /> となるように <InlineMath math="\nu" /> を選んだときに成り立つ。したがって、<InlineMath math="H_\mu = \{h : h(0) = 0,\ h' \in L^2\}" /> で、Example 1.2-1 と同じである。</p>
            </ContentBox>

            <p className="leading-relaxed">キャメロン＝マーティン空間は、どの空間の中で測度を考えるかによらずに定まる、ガウス測度に固有の空間です。ブラウン運動の扱いについて、補足します。</p>

            <ContentBox type="remark" title="ブラウン運動の関数解析的な位置づけ">
                <p>確率過程論では、ブラウン運動を、道が連続な確率過程として扱いました。関数解析の側から見ると、ウィーナー測度は、連続関数の空間 <InlineMath math="C_0[0, 1]" /> 上のガウス測度で、そのキャメロン＝マーティン空間は、<InlineMath math="h(0) = 0" /> で、エネルギー <InlineMath math="\displaystyle\int_0^1(h')^2" /> が有限な関数の空間です。ブラウン運動の道が、この空間に入らないことは、Proposition 1.2-1 (3) から従います。それでも、この空間は <InlineMath math="C_0[0, 1]" /> の中で稠密です。</p>
                <p>ギルサノフの定理（4-19 確率過程論 の Theorem 4.4-2）は、Theorem 1.2-1 を、時間に依存するドリフトに拡張したものです。ドリフトが道の履歴に依存しても、確率積分 <InlineMath math="\displaystyle\int h\, dB" /> の形で密度が書けます。また、キャメロン＝マーティン空間は、確率積分の被積分関数の空間 <InlineMath math="L^2(0, 1)" /> と、<InlineMath math="\displaystyle h \mapsto \displaystyle\int_0^\cdot h" /> により等長です。次の節では、この対応を、ヒルベルト空間値のウィーナー過程に拡張します。</p>
            </ContentBox>

            <p className="leading-relaxed">「ブラウン運動の関数解析的な位置づけ」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mu = N(0, Q)" /> のキャメロン＝マーティン空間は <InlineMath math="H_\mu = Q^{1/2}H" /> で、<InlineMath math="\displaystyle \|h\|_{H_\mu}^2 = \displaystyle\sum_k h_k^2/\lambda_k" /> である。</li>
                    <li>ブラウン運動の場合は、<InlineMath math="H_\mu = \{h : h(0) = 0,\ h' \in L^2(0, 1)\}" /> で、<InlineMath math="\|h\|_{H_\mu} = \|h'\|_{L^2}" /> である。再生核は <InlineMath math="\min(s, t)" /> である。</li>
                    <li><InlineMath math="\dim H = \infty" /> のとき、<InlineMath math="\mu(H_\mu) = 0" /> である。ブラウン運動の道は、エネルギー有限な関数にならない。</li>
                    <li>平行移動 <InlineMath math="\mu_a" /> は、<InlineMath math="a \in H_\mu" /> のとき <InlineMath math="\mu" /> と互いに絶対連続で、密度は <InlineMath math="\displaystyle \exp(\sum_k a_k x_k/\lambda_k - \frac{1}{2}\|a\|_{H_\mu}^2)" /> である。<InlineMath math="a \notin H_\mu" /> のときは互いに特異である。</li>
                    <li>定数ドリフト <InlineMath math="a(t) = ct" /> では、密度は <InlineMath math="\exp(cB_1 - c^2/2)" /> で、ギルサノフの定理に一致する。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
