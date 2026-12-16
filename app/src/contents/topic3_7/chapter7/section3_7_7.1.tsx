import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CharacteristicFunctionBasics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §3.4 のモーメント母関数 <InlineMath math="E[e^{tX}]" /> は、モーメントの計算や独立和の分布の決定に便利でしたが、コーシー分布のように裾の重い分布では原点以外で無限大になり、使えません。指数を純虚数 <InlineMath math="itX" /> に置き換えると、<InlineMath math="|e^{itX}| = 1" /> なので期待値はいつでも存在します。これが特性関数で、分布のフーリエ変換にあたります。この章では特性関数の性質を調べ、それが分布を一意に決め、分布収束を各点収束として捉えることを示します。第 8 章と第 9 章の極限定理は、この道具で証明されます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特性関数の定義</h2>

            <p className="leading-relaxed">
                特性関数は複素数値なので、まず複素数値の確率変数の期待値を、実部と虚部に分けて定めます。オイラーの公式 <InlineMath math="e^{i\theta} = \cos\theta + i\sin\theta" /> により、<InlineMath math="e^{itX}" /> の実部と虚部は有界な実数値確率変数です。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (特性関数)">
                <p>実数値確率変数 <InlineMath math="U, V" /> により <InlineMath math="Z = U + iV" /> と表される複素数値確率変数は、<InlineMath math="E|Z| < \infty" />（<InlineMath math="U, V" /> がともに可積分であることと同値）のとき可積分であるといい、<InlineMath math="E[Z] = E[U] + iE[V]" /> と定める。確率変数 <InlineMath math="X" /> に対して</p>
                <BlockMath math="\varphi_X(t) = E[e^{itX}] = E[\cos tX] + iE[\sin tX] \quad (t \in \mathbb{R})" />
                <p>を <InlineMath math="X" /> の<b>特性関数（characteristic function）</b>という。<InlineMath math="|e^{itX}| = 1" /> なので、特性関数はすべての <InlineMath math="t" /> で定義される。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (離散分布の特性関数)">
                <p><InlineMath math="q = 1 - p" /> とする。</p>
                <p>(1) <InlineMath math="X \sim \mathrm{Ber}(p)" /> なら <InlineMath math="\varphi_X(t) = q + pe^{it}" /> である。</p>
                <p>(2) <InlineMath math="X \sim \mathrm{Bin}(n, p)" /> なら、二項定理より</p>
                <BlockMath math="\varphi_X(t) = \sum_{k=0}^n \binom{n}{k}(pe^{it})^k q^{n-k} = (q + pe^{it})^n" />
                <p>である。</p>
                <p>(3) <InlineMath math="X \sim \mathrm{Po}(\lambda)" /> なら、指数関数のべき級数展開（複素数でも成り立つ）より</p>
                <BlockMath math="\varphi_X(t) = \sum_{k=0}^\infty e^{-\lambda}\frac{(\lambda e^{it})^k}{k!} = e^{\lambda(e^{it} - 1)}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (連続分布の特性関数)">
                <p>(1) <InlineMath math="X \sim U(-a, a)" />（<InlineMath math="a > 0" />）なら、<InlineMath math="t \ne 0" /> について</p>
                <BlockMath math="\begin{aligned} \varphi_X(t) &= \frac{1}{2a}\int_{-a}^a e^{itx}\,dx \\ &= \frac{e^{iat} - e^{-iat}}{2iat} = \frac{\sin at}{at} \end{aligned}" />
                <p>であり、<InlineMath math="\varphi_X(0) = 1" /> である。</p>
                <p>(2) <InlineMath math="X \sim \mathrm{Exp}(\lambda)" /> なら、<InlineMath math="c = it - \lambda" /> について <InlineMath math="(e^{cx})' = ce^{cx}" />、<InlineMath math="|e^{cx}| = e^{-\lambda x} \to 0" />（<InlineMath math="x \to \infty" />）なので</p>
                <BlockMath math="\varphi_X(t) = \int_0^\infty \lambda e^{(it - \lambda)x}\,dx = \frac{\lambda}{\lambda - it}" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                特性関数は、解析学で学ぶフーリエ変換と本質的に同じものです。
            </p>

            <ContentBox type="remark" title="フーリエ変換との関係">
                <p><InlineMath math="X" /> が密度 <InlineMath math="f" /> をもつなら <InlineMath math="\varphi_X(t) = \int e^{itx}f(x)\,dx" /> であり、これは <InlineMath math="f" /> のフーリエ変換（フーリエ解析）です。ただし、解析学では <InlineMath math="e^{-ixt}" /> を使い、<InlineMath math="2\pi" /> の因子の付け方も文献により異なるので、公式を引用するときは符号と定数に注意が必要です。モーメント母関数と違って特性関数は常に存在するので、すべての分布を同じ方法で扱えます。その代わり、複素数値関数を扱う必要があります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本性質</h2>

            <p className="leading-relaxed">
                特性関数は、どんな分布についても次の基本性質をもちます。証明では、複素数値の確率変数についての不等式 <InlineMath math="|E[Z]| \le E|Z|" /> を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (特性関数の基本性質)">
                <p>確率変数 <InlineMath math="X" /> の特性関数 <InlineMath math="\varphi = \varphi_X" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\varphi(0) = 1" />、<InlineMath math="|\varphi(t)| \le 1" />。</p>
                <p>(2) <InlineMath math="\varphi(-t) = \overline{\varphi(t)}" />。</p>
                <p>(3) <InlineMath math="\varphi" /> は <InlineMath math="\mathbb{R}" /> 上で一様連続である。</p>
                <p>(4) 実数 <InlineMath math="a, b" /> について <InlineMath math="\varphi_{aX + b}(t) = e^{ibt}\varphi_X(at)" />。</p>
                <p>(5) <InlineMath math="X" /> と <InlineMath math="-X" /> が同じ分布をもつ（分布が対称な）なら、<InlineMath math="\varphi" /> は実数値の偶関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、可積分な複素数値確率変数 <InlineMath math="Z" /> について <InlineMath math="|E[Z]| \le E|Z|" /> を示す。<InlineMath math="E[Z] = re^{i\theta}" />（<InlineMath math="r \ge 0" />）と書くと、<InlineMath math="r = E[e^{-i\theta}Z]" /> は実数なので、実部だけをとって <InlineMath math="r = E[\mathrm{Re}(e^{-i\theta}Z)] \le E|Z|" /> となる。</p>
                <p>(1) <InlineMath math="\varphi(0) = E[1] = 1" />、<InlineMath math="|\varphi(t)| \le E|e^{itX}| = 1" /> である。</p>
                <p>(2) <InlineMath math="\overline{e^{itX}} = e^{-itX}" /> で、期待値は実部と虚部ごとにとるので共役と交換する。</p>
                <p>(3) <InlineMath math="|e^{i(t+h)X} - e^{itX}| = |e^{itX}|\,|e^{ihX} - 1| = |e^{ihX} - 1|" /> なので</p>
                <BlockMath math="|\varphi(t + h) - \varphi(t)| \le E|e^{ihX} - 1|" />
                <p>である。右辺は <InlineMath math="t" /> によらず、被積分関数は 2 以下で <InlineMath math="h \to 0" /> のとき各点で 0 に収束するので、優収束定理より 0 に収束する。</p>
                <p>(4) <InlineMath math="e^{it(aX + b)} = e^{ibt}e^{i(at)X}" /> の期待値をとればよい。</p>
                <p>(5) (4) と (2) より <InlineMath math="\varphi(t) = \varphi_{-X}(t) = \varphi(-t) = \overline{\varphi(t)}" /> なので、<InlineMath math="\varphi(t)" /> は実数で、偶関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最も簡単な 2 つの分布で、これらの性質を確かめておきます。
            </p>

            <ContentBox type="example" title="Example 7.1-3 (定数と符号)">
                <p>(1) 定数 <InlineMath math="X = c" /> の特性関数は <InlineMath math="\varphi(t) = e^{ict}" /> で、<InlineMath math="|\varphi(t)| = 1" /> である。<InlineMath math="c \ne 0" /> なら実数値ではない。</p>
                <p>(2) <InlineMath math="P(X = 1) = P(X = -1) = 1/2" /> なら</p>
                <BlockMath math="\varphi(t) = \frac{e^{it} + e^{-it}}{2} = \cos t" />
                <p>である。分布が対称なので実数値の偶関数であり、Proposition 7.1-1 (5) と整合する。<InlineMath math="t = \pi" /> で <InlineMath math="\varphi(\pi) = -1" /> となり、特性関数は負の値もとりうる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規分布の特性関数</h2>

            <p className="leading-relaxed">
                中心極限定理で最も重要なのは、正規分布の特性関数です。積分を直接計算する代わりに、特性関数が満たす微分方程式を導きます。微分と積分の交換には、測度論の積分記号下の微分（3-3 測度論 の Theorem 3.6-2）を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (標準正規分布の特性関数)">
                <p><InlineMath math="Z \sim \mathcal{N}(0, 1)" /> の特性関数は</p>
                <BlockMath math="\varphi_Z(t) = e^{-t^2/2}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>標準正規密度を <InlineMath math="\phi(x) = e^{-x^2/2}/\sqrt{2\pi}" /> とする。分布は対称なので、Proposition 7.1-1 (5) より <InlineMath math="\varphi(t) = \int \cos(tx)\phi(x)\,dx" /> である。<InlineMath math="t" /> についての偏導関数は <InlineMath math="|{-x}\sin(tx)\phi(x)| \le |x|\phi(x)" /> で抑えられ、右辺は可積分なので、積分記号下で微分できて</p>
                <BlockMath math="\varphi'(t) = -\int_{-\infty}^{\infty} x\phi(x)\sin(tx)\,dx" />
                <p>となる。<InlineMath math="\phi'(x) = -x\phi(x)" /> を使って部分積分すると、境界項は <InlineMath math="\phi(x) \to 0" />（<InlineMath math="|x| \to \infty" />）より消えて</p>
                <BlockMath math="\begin{aligned} \varphi'(t) &= \int_{-\infty}^{\infty} \phi'(x)\sin(tx)\,dx \\ &= -t\int_{-\infty}^{\infty} \phi(x)\cos(tx)\,dx = -t\varphi(t) \end{aligned}" />
                <p>となる。よって <InlineMath math="(\varphi(t)e^{t^2/2})' = (\varphi'(t) + t\varphi(t))e^{t^2/2} = 0" /> であり、<InlineMath math="\varphi(t)e^{t^2/2}" /> は定数 <InlineMath math="\varphi(0) = 1" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                一般の正規分布は標準正規分布の 1 次変換なので、Proposition 7.1-1 (4) からすぐに特性関数がわかります。
            </p>

            <ContentBox type="example" title={<span>Example 7.1-4 (<InlineMath math="\mathcal{N}(\mu, \sigma^2)" /> の特性関数)</span>}>
                <p><InlineMath math="X \sim \mathcal{N}(\mu, \sigma^2)" /> は <InlineMath math="X = \mu + \sigma Z" />（<InlineMath math="Z \sim \mathcal{N}(0, 1)" />）と表せるので（Proposition 2.4-2）、Proposition 7.1-1 (4) と Proposition 7.1-2 より</p>
                <BlockMath math="\varphi_X(t) = e^{i\mu t}\varphi_Z(\sigma t) = e^{i\mu t - \sigma^2t^2/2}" />
                <p>である。モーメント母関数 <InlineMath math="e^{\mu t + \sigma^2t^2/2}" />（§3.4）の <InlineMath math="t" /> を形式的に <InlineMath math="it" /> に置き換えたものになっている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                標準正規分布の特性関数が、密度と同じ形の関数になったことは偶然ではありません。
            </p>

            <ContentBox type="remark" title="ガウス関数はフーリエ変換で形を変えない">
                <p>標準正規密度 <InlineMath math="e^{-x^2/2}/\sqrt{2\pi}" /> の特性関数 <InlineMath math="e^{-t^2/2}" /> は、定数倍を除いて同じ関数です。ガウス関数はフーリエ変換の固有関数なのです。中心極限定理の証明（§9.1）では、標準化した和の特性関数が <InlineMath math="(1 - t^2/(2n) + o(1/n))^n" /> の形になり、これが <InlineMath math="e^{-t^2/2}" /> に収束することを示します。特性関数の極限がちょうど正規分布の特性関数になるので、正規分布が普遍的な極限として現れるのです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「特性関数の定義と基本性質」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「特性関数とモーメントの関係」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>特性関数 <InlineMath math="\varphi_X(t) = E[e^{itX}]" /> は分布のフーリエ変換で、すべての分布について存在する。</li>
                    <li>二項分布は <InlineMath math="(q + pe^{it})^n" />、ポアソン分布は <InlineMath math="e^{\lambda(e^{it} - 1)}" />、指数分布は <InlineMath math="\lambda/(\lambda - it)" /> である。</li>
                    <li><InlineMath math="\varphi(0) = 1" />、<InlineMath math="|\varphi| \le 1" />、一様連続であり、<InlineMath math="\varphi_{aX+b}(t) = e^{ibt}\varphi_X(at)" />、対称な分布では実数値である。</li>
                    <li>標準正規分布の特性関数は <InlineMath math="e^{-t^2/2}" /> で、<InlineMath math="\mathcal{N}(\mu, \sigma^2)" /> では <InlineMath math="e^{i\mu t - \sigma^2t^2/2}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
