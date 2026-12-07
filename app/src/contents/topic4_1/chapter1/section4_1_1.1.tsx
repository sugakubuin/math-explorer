import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormDefinitionAndExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">関数解析は、関数を「点」と見なし、関数の集まりを無限次元のベクトル空間として扱う分野です。微分方程式や積分方程式の解を探すことは、このような空間の中で点を探すことになります。そのためには、ベクトルの大きさを測る道具が必要です。本節では、その道具である<b>ノルム</b>を定義し、以後の章でくり返し現れる基本的な例を確かめます。</p>
            <p className="leading-relaxed">以下、係数体 <InlineMath math="\mathbb{K}" /> は実数体 <InlineMath math="\mathbb{R}" /> または複素数体 <InlineMath math="\mathbb{C}" /> とします。ベクトル空間は 2-1 線形代数学II で学んだ抽象的なベクトル空間で、有限次元とは限りません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムの公理</h2>
            <p className="leading-relaxed">ユークリッド空間の長さ <InlineMath math="|x|" /> は、<InlineMath math="0" /> になるのは零ベクトルだけであり、定数倍すると同じ割合で伸び縮みし、三角不等式を満たします。この3つの性質だけを取り出したものがノルムです。座標や内積を使わないので、関数の空間にもそのまま適用できます。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (ノルムとノルム空間)">
                <p><InlineMath math="X" /> を <InlineMath math="\mathbb{K}" /> 上のベクトル空間とする。関数 <InlineMath math="\|\cdot\| : X \to [0, \infty)" /> が、任意の <InlineMath math="x, y \in X" /> と <InlineMath math="\alpha \in \mathbb{K}" /> に対して次の3条件を満たすとき、<InlineMath math="\|\cdot\|" /> を <InlineMath math="X" /> 上の<b>ノルム（norm）</b>といい、組 <InlineMath math="(X, \|\cdot\|)" /> を<b>ノルム空間（normed space）</b>、あるいは<b>ノルム線形空間（normed linear space）</b>という。</p>
                <p>(1) 正定値性</p>
                <BlockMath math="\|x\| = 0 \iff x = 0" />
                <p>(2) 斉次性</p>
                <BlockMath math="\|\alpha x\| = |\alpha|\,\|x\|" />
                <p>(3) 三角不等式</p>
                <BlockMath math="\|x + y\| \le \|x\| + \|y\|" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (有限次元の例)">
                <p><InlineMath math="X = \mathbb{K}^n" /> と <InlineMath math="x = (x_1, \ldots, x_n)" /> に対して</p>
                <BlockMath math="\begin{aligned} \|x\|_1 &= \sum_{i=1}^n |x_i|, \\ \|x\|_2 &= \Bigl(\sum_{i=1}^n |x_i|^2\Bigr)^{1/2}, \\ \|x\|_\infty &= \max_{1 \le i \le n} |x_i| \end{aligned}" />
                <p>はいずれもノルムである。<InlineMath math="\|\cdot\|_1" /> と <InlineMath math="\|\cdot\|_\infty" /> の三角不等式は、成分ごとの <InlineMath math="|x_i + y_i| \le |x_i| + |y_i|" /> の和または最大値をとれば得られる。<InlineMath math="x = (3, -4)" /> では <InlineMath math="\|x\|_1 = 7" />、<InlineMath math="\|x\|_2 = 5" />、<InlineMath math="\|x\|_\infty = 4" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">三角不等式からは、ノルム自身が「急には変化しない」関数であることがわかります。この不等式は、以後の極限の議論で何度も使います。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (逆向きの三角不等式)">
                <p>ノルム空間 <InlineMath math="X" /> の任意の元 <InlineMath math="x, y" /> に対して、次が成り立つ。</p>
                <BlockMath math="\bigl|\,\|x\| - \|y\|\,\bigr| \le \|x - y\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角不等式より <InlineMath math="\|x\| \le \|x - y\| + \|y\|" /> なので、<InlineMath math="\|x\| - \|y\| \le \|x - y\|" /> である。<InlineMath math="x" /> と <InlineMath math="y" /> を入れ替え、斉次性から得られる <InlineMath math="\|y - x\| = \|x - y\|" /> を使うと <InlineMath math="\|y\| - \|x\| \le \|x - y\|" /> となる。2つを合わせて主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数列空間</h2>
            <p className="leading-relaxed">有限次元の例の添字を無限に延ばすと、数列の空間が得られます。ただし無限和は発散しうるので、ノルムが有限になる数列だけを集めます。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (数列空間)">
                <p><InlineMath math="1 \le p < \infty" /> に対して、<InlineMath math="\mathbb{K}" /> の数列 <InlineMath math="x = (x_1, x_2, \ldots)" /> で <InlineMath math="\displaystyle \sum_{n} |x_n|^p < \infty" /> を満たすもの全体を <InlineMath math="\ell^p" />（<InlineMath math="l^p" /> とも書く）とし、</p>
                <BlockMath math="\|x\|_p = \Bigl(\sum_{n=1}^\infty |x_n|^p\Bigr)^{1/p}" />
                <p>と定める。また、有界な数列全体を <InlineMath math="\ell^\infty" /> とし、</p>
                <BlockMath math="\|x\|_\infty = \sup_{n} |x_n|" />
                <p>と定める。<InlineMath math="0" /> に収束する数列全体を <InlineMath math="c_0" /> と書き、ノルム <InlineMath math="\|\cdot\|_\infty" /> を与える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (どの空間に属するか)">
                <p><InlineMath math="x_n = 1/n" /> とする。<InlineMath math="\displaystyle \sum_n 1/n" /> は発散し <InlineMath math="\displaystyle \sum_n 1/n^2" /> は収束するので、<InlineMath math="x \notin \ell^1" /> かつ <InlineMath math="x \in \ell^2" /> である。また <InlineMath math="x_n \to 0" /> なので <InlineMath math="x \in c_0" /> であり、<InlineMath math="\|x\|_\infty = 1" /> となる。定数数列 <InlineMath math="(1, 1, 1, \ldots)" /> は <InlineMath math="\ell^\infty" /> に属するが <InlineMath math="c_0" /> にも <InlineMath math="\ell^p" />（<InlineMath math="p < \infty" />）にも属さない。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\ell^p" /> が本当にベクトル空間であり、<InlineMath math="\|\cdot\|_p" /> がノルムになることは、証明が必要です。鍵は有限和のミンコフスキーの不等式です。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (数列空間はノルム空間)">
                <p><InlineMath math="1 \le p \le \infty" /> に対して、<InlineMath math="\ell^p" /> はベクトル空間であり、<InlineMath math="\|\cdot\|_p" /> はその上のノルムである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正定値性と斉次性は定義から直ちに従う。<InlineMath math="p = \infty" /> の三角不等式は <InlineMath math="|x_n + y_n| \le \|x\|_\infty + \|y\|_\infty" /> の上限をとればよい。<InlineMath math="1 \le p < \infty" /> とする。<InlineMath math="\mathbb{K}^N" /> におけるミンコフスキーの不等式（3-3 測度論 Theorem 4.3-2 を <InlineMath math="\{1, \ldots, N\}" /> 上の個数測度に適用する）より、各 <InlineMath math="N" /> で</p>
                <BlockMath math="\begin{aligned} &\Bigl(\sum_{n=1}^N |x_n + y_n|^p\Bigr)^{1/p} \\ &\quad \le \Bigl(\sum_{n=1}^N |x_n|^p\Bigr)^{1/p} + \Bigl(\sum_{n=1}^N |y_n|^p\Bigr)^{1/p} \\ &\quad \le \|x\|_p + \|y\|_p \end{aligned}" />
                <p>が成り立つ。<InlineMath math="N \to \infty" /> とすると、<InlineMath math="x + y \in \ell^p" /> であり <InlineMath math="\|x + y\|_p \le \|x\|_p + \|y\|_p" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数空間</h2>
            <p className="leading-relaxed">関数解析の主役は関数の空間です。連続関数には「最大のずれ」で測る方法があり、可積分関数には積分で測る方法があります。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (連続関数の空間とルベーグ空間)">
                <p>有界閉区間 <InlineMath math="[a, b]" /> 上の <InlineMath math="\mathbb{K}" /> 値連続関数全体を <InlineMath math="C[a,b]" />（<InlineMath math="C([a,b])" /> とも書く）とし、<b>一様ノルム（uniform norm）</b>、別名<b>上限ノルム（sup norm）</b>を</p>
                <BlockMath math="\|f\|_\infty = \max_{a \le t \le b} |f(t)|" />
                <p>と定める。また、測度空間 <InlineMath math="(\Omega, \mathcal{F}, \mu)" /> と <InlineMath math="1 \le p < \infty" /> に対して、<InlineMath math="|f|^p" /> が可積分な可測関数を、ほとんど至るところ等しいものを同一視して集めた空間を <InlineMath math="L^p(\mu)" />（<InlineMath math="L^p(\Omega)" /> とも書く）とし、</p>
                <BlockMath math="\|f\|_p = \Bigl(\int_\Omega |f|^p \, d\mu\Bigr)^{1/p}" />
                <p>と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (同じ関数の2つの大きさ)">
                <p><InlineMath math="f_n(t) = t^n" /> を <InlineMath math="C[0,1]" /> の元とみなすと、最大値は <InlineMath math="t = 1" /> でとるので <InlineMath math="\|f_n\|_\infty = 1" /> である。一方 <InlineMath math="L^1(0,1)" /> の元とみなすと</p>
                <BlockMath math="\|f_n\|_1 = \int_0^1 t^n \, dt = \frac{1}{n + 1}" />
                <p>となり、<InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に近づく。どのノルムで測るかによって、「小さい関数」の意味が変わる。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="L^p(\mu)" /> の三角不等式は 3-3 測度論のミンコフスキーの不等式そのものです。同一視を行うのは、<InlineMath math="\|f\|_p = 0" /> から導けるのが「ほとんど至るところ <InlineMath math="f = 0" />」までだからです。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (積分ノルムは連続関数の上でもノルム)">
                <p><InlineMath math="C[a,b]" /> に <InlineMath math="\displaystyle \|f\|_1 = \int_a^b |f(t)| \, dt" /> を与えると、ノルム空間になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>斉次性と三角不等式は積分の線形性と単調性から従う。<InlineMath math="\|f\|_1 = 0" /> とする。もし <InlineMath math="f(t_0) \ne 0" /> となる点があれば、連続性により <InlineMath math="t_0" /> を含む長さ正の区間 <InlineMath math="J \subset [a,b]" /> で <InlineMath math="|f| \ge |f(t_0)|/2" /> となる。このとき <InlineMath math="\|f\|_1 \ge |J|\,|f(t_0)|/2 > 0" /> となり矛盾する。したがって <InlineMath math="f = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この証明のように、正定値性の確認には空間の元がどのような関数かという情報が必要になります。最後に、正定値性を外した概念にも名前を付けておきます。</p>

            <ContentBox type="remark" title="セミノルム">
                <p>正定値性を除き、斉次性と三角不等式だけを満たす関数を<b>セミノルム（seminorm）</b>、または<b>半ノルム</b>といいます。同一視をする前の <InlineMath math="p" /> 乗可積分関数の空間では、<InlineMath math="\|\cdot\|_p" /> はセミノルムです。1つのノルムでは表せない収束を扱うために、多数のセミノルムを同時に使う理論が Chapter 11 の局所凸空間です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ノルムは、正定値性・斉次性・三角不等式を満たす「大きさ」の関数である（Definition 1.1-1）。</li>
                    <li><InlineMath math="\mathbb{K}^n" />、<InlineMath math="\ell^p" />、<InlineMath math="c_0" />、<InlineMath math="C[a,b]" />、<InlineMath math="L^p(\mu)" /> が基本的な例である。</li>
                    <li><InlineMath math="\ell^p" /> と <InlineMath math="L^p" /> の三角不等式はミンコフスキーの不等式である（Theorem 1.1-1）。</li>
                    <li>同じ関数の集合でも、ノルムを変えると大きさの測り方が変わる（Example 1.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
