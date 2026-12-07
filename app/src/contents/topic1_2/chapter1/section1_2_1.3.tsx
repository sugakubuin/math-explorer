import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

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
                            <strong>解．</strong> <InlineMath math="x = 1" /> では分母が <InlineMath math="0" /> になるので直接代入できません。
                            しかし <InlineMath math="x \neq 1" /> のとき因数分解できます：
                        </p>
                        <BlockMath math="\frac{x^2 - 1}{x - 1} = \frac{(x-1)(x+1)}{x-1} = x + 1" />
                        <p>
                            <InlineMath math="x \neq 1" /> において <InlineMath math="f(x) = x + 1" /> ですから、
                        </p>
                        <BlockMath math="\lim_{x \to 1}\frac{x^2 - 1}{x - 1} = \lim_{x \to 1}(x+1) = 2" />
                        <p>
                            <InlineMath math="x = 1" /> における関数値は定義されていませんが、極限値は <InlineMath math="2" /> と決まります。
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
                        <strong>右側極限</strong>：<InlineMath math="x" /> が <InlineMath math="a" /> より大きい側から近づくとき（<InlineMath math="x \to a{+}" />）の極限
                        <BlockMath math="\lim_{x \to a+} f(x) = \lim_{x \searrow a} f(x)" />
                    </li>
                    <li>
                        <strong>左側極限</strong>：<InlineMath math="x" /> が <InlineMath math="a" /> より小さい側から近づくとき（<InlineMath math="x \to a{-}" />）の極限
                        <BlockMath math="\lim_{x \to a-} f(x) = \lim_{x \nearrow a} f(x)" />
                    </li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">
                左右から別々の高さに近づくなら、1 つの極限値は決められません。
                両側の極限が一致することと、極限が存在することは同じです。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 （極限の存在条件）">
                <p>
                    <InlineMath math="\displaystyle\lim_{x \to a} f(x) = L" /> が存在するための必要十分条件は、
                    左側極限と右側極限がともに存在して等しいことである：
                </p>
                <BlockMath math="\lim_{x \to a} f(x) = L \iff \lim_{x \to a-} f(x) = \lim_{x \to a+} f(x) = L" />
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
                    <InlineMath math="x" /> が <InlineMath math="a" /> に近づく任意の仕方は、最終的には右側・左側のいずれか（または両方）に属する。
                    どちらでも値は <InlineMath math="L" /> に近づくので、<InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" />。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            {/* Figure 1.3-1 - 片側極限 */}
            <div className="flex flex-col items-center my-8">
                <img
                    src="/images/fig1_2_1.svg"
                    alt="片側極限：x→a- のとき曲線(赤)がL1に、x→a+ のとき曲線(青)がL2に近づく。L1≠L2のとき極限は存在しない"
                    className="w-full max-w-[580px] h-auto rounded border border-slate-200 dark:border-slate-700"
                />
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 italic">
                    Figure 1.3-1 &nbsp; 左側極限 <InlineMath math="L_1" /> と右側極限 <InlineMath math="L_2" /> が異なる場合。<br />
                    <InlineMath math="L_1 \neq L_2" /> のとき、<InlineMath math="\displaystyle \lim_{x \to a}f(x)" /> は存在しない。
                </p>
            </div>

            <p className="leading-relaxed">
                Figure 1.3-1 のように左右の高さが食い違う典型例が、符号関数や絶対値を割った商です。
            </p>

            <ContentBox type="example" title="Example 1.3-2 （片側極限の計算）">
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
                    <InlineMath math="\displaystyle\lim_{x \to 0} \frac{|x|}{x}" /> は<strong>存在しない</strong>。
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
                    また、<InlineMath math="x \to a" /> のとき <InlineMath math="f(x) \to +\infty" /> または <InlineMath math="f(x) \to -\infty" /> になることも<strong>発散（無限大への発散）</strong>という。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                数列のときと同様、<InlineMath math="x" /> を無限に大きくしたときの「グラフの右端」も同じ言葉で書けます。
                有理式なら、再び最高次で割るのが基本です。
            </p>

            <ContentBox type="example" title="Example 1.3-3 （無限大の極限）">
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
                        <BlockMath math="\frac{3x^2 + 2}{x^2 - 1} = \frac{3 + 2/x^2}{1 - 1/x^2} \to \frac{3 + 0}{1 - 0} = 3 \quad (x \to +\infty)" />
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
                    <InlineMath math="\displaystyle \lim_{x \to a} f(x) = L,\quad \lim_{x \to a} g(x) = M" /> とする
                    （<InlineMath math="a" /> は実数または <InlineMath math="\pm\infty" />）。このとき：
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><strong>和・差の法則：</strong> <InlineMath math="\displaystyle \lim_{x \to a} [f(x) \pm g(x)] = L \pm M" /></li>
                    <li><strong>積の法則：</strong> <InlineMath math="\displaystyle \lim_{x \to a} [f(x) \cdot g(x)] = L \cdot M" /></li>
                    <li><strong>商の法則：</strong> <InlineMath math="\displaystyle \lim_{x \to a} \dfrac{f(x)}{g(x)} = \dfrac{L}{M}" />&nbsp;&nbsp;（<InlineMath math="M \neq 0" /> のとき）</li>
                    <li><strong>定数倍の法則：</strong> <InlineMath math="\displaystyle \lim_{x \to a} c\,f(x) = cL" />&nbsp;&nbsp;（<InlineMath math="c" /> は定数）</li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                証明は数列の Proposition 1.1-1 と並行です。関数の極限が <InlineMath math="L" /> であることは、
                <InlineMath math="a" /> に収束する任意の点列 <InlineMath math="\{x_n\}" />（ただし <InlineMath math="x_n \neq a" />）に対して
                <InlineMath math="f(x_n) \to L" /> が成り立つことと同値であり、その数列に四則演算を適用すればよい、というのが方針です。
                厳密な <InlineMath math="\varepsilon\text{-}\delta" /> による証明は 2-3 実解析に譲ります。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="x_n \to a" />、<InlineMath math="x_n \neq a" /> となる任意の数列を取る。
                    仮定より <InlineMath math="f(x_n) \to L" />、<InlineMath math="g(x_n) \to M" />。
                    Proposition 1.1-1 をこの 2 数列に適用すれば、
                    <InlineMath math="f(x_n) \pm g(x_n) \to L \pm M" /> などが成り立つ。
                    近づき方（点列）は任意だったので、関数の極限としても同じ等式が成り立つ。
                    商については <InlineMath math="M \neq 0" /> のとき、十分先の項で <InlineMath math="g(x_n) \neq 0" /> となる。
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

            <ContentBox type="example" title="Example 1.3-4">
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
