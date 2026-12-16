import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FundamentalTheoremOfCalculus() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ここまで「微分論」（接線の傾き）と「積分論」（極限としての面積）は、それぞれ極限とダルブー和という全く別の定義体系のもとで独立して構築されてきました。
                微積分学（Calculus）という学問の最大の劇的な結末こそが、これら2つの全く異なる操作が「互いに逆の操作である」ということを明らかにする<strong>微分積分学の基本定理</strong>です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微積分の第1基本定理（積分の微分）</h2>

            <p>
                まずは、「関数を面積（積分）に変えてから、もう一度微分をすると、元の関数に戻る」という定理です。これは「積分によって構成された関数（面積関数）」が滑らかに微分可能であることを保証します。
            </p>

            <ContentBox type="theorem" title="Theorem 9.4-1 (微積分の第1基本定理)">
                <p>
                    閉区間 <InlineMath math="[a, b]" /> 上の<strong>連続</strong>関数 <InlineMath math="f(x)" /> に対し、上限を変数 <InlineMath math="x" /> とした定積分で定義される新しい関数 <InlineMath math="F(x)" /> （面積関数）を
                </p>
                <BlockMath math="F(x) = \int_a^x f(t) dt \quad (x \in [a, b])" />
                <p>
                    とする（<InlineMath math="f" /> は連続なのでTheorem 9.2-2より可積分であり、この関数は常に意味を持つ）。
                </p>
                <p className="mt-4">
                    このとき、関数 <InlineMath math="F(x)" /> は開区間 <InlineMath math="(a, b)" /> 上で微分可能であり、その導関数は <InlineMath math="f(x)" /> に等しい。すなわち、
                </p>
                <BlockMath math="\frac{d}{dx} F(x) = \frac{d}{dx} \left( \int_a^x f(t) dt \right) = f(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    導関数の定義そのものに従って限界を計算する。微小な増分 <InlineMath math="h > 0" /> を考え、<InlineMath math="F" /> の差分をとると、積分の区間加法性（Proposition 9.3-3）により
                </p>
                <BlockMath math="\begin{aligned} F(x+h) - F(x) &= \int_a^{x+h} f(t) dt - \int_a^x f(t) dt \\ &= \int_x^{x+h} f(t) dt \end{aligned}" />
                <p>
                    となる（<InlineMath math="h < 0" /> の場合も積分の向きの定義により全く同様の式になる）。<br />
                    よって、微分の定義式は
                </p>
                <BlockMath math="\frac{F(x+h) - F(x)}{h} = \frac{1}{h} \int_x^{x+h} f(t) dt" />
                <p>
                    と書ける。
                </p>
                <p className="mt-4">
                    ここで <InlineMath math="f" /> が点 <InlineMath math="x" /> で<strong>連続</strong>であるという性質を用いる。
                    連続性の定義により、<InlineMath math="h \to 0" /> となる極限を考える範囲では、積分区間 <InlineMath math="t \in [x, x+h]" /> 内における関数値 <InlineMath math="f(t)" /> は、<InlineMath math="f(x)" /> の値からほとんど変動しない。
                </p>
                <p className="mt-4">
                    定数関数 <InlineMath math="g(t) = f(x)" /> の定積分が <InlineMath math="\displaystyle \int_x^{x+h} f(x) dt = h f(x)" /> であることを活用するため、差をとって絶対値評価（Proposition 9.3-4）を行う。
                </p>
                <BlockMath math="\begin{aligned} &\left| \frac{1}{h} \int_x^{x+h} f(t) dt - f(x) \right| \\ &\quad = \left| \frac{1}{h} \int_x^{x+h} f(t) dt - \frac{1}{h} \int_x^{x+h} f(x) dt \right| \\ &\quad = \frac{1}{|h|} \left| \int_x^{x+h} \{f(t) - f(x)\} dt \right| \\ &\quad \leq \frac{1}{|h|} \left| \int_x^{x+h} |f(t) - f(x)| dt \right| \end{aligned}" />
                <p className="mt-4">
                    <InlineMath math="f" /> は <InlineMath math="x" /> において連続なので、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="|t - x| \leq |h| < \delta" /> のとき、常に <InlineMath math="|f(t) - f(x)| < \varepsilon" /> とできる。これを用いると上の積分は
                </p>
                <BlockMath math="\begin{aligned} \frac{1}{|h|} \left| \int_x^{x+h} |f(t) - f(x)| dt \right| &< \frac{1}{|h|} \left| \int_x^{x+h} \varepsilon dt \right| \\ &= \frac{1}{|h|} \cdot \varepsilon |h| = \varepsilon \end{aligned}" />
                <p>
                    と評価される。
                </p>
                <p className="mt-4">
                    これはまさに <InlineMath math="h \to 0" /> の極限で差分商が <InlineMath math="f(x)" /> に収束することの（<InlineMath math="\varepsilon-\delta" />式を用いた）証明であり、
                </p>
                <BlockMath math="\lim_{h \to 0} \frac{F(x+h) - F(x)}{h} = f(x)" />
                <p>
                    が成立し、定理が証明された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 9.4-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 9.4-1 (合成関数の積分の微分)">
                <p><InlineMath math="\displaystyle F(x) = \int_0^{x^2}\sin(t^2)\,dt" /> は、<InlineMath math="\displaystyle G(u) = \int_0^u\sin(t^2)\,dt" /> と <InlineMath math="u = x^2" /> の合成 <InlineMath math="F(x) = G(x^2)" /> である。第1基本定理により <InlineMath math="G'(u) = \sin(u^2)" /> であるから、連鎖律により <InlineMath math="F'(x) = G'(x^2)\cdot 2x = 2x\sin(x^4)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-2 (連続でない被積分関数)">
                <p><InlineMath math="f(x) = \mathrm{sgn}(x)" /> は <InlineMath math="x = 0" /> で連続でない。</p>
                <BlockMath math="F(x) = \int_0^x\mathrm{sgn}(t)\,dt = |x|" />
                <p className="mt-2">は、<InlineMath math="x = 0" /> で微分可能でない。このように、第1基本定理では <InlineMath math="f" /> が連続であることが本質的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微積分の第2基本定理（積分の計算）</h2>

            <p>
                第1基本定理が「微分」の定理であったのに対し、こちらは「定積分をいかにして計算するか」という実用上極めて重要な側面を担っています。「面積を求めたければ、微分するとその関数になるもの（原始関数）を見つけて引き算すればよい」という驚異の事実です。
            </p>

            <ContentBox type="theorem" title="Theorem 9.4-2 (微積分の第2基本定理)">
                <p>関数 <InlineMath math="f" /> が <InlineMath math="[a, b]" /> 上でリーマン可積分であり、<InlineMath math="G" /> が <InlineMath math="[a, b]" /> 上で連続、<InlineMath math="(a, b)" /> 上で <InlineMath math="G' = f" /> をみたすならば、</p>
                <BlockMath math="\int_a^bf(x)\,dx = G(b) - G(a)" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="U(f, \Delta) - L(f, \Delta) < \varepsilon" /> をみたす分割 <InlineMath math="\Delta = \{x_0, \dots, x_n\}" /> をとる。各小区間 <InlineMath math="[x_{i-1}, x_i]" /> に平均値定理を適用すると、<InlineMath math="G(x_i) - G(x_{i-1}) = f(c_i)\Delta x_i" /> となる <InlineMath math="c_i \in (x_{i-1}, x_i)" /> が存在する。これらを足し合わせると、</p>
                <BlockMath math="G(b) - G(a) = \sum_{i=1}^{n}f(c_i)\Delta x_i" />
                <p className="mt-2">であり、右辺は <InlineMath math="L(f, \Delta)" /> 以上 <InlineMath math="U(f, \Delta)" /> 以下である。積分 <InlineMath math="\displaystyle \int_a^bf" /> も同じ範囲にあるので、</p>
                <BlockMath math="\left|G(b) - G(a) - \int_a^bf\right| \le U(f, \Delta) - L(f, \Delta) < \varepsilon" />
                <p className="mt-2"><InlineMath math="\varepsilon" /> は任意であるから、<InlineMath math="\displaystyle \int_a^bf = G(b) - G(a)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 9.4-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 9.4-3 (定積分の計算)">
                <p><InlineMath math="G(x) = \dfrac{x^{n+1}}{n + 1}" /> は <InlineMath math="G'(x) = x^n" /> をみたすので、<InlineMath math="\displaystyle \int_0^1x^n\,dx = \dfrac{1}{n + 1}" /> である。また <InlineMath math="G(x) = -\cos x" /> は <InlineMath math="G'(x) = \sin x" /> をみたすので、</p>
                <BlockMath math="\int_0^{\pi}\sin x\,dx = -\cos\pi + \cos 0 = 2" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-4 (導関数が可積分でない例)">
                <p><InlineMath math="F(x) = x^2\sin(1/x^2)" /> (<InlineMath math="x \neq 0" />)、<InlineMath math="F(0) = 0" /> は、<InlineMath math="x \neq 0" /> で <InlineMath math="F'(x) = 2x\sin(1/x^2) - \dfrac{2}{x}\cos(1/x^2)" /> であり、<InlineMath math="x = 0" /> では <InlineMath math="\dfrac{F(h) - F(0)}{h} = h\sin(1/h^2) \to 0" /> より <InlineMath math="F'(0) = 0" /> である。したがって <InlineMath math="F" /> は <InlineMath math="\mathbb{R}" /> 上で微分可能であるが、<InlineMath math="F'" /> は <InlineMath math="0" /> の近くで有界でない（<InlineMath math="x_n = 1/\sqrt{2n\pi}" /> で <InlineMath math="F'(x_n) = -2\sqrt{2n\pi} \to -\infty" />）ので、リーマン積分できない。第2基本定理では、<InlineMath math="f" /> が可積分であるという仮定が必要である。</p>
            </ContentBox>

            <p>
                このたった一つの定理により、人類は「無限に分割して極限をとる」という膨大な計算を行わずとも、単に逆微分のルールを知っているだけで、複雑な図形の面積や体積を一瞬で算出する力を手に入れました。
                ここまでのChapterで構築された「上限・極限・連続・微分・ダルブー和」という実解析のすべての成果が、この「基本定理」という一本の美しい線に収束し、結実したのです。
            </p>


            <ContentBox type="remark" title="導関数に対する基本定理とルベーグ積分">
                <p>導関数が有界でない場合も含めて、微分積分学の基本定理を完全に扱うには、ルベーグ積分の理論が必要です。この点は測度論で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「微分積分学の基本定理の証明」の内容を、次にまとめます。次の第10章では「広義積分」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>第1基本定理</strong>：連続関数の「定積分の上限変数関数」は微分可能であり、元の関数に戻る。<br />これは関数の連続性と積分の絶対値評価 <InlineMath math="\varepsilon-\delta" /> を用いて証明される。</li>
                    <li><strong>第2基本定理</strong>：定積分は、任意の原始関数の両端での差によって完全に計算される。<br />これは第1基本定理とラグランジュの平均値定理（導関数が等しい関数は定数差）による系である。</li>
                    <li>第2基本定理は、可積分な <InlineMath math="f" /> の原始関数 <InlineMath math="G" /> の差 <InlineMath math="G(b) - G(a)" /> として定積分を計算できることを保証する (Theorem 9.4-2)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
