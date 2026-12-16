import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PeriodicContinuedFractions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §8.2 で <InlineMath math="\sqrt{2} = [1; 2, 2, 2, \ldots]" />、黄金比 <InlineMath math="= [1; 1, 1, \ldots]" /> のように、部分商が周期的にくり返す例を見ました。本節では、このように周期的になる無理数がちょうど2次方程式の解（二次無理数）であることを証明します。周期的なら二次無理数というオイラーの定理と、その逆であるラグランジュの定理が主題です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次無理数と共役</h2>

            <p>
                <InlineMath math="\sqrt{2}" /> は <InlineMath math="x^2 = 2" />、黄金比は <InlineMath math="x^2 = x + 1" /> の解です。整数係数の2次方程式の解になる無理数に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 8.4-1 (二次無理数)">
                <p>整数 <InlineMath math="a, b, c" />（<InlineMath math="a \neq 0" />）を係数とする2次方程式 <InlineMath math="ax^2 + bx + c = 0" /> の解となる実数の無理数を<b>二次無理数（quadratic irrational）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (二次無理数の例)">
                <p>(1) <InlineMath math="\sqrt{2}" /> は <InlineMath math="x^2 - 2 = 0" /> の解であり、無理数なので二次無理数である。</p>
                <p className="mt-2">(2) 黄金比 <InlineMath math="(1 + \sqrt{5})/2" /> は <InlineMath math="x^2 - x - 1 = 0" /> の解である。</p>
                <p className="mt-2">(3) <InlineMath math="(3 + \sqrt{7})/2" /> は、<InlineMath math="2x - 3 = \sqrt{7}" /> の両辺を2乗して整理した <InlineMath math="4x^2 - 12x + 2 = 0" />、すなわち <InlineMath math="2x^2 - 6x + 1 = 0" /> の解である。</p>
                <p className="mt-2">(4) <InlineMath math="\sqrt{4} = 2" /> は <InlineMath math="x^2 - 4 = 0" /> の解だが、有理数なので二次無理数ではない。</p>

            </ContentBox>

            <p>
                二次無理数を扱うには、平方根を含む形 <InlineMath math="\alpha + \beta\sqrt{d}" /> で表すのが便利です。そのために、まず <InlineMath math="\sqrt{d}" /> が無理数になる条件を確かめます。
            </p>

            <ContentBox type="lemma" title="Lemma 8.4-1 (二次無理数の表示)">
                <p>次が成り立つ。</p>
                <p className="mt-2">(1) 正の整数 <InlineMath math="d" /> が平方数でなければ、<InlineMath math="\sqrt{d}" /> は無理数である。</p>
                <p className="mt-2">(2) 実数 <InlineMath math="x" /> が二次無理数であるための必要十分条件は、有理数 <InlineMath math="\alpha" />、<InlineMath math="\beta \neq 0" /> と平方数でない正の整数 <InlineMath math="d" /> を用いて <InlineMath math="x = \alpha + \beta\sqrt{d}" /> と書けることである。</p>
                <p className="mt-2">(3) <InlineMath math="d" /> を固定すると、<InlineMath math="\alpha + \beta\sqrt{d}" />（<InlineMath math="\alpha, \beta" /> は有理数）の表示は一意である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\sqrt{d} = m/n" />（<InlineMath math="m, n" /> は正の整数、<InlineMath math="\gcd(m, n) = 1" />）と仮定すると <InlineMath math="dn^2 = m^2" /> である。<InlineMath math="n \geq 2" /> なら <InlineMath math="n" /> の素因数 <InlineMath math="p" /> は <InlineMath math="m^2" /> を割り切るので、Theorem 3.1-1 より <InlineMath math="p \mid m" /> となり <InlineMath math="\gcd(m, n) = 1" /> に反する。よって <InlineMath math="n = 1" />、<InlineMath math="d = m^2" /> となり、<InlineMath math="d" /> が平方数でないことに反する。</p>
                <p className="mt-2">(2) <InlineMath math="x" /> が <InlineMath math="ax^2 + bx + c = 0" />（<InlineMath math="a \neq 0" />）の実数解なら、<InlineMath math="D = b^2 - 4ac \geq 0" /> で <InlineMath math="x = (-b \pm \sqrt{D})/(2a)" /> である。<InlineMath math="D" /> が平方数なら <InlineMath math="x" /> は有理数になるので、<InlineMath math="x" /> が無理数であることから <InlineMath math="D" /> は平方数でない正の整数であり、<InlineMath math="x = -b/(2a) \pm (1/(2a))\sqrt{D}" /> は主張の形である。</p>
                <p className="mt-2">逆に <InlineMath math="x = \alpha + \beta\sqrt{d}" /> なら <InlineMath math="(x - \alpha)^2 = \beta^2 d" /> であり、<InlineMath math="\alpha, \beta^2 d" /> の分母の最小公倍数を掛ければ整数係数の2次方程式になる。<InlineMath math="\beta \neq 0" /> と (1) より <InlineMath math="x" /> は無理数である。</p>
                <p className="mt-2">(3) <InlineMath math="\alpha + \beta\sqrt{d} = \gamma + \delta\sqrt{d}" /> で <InlineMath math="\beta \neq \delta" /> なら <InlineMath math="\sqrt{d} = (\alpha - \gamma)/(\delta - \beta)" /> は有理数となり、(1) に反する。よって <InlineMath math="\beta = \delta" />、<InlineMath math="\alpha = \gamma" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                表示が一意なので、<InlineMath math="\sqrt{d}" /> の符号を反転させる操作が矛盾なく定義できます。
            </p>

            <ContentBox type="definition" title={<span>Definition 8.4-2 (<InlineMath math="\mathbb{Q}(\sqrt{d})" /> と共役)</span>}>
                <p>平方数でない正の整数 <InlineMath math="d" /> に対し、集合</p>
                <BlockMath math="\mathbb{Q}(\sqrt{d}) = \{\alpha + \beta\sqrt{d} \mid \alpha, \beta \in \mathbb{Q}\}" />
                <p className="mt-2">を考える。<InlineMath math="x = \alpha + \beta\sqrt{d} \in \mathbb{Q}(\sqrt{d})" /> に対し、<InlineMath math="x' = \alpha - \beta\sqrt{d}" /> を <InlineMath math="x" /> の<b>共役（conjugate）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 8.4-2 (黄金比の共役)">
                <p>黄金比 <InlineMath math="x = (1 + \sqrt{5})/2" /> の共役は <InlineMath math="x' = (1 - \sqrt{5})/2 = -0.618\ldots" /> である。</p>
                <BlockMath math="x + x' = 1, \quad xx' = \frac{1 - 5}{4} = -1" />
                <p className="mt-2">なので、解と係数の関係より <InlineMath math="x" /> と <InlineMath math="x'" /> は <InlineMath math="X^2 - X - 1 = 0" /> の二つの解である。二次無理数の共役は、同じ2次方程式のもう一つの解になっている。</p>

            </ContentBox>

            <p>
                <InlineMath math="\mathbb{Q}(\sqrt{d})" /> は四則演算で閉じており、共役をとる操作はその演算と両立します。これが以後の議論の道具になります。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 8.4-2 (<InlineMath math="\mathbb{Q}(\sqrt{d})" /> の演算と共役)</span>}>
                <p><InlineMath math="d" /> を平方数でない正の整数とし、<InlineMath math="x, y \in \mathbb{Q}(\sqrt{d})" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="x \pm y" />、<InlineMath math="xy" />、および <InlineMath math="y \neq 0" /> のとき <InlineMath math="x/y" /> は <InlineMath math="\mathbb{Q}(\sqrt{d})" /> に属する。</p>
                <p className="mt-2">(2) <InlineMath math="(x + y)' = x' + y'" />、<InlineMath math="(xy)' = x'y'" /> であり、<InlineMath math="y \neq 0" /> なら <InlineMath math="y' \neq 0" /> で <InlineMath math="(x/y)' = x'/y'" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="y" /> が <InlineMath math="\mathbb{Q}(\sqrt{d})" /> に属する二次無理数で、<InlineMath math="r, s, t, u" /> が <InlineMath math="ru - st \neq 0" /> をみたす整数ならば、<InlineMath math="(ry + s)/(ty + u)" /> も <InlineMath math="\mathbb{Q}(\sqrt{d})" /> に属する二次無理数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = a + b\sqrt{d}" />、<InlineMath math="y = c + e\sqrt{d}" />（<InlineMath math="a, b, c, e \in \mathbb{Q}" />）とする。</p>
                <p className="mt-2">(1)、(2) 和と差は明らかである。積は</p>
                <BlockMath math="xy = (ac + bed) + (ae + bc)\sqrt{d}" />
                <p className="mt-2">であり、<InlineMath math="x'y' = (a - b\sqrt{d})(c - e\sqrt{d}) = (ac + bed) - (ae + bc)\sqrt{d} = (xy)'" /> である。<InlineMath math="y \neq 0" /> なら、(3) の一意性（Lemma 8.4-1）より <InlineMath math="y' = c - e\sqrt{d} \neq 0" /> であり、<InlineMath math="yy' = c^2 - e^2 d" /> は <InlineMath math="0" /> でない有理数である。よって</p>
                <BlockMath math="\frac{x}{y} = \frac{xy'}{yy'} \in \mathbb{Q}(\sqrt{d})" />
                <p className="mt-2">である。<InlineMath math="(x/y) \cdot y = x" /> の両辺の共役をとると、積についての結果から <InlineMath math="(x/y)' y' = x'" /> なので <InlineMath math="(x/y)' = x'/y'" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="ty + u = 0" /> なら、<InlineMath math="t \neq 0" /> のとき <InlineMath math="y = -u/t" /> が有理数になり、<InlineMath math="t = 0" /> のとき <InlineMath math="u = 0" /> で <InlineMath math="ru - st = 0" /> となるので、どちらも矛盾する。よって <InlineMath math="ty + u \neq 0" /> であり、(1) より <InlineMath math="z = (ry + s)/(ty + u) \in \mathbb{Q}(\sqrt{d})" /> である。<InlineMath math="z" /> が有理数だと仮定すると、<InlineMath math="z(ty + u) = ry + s" /> より <InlineMath math="(zt - r)y = s - zu" /> である。<InlineMath math="zt - r \neq 0" /> なら <InlineMath math="y" /> が有理数になり矛盾する。<InlineMath math="zt = r" /> なら <InlineMath math="s = zu" /> であり、<InlineMath math="ru - st = ztu - zut = 0" /> となって矛盾する。よって <InlineMath math="z" /> は無理数であり、Lemma 8.4-1 (2) より二次無理数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周期連分数とオイラーの定理</h2>

            <p>
                部分商がくり返す連分数に名前と記号を与えます。
            </p>

            <ContentBox type="definition" title="Definition 8.4-3 (周期連分数)">
                <p>無限単純連分数 <InlineMath math="[a_0; a_1, a_2, \ldots]" /> について、ある <InlineMath math="k \geq 0" /> と <InlineMath math="l \geq 1" /> が存在して、<InlineMath math="n \geq k" /> のすべてで</p>
                <BlockMath math="a_{n+l} = a_n" />
                <p>が成り立つとき、<b>周期連分数（periodic continued fraction）</b>といい</p>
                <BlockMath math="[a_0; a_1, \ldots, a_{k-1}, \overline{a_k, \ldots, a_{k+l-1}}]" />
                <p className="mt-2">と書く。このような <InlineMath math="l" /> のうち最小のものを<b>周期</b>という。<InlineMath math="k = 0" /> にとれるとき、すなわち最初から周期的なとき、<b>純周期（purely periodic）</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 8.4-3 (周期連分数の例)">
                <p>(1) Example 8.2-1 より <InlineMath math="\sqrt{2} = [1; \overline{2}]" /> であり、周期は <InlineMath math="1" /> である。</p>
                <p className="mt-2">(2) Example 8.2-4 より黄金比 <InlineMath math="= [\overline{1}]" /> であり、純周期である。</p>
                <p className="mt-2">(3) <InlineMath math="\sqrt{3} = 1.732\ldots" /> を展開すると、<InlineMath math="a_0 = 1" />、</p>
                <BlockMath math="\begin{aligned} x_1 &= \frac{1}{\sqrt{3} - 1} = \frac{\sqrt{3} + 1}{2} = 1.366\ldots, \\ a_1 &= 1, \\ x_2 &= \frac{1}{\frac{\sqrt{3} + 1}{2} - 1} = \frac{2}{\sqrt{3} - 1} \\ &= \sqrt{3} + 1, \\ a_2 &= 2 \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="x_3 = 1/(\sqrt{3} - 1) = x_1" /> となる。よって <InlineMath math="\sqrt{3} = [1; \overline{1, 2}]" /> であり、周期は <InlineMath math="2" /> である。</p>

            </ContentBox>

            <p>
                例の数はどれも二次無理数でした。周期連分数はいつも二次無理数を表します。
            </p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (オイラーの定理)">
                <p>周期連分数の値は二次無理数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = [a_0; \ldots, a_{k-1}, \overline{b_0, \ldots, b_{l-1}}]" /> とし、純周期部分を <InlineMath math="y = [\overline{b_0, \ldots, b_{l-1}}]" /> とおく。Theorem 8.2-2 の証明で見たように、無限連分数の末尾の値 <InlineMath math="\alpha_j" /> は <InlineMath math="\alpha_j = a_j + 1/\alpha_{j+1}" /> をみたすので、<InlineMath math="y = [b_0; \ldots, b_{l-1}, y]" /> であり、<InlineMath math="y > 1" /> は無理数である（Theorem 8.2-2）。</p>
                <p className="mt-2"><InlineMath math="[b_0; \ldots, b_{l-1}]" /> の近似分数の分子・分母を <InlineMath math="p'_j, q'_j" /> とすると、Theorem 8.1-2 より</p>
                <BlockMath math="y = \frac{y p'_{l-1} + p'_{l-2}}{y q'_{l-1} + q'_{l-2}}" />
                <p className="mt-2">であり、分母を払うと <InlineMath math="q'_{l-1} y^2 + (q'_{l-2} - p'_{l-1}) y - p'_{l-2} = 0" /> である。<InlineMath math="q'_{l-1} \geq 1" /> なのでこれは整数係数の2次方程式であり、<InlineMath math="y" /> は二次無理数である。</p>
                <p className="mt-2"><InlineMath math="k = 0" /> なら <InlineMath math="x = y" /> で証明は終わる。<InlineMath math="k \geq 1" /> なら、<InlineMath math="[a_0; \ldots, a_{k-1}]" /> の近似分数の分子・分母を <InlineMath math="p_j, q_j" /> とすると、Theorem 8.1-2 より</p>
                <BlockMath math="x = [a_0; \ldots, a_{k-1}, y] = \frac{y p_{k-1} + p_{k-2}}{y q_{k-1} + q_{k-2}}" />
                <p className="mt-2">である。Theorem 8.1-3 より <InlineMath math="p_{k-1} q_{k-2} - p_{k-2} q_{k-1} = \pm 1 \neq 0" /> なので、Lemma 8.4-2 (3) より <InlineMath math="x" /> は二次無理数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明の方法で、周期連分数の値を求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 8.4-4 (<InlineMath math="[\overline{1, 2}]" /> の値)</span>}>
                <p><InlineMath math="x = [\overline{1, 2}]" /> とすると <InlineMath math="x = [1; 2, x]" /> なので</p>
                <BlockMath math="x = 1 + \cfrac{1}{2 + \cfrac{1}{x}} = 1 + \frac{x}{2x + 1}" />
                <p className="mt-2">である。分母を払うと <InlineMath math="x(2x + 1) = 2x + 1 + x" />、すなわち <InlineMath math="2x^2 - 2x - 1 = 0" /> であり、<InlineMath math="x > 1" /> より</p>
                <BlockMath math="x = \frac{1 + \sqrt{3}}{2}" />
                <p className="mt-2">である。これは Example 8.4-3 (3) の完全商 <InlineMath math="x_1" /> に一致し、<InlineMath math="\sqrt{3} = [1; \overline{1, 2}] = 1 + 1/x" /> とも整合する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラグランジュの定理</h2>

            <p>
                オイラーの定理の逆、すなわち二次無理数の連分数展開が必ず周期的になることは、より深い事実です。鍵は、完全商を <InlineMath math="(P + \sqrt{d})/Q" /> という整数で書ける形に保ち、<InlineMath math="P" /> と <InlineMath math="Q" /> が有限個の値しかとれないことを示すことです。
            </p>

            <ContentBox type="theorem" title="Theorem 8.4-2 (ラグランジュの定理)">
                <p>二次無理数の連分数展開は周期的である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>第1段：<InlineMath math="x" /> の標準的な表示。</b>Lemma 8.4-1 より <InlineMath math="x = (a + b\sqrt{d_1})/c" />（<InlineMath math="a, b, c" /> は整数、<InlineMath math="b, c \neq 0" />、<InlineMath math="d_1" /> は平方数でない正の整数）と書ける。<InlineMath math="b > 0" /> なら <InlineMath math="b\sqrt{d_1} = \sqrt{b^2 d_1}" />、<InlineMath math="b < 0" /> なら分子と分母の符号を変えることで、<InlineMath math="x = (P + \sqrt{D})/Q" />（<InlineMath math="P, Q" /> は整数、<InlineMath math="Q \neq 0" />、<InlineMath math="D" /> は平方数でない正の整数）と書ける。さらに分子と分母に <InlineMath math="|Q|" /> を掛けて</p>
                <BlockMath math="\begin{aligned} x &= \frac{P_0 + \sqrt{d}}{Q_0}, \quad P_0 = P|Q|, \quad Q_0 = Q|Q|, \\ d &= DQ^2 \end{aligned}" />
                <p className="mt-2">とすると、<InlineMath math="d - P_0^2 = Q^2(D - P^2)" /> は <InlineMath math="Q_0" /> で割り切れる。よって、整数 <InlineMath math="P_0" />、<InlineMath math="Q_0 \neq 0" /> と平方数でない正の整数 <InlineMath math="d" /> により、<InlineMath math="Q_0 \mid d - P_0^2" /> をみたす表示 <InlineMath math="x = (P_0 + \sqrt{d})/Q_0" /> が得られる。</p>
                <p className="mt-2"><b>第2段：完全商の表示。</b>連分数展開の部分商を <InlineMath math="a_k" /> とし、整数 <InlineMath math="P_k" />、<InlineMath math="Q_k" /> を</p>
                <BlockMath math="P_{k+1} = a_k Q_k - P_k, \quad Q_{k+1} = \frac{d - P_{k+1}^2}{Q_k}" />
                <p className="mt-2">で定める。<InlineMath math="k" /> についての帰納法で、<InlineMath math="Q_k" /> が <InlineMath math="0" /> でない整数で <InlineMath math="Q_k \mid d - P_k^2" /> をみたし、完全商が <InlineMath math="x_k = (P_k + \sqrt{d})/Q_k" /> であることを示す。<InlineMath math="k = 0" /> では第1段のとおりである。<InlineMath math="k" /> で成り立つとすると</p>
                <BlockMath math="x_k - a_k = \frac{P_k - a_k Q_k + \sqrt{d}}{Q_k} = \frac{\sqrt{d} - P_{k+1}}{Q_k}" />
                <p className="mt-2">なので</p>
                <BlockMath math="\begin{aligned} x_{k+1} &= \frac{Q_k}{\sqrt{d} - P_{k+1}} = \frac{Q_k(\sqrt{d} + P_{k+1})}{d - P_{k+1}^2} \\ &= \frac{P_{k+1} + \sqrt{d}}{Q_{k+1}} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="d - P_{k+1}^2 = d - (a_k Q_k - P_k)^2 \equiv d - P_k^2 \equiv 0 \pmod{Q_k}" /> なので <InlineMath math="Q_{k+1}" /> は整数であり、<InlineMath math="d" /> は平方数でないので <InlineMath math="Q_{k+1} \neq 0" /> である。また <InlineMath math="Q_k Q_{k+1} = d - P_{k+1}^2" /> より <InlineMath math="Q_{k+1} \mid d - P_{k+1}^2" /> である。</p>
                <p className="mt-2"><b>第3段：共役が十分先で負になること。</b><InlineMath math="x = (x_k p_{k-1} + p_{k-2})/(x_k q_{k-1} + q_{k-2})" />（<InlineMath math="k \geq 1" />、Proposition 8.2-1 と Theorem 8.1-2）の分母を払った式 <InlineMath math="x(x_k q_{k-1} + q_{k-2}) = x_k p_{k-1} + p_{k-2}" /> の両辺の共役をとると、Lemma 8.4-2 (2) より <InlineMath math="x'(x'_k q_{k-1} + q_{k-2}) = x'_k p_{k-1} + p_{k-2}" /> である。<InlineMath math="x'" /> は無理数なので <InlineMath math="x' q_{k-1} - p_{k-1} \neq 0" /> であり、<InlineMath math="x'_k" /> について解くと</p>
                <BlockMath math="x'_k = -\frac{q_{k-2}}{q_{k-1}} \cdot \frac{x' - p_{k-2}/q_{k-2}}{x' - p_{k-1}/q_{k-1}}" />
                <p className="mt-2">である（<InlineMath math="k \geq 2" />）。<InlineMath math="k \to \infty" /> で <InlineMath math="p_k/q_k \to x" />（Theorem 8.2-1）であり、<InlineMath math="x - x' = 2\beta\sqrt{d} \neq 0" /> なので、右辺の二つ目の分数は <InlineMath math="1" /> に収束する。よって十分大きな <InlineMath math="k" /> ではこの分数は正であり、<InlineMath math="q_{k-2}, q_{k-1} > 0" /> なので <InlineMath math="x'_k < 0" /> である。</p>
                <p className="mt-2"><b>第4段：有限性と周期性。</b>ある <InlineMath math="K" /> 以上のすべての <InlineMath math="k" /> で <InlineMath math="x'_k < 0" /> とする。<InlineMath math="k \geq K" />（<InlineMath math="K \geq 1" /> としてよい）では <InlineMath math="x_k > 1 > 0 > x'_k" /> なので</p>
                <BlockMath math="x_k - x'_k = \frac{2\sqrt{d}}{Q_k} > 0" />
                <p className="mt-2">より <InlineMath math="Q_k > 0" /> である。すると <InlineMath math="k \geq K" /> で <InlineMath math="Q_k Q_{k+1} = d - P_{k+1}^2 > 0" /> なので <InlineMath math="P_{k+1}^2 < d" />、また <InlineMath math="Q_k \leq Q_k Q_{k+1} \leq d" /> である。したがって <InlineMath math="k \geq K + 1" /> では <InlineMath math="|P_k| < \sqrt{d}" />、<InlineMath math="1 \leq Q_k \leq d" /> であり、組 <InlineMath math="(P_k, Q_k)" /> は有限個の値しかとらない。鳩の巣原理により、ある <InlineMath math="i < j" /> で <InlineMath math="(P_i, Q_i) = (P_j, Q_j)" />、すなわち <InlineMath math="x_i = x_j" /> となる。完全商は直前の完全商だけで決まるので、以後 <InlineMath math="x_{i+n} = x_{j+n}" />、<InlineMath math="a_{i+n} = a_{j+n}" /> がすべての <InlineMath math="n \geq 0" /> で成り立つ。よって展開は周期 <InlineMath math="j - i" /> の周期連分数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明の第2段の漸化式は、二次無理数の連分数展開を整数の計算だけで行う方法を与えています。<InlineMath math="\sqrt{7}" /> に適用してみます。
            </p>

            <ContentBox type="example" title={<span>Example 8.4-5 (<InlineMath math="\sqrt{7}" /> の展開)</span>}>
                <p><InlineMath math="x = \sqrt{7}" /> は <InlineMath math="P_0 = 0" />、<InlineMath math="Q_0 = 1" />、<InlineMath math="d = 7" /> で表される（<InlineMath math="Q_0 \mid 7" />）。<InlineMath math="2 < \sqrt{7} < 3" /> に注意して計算すると次のようになる。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="k = 0" />：<InlineMath math="x_0 = \sqrt{7}" />、<InlineMath math="a_0 = 2" />。<InlineMath math="P_1 = 2 \cdot 1 - 0 = 2" />、<InlineMath math="Q_1 = (7 - 4)/1 = 3" /></li>
                    <li><InlineMath math="k = 1" />：<InlineMath math="x_1 = (2 + \sqrt{7})/3 = 1.54\ldots" />、<InlineMath math="a_1 = 1" />。<InlineMath math="P_2 = 1 \cdot 3 - 2 = 1" />、<InlineMath math="Q_2 = (7 - 1)/3 = 2" /></li>
                    <li><InlineMath math="k = 2" />：<InlineMath math="x_2 = (1 + \sqrt{7})/2 = 1.82\ldots" />、<InlineMath math="a_2 = 1" />。<InlineMath math="P_3 = 1 \cdot 2 - 1 = 1" />、<InlineMath math="Q_3 = (7 - 1)/2 = 3" /></li>
                    <li><InlineMath math="k = 3" />：<InlineMath math="x_3 = (1 + \sqrt{7})/3 = 1.21\ldots" />、<InlineMath math="a_3 = 1" />。<InlineMath math="P_4 = 1 \cdot 3 - 1 = 2" />、<InlineMath math="Q_4 = (7 - 4)/3 = 1" /></li>
                    <li><InlineMath math="k = 4" />：<InlineMath math="x_4 = 2 + \sqrt{7} = 4.64\ldots" />、<InlineMath math="a_4 = 4" />。<InlineMath math="P_5 = 4 \cdot 1 - 2 = 2" />、<InlineMath math="Q_5 = (7 - 4)/1 = 3" /></li>
                </ul>
                <p className="mt-2"><InlineMath math="(P_5, Q_5) = (P_1, Q_1)" /> なので <InlineMath math="x_5 = x_1" /> であり、以後くり返す。よって <InlineMath math="\sqrt{7} = [2; \overline{1, 1, 1, 4}]" /> である。</p>

            </ContentBox>

            <p>
                <InlineMath math="\sqrt{2}" />、<InlineMath math="\sqrt{3}" />、<InlineMath math="\sqrt{7}" /> の展開には共通の形が見られます。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="\sqrt{d}" /> の連分数の形</span>}>
                <p><InlineMath math="\sqrt{2} = [1; \overline{2}]" />、<InlineMath math="\sqrt{3} = [1; \overline{1, 2}]" />、<InlineMath math="\sqrt{7} = [2; \overline{1, 1, 1, 4}]" /> のように、平方数でない <InlineMath math="d" /> について <InlineMath math="\sqrt{d}" /> の展開は、一般に</p>
                <BlockMath math="\sqrt{d} = [a_0; \overline{a_1, a_2, \ldots, a_{l-1}, 2a_0}]" />
                <p className="mt-2">の形になり、周期の最後が <InlineMath math="2a_0" /> で、その手前の <InlineMath math="a_1, \ldots, a_{l-1}" /> は左右対称に並ぶことが知られています。これは、純周期になる二次無理数を特徴づけたガロアの定理から導かれます。また Example 8.4-5 で <InlineMath math="Q_k = 1" /> となるのは周期の区切り目 <InlineMath math="k = 4" /> だけでした。この <InlineMath math="Q_k" /> と周期の長さが、Chapter 9 でペル方程式の解を求める鍵になります。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「周期連分数と二次無理数」について見てきました。最後に、要点をまとめておきます。次の第9章では「ペル方程式」を学びます。
            </p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整数係数の2次方程式の解となる無理数を二次無理数といい、<InlineMath math="\alpha + \beta\sqrt{d}" />（<InlineMath math="\beta \neq 0" />、<InlineMath math="d" /> は平方数でない）と表せる（Lemma 8.4-1）。<InlineMath math="\alpha - \beta\sqrt{d}" /> を共役という。</li>
                    <li><InlineMath math="\mathbb{Q}(\sqrt{d})" /> は四則演算で閉じ、共役は和・積・商と両立する（Lemma 8.4-2）。</li>
                    <li>周期連分数の値は二次無理数である（オイラーの定理、Theorem 8.4-1）。</li>
                    <li>逆に、二次無理数の連分数展開は周期的である（ラグランジュの定理、Theorem 8.4-2）。完全商は <InlineMath math="(P_k + \sqrt{d})/Q_k" /> の形の整数の漸化式で計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
