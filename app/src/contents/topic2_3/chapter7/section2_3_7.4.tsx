import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PreservationOfDifferentiability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節では「一様収束によって連続性と積分が保存される（順序交換できる）」ことを見ました。
                それでは、もう一つの重要な操作である「微分」の場合はどうなるのでしょうか。「一様収束すれば、微分と極限も交換できる（極限関数も微分可能で、極限の微分＝微分の極限となる）」と期待したくなります。
                しかし驚くべきことに、<strong>微分という操作は非常にデリケートであり、単なる「<InlineMath math="f_n" /> の一様収束」だけでは極限と微分の順序は交換できません。</strong>
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一様収束しても微分の交換が失敗する例</h2>

            <p>
                「関数自身が波打たずにすっぽりと収束する帯の中に収まっている」としても、その帯の中で「ものすごく細かく激しく振動している（ギザギザしている）」場合、関数の値自体は微小でも、傾き（微分）は極端に大きくなってしまう可能性があります。
            </p>

            <ContentBox type="example" title="Example 7.4-1 (一様収束するが微分が破綻する例)">
                <p>
                    実数全体で定義された関数列 <InlineMath math="f_n(x) = \frac{\sin(nx)}{\sqrt{n}}" /> （<InlineMath math="n = 1, 2, \dots" />）を考える。
                </p>
                <div className="mt-4 font-semibold">関数の収束（一様収束）:</div>
                <p className="mt-2">
                    <InlineMath math="|\sin(nx)| \leq 1" /> であるから、すべての <InlineMath math="x \in \mathbb{R}" /> に対して
                    <BlockMath math="|f_n(x) - 0| = \left|\frac{\sin(nx)}{\sqrt{n}}\right| \leq \frac{1}{\sqrt{n}}" />
                    が成り立つ。右辺は <InlineMath math="x" /> に依存せず <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束するため、<InlineMath math="f_n(x)" /> は極限関数 <InlineMath math="f(x) = 0" /> に<strong>一様収束</strong>する。
                    （すなわち、グラフ全体が <InlineMath math="\pm 1/\sqrt{n}" /> という極細の帯の中にすっぽり入る。）
                </p>
                <div className="mt-4 font-semibold">微分の極限と矛盾:</div>
                <p className="mt-2">
                    ここで、<InlineMath math="f_n" /> を微分して中心 <InlineMath math="x=0" /> での傾きを調べる。
                    <BlockMath math="f'_n(x) = \frac{n \cos(nx)}{\sqrt{n}} = \sqrt{n} \cos(nx)" />
                    したがって、原点での微分係数は <InlineMath math="f'_n(0) = \sqrt{n}" /> となる。<br />
                    <InlineMath math="n \to \infty" /> とすると、この値は <InlineMath math="\infty" /> に発散し、いかなる有限値にも収束しない。
                </p>
                <p className="mt-2 font-semibold text-red-500">
                    一方で、極限関数 <InlineMath math="f(x) = 0" /> の微分は等しく <InlineMath math="f'(0) = 0" /> であるため、<InlineMath math="\displaystyle \lim_{n\to\infty} f'_n(0) \neq f'(0)" /> と破綻していることがわかる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                </div>
            </ContentBox>

            <p>
                この例から分かる通り、微分と極限の交換を保証するためには、「元の関数 <InlineMath math="f_n" /> が一様収束する」ことよりもさらに強い条件、すなわち<strong>「導関数列 <InlineMath math="f'_n" /> そのものが一様収束する（ギザギザが暴れない）」</strong>という条件が必要不可欠です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分と極限の順序交換定理</h2>

            <p>
                前述の反省を踏まえ、微分積分学の基本定理を利用して積分（前節ですでに一様収束による交換が証明されている）を経由して微分の交換を正当化するという、極めて巧妙な定理が以下に示されます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (一様収束と微分の交換)">
                <p>
                    有界閉区間 <InlineMath math="[a, b]" /> 上の微分可能な関数列 <InlineMath math="\{f_n\}" /> があり、次の2つの条件が満たされているとする。
                </p>
                <ol className="list-decimal list-inside space-y-1 mt-2">
                    <li><InlineMath math="f_n(x_0)" /> がある1点 <InlineMath math="x_0 \in [a, b]" /> において（極限値を持つように）収束する。</li>
                    <li><strong>導関数列 <InlineMath math="\{f'_n\}" /> が、ある関数 <InlineMath math="g" /> に <InlineMath math="[a, b]" /> 上で一様収束する。</strong>（さらに <InlineMath math="f'_n" /> が連続であると仮定する。）</li>
                </ol>
                <p className="mt-4">
                    このとき、元の関数列 <InlineMath math="f_n" /> はある関数 <InlineMath math="f" /> に<strong>一様収束</strong>し、その極限関数 <InlineMath math="f" /> は微分可能であって、次が成り立つ。
                </p>
                <BlockMath math="\begin{aligned} &f'(x) = g(x) \\ &\left(すなわち \left( \lim_{n \to \infty} f_n(x) \right)' = \lim_{n \to \infty} f'_n(x) \right) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>段階1（<InlineMath math="f_n" /> の一様収束）</b>：<InlineMath math="\varepsilon > 0" /> とする。仮定より <InlineMath math="N" /> が存在し、<InlineMath math="m, n \ge N" /> ならば <InlineMath math="|f_n(x_0) - f_m(x_0)| < \varepsilon/2" /> かつ、すべての <InlineMath math="t \in [a, b]" /> で</p>
                <BlockMath math="|f_n'(t) - f_m'(t)| < \dfrac{\varepsilon}{2(b - a)}" />
                <p className="mt-2"><InlineMath math="f_n - f_m" /> に平均値定理を適用すると、<InlineMath math="x, t \in [a, b]" /> について</p>
                <BlockMath math="\begin{aligned} |(f_n - f_m)(x) - (f_n - f_m)(t)| &\le \frac{\varepsilon}{2(b - a)}|x - t| \\ &\le \frac{\varepsilon}{2} \qquad (\ast) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="t = x_0" /> とおいて <InlineMath math="|f_n(x_0) - f_m(x_0)| < \varepsilon/2" /> と合わせると、すべての <InlineMath math="x" /> で <InlineMath math="|f_n(x) - f_m(x)| < \varepsilon" /> を得る。したがって <InlineMath math="\{f_n\}" /> は一様コーシー列であり、Theorem 7.2-1 により、ある関数 <InlineMath math="f" /> に一様収束する。</p>
                <p className="mt-2"><b>段階2（極限関数の微分可能性）</b>：点 <InlineMath math="x \in [a, b]" /> を固定し、<InlineMath math="t \neq x" /> に対して <InlineMath math="\varphi_n(t) = \dfrac{f_n(t) - f_n(x)}{t - x}" />、<InlineMath math="\varphi(t) = \dfrac{f(t) - f(x)}{t - x}" /> とおく。<InlineMath math="t \to x" /> のとき <InlineMath math="\varphi_n(t) \to f_n'(x)" /> であり、<InlineMath math="n \to \infty" /> のとき <InlineMath math="\varphi_n(t) \to \varphi(t)" /> である。<InlineMath math="(\ast)" /> を <InlineMath math="|t - x|" /> で割ると、<InlineMath math="m, n \ge N" /> のとき</p>
                <BlockMath math="|\varphi_n(t) - \varphi_m(t)| \le \dfrac{\varepsilon}{2(b - a)}" />
                <p className="mt-2">であり、<InlineMath math="m \to \infty" /> として</p>
                <BlockMath math="|\varphi_n(t) - \varphi(t)| \le \dfrac{\varepsilon}{2(b - a)}" />
                <p className="mt-2">（<InlineMath math="n \ge N" />、すべての <InlineMath math="t \ne x" />）を得る。</p>
                <p className="mt-2"><InlineMath math="\varepsilon' > 0" /> に対して、上の評価が右辺 <InlineMath math="\varepsilon'/3" /> で成り立つように（段階1の <InlineMath math="\varepsilon" /> を小さくとって）<InlineMath math="n" /> をとり、さらに <InlineMath math="|f_n'(x) - g(x)| < \varepsilon'/3" /> となるようにする（<InlineMath math="f_n' \to g" /> による）。この <InlineMath math="n" /> を固定し、<InlineMath math="f_n" /> が <InlineMath math="x" /> で微分可能であることから、<InlineMath math="0 < |t - x| < \delta" /> ならば <InlineMath math="|\varphi_n(t) - f_n'(x)| < \varepsilon'/3" /> となる <InlineMath math="\delta > 0" /> をとる。このとき <InlineMath math="0 < |t - x| < \delta" /> ならば</p>
                <BlockMath math="\begin{aligned} |\varphi(t) - g(x)| &\le |\varphi(t) - \varphi_n(t)| \\ &\quad + |\varphi_n(t) - f_n'(x)| + |f_n'(x) - g(x)| < \varepsilon' \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="\displaystyle f'(x) = \lim_{t \to x}\varphi(t) = g(x)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 7.4-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.4-2 (項別微分の例)">
                <BlockMath math="f_n(x) = \sum_{k=1}^{n}\frac{\sin(kx)}{k^3}" />
                <p>の導関数は</p>
                <BlockMath math="f_n'(x) = \sum_{k=1}^{n}\frac{\cos(kx)}{k^2}" />
                <p className="mt-2"><InlineMath math="m > n" /> のとき</p>
                <BlockMath math="|f_m'(x) - f_n'(x)| \le \sum_{k=n+1}^{\infty}\frac{1}{k^2} \le \frac{1}{n}" />
                <p className="mt-2">であるから、<InlineMath math="f_n'" /> は <InlineMath math="\mathbb{R}" /> 上で一様コーシー列であり、一様収束する。また <InlineMath math="f_n(0) = 0" /> は収束する。各有界閉区間 <InlineMath math="[-M, M]" /> に Theorem 7.4-1 を適用すると、極限関数</p>
                <BlockMath math="f(x) = \sum_{k=1}^{\infty}\frac{\sin(kx)}{k^3}" />
                <p className="mt-2">は <InlineMath math="\mathbb{R}" /> 上で微分可能であり、項別に微分できて</p>
                <BlockMath math="f'(x) = \sum_{k=1}^{\infty}\frac{\cos(kx)}{k^2}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-3 (極限関数が微分可能でない例)">
                <p><InlineMath math="f_n(x) = \sqrt{x^2 + 1/n}" /> は <InlineMath math="|x|" /> に一様収束する（Example 7.3-3）。<InlineMath math="f_n" /> は微分可能で <InlineMath math="f_n'(x) = \dfrac{x}{\sqrt{x^2 + 1/n}}" /> であるが、各点で <InlineMath math="f_n'(x) \to \mathrm{sgn}(x)" />（<InlineMath math="x \neq 0" />）、<InlineMath math="f_n'(0) = 0" /> となる。極限 <InlineMath math="\mathrm{sgn}(x)" /> は <InlineMath math="x = 0" /> で不連続であるから、連続関数 <InlineMath math="f_n'" /> の収束は一様でない（Theorem 7.3-1）。実際、極限関数 <InlineMath math="|x|" /> は <InlineMath math="x = 0" /> で微分可能でない。</p>
            </ContentBox>

            <p>
                一様収束という概念の登場により、極限・連続・積分・微分の相互関係（ルール）が完璧に整備されました。
                これら実解析の精緻な道具立てを総動員して、次章 Chapter 8 では関数を極限まで分解する「関数項級数（特にべき級数）」と、任意の連続関数を多項式で近似するワイエルシュトラスの近似定理という、解析学の集大成へと挑みます。
            </p>


            <ContentBox type="remark" title="微分と一様収束の関係">
                <p>微分と極限の交換では、<InlineMath math="f_n" /> の収束ではなく、<b><InlineMath math="f_n'" /> の一様収束</b>が本質的な条件になります。この考え方は、関数項級数の項別微分（§8.3）で用いられます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「一様収束と微分の交換」を学びました。大切な点を次に整理します。続く §7.5 では「アスコリ＝アルツェラの定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>関数列が一様収束したとしても、それだけでは「微分の極限」と「極限の微分」は一致しない（反例が存在する）。</li>
                    <li>微分と極限を交換するためには、「<strong>導関数列が</strong>一様収束する」という強力な条件が必要である。</li>
                    <li>その証明には、微分積分学の基本定理を通じて「微分の問題を積分の問題にすり替え」、前節での一様収束と積分の交換定理を利用するという美しい論法が用いられる。</li>
                    <li><InlineMath math="f_n'" /> が一様収束し、一点で <InlineMath math="f_n" /> が収束すれば、<InlineMath math="f_n" /> は一様収束し、極限関数は微分可能で導関数は <InlineMath math="f_n'" /> の極限になる (Theorem 7.4-1)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
