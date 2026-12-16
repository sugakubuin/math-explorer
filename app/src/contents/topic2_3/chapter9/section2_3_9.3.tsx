import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PropertiesOfRiemannIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、連続関数がリーマン可積分であることが証明されました。ここからは、定積分が持つ基本的で強力な代数的・順序的性質を、積分の定義（上和・下和の極限）に立ち返って厳密に確認していきます。
                これらの性質は、複雑な関数の積分を計算したり、理論的な不等式評価を行ったりする上で、最も基礎となる「積分の定石」です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分の線形性</h2>

            <p>
                「和の積分は積分の和」「定数倍の積分は積分の定数倍」という、微積分を扱う上で最も頻繁に用いられる性質です。有限の足し算 <InlineMath math="\Sigma" /> で成り立つ性質が、無限の足し算 <InlineMath math="\int" /> でもそのまま保存されることを意味します。
            </p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (リーマン積分の線形性)">
                <p>
                    閉区間 <InlineMath math="[a, b]" /> 上で関数 <InlineMath math="f, g" /> がともにリーマン可積分であり、<InlineMath math="c" /> を任意の実数定数とする。
                    このとき、関数 <InlineMath math="f + g" /> および <InlineMath math="cf" /> も <InlineMath math="[a, b]" /> 上でリーマン可積分であり、次が成り立つ。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-2 ml-4">
                    <li><InlineMath math="\displaystyle \int_a^b \{f(x) + g(x)\} dx = \int_a^b f(x) dx + \int_a^b g(x) dx" /></li>
                    <li><InlineMath math="\displaystyle \int_a^b cf(x) dx = c \int_a^b f(x) dx" /></li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f + g" /> について。<InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="U(f, \Delta_1) - L(f, \Delta_1) < \varepsilon/2" />、<InlineMath math="U(g, \Delta_2) - L(g, \Delta_2) < \varepsilon/2" /> をみたす分割 <InlineMath math="\Delta_1, \Delta_2" /> をとり、<InlineMath math="\Delta = \Delta_1 \cup \Delta_2" /> とおく。Proposition 9.1-1 により <InlineMath math="\Delta" /> でも同じ評価が成り立つ。各小区間で、上限・下限の性質から</p>
                <BlockMath math="\inf f + \inf g \le \inf(f + g) \le \sup(f + g) \le \sup f + \sup g" />
                <p className="mt-2">であるから、</p>
                <BlockMath math="\begin{aligned} L(f, \Delta) + L(g, \Delta) &\le L(f + g, \Delta) \\ &\le U(f + g, \Delta) \le U(f, \Delta) + U(g, \Delta) \end{aligned}" />
                <p className="mt-2">となる。よって <InlineMath math="U(f + g, \Delta) - L(f + g, \Delta) < \varepsilon" /> であり、<InlineMath math="f + g" /> は可積分である。さらに <InlineMath math="\int(f + g)" /> と <InlineMath math="\int f + \int g" /> はどちらも閉区間</p>
                <BlockMath math="[L(f, \Delta) + L(g, \Delta),\ U(f, \Delta) + U(g, \Delta)]" />
                <p className="mt-2">に属し、その幅は <InlineMath math="\varepsilon" /> 未満であるから、<InlineMath math="\varepsilon" /> の任意性により両者は等しい。</p>
                <p className="mt-2"><InlineMath math="cf" /> について。<InlineMath math="c \ge 0" /> ならば <InlineMath math="\sup(cf) = c\sup f" />、<InlineMath math="\inf(cf) = c\inf f" /> であるから、<InlineMath math="U(cf, \Delta) = cU(f, \Delta)" />、<InlineMath math="L(cf, \Delta) = cL(f, \Delta)" /> である。<InlineMath math="c < 0" /> ならば <InlineMath math="\sup(cf) = c\inf f" />、<InlineMath math="\inf(cf) = c\sup f" /> であるから、<InlineMath math="U(cf, \Delta) = cL(f, \Delta)" />、<InlineMath math="L(cf, \Delta) = cU(f, \Delta)" /> となる。いずれの場合も <InlineMath math="cf" /> は可積分で、<InlineMath math="\int cf = c\int f" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 9.3-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 9.3-1 (線形性の利用)">
                <p>Example 9.2-2 の結果と線形性により、</p>
                <BlockMath math="\int_0^1(3x + 2x^2)\,dx = 3\cdot\frac{1}{2} + 2\cdot\frac{1}{3} = \frac{13}{6}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分の単調性と区間加法性</h2>

            <p>
                「常により大きい関数の面積はより大きくなる（単調性）」「面積は分割して足し合わせることができる（区間加法性）」という、面積に対する自然な直感も関数の積分として一般化されます。
            </p>

            <ContentBox type="proposition" title="Proposition 9.3-2 (リーマン積分の単調性)">
                <p>
                    閉区間 <InlineMath math="[a, b]" /> 上で関数 <InlineMath math="f, g" /> がともにリーマン可積分であり、すべての <InlineMath math="x \in [a, b]" /> に対して <InlineMath math="f(x) \leq g(x)" /> が成り立つとする。このとき次が成り立つ。
                </p>
                <BlockMath math="\int_a^b f(x) dx \leq \int_a^b g(x) dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \le g" /> とする。任意の分割 <InlineMath math="\Delta" /> について、各小区間で <InlineMath math="\inf f \le \inf g" />、<InlineMath math="\sup f \le \sup g" /> であるから、<InlineMath math="L(f, \Delta) \le L(g, \Delta)" />、<InlineMath math="U(f, \Delta) \le U(g, \Delta)" /> が成り立つ。したがって <InlineMath math="\int f \le U(f, \Delta) \le U(g, \Delta)" /> がすべての分割 <InlineMath math="\Delta" /> で成り立ち、<InlineMath math="\int f" /> は <InlineMath math="\{U(g, \Delta)\}" /> の下界である。よって <InlineMath math="\displaystyle \int f \le \inf_{\Delta}U(g, \Delta) = \int g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 9.3-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 9.3-2 (積分の評価)">
                <p><InlineMath math="0 \le x \le 1" /> で <InlineMath math="0 \le x^ne^{-x} \le x^n" /> であるから、単調性により</p>
                <BlockMath math="0 \le \int_0^1x^ne^{-x}\,dx \le \int_0^1x^n\,dx = \frac{1}{n + 1}" />
                <p className="mt-2">である。特に、<InlineMath math="n \to \infty" /> で <InlineMath math="\displaystyle \int_0^1x^ne^{-x}\,dx \to 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「積分区間の加法性」についての命題を述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 9.3-3 (積分区間の加法性)">
                <p>
                    関数 <InlineMath math="f" /> が閉区間 <InlineMath math="[a, b]" /> でリーマン可積分であり、<InlineMath math="a < c < b" /> とする。
                    このとき、<InlineMath math="f" /> は区間 <InlineMath math="[a, c]" /> および <InlineMath math="[c, b]" /> 上でもリーマン可積分であり、次が成り立つ。
                </p>
                <BlockMath math="\int_a^b f(x) dx = \int_a^c f(x) dx + \int_c^b f(x) dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="U(f, \Delta) - L(f, \Delta) < \varepsilon" /> をみたす <InlineMath math="[a, b]" /> の分割 <InlineMath math="\Delta" /> をとる。<InlineMath math="\Delta" /> に <InlineMath math="c" /> を加えた分割 <InlineMath math="\Delta'" /> でも <InlineMath math="U(f, \Delta') - L(f, \Delta') < \varepsilon" /> である（Proposition 9.1-1）。<InlineMath math="\Delta'" /> を <InlineMath math="c" /> で分けて <InlineMath math="[a, c]" /> の分割 <InlineMath math="\Delta_1" /> と <InlineMath math="[c, b]" /> の分割 <InlineMath math="\Delta_2" /> を得ると、<InlineMath math="U(f, \Delta') = U(f, \Delta_1) + U(f, \Delta_2)" />、<InlineMath math="L(f, \Delta') = L(f, \Delta_1) + L(f, \Delta_2)" /> である。各 <InlineMath math="U(f, \Delta_j) - L(f, \Delta_j)" /> は非負であり、その和が <InlineMath math="\varepsilon" /> 未満であるから、どちらも <InlineMath math="\varepsilon" /> 未満である。よって <InlineMath math="f" /> は <InlineMath math="[a, c]" />、<InlineMath math="[c, b]" /> 上で可積分である。さらに、<InlineMath math="\displaystyle \int_a^cf + \int_c^bf" /> と <InlineMath math="\displaystyle \int_a^bf" /> はいずれも <InlineMath math="[L(f, \Delta'), U(f, \Delta')]" /> に属し、その幅は <InlineMath math="\varepsilon" /> 未満であるから、<InlineMath math="\varepsilon" /> の任意性により両者は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 9.3-3 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 9.3-3 (区分的に定義された関数の積分)">
                <BlockMath math="\begin{aligned} \int_0^2|x - 1|\,dx &= \int_0^1(1 - x)\,dx + \int_1^2(x - 1)\,dx \\ &= \frac{1}{2} + \frac{1}{2} = 1 \end{aligned}" />
            </ContentBox>

            <p>
                ※ これは、<InlineMath math="[a, b]" /> の分割 <InlineMath math="\Delta" /> を考える際に、必ず点 <InlineMath math="c" /> を分点として含むような細分をとることで、ダルブー和が左側半分と右側半分に完全に分断されることから証明されます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分の絶対値不等式（三角不等式の連続化）</h2>

            <p>
                解析学におけるあらゆる（誤差の）評価式や、一様収束での積分順序交換（Theorem 7.3-2）でも用いられた極めて重要な不等式です。「和の絶対値は絶対値の和以下である（<InlineMath math="|x+y| \leq |x| + |y|" />）」という三角不等式を、無限和である積分へと拡張したものです。
            </p>

            <ContentBox type="proposition" title="Proposition 9.3-4 (絶対値・2乗の可積分性と絶対値不等式)">
                <p><InlineMath math="f" /> が <InlineMath math="[a, b]" /> 上でリーマン可積分ならば、<InlineMath math="|f|" /> と <InlineMath math="f^2" /> も可積分であり、</p>
                <BlockMath math="\left|\int_a^bf(x)\,dx\right| \le \int_a^b|f(x)|\,dx" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="U(f, \Delta) - L(f, \Delta) < \varepsilon" /> をみたす分割 <InlineMath math="\Delta" /> をとる。各小区間 <InlineMath math="I_i" /> で <InlineMath math="f" /> の上限と下限の差を <InlineMath math="M_i - m_i" /> と書く。<InlineMath math="x, y \in I_i" /> に対して <InlineMath math="||f(x)| - |f(y)|| \le |f(x) - f(y)| \le M_i - m_i" /> であるから、<InlineMath math="|f|" /> の上限と下限の差も <InlineMath math="M_i - m_i" /> 以下であり、</p>
                <BlockMath math="U(|f|, \Delta) - L(|f|, \Delta) \le U(f, \Delta) - L(f, \Delta) < \varepsilon" />
                <p className="mt-2">となる。よって <InlineMath math="|f|" /> は可積分である。また、<InlineMath math="|f| \le K" /> とすると</p>
                <BlockMath math="\begin{aligned} |f(x)^2 - f(y)^2| &= |f(x) + f(y)||f(x) - f(y)| \\ &\le 2K(M_i - m_i) \end{aligned}" />
                <p className="mt-2">であるから、<InlineMath math="U(f^2, \Delta) - L(f^2, \Delta) \le 2K\varepsilon" /> となり、<InlineMath math="f^2" /> も可積分である。</p>
                <p className="mt-2">不等式については、<InlineMath math="-|f| \le f \le |f|" /> に単調性（Proposition 9.3-2）と線形性（Proposition 9.3-1）を適用すると <InlineMath math="-\int|f| \le \int f \le \int|f|" /> となり、<InlineMath math="\left|\int f\right| \le \int|f|" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 9.3-4 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 9.3-4 (絶対値不等式の確認)">
                <BlockMath math="\left|\int_0^{2\pi}\sin x\,dx\right| = 0" />
                <p>であり、<InlineMath math="\displaystyle \int_0^{2\pi}|\sin x|\,dx = 4" /> であるから、<InlineMath math="0 \le 4" /> で不等式が成り立つ（等号は成り立たない）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                続いて、命題「可積分関数の積」に進みます。
            </p>

            <ContentBox type="proposition" title="Proposition 9.3-5 (可積分関数の積)">
                <p><InlineMath math="f, g" /> が <InlineMath math="[a, b]" /> 上で可積分ならば、積 <InlineMath math="fg" /> も可積分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="fg = \dfrac{1}{4}\{(f + g)^2 - (f - g)^2\}" /> である。<InlineMath math="f \pm g" /> は線形性により可積分であり、Proposition 9.3-4 により <InlineMath math="(f \pm g)^2" /> も可積分である。再び線形性により、<InlineMath math="fg" /> は可積分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                続いて、次の定理を示します。
            </p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (積分の平均値の定理)">
                <p><InlineMath math="f" /> が <InlineMath math="[a, b]" /> 上で連続ならば、<InlineMath math="\displaystyle \int_a^bf(x)\,dx = f(c)(b - a)" /> となる <InlineMath math="c \in [a, b]" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最大値・最小値定理により、<InlineMath math="f" /> は最小値 <InlineMath math="m" /> と最大値 <InlineMath math="M" /> をとる。<InlineMath math="m \le f \le M" /> であるから、単調性により <InlineMath math="\displaystyle m(b - a) \le \int_a^bf \le M(b - a)" /> であり、<InlineMath math="\displaystyle \mu = \dfrac{1}{b - a}\int_a^bf" /> は <InlineMath math="m \le \mu \le M" /> をみたす。中間値の定理により、<InlineMath math="f(c) = \mu" /> となる <InlineMath math="c \in [a, b]" /> が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 9.3-1 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 9.3-5 (平均値の定理の適用)">
                <p><InlineMath math="\displaystyle \int_0^1x^2\,dx = \dfrac{1}{3}" /> であるから、<InlineMath math="c^2 = \dfrac{1}{3}" /> となる <InlineMath math="c = \dfrac{1}{\sqrt{3}} \in [0, 1]" /> が存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「積の積分に関する注意」について補足しておきます。
            </p>

            <ContentBox type="remark" title="積の積分に関する注意">
                <p>積分は和と定数倍に関して線形ですが、積については一般に <InlineMath math="\displaystyle \int_a^bfg \ne \int_a^bf\int_a^bg" /> です。たとえば <InlineMath math="f = g = 1" />、<InlineMath math="[a, b] = [0, 2]" /> のとき、左辺は <InlineMath math="2" />、右辺は <InlineMath math="4" /> になります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「リーマン積分の基本性質」について見てきました。最後に、要点をまとめておきます。次の §9.4 では「微分積分学の基本定理の証明」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リーマン積分は<strong>線形性</strong>（和と定数倍の保存）および<strong>単調性</strong>（関数の大小関係の保存）を満たす。</li>
                    <li>積分区間は中の任意の点で<strong>加法的に分割</strong>できる。</li>
                    <li>積分の絶対値は、絶対値の積分の値を超えることはない（<strong>絶対値不等式</strong>）。これらはすべて上和・下和の性質として厳密に裏付けられる。</li>
                    <li>可積分関数の絶対値・2乗・積も可積分であり、連続関数の積分は平均値の定理を満たす (Proposition 9.3-4、Proposition 9.3-5、Theorem 9.3-1)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
