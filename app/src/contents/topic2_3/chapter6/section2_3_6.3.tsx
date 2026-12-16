import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TaylorsTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で証明した平均値定理は、「関数の値の差 <InlineMath math="f(x) - f(a)" /> を、一階微分 <InlineMath math="f'(c)" /> と幅 <InlineMath math="(x - a)" /> を用いて表す」というものでした。これは関数を「1次式（直線）で近似したときの誤差評価」と見なすことができます。
                この考え方を高階の微分（2回、3回、…、<InlineMath math="n" />階微分可能）へと自然に拡張したものが、微積分学における最強の近似ツールのひとつ、<strong>テイラーの定理</strong>（Taylor's Theorem）です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テイラーの定理と剰余項</h2>

            <p>
                関数 <InlineMath math="f(x)" /> が十分な回数微分可能であるとき、点 <InlineMath math="a" /> の周りでの振る舞いを多項式で近似しようとする試みが「テイラー展開（テイラー多項式）」です。
                実解析において極めて重要なのは、無限級数として展開できるかどうかを問う前に、「有限回（<InlineMath math="n" /> 次）で打ち切ったときに生じる誤差（剰余項）が厳密にどう表せるか」を評価することです。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (テイラーの定理)">
                <p>
                    関数 <InlineMath math="f" /> が閉区間 <InlineMath math="[a, b]" /> 上で <InlineMath math="n" /> 回連続微分可能（<InlineMath math="f \in C^n([a, b])" />）、かつ開区間 <InlineMath math="(a, b)" /> 上で <InlineMath math="(n+1)" /> 回微分可能であるとする。
                    このとき、開区間 <InlineMath math="(a, b)" /> 内に点 <InlineMath math="c" /> が存在して、次の等式が成り立つ。
                </p>
                <BlockMath math="\begin{aligned} f(b) &= f(a) + f'(a)(b - a) + \frac{1}{2!}f''(a)(b - a)^2 + \cdots \\ &\quad + \frac{1}{n!}f^{(n)}(a)(b - a)^n + \frac{1}{(n+1)!}f^{(n+1)}(c)(b - a)^{n+1} \\ &\quad (ただし a < c < b) \end{aligned}" />
                <p>この公式の最後の項</p>
                <BlockMath math="R_{n+1} = \frac{1}{(n+1)!}f^{(n+1)}(c)(b - a)^{n+1}" />
                <p className="mt-2">を<strong>ラグランジュの剰余項</strong>（Lagrange remainder）と呼ぶ。
                    （<InlineMath math="n = 0" /> とすると、まさにラグランジュの平均値定理そのものである。）</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    便宜上、変数 <InlineMath math="b" /> を一般の <InlineMath math="x" /> に置き換え、剰余項を <InlineMath math="R(x)" /> とする。すなわち
                </p>
                <BlockMath math="f(x) = \left( \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k \right) + R(x)" />
                <p>
                    とする。このとき、関数本体から多項式部分を引いたものが剰余関数 <InlineMath math="R(x)" /> である。
                    多項式の構成法から、点 <InlineMath math="a" /> において <InlineMath math="R(a) = 0" />、および <InlineMath math="n" /> 階までの微分がすべて <InlineMath math="0" /> となることが容易に確認できる。すなわち
                </p>
                <BlockMath math="R(a) = R'(a) = R''(a) = \dots = R^{(n)}(a) = 0" />
                <p>
                    である。また <InlineMath math="R^{(n+1)}(x) = f^{(n+1)}(x)" /> （多項式部分は高階微分で消えるため）である。
                </p>
                <p className="mt-4">
                    ここで、補助的な関数 <InlineMath math="g(x) = (x - a)^{n+1}" /> を用意する。この関数も <InlineMath math="g(a) = g'(a) = \dots = g^{(n)}(a) = 0" /> であり、<InlineMath math="g^{(n+1)}(x) = (n+1)!" /> である。
                </p>
                <p className="mt-4">
                    区間 <InlineMath math="[a, x]" /> において、<InlineMath math="R(t)" /> と <InlineMath math="g(t)" /> の2つの関数に対してコーシーの平均値定理（Theorem 6.2-3）を適用する。
                    <InlineMath math="R(a)=0, g(a)=0" /> なので、ある <InlineMath math="c_1 \in (a, x)" /> が存在して、
                </p>
                <BlockMath math="\frac{R(x)}{g(x)} = \frac{R(x) - R(a)}{g(x) - g(a)} = \frac{R'(c_1)}{g'(c_1)}" />
                <p>
                    となる。<br />
                    次に、区間 <InlineMath math="[a, c_1]" /> で <InlineMath math="R'(t)" /> と <InlineMath math="g'(t)" /> に対して再びコーシーの平均値定理を適用する。<InlineMath math="R'(a)=0, g'(a)=0" /> なので、ある <InlineMath math="c_2 \in (a, c_1)" /> が存在して、
                </p>
                <BlockMath math="\frac{R'(c_1)}{g'(c_1)} = \frac{R'(c_1) - R'(a)}{g'(c_1) - g'(a)} = \frac{R''(c_2)}{g''(c_2)}" />
                <p>
                    となる。この操作を <InlineMath math="(n+1)" /> 回繰り返すと、最終的に <InlineMath math="c_{n+1} \in (a, c_n)" /> が存在して
                </p>
                <BlockMath math="\frac{R(x)}{g(x)} = \frac{R^{(n+1)}(c_{n+1})}{g^{(n+1)}(c_{n+1})}" />
                <p>
                    に行き着く。<InlineMath math="c = c_{n+1}" /> とおくと、<InlineMath math="a < c < x" /> である。また <InlineMath math="g^{(n+1)}(x) = (n+1)!" /> であり、<InlineMath math="R^{(n+1)}(c) = f^{(n+1)}(c)" /> であるから、
                </p>
                <BlockMath math="\frac{R(x)}{(x - a)^{n+1}} = \frac{f^{(n+1)}(c)}{(n+1)!}" />
                <p>
                    整理すると <InlineMath math="R(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}" /> となり、これがまさに求めるラグランジュの剰余項である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.3-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-1 (近似の誤差評価)">
                <p><InlineMath math="f(x) = e^x" /> を <InlineMath math="a = 0" />、<InlineMath math="b = 1" /> でテイラーの定理に適用すると、</p>
                <BlockMath math="e = \sum_{k=0}^{n}\frac{1}{k!} + \frac{e^c}{(n + 1)!}" />
                <p className="mt-2">(<InlineMath math="0 < c < 1" />) である。<InlineMath math="e^c < e < 3" /> であるから、剰余は <InlineMath math="\dfrac{3}{(n + 1)!}" /> 未満である。<InlineMath math="n = 7" /> とすると、</p>
                <BlockMath math="\sum_{k=0}^{7}\frac{1}{k!} \approx 2.718254" />
                <p className="mt-2">剰余は <InlineMath math="\dfrac{3}{8!} \approx 7.4 \times 10^{-5}" /> 未満であるから、<InlineMath math="2.71825 < e < 2.71833" /> を得る。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.3-2 (<InlineMath math="e" /> の無理数性)</span>}>
                <p><InlineMath math="e" /> が有理数であるとして <InlineMath math="e = p/q" />（<InlineMath math="p, q" /> は自然数）と書く。<InlineMath math="2 < e < 3" /> より <InlineMath math="e" /> は整数でないので <InlineMath math="q \ge 2" /> である。テイラーの定理で <InlineMath math="n = q" /> とすると、</p>
                <BlockMath math="e = \sum_{k=0}^{q}\frac{1}{k!} + \frac{e^c}{(q + 1)!}" />
                <p className="mt-2">(<InlineMath math="0 < c < 1" />) である。両辺に <InlineMath math="q!" /> をかけると、</p>
                <BlockMath math="q!\,e - \sum_{k=0}^{q}\frac{q!}{k!} = \frac{e^c}{q + 1}" />
                <p className="mt-2">となる。左辺は整数であるが、右辺は <InlineMath math="0 < \dfrac{e^c}{q + 1} < \dfrac{e}{q + 1} < 1" /> をみたし、整数でない。これは矛盾であるから、<InlineMath math="e" /> は無理数である。</p>
            </ContentBox>

            <p>
                この定理は、点 <InlineMath math="a" /> における関数の情報（値、1階微分、2階微分、…、<InlineMath math="n" />階微分）だけを知っていれば、離れた点 <InlineMath math="x = b" /> における関数の値を <InlineMath math="n" /> 次多項式で表現でき、その「誤差（剰余）」が <InlineMath math="(n+1)" /> 階微分を用いた非常にシンプルな形で表されることを主張しています。
            </p>




            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">ペアノ型剰余項と極値判定</h2>

            <p>
                ラグランジュの剰余項は <InlineMath math="n + 1" /> 階の導関数を必要としますが、点 <InlineMath math="a" /> の近くでの振る舞いを調べるだけならば、<InlineMath math="o" /> 記号を用いた簡単な形の剰余項で十分です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (テイラーの定理（ペアノ型剰余項, Peano remainder）)">
                <p>関数 <InlineMath math="f" /> が <InlineMath math="a" /> の近くで <InlineMath math="n - 1" /> 回微分可能で、<InlineMath math="a" /> で <InlineMath math="n" /> 回微分可能であるとする。このとき、</p>
                <BlockMath math="\begin{aligned} f(x) &= \sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x - a)^k + o((x - a)^n) \\ &\quad (x \to a) \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <BlockMath math="R(x) = f(x) - \sum_{k=0}^{n}\dfrac{f^{(k)}(a)}{k!}(x - a)^k" />
                <p>とおき、<InlineMath math="R(x)/(x - a)^n \to 0" /> を <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 1" /> のときは、微分係数の定義より</p>
                <BlockMath math="\dfrac{R(x)}{x - a} = \dfrac{f(x) - f(a)}{x - a} - f'(a) \to 0" />
                <p className="mt-2"><InlineMath math="n - 1" /> のとき成り立つとする。<InlineMath math="R'" /> は <InlineMath math="f'" /> から、<InlineMath math="f'" /> の <InlineMath math="a" /> におけるテイラー多項式（次数 <InlineMath math="n - 1" />）を引いたものであるから、帰納法の仮定により <InlineMath math="R'(t)/(t - a)^{n-1} \to 0" /> (<InlineMath math="t \to a" />) である。<InlineMath math="R(a) = 0" /> であり、平均値定理により <InlineMath math="R(x) = R'(\xi)(x - a)" /> となる <InlineMath math="\xi" />（<InlineMath math="a" /> と <InlineMath math="x" /> の間）がある。<InlineMath math="0 < |\xi - a| < |x - a|" /> より</p>
                <BlockMath math="\begin{aligned} \left|\frac{R(x)}{(x - a)^n}\right| &= \frac{|R'(\xi)|}{|x - a|^{n-1}} \\ &\le \frac{|R'(\xi)|}{|\xi - a|^{n-1}} \to 0 \quad (x \to a) \end{aligned}" />
                <p className="mt-2">となり、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.3-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (極限の計算)">
                <p><InlineMath math="\sin x" /> は <InlineMath math="C^{\infty}" /> であり、<InlineMath math="x^4" /> の項は現れないので、</p>
                <BlockMath math="\sin x = x - \dfrac{x^3}{6} + \dfrac{x^5}{120} + o(x^5)" />
                <p className="mt-2">(<InlineMath math="x \to 0" />) と展開できる。したがって、</p>
                <BlockMath math="\lim_{x \to 0}\frac{\sin x - x + x^3/6}{x^5} = \frac{1}{120}" />
            </ContentBox>

            <p className="leading-relaxed">
                次に、「高階導関数による極値判定」についての命題を述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (高階導関数による極値判定)">
                <p><InlineMath math="f" /> が <InlineMath math="a" /> で <InlineMath math="m" /> 階微分可能（<InlineMath math="m \ge 2" />）で、<InlineMath math="f'(a) = \cdots = f^{(m-1)}(a) = 0" />、<InlineMath math="f^{(m)}(a) \neq 0" /> であるとする。<InlineMath math="m" /> が偶数ならば <InlineMath math="f" /> は <InlineMath math="a" /> で極値をとり、<InlineMath math="f^{(m)}(a) > 0" /> なら極小、<InlineMath math="f^{(m)}(a) < 0" /> なら極大である。<InlineMath math="m" /> が奇数ならば <InlineMath math="f" /> は <InlineMath math="a" /> で極値をとらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.3-2 により、</p>
                <BlockMath math="f(x) - f(a) = (x - a)^m\left(\dfrac{f^{(m)}(a)}{m!} + \varepsilon(x)\right)" />
                <p className="mt-2">（<InlineMath math="\varepsilon(x) \to 0" />）と書ける。<InlineMath math="a" /> の近くでは括弧の中の符号は <InlineMath math="f^{(m)}(a)" /> の符号に等しい。<InlineMath math="m" /> が偶数ならば <InlineMath math="(x - a)^m > 0" /> であるから、<InlineMath math="f(x) - f(a)" /> は <InlineMath math="a" /> の近くで <InlineMath math="f^{(m)}(a)" /> と同じ符号をもち、極値となる。<InlineMath math="m" /> が奇数ならば <InlineMath math="(x - a)^m" /> は <InlineMath math="a" /> の左右で符号が異なるので、<InlineMath math="f(x) - f(a)" /> も符号を変え、極値とならない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.3-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-4 (極値判定)">
                <p><InlineMath math="f(x) = x^4" /> は <InlineMath math="f'(0) = f''(0) = f'''(0) = 0" />、<InlineMath math="f^{(4)}(0) = 24 > 0" /> より <InlineMath math="x = 0" /> で極小である。<InlineMath math="f(x) = x^3" /> は <InlineMath math="f'(0) = f''(0) = 0" />、<InlineMath math="f'''(0) = 6 \neq 0" /> で <InlineMath math="m = 3" /> が奇数であるから、極値をとらない。<InlineMath math="f(x) = x^2 - \cos x + 1" /> は <InlineMath math="f'(0) = 0" />、<InlineMath math="f''(0) = 2 + \cos 0 = 3 > 0" /> より <InlineMath math="x = 0" /> で極小である。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テイラー展開と解析関数</h2>

            <p>
                誤差である剰余項 <InlineMath math="R_n(x)" /> を評価し、<InlineMath math="n \to \infty" /> の極限で <InlineMath math="R_n(x) \to 0" /> になることが証明できれば、最初の多項式近似は無限項の「ベキ級数」となり、元あった関数と完全に一致します。これを<strong>テイラー展開</strong>（点 <InlineMath math="a=0" /> の場合はマクローリン展開）と呼びます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (剰余項の上界評価)">
                <p><InlineMath math="f" /> が <InlineMath math="a" /> と <InlineMath math="x" /> を含む区間で <InlineMath math="n + 1" /> 回微分可能で、その区間で <InlineMath math="|f^{(n+1)}| \le M" /> ならば、<InlineMath math="n" /> 次テイラー多項式による近似の剰余 <InlineMath math="R_n(x)" /> は <InlineMath math="|R_n(x)| \le \dfrac{M|x - a|^{n+1}}{(n + 1)!}" /> をみたす。特に、<InlineMath math="e^x" />、<InlineMath math="\sin x" />、<InlineMath math="\cos x" /> については、任意の <InlineMath math="x" /> で <InlineMath math="a = 0" /> のとき <InlineMath math="R_n(x) \to 0" /> (<InlineMath math="n \to \infty" />) となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は、ラグランジュ型剰余項</p>
                <BlockMath math="R_n(x) = \dfrac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n+1}" />
                <p className="mt-2">から直ちに従う。後半は、<InlineMath math="\sin x" />、<InlineMath math="\cos x" /> では <InlineMath math="M = 1" />、<InlineMath math="e^x" /> では <InlineMath math="M = e^{|x|}" /> とでき、<InlineMath math="\dfrac{|x|^n}{n!} \to 0" /> を示せばよい。<InlineMath math="a_n = |x|^n/n!" /> とおくと <InlineMath math="a_{n+1} = \dfrac{|x|}{n + 1}a_n" /> であり、<InlineMath math="n + 1 > 2|x|" /> をみたす <InlineMath math="n" /> では <InlineMath math="a_{n+1} < \dfrac{1}{2}a_n" /> となるので、<InlineMath math="a_n \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.3-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-5 (<InlineMath math="\sin x" /> のテイラー展開の収束)</span>}>
                <p><InlineMath math="|R_n(x)| \le \dfrac{|x|^{n+1}}{(n + 1)!} \to 0" /> であるから、すべての <InlineMath math="x" /> について</p>
                <BlockMath math="\sin x = \sum_{k=0}^{\infty}\frac{(-1)^k x^{2k+1}}{(2k + 1)!}" />
                <p className="mt-2"><InlineMath math="x = 0.1" /> のとき、</p>
                <BlockMath math="\sin 0.1 \approx 0.1 - \dfrac{0.001}{6} \approx 0.0998333" />
                <p className="mt-2">であり、誤差は <InlineMath math="\dfrac{0.1^5}{5!} < 10^{-7}" /> で抑えられる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-6 (テイラー級数が元の関数に収束しない例)">
                <p><InlineMath math="f(x) = e^{-1/x^2}" /> (<InlineMath math="x \neq 0" />)、<InlineMath math="f(0) = 0" /> とする。<InlineMath math="x \neq 0" /> では帰納法により <InlineMath math="f^{(n)}(x) = p_n(1/x)e^{-1/x^2}" />（<InlineMath math="p_n" /> は多項式）と書ける。任意の <InlineMath math="k" /> について</p>
                <BlockMath math="\lim_{x \to 0}\frac{e^{-1/x^2}}{x^k} = 0" />
                <p className="mt-2">であるから（<InlineMath math="t = 1/|x|" /> とおくと <InlineMath math="t^k e^{-t^2} \to 0" />）、</p>
                <BlockMath math="f^{(n)}(0) = \lim_{h \to 0}\frac{p_{n-1}(1/h)e^{-1/h^2}}{h} = 0" />
                <p className="mt-2">が帰納的に従う。したがって <InlineMath math="f" /> のテイラー級数は恒等的に <InlineMath math="0" /> であり、<InlineMath math="x \neq 0" /> では <InlineMath math="f(x) \neq 0" /> であるから元の関数に一致しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「無限回の微分可能性と解析性」について補足しておきます。
            </p>

            <ContentBox type="remark" title="無限回の微分可能性と解析性">
                <p>実数の世界では、<b>テイラー級数が収束しても、元の関数に一致するとは限りません</b>。何回でも微分できる関数を <InlineMath math="C^{\infty}" /> 関数と呼びますが、<InlineMath math="C^{\infty}" /> 関数の集合の中で、テイラー級数が元の関数に一致する関数だけを特別に<b>解析関数</b>（analytic function）と呼びます。Example 6.3-6 は、<InlineMath math="C^{\infty}" /> でありながら解析的でない関数の例です。</p>
                <p className="mt-2">テイラー級数の収束と元の関数との一致は別の問題であり、その扱いは §8.3 の実解析的関数の概念に続きます。また、剰余項を積分で表す形は §11.3 で扱います。</p>
            </ContentBox>

            <p>
                以上で、関数の局所的な「情報（微分係数）」を使って大域的な「値」を近似する最も強力な構造、テイラーの定理の議論を終えます。
                次節 §6.4 では、微分理論の応用として直感的に非常に馴染み深い「ロピタルの定理」の厳密な証明を行います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>テイラーの定理は、平均値定理を高階微分による多項式近似へと一般化したものである。</li>
                    <li>多項式として近似した際の誤差（ラグランジュの剰余項）は、平均値定理を用いて厳密に評価できる。</li>
                    <li>無限回微分可能な関数（<InlineMath math="C^{\infty}" />）であっても、すべての関数がテイラー級数展開できるわけではない（例：<InlineMath math="e^{-1/x^2}" />）。剰余項がゼロに収束する関数を解析的と呼ぶ。</li>
                    <li>ラグランジュ型・ペアノ型の剰余項により、近似の誤差評価と極値判定ができる。<InlineMath math="e^{-1/x^2}" /> はテイラー級数が元の関数に一致しない例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
