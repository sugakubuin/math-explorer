import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function TaylorSeries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、「べき級数は多項式のように微分・積分が行える便利な関数だ」ということを学びました。
                それでは逆に、<strong>「どんな関数でも、べき級数（無限に続く多項式）の形に書き直せるのだろうか？」</strong>という疑問が生じます。
                これを可能にするのが<strong>テイラー展開</strong>であり、微分積分学において最も重要で美しい結果の1つです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 テイラーの定理とテイラー多項式
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">テイラーの定理とテイラー多項式</h2>

            <p>
                まずは無限に行かず、有限の <InlineMath math="n" /> 次の多項式で任意の関数 <InlineMath math="f(x)" /> を近似することを考えます。
                点 <InlineMath math="x = a" /> の近傍で、<InlineMath math="f(a)" /> の値、1次微分 <InlineMath math="f'(a)" />、2次微分 <InlineMath math="f''(a)" />…といった情報をすべて持った多項式を作ります。
            </p>

            <p className="leading-relaxed">接線は、点 <InlineMath math="a" /> の近くで関数を1次式で近似したものでした。値と傾きを合わせた近似です。さらに曲がり方も合わせれば2次式、というように、合わせる導関数の次数を上げていくと、近似はよくなると期待されます。</p>

            <ContentBox type="definition" title="Definition 4.4-1 （テイラー多項式）">
                <p>
                    関数 <InlineMath math="f(x)" /> が <InlineMath math="x = a" /> の周りで <InlineMath math="n" /> 回微分可能であるとき、
                </p>
                <BlockMath math="\begin{aligned} T_n(x) = &\  f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \\ & \dots + \frac{f^{(n)}(a)}{n!}(x-a)^n \end{aligned}" />
                <p>
                    を <InlineMath math="f(x)" /> の <InlineMath math="x = a" /> における <InlineMath math="n" /> 次の<strong>テイラー多項式 (Taylor Polynomial)</strong> という。<InlineMath math="T_n" /> は <InlineMath math="T_n^{(k)}(a) = f^{(k)}(a)" />（<InlineMath math="k = 0, 1, \ldots, n" />）をみたす、ただ1つの <InlineMath math="n" /> 次以下の多項式である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 （テイラー多項式の計算）">
                <p>
                    <InlineMath math="f(x) = e^x" />、<InlineMath math="a = 0" /> のとき、<InlineMath math="f^{(k)}(0) = 1" /> なので <InlineMath math="T_2(x) = 1 + x + \dfrac{x^2}{2}" /> である。
                    <InlineMath math="f(x) = \sin x" />、<InlineMath math="a = 0" /> のとき、<InlineMath math="f(0) = 0" />、<InlineMath math="f'(0) = 1" />、<InlineMath math="f''(0) = 0" />、<InlineMath math="f'''(0) = -1" /> なので <InlineMath math="T_3(x) = x - \dfrac{x^3}{6}" /> である。
                    1次の場合 <InlineMath math="T_1(x) = f(a) + f'(a)(x-a)" /> は、点 <InlineMath math="a" /> での接線の式である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                テイラー多項式は、接線を、曲がり具合まで含めて高次へ拡張したものといえます。関数 <InlineMath math="f(x)" /> とテイラー多項式 <InlineMath math="T_n(x)" /> との差 <InlineMath math="f(x) - T_n(x)" /> を<strong>剰余項</strong>（じょうよこう）と呼びます。
            </p>

            <p className="leading-relaxed">近似は、どれくらい正しいかが分からなければ役に立ちません。次の定理は、誤差を、次の次数の導関数を使って表します。<InlineMath math="n = 0" /> の場合が平均値の定理にあたるので、テイラーの定理は、平均値の定理の拡張とみなせます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 （テイラーの定理 / Taylor's Theorem）">
                <p>
                    関数 <InlineMath math="f(x)" /> が区間 <InlineMath math="I" /> において <InlineMath math="n+1" /> 回微分可能であり、<InlineMath math="a, x \in I" /> とする。
                    このとき、<InlineMath math="f(x)" /> はテイラー多項式と剰余項 <InlineMath math="R_{n+1}(x)" /> を用いて次のように表せる。
                </p>
                <BlockMath math="f(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!} (x-a)^k + R_{n+1}(x)" />
                <p>
                    ここで、剰余項 <InlineMath math="R_{n+1}(x)" /> は、<InlineMath math="a" /> と <InlineMath math="x" /> の間に存在するある実数 <InlineMath math="c" /> を用いて、次のように書ける（ラグランジュの剰余項）：
                </p>
                <BlockMath math="R_{n+1}(x) = \frac{f^{(n+1)}(c)}{(n+1)!} (x-a)^{n+1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="x = a" /> のときは両辺とも <InlineMath math="f(a)" /> なので、<InlineMath math="x \neq a" /> とする。定数 <InlineMath math="K" /> を
                </p>
                <BlockMath math="\begin{aligned} f(x) &= \sum_{k=0}^n \frac{f^{(k)}(a)}{k!} (x-a)^k \\ &\quad + \frac{K}{(n+1)!} (x-a)^{n+1} \end{aligned}" />
                <p>
                    が成り立つように定め、<InlineMath math="a" /> と <InlineMath math="x" /> の間の <InlineMath math="t" /> の関数
                </p>
                <BlockMath math="\begin{aligned} g(t) &= f(x) - \sum_{k=0}^n \frac{f^{(k)}(t)}{k!} (x-t)^k \\ &\quad - \frac{K}{(n+1)!} (x-t)^{n+1} \end{aligned}" />
                <p>
                    を考える。<InlineMath math="K" /> の定め方から <InlineMath math="g(a) = 0" /> であり、<InlineMath math="g(x) = f(x) - f(x) = 0" /> である。ロルの定理（Theorem 2.7-1）より、<InlineMath math="a" /> と <InlineMath math="x" /> の間に <InlineMath math="g'(c) = 0" /> となる <InlineMath math="c" /> がある。
                </p>
                <p>
                    <InlineMath math="g'(t)" /> を計算する。<InlineMath math="k" /> 番目の項を積の微分法則で微分すると <InlineMath math="\dfrac{f^{(k+1)}(t)}{k!}(x-t)^k - \dfrac{f^{(k)}(t)}{(k-1)!}(x-t)^{k-1}" />（<InlineMath math="k = 0" /> では第1項のみ）となり、<InlineMath math="k = 0, 1, \ldots, n" /> について足すと隣どうしが打ち消し合う。よって
                </p>
                <BlockMath math="g'(t) = -\frac{f^{(n+1)}(t)}{n!} (x-t)^n + \frac{K}{n!} (x-t)^n" />
                <p>
                    である。<InlineMath math="c \neq x" /> なので <InlineMath math="(x - c)^n \neq 0" /> であり、<InlineMath math="g'(c) = 0" /> から <InlineMath math="K = f^{(n+1)}(c)" /> を得る。これが主張である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 テイラー級数とマクローリン級数
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">テイラー展開とマクローリン展開</h2>

            <p className="leading-relaxed">
                <InlineMath math="n = 1" /> の場合を書くと <InlineMath math="f(x) = f(a) + f'(a)(x-a) + \frac{f''(c)}{2}(x-a)^2" /> となり、接線による近似の誤差が2階導関数で表されます。
                もし <InlineMath math="n \to \infty" /> とした極限において、誤差 <InlineMath math="R_{n+1}(x)" /> が <InlineMath math="0" /> に収束するならば、関数 <InlineMath math="f(x)" /> はべき級数と一致することになります。
            </p>

            <ContentBox type="definition" title="Definition 4.4-2 （テイラー展開・マクローリン展開）">
                <p>
                    何回でも微分可能な関数 <InlineMath math="f(x)" /> について、ある <InlineMath math="x" /> で剰余項が <InlineMath math="\displaystyle \lim_{n \to \infty} R_{n+1}(x) = 0" /> を満たすとき、
                </p>
                <BlockMath math="f(x) = \sum_{n=0}^\infty \frac{f^{(n)}(a)}{n!} (x-a)^n" />
                <p>
                    と無限級数で表すことができる。これを <InlineMath math="x = a" /> における<strong>テイラー展開 (Taylor series expansion)</strong> という。
                </p>
                <p className="mt-2">
                    特に <InlineMath math="a = 0" /> のときのテイラー展開を、<strong>マクローリン展開 (Maclaurin series expansion)</strong> という。
                </p>
                <BlockMath math="\begin{aligned} f(x) &= \sum_{n=0}^\infty \frac{f^{(n)}(0)}{n!} x^n \\ &= f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \dots \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 （多項式のテイラー展開）">
                <p>
                    <InlineMath math="f(x) = x^3" /> を <InlineMath math="a = 1" /> で展開する。<InlineMath math="f(1) = 1" />、<InlineMath math="f'(1) = 3" />、<InlineMath math="f''(1) = 6" />、<InlineMath math="f'''(1) = 6" /> で、4階以上の導関数は <InlineMath math="0" /> なので、<InlineMath math="n \geq 3" /> で剰余項は <InlineMath math="0" /> である。よって
                </p>
                <BlockMath math="x^3 = 1 + 3(x-1) + 3(x-1)^2 + (x-1)^3" />
                <p>
                    がすべての <InlineMath math="x" /> で成り立つ。これは <InlineMath math="x = 1 + (x - 1)" /> を3乗して展開した式と一致する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">ここで注意が必要なのは、何回でも微分できる関数でも、剰余項が <InlineMath math="0" /> に収束しない場合があることです。そのため、展開できることを主張するには、剰余項の評価が欠かせません。指数関数や三角関数では、分母の階乗が急速に大きくなるので、剰余項は <InlineMath math="0" /> に収束します。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 （主要関数のマクローリン展開）">
                <p>次の展開が成り立つ（括弧内は等式が成り立つ <InlineMath math="x" /> の範囲）。</p>
                <p>(1) 指数関数（すべての実数 <InlineMath math="x" />）</p>
                <BlockMath math="\begin{aligned} e^x &= 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots \\ &= \sum_{n=0}^\infty \frac{x^n}{n!} \end{aligned}" />
                <p>(2) 正弦・余弦（すべての実数 <InlineMath math="x" />）</p>
                <BlockMath math="\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots \\ &= \sum_{n=0}^\infty \frac{(-1)^n}{(2n+1)!} x^{2n+1} \end{aligned}" />
                <BlockMath math="\begin{aligned} \cos x &= 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots \\ &= \sum_{n=0}^\infty \frac{(-1)^n}{(2n)!} x^{2n} \end{aligned}" />
                <p>(3) 対数関数（<InlineMath math="-1 < x \le 1" />）</p>
                <BlockMath math="\begin{aligned} \log(1+x) &= x - \frac{x^2}{2} + \frac{x^3}{3} - \dots \\ &= \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} x^n \end{aligned}" />
                <p>(4) 二項展開（<InlineMath math="\alpha" /> は実数、<InlineMath math="|x| < 1" />）</p>
                <BlockMath math="(1+x)^\alpha = \sum_{n=0}^\infty \binom{\alpha}{n} x^n" />
                <p>ここで <InlineMath math="\displaystyle \binom{\alpha}{0} = 1" />、<InlineMath math="\displaystyle \binom{\alpha}{n} = \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}" />（一般化された二項係数）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    まず、どの実数 <InlineMath math="x" /> についても <InlineMath math="\displaystyle \frac{|x|^n}{n!} \to 0" /> であることを示す。級数 <InlineMath math="\displaystyle \sum \frac{|x|^n}{n!}" /> は、隣り合う項の比が <InlineMath math="|x|/(n+1) \to 0" /> なので比判定法（Theorem 4.2-2）により収束し、Theorem 4.1-1 より項は <InlineMath math="0" /> に近づく。
                </p>
                <p>
                    (1) <InlineMath math="f(x) = e^x" /> は何回微分しても <InlineMath math="e^x" /> なので <InlineMath math="f^{(n)}(0) = 1" /> である。テイラーの定理（Theorem 4.4-1）の <InlineMath math="c" /> は <InlineMath math="0" /> と <InlineMath math="x" /> の間にあるので <InlineMath math="e^c \leq e^{|x|}" /> であり、
                </p>
                <BlockMath math="\begin{aligned} |R_{n+1}(x)| &= \frac{e^c |x|^{n+1}}{(n+1)!} \\ &\leq e^{|x|} \frac{|x|^{n+1}}{(n+1)!} \to 0 \end{aligned}" />
                <p>
                    (2) <InlineMath math="\sin x" /> の導関数は <InlineMath math="\cos x, -\sin x, -\cos x, \sin x" /> を繰り返すので、<InlineMath math="x = 0" /> での値は <InlineMath math="0, 1, 0, -1" /> の繰り返しになり、係数が得られる。どの導関数も絶対値が <InlineMath math="1" /> 以下なので <InlineMath math="|R_{n+1}(x)| \leq |x|^{n+1}/(n+1)! \to 0" /> である。<InlineMath math="\cos x" /> も同様である。
                </p>
                <p>
                    (3) <InlineMath math="|x| < 1" /> では §4.3 の項別積分の例で示した。項別微分より、この級数の係数は <InlineMath math="f^{(n)}(0)/n!" /> に一致するので、その部分和が <InlineMath math="f" /> のテイラー多項式であり、級数が <InlineMath math="f" /> に収束することは、剰余項が <InlineMath math="0" /> に近づくことと同じである。<InlineMath math="0 \leq x \leq 1" /> では剰余項でも示せる：<InlineMath math="f(x) = \log(1+x)" /> の導関数は <InlineMath math="f^{(n+1)}(x) = (-1)^n n!/(1+x)^{n+1}" /> なので、<InlineMath math="0 \leq c \leq x" /> より
                </p>
                <BlockMath math="|R_{n+1}(x)| = \frac{x^{n+1}}{(n+1)(1+c)^{n+1}} \leq \frac{1}{n+1} \to 0" />
                <p>
                    となり、特に <InlineMath math="x = 1" /> でも成り立つ。
                </p>
                <p>
                    (4) 右辺を <InlineMath math="g(x)" /> とおく。係数の比は <InlineMath math="|\alpha - n|/(n+1) \to 1" /> なので収束半径は <InlineMath math="1" /> である（<InlineMath math="\alpha" /> が <InlineMath math="0" /> 以上の整数なら有限和で、すべての <InlineMath math="x" /> で成り立つ）。
                    <InlineMath math="(n+1)\binom{\alpha}{n+1} = (\alpha - n)\binom{\alpha}{n}" /> を使って項別微分（Proposition 4.3-1）すると、<InlineMath math="x^n" /> の係数を比べて
                </p>
                <BlockMath math="(1 + x) g'(x) = \alpha g(x)" />
                <p>
                    を得る。<InlineMath math="h(x) = g(x)(1+x)^{-\alpha}" /> とおくと <InlineMath math="h'(x) = (1+x)^{-\alpha-1}\{(1+x)g'(x) - \alpha g(x)\} = 0" /> なので、<InlineMath math="h" /> は定数で <InlineMath math="h(0) = g(0) = 1" /> である。よって <InlineMath math="g(x) = (1+x)^\alpha" /> である。項別微分より、<InlineMath math="g" /> の係数は <InlineMath math="g^{(n)}(0)/n!" />、すなわち <InlineMath math="f(x) = (1+x)^\alpha" /> の係数 <InlineMath math="f^{(n)}(0)/n!" /> に一致する。よって、<InlineMath math="f" /> のテイラー多項式は <InlineMath math="g" /> の部分和で、剰余項 <InlineMath math="f - (\text{部分和})" /> が <InlineMath math="0" /> に近づく。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<><InlineMath math="\sin x" /> とその原点でのテイラー多項式 <InlineMath math="T_1, T_3, T_5, T_7" />。次数を上げるほど、原点のまわりのより広い範囲で、<InlineMath math="\sin x" /> によく近づく。</>}>
                <Fig4_4_1 />
            </Figure>

            <p className="leading-relaxed">図のように、テイラー多項式の次数を上げると、近似がよい範囲が広がっていきます。(1)(2) は剰余項の評価だけで示せましたが、(3)(4) では、収束する範囲が <InlineMath math="|x| < 1" /> 程度に限られます。何回でも微分できる関数でも、テイラー展開が成り立つ範囲は関数ごとに違います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 展開の応用
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">テイラー展開の応用</h2>

            <p className="leading-relaxed">
                テイラーの定理は、関数の値の近似計算や、<InlineMath math="0/0" /> 型の不定形の極限の計算に役立ちます。どちらの場合も、剰余項の大きさを評価することがかぎになります。
            </p>

            <ContentBox type="example" title="Example 4.4-3 （テイラー展開を利用した例題）">
                <p>
                    (1) 近似：<InlineMath math="e^{0.1}" /> の近似値を、マクローリン展開の2次までを用いて求めよ。<br />
                    (2) 極限：<InlineMath math="\displaystyle \lim_{x \to 0} \frac{\sin x - x}{x^3}" /> を求めよ。
                </p>
                <p className="mt-3"><strong>解 (1) 近似．</strong></p>
                <p>2次のテイラー多項式 <InlineMath math="T_2(x) = 1 + x + x^2/2" /> に <InlineMath math="x = 0.1" /> を代入すると</p>
                <BlockMath math="\begin{aligned} e^{0.1} &\approx 1 + 0.1 + \frac{(0.1)^2}{2} \\ &= 1 + 0.1 + 0.005 = 1.105 \end{aligned}" />
                <p>
                    である。誤差は、テイラーの定理より <InlineMath math="0 < c < 0.1" /> として <InlineMath math="R_3 = e^c (0.1)^3/3!" /> であり、<InlineMath math="e^c < 3" /> より <InlineMath math="0 < R_3 < 0.0005" /> となる。実際 <InlineMath math="e^{0.1} = 1.10517\cdots" /> である。
                </p>

                <p className="mt-5"><strong>解 (2) 極限．</strong></p>
                <p>
                    テイラーの定理を <InlineMath math="\sin x" /> に <InlineMath math="a = 0" />、<InlineMath math="n = 4" /> で使うと、<InlineMath math="\sin x" /> の4次のテイラー多項式は <InlineMath math="x - x^3/6" /> なので
                </p>
                <BlockMath math="\sin x = x - \frac{x^3}{6} + R_5(x), \quad |R_5(x)| \leq \frac{|x|^5}{5!}" />
                <p>となる（5階導関数 <InlineMath math="\cos x" /> の絶対値は <InlineMath math="1" /> 以下）。よって</p>
                <BlockMath math="\frac{\sin x - x}{x^3} = -\frac{1}{6} + \frac{R_5(x)}{x^3}, \quad \left| \frac{R_5(x)}{x^3} \right| \leq \frac{x^2}{120}" />
                <p>
                    であり、<InlineMath math="x \to 0" /> のとき右辺の第2項は <InlineMath math="0" /> に近づく。したがって極限は <InlineMath math="-\dfrac{1}{6}" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">(2) の計算は、ロピタルの定理を3回使うのと同じ結果を、展開だけで得ています。このような誤差の書き方には、便利な記号があります。</p>

            <ContentBox type="remark" title="ランダウの記号による誤差の表し方">
                <p>
                    (2) の <InlineMath math="R_5(x)" /> のように、<InlineMath math="x \to 0" /> のとき <InlineMath math="|x|^5" /> の定数倍で上から抑えられる量を、まとめて <InlineMath math="O(x^5)" />（「オー・エックスのごじょう」と読みます。ラージオー、ランダウの記号）と書くことがあります。この記号を使うと
                </p>
                <BlockMath math="\sin x = x - \frac{x^3}{6} + O(x^5) \quad (x \to 0)" />
                <p>
                    と簡潔に書けます。ランダウの記号 <InlineMath math="O" />、<InlineMath math="o" /> の正確な定義と計算規則は、微分積分学II で学びます。
                </p>
            </ContentBox>

            <p className="leading-relaxed">2次の近似でも、<InlineMath math="x" /> が <InlineMath math="0" /> に近ければ、かなり正確な値が得られます。電卓やコンピュータが指数関数や三角関数の値を計算するときにも、多項式による近似が土台の1つになっています。これで、級数の章は終わりです。次の章からは、変数が2つ以上ある関数を扱います。この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>関数を <InlineMath math="x=a" /> の近傍で多項式近似したものが<strong>テイラー多項式</strong>であり、誤差はラグランジュの剰余項で表される（Theorem 4.4-1）。</li>
                    <li>近似を無限次数まで拡張したものが<strong>テイラー展開</strong>であり、<InlineMath math="x=0" /> を中心としたものを<strong>マクローリン展開</strong>と呼ぶ（Definition 4.4-2）。</li>
                    <li><InlineMath math="e^x, \sin x, \cos x, \log(1+x), (1+x)^\alpha" /> のマクローリン展開は、数学のさまざまな分野で使われる基本的な公式である（Theorem 4.4-2）。</li>
                    <li>剰余項を評価すると、近似値の誤差の見積もりや、不定形の極限の計算ができる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
