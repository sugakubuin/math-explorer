import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function LHopitalsRule() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                極限の計算において、<InlineMath math="x \to a" /> のときに分子と分母が共に <InlineMath math="0" /> に近づく場合を<strong>「<InlineMath math="0/0" />型の不定形」</strong>、
                共に無限大に発散する場合を<strong>「<InlineMath math="\infty/\infty" />型の不定形」</strong>と呼びます。
                これらの極限を求める強力な道具が、導関数を利用する<strong>ロピタルの定理</strong>です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 不定形の種類
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">不定形の種類</h2>

            <p>
                極限の商の法則（<InlineMath math="\lim(f/g) = (\lim f)/(\lim g)" />）が使えない特殊なケースです。
            </p>

            <ContentBox type="definition" title="Definition 2.6-1 （不定形：Indeterminate Forms）">
                <p>
                    極限 <InlineMath math="\displaystyle\lim_{x \to a} \frac{f(x)}{g(x)}" /> を評価するとき、次のような形になるものを<strong>不定形</strong>という：
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong><InlineMath math="\frac{0}{0}" /> 型：</strong> <InlineMath math="\displaystyle\lim_{x\to a} f(x) = 0" /> かつ <InlineMath math="\displaystyle\lim_{x\to a} g(x) = 0" /></li>
                    <li><strong><InlineMath math="\frac{\infty}{\infty}" /> 型：</strong> <InlineMath math="\displaystyle\lim_{x\to a} f(x) = \pm\infty" /> かつ <InlineMath math="\displaystyle\lim_{x\to a} g(x) = \pm\infty" /></li>
                </ul>
                <p className="mt-2 text-sm">
                    ※ 他にも、変形によって上の2つに帰着できる <InlineMath math="0 \cdot \infty" /> 型、<InlineMath math="\infty - \infty" /> 型、<InlineMath math="1^\infty" /> 型、<InlineMath math="0^0" /> 型、<InlineMath math="\infty^0" /> 型などがある。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-1 （同じ 0/0 型でも極限は様々）">
                <p>
                    <InlineMath math="\dfrac{2x}{x}" />、<InlineMath math="\dfrac{x^2}{x}" />、<InlineMath math="\dfrac{x}{x^2}" /> は、どれも <InlineMath math="x \to 0+" /> で <InlineMath math="0/0" /> 型の不定形である。
                    しかし <InlineMath math="x > 0" /> で約分するとそれぞれ <InlineMath math="2" />、<InlineMath math="x" />、<InlineMath math="1/x" /> となるので、極限は順に <InlineMath math="2" />、<InlineMath math="0" />、<InlineMath math="+\infty" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">見かけの形が同じでも結果は様々なので、個別に調べる必要があります。「不定形」という名前は、このことを表しています。</p>

            <ContentBox type="remark" title="「不定形」という名前の意味">
                <p>
                    不定形とは「極限が存在しない」という意味ではありません。
                    「これだけではどんな値に収束するか（あるいは発散するか）が<strong>定まらない</strong>」という意味です。
                    近づく「速さ」のバランスによって、<InlineMath math="0" /> になることも、定数になることも、あるいは <InlineMath math="\infty" /> になることもあります。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 ロピタルの定理
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">ロピタルの定理</h2>

            <p>
                不定形の極限は、分子と分母をそれぞれ独立して微分したものの極限に等しくなる、という定理です。
            </p>

            <p className="leading-relaxed">定理の考え方は、次のように理解できます。<InlineMath math="a" /> の近くでは、微分可能な関数は接線でよく近似されます。分子と分母がどちらも <InlineMath math="a" /> で <InlineMath math="0" /> になるなら、それぞれは「傾き掛ける <InlineMath math="x - a" />」に近く、比をとると <InlineMath math="x - a" /> が約分されて、傾きの比が残ります。定理は、この見方を、導関数の比の極限が存在するという仮定のもとで正当化するものです。</p>

            <ContentBox type="theorem" title="Theorem 2.6-1 （ロピタルの定理 / L'Hôpital's Rule）">
                <p>
                    <InlineMath math="f(x), g(x)" /> が <InlineMath math="a" /> の近く（<InlineMath math="x = a" /> を除く）で微分可能で、そこで <InlineMath math="g'(x) \neq 0" /> であるとする。
                    極限 <InlineMath math="\displaystyle\lim_{x \to a} \frac{f(x)}{g(x)}" /> が <InlineMath math="\frac{0}{0}" /> 型または <InlineMath math="\frac{\infty}{\infty}" /> 型の不定形であり、
                    微分した関数の比の極限 <InlineMath math="\displaystyle\lim_{x \to a} \frac{f'(x)}{g'(x)}" /> が存在する（<InlineMath math="\pm\infty" /> でもよい）ならば、
                </p>
                <BlockMath math="\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}" />
                <p>が成り立つ。この定理は <InlineMath math="x \to a+, x \to a-, x \to \pm\infty" /> の極限に対しても同様に成立する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="0/0" /> 型で <InlineMath math="a" /> が実数の場合を示す。証明には §2.7 のロルの定理（Theorem 2.7-1：<InlineMath math="[p, q]" /> で連続、<InlineMath math="(p, q)" /> で微分可能で <InlineMath math="h(p) = h(q)" /> なら、<InlineMath math="h'(c) = 0" /> となる <InlineMath math="c \in (p, q)" /> がある）を使う。ロルの定理の証明はこの定理を使わないので、循環はない。
                </p>
                <p>
                    <InlineMath math="f(a) = g(a) = 0" /> と定め直すと、<InlineMath math="f, g" /> は <InlineMath math="a" /> でも連続になる。<InlineMath math="x > a" /> を <InlineMath math="a" /> に十分近くとり、<InlineMath math="[a, x]" /> 上の関数
                </p>
                <BlockMath math="h(t) = f(t)\,g(x) - g(t)\,f(x)" />
                <p>
                    を考える。<InlineMath math="h(a) = 0" />、<InlineMath math="h(x) = 0" /> なので、ロルの定理より <InlineMath math="f'(c)\,g(x) = g'(c)\,f(x)" /> となる <InlineMath math="c \in (a, x)" /> がある。
                    また <InlineMath math="g(x) \neq 0" /> である（もし <InlineMath math="g(x) = 0 = g(a)" /> なら、ロルの定理より <InlineMath math="(a, x)" /> 内で <InlineMath math="g'" /> が <InlineMath math="0" /> になり、仮定に反する）。よって
                </p>
                <BlockMath math="\frac{f(x)}{g(x)} = \frac{f'(c)}{g'(c)} \qquad (a < c < x)" />
                <p>
                    である。<InlineMath math="x \to a+" /> のとき、<InlineMath math="a" /> と <InlineMath math="x" /> の間にある <InlineMath math="c" /> も <InlineMath math="a" /> に近づくので、右辺は <InlineMath math="\displaystyle \lim_{x \to a} \frac{f'(x)}{g'(x)}" /> に近づく。
                    <InlineMath math="x \to a-" /> も同様であり、Theorem 1.3-1 より両側の極限についても成り立つ。
                </p>
                <p>
                    <InlineMath math="\infty/\infty" /> 型の場合や <InlineMath math="x \to \pm\infty" /> の場合も、同じ式 <InlineMath math="f(x)/g(x) = f'(c)/g'(c)" /> の考え方（コーシーの平均値の定理）で示せるが、評価が長くなるので、この科目では証明を省略する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明では、分子と分母の変化を同じ点 <InlineMath math="c" /> での傾きの比に置き換えました。実際の計算では、まず不定形であることを確かめてから、分子と分母を別々に微分します。</p>

            <ContentBox type="example" title={<span>Example 2.6-2 （<InlineMath math="0/0" /> 型への適用）</span>}>
                <p>
                    <InlineMath math="\displaystyle\lim_{x \to 0} \frac{e^x - 1}{x}" /> を計算せよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="x \to 0" /> のとき分子 <InlineMath math="e^x - 1 \to 1 - 1 = 0" />、分母 <InlineMath math="x \to 0" /> なので <InlineMath math="0/0" /> 型の不定形。<br />
                    分子と分母をそれぞれ別々に <InlineMath math="x" /> で微分すると：
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li><InlineMath math="(e^x - 1)' = e^x" /></li>
                    <li><InlineMath math="(x)' = 1" /></li>
                </ul>
                <p>
                    ロピタルの定理より：
                </p>
                <BlockMath math="\lim_{x \to 0} \frac{e^x - 1}{x} \stackrel{\mathrm{L'H}}{=} \lim_{x \to 0} \frac{e^x}{1} = e^0 = 1" />
                <p className="mt-2 text-sm">
                    記号 <InlineMath math="\stackrel{\mathrm{L'H}}{=}" /> は、ロピタルの定理を使った等号であることを示す。
                    なお、この極限は <InlineMath math="(e^x)' = e^x" /> を導くときに使った（Lemma 2.1-1）。したがってこの計算は、<InlineMath math="(e^x)' = e^x" /> の証明には使えない（循環論法になる）。ここでは定理の使い方の練習として扱う。
                </p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.6-3 （<InlineMath math="\infty/\infty" /> 型への適用、複数回の使用）</span>}>
                <p>
                    <InlineMath math="\displaystyle\lim_{x \to \infty} \frac{e^x}{x^2}" /> を計算せよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="x \to \infty" /> のとき両者とも <InlineMath math="\infty" /> となるので <InlineMath math="\infty/\infty" /> 型。<br />
                    ロピタルの定理を1回適用：
                </p>
                <BlockMath math="\lim_{x \to \infty} \frac{e^x}{x^2} \stackrel{\mathrm{L'H}}{=} \lim_{x \to \infty} \frac{e^x}{2x}" />
                <p>
                    まだ <InlineMath math="\infty/\infty" /> 型なので、もう1度ロピタルの定理を適用：
                </p>
                <BlockMath math="\lim_{x \to \infty} \frac{e^x}{2x} \stackrel{\mathrm{L'H}}{=} \lim_{x \to \infty} \frac{e^x}{2} = \infty" />
                <p className="mt-2 text-sm text-slate-500">
                    （指数関数 <InlineMath math="e^x" /> は多項式 <InlineMath math="x^2" /> よりも圧倒的に速く発散することがわかる）
                </p>
            </ContentBox>

            <p className="leading-relaxed">2つ目の例では、定理を1回使っても不定形のままだったので、もう一度使いました。使うたびに、まだ不定形であることを確かめる必要があります。また、この結果は、指数関数がどんな多項式よりも速く大きくなる、という事実の最も簡単な場合です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 その他の不定形
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">その他の不定形から商の形への変換</h2>

            <p>
                元の式が商（分数）の形でなくても、変形することでロピタルの定理を使える形にできます。
            </p>

            <ContentBox type="example" title={<span>Example 2.6-4 （<InlineMath math="0 \cdot \infty" /> 型からの変形）</span>}>
                <p>
                    <InlineMath math="\displaystyle\lim_{x \to 0+} x \log x" /> を計算せよ。<br />
                    （<InlineMath math="x \to 0" /> は <InlineMath math="0" /> に、<InlineMath math="\log x \to -\infty" /> なので <InlineMath math="0 \cdot \infty" /> 型）。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="x = \frac{1}{\frac{1}{x}}" /> と無理やり分数の形に変形し、<InlineMath math="\frac{\infty}{\infty}" /> 型にする：
                </p>
                <BlockMath math="\lim_{x \to 0+} x \log x = \lim_{x \to 0+} \frac{\log x}{\frac{1}{x}}" />
                <p>
                    ロピタルの定理を適用：
                </p>
                <BlockMath math="\begin{aligned} \stackrel{\mathrm{L'H}}{=} \lim_{x \to 0+} \frac{\frac{1}{x}}{-\frac{1}{x^2}} &= \lim_{x \to 0+} (-\frac{x^2}{x}) \\ &= \lim_{x \to 0+} (-x) = 0 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">積の形の不定形は、一方の因子の逆数を分母に回すと、商の形になります。どちらを分母に回すかで、計算の難しさが大きく変わります。微分すると簡単になる対数関数は、分子に残すのがよい選び方です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 注意点と限界
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">注意点と適用の限界</h2>

            <p>
                ロピタルの定理は便利ですが、万能ではありませんし、誤用しやすい点もあります。
            </p>

            <ContentBox type="remark" title="ロピタルの定理が適用できない例">
                <ol className="list-decimal pl-5 space-y-3">
                    <li>
                        <strong>不定形でない場合に適用してしまう：</strong><br />
                        <InlineMath math="\displaystyle\lim_{x \to 0} \frac{x+1}{x+2}" /> は <InlineMath math="\frac{1}{2}" /> に収束します。しかしこれを無理にロピタルの定理で解こうとしてそれぞれ微分すると <InlineMath math="\displaystyle\lim_{x \to 0}\frac{1}{1} = 1" /> となり、<strong>誤答</strong>になります。
                    </li>
                    <li>
                        <strong><InlineMath math="\frac{f'}{g'}" /> の極限が存在しない場合：</strong><br />
                        <InlineMath math="\displaystyle\lim_{x \to \infty} \frac{x + \sin x}{x}" /> （<InlineMath math="\infty/\infty" /> 型）。<br />
                        ロピタルの定理を試すと <InlineMath math="\displaystyle\lim_{x \to \infty} \frac{1 + \cos x}{1} = 1 + \cos x" /> となり、<InlineMath math="\cos" /> が振動するため極限が存在しません。定理は「右辺が存在するならば左辺もそれと一致する」なので、この場合は何も主張しません。<br />
                        （正解は：<InlineMath math="\frac{x}{x} + \frac{\sin x}{x} = 1 + 0 = 1" />）
                    </li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">ロピタルの定理は、仮定を確かめてから使えば強力な道具です。この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="0/0" /> 型や <InlineMath math="\infty/\infty" /> 型の<strong>不定形</strong>の極限に<strong>ロピタルの定理</strong>が有効（Theorem 2.6-1）。</li>
                    <li><InlineMath math="\displaystyle\lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}" /> と分子・分母を独立して微分する（<strong>商の微分法則とは違う</strong>ので間違えないこと）。</li>
                    <li>適用前に<strong>必ず不定形かどうかを確認</strong>する。不定形でないものに適用すると誤った結果になる。</li>
                    <li><InlineMath math="0 \cdot \infty" /> 型などは分数に直して不定形に帰着させることで計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
