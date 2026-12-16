import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExpectationAsLebesgueIntegral() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                確率変数の「平均的な値」が期待値です。離散型なら値と確率の積の和、密度があれば <InlineMath math="\int x f(x)\,dx" /> というのが初等的な定義ですが、§2.4 の Remark で見たように、どちらでもない分布もあります。この章では、期待値を確率空間上のルベーグ積分として一つの定義で与え、あらゆる確率変数を統一的に扱います。この節では、単純確率変数・非負確率変数・一般の確率変数の順に期待値を構成し、離散型と連続型での計算公式を導きます。以下、<InlineMath math="(\Omega, \mathcal{F}, P)" /> を確率空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単純確率変数と非負確率変数の期待値</h2>

            <p className="leading-relaxed">
                有限個の値しかとらない確率変数では、平均は「値 × その値をとる確率」の和として自然に定まります。これを出発点にします。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (単純確率変数の期待値)">
                <p>有限個の値しかとらない確率変数を<b>単純確率変数</b>という。単純確率変数は、互いに素な事象 <InlineMath math="A_1, \ldots, A_n" /> と実数 <InlineMath math="c_1, \ldots, c_n" /> を用いて <InlineMath math="\displaystyle X = \sum_{k=1}^n c_k 1_{A_k}" /> と書ける。このとき</p>
                <BlockMath math="E[X] = \sum_{k=1}^n c_k P(A_k)" />
                <p>を <InlineMath math="X" /> の<b>期待値（expectation、平均、mean）</b>という。この値は表し方によらない（3-3 測度論 の Lemma 3.1-1）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (サイコロの目と指示関数)">
                <p>(1) 公正なサイコロの目 <InlineMath math="\displaystyle X = \sum_{k=1}^6 k 1_{\{k\}}" /> の期待値は</p>
                <BlockMath math="E[X] = \frac{1 + 2 + \cdots + 6}{6} = \frac{7}{2}" />
                <p>である。期待値 <InlineMath math="3.5" /> は <InlineMath math="X" /> が実際にとる値ではない。</p>
                <p>(2) 事象 <InlineMath math="A" /> の指示関数は <InlineMath math="1_A = 1 \cdot 1_A + 0 \cdot 1_{A^c}" /> なので <InlineMath math="E[1_A] = P(A)" /> である。確率は期待値の特別な場合である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                非負の確率変数は、下から単純確率変数で近似できます（3-3 測度論 の Theorem 2.3-1）。そこで、近似する単純確率変数の期待値の上限として期待値を定めます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-2 (非負確率変数の期待値)">
                <p><InlineMath math="X \ge 0" /> を確率変数とする。</p>
                <BlockMath math="E[X] = \sup\{E[Y] : Y \text{ は単純確率変数},\ 0 \le Y \le X\}" />
                <p>を <InlineMath math="X" /> の期待値という。値 <InlineMath math="+\infty" /> もとりうる。これは確率測度 <InlineMath math="P" /> に関するルベーグ積分 <InlineMath math="\displaystyle \int_\Omega X\,dP" /> にほかならない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (サンクトペテルブルクのくじ)">
                <p>公正なコインを表が出るまで投げ、<InlineMath math="k" /> 回目に初めて表が出たら賞金 <InlineMath math="2^k" /> 円を受け取る。賞金 <InlineMath math="X" /> は <InlineMath math="P(X = 2^k) = 2^{-k}" />（<InlineMath math="k \ge 1" />）を満たす。<InlineMath math="\displaystyle Y_N = \sum_{k=1}^N 2^k 1_{\{X = 2^k\}}" /> は <InlineMath math="0 \le Y_N \le X" /> を満たす単純確率変数で</p>
                <BlockMath math="E[Y_N] = \sum_{k=1}^N 2^k \cdot 2^{-k} = N" />
                <p>である。よって <InlineMath math="E[X] \ge N" /> がすべての <InlineMath math="N" /> で成り立ち、<InlineMath math="E[X] = +\infty" /> である。賞金はほとんど確実に有限なのに、期待値は無限大になる。いくらの参加費なら公平かという問題は、18 世紀にダニエル・ベルヌーイが効用の概念を導入するきっかけとなった。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義から、期待値の性質はすべて測度論のルベーグ積分の理論から引き継がれます。
            </p>

            <ContentBox type="remark" title="期待値はルベーグ積分である">
                <p>確率空間 <InlineMath math="(\Omega, \mathcal{F}, P)" /> は全測度 1 の測度空間なので、期待値 <InlineMath math="E[X]" /> はルベーグ積分 <InlineMath math="\displaystyle \int_\Omega X(\omega)\,P(d\omega)" /> そのものです。とくに、<InlineMath math="0 \le X_n \uparrow X" /> となる単純確率変数の列をとれば、単調収束定理（3-3 測度論 の Theorem 3.3-1）により <InlineMath math="\displaystyle E[X] = \lim_n E[X_n]" /> となります。以後、積分論の結果は確率論の言葉に言い換えて自由に使います（§3.2 で主なものを整理します）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可積分性と一般の期待値</h2>

            <p className="leading-relaxed">
                符号が変わる確率変数は、正の部分と負の部分（Example 2.1-3）に分けて、それぞれの期待値の差として期待値を定めます。ただし、両方が無限大のときは差が意味をもちません。
            </p>

            <ContentBox type="definition" title="Definition 3.1-3 (一般の確率変数の期待値と可積分性)">
                <p>確率変数 <InlineMath math="X" /> を <InlineMath math="X = X^+ - X^-" />（<InlineMath math="X^+ = \max(X, 0)" />、<InlineMath math="X^- = \max(-X, 0)" />）と分ける。<InlineMath math="E[X^+]" /> と <InlineMath math="E[X^-]" /> の少なくとも一方が有限のとき</p>
                <BlockMath math="E[X] = E[X^+] - E[X^-]" />
                <p>と定める。両方とも有限のとき、<InlineMath math="X" /> は<b>可積分</b>であるといい、<InlineMath math="X \in L^1" />（または <InlineMath math="L^1(P)" />）と書く。両方とも <InlineMath math="+\infty" /> のときは期待値を定義しない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (期待値をもたないコーシー分布)">
                <p><InlineMath math="X" /> がコーシー分布（Example 2.4-5）に従うとする。後で示す Corollary 3.1-1 を使うと</p>
                <BlockMath math="E[X^+] = \int_0^\infty \frac{x}{\pi(1 + x^2)}\,dx = \lim_{R \to \infty}\frac{\log(1 + R^2)}{2\pi} = +\infty" />
                <p>であり、密度の対称性から <InlineMath math="E[X^-] = +\infty" /> である。よって <InlineMath math="E[X]" /> は定義されない。密度が左右対称なので「平均は 0」と考えたくなるが、<InlineMath math="\displaystyle \int_{-R}^R" /> の極限（主値）は 0 でも、<InlineMath math="\displaystyle \int_{-R}^{2R}" /> の極限は <InlineMath math="\log 4/(2\pi)" /> となり、積分の切り方で値が変わってしまう。</p>
            </ContentBox>

            <p className="leading-relaxed">
                可積分性は、絶対値の期待値が有限であることと言い換えられます。こちらのほうが確かめやすいことが多いです。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (可積分性の判定)">
                <p>確率変数 <InlineMath math="X" /> が可積分であるための必要十分条件は <InlineMath math="E[|X|] < \infty" /> である。このとき <InlineMath math="E[|X|] = E[X^+] + E[X^-]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|X| = X^+ + X^-" /> である。非負確率変数の期待値は加法的である。実際、<InlineMath math="X^+" /> と <InlineMath math="X^-" /> をそれぞれ下から近似する単純確率変数の増加列 <InlineMath math="Y_n \uparrow X^+" />、<InlineMath math="Z_n \uparrow X^-" /> をとれば、<InlineMath math="Y_n + Z_n \uparrow |X|" /> であり、単純確率変数の期待値の加法性と単調収束定理（3-3 測度論 の Corollary 3.3-1）から</p>
                <BlockMath math="E[|X|] = \lim_n (E[Y_n] + E[Z_n]) = E[X^+] + E[X^-]" />
                <p>となる。右辺が有限であることは両方の項が有限であることと同値なので、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">期待値の計算公式</h2>

            <p className="leading-relaxed">
                定義の上では期待値は <InlineMath math="\Omega" /> 上の積分ですが、実際の計算は <InlineMath math="\mathbb{R}" /> 上で行います。次の定理は、<InlineMath math="g(X)" /> の期待値が <InlineMath math="X" /> の分布 <InlineMath math="P_X" /> だけで決まることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (変数変換公式)">
                <p><InlineMath math="X" /> を確率変数、<InlineMath math="g : \mathbb{R} \to \mathbb{R}" /> をボレル可測関数とする。<InlineMath math="g \ge 0" /> なら</p>
                <BlockMath math="E[g(X)] = \int_{\mathbb{R}} g(x)\,P_X(dx)" />
                <p>が成り立つ（両辺は <InlineMath math="+\infty" /> でもよい）。一般の <InlineMath math="g" /> については、<InlineMath math="g(X)" /> が可積分であることと <InlineMath math="\int |g|\,dP_X < \infty" /> は同値で、そのとき同じ等式が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(i) 指示関数：<InlineMath math="g = 1_B" />（<InlineMath math="B" /> はボレル集合）なら、<InlineMath math="g(X) = 1_{\{X \in B\}}" /> なので</p>
                <BlockMath math="E[1_B(X)] = P(X \in B) = P_X(B) = \int 1_B\,dP_X" />
                <p>である。</p>
                <p>(ii) 単関数：<InlineMath math="\displaystyle g = \sum_k c_k 1_{B_k}" /> なら、両辺は線形なので (i) から等式が従う。</p>
                <p>(iii) 非負関数：<InlineMath math="g \ge 0" /> に対して、単関数 <InlineMath math="0 \le g_n \uparrow g" /> をとる（3-3 測度論 の Theorem 2.3-1）。このとき <InlineMath math="0 \le g_n(X) \uparrow g(X)" /> である。(ii) の等式 <InlineMath math="E[g_n(X)] = \int g_n\,dP_X" /> の両辺に単調収束定理を適用すると、<InlineMath math="E[g(X)] = \int g\,dP_X" /> を得る。</p>
                <p>(iv) 一般の場合：(iii) を <InlineMath math="|g|" /> に適用すると <InlineMath math="E[|g(X)|] = \int |g|\,dP_X" /> なので、可積分性の同値性が従う。さらに <InlineMath math="g = g^+ - g^-" /> と分け、<InlineMath math="g(X)^\pm = g^\pm(X)" /> に (iii) を適用して差をとれば等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                分布が確率質量関数や密度で与えられていれば、右辺はおなじみの和や積分になります。
            </p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (離散型と連続型の期待値)">
                <p>(1) <InlineMath math="X" /> が離散型で確率質量関数 <InlineMath math="p" /> をもてば、<InlineMath math="\displaystyle E[g(X)] = \sum_x g(x)p(x)" /> である。</p>
                <p>(2) <InlineMath math="X" /> が密度 <InlineMath math="f" /> をもてば、<InlineMath math="\displaystyle E[g(X)] = \int_{-\infty}^\infty g(x)f(x)\,dx" /> である。</p>
                <p>いずれも <InlineMath math="g \ge 0" /> のとき、または右辺が <InlineMath math="g" /> を <InlineMath math="|g|" /> に置き換えて有限のときに成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-1 より、<InlineMath math="\int g\,dP_X" /> を計算すればよい。(1) 値の集合を <InlineMath math="S" />（高々可算）とすると、Proposition 2.3-1 より <InlineMath math="\displaystyle P_X = \sum_{x \in S} p(x)\delta_x" /> である。<InlineMath math="g \ge 0" /> なら、項別積分（3-3 測度論 の Corollary 3.3-2）と <InlineMath math="\int g\,d\delta_x = g(x)" /> から <InlineMath math="\displaystyle \int g\,dP_X = \sum_x g(x)p(x)" /> となる。</p>
                <p>(2) <InlineMath math="\displaystyle P_X(B) = \int_B f\,dx" /> は密度 <InlineMath math="f" /> をもつ測度なので、<InlineMath math="g \ge 0" /> に対して <InlineMath math="\int g\,dP_X = \int gf\,dx" /> である（3-3 測度論 の Corollary 3.3-3）。</p>
                <p>一般の <InlineMath math="g" /> については、<InlineMath math="g^+" /> と <InlineMath math="g^-" /> に分けて差をとればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §2.3 と §2.4 の代表的な分布の平均を計算しておきます。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (代表的な分布の平均)">
                <p>(1) 二項分布 <InlineMath math="B(n, p)" />：<InlineMath math="k\binom{n}{k} = n\binom{n-1}{k-1}" /> を使い、<InlineMath math="j = k - 1" /> と置くと</p>
                <BlockMath math="\begin{aligned} E[X] &= \sum_{k=1}^n n\binom{n-1}{k-1}p^k(1-p)^{n-k} \\ &= np\sum_{j=0}^{n-1}\binom{n-1}{j}p^j(1-p)^{n-1-j} = np \end{aligned}" />
                <p>(2) ポアソン分布 <InlineMath math="\mathrm{Po}(\lambda)" />：<InlineMath math="\displaystyle E[X] = \sum_{k \ge 1} k e^{-\lambda}\lambda^k/k! = \lambda\sum_{j \ge 0}e^{-\lambda}\lambda^j/j! = \lambda" />。</p>
                <p>(3) 指数分布 <InlineMath math="\mathrm{Exp}(\lambda)" />：部分積分により <InlineMath math="\displaystyle E[X] = \int_0^\infty x\lambda e^{-\lambda x}\,dx = 1/\lambda" />。</p>
                <p>(4) 正規分布 <InlineMath math="\mathcal{N}(\mu, \sigma^2)" />：<InlineMath math="x = \mu + \sigma t" /> と置換すると、<InlineMath math="t\phi(t)" /> は奇関数で可積分なので</p>
                <BlockMath math="E[X] = \int (\mu + \sigma t)\phi(t)\,dt = \mu" />
                <p>となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                非負の確率変数については、分布関数の裾（<InlineMath math="P(X > t)" />）を積分するだけで期待値が求まる便利な公式があります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (裾の公式)">
                <p><InlineMath math="X \ge 0" /> を確率変数とすると</p>
                <BlockMath math="E[X] = \int_0^\infty P(X > t)\,dt" />
                <p>が成り立つ（両辺は <InlineMath math="+\infty" /> でもよい）。とくに <InlineMath math="X" /> が非負整数値なら <InlineMath math="\displaystyle E[X] = \sum_{k=1}^\infty P(X \ge k)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="\omega" /> で <InlineMath math="\displaystyle X(\omega) = \int_0^\infty 1_{\{t < X(\omega)\}}\,dt" /> である。関数 <InlineMath math="(\omega, t) \mapsto 1_{\{t < X(\omega)\}}" /> は、集合 <InlineMath math="\{(\omega, t) : t < X(\omega)\}" /> が <InlineMath math="\displaystyle \bigcup_{q \in \mathbb{Q}}(\{X > q\} \times [0, q))" /> と書けるので、直積 <InlineMath math="\sigma" />-加法族について可測である。トネリの定理（3-3 測度論 の Theorem 5.3-1）で積分の順序を入れ替えると</p>
                <BlockMath math="E[X] = \int_0^\infty E[1_{\{X > t\}}]\,dt = \int_0^\infty P(X > t)\,dt" />
                <p>を得る。<InlineMath math="X" /> が非負整数値なら、<InlineMath math="k - 1 \le t < k" /> で <InlineMath math="P(X > t) = P(X \ge k)" /> なので、積分を長さ 1 の区間に分けて和の形を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                和や積分を直接計算するより、裾の確率のほうが簡単な形をしていることがよくあります。幾何分布はその典型です。
            </p>

            <ContentBox type="example" title="Example 3.1-5 (幾何分布の平均)">
                <p><InlineMath math="X \sim \mathrm{Geo}(p)" /> なら Example 2.3-4 より <InlineMath math="P(X \ge k) = P(X > k - 1) = (1 - p)^{k-1}" /> なので</p>
                <BlockMath math="E[X] = \sum_{k=1}^\infty (1 - p)^{k-1} = \frac{1}{p}" />
                <p>である。成功確率 <InlineMath math="1/6" /> なら、平均 6 回で初めて成功する。指数分布でも同様に <InlineMath math="\displaystyle E[X] = \int_0^\infty e^{-\lambda t}\,dt = 1/\lambda" /> となり、Example 3.1-4 (3) と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                こうして、期待値は分布だけで決まる量として、さまざまな方法で計算できるようになりました。次節 §3.2 では、期待値の線形性や収束定理などの一般的な性質を整理します。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>期待値は単純確率変数から始めて、非負確率変数（上限）、一般の確率変数（正の部分と負の部分の差）の順に定義され、ルベーグ積分 <InlineMath math="\int X\,dP" /> に一致する。</li>
                    <li><InlineMath math="E|X| < \infty" /> のとき可積分といい、コーシー分布のように期待値が定義されない分布もある。</li>
                    <li>変数変換公式 <InlineMath math="E[g(X)] = \int g\,dP_X" /> により、期待値は分布だけで決まり、離散型では和、密度があれば積分で計算できる。</li>
                    <li>非負確率変数では裾の公式 <InlineMath math="\displaystyle E[X] = \int_0^\infty P(X > t)\,dt" /> が使える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
