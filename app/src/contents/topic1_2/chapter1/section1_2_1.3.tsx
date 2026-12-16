import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function FunctionLimits() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.2 では、関数のはさみうちや <InlineMath math="\sin x / x" /> のように、「<InlineMath math="x" /> が近づくときの挙動」をすでに使いました。
                本節ではその言葉を定義として定着させ、<strong>片側極限</strong>・<strong>無限大への極限</strong>・極限の四則演算を整理します。
                数列の極限が「番号 <InlineMath math="n" /> を大きくしたときの挙動」であったのに対し、
                関数の極限は「変数 <InlineMath math="x" /> がある値 <InlineMath math="a" /> に近づくときの挙動」です。
                連続性そのものは次節 §1.4 で扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 関数の極限
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">関数の極限</h2>

            <p className="leading-relaxed">
                関数の極限では、<InlineMath math="x = a" /> そのものでの値は問いません。
                「近づく途中」だけを見る、というのが数列の極限との共通点であり、次の定義の要点です。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 （関数の極限）">
                <p>
                    関数 <InlineMath math="f(x)" /> について、<InlineMath math="x" /> が <InlineMath math="a" /> に限りなく近づくとき
                    （ただし <InlineMath math="x \neq a" /> ）、<InlineMath math="f(x)" /> がある一定値 <InlineMath math="L" /> に限りなく近づくならば、
                    <strong>「<InlineMath math="x \to a" /> のとき <InlineMath math="f(x)" /> は <InlineMath math="L" /> に収束する」</strong>といい、
                </p>
                <BlockMath math="\lim_{x \to a} f(x) = L" />
                <p>と書く。 <InlineMath math="L" /> を <InlineMath math="f(x)" /> の <InlineMath math="x = a" /> における<strong>極限値</strong>という。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義の直後に、代入で済む場合と、穴があっても極限だけは決まる場合を並べてみます。
            </p>

            <ContentBox type="example" title="Example 1.3-1">
                <div className="space-y-4">
                    <div>
                        <p><strong>(1)</strong> <InlineMath math="\displaystyle\lim_{x \to 2}(3x + 1)" /></p>
                        <p className="mt-2"><strong>解．</strong> <InlineMath math="x \to 2" /> のとき <InlineMath math="3x + 1 \to 3 \cdot 2 + 1 = 7" />。</p>
                        <BlockMath math="\lim_{x \to 2}(3x + 1) = 7" />
                    </div>
                    <div>
                        <p><strong>(2)</strong> <InlineMath math="\displaystyle\lim_{x \to 1}\frac{x^2 - 1}{x - 1}" /></p>
                        <p className="mt-2">
                            <strong>解．</strong> <InlineMath math="x = 1" /> では分母が <InlineMath math="0" /> になるので直接代入できない。
                            しかし <InlineMath math="x \neq 1" /> のとき、因数分解して約分できる。
                        </p>
                        <BlockMath math="\frac{x^2 - 1}{x - 1} = \frac{(x-1)(x+1)}{x-1} = x + 1" />
                        <p>
                            <InlineMath math="x \neq 1" /> において <InlineMath math="f(x) = x + 1" /> なので、
                        </p>
                        <BlockMath math="\lim_{x \to 1}\frac{x^2 - 1}{x - 1} = \lim_{x \to 1}(x+1) = 2" />
                        <p>
                            <InlineMath math="x = 1" /> における関数値は定義されていないが、極限値は <InlineMath math="2" /> と決まる。
                        </p>
                    </div>
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) が示しているように、穴の空いた点でも極限だけは決まることがあります。
                関数値と極限値を混同しないことが、この先の連続性の議論の出発点です。
            </p>

            <ContentBox type="remark" title="極限は関数値とは別物">
                <p className="leading-relaxed">
                    極限 <InlineMath math="\displaystyle \lim_{x \to a} f(x)" /> は、<InlineMath math="x = a" /> での関数値 <InlineMath math="f(a)" /> とは無関係に定まります。
                    <InlineMath math="f(a)" /> が定義されていなくても、あるいは <InlineMath math="f(a) \neq L" /> でも、極限値 <InlineMath math="L" /> は存在しえます。
                    「極限の計算が代入で済む」のは、次節で定義する連続関数に限った話です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 片側極限
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">片側極限</h2>

            <p>
                極限 <InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> が存在するためには、
                <strong>左から近づいても右から近づいても</strong>同じ値 <InlineMath math="L" /> に近づく必要があります。
                左右で異なる方向から接近するときの極限を<strong>片側極限</strong>と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 1.3-2 （片側極限）">
                <ul className="list-none pl-0 space-y-3">
                    <li>
                        <InlineMath math="x" /> が <InlineMath math="a" /> より大きい値をとりながら <InlineMath math="a" /> に限りなく近づくこと（<InlineMath math="x \to a{+}" /> と書く）に伴って、<InlineMath math="f(x)" /> が一定値 <InlineMath math="L" /> に限りなく近づくとき、<InlineMath math="L" /> を <InlineMath math="x = a" /> における<strong>右側極限</strong>といい、次のように書く。
                        <BlockMath math="\lim_{x \to a+} f(x) = L" />
                    </li>
                    <li>
                        <InlineMath math="x" /> が <InlineMath math="a" /> より小さい値をとりながら <InlineMath math="a" /> に限りなく近づくこと（<InlineMath math="x \to a{-}" /> と書く）に伴って、<InlineMath math="f(x)" /> が一定値 <InlineMath math="L" /> に限りなく近づくとき、<InlineMath math="L" /> を<strong>左側極限</strong>といい、次のように書く。
                        <BlockMath math="\lim_{x \to a-} f(x) = L" />
                    </li>
                </ul>
                <p className="mt-2">
                    右側極限と左側極限をまとめて<strong>片側極限</strong>という。<InlineMath math="x \to a+0" />、<InlineMath math="x \searrow a" />（右側）や <InlineMath math="x \to a-0" />、<InlineMath math="x \nearrow a" />（左側）と書くこともある。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 （片側極限）">
                <p>
                    <InlineMath math="x > 0" /> で <InlineMath math="f(x) = x + 1" />、<InlineMath math="x < 0" /> で <InlineMath math="f(x) = x - 1" /> とする。
                    <InlineMath math="x" /> が正の側から <InlineMath math="0" /> に近づくと <InlineMath math="f(x) = x + 1" /> は <InlineMath math="1" /> に近づき、負の側から近づくと <InlineMath math="f(x) = x - 1" /> は <InlineMath math="-1" /> に近づく。よって
                </p>
                <BlockMath math="\lim_{x \to 0+} f(x) = 1, \qquad \lim_{x \to 0-} f(x) = -1" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例のように左右から別々の高さに近づくなら、1 つの極限値は決められません。
                両側の極限が一致することと、極限が存在することは同じです。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 （極限の存在条件）">
                <p>
                    <InlineMath math="\displaystyle\lim_{x \to a} f(x) = L" /> が成り立つための必要十分条件は、
                    左側極限と右側極限がともに存在して <InlineMath math="L" /> に等しいことである。すなわち次が成り立つ。
                </p>
                <BlockMath math="
                    \begin{aligned}
                    &\lim_{x \to a} f(x) = L \\
                    &\iff \lim_{x \to a-} f(x) = \lim_{x \to a+} f(x) = L
                    \end{aligned}
                " />
            </ContentBox>

            <p className="leading-relaxed">
                「両側」は左右を同時に見る操作で、「片側」はその片方だけを見る操作です。
                片方が決まらなければ、両側も決まりません。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    （<InlineMath math="\Rightarrow" />）<InlineMath math="x \to a" /> のとき <InlineMath math="f(x) \to L" /> ならば、
                    近づき方を右側（<InlineMath math="x > a" />）に制限しても左側に制限しても同じ値 <InlineMath math="L" /> に近づく。
                    よって左右の片側極限はともに <InlineMath math="L" /> である。
                </p>
                <p className="mt-2">
                    （<InlineMath math="\Leftarrow" />）左右の片側極限がともに <InlineMath math="L" /> であるとする。
                    小さい正の数 <InlineMath math="\varepsilon" /> を1つ決める。右側極限が <InlineMath math="L" /> なので、<InlineMath math="x > a" /> で <InlineMath math="x" /> が <InlineMath math="a" /> に十分近ければ <InlineMath math="|f(x) - L| < \varepsilon" /> である。
                    左側についても同様である。両方の「十分近い」範囲のうち狭い方をとれば、<InlineMath math="x" /> が <InlineMath math="a" /> の左右どちらにあっても <InlineMath math="|f(x) - L| < \varepsilon" /> となる。
                    よって <InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>左側極限 <InlineMath math="L_1" /> と右側極限 <InlineMath math="L_2" /> が異なる場合。<InlineMath math="L_1 \neq L_2" /> のとき、<InlineMath math="\displaystyle \lim_{x \to a}f(x)" /> は存在しない。</>}>
                <Fig1_3_1 />
            </Figure>

            <p className="leading-relaxed">
                Figure 1.3-1 のように左右の高さが食い違う典型例が、絶対値をその変数で割った商です。
            </p>

            <ContentBox type="example" title="Example 1.3-3 （片側極限の計算）">
                <p>
                    <InlineMath math="f(x) = |x|" /> について、<InlineMath math="\displaystyle\lim_{x \to 0} \frac{|x|}{x}" /> を調べよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="x > 0" /> のとき <InlineMath math="|x| = x" /> なので、右側極限は
                </p>
                <BlockMath math="\lim_{x \to 0+} \frac{|x|}{x} = \lim_{x \to 0+} \frac{x}{x} = 1" />
                <p>
                    <InlineMath math="x < 0" /> のとき <InlineMath math="|x| = -x" /> なので、左側極限は
                </p>
                <BlockMath math="\lim_{x \to 0-} \frac{|x|}{x} = \lim_{x \to 0-} \frac{-x}{x} = -1" />
                <p>
                    左側極限 (<InlineMath math="-1" />) と右側極限 (<InlineMath math="1" />) が一致しないため、
                    <InlineMath math="\displaystyle\lim_{x \to 0} \frac{|x|}{x}" /> は<strong>存在しない</strong>（Theorem 1.3-1）。
                </p>
                <p className="mt-2">
                    なお、<InlineMath math="x > 0" /> で <InlineMath math="1" />、<InlineMath math="x < 0" /> で <InlineMath math="-1" />、<InlineMath math="x = 0" /> で <InlineMath math="0" /> をとる関数を<strong>符号関数</strong>（sign function）といい、<InlineMath math="\operatorname{sgn} x" /> と書く。<InlineMath math="x \neq 0" /> では <InlineMath math="|x|/x = \operatorname{sgn} x" /> である。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 無限大への極限
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">無限大への極限</h2>

            <p>
                変数 <InlineMath math="x" /> を限りなく大きくしたとき（<InlineMath math="x \to +\infty" />）や、
                限りなく小さくしたとき（<InlineMath math="x \to -\infty" />）の関数の極限も定義できます。
                これは「グラフの右端・左端でどこへ向かうか」を記述します。
            </p>

            <ContentBox type="definition" title="Definition 1.3-3 （無限大における極限）">
                <ul className="list-none pl-0 space-y-2">
                    <li>
                        <InlineMath math="x \to +\infty" /> のとき <InlineMath math="f(x) \to L" /> ならば：
                        <BlockMath math="\lim_{x \to +\infty} f(x) = L" />
                    </li>
                    <li>
                        <InlineMath math="x \to -\infty" /> のとき <InlineMath math="f(x) \to L" /> ならば：
                        <BlockMath math="\lim_{x \to -\infty} f(x) = L" />
                    </li>
                </ul>
                <p className="mt-2">
                    また、<InlineMath math="x \to a" /> のとき <InlineMath math="f(x)" /> が限りなく大きくなることを<strong>正の無限大に発散する</strong>といい、<InlineMath math="\displaystyle \lim_{x \to a} f(x) = +\infty" /> と書く。
                    負で絶対値が限りなく大きくなる場合も同様に<strong>負の無限大に発散する</strong>といい、<InlineMath math="\displaystyle \lim_{x \to a} f(x) = -\infty" /> と書く。
                    <InlineMath math="a" /> が <InlineMath math="\pm\infty" /> の場合や片側極限の場合も同様である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                数列のときと同様、<InlineMath math="x" /> を無限に大きくしたときの「グラフの右端」も同じ言葉で書けます。
                有理式なら、再び最高次で割るのが基本です。
            </p>

            <ContentBox type="example" title="Example 1.3-4 （無限大の極限）">
                <div className="space-y-4">
                    <div>
                        <p><strong>(1)</strong> <InlineMath math="\displaystyle\lim_{x \to +\infty} \frac{1}{x}" /></p>
                        <p className="mt-1"><strong>解．</strong> <InlineMath math="x" /> が大きくなるほど <InlineMath math="1/x" /> は <InlineMath math="0" /> に近づく。</p>
                        <BlockMath math="\lim_{x \to +\infty} \frac{1}{x} = 0" />
                    </div>
                    <div>
                        <p><strong>(2)</strong> <InlineMath math="\displaystyle\lim_{x \to 0+} \frac{1}{x}" /></p>
                        <p className="mt-1"><strong>解．</strong> <InlineMath math="x > 0" /> で <InlineMath math="x \to 0" /> のとき <InlineMath math="1/x" /> は限りなく大きくなる。</p>
                        <BlockMath math="\lim_{x \to 0+} \frac{1}{x} = +\infty" />
                    </div>
                    <div>
                        <p><strong>(3)</strong> <InlineMath math="\displaystyle\lim_{x \to +\infty} \frac{3x^2 + 2}{x^2 - 1}" /></p>
                        <p className="mt-1"><strong>解．</strong> 最高次 <InlineMath math="x^2" /> で分子分母を割る（数列の有理式と同じ戦略）：</p>
                        <BlockMath math="
                            \begin{aligned}
                            \frac{3x^2 + 2}{x^2 - 1}
                            &= \frac{3 + 2/x^2}{1 - 1/x^2} \\
                            &\to \frac{3 + 0}{1 - 0} = 3 \quad (x \to +\infty)
                            \end{aligned}
                        " />
                    </div>
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 極限の計算法則
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">極限の計算法則</h2>

            <p>
                数列と同様に、関数の極限についても<strong>和・差・積・商の法則</strong>が成り立ちます。
                これらを用いることで、複雑な関数の極限も分解して計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 （極限の算術）">
                <p>
                    <InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" />、<InlineMath math="\displaystyle \lim_{x \to a} g(x) = M" />（<InlineMath math="L, M" /> は実数）とし、<InlineMath math="c" /> を定数とする
                    （<InlineMath math="a" /> は実数または <InlineMath math="\pm\infty" />）。このとき次が成り立つ。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><strong>和・差の法則</strong>
                        <BlockMath math="\lim_{x \to a} \bigl(f(x) \pm g(x)\bigr) = L \pm M" /></li>
                    <li><strong>積の法則</strong>
                        <BlockMath math="\lim_{x \to a} f(x)\, g(x) = L M" /></li>
                    <li><strong>商の法則</strong>（<InlineMath math="M \neq 0" /> のとき）
                        <BlockMath math="\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{L}{M}" /></li>
                    <li><strong>定数倍の法則</strong>
                        <BlockMath math="\lim_{x \to a} c\,f(x) = cL" /></li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                証明は数列の Proposition 1.1-1 と同じ考え方です。番号 <InlineMath math="n" /> を大きくする代わりに、<InlineMath math="x" /> を <InlineMath math="a" /> に近づけます。
                厳密な <InlineMath math="\varepsilon\text{-}\delta" /> 論法による証明は微分積分学IIで扱います。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    誤差を <InlineMath math="e(x) = f(x) - L" />、<InlineMath math="d(x) = g(x) - M" /> とおくと、仮定は <InlineMath math="x \to a" /> のとき <InlineMath math="e(x) \to 0" />、<InlineMath math="d(x) \to 0" /> である。
                    和・差と定数倍は、<InlineMath math="(f \pm g) - (L \pm M) = e \pm d" />、<InlineMath math="cf - cL = c\,e" /> がどちらも <InlineMath math="0" /> に近づくことからわかる。
                    積は
                </p>
                <BlockMath math="f(x)g(x) - LM = L\,d(x) + M\,e(x) + e(x)d(x)" />
                <p>
                    の右辺の各項が <InlineMath math="0" /> に近づくことからわかる（<InlineMath math="0" /> に近づく数どうしの積 <InlineMath math="e(x)d(x)" /> も <InlineMath math="0" /> に近づく。<InlineMath math="x" /> が <InlineMath math="a" /> に十分近ければ <InlineMath math="|e(x)| \le 1" /> なので、<InlineMath math="|e(x)d(x)| \le |d(x)|" /> である）。
                    商は、<InlineMath math="M \neq 0" /> なので <InlineMath math="x" /> が <InlineMath math="a" /> に十分近ければ <InlineMath math="|g(x)| \geq |M|/2" /> であり、
                    <InlineMath math="\left| 1/g(x) - 1/M \right| = |d(x)| / (|g(x)|\,|M|) \leq 2|d(x)|/|M|^2 \to 0" /> となる。あとは積の法則を <InlineMath math="f(x) \cdot (1/g(x))" /> に使えばよい。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                四則演算が使えるのは、それぞれの極限が有限で、商なら分母の極限が 0 でないときに限ります。
                その条件が崩れると、次に述べる不定形になります。
            </p>

            <ContentBox type="remark" title="不定形には法則が使えない">
                <p>
                    商の法則 (3) は <InlineMath math="M \neq 0" /> のときのみ使えます。
                    <InlineMath math="L = M = 0" /> の場合（<InlineMath math="0/0" /> 型）や、<InlineMath math="L, M = \pm\infty" /> がからむ場合は
                    <strong>不定形</strong>となり、別途計算が必要です。
                    <InlineMath math="0/0" /> 型には因数分解・有理化・ロピタルの定理（§2.6）などを用います。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                法則が使えない不定形は、因数分解や有理化で「見かけの <InlineMath math="0/0" />」を外すのが先決です。
                それでも残る場合は §2.6 のロピタルの定理へ回します。
            </p>

            <ContentBox type="example" title="Example 1.3-5">
                <p>
                    <InlineMath math="\displaystyle\lim_{x \to 1} \dfrac{x^2 + 3x}{x + 2}" /> を求めよ。
                </p>
                <p className="mt-2">
                    分母の極限は <InlineMath math="3 \neq 0" /> なので、Proposition 1.3-1 の商の法則が使える。
                </p>
                <BlockMath math="\lim_{x \to 1} \frac{x^2 + 3x}{x + 2} = \frac{1 + 3}{1 + 2} = \frac{4}{3}" />
                <p>
                    これは多項式の商であり、分母が 0 にならない点では「代入」で済む。
                    その根拠——連続性——は §1.4 で定義する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>関数の極限は <InlineMath math="x" /> が <InlineMath math="a" /> に近づくときの挙動であり、<InlineMath math="x = a" /> での値とは独立である（Definition 1.3-1）。</li>
                    <li>極限が存在する必要十分条件は、左側極限と右側極限が一致することである（Theorem 1.3-1）。</li>
                    <li><InlineMath math="x \to \pm\infty" /> の極限、および無限大への発散も同様に定義できる（Definition 1.3-3）。</li>
                    <li>和・差・積・商の法則で複合的な極限を計算できる（Proposition 1.3-1）。不定形には注意する。</li>
                    <li>極限と関数値が一致するという連続性は、次節 §1.4 で扱う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
