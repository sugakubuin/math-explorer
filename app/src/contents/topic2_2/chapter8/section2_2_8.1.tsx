import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_1_1 } from '../figures/Figures';

export default function Section2_2_8_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまで、関数は主に <InlineMath math="y = f(x)" /> のように「陽（よう）」に表されたもの（<strong>陽関数</strong>、explicit function）を扱ってきました。
                しかし、図形の方程式 <InlineMath math="x^2 + y^2 = 1" /> のように、変数 <InlineMath math="x" /> と <InlineMath math="y" /> の関係が <InlineMath math="F(x,y) = 0" /> という方程式の形で与えられることがあります。
                このように方程式に「陰（いん）」に潜んでいる関数の関係を<strong>陰関数</strong>（implicit function）と呼びます。
            </p>
            <p>
                本章では、「方程式 <InlineMath math="F(x,y) = 0" /> が与えられたとき、そこから局所的に関数 <InlineMath math="y = f(x)" /> を作ることができるか？」という問いに答える<strong>陰関数定理</strong>について学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">陰関数定理（1変数版）</h2>

            <p>
                方程式 <InlineMath math="F(x,y) = 0" /> が常に全域で一つの関数 <InlineMath math="y = f(x)" /> を定めるとは限りません。
                例えば円の方程式 <InlineMath math="x^2 + y^2 - 1 = 0" /> であれば、ある <InlineMath math="x" /> に対して <InlineMath math="y" /> は正負の2つの値をとり得るため、一つの関数にはなりません。
                しかし、円上の特定の点 <InlineMath math="(x_0, y_0)" /> の「ごく近く（局所的）」に限定すれば、上半円 <InlineMath math="y = \sqrt{1-x^2}" /> や下半円 <InlineMath math="y = -\sqrt{1-x^2}" /> のように一意な関数を定めることができます。
            </p>
            <p>
                この「局所的に1価関数が定まるための条件」を与えるのが陰関数定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (陰関数定理：1変数版)">
                <p>
                    <InlineMath math="D \subset \mathbb{R}^2" /> を開領域とし、関数 <InlineMath math="F: D \to \mathbb{R}" /> は <InlineMath math="C^1" /> 級であるとする。
                </p>
                <p className="mt-2">
                    点 <InlineMath math="(a, b) \in D" /> において、次の2つの条件が成り立つと仮定する：
                </p>
                <ol className="list-decimal list-inside mt-2 space-y-1">
                    <li><InlineMath math="F(a, b) = 0" /> （点が図形上にある）</li>
                    <li><InlineMath math="F_y(a, b) \neq 0" /> （<InlineMath math="y" /> 方向の偏微分が0でない）</li>
                </ol>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    （※ <InlineMath math="F_y" /> は <InlineMath math="\frac{\partial F}{\partial y}" /> の略記）
                </p>
                <p className="mt-2">
                    このとき、<InlineMath math="a" /> の開区間（近傍）<InlineMath math="I" /> と、<InlineMath math="b" /> の開区間（近傍）<InlineMath math="J" /> が存在して、次の性質を満たす唯一の <InlineMath math="C^1" /> 級関数 <InlineMath math="f: I \to J" /> が定まる：
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><InlineMath math="b = f(a)" /></li>
                    <li>すべての <InlineMath math="x \in I" /> に対して<BlockMath math="F(x, f(x)) = 0" />が成り立つ。</li>
                </ul>
                <p className="mt-2">
                    すなわち、方程式 <InlineMath math="F(x, y) = 0" /> は点 <InlineMath math="(a,b)" /> の近傍で、<InlineMath math="y = f(x)" /> の形に一意に「解ける」。
                </p>
            </ContentBox>

            <p>
                幾何学的には、条件 <InlineMath math="F_y(a, b) \neq 0" /> は「点 <InlineMath math="(a, b)" /> における接線が <InlineMath math="y" /> 軸と平行（つまり垂直な接線）ではない」ことを意味しています。
                接線が垂直でなければ、その点の周辺で曲線を <InlineMath math="x" /> に対する関数としてグラフに表すことができる、という直感的に極めて自然な主張です。
            </p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F_y(a,b) \neq 0" /> であるから、<InlineMath math="F" /> を <InlineMath math="-F" /> に取り替えて <InlineMath math="F_y(a,b) > 0" /> としてよい。<InlineMath math="F" /> は <InlineMath math="C^1" /> 級なので <InlineMath math="F_y" /> は連続であり、<InlineMath math="r > 0" /> を十分小さく取れば、閉長方形 <InlineMath math="R = [a-r, a+r] \times [b-r, b+r]" /> は <InlineMath math="D" /> に含まれ、<InlineMath math="R" /> 上で <InlineMath math="F_y > 0" /> が成り立つ。</p>
                <p className="mt-2">存在と一意性を示す。各 <InlineMath math="x \in [a-r, a+r]" /> に対して、<InlineMath math="y \mapsto F(x,y)" /> は <InlineMath math="[b-r, b+r]" /> で狭義単調増加である。<InlineMath math="F(a,b) = 0" /> であるから <InlineMath math="F(a, b-r) < 0 < F(a, b+r)" /> が成り立つ。<InlineMath math="F" /> は連続であるから、<InlineMath math="0 < \delta \leq r" /> を十分小さく取れば、<InlineMath math="I = (a-\delta, a+\delta)" /> の任意の <InlineMath math="x" /> に対して <InlineMath math="F(x, b-r) < 0 < F(x, b+r)" /> が成り立つ。このとき、各 <InlineMath math="x \in I" /> について、中間値の定理より <InlineMath math="F(x,y) = 0" /> をみたす <InlineMath math="y \in J = (b-r, b+r)" /> が存在し、単調性より、それはただ1つである。これを <InlineMath math="f(x)" /> と定める。<InlineMath math="F(a,b) = 0" /> と一意性から <InlineMath math="f(a) = b" /> であり、<InlineMath math="I \times J" /> 内の解は <InlineMath math="y = f(x)" /> に限られる。</p>
                <p className="mt-2"><InlineMath math="f" /> の連続性を示す。<InlineMath math="x_0 \in I" />、<InlineMath math="y_0 = f(x_0)" /> とし、<InlineMath math="[y_0 - \varepsilon, y_0 + \varepsilon] \subset J" /> となる <InlineMath math="\varepsilon > 0" /> を任意に取る。単調性より <InlineMath math="F(x_0, y_0 - \varepsilon) < 0 < F(x_0, y_0 + \varepsilon)" /> であり、<InlineMath math="F" /> の連続性から、<InlineMath math="|x - x_0|" /> が十分小さければ <InlineMath math="F(x, y_0 - \varepsilon) < 0 < F(x, y_0 + \varepsilon)" /> が成り立つ。このとき <InlineMath math="F(x, f(x)) = 0" /> をみたす <InlineMath math="f(x)" /> は、中間値の定理と単調性により <InlineMath math="(y_0 - \varepsilon, y_0 + \varepsilon)" /> の中にある。よって <InlineMath math="f" /> は <InlineMath math="x_0" /> で連続である。</p>
                <p className="mt-2"><InlineMath math="f" /> の微分可能性を示す。<InlineMath math="x, x + h \in I" /> とし、<InlineMath math="y = f(x)" />、<InlineMath math="k = f(x+h) - f(x)" /> とおく。<InlineMath math="R" /> は凸であるから、線分 <InlineMath math="\{(x + th, y + tk) : 0 \leq t \leq 1\}" /> は <InlineMath math="R" /> に含まれる。<InlineMath math="g(t) = F(x + th, y + tk)" /> に平均値の定理を適用すると、<InlineMath math="g(1) = g(0) = 0" /> より、ある <InlineMath math="\theta \in (0,1)" /> が存在して</p>
                <BlockMath math="\begin{aligned} 0 &= g'(\theta) = F_x(\xi)\,h + F_y(\xi)\,k, \\ \xi &= (x + \theta h,\ y + \theta k) \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="F_y(\xi) > 0" /> であるから <InlineMath math="\dfrac{k}{h} = -\dfrac{F_x(\xi)}{F_y(\xi)}" /> である。<InlineMath math="h \to 0" /> のとき、<InlineMath math="f" /> の連続性より <InlineMath math="k \to 0" /> なので <InlineMath math="\xi \to (x, y)" /> であり、<InlineMath math="F_x, F_y" /> の連続性から</p>
                <BlockMath math="f'(x) = \lim_{h \to 0}\frac{k}{h} = -\frac{F_x(x, f(x))}{F_y(x, f(x))}" />
                <p className="mt-2">を得る。右辺は <InlineMath math="x" /> の連続関数であるから、<InlineMath math="f" /> は <InlineMath math="C^1" /> 級である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理の主張を具体的な曲線で確かめてみます。まず条件が成り立つ点と、成り立たない点の両方を円で見比べます。
            </p>

            <ContentBox type="example" title="Example 8.1-1 (円の陰関数)">
                <p>円 <InlineMath math="x^2 + y^2 = 1" /> すなわち <InlineMath math="F(x,y) = x^2 + y^2 - 1 = 0" /> を考える。点 <InlineMath math="(0, 1)" /> では <InlineMath math="F_y = 2y = 2 \neq 0" /> であるから、<InlineMath math="(0,1)" /> の近傍で <InlineMath math="y" /> は <InlineMath math="x" /> の関数として定まり、それは <InlineMath math="y = \sqrt{1 - x^2}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 8.1-1" caption={<>円 <InlineMath math="x^2+y^2=1" />。<InlineMath math="F_y\neq 0" /> の点 <InlineMath math="(0,1)" /> の近くでは、<InlineMath math="y=\sqrt{1-x^2}" /> のグラフになる。<InlineMath math="F_y=0" /> の点 <InlineMath math="(\pm1,0)" /> では、成り立たない。</>}>
                <Fig8_1_1 />
            </Figure>

            <p className="leading-relaxed">条件が破れる点を調べます。</p>

            <ContentBox type="example" title="Example 8.1-2 (条件が破れる点)">
                <p>円 <InlineMath math="x^2 + y^2 = 1" /> の点 <InlineMath math="(1, 0)" /> では <InlineMath math="F_y = 2y = 0" /> となり、定理は適用できない。実際、<InlineMath math="x < 1" /> を <InlineMath math="1" /> に近づけると <InlineMath math="y = \pm\sqrt{1 - x^2}" /> の2つの値が現れ、<InlineMath math="x > 1" /> では解がないので、<InlineMath math="(1,0)" /> の近くで <InlineMath math="y" /> を <InlineMath math="x" /> の関数として表すことはできない。一方、<InlineMath math="F_x = 2x = 2 \neq 0" /> であるから、<InlineMath math="x" /> と <InlineMath math="y" /> の役割を入れ替えれば、<InlineMath math="x = \sqrt{1 - y^2}" /> と <InlineMath math="x" /> を <InlineMath math="y" /> の関数として表せる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-3 (初等関数で表せない陰関数)">
                <p><InlineMath math="F(x,y) = x + y + \sin(xy) = 0" /> は点 <InlineMath math="(0,0)" /> を通り、<InlineMath math="F_y = 1 + x\cos(xy)" /> は <InlineMath math="(0,0)" /> で <InlineMath math="1 \neq 0" /> である。よって <InlineMath math="(0,0)" /> の近傍で <InlineMath math="y" /> は <InlineMath math="x" /> の <InlineMath math="C^1" /> 級関数として定まる。この関数を初等関数で書き表すことはできないが、<InlineMath math="F_x = 1 + y\cos(xy) = 1" /> より、<InlineMath math="(0,0)" /> での傾きは <InlineMath math="-F_x/F_y = -1" /> と求まる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">陰関数の導関数</h2>

            <p>
                陰関数定理の素晴らしい点は、関数 <InlineMath math="f(x)" /> の具体的な「式形」が分からなくても、方程式 <InlineMath math="F(x, y) = 0" /> から直接、その導関数（微係数）を計算できる公式を提供してくれることです。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (陰関数の微分公式)">
                <p>
                    Theorem 8.1-1 の条件の下で、陰関数 <InlineMath math="y = f(x)" /> の点 <InlineMath math="x \in I" /> における導関数は次の式で与えられる：
                </p>
                <BlockMath math="\frac{dy}{dx} = - \frac{F_x(x, y)}{F_y(x, y)}" />
                <p className="mt-2">
                    あるいは、点 <InlineMath math="(a, b)" /> での微係数であれば：
                </p>
                <BlockMath math="f'(a) = - \frac{F_x(a, b)}{F_y(a, b)}" />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    （※ ただし、右辺の <InlineMath math="y" /> には <InlineMath math="f(x)" /> が代入されるものとする。分母が0でないことは定理の仮定から保証されている。）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    陰関数定理によって <InlineMath math="I" /> 上で恒等的に <InlineMath math="F(x, f(x)) = 0" /> が成り立つことが保証されている。
                    両辺を合成関数の微分法則（連鎖律）を用いて <InlineMath math="x" /> で微分する。
                </p>
                <p className="mt-2">
                    左辺の微分は、
                </p>
                <BlockMath math="\begin{aligned}
                                    \frac{d}{dx} F(x, f(x)) &= \frac{\partial F}{\partial x} \cdot \frac{dx}{dx} + \frac{\partial F}{\partial y} \cdot \frac{df(x)}{dx} \\
                                    &= F_x(x, y) \cdot 1 + F_y(x, y) \cdot \frac{dy}{dx}
                                \end{aligned}" />
                <p>
                    となる。右辺の定数0の微分は0であるから、
                </p>
                <BlockMath math="F_x(x, y) + F_y(x, y) \cdot \frac{dy}{dx} = 0" />
                <p className="mt-2">
                    <InlineMath math="F_y(x, y) \neq 0" />（近傍を十分小さく取れば保証される）であるため、これを <InlineMath math="\frac{dy}{dx}" /> について解くことができる：
                </p>
                <BlockMath math="\frac{dy}{dx} = - \frac{F_x(x, y)}{F_y(x, y)}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この方法を<b>陰関数微分法</b>と呼びます。陽関数に変形不可能な複雑な方程式（例えば <InlineMath math="y^5 + xy + x^3 = 1" /> など）であっても、この公式を使えば接線の傾き等の局所的な振る舞いを解析できます。
            </p>

            <ContentBox type="example" title="Example 8.1-4 (陰関数微分法の計算)">
                <p>曲線 <InlineMath math="x^3 + y^3 = 6xy" />（デカルトの葉線）の点 <InlineMath math="(3,3)" /> における接線の傾きを求める。<InlineMath math="F(x,y) = x^3 + y^3 - 6xy" /> とおくと <InlineMath math="F(3,3) = 27 + 27 - 54 = 0" />、<InlineMath math="F_x = 3x^2 - 6y" />、<InlineMath math="F_y = 3y^2 - 6x" /> であり、<InlineMath math="(3,3)" /> で <InlineMath math="F_x = 9" />、<InlineMath math="F_y = 9 \neq 0" /> である。よって傾きは <InlineMath math="-F_x/F_y = -1" /> である。</p>
            </ContentBox>

            <p>
                最後に、陰関数定理の主張の範囲について注意しておきます。
            </p>

            <ContentBox type="remark" title="陰関数定理の局所性と条件の十分性">
                <p>陰関数定理は、あくまで点 <InlineMath math="(a,b)" /> の近傍での局所的な主張です。定義域を広げて、大域的に <InlineMath math="y" /> を <InlineMath math="x" /> の関数として表せるとは限りません（円の例で、全体では <InlineMath math="y" /> が1価の関数になりません）。また、条件 <InlineMath math="F_y(a,b) \neq 0" /> は十分条件であって、必要条件ではありません。たとえば <InlineMath math="F(x,y) = x - y^3" /> は <InlineMath math="F_y(0,0) = 0" /> ですが、<InlineMath math="y = \sqrt[3]{x}" /> という陰関数が存在します。ただしこの関数は <InlineMath math="x = 0" /> で微分可能ではなく、定理の結論の「<InlineMath math="C^1" /> 級」が成り立たなくなります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「1変数版の陰関数定理」の内容を、次にまとめます。続く §8.2 では「多変数版の陰関数定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>陰関数定理は、方程式 <InlineMath math="F(x, y) = 0" /> から局所的に一意な関数 <InlineMath math="y = f(x)" /> を定義できる十分条件を与える。</li>
                    <li>その条件とは、特定の点 <InlineMath math="(a,b)" /> において <InlineMath math="F(a, b) = 0" /> かつ <InlineMath math="F_y(a, b) \neq 0" /> が成り立つことである。</li>
                    <li>さらに、陰関数の導関数は方程式を解かずに <InlineMath math="\frac{dy}{dx} = -\frac{F_x}{F_y}" /> と偏微分を用いて直接計算できる。</li>
                    <li>陰関数定理は局所的な主張であり、条件 <InlineMath math="F_y \neq 0" /> は <InlineMath math="C^1" /> 級の陰関数が存在するための十分条件である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
