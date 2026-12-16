import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MomentsAndMomentGeneratingFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                平均は 1 次、分散は 2 次の量でした。より高い次数のべきの期待値（モーメント）は、分布の非対称さや裾の重さを表します。この節では、各次のモーメントを定義し、低い次数のモーメントが高い次数のモーメントで抑えられることを示します。後半では、すべてのモーメントを一つの関数にまとめたモーメント母関数を導入し、その微分からモーメントが得られることを証明します。モーメント母関数の考え方は、Chapter 7 の特性関数へと発展します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モーメント</h2>

            <p className="leading-relaxed">
                平均と分散を一般化して、<InlineMath math="X^n" /> や <InlineMath math="(X - E[X])^n" /> の期待値を考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.4-1 (モーメント)">
                <p><InlineMath math="n" /> を正の整数とし、<InlineMath math="E[|X|^n] < \infty" /> とする。</p>
                <p>(1) <InlineMath math="E[X^n]" /> を <InlineMath math="X" /> の <b><InlineMath math="n" /> 次モーメント（積率、moment）</b>、<InlineMath math="E[|X|^n]" /> を <b><InlineMath math="n" /> 次絶対モーメント</b>という。</p>
                <p>(2) <InlineMath math="\mu = E[X]" /> として、<InlineMath math="E[(X - \mu)^n]" /> を <b><InlineMath math="n" /> 次中心モーメント</b>という。2 次中心モーメントは分散である。</p>
                <p>(3) 分散 <InlineMath math="\sigma^2 > 0" /> のとき、<InlineMath math="E[(X - \mu)^3]/\sigma^3" /> を<b>歪度（わいど、skewness）</b>、<InlineMath math="E[(X - \mu)^4]/\sigma^4" /> を<b>尖度（kurtosis）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (標準正規分布のモーメント)">
                <p><InlineMath math="Z \sim \mathcal{N}(0,1)" /> とする。<InlineMath math="|x|^n\phi(x)" /> は可積分なので、すべての次数のモーメントが有限である。<InlineMath math="\phi" /> は偶関数なので、奇数次のモーメントは 0 である。偶数次については、<InlineMath math="\phi'(x) = -x\phi(x)" /> を使って部分積分すると、<InlineMath math="n \ge 1" /> で</p>
                <BlockMath math="\begin{aligned} E[Z^{2n}] &= \int x^{2n-1} \cdot x\phi(x)\,dx \\ &= (2n - 1)\int x^{2n-2}\phi(x)\,dx = (2n - 1)E[Z^{2n-2}] \end{aligned}" />
                <p>である（境界項 <InlineMath math="[-x^{2n-1}\phi(x)]" /> は 0）。<InlineMath math="E[Z^0] = 1" /> から</p>
                <BlockMath math="E[Z^{2n}] = (2n - 1)!! = 1 \cdot 3 \cdot 5 \cdots (2n - 1)" />
                <p>を得る。とくに <InlineMath math="E[Z^4] = 3" /> で、正規分布の尖度は 3 である。尖度が 3 より大きい分布は、正規分布より裾が重いとされる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                高い次数のモーメントが有限なら、低い次数のモーメントも有限です。これは、確率空間の全測度が 1 であることによります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (リアプノフの不等式)">
                <p><InlineMath math="0 < q < p" /> とすると</p>
                <BlockMath math="\big(E[|X|^q]\big)^{1/q} \le \big(E[|X|^p]\big)^{1/p}" />
                <p>が成り立つ。とくに <InlineMath math="E|X|^p < \infty" /> なら <InlineMath math="E|X|^q < \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E|X|^p = \infty" /> なら右辺は <InlineMath math="\infty" /> なので自明である。<InlineMath math="E|X|^p < \infty" /> とする。<InlineMath math="|X|^q \le 1 + |X|^p" />（<InlineMath math="|X| \le 1" /> なら左辺は 1 以下、<InlineMath math="|X| > 1" /> なら <InlineMath math="|X|^q < |X|^p" />）なので、<InlineMath math="Y = |X|^q" /> は可積分である。<InlineMath math="r = p/q > 1" /> とし、<InlineMath math="\varphi(x) = x^r" />（<InlineMath math="x \ge 0" />）、<InlineMath math="\varphi(x) = 0" />（<InlineMath math="x < 0" />）とおくと、<InlineMath math="\varphi" /> は凸関数である。<InlineMath math="\varphi(Y) = |X|^p" /> は可積分なので、イェンセンの不等式（Theorem 3.2-5）より</p>
                <BlockMath math="\big(E[|X|^q]\big)^{p/q} = \varphi(E[Y]) \le E[\varphi(Y)] = E[|X|^p]" />
                <p>となる。両辺を <InlineMath math="1/p" /> 乗すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="q = 1" />、<InlineMath math="p = 2" /> の場合が Proposition 3.3-1 (1) の <InlineMath math="L^2 \subset L^1" /> です。指数分布で、高次のモーメントを具体的に計算してみます。
            </p>

            <ContentBox type="example" title="Example 3.4-2 (指数分布のモーメントと歪度)">
                <p><InlineMath math="X \sim \mathrm{Exp}(\lambda)" /> とする。置換 <InlineMath math="u = \lambda x" /> とガンマ関数の値 <InlineMath math="\displaystyle \int_0^\infty u^ne^{-u}\,du = n!" /> から</p>
                <BlockMath math="E[X^n] = \int_0^\infty x^n\lambda e^{-\lambda x}\,dx = \frac{n!}{\lambda^n}" />
                <p>である。<InlineMath math="\lambda = 1" /> のとき <InlineMath math="\mu = 1" />、<InlineMath math="\sigma = 1" /> で</p>
                <BlockMath math="\begin{aligned} E[(X - 1)^3] &= E[X^3] - 3E[X^2] + 3E[X] - 1 \\ &= 6 - 6 + 3 - 1 = 2 \end{aligned}" />
                <p>なので歪度は 2 である。歪度は尺度を変えても変わらないので、どの <InlineMath math="\lambda" /> でも 2 である。正の歪度は、右に長い裾をもつことを表す。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モーメント母関数</h2>

            <p className="leading-relaxed">
                <InlineMath math="\displaystyle e^{tX} = \sum_n t^nX^n/n!" /> の期待値をとれば、形式的には <InlineMath math="\displaystyle \sum_n t^nE[X^n]/n!" /> となり、すべてのモーメントを係数にもつべき級数が得られます。これを一つの関数として扱います。
            </p>

            <ContentBox type="definition" title="Definition 3.4-2 (モーメント母関数)">
                <p>確率変数 <InlineMath math="X" /> に対して</p>
                <BlockMath math="M_X(t) = E[e^{tX}] \qquad (t \in \mathbb{R})" />
                <p>を<b>モーメント母関数（積率母関数、moment generating function、MGF）</b>という。<InlineMath math="e^{tX} > 0" /> なので期待値は常に定義されるが、値は <InlineMath math="+\infty" /> になりうる。<InlineMath math="M_X(0) = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (代表的な分布のモーメント母関数)">
                <p>(1) <InlineMath math="B(n, p)" />：二項定理から</p>
                <BlockMath math="M(t) = \sum_{k=0}^n \binom{n}{k}(pe^t)^k(1-p)^{n-k} = (1 - p + pe^t)^n" />
                <p>(2) <InlineMath math="\mathrm{Po}(\lambda)" />：指数関数の級数から</p>
                <BlockMath math="M(t) = \sum_{k \ge 0} e^{-\lambda}\frac{(\lambda e^t)^k}{k!} = e^{\lambda(e^t - 1)}" />
                <p>(3) <InlineMath math="\mathrm{Exp}(\lambda)" />：<InlineMath math="t < \lambda" /> なら</p>
                <BlockMath math="M(t) = \int_0^\infty \lambda e^{-(\lambda - t)x}\,dx = \frac{\lambda}{\lambda - t}" />
                <p>であり、<InlineMath math="t \ge \lambda" /> なら被積分関数が減衰しないので <InlineMath math="M(t) = +\infty" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                モーメント母関数が原点の近くで有限なら、形式的な計算が正当化され、微分してモーメントが求まります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (モーメント母関数とモーメント)">
                <p>ある <InlineMath math="\delta > 0" /> について、<InlineMath math="|t| < \delta" /> で <InlineMath math="M_X(t) < \infty" /> とする。このとき、すべての <InlineMath math="n" /> で <InlineMath math="E|X|^n < \infty" /> であり、<InlineMath math="|t| < \delta" /> で</p>
                <BlockMath math="M_X(t) = \sum_{n=0}^\infty \frac{t^n}{n!}E[X^n]" />
                <p>が成り立つ。とくに <InlineMath math="M_X" /> は <InlineMath math="(-\delta, \delta)" /> で何回でも微分可能で、<InlineMath math="E[X^n] = M_X^{(n)}(0)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|t| < \delta" /> を固定する。<InlineMath math="e^{|tX|} \le e^{tX} + e^{-tX}" /> であり、右辺の期待値は <InlineMath math="M_X(t) + M_X(-t) < \infty" /> なので、<InlineMath math="e^{|tX|}" /> は可積分である。<InlineMath math="t \ne 0" /> なら、<InlineMath math="e^{|tX|} \ge |tX|^n/n!" /> より <InlineMath math="E|X|^n \le n!\,E[e^{|tX|}]/|t|^n < \infty" /> である。</p>
                <p>部分和 <InlineMath math="\displaystyle S_N = \sum_{n=0}^N (tX)^n/n!" /> は各点で <InlineMath math="e^{tX}" /> に収束し、<InlineMath math="\displaystyle |S_N| \le \sum_{n=0}^\infty |tX|^n/n! = e^{|tX|}" /> で可積分な確率変数に支配される。優収束定理（Theorem 3.2-2 (3)）より</p>
                <BlockMath math="M_X(t) = \lim_{N\to\infty} E[S_N] = \sum_{n=0}^\infty \frac{t^n}{n!}E[X^n]" />
                <p>となる。この級数は <InlineMath math="|t| < \delta" /> で収束するべき級数なので、収束半径は <InlineMath math="\delta" /> 以上であり、その内部で項別に何回でも微分できる。<InlineMath math="n" /> 回微分して <InlineMath math="t = 0" /> とおくと、残るのは <InlineMath math="t^n" /> の項だけで <InlineMath math="M_X^{(n)}(0) = E[X^n]" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                正規分布では、モーメント母関数が平方完成で閉じた形に求まります。
            </p>

            <ContentBox type="example" title="Example 3.4-4 (正規分布のモーメント母関数)">
                <p><InlineMath math="Z \sim \mathcal{N}(0,1)" /> なら、<InlineMath math="tx - x^2/2 = t^2/2 - (x - t)^2/2" /> と平方完成して</p>
                <BlockMath math="M_Z(t) = e^{t^2/2}\int \frac{1}{\sqrt{2\pi}}e^{-(x-t)^2/2}\,dx = e^{t^2/2}" />
                <p>である（積分は平行移動した正規密度の積分で 1）。<InlineMath math="X = \mu + \sigma Z" /> なら <InlineMath math="M_X(t) = e^{\mu t}M_Z(\sigma t)" /> なので</p>
                <BlockMath math="M_X(t) = e^{\mu t + \sigma^2t^2/2}" />
                <p>となる。<InlineMath math="M_X'(t) = (\mu + \sigma^2 t)M_X(t)" />、<InlineMath math="M_X''(t) = (\sigma^2 + (\mu + \sigma^2t)^2)M_X(t)" /> より、Theorem 3.4-1 から <InlineMath math="E[X] = \mu" />、<InlineMath math="E[X^2] = \sigma^2 + \mu^2" />、すなわち <InlineMath math="\mathrm{Var}(X) = \sigma^2" /> を得る。また <InlineMath math="\displaystyle e^{t^2/2} = \sum_n t^{2n}/(2^nn!)" /> の係数を比べると、<InlineMath math="E[Z^{2n}] = (2n)!/(2^nn!) = (2n-1)!!" /> となり、Example 3.4-1 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一方、モーメント母関数が原点以外で有限にならない分布もあります。
            </p>

            <ContentBox type="example" title="Example 3.4-5 (コーシー分布のモーメント母関数)">
                <p><InlineMath math="X" /> がコーシー分布に従うとし、<InlineMath math="t > 0" /> とする。<InlineMath math="x > 0" /> で <InlineMath math="e^{tx} \ge t^2x^2/2" /> なので</p>
                <BlockMath math="M_X(t) \ge \int_0^\infty \frac{t^2x^2}{2\pi(1 + x^2)}\,dx = +\infty" />
                <p>である（被積分関数は <InlineMath math="t^2/(2\pi)" /> に収束し、可積分でない）。<InlineMath math="t < 0" /> でも対称性から同様である。よって <InlineMath math="M_X(t)" /> は <InlineMath math="t = 0" /> 以外で無限大であり、Theorem 3.4-1 は使えない。実際、コーシー分布は 1 次モーメントさえもたない（Example 3.1-3）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                モーメント母関数は分布を特徴づける道具としても使われますが、それには注意が必要です。
            </p>

            <ContentBox type="remark" title="モーメント母関数は分布を決めるか">
                <p>原点の近くでモーメント母関数が有限なら、それは分布を一意に決めます。ただし、その証明には複素変数への拡張と、Chapter 7 の特性関数の一意性定理が必要です。原点の近くで有限でない場合は、すべてのモーメントが一致しても分布が異なることがあります。<InlineMath math="Z \sim \mathcal{N}(0,1)" /> のとき <InlineMath math="e^Z" /> の分布（対数正規分布）は、<InlineMath math="E[e^{nZ}] = e^{n^2/2}" /> とすべてのモーメントが有限ですが、同じモーメントをもつ別の分布が存在することが知られています。この弱点のない特性関数 <InlineMath math="E[e^{itX}]" /> を Chapter 7 で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「モーメントとモーメント母関数」を学びました。大切な点を次に整理します。次の第4章では「独立性」を学びます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> 次モーメント <InlineMath math="E[X^n]" /> と中心モーメントから、歪度（非対称さ）と尖度（裾の重さ）が定まる。標準正規分布では <InlineMath math="E[Z^{2n}] = (2n-1)!!" /> である。</li>
                    <li>リアプノフの不等式 <InlineMath math="(E|X|^q)^{1/q} \le (E|X|^p)^{1/p}" />（<InlineMath math="q < p" />）により、高次のモーメントが有限なら低次も有限である。</li>
                    <li>モーメント母関数 <InlineMath math="M_X(t) = E[e^{tX}]" /> が原点の近くで有限なら、べき級数展開でき <InlineMath math="E[X^n] = M_X^{(n)}(0)" /> である。</li>
                    <li>コーシー分布のように、モーメント母関数が原点以外で無限大の分布もある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
