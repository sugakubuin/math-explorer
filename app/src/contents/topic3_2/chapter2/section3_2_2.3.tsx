import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HolomorphicFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                複素関数の微分を、実数の場合と同じく差分商の極限として定義します。定義の形は同じでも、<InlineMath math="h \to 0" /> が平面上のあらゆる方向からの近づき方を含むため、複素微分可能性は実の微分可能性よりはるかに強い条件になります。本節では複素微分と正則関数を定義し、正則関数の最も重要な例である冪級数を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">以後の理論では、1点だけで微分できることよりも、開集合全体で微分できることが重要になります。まず1点での定義を述べ、次に開集合上の正則性を定め、最後に冪級数という豊富な例を手に入れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">複素微分</h2>

            <p>
                差分商の極限が存在することを、複素微分可能性と定めます。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (複素微分可能性)">
                <p><InlineMath math="U" /> を開集合とし、<InlineMath math="f : U \to \mathbb{C}" />、<InlineMath math="a \in U" /> とする。極限</p>
                <BlockMath math="f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}" />
                <p className="mt-2">が存在するとき（<InlineMath math="h" /> は <InlineMath math="0" /> でない複素数）、<InlineMath math="f" /> は <InlineMath math="a" /> で<b>複素微分可能（complex differentiable）</b>であるといい、<InlineMath math="f'(a)" /> を <InlineMath math="a" /> における<b>微分係数（derivative）</b>という。<InlineMath math="U" /> の各点で複素微分可能なとき、<InlineMath math="z \mapsto f'(z)" /> を <InlineMath math="f" /> の<b>導関数</b>といい、<InlineMath math="f'" /> または <InlineMath math="df/dz" /> で表す。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.3-1 (<InlineMath math="z^n" /> と <InlineMath math="\overline{z}" />)</span>}>
                <p><InlineMath math="n \ge 1" /> とする。二項展開より</p>
                <BlockMath math="\frac{(a + h)^n - a^n}{h} = na^{n-1} + \binom{n}{2}a^{n-2}h + \cdots + h^{n-1}" />
                <p className="mt-2">であり、<InlineMath math="h \to 0" /> で <InlineMath math="na^{n-1}" /> に近づく。よって <InlineMath math="z^n" /> はすべての点で複素微分可能で <InlineMath math="(z^n)' = nz^{n-1}" /> である。一方 <InlineMath math="f(z) = \overline{z}" /> では、差分商は <InlineMath math="\overline{h}/h" /> である。Example 2.2-3 で見たように、<InlineMath math="h" /> が実数なら <InlineMath math="1" />、純虚数なら <InlineMath math="-1" /> なので、<InlineMath math="h \to 0" /> の極限は存在しない。よって <InlineMath math="\overline{z}" /> はどの点でも複素微分可能でない。</p>

            </ContentBox>

            <p>
                微分の計算規則は、実数の場合と同じ形で成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (微分の計算規則)">
                <p><InlineMath math="f" />、<InlineMath math="g" /> が <InlineMath math="a" /> で複素微分可能なら、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は <InlineMath math="a" /> で連続である。</p>
                <p className="mt-2">(2) <InlineMath math="f \pm g" />、<InlineMath math="fg" /> は <InlineMath math="a" /> で複素微分可能で、<InlineMath math="(f \pm g)'(a) = f'(a) \pm g'(a)" />、<InlineMath math="(fg)'(a) = f'(a)g(a) + f(a)g'(a)" /> である。<InlineMath math="g(a) \neq 0" /> なら <InlineMath math="f/g" /> も <InlineMath math="a" /> で複素微分可能で、<InlineMath math="(f/g)'(a) = (f'(a)g(a) - f(a)g'(a))/g(a)^2" /> である。</p>
                <p className="mt-2">(3) （連鎖律）<InlineMath math="f" /> が <InlineMath math="a" /> で、<InlineMath math="h" /> が <InlineMath math="f(a)" /> で複素微分可能なら、<InlineMath math="h \circ f" /> は <InlineMath math="a" /> で複素微分可能で、<InlineMath math="(h \circ f)'(a) = h'(f(a))f'(a)" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が <InlineMath math="a" /> で複素微分可能であることは、<InlineMath math="f(a + k) = f(a) + f'(a)k + \varepsilon(k)k" />、<InlineMath math="\varepsilon(k) \to 0" />（<InlineMath math="k \to 0" />）と書けることと同値である（<InlineMath math="\varepsilon(k)" /> は差分商と <InlineMath math="f'(a)" /> の差、<InlineMath math="\varepsilon(0) = 0" /> とおく）。</p>
                <p className="mt-2">(1) この式で <InlineMath math="k \to 0" /> とすれば <InlineMath math="f(a + k) \to f(a)" /> である。</p>
                <p className="mt-2">(2) 和は極限の線形性による。積は</p>
                <BlockMath math="\begin{aligned} &\frac{f(a + k)g(a + k) - f(a)g(a)}{k} \\ &\quad = \frac{f(a + k) - f(a)}{k}g(a + k) \\ &\qquad + f(a)\frac{g(a + k) - g(a)}{k} \end{aligned}" />
                <p className="mt-2">と変形し、(1) より <InlineMath math="g(a + k) \to g(a)" /> を用いる。商は、<InlineMath math="1/g" /> の差分商が <InlineMath math="-(g(a + k) - g(a))/(k\,g(a + k)g(a)) \to -g'(a)/g(a)^2" /> となることから、積の公式に帰着する。</p>
                <p className="mt-2">(3) <InlineMath math="b = f(a)" /> とし、<InlineMath math="h(b + l) = h(b) + h'(b)l + \eta(l)l" />、<InlineMath math="\eta(l) \to 0" />、<InlineMath math="\eta(0) = 0" /> と書く。<InlineMath math="l = f(a + k) - f(a)" /> を代入すると</p>
                <BlockMath math="\begin{aligned} \frac{h(f(a + k)) - h(f(a))}{k} &= \bigl(h'(b) + \eta(l)\bigr) \\ &\quad \times \frac{f(a + k) - f(a)}{k} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="k \to 0" /> のとき (1) より <InlineMath math="l \to 0" /> なので <InlineMath math="\eta(l) \to 0" /> であり、右辺は <InlineMath math="h'(b)f'(a)" /> に近づく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                複素微分可能性が1点だけで成り立つこともありますが、それは特殊な状況です。
            </p>

            <ContentBox type="remark" title="実の微分との違い">
                <p>実関数の微分では <InlineMath math="h" /> は数直線上を左右から <InlineMath math="0" /> に近づくだけですが、複素微分では <InlineMath math="h" /> は平面上のあらゆる方向から <InlineMath math="0" /> に近づきます。<InlineMath math="\overline{z}" /> は <InlineMath math="x" /> と <InlineMath math="y" /> について何回でも偏微分できる関数ですが、複素微分はどこでもできません。また <InlineMath math="f(z) = |z|^2 = z\overline{z}" /> は、<InlineMath math="a = 0" /> では差分商 <InlineMath math="|h|^2/h = \overline{h}" /> が <InlineMath math="0" /> に近づくので <InlineMath math="f'(0) = 0" /> ですが、<InlineMath math="a \neq 0" /> では差分商が <InlineMath math="\overline{a} + a\overline{h}/h + \overline{h}" /> となり、<InlineMath math="\overline{h}/h" /> の項のために極限をもちません。このように、1点だけで複素微分可能な関数もありますが、そのような関数には複素解析の理論は適用できません。理論の対象は、次に定義するように開集合の各点で複素微分可能な関数です。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">方向によらず同じ極限になるという条件が、どれほど強いものかは、後の章で次々に明らかになります。たとえば、一度微分できるだけで何回でも微分できるようになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">正則関数</h2>

            <p>
                開集合の各点で複素微分可能であることを、正則であるといいます。
            </p>

            <ContentBox type="definition" title="Definition 2.3-2 (正則関数と整関数)">
                <p>開集合 <InlineMath math="U" /> の各点で複素微分可能な関数 <InlineMath math="f : U \to \mathbb{C}" /> を、<InlineMath math="U" /> 上の<b>正則関数（holomorphic function）</b>という。<InlineMath math="f" /> が点 <InlineMath math="a" /> で正則であるとは、<InlineMath math="a" /> のある近傍で正則であることをいう。<InlineMath math="\mathbb{C}" /> 全体で正則な関数を<b>整関数（entire function）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (多項式と有理関数)">
                <p>Example 2.3-1 と Proposition 2.3-1 より、多項式は整関数であり、<InlineMath math="(a_n z^n + \cdots + a_1 z + a_0)' = na_n z^{n-1} + \cdots + a_1" /> である。有理関数 <InlineMath math="1/(z^2 + 1)" /> は、分母が <InlineMath math="0" /> になる <InlineMath math="z = \pm i" /> を除いた開集合 <InlineMath math="\mathbb{C} \setminus \{\pm i\}" /> 上で正則であり、商の微分公式より</p>
                <BlockMath math="\left(\frac{1}{z^2 + 1}\right)' = \frac{-2z}{(z^2 + 1)^2}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">冪級数</h2>

            <p>
                多項式を無限次に拡張した冪級数は、正則関数の最も重要な例です。Chapter 5 では、逆にすべての正則関数が局所的に冪級数で表されることを示します。
            </p>

            <ContentBox type="definition" title="Definition 2.3-3 (冪級数と収束半径)">
                <p>複素数列 <InlineMath math="a_n" /> と点 <InlineMath math="c" /> に対し、<InlineMath math="\displaystyle \sum_{n=0}^{\infty} a_n (z - c)^n" /> の形の級数を、<InlineMath math="c" /> を中心とする<b>冪級数（power series）</b>という。数列 <InlineMath math="|a_n| r^n" /> が有界となるような <InlineMath math="r \ge 0" /> の上限 <InlineMath math="R" />（<InlineMath math="0 \le R \le \infty" />）を、この冪級数の<b>収束半径（radius of convergence）</b>という。<InlineMath math="D(c, R)" /> を<b>収束円</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (収束半径の例)">
                <p><InlineMath math="\sum z^n/2^n" /> では <InlineMath math="|a_n| r^n = (r/2)^n" /> は <InlineMath math="r \le 2" /> で有界、<InlineMath math="r > 2" /> で非有界なので <InlineMath math="R = 2" /> である。<InlineMath math="\sum z^n/n!" /> では任意の <InlineMath math="r" /> について <InlineMath math="r^n/n! \to 0" /> なので有界であり、<InlineMath math="R = \infty" /> である。<InlineMath math="\sum n! z^n" /> では任意の <InlineMath math="r > 0" /> について <InlineMath math="n! r^n \to \infty" /> なので、<InlineMath math="R = 0" /> である。</p>

            </ContentBox>

            <p>
                収束半径という名前は、次の命題によって正当化されます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (収束円と比判定)">
                <p>冪級数 <InlineMath math="\sum a_n (z - c)^n" /> の収束半径を <InlineMath math="R" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="|z - c| < R" /> なら絶対収束し、<InlineMath math="|z - c| > R" /> なら発散する。</p>
                <p className="mt-2">(2) <InlineMath math="0 < r < R" /> なら、<InlineMath math="\overline{D}(c, r)" /> 上で一様収束する。</p>
                <p className="mt-2">(3) 十分大きな <InlineMath math="n" /> で <InlineMath math="a_n \neq 0" /> であり、<InlineMath math="|a_n/a_{n+1}| \to L" />（<InlineMath math="0 \le L \le \infty" />）ならば <InlineMath math="R = L" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) <InlineMath math="r < R" /> とし、<InlineMath math="r < \rho < R" /> で <InlineMath math="|a_n| \rho^n \le M" />（すべての <InlineMath math="n" />）となる <InlineMath math="\rho" /> をとる（上限の定義から存在する）。<InlineMath math="|z - c| \le r" /> なら</p>
                <BlockMath math="|a_n (z - c)^n| \le |a_n| \rho^n \left(\frac{r}{\rho}\right)^n \le M\left(\frac{r}{\rho}\right)^n" />
                <p className="mt-2">であり、<InlineMath math="\sum M (r/\rho)^n" /> は収束する等比級数である。M 判定法より <InlineMath math="\overline{D}(c, r)" /> 上で絶対かつ一様に収束する。<InlineMath math="|z - c| < R" /> を満たす <InlineMath math="z" /> は、<InlineMath math="r = |z - c|" /> ととれば絶対収束する。<InlineMath math="|z - c| > R" /> なら、<InlineMath math="R" /> の定義より <InlineMath math="|a_n (z - c)^n|" /> は有界でなく、とくに <InlineMath math="0" /> に収束しないので、級数は発散する（Example 2.2-2 の議論）。</p>
                <p className="mt-2">(3) <InlineMath math="0 < r < L" /> なら <InlineMath math="|a_{n+1}| r^{n+1}/(|a_n| r^n) = r|a_{n+1}/a_n| \to r/L < 1" /> なので、十分大きな <InlineMath math="n" /> から先は <InlineMath math="|a_n| r^n" /> は減少し、有界である。よって <InlineMath math="R \ge r" /> である。<InlineMath math="r > L" /> なら同じ比は <InlineMath math="r/L > 1" /> に近づくので、ある <InlineMath math="q > 1" /> と <InlineMath math="N" /> について <InlineMath math="n \ge N" /> で <InlineMath math="|a_{n+1}| r^{n+1} \ge q|a_n| r^n" /> となり、<InlineMath math="|a_n| r^n \ge q^{n-N}|a_N| r^N \to \infty" /> である。よって <InlineMath math="R \le r" /> である。<InlineMath math="r" /> は任意なので <InlineMath math="R = L" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                次の定理は、冪級数が収束円の中で正則であり、多項式と同じように項ごとに微分できることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (冪級数の項別微分)">
                <p>冪級数 <InlineMath math="\displaystyle f(z) = \sum_{n=0}^{\infty} a_n (z - c)^n" /> の収束半径を <InlineMath math="R > 0" /> とする。このとき項別に微分した冪級数 <InlineMath math="\displaystyle \sum_{n=1}^{\infty} n a_n (z - c)^{n-1}" /> の収束半径も <InlineMath math="R" /> であり、<InlineMath math="f" /> は <InlineMath math="D(c, R)" /> 上で正則で</p>
                <BlockMath math="f'(z) = \sum_{n=1}^{\infty} n a_n (z - c)^{n-1}" />
                <p className="mt-2">が成り立つ。したがって <InlineMath math="f" /> は <InlineMath math="D(c, R)" /> 上で何回でも複素微分可能であり、<InlineMath math="a_n = f^{(n)}(c)/n!" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c = 0" /> としてよい。まず <InlineMath math="0 < r < R" /> に対し <InlineMath math="\sum n^2 |a_n| r^n < \infty" /> を示す。<InlineMath math="r < \rho < R" />、<InlineMath math="|a_n| \rho^n \le M" /> となる <InlineMath math="\rho" /> をとると <InlineMath math="n^2 |a_n| r^n \le M n^2 (r/\rho)^n" /> であり、比判定によりこの右辺の和は収束する。これより <InlineMath math="\sum n|a_n| r^{n-1}" /> も収束するので、項別微分した級数の収束半径は <InlineMath math="R" /> 以上である。逆に <InlineMath math="n \ge 1" /> で <InlineMath math="|a_n| r^n \le r \cdot n|a_n| r^{n-1}" /> なので、項別微分した級数の収束半径は <InlineMath math="R" /> 以下である。</p>
                <p className="mt-2"><InlineMath math="g(z) = \sum n a_n z^{n-1}" /> とおき、<InlineMath math="|z| < r < R" /> を固定する。<InlineMath math="0 < |h| < r - |z|" /> のとき</p>
                <BlockMath math="\begin{aligned} &\frac{f(z + h) - f(z)}{h} - g(z) \\ &\quad = \sum_{n=2}^{\infty} a_n \left(\frac{(z + h)^n - z^n}{h} - nz^{n-1}\right) \end{aligned}" />
                <p className="mt-2">である。二項展開より括弧の中は <InlineMath math="\displaystyle \sum_{k=2}^{n} \binom{n}{k} z^{n-k} h^{k-1}" /> であり、<InlineMath math="k \ge 2" /> に対して <InlineMath math="\binom{n}{k} = \frac{n(n-1)}{k(k-1)}\binom{n-2}{k-2} \le \frac{n(n-1)}{2}\binom{n-2}{k-2}" /> なので、</p>
                <BlockMath math="\begin{aligned} &\left|\sum_{k=2}^{n} \binom{n}{k} z^{n-k} h^{k-1}\right| \\ &\quad \le |h|\frac{n(n-1)}{2}\sum_{k=2}^{n}\binom{n-2}{k-2}|z|^{n-k}|h|^{k-2} \\ &\quad = |h|\frac{n(n-1)}{2}(|z| + |h|)^{n-2} \\ &\quad \le |h|\,n^2 r^{n-2} \end{aligned}" />
                <p className="mt-2">である。したがって</p>
                <BlockMath math="\left|\frac{f(z + h) - f(z)}{h} - g(z)\right| \le |h|\sum_{n=2}^{\infty} n^2 |a_n| r^{n-2}" />
                <p className="mt-2">であり、右辺の和は有限なので <InlineMath math="h \to 0" /> で <InlineMath math="0" /> に近づく。よって <InlineMath math="f'(z) = g(z)" /> である。</p>
                <p className="mt-2"><InlineMath math="f'" /> もまた収束半径 <InlineMath math="R" /> の冪級数なので、同じ議論を繰り返して <InlineMath math="f" /> は何回でも微分でき、<InlineMath math="\displaystyle f^{(k)}(z) = \sum_{n \ge k} n(n-1)\cdots(n-k+1) a_n z^{n-k}" /> である。<InlineMath math="z = 0" /> を代入すると <InlineMath math="f^{(k)}(0) = k!\,a_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                項別微分を使うと、既知の冪級数から新しい冪級数を作れます。
            </p>

            <ContentBox type="example" title="Example 2.3-4 (等比級数の項別微分)">
                <p>Example 2.2-2 より <InlineMath math="|z| < 1" /> で <InlineMath math="\displaystyle 1/(1 - z) = \sum_{n=0}^{\infty} z^n" /> であり、この冪級数の収束半径は <InlineMath math="1" /> である。Theorem 2.3-1 より両辺を微分でき、左辺の導関数は商の微分公式より <InlineMath math="1/(1 - z)^2" /> なので</p>
                <BlockMath math="\begin{aligned} \frac{1}{(1 - z)^2} &= \sum_{n=1}^{\infty} nz^{n-1} \\ &= \sum_{n=0}^{\infty} (n + 1)z^n \qquad (|z| < 1) \end{aligned}" />
                <p className="mt-2">を得る。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複素微分可能性は差分商の極限で定義され、和・積・商・合成の微分公式は実数の場合と同じ形で成り立つ。</li>
                    <li><InlineMath math="\overline{z}" /> はどこでも複素微分可能でなく、<InlineMath math="|z|^2" /> は原点でのみ複素微分可能である。</li>
                    <li>開集合の各点で複素微分可能な関数を正則関数、<InlineMath math="\mathbb{C}" /> 全体で正則な関数を整関数という。</li>
                    <li>冪級数は収束円の内部で絶対収束し、正則であって項別に微分でき、係数は <InlineMath math="a_n = f^{(n)}(c)/n!" /> で与えられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
