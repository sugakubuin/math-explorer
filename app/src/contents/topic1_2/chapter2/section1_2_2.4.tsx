import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function HyperbolicFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">指数関数 <InlineMath math="e^x" /> と <InlineMath math="e^{-x}" /> を組み合わせると、三角関数によく似た性質をもつ関数が得られます。本節では、この双曲線関数とその逆関数を調べます。微分方程式や積分の計算で、繰り返し現れる関数です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲線関数の定義と恒等式</h2>
            <p className="leading-relaxed">指数関数は、偶関数の部分と奇関数の部分に分けられます。この2つに名前を付けます。</p>

            <p className="leading-relaxed">2つの部分は、指数関数 <InlineMath math="e^x" /> を、偶関数と奇関数の平均の形に分けて得られます。どんな関数でも、<InlineMath math="f(x)" /> と <InlineMath math="f(-x)" /> の和の半分と差の半分に分けられ、前者は偶関数、後者は奇関数になります。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (双曲線関数)">
                <p>実数 <InlineMath math="x" /> に対し、次の関数を定める。順に<b>双曲線余弦（ハイパボリックコサイン、hyperbolic cosine）</b>、<b>双曲線正弦（ハイパボリックサイン、hyperbolic sine）</b>、<b>双曲線正接（hyperbolic tangent）</b>といい、これらを<b>双曲線関数（hyperbolic functions）</b>と総称する。</p>
                <BlockMath math="\begin{aligned} \cosh x &= \frac{e^x + e^{-x}}{2}, \\ \sinh x &= \frac{e^x - e^{-x}}{2}, \\ \tanh x &= \frac{\sinh x}{\cosh x} \end{aligned}" />
                <p><InlineMath math="\cosh x" /> は <InlineMath math="\mathrm{ch}\, x" />、<InlineMath math="\sinh x" /> は <InlineMath math="\mathrm{sh}\, x" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (特別な値)">
                <p><InlineMath math="\cosh 0 = 1" />、<InlineMath math="\sinh 0 = 0" /> である。<InlineMath math="x = \log 2" /> では <InlineMath math="e^x = 2" /> なので、<InlineMath math="\cosh x = 5/4" />、<InlineMath math="\sinh x = 3/4" />、<InlineMath math="\tanh x = 3/5" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\cosh" /> は偶関数、<InlineMath math="\sinh" /> と <InlineMath math="\tanh" /> は奇関数です。三角関数の恒等式に対応する式は、符号が一部だけ異なります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (基本の恒等式)">
                <p>実数 <InlineMath math="x, y" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \cosh^2 x - \sinh^2 x &= 1, \\ \sinh(x + y) &= \sinh x \cosh y \\ &\quad + \cosh x \sinh y, \\ \cosh(x + y) &= \cosh x \cosh y \\ &\quad + \sinh x \sinh y \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\cosh x + \sinh x = e^x" />、<InlineMath math="\cosh x - \sinh x = e^{-x}" /> である。2式を掛けると第1式を得る。第2式の右辺は、定義を代入して展開すると <InlineMath math="(2 e^{x+y} - 2 e^{-x-y}) / 4" /> となり、<InlineMath math="\sinh(x+y)" /> に等しい。第3式も同様に <InlineMath math="(2 e^{x+y} + 2 e^{-x-y}) / 4" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">第1式は、点 <InlineMath math="(\cosh t, \sinh t)" /> が双曲線 <InlineMath math="X^2 - Y^2 = 1" /> の右の枝にあることを表します。これが名前の由来です。三角関数では、点 <InlineMath math="(\cos t, \sin t)" /> が単位円を描きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">導関数とグラフ</h2>
            <p className="leading-relaxed">指数関数の微分から、双曲線関数の微分はすぐに計算できます。</p>

            <p className="leading-relaxed">三角関数では、<InlineMath math="\cos x" /> を微分すると符号が変わって <InlineMath math="-\sin x" /> になりました。双曲線関数では、この符号の変化が起こりません。そのため、2回微分すると元の関数に戻り、微分方程式 <InlineMath math="y'' = y" /> の解として自然に現れます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (双曲線関数の微分)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} (\sinh x)' &= \cosh x, \\ (\cosh x)' &= \sinh x, \\ (\tanh x)' &= \frac{1}{\cosh^2 x} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(e^{-x})' = -e^{-x}" /> を使うと、<InlineMath math="\sinh" /> の導関数は <InlineMath math="(e^x + e^{-x}) / 2" />、<InlineMath math="\cosh" /> の導関数は <InlineMath math="(e^x - e^{-x}) / 2" /> である。<InlineMath math="\tanh" /> は商の微分公式を使う。分子は <InlineMath math="\cosh^2 x - \sinh^2 x" /> となり、Proposition 2.4-1 により <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>双曲線関数のグラフ。<InlineMath math="\cosh x" /> は偶関数、<InlineMath math="\sinh x" /> は奇関数で、<InlineMath math="\tanh x" /> は <InlineMath math="y = \pm 1" /> を漸近線にもつ。</>}>
                <Fig2_4_1 />
            </Figure>
            <p className="leading-relaxed"><InlineMath math="\cosh x \geq 1" /> なので <InlineMath math="\sinh" /> は単調増加です。また <InlineMath math="\tanh x" /> は単調増加で、<InlineMath math="x \to \pm\infty" /> のとき <InlineMath math="\pm 1" /> に近づきます。</p>

            <ContentBox type="example" title="Example 2.4-2 (懸垂線)">
                <p><InlineMath math="y = a \cosh(x/a)" />（<InlineMath math="a > 0" />）のグラフを<b>懸垂線</b>（けんすいせん、カテナリー、catenary）という。一様な重さの鎖の両端を持って垂らすと、この形になる。<InlineMath math="y' = \sinh(x/a)" /> なので、<InlineMath math="1 + (y')^2 = \cosh^2(x/a)" /> となり、弧の長さが積分で簡単に計算できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆双曲線関数と積分への応用</h2>
            <p className="leading-relaxed"><InlineMath math="\sinh" /> は実数全体から実数全体への単調増加な全単射なので、逆関数をもちます。<InlineMath math="\cosh" /> は <InlineMath math="x \geq 0" /> に制限すると、<InlineMath math="[1, \infty)" /> への全単射になります。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (逆双曲線関数)">
                <p><InlineMath math="\sinh" /> の逆関数（定義域は実数全体）を <InlineMath math="\sinh^{-1}" /> または <InlineMath math="\mathrm{arsinh}" />、<InlineMath math="x \geq 0" /> に制限した <InlineMath math="\cosh" /> の逆関数（定義域は <InlineMath math="[1, \infty)" />）を <InlineMath math="\cosh^{-1}" /> または <InlineMath math="\mathrm{arcosh}" />、<InlineMath math="\tanh" /> の逆関数（定義域は <InlineMath math="(-1, 1)" />）を <InlineMath math="\tanh^{-1}" /> または <InlineMath math="\mathrm{artanh}" /> と書き、<b>逆双曲線関数（inverse hyperbolic functions）</b>という。<InlineMath math="\sinh^{-1} x" /> は <InlineMath math="1/\sinh x" /> ではないことに注意する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (逆双曲線関数の値)">
                <p>Example 2.4-1 より <InlineMath math="\sinh^{-1}(3/4) = \log 2" />、<InlineMath math="\cosh^{-1}(5/4) = \log 2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">双曲線関数が指数関数で書けるので、逆関数は対数で書けます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (逆双曲線関数の対数表示と微分)">
                <p>任意の実数 <InlineMath math="x" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \sinh^{-1} x &= \log \left( x + \sqrt{x^2 + 1} \right), \\ (\sinh^{-1} x)' &= \frac{1}{\sqrt{x^2 + 1}} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y = \sinh^{-1} x" /> とおくと <InlineMath math="e^y - e^{-y} = 2x" /> である。<InlineMath math="u = e^y > 0" /> とすると <InlineMath math="u^2 - 2xu - 1 = 0" /> となる。正の解は <InlineMath math="u = x + \sqrt{x^2 + 1}" /> なので、第1式を得る。</p>
                <p>逆関数の微分公式より、導関数は <InlineMath math="1 / \cosh y" /> である。<InlineMath math="\cosh y > 0" /> と Proposition 2.4-1 より <InlineMath math="\cosh y = \sqrt{1 + x^2}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、そのまま積分公式になります。高校で学んだように、定積分は原始関数（微分すると被積分関数になる関数）の差で計算できるからです（第3章で改めて扱います）。</p>

            <ContentBox type="example" title="Example 2.4-4 (根号を含む積分)">
                <BlockMath math="\int_0^{3/4} \frac{dx}{\sqrt{x^2 + 1}} = \sinh^{-1} \frac{3}{4} = \log 2" />
            </ContentBox>

            <p className="leading-relaxed">この積分は、三角置換のような工夫をしなくても、逆双曲線関数を知っていれば一度で計算できます。根号の中が <InlineMath math="x^2 + 1" /> の形をしているときは、<InlineMath math="x = \sinh t" /> と置くと、恒等式によって根号が外れるからです。</p>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラーの公式</h2>
            <p className="leading-relaxed">三角関数の恒等式と双曲線関数の恒等式は、符号が一部違うだけでよく似ています。この類似は、指数関数の変数を複素数に広げると説明できます。ここでは、高校で学んだ複素数 <InlineMath math="i" />（<InlineMath math="i^2 = -1" />）を使って、純虚数の指数を定義します。</p>

            <ContentBox type="definition" title="Definition 2.4-3 (複素指数関数とオイラーの公式)">
                <p>実数 <InlineMath math="\theta" /> に対し、複素数 <InlineMath math="e^{i\theta}" /> を次の式で定める。</p>
                <BlockMath math="e^{i\theta} = \cos\theta + i \sin\theta" />
                <p>この式を<b>オイラーの公式</b>（Euler's formula）という。さらに実数 <InlineMath math="x, y" /> に対し、<InlineMath math="e^{x + iy} = e^x e^{iy}" /> と定める。<InlineMath math="\exp(i\theta)" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-5 (オイラーの公式の値)">
                <p><InlineMath math="e^{i\pi/2} = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} = i" />、<InlineMath math="e^{i\pi} = -1" />、<InlineMath math="e^{2\pi i} = 1" /> である。特に <InlineMath math="e^{i\pi} + 1 = 0" /> が成り立つ。また、<InlineMath math="e^{i\theta}" /> は複素平面上で、原点を中心とする半径 <InlineMath math="1" /> の円（単位円）上の、偏角 <InlineMath math="\theta" /> の点を表す。</p>
            </ContentBox>
            <p className="leading-relaxed">この定義は、実数の指数関数と同じ指数法則を満たします。三角関数の加法定理が、そのまま指数法則になるのです。</p>

            <ContentBox type="proposition" title="Proposition 2.4-3 (複素指数関数の性質)">
                <p>実数 <InlineMath math="\alpha, \beta, \theta" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} e^{i\alpha} e^{i\beta} &= e^{i(\alpha + \beta)}, \\ |e^{i\theta}| &= 1, \\ \cos\theta &= \frac{e^{i\theta} + e^{-i\theta}}{2}, \\ \sin\theta &= \frac{e^{i\theta} - e^{-i\theta}}{2i} \end{aligned}" />
                <p>さらに、<InlineMath math="e^{i\theta} = 1" /> となるのは <InlineMath math="\theta" /> が <InlineMath math="2\pi" /> の整数倍のときに限る。したがって <InlineMath math="e^{i\theta}" /> は周期 <InlineMath math="2\pi" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義に代入して展開すると、<InlineMath math="i^2 = -1" /> より</p>
                <BlockMath math="\begin{aligned} e^{i\alpha} e^{i\beta} &= (\cos\alpha\cos\beta - \sin\alpha\sin\beta) \\ &\quad + i(\sin\alpha\cos\beta + \cos\alpha\sin\beta) \end{aligned}" />
                <p>となる。三角関数の加法定理より、これは <InlineMath math="\cos(\alpha+\beta) + i\sin(\alpha+\beta) = e^{i(\alpha+\beta)}" /> に等しい。</p>
                <p><InlineMath math="|e^{i\theta}|^2 = \cos^2\theta + \sin^2\theta = 1" /> である。<InlineMath math="e^{-i\theta} = \cos\theta - i\sin\theta" />（<InlineMath math="\cos" /> は偶関数、<InlineMath math="\sin" /> は奇関数）を <InlineMath math="e^{i\theta}" /> と足し引きすると、残りの2式を得る。</p>
                <p>最後に、<InlineMath math="e^{i\theta} = 1" /> は <InlineMath math="\cos\theta = 1" /> かつ <InlineMath math="\sin\theta = 0" /> と同値であり、これは <InlineMath math="\theta" /> が <InlineMath math="2\pi" /> の整数倍であることと同値である。<InlineMath math="e^{i(\theta + 2\pi)} = e^{i\theta} e^{2\pi i} = e^{i\theta}" /> より周期 <InlineMath math="2\pi" /> をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">命題の <InlineMath math="\cos" />、<InlineMath math="\sin" /> の表示を、<InlineMath math="\cosh" />、<InlineMath math="\sinh" /> の定義と比べてみましょう。</p>

            <ContentBox type="remark" title="三角関数と双曲線関数の関係">
                <p>Definition 2.4-1 の式の <InlineMath math="x" /> に形式的に <InlineMath math="i\theta" /> を代入すると、上の命題から <InlineMath math="\cosh(i\theta) = \cos\theta" />、<InlineMath math="\sinh(i\theta) = i\sin\theta" /> となります。三角関数の公式と双曲線関数の公式がよく似ていて、符号だけが違うのはこのためです。例えば <InlineMath math="\cosh^2 - \sinh^2 = 1" /> に代入すると <InlineMath math="\cos^2\theta + \sin^2\theta = 1" /> が得られます。<InlineMath math="e^{i\theta}" /> がなぜこの式で定義されるのが自然なのかは §4.4 のテイラー展開から、複素数を変数とする指数関数の一般論は複素解析で学びます。</p>
            </ContentBox>
            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\cosh x" />、<InlineMath math="\sinh x" /> は、<InlineMath math="e^x" /> の偶関数部分と奇関数部分である。</li>
                    <li><InlineMath math="\cosh^2 x - \sinh^2 x = 1" /> が成り立つ。</li>
                    <li><InlineMath math="\sinh" /> と <InlineMath math="\cosh" /> は、微分すると互いに入れ替わる。</li>
                    <li>逆双曲線関数は対数で表せ、根号を含む積分の原始関数になる。</li>
                    <li>オイラーの公式 <InlineMath math="e^{i\theta} = \cos\theta + i\sin\theta" /> で純虚数の指数を定めると、指数法則 <InlineMath math="e^{i\alpha}e^{i\beta} = e^{i(\alpha+\beta)}" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
