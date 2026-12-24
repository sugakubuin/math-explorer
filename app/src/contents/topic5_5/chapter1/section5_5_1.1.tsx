import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigGaussEigen } from '../figures/Figures';

export default function GaussianMeasuresOnHilbertSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率過程論では、ブラウン運動のような確率過程を、実数や有限次元ベクトルに値をとるものとして扱いました。確率的偏微分方程式の解は、時刻 <InlineMath math="t" /> ごとに空間変数の関数 <InlineMath math="u(t, \cdot)" /> を定めます。そこで、解を関数空間に値をとる確率変数、つまりヒルベルト空間に値をとる確率変数として扱います。この章では、そのための基礎を作ります。この節では、最初の対象として、ヒルベルト空間上のガウス測度を導入します。</p>

            <p className="leading-relaxed">有限次元の正規分布は、密度関数によって表せました。しかし、無限次元の空間には、ルベーグ測度にあたる測度（平行移動で不変な、0 でも無限大でもない測度）が存在しません。そのため、密度関数による定義は使えません。そこで、特性関数（フーリエ変換）によって、ガウス測度を定義します。このとき、共分散にあたる作用素に、トレース族という条件が必要になります。この条件が本質的であることを、節の後半で、ミンロスの定理のガウス型として示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共分散作用素とガウス測度</h2>

            <p className="leading-relaxed">以下、<InlineMath math="H" /> を可分な実ヒルベルト空間とし、内積を <InlineMath math="\langle \cdot, \cdot \rangle" />、完全正規直交系を <InlineMath math="(e_k)_{k \ge 1}" /> とします。共分散にあたる作用素は、次の正値トレース族作用素です。トレース族作用素とそのトレースについては、関数解析で学んだ内容（4-1 関数解析 の Definition 9.4-2、Theorem 9.4-4）を使います。トレースは、完全正規直交系の取り方によらずに定まります。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (共分散作用素の類)">
                <p><InlineMath math="H" /> 上の有界な自己共役作用素 <InlineMath math="Q" /> で、すべての <InlineMath math="x \in H" /> について <InlineMath math="\langle Qx, x \rangle \ge 0" /> を満たし、トレース族であるものの全体を <InlineMath math="L_1^+(H)" /> と書く。<InlineMath math="Q \in L_1^+(H)" /> のトレースは、次で与えられる。</p>
                <BlockMath math="\mathrm{Tr}\,Q = \sum_{k=1}^\infty \langle Qe_k, e_k \rangle" />
                <p><InlineMath math="Q" /> はコンパクトな自己共役作用素なので、4-1 関数解析 の Theorem 9.3-2 により、固有値 <InlineMath math="\lambda_k \ge 0" /> と、<InlineMath math="H" /> の正規直交基底 <InlineMath math="(e_k)" /> で <InlineMath math="Qe_k = \lambda_k e_k" /> を満たすものが存在する。このとき <InlineMath math="\displaystyle \mathrm{Tr}\,Q = \displaystyle\sum_k \lambda_k" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (対角作用素のトレース)">
                <p>正規直交基底 <InlineMath math="(e_k)" /> に対し、<InlineMath math="Q_s e_k = k^{-s} e_k" /> で定まる作用素 <InlineMath math="Q_s" /> を考える。<InlineMath math="\displaystyle \mathrm{Tr}\,Q_s = \displaystyle\sum_{k=1}^\infty k^{-s}" /> は、<InlineMath math="s > 1" /> のとき有限で、<InlineMath math="s \le 1" /> のとき無限大である。</p>
                <p>例えば <InlineMath math="\mathrm{Tr}\,Q_2 = \pi^2/6 \approx 1.645" /> で、<InlineMath math="Q_2 \in L_1^+(H)" /> である。<InlineMath math="Q_1" /> は調和級数になるので発散し、<InlineMath math="Q_1 \notin L_1^+(H)" /> である。恒等作用素 <InlineMath math="I" /> は、<InlineMath math="\dim H = \infty" /> のとき <InlineMath math="\displaystyle \mathrm{Tr}\,I = \displaystyle\sum_k 1 = \infty" /> なので、<InlineMath math="L_1^+(H)" /> に属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">有限次元の正規分布 <InlineMath math="N(m, Q)" /> の特性関数は、<InlineMath math="\exp(i\langle m, h \rangle - \frac{1}{2}\langle Qh, h \rangle)" /> でした。これを、無限次元の定義に採用します。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (ガウス測度)">
                <p><InlineMath math="m \in H" />、<InlineMath math="Q \in L_1^+(H)" /> とする。<InlineMath math="H" /> 上のボレル確率測度 <InlineMath math="\mu" /> が、すべての <InlineMath math="h \in H" /> について、次を満たすとき、<InlineMath math="\mu" /> を平均 <InlineMath math="m" />、共分散作用素 <InlineMath math="Q" /> の<b>ガウス測度（Gaussian measure）</b>といい、<InlineMath math="N(m, Q)" /> と書く。</p>
                <BlockMath math="\begin{aligned} \hat\mu(h) &= \int_H e^{i\langle x, h \rangle}\, \mu(dx) \\ &= \exp\Bigl(i\langle m, h \rangle - \frac{1}{2}\langle Qh, h \rangle\Bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (有限次元との対応)">
                <p><InlineMath math="H = \mathbb{R}^n" /> で <InlineMath math="Q" /> が正定値行列のとき、<InlineMath math="N(m, Q)" /> は、通常の <InlineMath math="n" /> 次元正規分布である。<InlineMath math="H = \mathbb{R}" />、<InlineMath math="Q = \sigma^2" /> なら、分散 <InlineMath math="\sigma^2" /> の正規分布である。</p>
                <p><InlineMath math="Q" /> が退化する場合も含む。<InlineMath math="H = \mathbb{R}^2" />、<InlineMath math="Q = \mathrm{diag}(1, 0)" /> の <InlineMath math="N(0, Q)" /> は、<InlineMath math="x" /> 軸の上に集中した分布で、密度関数をもたない。<InlineMath math="Q = 0" /> なら、<InlineMath math="N(m, 0)" /> は点 <InlineMath math="m" /> のディラック測度である。</p>
            </ContentBox>

            <p className="leading-relaxed">ガウス測度が存在し、ただ 1 つに定まることを示します。証明の構成は、有限次元の正規分布を無限個の独立な成分で組み立てる、というものです。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (ガウス測度の存在と一意性)">
                <p><InlineMath math="m \in H" />、<InlineMath math="Q \in L_1^+(H)" /> とし、<InlineMath math="Qe_k = \lambda_k e_k" /> とする。このとき、<InlineMath math="N(m, Q)" /> はただ 1 つ存在する。<InlineMath math="(\xi_k)" /> を独立な標準正規分布に従う確率変数列とすると、次の級数は <InlineMath math="H" /> で概収束し、その分布が <InlineMath math="N(m, Q)" /> である。</p>
                <BlockMath math="X = m + \sum_{k=1}^\infty \sqrt{\lambda_k}\,\xi_k\, e_k" />
                <p>さらに、<InlineMath math="X \sim N(m, Q)" /> ならば、<InlineMath math="h, g \in H" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} E\langle X, h \rangle &= \langle m, h \rangle, \\ E\bigl[\langle X - m, h \rangle \langle X - m, g \rangle\bigr] &= \langle Qh, g \rangle, \\ E\|X - m\|^2 &= \mathrm{Tr}\,Q \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>存在。</b><InlineMath math="\displaystyle S_n = \displaystyle\sum_{k \le n}\sqrt{\lambda_k}\,\xi_k e_k" /> とおく。<InlineMath math="\displaystyle E\displaystyle\sum_k \lambda_k\xi_k^2 = \mathrm{Tr}\,Q < \infty" /> なので、級数 <InlineMath math="\displaystyle\sum_k\lambda_k\xi_k^2" /> は、ほとんど確実に有限である。<InlineMath math="n > l" /> のとき <InlineMath math="\displaystyle \|S_n - S_l\|^2 = \displaystyle\sum_{l < k \le n}\lambda_k\xi_k^2" /> で、これは収束級数の裾なので、<InlineMath math="l, n \to \infty" /> で 0 に収束する。したがって、<InlineMath math="(S_n)" /> はほとんど確実にコーシー列で、<InlineMath math="H" /> の完備性により収束する。極限を <InlineMath math="X - m" /> とおく。</p>
                <p><InlineMath math="h_k = \langle h, e_k \rangle" /> とおくと、独立性から <InlineMath math="\displaystyle E e^{i\langle S_n, h \rangle} = \displaystyle\prod_{k \le n} e^{-\lambda_k h_k^2/2}" /> である。<InlineMath math="n \to \infty" /> で、<InlineMath math="\langle S_n, h \rangle \to \langle X - m, h \rangle" /> がほとんど確実に成り立つので、有界収束定理により、次を得る。</p>
                <BlockMath math="\begin{aligned} E e^{i\langle X - m, h \rangle} &= \exp\Bigl(-\frac{1}{2}\sum_k\lambda_k h_k^2\Bigr) \\ &= \exp\Bigl(-\frac{1}{2}\langle Qh, h \rangle\Bigr) \end{aligned}" />
                <p><InlineMath math="e^{i\langle m, h \rangle}" /> をかけると、<InlineMath math="X" /> の分布の特性関数が定義と一致し、存在が示された。</p>
                <p><b>一意性。</b><InlineMath math="\mu, \nu" /> の特性関数が一致するとする。<InlineMath math="\displaystyle h = \displaystyle\sum_{k \le n} t_k e_k" /> をとると、写像 <InlineMath math="x \mapsto (\langle x, e_1 \rangle, \ldots, \langle x, e_n \rangle)" /> による <InlineMath math="\mu, \nu" /> の像の特性関数が <InlineMath math="\mathbb{R}^n" /> で一致する。確率論IIで扱った、特性関数が分布を定める定理により、像の測度が一致し、<InlineMath math="\mu, \nu" /> は円柱集合の上で一致する。円柱集合全体は、積について閉じた集合族である。<InlineMath math="\displaystyle \|x - a\|^2 = \displaystyle\sum_k\langle x - a, e_k \rangle^2" /> から、開球はこの族が生成する<InlineMath math="\sigma" />加法族に属する。<InlineMath math="H" /> は可分なので、開集合は可算個の開球の和であり、<InlineMath math="\sigma" />加法族は <InlineMath math="H" /> のボレル集合族に一致する。ディンキンの <InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理により、<InlineMath math="\mu = \nu" /> である。</p>
                <p><b>モーメント。</b><InlineMath math="\displaystyle E\|X - m\|^2 = E\displaystyle\sum_k\lambda_k\xi_k^2 = \sum_k\lambda_k = \mathrm{Tr}\,Q" /> である。<InlineMath math="\displaystyle \langle X - m, h \rangle = \displaystyle\sum_k\sqrt{\lambda_k}\,\xi_k h_k" /> は <InlineMath math="L^2" /> で収束するので、<InlineMath math="\displaystyle E[\langle X - m, h \rangle \langle X - m, g \rangle] = \displaystyle\sum_k\lambda_k h_k g_k = \langle Qh, g \rangle" /> である。平均も同様である。一意性により、これらは <InlineMath math="N(m, Q)" /> の性質である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も基本的な例は、ブラウン運動の分布です。区間 <InlineMath math="[0, 1]" /> 上のブラウン運動を、<InlineMath math="L^2(0, 1)" /> に値をとる確率変数とみなします。</p>

            <ContentBox type="example" title="Example 1.1-3 (ブラウン運動の共分散作用素)">
                <p><InlineMath math="H = L^2(0, 1)" /> 上で、<InlineMath math="\displaystyle (Qf)(t) = \displaystyle\int_0^1\min(s, t)\, f(s)\, ds" /> とおく。固有方程式 <InlineMath math="Qe = \lambda e" /> を 2 回微分すると <InlineMath math="-e = \lambda e''" /> で、境界条件は <InlineMath math="e(0) = 0" />、<InlineMath math="e'(1) = 0" /> である。したがって、固有値と固有関数は、次で与えられる。</p>
                <BlockMath math="\begin{aligned} &\lambda_k = \frac{1}{(k - \frac{1}{2})^2\pi^2}, \\ &e_k(t) = \sqrt{2}\,\sin\Bigl(\bigl(k - \tfrac{1}{2}\bigr)\pi t\Bigr) \end{aligned}" />
                <p>具体的に、<InlineMath math="\lambda_1 = 4/\pi^2 \approx 0.4053" />、<InlineMath math="\lambda_2 = 4/(9\pi^2) \approx 0.0450" />、<InlineMath math="\lambda_3 \approx 0.0162" /> である。トレースは <InlineMath math="\displaystyle\sum_k\lambda_k = 1/2" /> で、これは対角線上の積分 <InlineMath math="\displaystyle\int_0^1 t\,dt" /> に一致する。</p>
                <p>ブラウン運動 <InlineMath math="B = (B_t)_{t \in [0, 1]}" /> は、<InlineMath math="\displaystyle \langle B, h \rangle = \displaystyle\int_0^1 B_t h(t)\, dt" /> が、平均 0、分散 <InlineMath math="\displaystyle\iint\min(s, t)\, h(s) h(t)\, ds\, dt = \langle Qh, h \rangle" /> のガウス型確率変数なので、<InlineMath math="B \sim N(0, Q)" /> である。実際、<InlineMath math="\displaystyle E\|B\|^2_{L^2} = \displaystyle\int_0^1 t\,dt = \frac{1}{2} = \mathrm{Tr}\,Q" /> が、Theorem 1.1-1 と一致する。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>Example 1.1-3 のブラウン運動の共分散作用素の固有値 <InlineMath math="\lambda_k" />（棒）と、部分和 <InlineMath math="\displaystyle\sum_{j \le k}\lambda_j" />（折れ線）。部分和は <InlineMath math="0.4053,\ 0.4503,\ 0.4665,\ 0.4748" /> と増え、トレース <InlineMath math="1/2" /> に近づく。</>}>
                <FigGaussEigen />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円柱測度とミンロスの定理</h2>

            <p className="leading-relaxed">次に、<InlineMath math="Q" /> にトレース族という条件が必要な理由を、円柱測度の言葉で説明します。特性関数 <InlineMath math="\exp(-\frac{1}{2}\langle Qh, h \rangle)" /> は、<InlineMath math="Q" /> が有界で非負でありさえすれば、有限次元の部分空間の上の正規分布の整合的な族を定めます。この族が、<InlineMath math="H" /> 上の測度に拡張できるかどうかが問題です。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (円柱集合と円柱測度)">
                <p><InlineMath math="h_1, \ldots, h_n \in H" /> とボレル集合 <InlineMath math="B \subset \mathbb{R}^n" /> により、次の形に書ける集合を<b>円柱集合（cylinder set）</b>という。</p>
                <BlockMath math="C = \bigl\{x \in H : (\langle x, h_1 \rangle, \ldots, \langle x, h_n \rangle) \in B\bigr\}" />
                <p>円柱集合の全体 <InlineMath math="\mathcal{C}" /> は、集合体をなす。<InlineMath math="\mathcal{C}" /> 上の有限加法的な集合関数 <InlineMath math="\mu" /> で、<InlineMath math="\mu(H) = 1" /> を満たし、各 <InlineMath math="h_1, \ldots, h_n" /> について、<InlineMath math="B \mapsto \mu(C)" /> が <InlineMath math="\mathbb{R}^n" /> 上の確率測度になるものを、<b>円柱測度（cylindrical measure）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (標準ガウス円柱測度)">
                <p>正規直交系 <InlineMath math="h_1, \ldots, h_n" /> に対し、<InlineMath math="(\langle x, h_i \rangle)_i" /> の分布を <InlineMath math="N(0, I_n)" /> と定めると、整合的な円柱測度 <InlineMath math="\gamma" /> が得られる。特性関数は <InlineMath math="e^{-\|h\|^2/2}" /> で、<InlineMath math="Q = I" /> の場合にあたる。</p>
                <p><InlineMath math="\gamma" /> のもとでは、座標 <InlineMath math="\xi_k = \langle x, e_k \rangle" /> が、独立な標準正規分布に従う。大数の法則により <InlineMath math="\displaystyle \dfrac{1}{n}\displaystyle\sum_{k \le n}\xi_k^2 \to 1" /> がほとんど確実に成り立つので、<InlineMath math="\displaystyle\sum_k\xi_k^2 = \infty" /> である。<InlineMath math="\displaystyle \|x\|^2 = \displaystyle\sum_k\langle x, e_k \rangle^2" /> が有限な <InlineMath math="x \in H" /> はほとんどなく、<InlineMath math="\gamma" /> は、<InlineMath math="H" /> 上のボレル測度に拡張できない。</p>
            </ContentBox>

            <p className="leading-relaxed">この観察が、<InlineMath math="Q" /> のトレース族という条件の必要性を表しています。次の定理は、ミンロス＝サゾノフの定理のガウス型です。</p>

            <ContentBox type="theorem" title="Theorem 1.1-2 (ガウス型円柱測度の拡張条件)">
                <p><InlineMath math="Q" /> を <InlineMath math="H" /> 上の有界、自己共役、非負な作用素とする。特性関数が <InlineMath math="e^{-\frac{1}{2}\langle Qh, h \rangle}" /> の円柱測度が、<InlineMath math="H" /> 上のボレル確率測度に拡張できるための必要十分条件は、<InlineMath math="Q \in L_1^+(H)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>十分性。</b><InlineMath math="Q \in L_1^+(H)" /> ならば、Theorem 1.1-1 の <InlineMath math="N(0, Q)" /> が、有限次元の像として、この円柱測度の整合的な族を与える。したがって、円柱測度は、<InlineMath math="N(0, Q)" /> に拡張される。</p>
                <p><b>必要性。</b><InlineMath math="X" /> を、拡張された測度に従う <InlineMath math="H" /> 値確率変数とし、<InlineMath math="\xi_k = \langle X, e_k \rangle" /> とおく。<InlineMath math="(\xi_1, \ldots, \xi_n)" /> は、共分散行列 <InlineMath math="Q_n = (\langle Qe_i, e_j \rangle)_{i, j \le n}" /> の正規分布に従う。<InlineMath math="Q_n" /> を直交行列で対角化し、固有値を <InlineMath math="\mu_1, \ldots, \mu_n \ge 0" /> とすると、独立な正規分布の積に分解でき、<InlineMath math="t > 0" /> について次を得る。</p>
                <BlockMath math="\begin{aligned} E\exp\Bigl(-t\sum_{k \le n}\xi_k^2\Bigr) &= \prod_{j \le n}(1 + 2t\mu_j)^{-1/2} \\ &\le (1 + 2t\,\mathrm{tr}\,Q_n)^{-1/2} \end{aligned}" />
                <p>ここで、<InlineMath math="\displaystyle\prod_j(1 + 2t\mu_j) \ge 1 + 2t\displaystyle\sum_j\mu_j" /> を使った。<InlineMath math="\|X\|^2 < \infty" /> なので、<InlineMath math="n \to \infty" /> で、左辺は <InlineMath math="E e^{-t\|X\|^2} =: c > 0" /> に単調に減少して収束する。したがって、すべての <InlineMath math="n" /> について <InlineMath math="1 + 2t\,\mathrm{tr}\,Q_n \le c^{-2}" /> で、<InlineMath math="\displaystyle\sum_k\langle Qe_k, e_k \rangle < \infty" /> を得る。</p>
                <p>最後に、これから <InlineMath math="Q" /> がトレース族であることを示す。非負形式 <InlineMath math="(x, y) \mapsto \langle Qx, y \rangle" /> にコーシー＝シュワルツの不等式を使うと、<InlineMath math="\|Qe_k\|^4 \le \langle Qe_k, e_k \rangle \langle Q^2 e_k, Qe_k \rangle \le \|Q\|\,\langle Qe_k, e_k \rangle\,\|Qe_k\|^2" /> である。ゆえに <InlineMath math="\|Qe_k\|^2 \le \|Q\|\langle Qe_k, e_k \rangle" /> で、<InlineMath math="\displaystyle\sum_k\|Qe_k\|^2 < \infty" /> となる。有限個の <InlineMath math="e_k" /> への射影 <InlineMath math="P_n" /> により、<InlineMath math="\|Q(I - P_n)\| \to 0" /> が示せるので、<InlineMath math="Q" /> はコンパクトである。固有ベクトルからなる正規直交基底 <InlineMath math="(f_j)" /> と固有値 <InlineMath math="\lambda_j" /> をとると、トーネリの定理により <InlineMath math="\displaystyle\sum_k\langle Qe_k, e_k \rangle = \sum_k\sum_j\lambda_j\langle e_k, f_j \rangle^2 = \sum_j\lambda_j < \infty" /> である。固有値は特異値に等しいので、<InlineMath math="Q" /> はトレース族である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の内容を、2 つの面から補足します。</p>

            <ContentBox type="remark" title="ミンロスの定理の一般形と白色雑音">
                <p>ミンロスの定理は、核型空間 <InlineMath math="\Phi" /> 上の連続な正定値関数 <InlineMath math="\varphi" />（<InlineMath math="\varphi(0) = 1" />）が、双対空間 <InlineMath math="\Phi'" /> 上の測度の特性関数であることを主張します。ヒルベルト空間 <InlineMath math="H" /> の上では、<InlineMath math="H" /> の位相が弱すぎるので、<InlineMath math="\varphi" /> に追加の連続性（サゾノフ位相での連続性）が必要になります。Theorem 1.1-2 は、<InlineMath math="\varphi = e^{-\frac{1}{2}\langle Qh, h \rangle}" /> の場合に、この連続性がトレース族と同値であることを示しています。</p>
                <p><InlineMath math="Q = I" /> の場合の円柱測度は、<InlineMath math="H = L^2" /> 上の測度にはなりませんが、より大きな空間（負のソボレフ空間や、シュワルツ空間の双対空間 <InlineMath math="\mathcal{S}'" />）上では、測度になります。これが白色雑音の測度です。§1.3 では、この考えを時間に依存する場合へ広げます。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、ガウス測度の基本が揃いました。次の節では、ガウス測度に付随する再生核ヒルベルト空間を調べ、ブラウン運動の関数解析的な位置づけを明らかにします。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L_1^+(H)" /> は、<InlineMath math="H" /> 上の非負、自己共役なトレース族作用素の全体で、<InlineMath math="\displaystyle \mathrm{Tr}\,Q = \displaystyle\sum_k\lambda_k" /> である。</li>
                    <li>ガウス測度 <InlineMath math="N(m, Q)" /> は、特性関数 <InlineMath math="\exp(i\langle m, h \rangle - \frac{1}{2}\langle Qh, h \rangle)" /> で定義される。<InlineMath math="Q \in L_1^+(H)" /> のとき、ただ 1 つ存在し、<InlineMath math="\displaystyle X = m + \displaystyle\sum_k\sqrt{\lambda_k}\,\xi_k e_k" /> で構成できる。</li>
                    <li><InlineMath math="E\|X - m\|^2 = \mathrm{Tr}\,Q" /> である。区間 <InlineMath math="[0, 1]" /> 上のブラウン運動は、<InlineMath math="L^2(0, 1)" /> 上の <InlineMath math="N(0, Q)" /> で、<InlineMath math="\lambda_k = 1/((k - \frac{1}{2})\pi)^2" />、<InlineMath math="\mathrm{Tr}\,Q = 1/2" /> である。</li>
                    <li>円柱測度は、有限次元の像が整合的な有限加法的集合関数である。特性関数 <InlineMath math="e^{-\frac{1}{2}\langle Qh, h \rangle}" /> の円柱測度が <InlineMath math="H" /> 上の測度に拡張できるのは、<InlineMath math="Q \in L_1^+(H)" /> のときに限る。標準ガウス円柱測度（<InlineMath math="Q = I" />）は拡張できない。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
