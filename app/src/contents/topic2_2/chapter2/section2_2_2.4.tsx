import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LHopitalRule() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                コーシーの平均値定理の最も重要な応用の一つが<strong>ロピタルの定理</strong>です。
                この定理は、<InlineMath math="\frac{0}{0}" /> 型や <InlineMath math="\frac{\infty}{\infty}" /> 型の不定形の極限を、
                分子と分母をそれぞれ微分した関数の極限に帰着させる強力な手法です。
                ただし、適用できない場合もあり、その点に十分注意する必要があります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロピタルの定理</h2>

            <ContentBox type="theorem" title={<span>Theorem 2.4-1 (ロピタルの定理：<InlineMath math="0/0" /> 型)</span>}>
                <p className="leading-relaxed">
                    関数 <InlineMath math="f, g" /> が次の条件を満たすとする。
                </p>
                <ol className="list-decimal pl-6 space-y-1 mt-2">
                    <li><InlineMath math="f, g" /> は <InlineMath math="a" /> を含むある区間（<InlineMath math="a" /> 自身を除く）で微分可能</li>
                    <li><InlineMath math="\displaystyle \lim_{x \to a} f(x) = \lim_{x \to a} g(x) = 0" /></li>
                    <li><InlineMath math="g'(x) \neq 0" />（<InlineMath math="a" /> の近くで <InlineMath math="x \neq a" />）</li>
                    <li><InlineMath math="\displaystyle \lim_{x \to a} \frac{f'(x)}{g'(x)}" /> が存在する（有限値または <InlineMath math="\pm\infty" />）</li>
                </ol>
                <p className="leading-relaxed mt-2">
                    このとき、
                </p>
                <BlockMath math="\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \to a+" /> の場合を示す（<InlineMath math="x \to a-" /> も同様である）。<InlineMath math="a" /> が有限であるとし、<InlineMath math="a" /> の右側の区間 <InlineMath math="(a, a + r)" /> で <InlineMath math="f, g" /> が微分可能、<InlineMath math="g' \neq 0" /> とする。<InlineMath math="f(a) = g(a) = 0" /> と定めると、<InlineMath math="\lim f = \lim g = 0" /> より <InlineMath math="f, g" /> は <InlineMath math="[a, a + r)" /> で連続になる。</p>
                <p className="mt-2"><InlineMath math="a < x < a + r" /> をとる。<InlineMath math="f, g" /> は <InlineMath math="[a, x]" /> で連続、<InlineMath math="(a, x)" /> で微分可能で <InlineMath math="g' \neq 0" /> であるから、Theorem 2.3-1 より、ある <InlineMath math="c_x \in (a, x)" /> が存在して</p>
                <BlockMath math="\dfrac{f(x)}{g(x)} = \dfrac{f(x) - f(a)}{g(x) - g(a)} = \dfrac{f'(c_x)}{g'(c_x)}" />
                <p className="mt-2">となる（<InlineMath math="g(x) \neq g(a) = 0" /> は Theorem 2.3-1 の証明の前半により保証される）。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \lim_{t \to a+} \dfrac{f'(t)}{g'(t)} = L" /> とする。<InlineMath math="L" /> が有限のとき、任意の <InlineMath math="\varepsilon > 0" /> に対しある <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="a < t < a + \delta" /> ならば <InlineMath math="\left|\dfrac{f'(t)}{g'(t)} - L\right| < \varepsilon" /> となる。このとき <InlineMath math="a < x < a + \delta" /> ならば <InlineMath math="a < c_x < x < a + \delta" /> であるから <InlineMath math="\left|\dfrac{f(x)}{g(x)} - L\right| = \left|\dfrac{f'(c_x)}{g'(c_x)} - L\right| < \varepsilon" /> である。よって <InlineMath math="\displaystyle \lim_{x \to a+} \dfrac{f(x)}{g(x)} = L" /> である。<InlineMath math="L = \pm\infty" /> の場合も、「<InlineMath math="\left|\dfrac{f'}{g'} - L\right| < \varepsilon" />」を「<InlineMath math="\dfrac{f'}{g'} > M" />（または <InlineMath math="< -M" />）」に置き換えれば同様に示される。</p>
                <p className="mt-2"><InlineMath math="a = \pm\infty" /> の場合は、<InlineMath math="t = 1/x" /> とおいて <InlineMath math="a = 0" /> の場合に帰着させればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理の使い方を、典型的な不定形の例で確かめます。1回の微分で不定形が解消しないときは、仮定を確認しながら繰り返し適用します。
            </p>

            <ContentBox type="example" title="Example 2.4-1 (ロピタルの定理を2回適用する例)">
                <p><InlineMath math="\displaystyle \lim_{x \to 0} \dfrac{e^x - 1 - x}{x^2}" /> は <InlineMath math="\dfrac{0}{0}" /> 型である。分子分母を微分すると <InlineMath math="\dfrac{e^x - 1}{2x}" /> で、これも <InlineMath math="\dfrac{0}{0}" /> 型であるからもう一度微分して <InlineMath math="\dfrac{e^x}{2} \to \dfrac{1}{2}" /> を得る。各段階で <InlineMath math="\dfrac{f'}{g'}" /> の極限が存在する（最後の段階で <InlineMath math="\dfrac{1}{2}" /> に収束する）ことを確認したうえで、さかのぼって元の極限が <InlineMath math="\dfrac{1}{2}" /> であると結論する。</p>
            </ContentBox>

            <p>
                0/0 型の証明では、コーシーの平均値定理が決定的な役割を果たしました。
                <InlineMath math="\frac{f(x)}{g(x)}" /> を直接 <InlineMath math="\frac{f'(c_x)}{g'(c_x)}" /> に置き換えるという、コーシーの定理ならではの論法です。
            </p>
            <p className="mt-2">
                同様の結果は <InlineMath math="\frac{\infty}{\infty}" /> 型に対しても成り立ちます。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 2.4-2 (ロピタルの定理：<InlineMath math="\infty/\infty" /> 型)</span>}>
                <p className="leading-relaxed">
                    関数 <InlineMath math="f, g" /> が次の条件を満たすとする。
                </p>
                <ol className="list-decimal pl-6 space-y-1 mt-2">
                    <li><InlineMath math="f, g" /> は <InlineMath math="a" /> の近くで微分可能（<InlineMath math="a" /> 自身を除く）</li>
                    <li><InlineMath math="\displaystyle \lim_{x \to a} |g(x)| = \infty" /></li>
                    <li><InlineMath math="g'(x) \neq 0" /></li>
                    <li><InlineMath math="\displaystyle \lim_{x \to a} \frac{f'(x)}{g'(x)} = L" /> が存在する</li>
                </ol>
                <p className="leading-relaxed mt-2">
                    このとき、</p>
                <BlockMath math="\lim_{x \to a} \frac{f(x)}{g(x)} = L" />
                <p>が成り立つ。
                    <InlineMath math="a = \pm\infty" /> の場合も同様に成立する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \to a+" /> の場合に <InlineMath math="L" /> が有限であるとして示す（他の場合も同様である）。任意の <InlineMath math="\varepsilon > 0" /> をとる。<InlineMath math="\displaystyle \lim_{t \to a+} \dfrac{f'(t)}{g'(t)} = L" /> より、ある <InlineMath math="\delta_0 > 0" /> が存在して、<InlineMath math="a < t < a + \delta_0" /> ならば <InlineMath math="\left|\dfrac{f'(t)}{g'(t)} - L\right| < \varepsilon" /> となる。1つの点 <InlineMath math="x_1 \in (a, a + \delta_0)" /> を固定する。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \lim_{x \to a+} |g(x)| = \infty" /> であるから、<InlineMath math="a" /> に十分近い <InlineMath math="x < x_1" /> では <InlineMath math="|g(x)| > |g(x_1)|" /> が成り立ち、特に <InlineMath math="g(x) \neq 0" />、<InlineMath math="g(x) \neq g(x_1)" /> である（<InlineMath math="g' \neq 0" /> なので <InlineMath math="g" /> は単調であり、後者もロルの定理から従う）。そのような <InlineMath math="x" /> に対して <InlineMath math="[x, x_1]" /> にコーシーの平均値定理を適用すると、ある <InlineMath math="c \in (x, x_1)" /> が存在して</p>
                <BlockMath math="Q(x) := \dfrac{f(x) - f(x_1)}{g(x) - g(x_1)} = \dfrac{f'(c)}{g'(c)}" />
                <p className="mt-2">となり、<InlineMath math="|Q(x) - L| < \varepsilon" /> である。さらに恒等式</p>
                <BlockMath math="\dfrac{f(x)}{g(x)} = Q(x)\left(1 - \dfrac{g(x_1)}{g(x)}\right) + \dfrac{f(x_1)}{g(x)}" />
                <p className="mt-2">が成り立つ。<InlineMath math="|g(x)| \to \infty" /> より <InlineMath math="x \to a+" /> のとき <InlineMath math="\dfrac{g(x_1)}{g(x)} \to 0" />、<InlineMath math="\dfrac{f(x_1)}{g(x)} \to 0" /> であるから、</p>
                <BlockMath math="\begin{aligned} \left|\dfrac{f(x)}{g(x)} - L\right| &\leq |Q(x) - L|\left|1 - \dfrac{g(x_1)}{g(x)}\right| \\ &\quad + |L|\left|\dfrac{g(x_1)}{g(x)}\right| + \left|\dfrac{f(x_1)}{g(x)}\right| \end{aligned}" />
                <p className="mt-2">の右辺は、<InlineMath math="a" /> に十分近い <InlineMath math="x" /> で <InlineMath math="2\varepsilon" /> 未満になる。<InlineMath math="\varepsilon" /> は任意であるから <InlineMath math="\displaystyle \lim_{x \to a+} \dfrac{f(x)}{g(x)} = L" /> である。<InlineMath math="L = \pm\infty" /> の場合と <InlineMath math="a = \pm\infty" /> の場合も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\dfrac{\infty}{\infty}" /> 型の定理の使い方を確かめます。指数関数や対数関数が絡む極限では、この型の不定形がよく現れます。
            </p>

            <ContentBox type="example" title="Example 2.4-2 (無限大型の不定形)">
                <p><InlineMath math="\displaystyle \lim_{x \to \infty} \dfrac{x}{e^x}" /> は <InlineMath math="\dfrac{\infty}{\infty}" /> 型であり、分子分母を微分した <InlineMath math="\dfrac{1}{e^x} \to 0" /> であるから、極限は <InlineMath math="0" /> である。また <InlineMath math="\displaystyle \lim_{x \to \infty} \dfrac{\ln x}{x}" /> も <InlineMath math="\dfrac{\infty}{\infty}" /> 型で、<InlineMath math="\dfrac{1/x}{1} \to 0" /> より極限は <InlineMath math="0" /> である。これらは、指数関数が多項式よりも速く、対数関数が多項式よりも遅く増大することを示している。</p>
            </ContentBox>

            <p>
                ロピタルの定理の強力さは、<InlineMath math="\frac{0}{0}" /> や <InlineMath math="\frac{\infty}{\infty}" /> に限りません。
                他の不定形も、適切な変形によりロピタルの定理が適用できる形に帰着させることができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">他の不定形への変換</h2>

            <ContentBox type="proposition" title={<span>Proposition 2.4-1 (<InlineMath math="0 \cdot \infty" />, <InlineMath math="\infty - \infty" />, <InlineMath math="1^\infty" /> 型への適用)</span>}>
                <p className="leading-relaxed">
                    ロピタルの定理は <InlineMath math="\frac{0}{0}" /> または <InlineMath math="\frac{\infty}{\infty}" /> 型にのみ直接適用できるが、
                    他の不定形も適切な変形により帰着できる。
                </p>

                <h3 className="text-lg font-semibold mt-4 mb-2">1. <InlineMath math="0 \cdot \infty" /> 型</h3>
                <p className="leading-relaxed">
                    <InlineMath math="f(x) \to 0" />, <InlineMath math="g(x) \to \infty" /> のとき、
                </p>
                <BlockMath math="\begin{aligned} f(x) \cdot g(x) &= \frac{f(x)}{1/g(x)} \quad \left(\frac{0}{0} \text{ 型}\right) \\ &\quad \text{または} \quad \frac{g(x)}{1/f(x)} \quad \left(\frac{\infty}{\infty} \text{ 型}\right) \end{aligned}" />

                <h3 className="text-lg font-semibold mt-4 mb-2">2. <InlineMath math="\infty - \infty" /> 型</h3>
                <p className="leading-relaxed">
                    <InlineMath math="f(x) \to \infty" />, <InlineMath math="g(x) \to \infty" /> のとき、通分や因数分解などで <InlineMath math="\frac{0}{0}" /> または <InlineMath math="\frac{\infty}{\infty}" /> 型に変形する。
                </p>

                <h3 className="text-lg font-semibold mt-4 mb-2">3. <InlineMath math="1^\infty" />, <InlineMath math="0^0" />, <InlineMath math="\infty^0" /> 型</h3>
                <p className="leading-relaxed">
                    <InlineMath math="f(x)^{g(x)}" /> の形の不定形は、対数をとって
                </p>
                <BlockMath math="\ln\bigl(f(x)^{g(x)}\bigr) = g(x) \ln f(x)" />
                <p className="leading-relaxed">
                    と変形し、<InlineMath math="0 \cdot \infty" /> 型に帰着させる。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="0 \cdot \infty" /> 型。<InlineMath math="f \to 0" />、<InlineMath math="g \to \infty" /> のとき <InlineMath math="\dfrac{1}{g} \to 0" /> であるから、<InlineMath math="fg = \dfrac{f}{1/g}" /> は <InlineMath math="\dfrac{0}{0}" /> 型である。</p>
                <p className="mt-2">(2) <InlineMath math="\infty - \infty" /> 型。<InlineMath math="f \to \infty" />、<InlineMath math="g \to \infty" /> のとき、<InlineMath math="f - g = \dfrac{1/g - 1/f}{1/(fg)}" /> と書くと、分子・分母がともに <InlineMath math="0" /> に収束する <InlineMath math="\dfrac{0}{0}" /> 型になる。通分や有理化で直接変形できる場合も多い。</p>
                <p className="mt-2">(3) べき型。<InlineMath math="f > 0" /> として <InlineMath math="f^g = \exp(g \ln f)" /> と書く。<InlineMath math="1^\infty" /> 型では <InlineMath math="\ln f \to 0" />、<InlineMath math="g \to \infty" />、<InlineMath math="0^0" /> 型では <InlineMath math="g \to 0" />、<InlineMath math="\ln f \to -\infty" />、<InlineMath math="\infty^0" /> 型では <InlineMath math="g \to 0" />、<InlineMath math="\ln f \to \infty" /> であるから、いずれも指数 <InlineMath math="g \ln f" /> が <InlineMath math="0 \cdot \infty" /> 型となる。(1) により <InlineMath math="g \ln f \to A" /> が求まれば、<InlineMath math="\exp" /> の連続性により <InlineMath math="f^g \to e^A" /> である（<InlineMath math="A = \pm\infty" /> のときは <InlineMath math="f^g \to \infty" /> または <InlineMath math="0" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ロピタルの定理を各種の不定形に適用する例を見てみましょう。
            </p>

            <ContentBox type="example" title="Example 2.4-3 (各種不定形の計算例)">
                <h3 className="text-lg font-semibold mt-2 mb-2"><InlineMath math="1^\infty" /> 型の例</h3>
                <p className="leading-relaxed">
                    <InlineMath math="\displaystyle \lim_{x \to 0+} (1 + x)^{1/x}" /> を求める。<InlineMath math="y = (1 + x)^{1/x}" /> とおくと、
                </p>
                <BlockMath math="\ln y = \frac{\ln(1 + x)}{x}" />
                <p className="leading-relaxed">
                    <InlineMath math="x \to 0+" /> で <InlineMath math="\frac{0}{0}" /> 型であるから、ロピタルの定理より
                </p>
                <BlockMath math="\lim_{x \to 0+} \frac{\ln(1 + x)}{x} = \lim_{x \to 0+} \frac{1/(1+x)}{1} = 1" />
                <p className="leading-relaxed">
                    よって <InlineMath math="\ln y \to 1" /> であるから、<InlineMath math="y \to e" /> となり、<InlineMath math="\displaystyle \lim_{x \to 0+} (1 + x)^{1/x} = e" /> である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-4 (べき型と無限大の差の不定形)">
                <p><InlineMath math="\displaystyle \lim_{x \to 0+} x^x = 1" /> を示す。<InlineMath math="x^x = \exp(x \ln x)" /> であり、<InlineMath math="x \ln x = \dfrac{\ln x}{1/x}" /> は <InlineMath math="\dfrac{\infty}{\infty}" /> 型で、<InlineMath math="\dfrac{1/x}{-1/x^2} = -x \to 0" /> より <InlineMath math="x \ln x \to 0" /> である。よって <InlineMath math="x^x \to e^0 = 1" /> である。</p>
                <p className="mt-2">また <InlineMath math="\displaystyle \lim_{x \to 0}\left(\dfrac{1}{\sin x} - \dfrac{1}{x}\right) = \lim_{x \to 0} \dfrac{x - \sin x}{x \sin x}" /> は <InlineMath math="\dfrac{0}{0}" /> 型で、微分して <InlineMath math="\dfrac{1 - \cos x}{\sin x + x\cos x}" />、もう一度微分して <InlineMath math="\dfrac{\sin x}{2\cos x - x\sin x} \to 0" /> であるから、極限は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p>
                ロピタルの定理は非常に便利ですが、「万能」ではありません。
                定理の仮定が満たされない場合に誤って適用すると、誤った結論に至ることがあります。
                以下の典型例は、この点についての重要な教訓を与えてくれます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">適用できない場合</h2>

            <ContentBox type="remark" title="極限が存在しない場合にロピタルの定理を誤適用する典型例">
                <p className="leading-relaxed">
                    ロピタルの定理は「<InlineMath math="\lim \frac{f'(x)}{g'(x)}" /> が<strong>存在するならば</strong>」が前提です。
                    この極限が存在しない場合に定理を使うと誤った結論に至ります。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>典型例：</strong>
                </p>
                <BlockMath math="\lim_{x \to \infty} \frac{x + \sin x}{x}" />
                <p className="leading-relaxed">
                    この極限は直接計算すれば
                </p>
                <BlockMath math="\lim_{x \to \infty} \frac{x + \sin x}{x} = \lim_{x \to \infty} \left(1 + \frac{\sin x}{x}\right) = 1 + 0 = 1" />
                <p className="leading-relaxed">
                    しかし、ロピタルの定理を（形式的に）適用すると
                </p>
                <BlockMath math="\frac{f'(x)}{g'(x)} = \frac{1 + \cos x}{1} = 1 + \cos x" />
                <p className="leading-relaxed">
                    となりますが、<InlineMath math="1 + \cos x" /> は <InlineMath math="x \to \infty" /> で極限を持ちません（<InlineMath math="0" /> と <InlineMath math="2" /> の間で振動）。
                    したがって、ロピタルの定理の仮定4が満たされず、定理は適用できません。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>教訓：</strong>ロピタルの定理は「<InlineMath math="\frac{f'}{g'}" /> の極限が存在する」ことを<strong>先に確認</strong>してから使う必要があります。
                    また、ロピタルの定理に頼る前に直接計算が可能でないか検討することが推奨されます。
                </p>
            </ContentBox>

            <p>
                最後にもう1つ、導関数の比の極限が存在しないのに、もとの極限は存在する例を見ておきます。
            </p>

            <ContentBox type="example" title="Example 2.4-5 (ロピタルの定理が使えない場合の正しい計算)">
                <p><InlineMath math="\displaystyle \lim_{x \to 0} \dfrac{x^2\sin(1/x)}{\sin x}" /> を考える。<InlineMath math="\dfrac{0}{0}" /> 型であるが、分子分母を微分した <InlineMath math="\dfrac{2x\sin(1/x) - \cos(1/x)}{\cos x}" /> は <InlineMath math="x \to 0" /> で極限をもたないので、ロピタルの定理は使えない。しかし <InlineMath math="\dfrac{x^2\sin(1/x)}{\sin x} = \dfrac{x}{\sin x} \cdot x\sin\dfrac{1}{x}" /> と書くと、<InlineMath math="\dfrac{x}{\sin x} \to 1" />（Example 1.2-5）、<InlineMath math="\left|x\sin\dfrac{1}{x}\right| \leq |x| \to 0" /> であるから、極限は <InlineMath math="0" /> である。</p>
            </ContentBox>



            <p className="leading-relaxed">
                以上で「ロピタルの定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第3章では「テイラーの定理」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ロピタルの定理は <InlineMath math="\frac{0}{0}" /> 型・<InlineMath math="\frac{\infty}{\infty}" /> 型の不定形に対し、分子・分母を微分して極限を求める手法である。</li>
                    <li><InlineMath math="0 \cdot \infty" />, <InlineMath math="\infty - \infty" />, <InlineMath math="1^\infty" /> 型などの不定形も、適切な変形により帰着できる。</li>
                    <li><InlineMath math="\frac{f'(x)}{g'(x)}" /> の極限が存在しない場合は定理を適用できない。直接計算が可能か先に検討すべきである。</li>
                    <li>ロピタルの定理は、<InlineMath math="\dfrac{0}{0}" /> 型・<InlineMath math="\dfrac{\infty}{\infty}" /> 型ともにコーシーの平均値定理を用いて証明される。<InlineMath math="\dfrac{f'}{g'}" /> の極限が存在しなくても元の極限が存在する場合がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
