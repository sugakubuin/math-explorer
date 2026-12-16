import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function IndefiniteIntegral() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                微分演算の逆を行う操作として「積分」を導入します。
                本節では、ある関数を導関数に持つような元の関数を求める操作である<strong>不定積分</strong>について学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 原始関数と不定積分
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">原始関数と不定積分</h2>

            <p>
                関数 <InlineMath math="f(x)" /> が与えられたとき、「微分すると <InlineMath math="f(x)" /> になる関数」を見つけることを考えます。
            </p>

            <p className="leading-relaxed">前章では、関数から導関数を求めました。ここでは向きを逆にして、導関数の方が分かっているときに、元の関数を復元することを考えます。速度の記録から位置を求める、増加の割合から総量を求める、といった問題は、どれもこの形をしています。</p>

            <ContentBox type="definition" title="Definition 3.1-1 （原始関数）">
                <p>
                    ある区間で定義された関数 <InlineMath math="f(x)" /> に対して、その区間内のすべての <InlineMath math="x" /> で
                </p>
                <BlockMath math="F'(x) = f(x)" />
                <p>
                    を満たす関数 <InlineMath math="F(x)" /> が存在するとき、<InlineMath math="F(x)" /> を <InlineMath math="f(x)" /> の<strong>原始関数 (Antiderivative)</strong> という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 （原始関数）">
                <p>
                    <InlineMath math="(x^3)' = 3x^2" /> なので、<InlineMath math="x^3" /> は <InlineMath math="3x^2" /> の原始関数である。
                    <InlineMath math="(x^3 + 5)' = 3x^2" /> なので、<InlineMath math="x^3 + 5" /> も <InlineMath math="3x^2" /> の原始関数である。
                    また <InlineMath math="(\sin x)' = \cos x" /> なので、<InlineMath math="\sin x" /> は <InlineMath math="\cos x" /> の原始関数である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">例のように、原始関数は1つには決まりません。どれだけの自由度があるのかを確かめておきます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 （原始関数の一意性）">
                <p>
                    <InlineMath math="F(x)" /> が区間 <InlineMath math="I" /> で <InlineMath math="f(x)" /> の原始関数であるとする。このとき、<InlineMath math="f(x)" /> の <InlineMath math="I" /> での原始関数は、定数 <InlineMath math="C" /> を用いて
                </p>
                <BlockMath math="F(x) + C" />
                <p>と書ける関数に限られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    定数の導関数は <InlineMath math="0" /> なので、<InlineMath math="(F + C)' = f" /> であり、<InlineMath math="F + C" /> は原始関数である。
                    逆に <InlineMath math="G" /> を <InlineMath math="I" /> での原始関数とすると、<InlineMath math="(G - F)' = f - f = 0" /> が <InlineMath math="I" /> で成り立つ。
                    Proposition 2.7-1 より <InlineMath math="G - F" /> は <InlineMath math="I" /> で定数であり、それを <InlineMath math="C" /> とすれば <InlineMath math="G = F + C" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">原始関数は、1つ見つかれば、定数を足したものがすべてです。つまり、答えは1つの関数ではなく、関数の集まりです。そこで、この集まり全体をまとめて表す記号を用意します。</p>

            <ContentBox type="definition" title="Definition 3.1-2 （不定積分）">
                <p>
                    関数 <InlineMath math="f(x)" /> の原始関数の全体（すべての原始関数の集合）を <InlineMath math="f(x)" /> の<strong>不定積分 (Indefinite Integral)</strong> といい、次のように表す：
                </p>
                <BlockMath math="\int f(x) \, dx = F(x) + C" />
                <p>ここで <InlineMath math="F(x)" /> は <InlineMath math="f(x)" /> の原始関数の1つである。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>記号 <InlineMath math="\int" />（インテグラル）は、和（sum）の頭文字 S を長く引き伸ばしたものである。</li>
                    <li><InlineMath math="f(x)" /> を<strong>被積分関数</strong>という。</li>
                    <li><InlineMath math="dx" /> は積分変数が <InlineMath math="x" /> であることを示す。</li>
                    <li><InlineMath math="C" /> は<strong>積分定数</strong>といい、任意の定数を表す。</li>
                </ul>
                <p>不定積分を求めることを、<InlineMath math="f(x)" /> を<strong>積分する</strong>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 （不定積分の記法）">
                <p>
                    上の例より <InlineMath math="\displaystyle \int 3x^2 \, dx = x^3 + C" />、<InlineMath math="\displaystyle \int \cos x \, dx = \sin x + C" /> である。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 基本積分公式
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">基本積分公式</h2>

            <p>
                微分の公式を逆から読むことで、直ちに積分の公式が得られます。
            </p>

            <p className="leading-relaxed">積分の公式を確かめる方法は、いつも同じです。右辺を微分して、左辺の被積分関数に戻るかどうかを見ます。微分は機械的に計算できるので、積分の結果に自信がないときは、微分して検算する習慣をつけるとよいでしょう。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 （基本的な不定積分の公式）">
                <p>
                    以下の公式が成り立つ（<InlineMath math="C" /> は積分定数）。
                </p>
                <div className="space-y-4 mt-2">
                    <div>
                        <p><strong>1. べき関数の積分:</strong></p>
                        <BlockMath math="\int x^\alpha \, dx = \frac{x^{\alpha+1}}{\alpha+1} + C \quad (\alpha \neq -1)" />
                        <BlockMath math="\int \frac{1}{x} \, dx = \log |x| + C" />
                        <p>ただし、<InlineMath math="\alpha" /> が整数でないときは <InlineMath math="x > 0" /> で考える。<InlineMath math="1/x" /> の積分は <InlineMath math="x > 0" /> と <InlineMath math="x < 0" /> の各区間で成り立つ。</p>
                    </div>
                    <div>
                        <p><strong>2. 指数関数の積分:</strong></p>
                        <BlockMath math="\int e^x \, dx = e^x + C" />
                        <BlockMath math="\int a^x \, dx = \frac{a^x}{\log a} + C \quad (a > 0, a \neq 1)" />
                    </div>
                    <div>
                        <p><strong>3. 三角関数の積分:</strong></p>
                        <BlockMath math="\int \cos x \, dx = \sin x + C" />
                        <BlockMath math="\int \sin x \, dx = -\cos x + C" />
                        <BlockMath math="\int \frac{1}{\cos^2 x} \, dx = \tan x + C" />
                    </div>
                </div>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    右辺の関数を微分して被積分関数に一致することを確認すればよい（Proposition 3.1-1 の原始関数の一意性により、原始関数が1つ見つかれば不定積分が決まる）。各式の微分は Proposition 2.1-1 と Proposition 2.3-1 による。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li><InlineMath math="\displaystyle \frac{d}{dx}\left(\frac{x^{\alpha+1}}{\alpha+1}\right) = \frac{(\alpha+1)x^\alpha}{\alpha+1} = x^\alpha" /> <br /> なので、<InlineMath math="\displaystyle \int x^\alpha \, dx = \frac{x^{\alpha+1}}{\alpha+1} + C" />。</li>
                    <li><InlineMath math="\displaystyle \frac{d}{dx}(\log |x|) = \frac{1}{x}" /> <br /> なので、<InlineMath math="\displaystyle \int \frac{1}{x} \, dx = \log |x| + C" />。</li>
                    <li><InlineMath math="\displaystyle \frac{d}{dx}(-\cos x) = -(-\sin x) = \sin x" /> <br /> なので、<InlineMath math="\displaystyle \int \sin x \, dx = -\cos x + C" />。</li>
                </ul>
                <p>
                    残りも同様に、<InlineMath math="(e^x)' = e^x" />、<InlineMath math="\left(\dfrac{a^x}{\log a}\right)' = \dfrac{a^x \log a}{\log a} = a^x" />、<InlineMath math="(\sin x)' = \cos x" />、<InlineMath math="(\tan x)' = \dfrac{1}{\cos^2 x}" /> から確かめられる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 不定積分の線形性
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">不定積分の線形性</h2>

            <p>
                微分の線形性（和・差・定数倍の微分）から、不定積分でも線形性が成り立ちます。
            </p>

            <p className="leading-relaxed">表にある関数の定数倍や和で書ける関数は、項ごとに積分できます。一方、積や商については、このような単純な規則はありません。積の積分は、第3.4節と第3.5節で扱う置換積分と部分積分で、工夫して計算することになります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 （不定積分の線形性）">
                <p>
                    関数 <InlineMath math="f(x), g(x)" /> と定数 <InlineMath math="k" /> について次が成り立つ：
                </p>
                <BlockMath math="
                    \begin{aligned}
                    &\int kf(x) \, dx = k \int f(x) \, dx \quad (k \neq 0), \\
                    &\int \{f(x) \pm g(x)\} \, dx \\
                    &\quad = \int f(x) \, dx \pm \int g(x) \, dx
                    \end{aligned}
                " />
                <p>ここで、両辺は積分定数の違いを除いて等しいという意味である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    右辺の式全体を <InlineMath math="x" /> で微分した結果が被積分関数に一致することを示す。
                </p>
                <BlockMath math="\begin{aligned} \frac{d}{dx} \left( k \int f(x) \, dx \right) &= k \frac{d}{dx} \left( \int f(x) \, dx \right) \\ &= k f(x) \end{aligned}" />
                <p>微分して <InlineMath math="kf(x)" /> になるので、右辺は <InlineMath math="kf(x)" /> の原始関数であり、左辺の <InlineMath math="\displaystyle \int kf(x) \, dx" /> と積分定数の違いを除いて等しい。</p>
                <p>和や差についても、微分の線形性（Proposition 2.2-1）より</p>
                <BlockMath math="\begin{aligned} &\frac{d}{dx} \left( \int f(x)\,dx + \int g(x)\,dx \right) \\ &\quad = \frac{d}{dx}\left(\int f(x)\,dx\right) + \frac{d}{dx}\left(\int g(x)\,dx\right) \\ &\quad = f(x) + g(x) \end{aligned}" />
                <p>となるので成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">線形性と基本積分公式を組み合わせると、多項式や、それに <InlineMath math="1/x" /> などを加えた関数を積分できます。</p>

            <ContentBox type="example" title="Example 3.1-3 （不定積分の計算）">
                <p>
                    次の不定積分を求めよ。
                </p>
                <BlockMath math="\int \left(3x^2 - 4x + \frac{2}{x}\right) \, dx" />
                <p className="mt-3"><strong>解．</strong></p>
                <p>線形性と基本積分公式を用いると：</p>
                <BlockMath math="\begin{aligned} &\int \left(3x^2 - 4x + \frac{2}{x}\right) \, dx \\ &= 3\int x^2 \, dx - 4\int x \, dx + 2\int \frac{1}{x} \, dx \\ &= 3 \cdot \frac{x^3}{3} - 4 \cdot \frac{x^2}{2} + 2\log|x| + C \\ &= x^3 - 2x^2 + 2\log|x| + C \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">項ごとに積分すると、それぞれの項から積分定数が現れますが、定数の和はまた定数なので、最後に <InlineMath math="C" /> を1つだけ書けば十分です。また、微分して <InlineMath math="3x^2 - 4x + \frac{2}{x}" /> に戻ることを確かめておきましょう。</p>

            <ContentBox type="remark" title="積分定数と定義域">
                <p>
                    原始関数の一意性は、定義域が1つの区間であることを使っています。例えば <InlineMath math="1/x" /> は <InlineMath math="x > 0" /> と <InlineMath math="x < 0" /> の2つの区間で定義されるので、
                    <InlineMath math="x > 0" /> で <InlineMath math="\log|x| + 1" />、<InlineMath math="x < 0" /> で <InlineMath math="\log|x| + 2" /> とした関数も、微分すると <InlineMath math="1/x" /> になります。
                    このように、区間ごとに異なる定数をとれることに注意しましょう。通常は、考えている1つの区間の上で不定積分を扱います。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分すると <InlineMath math="f(x)" /> になる関数を <InlineMath math="f(x)" /> の原始関数という（Definition 3.1-1）。</li>
                    <li>区間上の原始関数は、1つの原始関数に定数を足したものに限られる。その全体が不定積分 <InlineMath math="\displaystyle \int f(x)\,dx = F(x) + C" /> である（Definition 3.1-2）。</li>
                    <li>基本積分公式は、微分の公式を逆から読んで得られる（Theorem 3.1-1）。</li>
                    <li>不定積分は線形性をもち、和や定数倍は項ごとに積分できる（Proposition 3.1-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
