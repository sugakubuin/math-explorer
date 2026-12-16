import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function VarianceAndCovariance() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                期待値は分布の「中心」を表しますが、値がその周りにどれだけ散らばっているかはわかりません。この節では、散らばりの尺度である分散と標準偏差、2 つの確率変数の連動の度合いを表す共分散を、期待値によって一般の確率変数に定義します。§2.5 で密度を使って導入した共分散と相関係数は、ここで一般化されます。最後に、コーシー＝シュワルツの不等式を証明し、相関係数が <InlineMath math="-1" /> から <InlineMath math="1" /> の間にあることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分散と標準偏差</h2>

            <p className="leading-relaxed">
                平均 <InlineMath math="E[X]" /> からのずれ <InlineMath math="X - E[X]" /> の平均は常に 0 なので、散らばりの尺度にはなりません。そこで、ずれの 2 乗の平均を考えます。そのためには 2 乗の期待値が有限である必要があります。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (分散と標準偏差)">
                <p><InlineMath math="E[X^2] < \infty" /> となる確率変数を<b>2 乗可積分</b>であるといい、<InlineMath math="X \in L^2" /> と書く。<InlineMath math="X \in L^2" /> に対して</p>
                <BlockMath math="\mathrm{Var}(X) = E\big[(X - E[X])^2\big]" />
                <p>を <InlineMath math="X" /> の<b>分散（variance）</b>といい、<InlineMath math="V(X)" /> や <InlineMath math="\sigma^2" /> とも書く。<InlineMath math="\sigma(X) = \sqrt{\mathrm{Var}(X)}" /> を<b>標準偏差（standard deviation）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (ベルヌーイ分布とサイコロの分散)">
                <p>(1) <InlineMath math="X \sim \mathrm{Ber}(p)" /> なら <InlineMath math="E[X] = p" /> で、<InlineMath math="(X - p)^2" /> は確率 <InlineMath math="p" /> で <InlineMath math="(1-p)^2" />、確率 <InlineMath math="1 - p" /> で <InlineMath math="p^2" /> をとるので</p>
                <BlockMath math="\mathrm{Var}(X) = p(1-p)^2 + (1-p)p^2 = p(1 - p)" />
                <p>である。<InlineMath math="p = 1/2" /> で最大値 <InlineMath math="1/4" /> をとる。</p>
                <p>(2) サイコロの目 <InlineMath math="X" /> では <InlineMath math="E[X] = 7/2" /> で、ずれの 2 乗は <InlineMath math="25/4, 9/4, 1/4, 1/4, 9/4, 25/4" /> なので <InlineMath math="\mathrm{Var}(X) = (70/4)/6 = 35/12" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                分散は定義どおりに計算するより、2 乗の期待値から平均の 2 乗を引くほうが楽なことが多いです。まず、<InlineMath math="L^2" /> の確率変数は可積分で、分散が well-defined であることを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (分散の基本性質)">
                <p><InlineMath math="X \in L^2" />、<InlineMath math="a, b \in \mathbb{R}" /> とする。</p>
                <p>(1) <InlineMath math="X" /> は可積分である（<InlineMath math="L^2 \subset L^1" />）。</p>
                <p>(2) <InlineMath math="\mathrm{Var}(X) = E[X^2] - (E[X])^2" />。</p>
                <p>(3) <InlineMath math="\mathrm{Var}(aX + b) = a^2\mathrm{Var}(X)" />。</p>
                <p>(4) <InlineMath math="\mathrm{Var}(X) = 0" /> であるための必要十分条件は、<InlineMath math="X = E[X]" /> a.s. となることである。</p>
                <p>(5) <InlineMath math="c \in \mathbb{R}" /> の関数 <InlineMath math="E[(X - c)^2]" /> は <InlineMath math="c = E[X]" /> で最小値 <InlineMath math="\mathrm{Var}(X)" /> をとる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(|X| - 1)^2 \ge 0" /> より <InlineMath math="|X| \le (1 + X^2)/2" /> なので、<InlineMath math="E[|X|] \le (1 + E[X^2])/2 < \infty" /> である。</p>
                <p>(2) <InlineMath math="m = E[X]" /> とおく。<InlineMath math="(X - m)^2 = X^2 - 2mX + m^2" /> の各項は可積分なので、線形性（Theorem 3.2-1）から</p>
                <BlockMath math="\mathrm{Var}(X) = E[X^2] - 2m^2 + m^2 = E[X^2] - m^2" />
                <p>(3) <InlineMath math="E[aX + b] = am + b" /> なので <InlineMath math="(aX + b) - (am + b) = a(X - m)" /> であり、2 乗の期待値は <InlineMath math="a^2\mathrm{Var}(X)" /> である。</p>
                <p>(4) <InlineMath math="(X - m)^2 \ge 0" /> なので、Theorem 3.2-1 (4) より期待値が 0 であることと <InlineMath math="(X - m)^2 = 0" /> a.s. は同値である。</p>
                <p>(5) <InlineMath math="X - c = (X - m) + (m - c)" /> と分けて展開すると、<InlineMath math="E[X - m] = 0" /> より</p>
                <BlockMath math="\begin{aligned} E[(X - c)^2] &= E[(X - m)^2] + (m - c)^2 \\ &= \mathrm{Var}(X) + (m - c)^2 \end{aligned}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) を使って、代表的な分布の分散を計算します。
            </p>

            <ContentBox type="example" title="Example 3.3-2 (代表的な分布の分散)">
                <p>(1) <InlineMath math="\mathrm{Po}(\lambda)" />：<InlineMath math="\displaystyle E[X(X-1)] = \sum_{k \ge 2}k(k-1)e^{-\lambda}\lambda^k/k! = \lambda^2" /> なので、<InlineMath math="E[X^2] = \lambda^2 + \lambda" />、<InlineMath math="\mathrm{Var}(X) = \lambda" /> である。</p>
                <p>(2) <InlineMath math="U(a, b)" />：<InlineMath math="E[X^2] = (a^2 + ab + b^2)/3" />、<InlineMath math="E[X] = (a + b)/2" /> なので、<InlineMath math="\mathrm{Var}(X) = (b - a)^2/12" /> である。</p>
                <p>(3) <InlineMath math="\mathrm{Exp}(\lambda)" />：部分積分で <InlineMath math="E[X^2] = 2/\lambda^2" /> なので <InlineMath math="\mathrm{Var}(X) = 1/\lambda^2" /> である。</p>
                <p>(4) <InlineMath math="\mathcal{N}(\mu, \sigma^2)" />：<InlineMath math="Z \sim \mathcal{N}(0,1)" /> で部分積分すると</p>
                <BlockMath math="E[Z^2] = \int t \cdot t\phi(t)\,dt = \big[-t\phi(t)\big]_{-\infty}^\infty + \int \phi(t)\,dt = 1" />
                <p>（<InlineMath math="\phi'(t) = -t\phi(t)" /> を使った）。<InlineMath math="X = \mu + \sigma Z" />（Example 2.4-6）なので、(3) から <InlineMath math="\mathrm{Var}(X) = \sigma^2" /> である。正規分布のパラメータ <InlineMath math="\mu, \sigma^2" /> は、平均と分散そのものである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共分散と相関係数</h2>

            <p className="leading-relaxed">
                2 つの確率変数の和の分散を計算すると、それぞれの分散のほかに、偏差の積の期待値が現れます。これが共分散です。§2.5 の定義を、期待値を使って一般の確率変数に広げます。
            </p>

            <ContentBox type="definition" title="Definition 3.3-2 (共分散と相関係数)">
                <p><InlineMath math="X, Y \in L^2" /> に対して</p>
                <BlockMath math="\mathrm{Cov}(X, Y) = E\big[(X - E[X])(Y - E[Y])\big]" />
                <p>を<b>共分散</b>という（積が可積分であることは下の Theorem 3.3-1 で示す）。<InlineMath math="\mathrm{Var}(X), \mathrm{Var}(Y) > 0" /> のとき</p>
                <BlockMath math="\rho(X, Y) = \frac{\mathrm{Cov}(X, Y)}{\sigma(X)\sigma(Y)}" />
                <p>を<b>相関係数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (定義の整合性と簡単な計算)">
                <p>(1) <InlineMath math="(X, Y)" /> が結合密度 <InlineMath math="f" /> をもつとき、<InlineMath math="(X, Y)" /> の関数についても Theorem 3.1-1 と同じ議論で <InlineMath math="E[g(X, Y)] = \iint g f\,dx\,dy" /> が成り立つ。よって上の定義は Definition 2.5-3 と一致する。</p>
                <p>(2) <InlineMath math="Y = -X" /> なら <InlineMath math="Y - E[Y] = -(X - E[X])" /> なので <InlineMath math="\mathrm{Cov}(X, -X) = -\mathrm{Var}(X)" /> であり、<InlineMath math="\rho(X, -X) = -1" /> である。<InlineMath math="Y = X" /> なら <InlineMath math="\mathrm{Cov}(X, X) = \mathrm{Var}(X)" />、<InlineMath math="\rho = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                共分散は、内積と同じ双線形の性質をもちます。これを使うと和の分散が計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (共分散の性質と和の分散)">
                <p><InlineMath math="X, Y, Z, X_1, \ldots, X_n \in L^2" />、<InlineMath math="a, b \in \mathbb{R}" /> とする。</p>
                <p>(1) <InlineMath math="\mathrm{Cov}(X, Y) = E[XY] - E[X]E[Y] = \mathrm{Cov}(Y, X)" />。</p>
                <p>(2) <InlineMath math="\mathrm{Cov}(aX + bY, Z) = a\,\mathrm{Cov}(X, Z) + b\,\mathrm{Cov}(Y, Z)" />。</p>
                <p>(3) 和の分散は次の式で与えられる。</p>
                <BlockMath math="\begin{aligned} \mathrm{Var}\Big(\sum_{i=1}^n X_i\Big) &= \sum_{i=1}^n \mathrm{Var}(X_i) \\ &\quad + 2\sum_{i < j}\mathrm{Cov}(X_i, X_j) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="m_X = E[X]" />、<InlineMath math="m_Y = E[Y]" /> とおき、<InlineMath math="(X - m_X)(Y - m_Y) = XY - m_YX - m_XY + m_Xm_Y" /> の期待値をとる（<InlineMath math="XY" /> の可積分性は Theorem 3.3-1 による）と <InlineMath math="E[XY] - m_Xm_Y" /> となる。対称性は定義から明らかである。</p>
                <p>(2) (1) の表示と期待値の線形性から従う。</p>
                <p>(3) <InlineMath math="\displaystyle S = \sum_i X_i" /> とすると <InlineMath math="\mathrm{Var}(S) = \mathrm{Cov}(S, S)" /> であり、(2) と対称性で展開すると <InlineMath math="\displaystyle \sum_{i,j}\mathrm{Cov}(X_i, X_j)" /> となる。対角項が分散で、<InlineMath math="i \ne j" /> の項は <InlineMath math="i < j" /> の項の 2 倍にまとめられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 3.2-1 (2) では、不動点の個数の平均が 1 であることを見ました。和の分散の公式を使えば、分散も計算できます。
            </p>

            <ContentBox type="example" title="Example 3.3-4 (ランダムな置換の不動点の個数の分散)">
                <p><InlineMath math="\displaystyle N = \sum_{i=1}^n 1_{A_i}" />（<InlineMath math="n \ge 2" />）とする。<InlineMath math="P(A_i) = 1/n" /> なので <InlineMath math="\mathrm{Var}(1_{A_i}) = \frac{1}{n}(1 - \frac{1}{n})" />（Example 3.3-1）である。<InlineMath math="i \ne j" /> なら、<InlineMath math="i, j" /> をともに固定する置換は <InlineMath math="(n-2)!" /> 個なので <InlineMath math="P(A_i \cap A_j) = 1/(n(n-1))" /> であり</p>
                <BlockMath math="\mathrm{Cov}(1_{A_i}, 1_{A_j}) = \frac{1}{n(n-1)} - \frac{1}{n^2} = \frac{1}{n^2(n-1)}" />
                <p>となる。Proposition 3.3-2 (3) より</p>
                <BlockMath math="\begin{aligned} \mathrm{Var}(N) &= n \cdot \frac{n - 1}{n^2} + n(n-1) \cdot \frac{1}{n^2(n-1)} \\ &= \frac{n - 1}{n} + \frac{1}{n} = 1 \end{aligned}" />
                <p>である。平均も分散も 1 であり、これは平均 1 のポアソン分布と同じである。実際、<InlineMath math="N" /> の分布は <InlineMath math="n \to \infty" /> で <InlineMath math="\mathrm{Po}(1)" /> に近づく。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシー＝シュワルツの不等式</h2>

            <p className="leading-relaxed">
                ベクトルの内積について <InlineMath math="|\langle u, v\rangle| \le \|u\|\|v\|" /> が成り立つのと同様に、期待値についても次の不等式が成り立ちます。とくに、2 乗可積分な確率変数の積が可積分であることがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (コーシー＝シュワルツの不等式)">
                <p><InlineMath math="X, Y \in L^2" /> なら <InlineMath math="XY" /> は可積分で</p>
                <BlockMath math="\big(E[|XY|]\big)^2 \le E[X^2]\,E[Y^2]" />
                <p>が成り立つ。等号が成り立つのは、全部が 0 ではない定数 <InlineMath math="\alpha, \beta" /> で <InlineMath math="\alpha|X| = \beta|Y|" /> a.s. となるときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可積分性：<InlineMath math="(|X| - |Y|)^2 \ge 0" /> より <InlineMath math="|XY| \le (X^2 + Y^2)/2" /> なので <InlineMath math="E[|XY|] < \infty" /> である。</p>
                <p>不等式：<InlineMath math="E[Y^2] = 0" /> なら Theorem 3.2-1 (4) より <InlineMath math="Y = 0" /> a.s. で、両辺は 0 である（このとき <InlineMath math="\alpha = 0" />、<InlineMath math="\beta = 1" /> で等号条件も成り立つ）。<InlineMath math="E[Y^2] > 0" /> とする。実数 <InlineMath math="t" /> について</p>
                <BlockMath math="\begin{aligned} 0 &\le E\big[(|X| - t|Y|)^2\big] \\ &= E[X^2] - 2tE[|XY|] + t^2E[Y^2] \end{aligned}" />
                <p>である。右辺は <InlineMath math="t" /> の 2 次式で常に 0 以上なので、判別式は 0 以下、すなわち <InlineMath math="(E|XY|)^2 - E[X^2]E[Y^2] \le 0" /> である。</p>
                <p>等号条件：等号が成り立てば判別式が 0 なので、<InlineMath math="t_0 = E|XY|/E[Y^2]" /> で右辺が 0、すなわち <InlineMath math="E[(|X| - t_0|Y|)^2] = 0" /> となり、Theorem 3.2-1 (4) より <InlineMath math="|X| = t_0|Y|" /> a.s. である。逆に <InlineMath math="\alpha|X| = \beta|Y|" /> a.s. なら、直接代入して等号を確かめられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この不等式を中心化した確率変数に使うと、相関係数の範囲がわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (相関係数の範囲)">
                <p><InlineMath math="X, Y \in L^2" /> の分散が正なら <InlineMath math="|\rho(X, Y)| \le 1" /> である。さらに <InlineMath math="\rho(X, Y) = 1" />（または <InlineMath math="-1" />）となるのは、ある <InlineMath math="a > 0" />（または <InlineMath math="a < 0" />）と <InlineMath math="b" /> で <InlineMath math="Y = aX + b" /> a.s. となるときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U = (X - E[X])/\sigma(X)" />、<InlineMath math="V = (Y - E[Y])/\sigma(Y)" /> とおくと、<InlineMath math="E[U^2] = E[V^2] = 1" />、<InlineMath math="\rho = E[UV]" /> である。Theorem 3.3-1 と Theorem 3.2-1 (3) より <InlineMath math="|\rho| \le E|UV| \le 1" /> である。</p>
                <p><InlineMath math="\rho = 1" /> とすると <InlineMath math="E[(U - V)^2] = 1 - 2\rho + 1 = 0" /> なので、Theorem 3.2-1 (4) より <InlineMath math="U = V" /> a.s. である。これを書き直すと <InlineMath math="Y = E[Y] + \frac{\sigma(Y)}{\sigma(X)}(X - E[X])" /> となり、<InlineMath math="a = \sigma(Y)/\sigma(X) > 0" /> である。<InlineMath math="\rho = -1" /> なら <InlineMath math="E[(U + V)^2] = 0" /> から同様に <InlineMath math="a < 0" /> を得る。逆に <InlineMath math="Y = aX + b" /> なら <InlineMath math="\mathrm{Cov}(X, Y) = a\mathrm{Var}(X)" />、<InlineMath math="\sigma(Y) = |a|\sigma(X)" /> なので <InlineMath math="\rho = a/|a| = \pm 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                相関係数が両極端になる例と、強い関係があるのに 0 になる例を比べます。
            </p>

            <ContentBox type="example" title="Example 3.3-5 (相関係数が 1 の例と 0 の例)">
                <p>(1) <InlineMath math="Y = 2X + 1" />（<InlineMath math="\mathrm{Var}(X) > 0" />）なら、Corollary 3.3-1 の証明の最後の計算より <InlineMath math="\rho(X, Y) = 1" /> である。</p>
                <p>(2) <InlineMath math="\theta \sim U(0, 2\pi)" /> とし、<InlineMath math="X = \cos\theta" />、<InlineMath math="Y = \sin\theta" /> とする。</p>
                <BlockMath math="\begin{aligned} E[X] &= \frac{1}{2\pi}\int_0^{2\pi}\cos t\,dt = 0, \\ E[XY] &= \frac{1}{2\pi}\int_0^{2\pi}\frac{\sin 2t}{2}\,dt = 0 \end{aligned}" />
                <p>であり、同様に <InlineMath math="E[Y] = 0" /> なので <InlineMath math="\mathrm{Cov}(X, Y) = 0" />、<InlineMath math="\rho = 0" /> である。しかし <InlineMath math="X^2 + Y^2 = 1" /> であり、<InlineMath math="X" /> の値がわかれば <InlineMath math="Y" /> は 2 通りに決まる。相関係数は線形でない関係をとらえられない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                コーシー＝シュワルツの不等式の背景には、<InlineMath math="L^2" /> の内積構造があります。
            </p>

            <ContentBox type="remark" title={<span>ヒルベルト空間としての <InlineMath math="L^2" /></span>}>
                <p><InlineMath math="\langle X, Y\rangle = E[XY]" /> とおくと、これは <InlineMath math="L^2" /> 上の内積になり（a.s. で等しい確率変数を同一視する）、<InlineMath math="L^2" /> は完備な内積空間、すなわちヒルベルト空間になります（3-3 測度論 の Theorem 4.6-1）。この見方では、標準偏差はノルム <InlineMath math="\|X - E[X]\|" />、相関係数は中心化したベクトルのなす角の余弦です。§5.3 では、条件付き期待値を <InlineMath math="L^2" /> の部分空間への直交射影として捉えます。ヒルベルト空間の一般論は関数解析で学びます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「分散・標準偏差・共分散」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「モーメントとモーメント母関数」を扱います。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分散 <InlineMath math="\mathrm{Var}(X) = E[X^2] - (E[X])^2" /> は 2 乗可積分な確率変数の散らばりを表し、<InlineMath math="\mathrm{Var}(aX + b) = a^2\mathrm{Var}(X)" /> である。</li>
                    <li>共分散は双線形で、和の分散は分散の和と共分散の 2 倍の和である。</li>
                    <li>コーシー＝シュワルツの不等式 <InlineMath math="(E|XY|)^2 \le E[X^2]E[Y^2]" /> から <InlineMath math="|\rho| \le 1" /> が従い、<InlineMath math="|\rho| = 1" /> は 1 次関数の関係と同値である。</li>
                    <li>相関係数 0 でも強い非線形な関係がありうる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
