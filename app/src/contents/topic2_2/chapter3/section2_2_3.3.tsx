import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MaclaurinSeriesConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節の誤差評価により、テイラー近似の次数を上げると近似がどんどん良くなることがわかりました。
                次数を無限に上げた極限がテイラー<strong>級数</strong>です。
                本節では、代表的な関数のマクローリン展開（<InlineMath math="a = 0" /> を中心とするテイラー展開）を列挙し、
                べき級数の収束半径について学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">主要な関数のマクローリン展開</h2>

            <ContentBox type="theorem" title="Theorem 3.3-1 (指数関数・三角関数のマクローリン展開)">
                <p>すべての実数 <InlineMath math="x" /> に対して、次の展開が成り立つ。</p>
                <BlockMath math="e^x = \sum_{n=0}^{\infty} \dfrac{x^n}{n!} = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots" />
                <BlockMath math="\sin x = \sum_{n=0}^{\infty} \dfrac{(-1)^n}{(2n + 1)!}x^{2n+1} = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots" />
                <BlockMath math="\cos x = \sum_{n=0}^{\infty} \dfrac{(-1)^n}{(2n)!}x^{2n} = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を <InlineMath math="e^x" />、<InlineMath math="\sin x" />、<InlineMath math="\cos x" /> のいずれかとし、<InlineMath math="a = 0" /> のテイラー多項式 <InlineMath math="\displaystyle P_n(x) = \sum_{k=0}^{n} \dfrac{f^{(k)}(0)}{k!}x^k" /> を考える。<InlineMath math="e^x" /> では <InlineMath math="f^{(k)}(0) = 1" />、<InlineMath math="\sin x" /> では <InlineMath math="f^{(k)}(0)" /> は <InlineMath math="0, 1, 0, -1" /> を、<InlineMath math="\cos x" /> では <InlineMath math="1, 0, -1, 0" /> を循環するので、<InlineMath math="P_n" /> は上の級数の第 <InlineMath math="n" /> 部分和（に相当するもの）に一致する。Proposition 3.2-2 より、任意の <InlineMath math="x" /> で剰余項 <InlineMath math="R_n(x) = f(x) - P_n(x)" /> は <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束するから、<InlineMath math="P_n(x) \to f(x)" />、すなわち級数は <InlineMath math="f(x)" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                展開式を具体的な計算にどう使うかを、2つの例で見ます。後者は、複素数まで拡張した指数関数と三角関数を結びつける有名な公式の導出になっています。
            </p>

            <ContentBox type="example" title="Example 3.3-1 (展開式の利用)">
                <p><InlineMath math="e^{-x^2}" /> の展開は、<InlineMath math="e^t" /> の展開に <InlineMath math="t = -x^2" /> を代入して <InlineMath math="1 - x^2 + \dfrac{x^4}{2} - \dfrac{x^6}{6} + \cdots" /> となる。これを項別に積分すると <InlineMath math="\displaystyle \int_0^1 e^{-x^2}dx = 1 - \dfrac{1}{3} + \dfrac{1}{10} - \dfrac{1}{42} + \cdots" /> であり、4項までの和は約 <InlineMath math="0.7429" /> である（初等関数で表せない積分の近似値が得られる）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (オイラーの公式の導出)">
                <p><InlineMath math="e^t" /> の展開に <InlineMath math="t = ix" />（<InlineMath math="i" /> は虚数単位）を代入すると、<InlineMath math="e^{ix} = \sum \dfrac{(ix)^n}{n!}" /> である。<InlineMath math="i^2 = -1" />、<InlineMath math="i^3 = -i" />、<InlineMath math="i^4 = 1" /> を使って偶数次の項と奇数次の項に分けると、<InlineMath math="e^{ix} = \left(1 - \dfrac{x^2}{2!} + \cdots\right) + i\left(x - \dfrac{x^3}{3!} + \cdots\right) = \cos x + i\sin x" /> となる。</p>
            </ContentBox>

            <p>
                指数関数と三角関数は、すべての実数でその級数に収束しました。では対数関数のように、定義域に制限のある関数はどうなるでしょうか。次に、収束する範囲が有限の関数の展開を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">対数関数・幾何級数・二項級数</h2>

            <ContentBox type="theorem" title="Theorem 3.3-2 (幾何級数と対数関数の展開)">
                <p><InlineMath math="|x| < 1" /> のとき <InlineMath math="\dfrac{1}{1 - x} = \displaystyle\sum_{n=0}^{\infty} x^n" /> であり、<InlineMath math="-1 < x \leq 1" /> のとき <InlineMath math="\ln(1 + x) = \displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{n}x^n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>幾何級数。<InlineMath math="\displaystyle S_n = \sum_{k=0}^{n} x^k" /> とおくと <InlineMath math="(1 - x)S_n = 1 - x^{n+1}" /> である。<InlineMath math="|x| < 1" /> のとき <InlineMath math="x^{n+1} \to 0" /> であるから <InlineMath math="S_n \to \dfrac{1}{1 - x}" /> である。</p>
                <p className="mt-2">対数関数。<InlineMath math="f(t) = \ln(1 + t)" /> とすると <InlineMath math="f^{(n+1)}(t) = \dfrac{(-1)^n n!}{(1 + t)^{n+1}}" /> であるから、Theorem 3.1-2 より</p>
                <BlockMath math="R_n(x) = (-1)^n\int_0^x \dfrac{(x - t)^n}{(1 + t)^{n+1}}\,dt" />
                <p className="mt-2">である。<InlineMath math="0 \leq x \leq 1" /> のとき、<InlineMath math="0 \leq t \leq x" /> で <InlineMath math="\dfrac{1}{(1 + t)^{n+1}} \leq 1" /> であるから <InlineMath math="\displaystyle |R_n(x)| \leq \int_0^x (x - t)^n dt = \dfrac{x^{n+1}}{n + 1} \to 0" /> である。<InlineMath math="-1 < x < 0" /> のとき、<InlineMath math="x \leq t \leq 0" /> に対して <InlineMath math="\dfrac{t - x}{1 + t} \leq |x|" />（<InlineMath math="t(1 + x) \leq 0" /> から従う）であり、<InlineMath math="\dfrac{1}{1 + t} \leq \dfrac{1}{1 + x}" /> であるから、<InlineMath math="|R_n(x)| \leq \displaystyle\int_x^0 \left(\dfrac{t - x}{1 + t}\right)^n\dfrac{dt}{1 + t} \leq \dfrac{|x|^n \cdot |x|}{1 + x} \to 0" /> である。したがって <InlineMath math="-1 < x \leq 1" /> で <InlineMath math="R_n(x) \to 0" /> であり、<InlineMath math="f^{(k)}(0) = (-1)^{k-1}(k - 1)!" /> から主張の展開が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="x = 1" /> では、対数の展開は条件収束する交代級数になります。この場合も誤差を具体的に見積もることができます。
            </p>

            <ContentBox type="example" title={<span>Example 3.3-3 (<InlineMath math="\ln 2" /> の級数表示)</span>}>
                <p><InlineMath math="x = 1" /> を代入すると <InlineMath math="\ln 2 = 1 - \dfrac{1}{2} + \dfrac{1}{3} - \dfrac{1}{4} + \cdots" /> を得る。交代級数であるから、部分和の誤差は最初に省略した項の大きさ以下であり、たとえば4項までの和は <InlineMath math="\dfrac{7}{12} \approx 0.583" /> で、<InlineMath math="\ln 2 \approx 0.693" /> との差は <InlineMath math="\dfrac{1}{5}" /> 以下である。収束は遅く、実用的な計算には向かない。</p>
            </ContentBox>

            <p>
                最後に、冪指数が一般の実数の場合の二項級数を扱います。<InlineMath math="\alpha" /> が自然数なら有限の二項展開ですが、一般の <InlineMath math="\alpha" /> では無限級数になります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-3 (二項級数)">
                <p>任意の実数 <InlineMath math="\alpha" /> と <InlineMath math="|x| < 1" /> に対して、<InlineMath math="(1 + x)^\alpha = \displaystyle\sum_{n=0}^{\infty}\binom{\alpha}{n}x^n" /> が成り立つ。ここで <InlineMath math="\dbinom{\alpha}{n} = \dfrac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}" />（<InlineMath math="\dbinom{\alpha}{0} = 1" />）は一般化二項係数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle S(x) = \sum_{n=0}^{\infty}\binom{\alpha}{n}x^n" /> とおく。<InlineMath math="\binom{\alpha}{n+1} \Big/ \binom{\alpha}{n} = \dfrac{\alpha - n}{n + 1}" /> より係数の比の絶対値は <InlineMath math="n \to \infty" /> で <InlineMath math="1" /> に収束するから、Proposition 3.3-1 により <InlineMath math="\alpha" /> が非負整数でない限り収束半径は <InlineMath math="1" /> である（非負整数のときは有限和で収束半径は <InlineMath math="\infty" />）。よって <InlineMath math="|x| < 1" /> で <InlineMath math="S" /> は項別微分でき、</p>
                <BlockMath math="S'(x) = \sum_{n=0}^{\infty}(n + 1)\binom{\alpha}{n+1}x^n" />
                <p className="mt-2">である。<InlineMath math="(n + 1)\binom{\alpha}{n+1} = (\alpha - n)\binom{\alpha}{n}" /> を用いると</p>
                <BlockMath math="(1 + x)S'(x) = \sum_{n=0}^{\infty}\left[(\alpha - n) + n\right]\binom{\alpha}{n}x^n = \alpha S(x)" />
                <p className="mt-2">を得る。そこで <InlineMath math="h(x) = S(x)(1 + x)^{-\alpha}" /> とおくと、</p>
                <BlockMath math="h'(x) = (1 + x)^{-\alpha-1}\left[(1 + x)S'(x) - \alpha S(x)\right] = 0" />
                <p className="mt-2">であるから、<InlineMath math="h" /> は <InlineMath math="(-1, 1)" /> で定数であり、<InlineMath math="h(0) = S(0) = 1" /> より <InlineMath math="S(x) = (1 + x)^\alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                二項級数を使った近似計算の例を見ます。
            </p>

            <ContentBox type="example" title="Example 3.3-4 (平方根の展開)">
                <p><InlineMath math="\alpha = \dfrac{1}{2}" /> のとき、<InlineMath math="\dbinom{1/2}{2} = -\dfrac{1}{8}" />、<InlineMath math="\dbinom{1/2}{3} = \dfrac{1}{16}" /> であるから <InlineMath math="\sqrt{1 + x} = 1 + \dfrac{x}{2} - \dfrac{x^2}{8} + \dfrac{x^3}{16} - \cdots" /> である。<InlineMath math="x = 0.1" /> を代入して4項までとると <InlineMath math="\sqrt{1.1} \approx 1 + 0.05 - 0.00125 + 0.0000625 = 1.0488125" /> を得る（真の値は <InlineMath math="1.0488088\cdots" />）。</p>
            </ContentBox>

            <p>
                これらの展開は微分積分学の「辞書」ともいうべき基本的な結果です。
                指数関数と三角関数は収束半径が無限大であるのに対し、
                対数関数や幾何級数は収束半径が1に制限されています。
                この「収束半径」を体系的に求める方法を次に学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束半径の計算</h2>

            <ContentBox type="proposition" title="Proposition 3.3-1 (コーシー＝アダマールの公式による収束半径)">
                <p className="leading-relaxed">
                    べき級数 <InlineMath math="\displaystyle \sum_{n=0}^{\infty} a_n x^n" /> の収束半径 <InlineMath math="R" /> は、次のいずれかの方法で求められる。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>（1）コーシー＝アダマールの公式：</strong>
                </p>
                <BlockMath math="\frac{1}{R} = \limsup_{n \to \infty} |a_n|^{1/n}" />
                <p className="leading-relaxed mt-2">
                    <strong>（2）ダランベールの判定法（比の判定法）：</strong>極限が存在する場合、
                </p>
                <BlockMath math="\frac{1}{R} = \lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right|" />
                <p className="leading-relaxed mt-2">
                    ここで <InlineMath math="1/R = 0" /> は <InlineMath math="R = \infty" /> を、<InlineMath math="1/R = \infty" /> は <InlineMath math="R = 0" /> を意味する。
                    べき級数は <InlineMath math="|x| < R" /> で絶対収束し、<InlineMath math="|x| > R" /> で発散する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \rho = \limsup_{n \to \infty}|a_n|^{1/n}" /> とおく。(1) <InlineMath math="|x|\rho < 1" /> のとき、<InlineMath math="|x|\rho < r < 1" /> となる <InlineMath math="r" /> をとると、十分大きい <InlineMath math="n" /> で <InlineMath math="|a_n x^n|^{1/n} < r" />、すなわち <InlineMath math="|a_n x^n| < r^n" /> となり、級数は絶対収束する。<InlineMath math="|x|\rho > 1" /> のとき、無限個の <InlineMath math="n" /> で <InlineMath math="|a_n|^{1/n}|x| > 1" />、すなわち <InlineMath math="|a_n x^n| > 1" /> となるので、一般項が <InlineMath math="0" /> に収束せず、級数は発散する。よって収束半径は <InlineMath math="R = 1/\rho" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\lambda = \lim|a_{n+1}/a_n|" /> が存在するとき、<InlineMath math="\lim|a_n|^{1/n} = \lambda" /> を示せば (1) から従う。<InlineMath math="\lambda" /> が有限のとき、任意の <InlineMath math="\varepsilon > 0" /> に対しある <InlineMath math="N" /> が存在して、<InlineMath math="n \geq N" /> で <InlineMath math="(\lambda - \varepsilon)|a_n| \leq |a_{n+1}| \leq (\lambda + \varepsilon)|a_n|" /> となる。したがって <InlineMath math="n > N" /> で <InlineMath math="|a_N|(\lambda - \varepsilon)^{n-N} \leq |a_n| \leq |a_N|(\lambda + \varepsilon)^{n-N}" /> であり、<InlineMath math="n" /> 乗根をとって <InlineMath math="n \to \infty" /> とすると <InlineMath math="\lambda - \varepsilon \leq \liminf|a_n|^{1/n} \leq \limsup|a_n|^{1/n} \leq \lambda + \varepsilon" /> を得る（下側の評価は <InlineMath math="\lambda > \varepsilon" /> としてよい）。<InlineMath math="\varepsilon" /> は任意であるから <InlineMath math="\lim|a_n|^{1/n} = \lambda" /> である。<InlineMath math="\lambda = \infty" /> の場合も同様に下からの評価で示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                公式の使い方を確かめる最も簡単な例として、すでに分かっている指数関数の収束半径を求めてみます。
            </p>

            <ContentBox type="example" title="Example 3.3-5 (ダランベールの判定法による収束半径の計算)">
                <p className="leading-relaxed">
                    <InlineMath math="\displaystyle e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}" /> の収束半径を求める。
                    <InlineMath math="a_n = \frac{1}{n!}" /> であるから、
                </p>
                <BlockMath math="\lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| = \lim_{n \to \infty} \frac{n!}{(n+1)!} = \lim_{n \to \infty} \frac{1}{n+1} = 0" />
                <p className="leading-relaxed">
                    したがって <InlineMath math="1/R = 0" />、すなわち <InlineMath math="R = \infty" /> であり、すべての実数で収束する。
                </p>
            </ContentBox>

            <p>
                他の関数でも収束半径を求めます。比の判定法が使えない場合には、コーシー＝アダマールの公式を直接用います。
            </p>

            <ContentBox type="example" title="Example 3.3-6 (様々な収束半径)">
                <p><InlineMath math="\ln(1 + x)" /> の展開では <InlineMath math="\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{n}{n + 1} \to 1" /> より <InlineMath math="R = 1" />、<InlineMath math="\sum n!\,x^n" /> では <InlineMath math="\left|\dfrac{a_{n+1}}{a_n}\right| = n + 1 \to \infty" /> より <InlineMath math="R = 0" /> である。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \dfrac{1}{1 + x^2} = \sum_{n=0}^{\infty}(-1)^n x^{2n}" /> では、奇数次の係数が <InlineMath math="0" /> で比の判定法は使えないが、<InlineMath math="|a_n|^{1/n}" /> の上極限は <InlineMath math="1" /> であるから、コーシー＝アダマールの公式より <InlineMath math="R = 1" /> である。実数全体で滑らかな関数でも収束半径が <InlineMath math="1" /> に制限されることがある。</p>
            </ContentBox>

            <p>
                最後の例が示すように、収束半径は実数上での関数の振る舞いだけからは読み取れません。
            </p>

            <ContentBox type="remark" title="収束半径が有限な場合の意味 —— 関数と級数の「境界」">
                <p className="leading-relaxed">
                    <InlineMath math="\ln(1+x)" /> の収束半径が <InlineMath math="R = 1" /> であることは、<InlineMath math="x = -1" /> で <InlineMath math="\ln(1+x)" /> が定義されない
                    （<InlineMath math="\ln 0 = -\infty" />）ことと深く関係しています。
                    複素解析の視点では、べき級数の収束半径は「展開の中心から最も近い<strong>特異点</strong>までの距離」に等しくなります。
                </p>
                <p className="leading-relaxed mt-2">
                    例えば <InlineMath math="\frac{1}{1+x^2}" /> は実数の範囲ではすべての点で滑らかですが、
                    そのマクローリン展開の収束半径は <InlineMath math="R = 1" /> です。
                    これは複素数 <InlineMath math="x = \pm i" /> で分母が <InlineMath math="0" /> になる（特異点を持つ）ためであり、
                    実数だけを見ていては分からない「隠れた特異点」の影響です。
                </p>
            </ContentBox>



            <p className="leading-relaxed">
                以上で「マクローリン展開と収束半径」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「テイラー展開の応用」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="e^x, \sin x, \cos x" /> は収束半径 <InlineMath math="\infty" /> のマクローリン展開を持つ。</li>
                    <li><InlineMath math="\ln(1+x)" />, <InlineMath math="\frac{1}{1-x}" />, <InlineMath math="(1+x)^\alpha" /> は収束半径 <InlineMath math="1" /> のマクローリン展開を持つ。</li>
                    <li>収束半径はダランベールの判定法やコーシー＝アダマールの公式で求められる。</li>
                    <li>収束半径は複素解析の視点では「最も近い特異点までの距離」と理解できる。</li>
                    <li>指数関数・三角関数は全実数で、対数関数・幾何級数・二項級数は <InlineMath math="|x| < 1" /> の範囲（対数関数は <InlineMath math="x = 1" /> も含む）でマクローリン展開が成り立つことを、剰余項の評価によって証明した。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
