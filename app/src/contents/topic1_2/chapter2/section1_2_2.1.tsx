import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function DerivativeDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章から<strong>微分</strong>について学びます。前章で学んだ極限の概念を用いて、
                関数の変化の割合（瞬間変化率）を定義します。これが「導関数」の概念です。
                導関数は、関数のグラフの接線の傾きや、物体の瞬間の速度を数学的に捉えるための強力な道具となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 差分商と瞬間変化率
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">差分商と瞬間変化率</h2>

            <p>
                関数 <InlineMath math="f(x)" /> について、独立変数 <InlineMath math="x" /> が <InlineMath math="a" /> から <InlineMath math="a+h" /> まで変化するときの
                平均的な変化の割合を考えます。
            </p>

            <p className="leading-relaxed">例として、車の位置が時刻の関数で与えられている場合を考えます。移動した距離を経過時間で割った値は、その時間の平均の速さです。しかし、速度計が示すのは、ある一瞬の速さです。時間の幅を <InlineMath math="0" /> にすると分子も分母も <InlineMath math="0" /> になるので、そのままでは割り算ができません。そこで、まず幅を <InlineMath math="h \ne 0" /> に保って比を作り、あとで極限をとる、という順序を踏みます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 （差分商）">
                <p>
                    関数 <InlineMath math="f(x)" /> と <InlineMath math="h \neq 0" /> に対し、<InlineMath math="x" /> の増分 <InlineMath math="h" /> に対する <InlineMath math="f(x)" /> の増分 <InlineMath math="f(x+h) - f(x)" /> の比
                </p>
                <BlockMath math="\frac{f(x+h) - f(x)}{h}" />
                <p>
                    を、<InlineMath math="x" /> から <InlineMath math="x+h" /> までの <InlineMath math="f(x)" /> の<strong>差分商</strong>（difference quotient）または<strong>平均変化率</strong>という。
                    増分を <InlineMath math="\Delta x = h" />、<InlineMath math="\Delta y = f(x + \Delta x) - f(x)" /> と書いて、<InlineMath math="\Delta y / \Delta x" /> とも表す（<InlineMath math="\Delta" /> はデルタと読む）。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 （差分商の計算）">
                <p>
                    <InlineMath math="f(x) = x^2" /> の、<InlineMath math="x = 1" /> から <InlineMath math="1 + h" /> までの差分商は
                </p>
                <BlockMath math="\frac{(1+h)^2 - 1}{h} = \frac{2h + h^2}{h} = 2 + h" />
                <p>
                    である。<InlineMath math="h = 1, 0.1, 0.01" /> とすると、それぞれ <InlineMath math="3, 2.1, 2.01" /> となる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">例の値は、<InlineMath math="h" /> を小さくするにつれて <InlineMath math="2" /> に近づいています。この差分商には、グラフの上で次のような意味があります。</p>

            <ContentBox type="remark" title="差分商の幾何学的な意味">
                <p>
                    差分商は、関数 <InlineMath math="y=f(x)" /> のグラフ上の2点 <InlineMath math="(x, f(x))" /> と <InlineMath math="(x+h, f(x+h))" /> を結ぶ
                    <strong>割線（かっせん）の傾き</strong>を表しています。
                    <InlineMath math="h" /> を <InlineMath math="0" /> に近づけると、割線は点 <InlineMath math="(x, f(x))" /> での接線に近づきます。
                </p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>割線の傾き（差分商）は、<InlineMath math="h \to 0" /> で、点 <InlineMath math="(a, f(a))" /> での接線の傾き <InlineMath math="f'(a)" /> に近づく。</>}>
                <Fig2_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 導関数の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">導関数の定義</h2>

            <p>
                差分商において、増分 <InlineMath math="h" /> を限りなく <InlineMath math="0" /> に近づけたときの極限が<strong>瞬間変化率</strong>です。
                各点の瞬間変化率を対応させた関数が導関数です。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 （微分係数・導関数）">
                <p>
                    関数 <InlineMath math="f" /> と点 <InlineMath math="a" /> について、極限
                </p>
                <BlockMath math="f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}" />
                <p>
                    が存在するとき、<InlineMath math="f" /> は <InlineMath math="x = a" /> で<strong>微分可能</strong>（differentiable）であるといい、<InlineMath math="f'(a)" /> を <InlineMath math="x = a" /> における<strong>微分係数</strong>という。
                    <InlineMath math="f'(a)" /> は <InlineMath math="x = a" /> における接線の傾きを表す。
                </p>
                <p className="mt-2">
                    区間のすべての点で微分可能なとき、各 <InlineMath math="x" /> に <InlineMath math="f'(x)" /> を対応させる関数を <InlineMath math="f" /> の<strong>導関数</strong>（derivative）という。
                    導関数は <InlineMath math="f'(x)" /> のほかに、<InlineMath math="y'" />、<InlineMath math="\dfrac{dy}{dx}" />、<InlineMath math="\dfrac{d}{dx}f(x)" /> などの記号でも表す。
                    導関数を求めることを、<InlineMath math="f" /> を<strong>微分する</strong>という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 （導関数の計算）">
                <p>
                    定義に従って、<InlineMath math="f(x) = x^2" /> の導関数を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <BlockMath math="\begin{aligned} f'(x) &= \lim_{h \to 0} \frac{f(x+h) - f(x)}{h} \\ &= \lim_{h \to 0} \frac{(x+h)^2 - x^2}{h} \\ &= \lim_{h \to 0} \frac{x^2 + 2hx + h^2 - x^2}{h} \\ &= \lim_{h \to 0} \frac{2hx + h^2}{h} \\ &= \lim_{h \to 0} (2x + h) = 2x \end{aligned}" />
                <p>よって、<InlineMath math="(x^2)' = 2x" />。特に <InlineMath math="x = 1" /> での微分係数は <InlineMath math="f'(1) = 2" /> であり、先の例で差分商が近づいていった値と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この計算では、分子を展開して整理すると <InlineMath math="h" /> が約分できました。<InlineMath math="h \to 0" /> の極限をとる前に、分母の <InlineMath math="h" /> を消しておくことが要点です。定義に従う計算は、多くの場合この形で進みます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 微分可能性と連続性
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">微分可能性と連続性</h2>

            <p>
                微分可能である（滑らかに変化する）ことは、連続である（グラフが繋がっている）ことよりも強い条件です。
            </p>

            <p className="leading-relaxed">グラフが <InlineMath math="x = a" /> で接線をもつほど滑らかであれば、少なくともそこで途切れてはいないはずです。次の定理は、この直感を式で裏付けます。証明では、<InlineMath math="f(x) - f(a)" /> を差分商と <InlineMath math="x - a" /> の積に書き直し、前者が有限の値に近づき、後者が <InlineMath math="0" /> に近づくことを使います。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 （微分可能性は連続性を含意する）">
                <p>
                    関数 <InlineMath math="f(x)" /> が <InlineMath math="x = a" /> で微分可能ならば、<InlineMath math="f(x)" /> は <InlineMath math="x = a" /> で連続である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    仮定より、<InlineMath math="x = a + h" /> とおけば <InlineMath math="\displaystyle\lim_{x \to a} \frac{f(x) - f(a)}{x - a} = f'(a)" /> が存在する。
                    <InlineMath math="\displaystyle\lim_{x \to a} f(x) = f(a)" />、すなわち <InlineMath math="\displaystyle\lim_{x \to a} (f(x) - f(a)) = 0" /> を示す。
                    <InlineMath math="x \neq a" /> では
                </p>
                <BlockMath math="f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a)" />
                <p>
                    であり、Proposition 1.3-1 の積の法則より
                </p>
                <BlockMath math="\begin{aligned} \lim_{x \to a} (f(x) - f(a)) &= f'(a) \cdot \lim_{x \to a} (x - a) \\ &= f'(a) \cdot 0 = 0 \end{aligned}" />
                <p>
                    となる。したがって <InlineMath math="\displaystyle\lim_{x \to a} f(x) = f(a)" /> であり、<InlineMath math="f" /> は <InlineMath math="x = a" /> で連続である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の逆、つまり「連続ならば微分可能」は成り立ちません。典型的な反例を見ておきます。</p>

            <ContentBox type="example" title="Example 2.1-3 （逆は不成立：連続だが微分可能でない例）">
                <p>
                    関数 <InlineMath math="f(x) = |x|" /> は <InlineMath math="x = 0" /> で連続であるが、微分可能ではない。
                </p>
                <p className="mt-3"><strong>解説．</strong></p>
                <p>
                    連続であることは <InlineMath math="\displaystyle \lim_{x \to 0} |x| = 0 = f(0)" /> からわかる。
                    微分可能性を調べるため、<InlineMath math="h \to 0" /> の右側極限と左側極限（Definition 1.3-2）を考える。
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>右からは <InlineMath math="h > 0" /> なので <InlineMath math="|h|=h" />：<InlineMath math="\displaystyle\lim_{h \to 0+} \frac{|0+h| - 0}{h} = \lim_{h \to 0+} \frac{h}{h} = 1" /></li>
                    <li>左からは <InlineMath math="h < 0" /> なので <InlineMath math="|h|=-h" />：<InlineMath math="\displaystyle\lim_{h \to 0-} \frac{|0+h| - 0}{h} = \lim_{h \to 0-} \frac{-h}{h} = -1" /></li>
                </ul>
                <p className="mt-2">
                    両者が一致しないため、Theorem 1.3-1 より <InlineMath math="h \to 0" /> の極限は存在せず、<InlineMath math="x = 0" /> では微分可能でない（グラフが原点で尖っている）。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この例から、連続であっても、グラフに折れ曲がり（尖った点）があると微分できないことが分かります。右側から見た傾きと左側から見た傾きが食い違うので、接線を1本に決められないのです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 基本関数の導関数
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">基本関数の導関数</h2>

            <p>
                これ以降の計算で基本となる導関数の公式を導きます。
                指数関数と対数関数の微分には、ネイピア数 <InlineMath math="e" />（Definition 1.2-2）についての次の極限が鍵になります。
                以下、<InlineMath math="\log" /> は底が <InlineMath math="e" /> の対数（自然対数）を表し、指数関数 <InlineMath math="e^x" /> と対数関数 <InlineMath math="\log x" /> が連続であることを使います。
            </p>

            <ContentBox type="lemma" title="Lemma 2.1-1 （e に関する基本極限）">
                <p>次が成り立つ。</p>
                <BlockMath math="
                    \begin{aligned}
                    &\text{(1)} \quad \lim_{t \to 0} (1+t)^{1/t} = e \\
                    &\text{(2)} \quad \lim_{t \to 0} \frac{\log(1+t)}{t} = 1 \\
                    &\text{(3)} \quad \lim_{h \to 0} \frac{e^h - 1}{h} = 1
                    \end{aligned}
                " />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    (1) まず <InlineMath math="t \to 0+" /> の場合を示す。<InlineMath math="0 < t < 1" /> のとき、<InlineMath math="1/t" /> 以下の最大の整数を <InlineMath math="n" /> とすると <InlineMath math="n \leq 1/t < n+1" /> であり、<InlineMath math="\dfrac{1}{n+1} < t \leq \dfrac{1}{n}" /> である。底と指数をそれぞれ大小比較して
                </p>
                <BlockMath math="
                    \begin{aligned}
                    \left(1 + \frac{1}{n+1}\right)^{n}
                    &< (1+t)^{1/t} \\
                    &< \left(1 + \frac{1}{n}\right)^{n+1}
                    \end{aligned}
                " />
                <p>
                    を得る。<InlineMath math="t \to 0+" /> のとき <InlineMath math="n \to \infty" /> であり、
                    左辺は <InlineMath math="\left(1 + \frac{1}{n+1}\right)^{n+1} \Big/ \left(1 + \frac{1}{n+1}\right) \to e / 1" />、
                    右辺は <InlineMath math="\left(1 + \frac{1}{n}\right)^{n} \cdot \left(1 + \frac{1}{n}\right) \to e \cdot 1" /> となる（Theorem 1.2-3）。
                    はさみうちの原理（Theorem 1.2-1）より <InlineMath math="(1+t)^{1/t} \to e" /> である。
                </p>
                <p>
                    次に <InlineMath math="t \to 0-" /> の場合は、<InlineMath math="-1 < t < 0" /> に対して <InlineMath math="u = -t/(1+t) > 0" /> とおく。
                    <InlineMath math="1 + t = 1/(1+u)" />、<InlineMath math="1/t = -(1+u)/u" /> なので
                </p>
                <BlockMath math="(1+t)^{1/t} = (1+u)^{(1+u)/u} = (1+u)^{1/u}\,(1+u)" />
                <p>
                    である。<InlineMath math="t \to 0-" /> のとき <InlineMath math="u \to 0+" /> なので、前半の結果より右辺は <InlineMath math="e \cdot 1 = e" /> に近づく。左右の極限が一致するので、Theorem 1.3-1 より (1) が成り立つ。
                </p>
                <p>
                    (2) <InlineMath math="\dfrac{\log(1+t)}{t} = \log\bigl((1+t)^{1/t}\bigr)" /> であり、(1) と <InlineMath math="\log" /> の連続性より <InlineMath math="\log e = 1" /> に近づく。
                </p>
                <p>
                    (3) <InlineMath math="t = e^h - 1" /> とおくと <InlineMath math="h = \log(1+t)" /> であり、<InlineMath math="e^x" /> の連続性より <InlineMath math="h \to 0" /> のとき <InlineMath math="t \to 0" /> である（<InlineMath math="h \neq 0" /> なら <InlineMath math="t \neq 0" />）。よって (2) より
                </p>
                <BlockMath math="\frac{e^h - 1}{h} = \frac{t}{\log(1+t)} \to \frac{1}{1} = 1" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、基本的な関数の導関数をまとめて求めます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 （べき関数・指数関数・対数関数・三角関数の導関数）">
                <p>次の公式が成り立つ。ただし <InlineMath math="c" /> は定数、<InlineMath math="n" /> は自然数、<InlineMath math="\alpha" /> は実数で <InlineMath math="(x^\alpha)'" /> は <InlineMath math="x > 0" /> で考え、<InlineMath math="a > 0" />、<InlineMath math="a \neq 1" /> とする。</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <div>
                        <strong>1. べき関数</strong>
                        <ul className="list-disc pl-5 mt-1 space-y-1 text-sm">
                            <li><InlineMath math="(c)' = 0" /></li>
                            <li><InlineMath math="(x^n)' = n x^{n - 1}" /></li>
                            <li><InlineMath math="(x^\alpha)' = \alpha x^{\alpha - 1}" /></li>
                        </ul>
                    </div>
                    <div>
                        <strong>2. 指数関数・対数関数</strong>
                        <ul className="list-disc pl-5 mt-1 space-y-1 text-sm">
                            <li><InlineMath math="(e^x)' = e^x" /></li>
                            <li><InlineMath math="(a^x)' = a^x \log a" /></li>
                            <li><InlineMath math="(\log x)' = \dfrac{1}{x}" /></li>
                            <li><InlineMath math="(\log_a x)' = \dfrac{1}{x \log a}" /></li>
                        </ul>
                    </div>
                    <div className="md:col-span-2">
                        <strong>3. 三角関数</strong>
                        <ul className="list-disc pl-5 mt-1 space-y-1 text-sm">
                            <li><InlineMath math="(\sin x)' = \cos x" /></li>
                            <li><InlineMath math="(\cos x)' = -\sin x" /></li>
                            <li><InlineMath math="(\tan x)' = \dfrac{1}{\cos^2 x} = 1 + \tan^2 x" /></li>
                        </ul>
                    </div>
                </div>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <div className="space-y-6">
                    <div>
                        <strong>定数関数と <InlineMath math="x^n" /></strong>
                        <p className="mt-2">
                            定数関数は差分商が常に <InlineMath math="0" /> なので <InlineMath math="(c)' = 0" /> である。
                            <InlineMath math="x^n" /> は、二項定理で展開すると
                        </p>
                        <BlockMath math="\begin{aligned} \frac{(x+h)^n - x^n}{h} &= nx^{n-1} + \binom{n}{2}x^{n-2}h \\ &\quad + \cdots + h^{n-1} \end{aligned}" />
                        <p>
                            となり、右辺の第2項以降は <InlineMath math="h" /> を因数に含むので、<InlineMath math="h \to 0" /> で <InlineMath math="nx^{n-1}" /> に近づく。
                        </p>
                    </div>

                    <div>
                        <strong><InlineMath math="e^x" /> と <InlineMath math="\log x" /></strong>
                        <p className="mt-2">指数法則と補題の (3) より</p>
                        <BlockMath math="\frac{e^{x+h} - e^x}{h} = e^x \cdot \frac{e^h - 1}{h} \to e^x" />
                        <p>
                            である。<InlineMath math="x > 0" /> とし、<InlineMath math="t = h/x" /> とおくと、対数の性質と補題の (2) より
                        </p>
                        <BlockMath math="\begin{aligned} \frac{\log(x+h) - \log x}{h} &= \frac{1}{x} \cdot \frac{\log(1+t)}{t} \\ &\to \frac{1}{x} \end{aligned}" />
                        <p>である。</p>
                    </div>

                    <div>
                        <strong><InlineMath math="\sin x" /> と <InlineMath math="\cos x" /></strong>
                        <p className="mt-2">
                            和積の公式 <InlineMath math="\sin A - \sin B = 2 \cos\frac{A+B}{2} \sin\frac{A-B}{2}" /> と、基本極限 <InlineMath math="\displaystyle \lim_{\theta \to 0}\frac{\sin\theta}{\theta} = 1" />（Theorem 1.2-4）を用いる。
                        </p>
                        <BlockMath math="\begin{aligned} \frac{\sin(x+h) - \sin x}{h} &= \cos\left(x + \frac{h}{2}\right) \cdot \frac{\sin(h/2)}{h/2} \\ &\to \cos x \cdot 1 = \cos x \end{aligned}" />
                        <p>
                            同様に、<InlineMath math="\cos A - \cos B = -2 \sin\frac{A+B}{2} \sin\frac{A-B}{2}" /> より
                        </p>
                        <BlockMath math="\begin{aligned} \frac{\cos(x+h) - \cos x}{h} &= -\sin\left(x + \frac{h}{2}\right) \cdot \frac{\sin(h/2)}{h/2} \\ &\to -\sin x \end{aligned}" />
                        <p>である。ここで <InlineMath math="\sin" /> と <InlineMath math="\cos" /> の連続性を使った。</p>
                    </div>

                    <div>
                        <strong>残りの公式</strong>
                        <p className="mt-2">
                            残りは、次節以降で示す微分法則から導く。これらの法則の証明には、ここで示した公式を使わないので、循環はない。
                        </p>
                        <ul className="list-disc pl-5 mt-1 space-y-1">
                            <li><InlineMath math="\tan x = \sin x / \cos x" /> に商の微分法則（Proposition 2.2-2）を使うと、<InlineMath math="\dfrac{\cos^2 x + \sin^2 x}{\cos^2 x} = \dfrac{1}{\cos^2 x}" /> を得る（Example 2.2-4）。</li>
                            <li><InlineMath math="a^x = e^{x \log a}" /> に連鎖律（Theorem 2.3-1）を使うと、<InlineMath math="(a^x)' = e^{x \log a} \cdot \log a = a^x \log a" /> を得る。</li>
                            <li><InlineMath math="x > 0" /> で <InlineMath math="x^\alpha = e^{\alpha \log x}" /> なので、連鎖律より <InlineMath math="(x^\alpha)' = e^{\alpha \log x} \cdot \dfrac{\alpha}{x} = \alpha x^{\alpha - 1}" /> を得る。</li>
                            <li><InlineMath math="\log_a x = \log x / \log a" />（底の変換公式）なので、<InlineMath math="(\log_a x)' = \dfrac{1}{x \log a}" /> を得る（定数倍の微分は Proposition 2.2-1）。</li>
                        </ul>
                    </div>
                </div>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これらの公式は、以後の計算で繰り返し使います。特に、底が <InlineMath math="e" /> のときに指数関数・対数関数の公式が最も簡単になることが、<InlineMath math="e" /> を底に選ぶ理由です。</p>

            <ContentBox type="remark" title="自然対数を底にする理由">
                <p>
                    <InlineMath math="(a^x)' = a^x \log a" /> の係数 <InlineMath math="\log a" /> は、<InlineMath math="a = e" /> のときに限り <InlineMath math="1" /> になります。
                    つまり <InlineMath math="e^x" /> は、微分しても形が変わらない唯一の指数関数です。
                    解析学で <InlineMath math="\log" /> と書けば自然対数を指すのは、このためです（高校の教科書では <InlineMath math="\log_e x" /> や <InlineMath math="\ln x" /> と書くこともあります）。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>差分商</strong>は、2点間の平均的な変化の割合（割線の傾き）を表す（Definition 2.1-1）。</li>
                    <li><strong>微分係数</strong>は差分商の極限であり、瞬間的な変化の割合（接線の傾き）を表す。それを各点に対応させた関数が<strong>導関数</strong>である（Definition 2.1-2）。</li>
                    <li>関数がある点で<strong>微分可能</strong>であれば、必ずその点で<strong>連続</strong>である。逆は成り立たない（Theorem 2.1-1, Example 2.1-3）。</li>
                    <li>べき関数、指数・対数関数、三角関数の導関数の公式は、<InlineMath math="e" /> と <InlineMath math="\sin x / x" /> の基本極限から導かれる（Proposition 2.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
