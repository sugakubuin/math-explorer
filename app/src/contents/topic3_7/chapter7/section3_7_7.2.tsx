import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CharacteristicFunctionMoments() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                モーメント母関数と同じく、特性関数の原点での微分係数からモーメントが得られます。ただし特性関数は常に存在する代わりに、何回でも微分できるとは限らず、微分できる回数は存在するモーメントの次数と結びついています。この節では、モーメントが存在すれば特性関数が微分可能であることと、原点のまわりのテイラー展開を示します。この展開が、大数の法則（§8.2）と中心極限定理（§9.1）の証明の核心になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分とモーメント</h2>

            <p className="leading-relaxed">
                <InlineMath math="E[e^{itX}]" /> を <InlineMath math="t" /> で形式的に微分すると <InlineMath math="E[iXe^{itX}]" /> になります。この微分と期待値の交換を、優収束定理で正当化します。支配関数を作るのに、実数 <InlineMath math="y" /> についての評価 <InlineMath math="\displaystyle |e^{iy} - 1| = |\int_0^y ie^{is}\,ds| \le |y|" /> を使います。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (特性関数の微分とモーメント)">
                <p><InlineMath math="E|X|^n < \infty" /> なら、<InlineMath math="\varphi = \varphi_X" /> は <InlineMath math="C^n" /> 級で、<InlineMath math="k = 1, \ldots, n" /> について</p>
                <BlockMath math="\varphi^{(k)}(t) = i^k E[X^k e^{itX}]" />
                <p>が成り立つ。とくに <InlineMath math="E[X^k] = \varphi^{(k)}(0)/i^k" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k - 1" /> まで成り立つとし（<InlineMath math="k = 1" /> では <InlineMath math="\varphi^{(0)} = \varphi" />）、<InlineMath math="h \ne 0" /> とすると</p>
                <BlockMath math="\begin{aligned} &\frac{\varphi^{(k-1)}(t + h) - \varphi^{(k-1)}(t)}{h} \\ &= i^{k-1}E\Big[X^{k-1}e^{itX}\,\frac{e^{ihX} - 1}{h}\Big] \end{aligned}" />
                <p>である。被積分関数の絶対値は <InlineMath math="|X|^{k-1} \cdot |hX|/|h| = |X|^k" /> 以下で、<InlineMath math="E|X|^k < \infty" />（リアプノフの不等式、Proposition 3.4-1）なので可積分である。また <InlineMath math="h \to 0" /> で被積分関数は <InlineMath math="X^{k-1}e^{itX} \cdot iX" /> に各点で収束する。0 に収束する任意の列 <InlineMath math="h_m" /> に優収束定理を適用すると、<InlineMath math="\varphi^{(k)}(t) = i^k E[X^k e^{itX}]" /> を得る。<InlineMath math="\varphi^{(k)}" /> の連続性は、<InlineMath math="|X^k e^{i(t+h)X} - X^k e^{itX}| \le 2|X|^k" /> と優収束定理から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ポアソン分布で平均と分散を求めてみます。§3.4 でモーメント母関数から求めたのと同じ結果が、特性関数からも得られます。
            </p>

            <ContentBox type="example" title="Example 7.2-1 (ポアソン分布の平均と分散)">
                <p><InlineMath math="X \sim \mathrm{Po}(\lambda)" /> のすべてのモーメントは有限で、<InlineMath math="\varphi(t) = e^{\lambda(e^{it} - 1)}" /> である（Example 7.1-1）。微分すると</p>
                <BlockMath math="\begin{aligned} \varphi'(t) &= i\lambda e^{it}\varphi(t), \\ \varphi''(t) &= \big(-\lambda e^{it} - \lambda^2 e^{2it}\big)\varphi(t) \end{aligned}" />
                <p>である。Theorem 7.2-1 より <InlineMath math="E[X] = \varphi'(0)/i = \lambda" />、<InlineMath math="E[X^2] = -\varphi''(0) = \lambda + \lambda^2" /> であり、<InlineMath math="\mathrm{Var}(X) = \lambda" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-2 (正規分布の偶数次モーメント)">
                <p><InlineMath math="Z \sim \mathcal{N}(0, 1)" /> のすべてのモーメントは有限である。<InlineMath math="\varphi(t) = e^{-t^2/2}" /> のべき級数展開</p>
                <BlockMath math="e^{-t^2/2} = \sum_{n=0}^\infty \frac{(-1)^n}{2^n n!}t^{2n}" />
                <p>の係数は <InlineMath math="\varphi^{(k)}(0)/k!" /> に等しいので、奇数次の微分係数は 0 で、<InlineMath math="\varphi^{(2n)}(0) = (-1)^n(2n)!/(2^n n!)" /> である。Theorem 7.2-1 より、<InlineMath math="i^{2n} = (-1)^n" /> に注意すると</p>
                <BlockMath math="E[Z^{2n}] = \frac{(2n)!}{2^n n!} = (2n - 1)!!" />
                <p>となり、<InlineMath math="E[Z^{2n+1}] = 0" /> である。たとえば <InlineMath math="E[Z^4] = 3" />、<InlineMath math="E[Z^6] = 15" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テイラー展開</h2>

            <p className="leading-relaxed">
                極限定理の証明では、<InlineMath math="t" /> が小さいときの <InlineMath math="\varphi(t)" /> の振る舞いを、剰余項まで含めて正確に評価する必要があります。その基礎は、関数 <InlineMath math="e^{ix}" /> のテイラー展開の剰余の評価です。2 通りの評価の小さい方を使えることが重要で、<InlineMath math="x" /> が小さいときは 1 つ目、大きいときは 2 つ目が有効です。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 7.2-1 (<InlineMath math="e^{ix}" /> の剰余評価)</span>}>
                <p>実数 <InlineMath math="x" /> と整数 <InlineMath math="n \ge 0" /> について</p>
                <BlockMath math="\begin{aligned} &\Big|e^{ix} - \sum_{k=0}^n \frac{(ix)^k}{k!}\Big| \\ &\le \min\Big(\frac{|x|^{n+1}}{(n+1)!},\ \frac{2|x|^n}{n!}\Big) \end{aligned}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺の絶対値の中身を <InlineMath math="R_n(x)" /> とおく。まず</p>
                <BlockMath math="R_n(x) = \frac{i^{n+1}}{n!}\int_0^x (x - s)^n e^{is}\,ds" />
                <p>を帰納法で示す。<InlineMath math="n = 0" /> では <InlineMath math="\displaystyle e^{ix} - 1 = i\int_0^x e^{is}\,ds" /> である。部分積分により</p>
                <BlockMath math="\begin{aligned} &\int_0^x (x - s)^n e^{is}\,ds \\ &= \frac{x^{n+1}}{n+1} + \frac{i}{n+1}\int_0^x (x - s)^{n+1}e^{is}\,ds \end{aligned}" />
                <p>なので、両辺に <InlineMath math="i^{n+1}/n!" /> を掛けると、<InlineMath math="n" /> での表示から <InlineMath math="R_n(x) - (ix)^{n+1}/(n+1)!" /> が <InlineMath math="n + 1" /> での表示に等しいことがわかる。これは <InlineMath math="R_{n+1}(x)" /> の定義そのものである。</p>
                <p>第 1 の評価は <InlineMath math="|e^{is}| = 1" /> より <InlineMath math="\displaystyle |R_n(x)| \le \frac{1}{n!}\big|\int_0^x |x - s|^n\,ds\big| = \frac{|x|^{n+1}}{(n+1)!}" /> となる。第 2 の評価は、<InlineMath math="n = 0" /> では <InlineMath math="|e^{ix} - 1| \le 2" /> である。<InlineMath math="n \ge 1" /> では <InlineMath math="\displaystyle \frac{(ix)^n}{n!} = \frac{i^n}{(n-1)!}\int_0^x (x - s)^{n-1}\,ds" /> なので</p>
                <BlockMath math="\begin{aligned} R_n(x) &= R_{n-1}(x) - \frac{(ix)^n}{n!} \\ &= \frac{i^n}{(n-1)!}\int_0^x (x - s)^{n-1}(e^{is} - 1)\,ds \end{aligned}" />
                <p>であり、<InlineMath math="|e^{is} - 1| \le 2" /> より <InlineMath math="|R_n(x)| \le \frac{2}{(n-1)!} \cdot \frac{|x|^n}{n} = \frac{2|x|^n}{n!}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この補題で <InlineMath math="x = tX" /> とおいて期待値をとれば、特性関数のテイラー展開が得られます。<InlineMath math="n" /> 次のモーメントしか仮定しないので、剰余は <InlineMath math="O(|t|^{n+1})" /> ではなく <InlineMath math="o(|t|^n)" /> になります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (特性関数のテイラー展開)">
                <p><InlineMath math="E|X|^n < \infty" /> なら、<InlineMath math="t \to 0" /> のとき</p>
                <BlockMath math="\varphi_X(t) = \sum_{k=0}^n \frac{(it)^k}{k!}E[X^k] + o(|t|^n)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 7.2-1 で <InlineMath math="x = tX" /> とおき、期待値をとって <InlineMath math="|E[Z]| \le E|Z|" /> を使うと</p>
                <BlockMath math="\begin{aligned} &\frac{1}{|t|^n}\Big|\varphi_X(t) - \sum_{k=0}^n \frac{(it)^k}{k!}E[X^k]\Big| \\ &\le E\Big[\min\Big(\frac{|t||X|^{n+1}}{(n+1)!},\ \frac{2|X|^n}{n!}\Big)\Big] \end{aligned}" />
                <p>となる。右辺の被積分関数は <InlineMath math="2|X|^n/n!" />（可積分）で抑えられ、<InlineMath math="t \to 0" /> で各点で 0 に収束するので、優収束定理より右辺は 0 に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                中心極限定理で使うのは <InlineMath math="n = 2" /> の場合です。
            </p>

            <ContentBox type="example" title="Example 7.2-3 (平均 0、分散有限の場合)">
                <p><InlineMath math="E[X] = 0" />、<InlineMath math="E[X^2] = \sigma^2 < \infty" /> なら、Theorem 7.2-2 より</p>
                <BlockMath math="\varphi_X(t) = 1 - \frac{\sigma^2 t^2}{2} + o(t^2) \quad (t \to 0)" />
                <p>である。たとえば <InlineMath math="X \sim U(-1, 1)" /> では <InlineMath math="\sigma^2 = 1/3" /> で、<InlineMath math="\sin t/t = 1 - t^2/6 + t^4/120 - \cdots" /> の最初の 2 項は確かに <InlineMath math="1 - \sigma^2t^2/2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分可能性とモーメントの存在</h2>

            <p className="leading-relaxed">
                Theorem 7.2-1 の逆向きの主張として、特性関数が原点で 2 回微分可能なら、2 次モーメントが有限であることがわかります。証明では、<InlineMath math="1 - \cos(hX)" /> が非負であることを利用して、ファトゥの補題を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (2 回微分可能性と 2 次モーメント)">
                <p><InlineMath math="\varphi = \varphi_X" /> が <InlineMath math="t = 0" /> で 2 回微分可能なら、<InlineMath math="E[X^2] < \infty" /> であり、<InlineMath math="E[X^2] = -\varphi''(0)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi''(0)" /> が存在するので、<InlineMath math="\varphi'" /> は 0 の近くで存在する。実部と虚部それぞれにロピタルの定理を適用すると</p>
                <BlockMath math="\begin{aligned} \lim_{h \to 0}\frac{\varphi(h) + \varphi(-h) - 2}{h^2} &= \lim_{h \to 0}\frac{\varphi'(h) - \varphi'(-h)}{2h} \\ &= \varphi''(0) \end{aligned}" />
                <p>となる。一方 <InlineMath math="\varphi(h) + \varphi(-h) = 2E[\cos hX]" /> なので、左辺の分子は <InlineMath math="-2E[1 - \cos hX]" /> である。<InlineMath math="2(1 - \cos hX)/h^2 \ge 0" /> は <InlineMath math="h \to 0" /> で <InlineMath math="X^2" /> に各点で収束するので、ファトゥの補題（Theorem 3.2-2 (2)）より</p>
                <BlockMath math="E[X^2] \le \liminf_{h \to 0} E\Big[\frac{2(1 - \cos hX)}{h^2}\Big] = -\varphi''(0) < \infty" />
                <p>である。<InlineMath math="E[X^2] < \infty" /> がわかったので、Theorem 7.2-1 より <InlineMath math="\varphi''(0) = i^2E[X^2] = -E[X^2]" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題を使うと、ある関数が特性関数でないことを示せる場合があります。
            </p>

            <ContentBox type="example" title={<span>Example 7.2-4 (<InlineMath math="e^{-t^4}" /> は特性関数でない)</span>}>
                <p><InlineMath math="\psi(t) = e^{-t^4}" /> は <InlineMath math="\psi(0) = 1" />、<InlineMath math="|\psi| \le 1" /> を満たす連続な偶関数だが、どんな確率変数の特性関数でもない。実際、<InlineMath math="\psi(t) = 1 - t^4 + O(t^8)" /> より <InlineMath math="\psi''(0) = 0" /> である。もし <InlineMath math="\psi = \varphi_X" /> なら、Proposition 7.2-1 より <InlineMath math="E[X^2] = -\psi''(0) = 0" /> なので <InlineMath math="X = 0" /> a.s.（Theorem 3.2-1 (4)）となり、<InlineMath math="\varphi_X(t) = 1" /> がすべての <InlineMath math="t" /> で成り立つ。これは <InlineMath math="\psi(1) = e^{-1} \ne 1" /> に矛盾する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 7.2-1 の偶数次の主張は一般の <InlineMath math="2m" /> 次に拡張できますが、奇数次では同様のことは成り立ちません。
            </p>

            <ContentBox type="remark" title="1 次の微分可能性と平均の存在">
                <p><InlineMath math="\varphi'(0)" /> が存在しても、<InlineMath math="E|X| < \infty" /> とは限りません。たとえば対称な分布で、裾が <InlineMath math="P(|X| > x) \sim c/(x\log x)" /> のように減衰するものは、<InlineMath math="E|X| = \infty" /> ですが特性関数は原点で微分可能（<InlineMath math="\varphi'(0) = 0" />）になります。このような分布では標本平均が 0 に確率収束しますが、平均は存在しません。§8.2 のヒンチンの大数の法則が平均の存在を仮定するのは、このような場合を除外するためです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「特性関数とモーメントの関係」の内容を、次にまとめます。続く §7.3 では「特性関数による分布の決定」に進みます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="E|X|^n < \infty" /> なら特性関数は <InlineMath math="C^n" /> 級で、<InlineMath math="\varphi^{(k)}(0) = i^k E[X^k]" /> である。</li>
                    <li><InlineMath math="e^{ix}" /> の剰余は <InlineMath math="|x|^{n+1}/(n+1)!" /> と <InlineMath math="2|x|^n/n!" /> の小さい方で抑えられる。</li>
                    <li><InlineMath math="E|X|^n < \infty" /> なら <InlineMath math="\displaystyle \varphi(t) = \sum_{k \le n}(it)^kE[X^k]/k! + o(|t|^n)" /> であり、平均 0・分散 <InlineMath math="\sigma^2" /> では <InlineMath math="1 - \sigma^2t^2/2 + o(t^2)" /> となる。</li>
                    <li><InlineMath math="\varphi''(0)" /> が存在すれば <InlineMath math="E[X^2] = -\varphi''(0) < \infty" /> であり、<InlineMath math="e^{-t^4}" /> は特性関数でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
