import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LebesgueIntegrable() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ここまでは非負値関数の積分だけを扱ってきました。符号を変える関数は、正部分 <InlineMath math="f^+" /> と負部分 <InlineMath math="f^-" />（Definition 2.2-1）に分けて積分し、その差をとります。この節では可積分関数を定義し、積分の線形性とリーマン積分との関係を示したあと、第4章の準備として <InlineMath math="L^1" /> 空間を導入します。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可積分関数と積分の線形性</h2>

            <p className="leading-relaxed">
                差 <InlineMath math="\int f^+ - \int f^-" /> が意味をもつには、<InlineMath math="\infty - \infty" /> を避ける必要があります。両方が有限である関数を可積分と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 3.5-1 (ルベーグ可積分)">
                <p>可測関数 <InlineMath math="f: X \to \overline{\mathbb{R}}" /> が</p>
                <BlockMath math="\int_X |f| \, d\mu < \infty" />
                <p>を満たすとき、<InlineMath math="f" /> は<b>ルベーグ可積分（Lebesgue integrable）</b>、あるいは単に<b>可積分</b>であるという。このとき <InlineMath math="|f| = f^+ + f^-" /> と加法性（Corollary 3.3-1）より <InlineMath math="\int f^+" /> と <InlineMath math="\int f^-" /> はともに有限であり、</p>
                <BlockMath math="\int_X f \, d\mu = \int_X f^+ \, d\mu - \int_X f^- \, d\mu" />
                <p>を <InlineMath math="f" /> の積分という。<InlineMath math="\int f^+" /> と <InlineMath math="\int f^-" /> の一方だけが有限のときも、同じ式で積分（値は <InlineMath math="\pm\infty" />）が定まるという。可積分関数は Corollary 3.2-1 (2) より a.e. で有限値をとる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (可積分性の判定)">
                <p>(1) <InlineMath math="[1, \infty)" /> 上の <InlineMath math="x^{-\alpha}" />（<InlineMath math="\alpha > 1" />）について、<InlineMath math="\mathbf{1}_{[1, n]} x^{-\alpha}" /> は増大列なので、単調収束定理と Theorem 3.2-1 より</p>
                <BlockMath math="\int_{[1, \infty)} x^{-\alpha} \, d\lambda = \lim_{n \to \infty} \frac{1 - n^{1 - \alpha}}{\alpha - 1} = \frac{1}{\alpha - 1}" />
                <p>であり、可積分である。<InlineMath math="\alpha \le 1" /> ならば同じ計算で積分は <InlineMath math="\infty" /> となり、可積分でない。</p>
                <p>(2) <InlineMath math="(0, 1]" /> 上の <InlineMath math="x^{-\alpha}" />（<InlineMath math="\alpha < 1" />）について、<InlineMath math="\mathbf{1}_{[1/n, 1]} x^{-\alpha}" /> に同様の議論を使うと</p>
                <BlockMath math="\int_{(0, 1]} x^{-\alpha} \, d\lambda = \lim_{n \to \infty} \frac{1 - n^{\alpha - 1}}{1 - \alpha} = \frac{1}{1 - \alpha}" />
                <p>であり、可積分である。<InlineMath math="\alpha \ge 1" /> ならば積分は <InlineMath math="\infty" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                可積分関数の積分は線形で、絶対値をとると小さくなります。証明では、和の正部分・負部分を各項の正部分・負部分で書き直します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (積分の線形性と三角不等式)">
                <p>実数値可積分関数全体はベクトル空間であり、<InlineMath math="f, g" /> を可積分、<InlineMath math="c \in \mathbb{R}" /> とすると次が成り立つ。</p>
                <p>(1) <InlineMath math="\int (f + g) = \int f + \int g" />、<InlineMath math="\int cf = c \int f" /> である。</p>
                <p>(2) <InlineMath math="\bigl|\int f\bigr| \le \int |f|" /> である。</p>
                <p>(3) <InlineMath math="f \le g" /> a.e. ならば <InlineMath math="\int f \le \int g" /> である。特に <InlineMath math="f = g" /> a.e. ならば <InlineMath math="\int f = \int g" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|f + g| \le |f| + |g|" />、<InlineMath math="|cf| = |c||f|" /> と Corollary 3.3-1 より、<InlineMath math="f + g" /> と <InlineMath math="cf" /> は可積分である。</p>
                <p>(1) <InlineMath math="h = f + g" /> とおくと <InlineMath math="h^+ - h^- = f^+ - f^- + g^+ - g^-" /> なので、</p>
                <BlockMath math="h^+ + f^- + g^- = h^- + f^+ + g^+" />
                <p>である。両辺は非負値なので、加法性（Corollary 3.3-1）より</p>
                <BlockMath math="\int h^+ + \int f^- + \int g^- = \int h^- + \int f^+ + \int g^+" />
                <p>である。各項は有限なので移項でき、<InlineMath math="\int h = \int f + \int g" /> を得る。<InlineMath math="c \ge 0" /> ならば <InlineMath math="(cf)^\pm = cf^\pm" />、<InlineMath math="c < 0" /> ならば <InlineMath math="(cf)^\pm = |c| f^\mp" /> なので、<InlineMath math="\int cf = c \int f" /> である。</p>
                <p>(2) 次のように評価する。</p>
                <BlockMath math="\Bigl|\int f\Bigr| = \Bigl|\int f^+ - \int f^-\Bigr| \le \int f^+ + \int f^- = \int |f|" />
                <p>(3) <InlineMath math="N" /> を零集合で、その外で <InlineMath math="f \le g" /> とする。<InlineMath math="g - f" /> の負部分 <InlineMath math="(g - f)^-" /> は <InlineMath math="N" /> の外で <InlineMath math="0" /> なので、Proposition 3.2-1 (3) より <InlineMath math="\int (g - f)^- = 0" /> であり、<InlineMath math="\int (g - f) = \int (g - f)^+ \ge 0" /> である。(1) より <InlineMath math="\int g - \int f \ge 0" /> である。<InlineMath math="f = g" /> a.e. ならば、両方向の不等式から等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                正部分と負部分の積分が打ち消し合う例を見ます。
            </p>

            <ContentBox type="example" title="Example 3.5-2 (符号を変える関数の積分)">
                <p><InlineMath math="[0, 2\pi]" /> 上の <InlineMath math="f(x) = \sin x" /> の正部分と負部分（Example 2.2-4）は、いずれもリーマン積分可能な非負値関数であり、Theorem 3.2-1 より</p>
                <BlockMath math="\begin{aligned} \int f^+ \, d\lambda &= \int_0^\pi \sin x \, dx = 2, \\ \int f^- \, d\lambda &= \int_\pi^{2\pi} (-\sin x) \, dx = 2 \end{aligned}" />
                <p>である。よって <InlineMath math="f" /> は可積分で、<InlineMath math="\displaystyle \int_{[0, 2\pi]} \sin x \, d\lambda = 2 - 2 = 0" /> であり、<InlineMath math="\int |f| = 4" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン積分との関係</h2>

            <p className="leading-relaxed">
                Theorem 3.2-1 では非負値関数を扱いました。線形性を使うと、符号を変える関数にも拡張できます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (リーマン積分との一致（一般の場合）)">
                <p><InlineMath math="f: [a, b] \to \mathbb{R}" /> を有界閉区間上でリーマン積分可能な関数とする。このとき <InlineMath math="f" /> は <InlineMath math="[a, b]" /> 上でルベーグ可積分であり、ルベーグ積分 <InlineMath math="\displaystyle \int_{[a, b]} f \, d\lambda" /> はリーマン積分 <InlineMath math="\displaystyle \int_a^b f(x) \, dx" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>リーマン積分可能な関数は有界なので、<InlineMath math="|f| \le M" /> となる <InlineMath math="M" /> がある。<InlineMath math="f + M" /> は非負値でリーマン積分可能なので、Theorem 3.2-1 よりルベーグ可測で</p>
                <BlockMath math="\int_{[a, b]} (f + M) \, d\lambda = \int_a^b f(x) \, dx + M(b - a)" />
                <p>である。<InlineMath math="f = (f + M) - M" /> はルベーグ可測で、<InlineMath math="\displaystyle \int_{[a, b]} |f| \le M(b - a) < \infty" /> なので可積分である。線形性（Proposition 3.5-1）より <InlineMath math="\displaystyle \int_{[a, b]} f = \int_{[a, b]} (f + M) - M(b - a) = \int_a^b f(x) \, dx" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                符号を変える多項式で、正部分と負部分の積分の差がリーマン積分に一致することを確かめます。
            </p>

            <ContentBox type="example" title="Example 3.5-3 (符号を変える関数)">
                <p><InlineMath math="f(x) = x^3" /> は <InlineMath math="[-1, 2]" /> 上で連続なので、Corollary 3.5-1 より</p>
                <BlockMath math="\int_{[-1, 2]} x^3 \, d\lambda = \Bigl[\frac{x^4}{4}\Bigr]_{-1}^2 = 4 - \frac{1}{4} = \frac{15}{4}" />
                <p>である。正部分と負部分に分けると、<InlineMath math="\displaystyle \int f^+ = \int_0^2 x^3 \, dx = 4" />、<InlineMath math="\displaystyle \int f^- = \int_{-1}^0 (-x^3) \, dx = 1/4" /> であり、差は <InlineMath math="15/4" /> で一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-4 (広義積分との違い)">
                <p><InlineMath math="\frac{\sin x}{x}" /> の <InlineMath math="[1, \infty)" /> 上の広義リーマン積分は、部分積分によって収束することが知られている。しかし <InlineMath math="k \ge 1" /> について、<InlineMath math="[k\pi, (k + 1)\pi]" /> 上で <InlineMath math="x \le (k + 1)\pi" /> なので</p>
                <BlockMath math="\begin{aligned} &\int_{k\pi}^{(k + 1)\pi} \frac{|\sin x|}{x} \, dx \\ &\quad \ge \frac{1}{(k + 1)\pi} \int_{k\pi}^{(k + 1)\pi} |\sin x| \, dx = \frac{2}{(k + 1)\pi} \end{aligned}" />
                <p>であり、<InlineMath math="\displaystyle \sum_k \frac{2}{(k + 1)\pi} = \infty" /> である。項別積分（Corollary 3.3-2）より <InlineMath math="\displaystyle \int_{[1, \infty)} \frac{|\sin x|}{x} \, d\lambda = \infty" /> なので、<InlineMath math="\frac{\sin x}{x}" /> は <InlineMath math="[1, \infty)" /> 上でルベーグ可積分でない。ルベーグ積分は「絶対収束する積分」であり、正負の打ち消し合いで収束する広義積分は扱わない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^1" /> 空間</h2>

            <p className="leading-relaxed">
                可積分関数全体に「距離」<InlineMath math="\int |f - g|" /> を入れたいのですが、a.e. で等しい異なる関数の距離は <InlineMath math="0" /> になってしまいます。そこで、a.e. で等しい関数を同じものとみなします。
            </p>

            <ContentBox type="definition" title={<span>Definition 3.5-2 (<InlineMath math="L^1" /> 空間)</span>}>
                <p>実数値可積分関数全体の上で、<InlineMath math="f = g" /> a.e. のとき <InlineMath math="f \sim g" /> と定めると、<InlineMath math="\sim" /> は同値関係である。その同値類全体を <InlineMath math="L^1(\mu)" />、<InlineMath math="L^1(X, \mathcal{A}, \mu)" /> などと書き、<InlineMath math="f" /> の同値類を同じ記号 <InlineMath math="f" /> で表す。</p>
                <BlockMath math="\|f\|_1 = \int_X |f| \, d\mu" />
                <p>は代表元のとり方によらず（Proposition 3.5-1 (3)）、<InlineMath math="L^1(\mu)" /> 上のノルムを定める。<InlineMath math="\|f\|_1" /> を <InlineMath math="f" /> の <b><InlineMath math="L^1" /> ノルム</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.5-5 (<InlineMath math="L^1" /> での同一視)</span>}>
                <p><InlineMath math="([0, 1], \mathcal{L}, \lambda)" /> 上で、<InlineMath math="\mathbf{1}_{\mathbb{Q} \cap [0, 1]}" /> と定数関数 <InlineMath math="0" /> は関数としては異なるが、<InlineMath math="\mathbb{Q}" /> の外で一致するので a.e. で等しく、<InlineMath math="L^1([0, 1])" /> では同じ元である。</p>
                <p>同一視する前の関数の空間では、<InlineMath math="\|\mathbf{1}_{\mathbb{Q} \cap [0, 1]}\|_1 = 0" /> なのに関数は <InlineMath math="0" /> でないので、<InlineMath math="\|\cdot\|_1" /> はノルムの条件「<InlineMath math="\|f\| = 0" /> ならば <InlineMath math="f = 0" />」を満たさない。同一視すると、Corollary 3.2-1 (1) より <InlineMath math="\|f\|_1 = 0 \iff f = 0" /> a.e. <InlineMath math="\iff" /> <InlineMath math="f" /> は <InlineMath math="L^1" /> の零元、となる。三角不等式 <InlineMath math="\|f + g\|_1 \le \|f\|_1 + \|g\|_1" /> は <InlineMath math="|f + g| \le |f| + |g|" /> を積分すれば得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この同一視は、第4章の <InlineMath math="L^p" /> 空間でも同じ形で使います。
            </p>

            <ContentBox type="remark" title="同一視によるノルム空間の整備">
                <p><InlineMath math="L^1" /> の元は厳密には関数ではなく関数の同値類なので、「<InlineMath math="L^1" /> の元の1点での値」は意味をもちません。一方、積分や <InlineMath math="\|f\|_1" /> など、零集合上の値に影響されない量はすべて同値類に対して定まります。第4章では、<InlineMath math="1 \le p \le \infty" /> について <InlineMath math="L^p" /> 空間を同じ方法で構成し、それが完備なノルム空間（バナッハ空間）になることを示します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ルベーグ可積分」について見てきました。最後に、要点をまとめておきます。次の §3.6 では「ルベーグの優収束定理（DCT）」を扱います。
            </p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\int |f| < \infty" /> となる可測関数を可積分といい、<InlineMath math="\int f = \int f^+ - \int f^-" /> と定める。</li>
                    <li>積分は線形で単調であり、<InlineMath math="|\int f| \le \int |f|" /> が成り立つ。a.e. で等しい関数の積分は等しい。</li>
                    <li>有界閉区間上のリーマン積分可能な関数はルベーグ可積分で、2つの積分は一致する。一方、条件収束する広義積分はルベーグ積分の対象外である。</li>
                    <li>可積分関数を a.e. で同一視した空間 <InlineMath math="L^1(\mu)" /> は、<InlineMath math="\|f\|_1 = \int |f|" /> をノルムとするノルム空間である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
