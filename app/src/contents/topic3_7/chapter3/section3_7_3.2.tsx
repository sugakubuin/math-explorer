import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PropertiesOfExpectation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §3.1 で、期待値が確率空間上のルベーグ積分であることを見ました。この節では、測度論の積分の性質を確率論の言葉で整理します。線形性・単調性と、極限と期待値の交換に関する 3 つの収束定理です。後半では、確率を期待値で上から評価するマルコフの不等式とチェビシェフの不等式、そして凸関数についてのイェンセンの不等式を証明します。これらの不等式は、Chapter 6 以降の極限定理の証明で繰り返し使われます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形性と単調性</h2>

            <p className="leading-relaxed">
                以下、「ほとんど確実に（almost surely、a.s.）」とは「確率 1 の事象の上で」という意味です。測度論の「ほとんどいたるところ（a.e.）」の確率論での呼び方です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (期待値の基本性質)">
                <p><InlineMath math="X, Y" /> を可積分な確率変数、<InlineMath math="a, b \in \mathbb{R}" /> とする。</p>
                <p>(1) 線形性：<InlineMath math="aX + bY" /> は可積分で <InlineMath math="E[aX + bY] = aE[X] + bE[Y]" />。</p>
                <p>(2) 単調性：<InlineMath math="X \le Y" /> a.s. なら <InlineMath math="E[X] \le E[Y]" />。</p>
                <p>(3) <InlineMath math="|E[X]| \le E[|X|]" />。</p>
                <p>(4) <InlineMath math="X \ge 0" /> a.s. かつ <InlineMath math="E[X] = 0" /> なら <InlineMath math="X = 0" /> a.s.。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) は、確率空間を測度空間とみたときの積分の線形性と、零集合を除いた単調性（3-3 測度論 の Proposition 3.5-1、3-3 測度論 の Proposition 3.2-1）そのものである。</p>
                <p>(3) <InlineMath math="-|X| \le X \le |X|" /> に (2) を適用すると <InlineMath math="-E[|X|] \le E[X] \le E[|X|]" /> である。</p>
                <p>(4) <InlineMath math="n \ge 1" /> について <InlineMath math="\frac{1}{n}1_{\{X \ge 1/n\}} \le X" /> a.s. なので、(2) より <InlineMath math="P(X \ge 1/n) \le nE[X] = 0" /> である。<InlineMath math="\displaystyle \{X > 0\} = \bigcup_n \{X \ge 1/n\}" /> なので、可算劣加法性から <InlineMath math="P(X > 0) = 0" /> となる（3-3 測度論 の Corollary 3.2-1 と同じ議論）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                線形性は、確率変数の間にどんな依存関係があっても成り立ちます。この点を生かすと、複雑な確率変数の期待値が、指示関数の和に分解するだけで計算できます。
            </p>

            <ContentBox type="example" title="Example 3.2-1 (指示関数の和による計算)">
                <p>(1) <InlineMath math="n" /> 回の試行の成功回数 <InlineMath math="X" /> は、<InlineMath math="A_i" /> を「<InlineMath math="i" /> 回目が成功」として <InlineMath math="\displaystyle X = \sum_{i=1}^n 1_{A_i}" /> と書ける。<InlineMath math="P(A_i) = p" /> なら、線形性と <InlineMath math="E[1_{A_i}] = P(A_i)" /> から <InlineMath math="E[X] = np" /> である。二項分布の平均（Example 3.1-4 (1)）が、組合せの計算なしに得られた。</p>
                <p>(2) Example 1.3-5 のでたらめな置換で、正しい封筒に入る手紙の数を <InlineMath math="\displaystyle N = \sum_{i=1}^n 1_{A_i}" /> とする。<InlineMath math="P(A_i) = (n-1)!/n! = 1/n" /> なので</p>
                <BlockMath math="E[N] = \sum_{i=1}^n \frac{1}{n} = 1" />
                <p>である。事象 <InlineMath math="A_i" /> どうしは無関係ではないが、線形性はそのことを気にせずに使える。<InlineMath math="n" /> によらず平均 1 通が正しく入る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束定理</h2>

            <p className="leading-relaxed">
                確率変数の列が収束するとき、期待値も収束するでしょうか。これは一般には成り立たず、仮定が必要です。測度論の 3 つの収束定理を、確率論の言葉で述べ直します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (期待値の収束定理)">
                <p><InlineMath math="X_1, X_2, \ldots, X" /> を確率変数とする。</p>
                <p>(1) 単調収束定理：<InlineMath math="0 \le X_n \uparrow X" /> a.s. なら <InlineMath math="E[X_n] \uparrow E[X]" />（値 <InlineMath math="+\infty" /> を許す）。</p>
                <p>(2) ファトゥの補題：<InlineMath math="X_n \ge 0" /> a.s. なら <InlineMath math="\displaystyle E[\liminf_n X_n] \le \liminf_n E[X_n]" />。</p>
                <p>(3) 優収束定理（支配収束定理）：<InlineMath math="X_n \to X" /> a.s. で、可積分な <InlineMath math="Y" /> が存在して <InlineMath math="|X_n| \le Y" /> a.s. なら、<InlineMath math="X" /> は可積分で <InlineMath math="E[X_n] \to E[X]" />。とくに <InlineMath math="|X_n| \le C" />（定数）なら <InlineMath math="E[X_n] \to E[X]" />（有界収束定理）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>期待値は確率測度 <InlineMath math="P" /> に関する積分なので、(1)(2)(3) はそれぞれ 3-3 測度論 の Theorem 3.3-1（単調収束定理）、3-3 測度論 の Lemma 3.4-1（ファトゥの補題）、3-3 測度論 の Theorem 3.6-1（ルベーグの優収束定理）を測度空間 <InlineMath math="(\Omega, \mathcal{F}, P)" /> に適用したものである。a.s. の仮定は、確率 0 の例外集合の上で確率変数を 0 に定め直せば、いたるところでの仮定に帰着する。零集合上の値の変更は期待値を変えない。有界収束定理は、定数 <InlineMath math="C" /> が全測度 1 の空間で可積分であることによる（3-3 測度論 の Corollary 3.6-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                優収束定理の「支配する確率変数 <InlineMath math="Y" />」という仮定が外せないことを、典型的な例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (期待値が収束しない例)">
                <p><InlineMath math="\Omega = [0,1]" /> 上の一様な確率で、<InlineMath math="X_n = n1_{(0, 1/n)}" /> とする。各 <InlineMath math="\omega" /> について、<InlineMath math="n > 1/\omega" /> なら <InlineMath math="X_n(\omega) = 0" /> であり（<InlineMath math="\omega = 0" /> ではすべての <InlineMath math="n" /> で 0）、<InlineMath math="X_n \to 0" /> である。しかし</p>
                <BlockMath math="E[X_n] = n \cdot \frac{1}{n} = 1 \not\to 0 = E[0]" />
                <p>である。<InlineMath math="\displaystyle \sup_n X_n" /> は <InlineMath math="(1/(k+1), 1/k)" /> で値 <InlineMath math="k" /> をとるので、<InlineMath math="\displaystyle E[\sup_n X_n] \ge \sum_k k(1/k - 1/(k+1)) = \sum_k 1/(k+1) = \infty" /> となり、可積分な支配関数は存在しない。ファトゥの補題の不等式 <InlineMath math="0 \le 1" /> は狭義である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (項別の期待値)">
                <p>非負確率変数の列 <InlineMath math="Y_k" /> について、部分和 <InlineMath math="\displaystyle \sum_{k \le n} Y_k" /> は増加するので、単調収束定理から</p>
                <BlockMath math="E\Big[\sum_{k=1}^\infty Y_k\Big] = \sum_{k=1}^\infty E[Y_k]" />
                <p>である。<InlineMath math="Y_k = 1_{A_k}" /> とすると、<InlineMath math="\displaystyle N = \sum_k 1_{A_k}" /> は「起こる <InlineMath math="A_k" /> の個数」で、<InlineMath math="\displaystyle E[N] = \sum_k P(A_k)" /> となる。<InlineMath math="\displaystyle \sum_k P(A_k) < \infty" /> なら <InlineMath math="E[N] < \infty" /> なので、<InlineMath math="N < \infty" /> a.s.、すなわち <InlineMath math="A_k" /> はほとんど確実に有限個しか起こらない。これは §8.1 のボレル＝カンテリの第 1 補題の別証明である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルコフ・チェビシェフ・イェンセンの不等式</h2>

            <p className="leading-relaxed">
                分布が詳しくわからなくても、期待値がわかれば、確率変数が大きな値をとる確率を上から評価できます。最も基本的なのが次のマルコフの不等式です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-3 (マルコフの不等式)">
                <p><InlineMath math="X \ge 0" /> を確率変数、<InlineMath math="a > 0" /> とすると</p>
                <BlockMath math="P(X \ge a) \le \frac{E[X]}{a}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X \ge 0" /> なので、各 <InlineMath math="\omega" /> で <InlineMath math="a1_{\{X \ge a\}} \le X" /> である（<InlineMath math="X(\omega) \ge a" /> なら左辺は <InlineMath math="a" />、そうでなければ 0）。両辺の期待値をとり、単調性を使うと <InlineMath math="aP(X \ge a) \le E[X]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                マルコフの不等式を 2 乗した偏差に適用すると、確率変数がある値から離れる確率を、2 乗の偏差の平均で評価できます。<InlineMath math="a = E[X]" /> とすれば、右辺の分子は §3.3 で定義する分散です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-4 (チェビシェフの不等式)">
                <p><InlineMath math="X" /> を確率変数、<InlineMath math="a \in \mathbb{R}" />、<InlineMath math="\varepsilon > 0" /> とすると</p>
                <BlockMath math="P(|X - a| \ge \varepsilon) \le \frac{E[(X - a)^2]}{\varepsilon^2}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{|X - a| \ge \varepsilon\} = \{(X - a)^2 \ge \varepsilon^2\}" /> である。非負確率変数 <InlineMath math="(X - a)^2" /> にマルコフの不等式（Theorem 3.2-3）を <InlineMath math="\varepsilon^2" /> で適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                チェビシェフの不等式は、どんな分布にも使える代わりに、評価は粗くなりがちです。
            </p>

            <ContentBox type="example" title={<span>Example 3.2-4 (平均から <InlineMath math="2\sigma" /> 以上離れる確率)</span>}>
                <p><InlineMath math="E[X] = \mu" />、<InlineMath math="E[(X - \mu)^2] = \sigma^2" /> とする。チェビシェフの不等式で <InlineMath math="a = \mu" />、<InlineMath math="\varepsilon = 2\sigma" /> とおくと</p>
                <BlockMath math="P(|X - \mu| \ge 2\sigma) \le \frac{\sigma^2}{4\sigma^2} = \frac{1}{4}" />
                <p>である。<InlineMath math="X \sim \mathcal{N}(\mu, \sigma^2)" /> なら、標準化して <InlineMath math="2(1 - \Phi(2)) \approx 0.046" /> となり、上界 <InlineMath math="0.25" /> よりはるかに小さい。それでも、分散さえわかれば分布によらず使えることが、§8.2 の大数の法則の証明で決定的に効いてくる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、期待値と凸関数の関係を表すイェンセンの不等式を示します。凸関数 <InlineMath math="\varphi" /> とは、<InlineMath math="0 \le t \le 1" /> について <InlineMath math="\varphi(tx + (1-t)y) \le t\varphi(x) + (1-t)\varphi(y)" /> を満たす関数のことです。凸関数のグラフは、各点で引いた支持直線より上にあります。すなわち各 <InlineMath math="m" /> について、ある傾き <InlineMath math="c" /> があって、すべての <InlineMath math="x" /> で <InlineMath math="\varphi(x) \ge \varphi(m) + c(x - m)" /> となります（<InlineMath math="c" /> として右微分係数がとれます）。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-5 (イェンセンの不等式)">
                <p><InlineMath math="\varphi : \mathbb{R} \to \mathbb{R}" /> を凸関数とし、<InlineMath math="X" /> と <InlineMath math="\varphi(X)" /> は可積分とする。このとき</p>
                <BlockMath math="\varphi(E[X]) \le E[\varphi(X)]" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = E[X]" /> とおき、<InlineMath math="m" /> での支持直線 <InlineMath math="\varphi(x) \ge \varphi(m) + c(x - m)" /> をとる。<InlineMath math="x = X(\omega)" /> を代入すると <InlineMath math="\varphi(X) \ge \varphi(m) + c(X - m)" /> である。両辺の期待値をとり、線形性と単調性（Theorem 3.2-1）を使うと</p>
                <BlockMath math="E[\varphi(X)] \ge \varphi(m) + c(E[X] - m) = \varphi(m)" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                凸関数を選ぶことで、さまざまな不等式が得られます。
            </p>

            <ContentBox type="example" title="Example 3.2-5 (イェンセンの不等式の応用)">
                <p>(1) <InlineMath math="\varphi(x) = x^2" /> とすると、<InlineMath math="E[X^2] < \infty" /> のとき <InlineMath math="(E[X])^2 \le E[X^2]" /> である。</p>
                <p>(2) 正の数 <InlineMath math="a_1, \ldots, a_n" /> をそれぞれ確率 <InlineMath math="1/n" /> でとる確率変数 <InlineMath math="X" /> に、凸関数 <InlineMath math="\varphi(x) = -\log x" />（<InlineMath math="x > 0" /> で定義されるが、証明は値の範囲 <InlineMath math="(0, \infty)" /> の中でそのまま通用する）を適用すると、<InlineMath math="-\log E[X] \le -E[\log X]" />、すなわち</p>
                <BlockMath math="\log\frac{a_1 + \cdots + a_n}{n} \ge \frac{\log a_1 + \cdots + \log a_n}{n}" />
                <p>となる。指数関数をとれば、相加平均は相乗平均以上であるという不等式 <InlineMath math="(a_1 + \cdots + a_n)/n \ge (a_1 \cdots a_n)^{1/n}" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                マルコフの不等式は粗い評価に見えますが、これ以上は改善できません。
            </p>

            <ContentBox type="remark" title="マルコフの不等式の最良性と高次モーメント">
                <p><InlineMath math="P(X = a) = p" />、<InlineMath math="P(X = 0) = 1 - p" /> とすると、<InlineMath math="E[X] = ap" /> なので <InlineMath math="P(X \ge a) = p = E[X]/a" /> となり、マルコフの不等式は等号で成り立ちます。つまり、期待値しか知らなければ、この評価が最良です。より多くの情報があれば評価は改善します。<InlineMath math="E[|X|^p]" /> がわかれば <InlineMath math="P(|X| \ge a) \le E[|X|^p]/a^p" /> となり、<InlineMath math="p" /> が大きいほど <InlineMath math="a" /> について速く減衰します。§8.3 の強大数の法則では、この考え方を 4 次のモーメントで使います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「期待値の基本性質」の内容を、次にまとめます。続く §3.3 では「分散・標準偏差・共分散」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>期待値は線形で単調であり、<InlineMath math="|E[X]| \le E|X|" />；線形性は依存関係によらず成り立ち、指示関数の和による計算に使える。</li>
                    <li>単調収束定理・ファトゥの補題・優収束定理により、仮定のもとで極限と期待値を交換できる。支配関数がないと交換は成り立たない。</li>
                    <li>マルコフの不等式 <InlineMath math="P(X \ge a) \le E[X]/a" /> とチェビシェフの不等式は、分布によらない確率の評価を与える。</li>
                    <li>凸関数について <InlineMath math="\varphi(E[X]) \le E[\varphi(X)]" />（イェンセンの不等式）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
