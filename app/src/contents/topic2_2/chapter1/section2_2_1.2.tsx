import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LimitUniquenessAndRules() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節では極限の <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 定義を導入しました。
                本節では、この厳密な定義に基づいて、極限値が（もし存在すれば）ただ一つであること、そして極限に関する代数的な計算規則を証明します。
                これらはすべて、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法の実践的な練習となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の一意性</h2>

            <ContentBox type="theorem" title="Theorem 1.2-1 (極限値の一意性)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="f" /> の <InlineMath math="x \to a" /> における極限が存在するならば、その極限値はただ一つである。
                    すなわち、<InlineMath math="\displaystyle \lim_{x \to a} f(x) = L_1" /> かつ <InlineMath math="\displaystyle \lim_{x \to a} f(x) = L_2" /> ならば <InlineMath math="L_1 = L_2" /> である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    <InlineMath math="\displaystyle \lim_{x \to a} f(x) = L_1" /> かつ <InlineMath math="\displaystyle \lim_{x \to a} f(x) = L_2" /> と仮定する。
                    <InlineMath math="L_1 \neq L_2" /> と仮定して矛盾を導く。
                </p>
                <p className="leading-relaxed mt-2">
                    <InlineMath math="\varepsilon = \frac{|L_1 - L_2|}{2} > 0" /> とおく。
                    極限の定義より、ある <InlineMath math="\delta_1 > 0" /> が存在して、
                </p>
                <BlockMath math="0 < |x - a| < \delta_1 \implies |f(x) - L_1| < \varepsilon" />
                <p className="leading-relaxed">
                    同様に、ある <InlineMath math="\delta_2 > 0" /> が存在して、
                </p>
                <BlockMath math="0 < |x - a| < \delta_2 \implies |f(x) - L_2| < \varepsilon" />
                <p className="leading-relaxed">
                    <InlineMath math="\delta = \min(\delta_1, \delta_2)" /> とおくと、<InlineMath math="0 < |x - a| < \delta" /> なる <InlineMath math="x" /> に対して三角不等式より、
                </p>
                <BlockMath math="\begin{aligned} |L_1 - L_2| &= |L_1 - f(x) + f(x) - L_2| \\ &\leq |f(x) - L_1| + |f(x) - L_2| \\ &< \varepsilon + \varepsilon = 2\varepsilon = |L_1 - L_2| \end{aligned}" />
                <p className="leading-relaxed">
                    これは <InlineMath math="|L_1 - L_2| < |L_1 - L_2|" /> となり矛盾である。よって <InlineMath math="L_1 = L_2" /> でなければならない。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一意性の定理は、「極限値」という言葉が矛盾なく定まることの保証でした。実際の計算でこの性質がどのように働くか、簡単な例で確認します。
            </p>

            <ContentBox type="example" title="Example 1.2-1 (一意性の使い方)">
                <p><InlineMath math="f(x) = \dfrac{x^2 - 1}{x - 1}" /> <InlineMath math="(x \neq 1)" /> について、<InlineMath math="x \neq 1" /> では <InlineMath math="f(x) = x + 1" /> であるから <InlineMath math="\displaystyle \lim_{x \to 1} f(x) = 2" /> である。Theorem 1.2-1 より、極限値は <InlineMath math="2" /> ただ一つであり、たとえば <InlineMath math="3" /> に収束することはない。実際、<InlineMath math="\varepsilon = \tfrac{1}{2}" /> に対してどんな <InlineMath math="\delta > 0" /> をとっても、<InlineMath math="1" /> に近い <InlineMath math="x" /> では <InlineMath math="|f(x) - 3| \geq 1 > \tfrac{1}{2}" /> となる。</p>
            </ContentBox>

            <p>
                極限の一意性は、「極限値」という概念が well-defined（矛盾なく定まる）であることを保証する根本的な定理です。
                次に、極限の計算を実際に行うための基本的な道具——四則演算の極限定理——を証明します。
                これらの証明はすべて <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法の実践的な練習となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の代数的性質</h2>

            <ContentBox type="theorem" title={<span>Theorem 1.2-2 (極限の四則演算：<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> を用いた証明)</span>}>
                <p className="leading-relaxed">
                    <InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" />、<InlineMath math="\displaystyle \lim_{x \to a} g(x) = M" /> が成り立つとき、次が成り立つ。
                </p>
                <ol className="list-decimal pl-6 space-y-1 mt-2">
                    <li><InlineMath math="\displaystyle \lim_{x \to a} \bigl(f(x) + g(x)\bigr) = L + M" />（和の極限）</li>
                    <li><InlineMath math="\displaystyle \lim_{x \to a} \bigl(c \cdot f(x)\bigr) = cL" />（<InlineMath math="c" /> は定数。スカラー倍の極限）</li>
                    <li><InlineMath math="\displaystyle \lim_{x \to a} \bigl(f(x) \cdot g(x)\bigr) = LM" />（積の極限）</li>
                    <li><InlineMath math="M \neq 0" /> のとき、<InlineMath math="\displaystyle \lim_{x \to a} \frac{f(x)}{g(x)} = \frac{L}{M}" />（商の極限）</li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="\varepsilon > 0" /> が与えられたとする。</p>
                <p className="mt-2">(1) 和の極限。<InlineMath math="\lim f = L" /> より、ある <InlineMath math="\delta_1 > 0" /> が存在して <InlineMath math="0 < |x - a| < \delta_1" /> ならば <InlineMath math="|f(x) - L| < \dfrac{\varepsilon}{2}" /> となる。同様に <InlineMath math="\lim g = M" /> より、ある <InlineMath math="\delta_2 > 0" /> が存在して <InlineMath math="0 < |x - a| < \delta_2" /> ならば <InlineMath math="|g(x) - M| < \dfrac{\varepsilon}{2}" /> となる。<InlineMath math="\delta = \min(\delta_1, \delta_2)" /> とおくと、<InlineMath math="0 < |x - a| < \delta" /> のとき</p>
                <BlockMath math="\begin{aligned} |(f(x) + g(x)) - (L + M)| &\leq |f(x) - L| \\ &\quad + |g(x) - M| \\ &< \dfrac{\varepsilon}{2} + \dfrac{\varepsilon}{2} = \varepsilon \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) スカラー倍の極限。<InlineMath math="c = 0" /> なら自明である。<InlineMath math="c \neq 0" /> のとき、<InlineMath math="\lim f = L" /> より <InlineMath math="\dfrac{\varepsilon}{|c|}" /> に対する <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="0 < |x - a| < \delta" /> ならば <InlineMath math="|cf(x) - cL| = |c||f(x) - L| < \varepsilon" /> となる。</p>
                <p className="mt-2">(3) 積の極限。<InlineMath math="\lim g = M" /> より、<InlineMath math="\varepsilon = 1" /> に対するある <InlineMath math="\delta_0 > 0" /> が存在して、<InlineMath math="0 < |x - a| < \delta_0" /> ならば <InlineMath math="|g(x) - M| < 1" />、したがって <InlineMath math="|g(x)| < |M| + 1 =: K" /> となる。また</p>
                <BlockMath math="\begin{aligned} |f(x)g(x) - LM| &\leq |g(x)||f(x) - L| \\ &\quad + |L||g(x) - M| \end{aligned}" />
                <p className="mt-2">と評価できる。<InlineMath math="\delta_1, \delta_2 > 0" /> を、<InlineMath math="0 < |x - a| < \delta_1" /> ならば <InlineMath math="|f(x) - L| < \dfrac{\varepsilon}{2K}" />、<InlineMath math="0 < |x - a| < \delta_2" /> ならば <InlineMath math="|g(x) - M| < \dfrac{\varepsilon}{2(|L| + 1)}" /> をみたすようにとり、<InlineMath math="\delta = \min(\delta_0, \delta_1, \delta_2)" /> とおく。<InlineMath math="0 < |x - a| < \delta" /> のとき</p>
                <BlockMath math="\begin{aligned} |f(x)g(x) - LM| &< K \cdot \dfrac{\varepsilon}{2K} + |L| \cdot \dfrac{\varepsilon}{2(|L| + 1)} \\ &< \dfrac{\varepsilon}{2} + \dfrac{\varepsilon}{2} = \varepsilon \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(4) 商の極限。まず <InlineMath math="\lim \dfrac{1}{g} = \dfrac{1}{M}" /> を示す。<InlineMath math="M \neq 0" /> であるから、<InlineMath math="\varepsilon = \dfrac{|M|}{2}" /> に対するある <InlineMath math="\delta_0 > 0" /> が存在して、<InlineMath math="0 < |x - a| < \delta_0" /> ならば <InlineMath math="|g(x) - M| < \dfrac{|M|}{2}" />、したがって <InlineMath math="|g(x)| > \dfrac{|M|}{2}" /> となる。このとき</p>
                <BlockMath math="\left|\dfrac{1}{g(x)} - \dfrac{1}{M}\right| = \dfrac{|g(x) - M|}{|g(x)||M|} < \dfrac{2}{M^2}|g(x) - M|" />
                <p className="mt-2">である。<InlineMath math="\lim g = M" /> より、<InlineMath math="\dfrac{M^2\varepsilon}{2}" /> に対するある <InlineMath math="\delta_1 > 0" /> をとり、<InlineMath math="\delta = \min(\delta_0, \delta_1)" /> とおけば、<InlineMath math="0 < |x - a| < \delta" /> で <InlineMath math="\left|\dfrac{1}{g(x)} - \dfrac{1}{M}\right| < \varepsilon" /> となる。したがって (3) の積の極限より、<InlineMath math="\lim \dfrac{f}{g} = L \cdot \dfrac{1}{M} = \dfrac{L}{M}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理が実際の計算でどう使われるかを、具体例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 1.2-2 (多項式・有理関数の極限)">
                <p><InlineMath math="\displaystyle \lim_{x \to 2} \dfrac{x^3 - 2x}{x + 1}" /> を求める。<InlineMath math="\displaystyle \lim_{x \to 2} x = 2" /> と積の極限から <InlineMath math="\displaystyle \lim_{x \to 2}(x^3 - 2x) = 8 - 4 = 4" />、<InlineMath math="\displaystyle \lim_{x \to 2}(x + 1) = 3 \neq 0" /> であるから、商の極限より <InlineMath math="\dfrac{4}{3}" /> を得る。一般に、多項式 <InlineMath math="p" /> と <InlineMath math="q" /> について <InlineMath math="q(a) \neq 0" /> ならば <InlineMath math="\displaystyle \lim_{x \to a} \dfrac{p(x)}{q(x)} = \dfrac{p(a)}{q(a)}" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (商の規則が使えない場合)">
                <p><InlineMath math="\displaystyle \lim_{x \to 0} \dfrac{x^2}{x}" /> では、分母の極限が <InlineMath math="0" /> であるため商の極限の規則は適用できない。しかし <InlineMath math="x \neq 0" /> では <InlineMath math="\dfrac{x^2}{x} = x" /> と約分できるので、極限は <InlineMath math="0" /> である。商の規則の仮定 <InlineMath math="M \neq 0" /> が満たされない場合は、式を変形してから極限をとる必要がある。</p>
            </ContentBox>

            <p>
                上の証明は、<InlineMath math="\varepsilon" /> を2つの評価に分配し、各因子を別々に押さえるという共通の発想で貫かれています。積の極限で <InlineMath math="|g(x)|" /> の上界を先に確保したように、あらかじめ <InlineMath math="x" /> の範囲を制限して他の因子を抑える手法は、解析学の証明で繰り返し現れます。
            </p>

            <p className="mt-2">
                最後に、極限を求めるためのもう一つの強力なツールである「はさみうちの原理」を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">はさみうちの原理</h2>

            <ContentBox type="theorem" title="Theorem 1.2-3 (はさみうちの原理の厳密な証明)">
                <p className="leading-relaxed">
                    ある開区間 <InlineMath math="I" />（ただし <InlineMath math="a \in I" />、<InlineMath math="x = a" /> を除く）の上で
                </p>
                <BlockMath math="g(x) \leq f(x) \leq h(x)" />
                <p className="leading-relaxed">
                    が成り立ち、かつ <InlineMath math="\displaystyle \lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L" /> であるとする。
                    このとき、</p>
                <BlockMath math="\lim_{x \to a} f(x) = L" />
                <p>が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    任意の <InlineMath math="\varepsilon > 0" /> が与えられたとする。
                </p>
                <p className="leading-relaxed mt-2">
                    <InlineMath math="\displaystyle \lim_{x \to a} g(x) = L" /> より、ある <InlineMath math="\delta_1 > 0" /> が存在して、
                </p>
                <BlockMath math="\begin{aligned} 0 < |x - a| < \delta_1 &\implies |g(x) - L| < \varepsilon \\ &\iff L - \varepsilon < g(x) < L + \varepsilon \end{aligned}" />
                <p className="leading-relaxed">
                    <InlineMath math="\displaystyle \lim_{x \to a} h(x) = L" /> より、ある <InlineMath math="\delta_2 > 0" /> が存在して、
                </p>
                <BlockMath math="\begin{aligned} 0 < |x - a| < \delta_2 &\implies |h(x) - L| < \varepsilon \\ &\iff L - \varepsilon < h(x) < L + \varepsilon \end{aligned}" />
                <p className="leading-relaxed">
                    <InlineMath math="\delta = \min(\delta_1, \delta_2)" /> とおく。<InlineMath math="0 < |x - a| < \delta" /> なる任意の <InlineMath math="x" /> に対して、
                </p>
                <BlockMath math="L - \varepsilon < g(x) \leq f(x) \leq h(x) < L + \varepsilon" />
                <p className="leading-relaxed">
                    すなわち <InlineMath math="|f(x) - L| < \varepsilon" /> が成り立つ。
                    よって <InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> が示された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この原理を実際の極限計算に用いる例を見てみましょう。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (はさみうちの原理の応用)">
                <p className="leading-relaxed">
                    <InlineMath math="\displaystyle \lim_{x \to 0} x^2 \sin\frac{1}{x} = 0" /> を示す。
                </p>
                <p className="leading-relaxed mt-2">
                    <InlineMath math="x \neq 0" /> のとき、<InlineMath math="\left|\sin\frac{1}{x}\right| \leq 1" /> であるから、
                </p>
                <BlockMath math="-x^2 \leq x^2 \sin\frac{1}{x} \leq x^2" />
                <p className="leading-relaxed">
                    ここで <InlineMath math="\displaystyle \lim_{x \to 0} (-x^2) = 0" /> かつ <InlineMath math="\displaystyle \lim_{x \to 0} x^2 = 0" /> であるから、はさみうちの原理より
                    <InlineMath math="\displaystyle \lim_{x \to 0} x^2 \sin\frac{1}{x} = 0" /> が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-5 (基本的な三角関数の極限)">
                <p><InlineMath math="\displaystyle \lim_{x \to 0} \dfrac{\sin x}{x} = 1" /> を示す。<InlineMath math="0 < |x| < \dfrac{\pi}{2}" /> とする。単位円上で、扇形の面積が三角形 <InlineMath math="\mathrm{OAB}" /> の面積より大きく、接線で作る三角形の面積より小さいことから、<InlineMath math="x > 0" /> のとき</p>
                <BlockMath math="\dfrac{1}{2}\sin x < \dfrac{1}{2}x < \dfrac{1}{2}\tan x" />
                <p className="mt-2">が成り立つ。これより <InlineMath math="\cos x < \dfrac{\sin x}{x} < 1" /> を得る。この不等式の各辺は <InlineMath math="x" /> の偶関数であるから、<InlineMath math="x < 0" /> でも成り立つ。<InlineMath math="\displaystyle \lim_{x \to 0} \cos x = 1" /> であるから、はさみうちの原理により <InlineMath math="\displaystyle \lim_{x \to 0} \dfrac{\sin x}{x} = 1" /> である。</p>
            </ContentBox>

            <p>
                はさみうちの原理は、関数の値そのものを直接求められないときに、上下から評価して極限を確定する方法です。
            </p>

            <ContentBox type="remark" title="はさみうちの原理の使いどころ">
                <p>はさみうちの原理が最も威力を発揮するのは、<InlineMath math="\sin\frac{1}{x}" /> のように振動する因子を含む関数です。振動する因子自体には極限がなくても、絶対値が <InlineMath math="1" /> 以下であることさえ分かれば、<InlineMath math="x^2" /> のような <InlineMath math="0" /> に収束する因子との積は <InlineMath math="0" /> に収束します。一方で、<InlineMath math="x\sin\frac{1}{x}" /> のような場合は <InlineMath math="|x\sin\frac{1}{x}| \leq |x|" /> と評価でき、同様に <InlineMath math="0" /> に収束します。この考え方は、のちに積分の評価や級数の収束判定で何度も登場します。</p>
            </ContentBox>



            <p className="leading-relaxed">
                この節では「極限の一意性と極限の計算規則」を学びました。大切な点を次に整理します。続く §1.3 では「<InlineMath math="\varepsilon" />-<InlineMath math="\delta" />による連続性」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極限値は存在すればただ一つである（一意性、Theorem 1.2-1）。</li>
                    <li>極限の和・スカラー倍・積・商は、それぞれ計算可能である（Theorem 1.2-2）。証明はすべて <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> に基づく。</li>
                    <li>はさみうちの原理は、上下から挟まれた関数の極限を確定させる重要なツールである（Theorem 1.2-3）。</li>
                    <li>商の極限の規則には <InlineMath math="M \neq 0" /> の仮定が必要であり、分母の極限が <InlineMath math="0" /> のときは式の変形が必要である。<InlineMath math="\displaystyle \lim_{x \to 0} \frac{\sin x}{x} = 1" /> は、はさみうちの原理で証明される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
