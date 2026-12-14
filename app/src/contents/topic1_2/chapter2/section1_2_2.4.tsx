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
                <p><InlineMath math="y = a \cosh(x/a)" />（<InlineMath math="a > 0" />）のグラフを<b>懸垂線（カテナリー、catenary）</b>という。一様な重さの鎖の両端を持って垂らすと、この形になる。<InlineMath math="y' = \sinh(x/a)" /> なので、<InlineMath math="1 + (y')^2 = \cosh^2(x/a)" /> となり、弧の長さが積分で簡単に計算できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆双曲線関数と積分への応用</h2>
            <p className="leading-relaxed"><InlineMath math="\sinh" /> は実数全体から実数全体への単調増加な全単射なので、逆関数をもちます。<InlineMath math="\cosh" /> は <InlineMath math="x \geq 0" /> に制限すると、<InlineMath math="[1, \infty)" /> への全単射になります。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (逆双曲線関数)">
                <p><InlineMath math="\sinh" /> の逆関数を <InlineMath math="\sinh^{-1}" /> または <InlineMath math="\mathrm{arsinh}" />、<InlineMath math="x \geq 0" /> に制限した <InlineMath math="\cosh" /> の逆関数を <InlineMath math="\cosh^{-1}" /> または <InlineMath math="\mathrm{arcosh}" />、<InlineMath math="\tanh" /> の逆関数を <InlineMath math="\tanh^{-1}" /> または <InlineMath math="\mathrm{artanh}" /> と書き、<b>逆双曲線関数（inverse hyperbolic functions）</b>という。</p>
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
            <p className="leading-relaxed">この定理は、そのまま積分公式になります。</p>

            <ContentBox type="example" title="Example 2.4-4 (根号を含む積分)">
                <BlockMath math="\int_0^{3/4} \frac{dx}{\sqrt{x^2 + 1}} = \sinh^{-1} \frac{3}{4} = \log 2" />
            </ContentBox>

            <p className="leading-relaxed">この積分は、三角置換のような工夫をしなくても、逆双曲線関数を知っていれば一度で計算できます。根号の中が <InlineMath math="x^2 + 1" /> の形をしているときは、<InlineMath math="x = \sinh t" /> と置くと、恒等式によって根号が外れるからです。</p>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="オイラーの公式との対応">
                <p>複素数まで考えると、<InlineMath math="\cos x = \cosh(ix)" />、<InlineMath math="i \sin x = \sinh(ix)" /> という関係があります。三角関数の公式と双曲線関数の公式がよく似ていて、符号だけが違うのはこのためです。詳しくは複素解析で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\cosh x" />、<InlineMath math="\sinh x" /> は、<InlineMath math="e^x" /> の偶関数部分と奇関数部分である。</li>
                    <li><InlineMath math="\cosh^2 x - \sinh^2 x = 1" /> が成り立つ。</li>
                    <li><InlineMath math="\sinh" /> と <InlineMath math="\cosh" /> は、微分すると互いに入れ替わる。</li>
                    <li>逆双曲線関数は対数で表せ、根号を含む積分の原始関数になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
