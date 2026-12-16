import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TaylorExpansionApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                テイラー展開は単なる「近似計算の道具」にとどまりません。
                不定形の極限計算、不等式の厳密な証明、さらには極値（最大・最小）の判定まで、
                解析学の様々な場面で威力を発揮します。
                本節では、これらの応用を具体例とともに紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不定形の評価</h2>

            <p className="leading-relaxed">
                ここでは、記号 <InlineMath math="o\bigl((x - a)^k\bigr)" />（スモールオー）を先取りして使います。これは、<InlineMath math="(x - a)^k" /> で割ると <InlineMath math="x \to a" /> で <InlineMath math="0" /> に収束する量を表す記号です。たとえば <InlineMath math="f(x) = c(x - a)^k + o\bigl((x - a)^k\bigr)" /> は、<InlineMath math="\dfrac{f(x) - c(x - a)^k}{(x - a)^k} \to 0" /> という意味です。この記号（ランダウの記号）は、次の §3.5 で改めて定義し、詳しく扱います。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (テイラー展開を用いた不定形の極限計算)">
                <p><InlineMath math="f" />、<InlineMath math="g" /> が <InlineMath math="a" /> の近くで <InlineMath math="f(x) = c(x - a)^k + o\bigl((x - a)^k\bigr)" />、<InlineMath math="g(x) = d(x - a)^l + o\bigl((x - a)^l\bigr)" />（<InlineMath math="c, d \neq 0" />、<InlineMath math="k, l" /> は非負整数）と書けるとき、<InlineMath math="x \to a" /> で <InlineMath math="\dfrac{f(x)}{g(x)}" /> の挙動は最低次の項の比で決まる。すなわち、<InlineMath math="k = l" /> ならば <InlineMath math="\dfrac{f}{g} \to \dfrac{c}{d}" />、<InlineMath math="k > l" /> ならば <InlineMath math="\dfrac{f}{g} \to 0" /> である（<InlineMath math="k < l" /> のときは <InlineMath math="\left|\dfrac{f}{g}\right| \to \infty" />）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>仮定より、<InlineMath math="x \to a" /> のとき <InlineMath math="\dfrac{f(x)}{(x - a)^k} \to c" />、<InlineMath math="\dfrac{g(x)}{(x - a)^l} \to d \neq 0" /> である。したがって、<InlineMath math="a" /> の近くの <InlineMath math="x \neq a" /> では <InlineMath math="g(x) \neq 0" /> であり、</p>
                <BlockMath math="\dfrac{f(x)}{g(x)} = (x - a)^{k-l} \cdot \dfrac{f(x)/(x - a)^k}{g(x)/(x - a)^l}" />
                <p className="mt-2">と書ける。右辺の分数は <InlineMath math="\dfrac{c}{d} \neq 0" /> に収束する。<InlineMath math="k = l" /> なら <InlineMath math="(x - a)^{k-l} = 1" /> で極限は <InlineMath math="\dfrac{c}{d}" />、<InlineMath math="k > l" /> なら <InlineMath math="(x - a)^{k-l} \to 0" /> で極限は <InlineMath math="0" />、<InlineMath math="k < l" /> なら <InlineMath math="|x - a|^{k-l} \to \infty" /> である。</p>
                <p className="mt-2">なお、<InlineMath math="f" /> が <InlineMath math="a" /> の近くで <InlineMath math="n + 1" /> 回連続微分可能なら、Theorem 3.1-1 より <InlineMath math="R_n(x) = \dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1}" />（<InlineMath math="\xi" /> は <InlineMath math="a" /> と <InlineMath math="x" /> の間の点）は <InlineMath math="(x - a)^n" /> より高位の無限小（<InlineMath math="o((x - a)^n)" />）であるから、<InlineMath math="f = P_n + o((x - a)^n)" /> の形の表示が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理のかたちは分かりましたが、実際に役立つのは具体的な計算です。ロピタルの定理を何度も繰り返す場合と比べながら見てみます。
            </p>

            <ContentBox type="example" title="Example 3.4-1 (テイラー展開による不定形の計算)">
                <p className="leading-relaxed">
                    <InlineMath math="\displaystyle \lim_{x \to 0} \frac{e^x - 1 - x}{x^2}" /> を求める（<InlineMath math="\frac{0}{0}" /> 型）。
                </p>
                <p className="leading-relaxed mt-2">
                    分子をマクローリン展開すると、
                </p>
                <BlockMath math="\begin{aligned} e^x - 1 - x &= \left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots\right) - 1 - x \\ &= \frac{x^2}{2} + \frac{x^3}{6} + \cdots \end{aligned}" />
                <p className="leading-relaxed">
                    したがって、
                </p>
                <BlockMath math="\frac{e^x - 1 - x}{x^2} = \frac{\frac{x^2}{2} + \frac{x^3}{6} + \cdots}{x^2} = \frac{1}{2} + \frac{x}{6} + \cdots \to \frac{1}{2}" />
                <p className="leading-relaxed">
                    ロピタルの定理を2回使っても求められるが、テイラー展開を使うと一度の計算で済む。
                    特に、ロピタルの定理を何度も繰り返す必要がある場合にはテイラー展開の方が遥かに効率的である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (高次の項の比較による極限)">
                <p><InlineMath math="\displaystyle \lim_{x \to 0}\dfrac{\sin x - x + x^3/6}{x^5}" /> を求める。<InlineMath math="\sin x = x - \dfrac{x^3}{6} + \dfrac{x^5}{120} + o(x^5)" /> であるから、分子は <InlineMath math="\dfrac{x^5}{120} + o(x^5)" /> であり、<InlineMath math="k = l = 5" /> で極限は <InlineMath math="\dfrac{1}{120}" /> である。ロピタルの定理では5回の微分が必要になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (テイラー展開を用いたもう一つの例)">
                <p><InlineMath math="\displaystyle \lim_{x \to 0}\dfrac{e^x - \cos x - x}{x^2}" /> を求める。<InlineMath math="e^x = 1 + x + \dfrac{x^2}{2} + o(x^2)" />、<InlineMath math="\cos x = 1 - \dfrac{x^2}{2} + o(x^2)" /> であるから、<InlineMath math="e^x - \cos x - x = x^2 + o(x^2)" /> となり、極限は <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p>
                テイラー展開による不定形の処理は、ロピタルの定理の代替というだけでなく、
                「分子・分母の最低次の項を見比べる」という明確な方針を与えてくれます。
                この方法は、より複雑な不定形にも柔軟に対応できます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不等式の証明</h2>

            <p>
                テイラーの定理のラグランジュ剰余項は、剰余項の符号が分かれば近似多項式が関数の上界または下界になることを教えてくれます。これを使うと、基本的な不等式が剰余項の符号を見るだけで証明できます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (テイラーの定理による基本的な不等式)">
                <p>次の不等式が成り立つ。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>すべての実数 <InlineMath math="x" /> に対して <InlineMath math="e^x \geq 1 + x" />。</li>
                    <li>すべての実数 <InlineMath math="x" /> に対して <InlineMath math="\cos x \geq 1 - \dfrac{x^2}{2}" />。</li>
                    <li><InlineMath math="x \geq 0" /> に対して <InlineMath math="x - \dfrac{x^3}{6} \leq \sin x \leq x" />。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e^x" />：<InlineMath math="n = 1" /> のラグランジュ剰余項より <InlineMath math="e^x = 1 + x + \dfrac{e^c}{2}x^2" />（<InlineMath math="c" /> は <InlineMath math="0" /> と <InlineMath math="x" /> の間）であり、<InlineMath math="e^c > 0" /> であるから <InlineMath math="e^x \geq 1 + x" /> である。</p>
                <p className="mt-2"><InlineMath math="\cos x" />：<InlineMath math="n = 1" /> で <InlineMath math="\cos x = 1 - \dfrac{\cos c}{2}x^2" /> であり、<InlineMath math="\cos c \leq 1" /> より <InlineMath math="-\dfrac{\cos c}{2}x^2 \geq -\dfrac{x^2}{2}" /> であるから <InlineMath math="\cos x \geq 1 - \dfrac{x^2}{2}" /> である。</p>
                <p className="mt-2"><InlineMath math="\sin x" />：<InlineMath math="x \geq 0" /> とする。<InlineMath math="n = 0" /> で <InlineMath math="\sin x = (\cos c)x \leq x" /> である。また <InlineMath math="n = 2" /> で <InlineMath math="\sin x = x - \dfrac{\cos c}{6}x^3" />（<InlineMath math="c" /> は <InlineMath math="0" /> と <InlineMath math="x" /> の間）であり、<InlineMath math="\cos c \leq 1" />、<InlineMath math="x^3 \geq 0" /> より <InlineMath math="\sin x \geq x - \dfrac{x^3}{6}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                不等式が実際にどれほど精度よく成り立っているかを、数値で確認します。
            </p>

            <ContentBox type="example" title="Example 3.4-4 (不等式の数値による確認)">
                <p><InlineMath math="x = 1" /> では <InlineMath math="1 - \dfrac{1}{6} = 0.8333\cdots \leq \sin 1 = 0.8415\cdots \leq 1" /> であり、<InlineMath math="\cos 1 = 0.5403\cdots \geq 1 - \dfrac{1}{2} = 0.5" />、<InlineMath math="e = 2.718\cdots \geq 2" /> が成り立つ。</p>
            </ContentBox>

            <p>
                テイラー展開を用いた不等式の証明は、「剰余項の符号に注目する」のがポイントです。
                剰余項が非負なら下からの評価を、非正なら上からの評価を得ることができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極値判定への応用</h2>

            <ContentBox type="proposition" title="Proposition 3.4-3 (高階テイラー展開による極値の判定)">
                <p><InlineMath math="f" /> が <InlineMath math="a" /> の近くで <InlineMath math="m" /> 回連続微分可能で、<InlineMath math="f'(a) = f''(a) = \cdots = f^{(m-1)}(a) = 0" />、<InlineMath math="f^{(m)}(a) \neq 0" /> をみたすとする。このとき次が成り立つ。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="m" /> が偶数で <InlineMath math="f^{(m)}(a) > 0" /> ならば、<InlineMath math="f" /> は <InlineMath math="a" /> で極小値をとる。</li>
                    <li><InlineMath math="m" /> が偶数で <InlineMath math="f^{(m)}(a) < 0" /> ならば、<InlineMath math="f" /> は <InlineMath math="a" /> で極大値をとる。</li>
                    <li><InlineMath math="m" /> が奇数ならば、<InlineMath math="f" /> は <InlineMath math="a" /> で極値をとらない。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>仮定より <InlineMath math="P_{m-1}(x) = f(a)" /> であるから、Theorem 3.1-1 の剰余項で <InlineMath math="n = m - 1" /> とすると、<InlineMath math="a" /> の近くの <InlineMath math="x" /> に対して</p>
                <BlockMath math="f(x) - f(a) = \dfrac{f^{(m)}(c)}{m!}(x - a)^m" />
                <p className="mt-2">となる <InlineMath math="c" /> が <InlineMath math="a" /> と <InlineMath math="x" /> の間に存在する。<InlineMath math="f^{(m)}" /> は連続で <InlineMath math="f^{(m)}(a) \neq 0" /> であるから、<InlineMath math="a" /> に十分近い <InlineMath math="x" /> では <InlineMath math="c" /> も <InlineMath math="a" /> に近く、<InlineMath math="f^{(m)}(c)" /> は <InlineMath math="f^{(m)}(a)" /> と同符号である。</p>
                <p className="mt-2"><InlineMath math="m" /> が偶数のとき <InlineMath math="(x - a)^m > 0" />（<InlineMath math="x \neq a" />）であるから、<InlineMath math="f(x) - f(a)" /> の符号は <InlineMath math="f^{(m)}(a)" /> の符号に等しく、<InlineMath math="f^{(m)}(a) > 0" /> なら極小、<InlineMath math="f^{(m)}(a) < 0" /> なら極大である。<InlineMath math="m" /> が奇数のとき、<InlineMath math="(x - a)^m" /> は <InlineMath math="x > a" /> と <InlineMath math="x < a" /> で符号が反対であるから、<InlineMath math="f(x) - f(a)" /> も <InlineMath math="a" /> の左右で符号が反対となり、<InlineMath math="a" /> は極値でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な関数で、偶数階と奇数階の違いを確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-5 (高階導関数による判定)">
                <p><InlineMath math="f(x) = x^4" /> は <InlineMath math="f'(0) = f''(0) = f'''(0) = 0" />、<InlineMath math="f^{(4)}(0) = 24 > 0" /> であり、<InlineMath math="m = 4" /> は偶数なので <InlineMath math="x = 0" /> で極小である。<InlineMath math="f(x) = -x^6" /> は <InlineMath math="m = 6" /> で <InlineMath math="f^{(6)}(0) = -720 < 0" /> であるから極大である。<InlineMath math="f(x) = x^3" /> は <InlineMath math="m = 3" /> が奇数であるから <InlineMath math="x = 0" /> で極値をとらない。</p>
            </ContentBox>

            <p>
                極値の判定で偶数階の導関数が現れる理由を補足しておきます。
            </p>

            <ContentBox type="remark" title={<span>なぜ「<InlineMath math="2n" /> 階」なのか —— 奇数階では判定できない</span>}>
                <p className="leading-relaxed">
                    もし最初にゼロでなくなる導関数の次数が<strong>奇数</strong>（<InlineMath math="2n-1" /> 次）の場合はどうなるでしょうか？
                    このとき <InlineMath math="(x - a)^{2n-1}" /> は <InlineMath math="x > a" /> で正、<InlineMath math="x < a" /> で負であるため、
                    <InlineMath math="f(x) - f(a)" /> は <InlineMath math="a" /> の左右で符号が変わります。
                    つまり極値ではなく<strong>変曲点</strong>となります。
                </p>
                <p className="leading-relaxed mt-2">
                    最も身近な例は <InlineMath math="f(x) = x^3" /> です。<InlineMath math="f'(0) = f''(0) = 0" /> ですが <InlineMath math="f'''(0) = 6 \neq 0" /> であり、
                    3（奇数）階が最初にゼロでない導関数です。実際、<InlineMath math="x = 0" /> は極値ではなく変曲点です。
                </p>
            </ContentBox>

            <p>
                最後に、高階導関数による判定法の限界を示す例を見ておきます。
            </p>

            <ContentBox type="remark" title="テイラー展開が使えない例">
                <p><InlineMath math="f(x) = e^{-1/x^2}" />（<InlineMath math="x \neq 0" />）、<InlineMath math="f(0) = 0" /> は <InlineMath math="x = 0" /> で最小値をとりますが、<InlineMath math="x = 0" /> での微分係数はすべての階数で <InlineMath math="0" /> になることが知られています。このような関数ではテイラー多項式が恒等的に <InlineMath math="0" /> になり、高階導関数による判定法はまったく役に立ちません。関数が、そのテイラー級数に一致するとは限らないという事実は、複素解析の解析関数の理論で整理されます。</p>
            </ContentBox>



            <p className="leading-relaxed">
                この節では「テイラー展開の応用」を学びました。大切な点を次に整理します。続く §3.5 では「漸近展開」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>テイラー展開を用いると、ロピタルの定理の繰り返し適用が必要な不定形の極限を効率的に求められる。</li>
                    <li>テイラー展開の剰余項の符号に着目することで、<InlineMath math="e^x \geq 1 + x" /> などの不等式を厳密に証明できる。</li>
                    <li>最初にゼロでなくなる導関数の階数が偶数 <InlineMath math="2n" /> のとき、その符号で極値の種類が判定できる（Proposition 3.4-3）。</li>
                    <li>奇数階が最初にゼロでない場合は変曲点であり、極値とはならない。</li>
                    <li>最初に <InlineMath math="0" /> でない高階導関数の階数 <InlineMath math="m" /> の偶奇で、極値の有無が判定でき、偶数のときは符号で極大・極小が分かる（Proposition 3.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
