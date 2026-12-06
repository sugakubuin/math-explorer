import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_4_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p><InlineMath math="f = \mathbf{1}_{[0,1]}" /> とする。フーリエ変換 <InlineMath math="\displaystyle \hat{f}(\xi) = \int_{-\infty}^{\infty}f(x)e^{-ix\xi}\,dx" /> を定義に従って計算し、<InlineMath math="\mathbf{1}_{[-1/2,1/2]}" /> の変換が <InlineMath math="2\sin(\xi/2)/\xi" /> であることと推移の規則から得られる結果と一致することを確かめよ。また <InlineMath math="|\hat{f}(\xi)| \le 1" /> と <InlineMath math="|\xi| \to \infty" /> で <InlineMath math="\hat{f}(\xi) \to 0" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\xi \neq 0" /> のとき</p>
                        <BlockMath math="\hat{f}(\xi) = \int_0^1 e^{-ix\xi}\,dx = \frac{1 - e^{-i\xi}}{i\xi}" />
                        <p>であり、<InlineMath math="\hat{f}(0) = 1" /> である。<InlineMath math="1 - e^{-i\xi} = e^{-i\xi/2}(e^{i\xi/2} - e^{-i\xi/2}) = 2ie^{-i\xi/2}\sin(\xi/2)" /> なので</p>
                        <BlockMath math="\hat{f}(\xi) = e^{-i\xi/2}\,\frac{2\sin(\xi/2)}{\xi}" />
                        <p>となる。一方 <InlineMath math="f(x) = \mathbf{1}_{[-1/2,1/2]}(x - 1/2)" /> なので、推移の規則（Proposition 3.1-1 (1)、<InlineMath math="a = 1/2" />）から同じ式が得られる。</p>
                        <p className="mt-4"><InlineMath math="|\sin t| \le |t|" /> より <InlineMath math="|\hat{f}(\xi)| = |2\sin(\xi/2)/\xi| \le 1 = \|f\|_1" /> であり（Theorem 3.1-1 (1)）、<InlineMath math="|\hat{f}(\xi)| \le 2/|\xi| \to 0" /> である（Theorem 3.1-1 (3)）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="\mathcal{F}[e^{-|x|}](\xi) = 2/(1 + \xi^2)" /> を用いて、次の関数のフーリエ変換を求めよ。</p>
                    <p>(1) <InlineMath math="e^{-|x - 2|}" /></p>
                    <p>(2) <InlineMath math="e^{-3|x|}" /></p>
                    <p>(3) <InlineMath math="e^{ix}e^{-|x|}" /></p>
                    <ExerciseSolution>
                        <p>(1) 推移（Proposition 3.1-1 (1)、<InlineMath math="a = 2" />）より <InlineMath math="2e^{-2i\xi}/(1 + \xi^2)" /> である。</p>
                        <p className="mt-4">(2) スケール変換（Proposition 3.1-1 (3)、<InlineMath math="\lambda = 3" />）より</p>
                        <BlockMath math="\frac{1}{3}\cdot\frac{2}{1 + (\xi/3)^2} = \frac{6}{9 + \xi^2}" />
                        <p>である。</p>
                        <p className="mt-4">(3) 変調（Proposition 3.1-1 (2)、<InlineMath math="b = 1" />）より <InlineMath math="2/(1 + (\xi - 1)^2)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="a > 0" /> について <InlineMath math="\mathcal{F}[e^{-ax^2}](\xi) = \sqrt{\pi/a}\,e^{-\xi^2/(4a)}" /> であることを用いて、次を求めよ。</p>
                    <p>(1) <InlineMath math="e^{-x^2}" /> と <InlineMath math="e^{-4x^2}" /> のフーリエ変換</p>
                    <p>(2) <InlineMath math="xe^{-x^2}" /> のフーリエ変換</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="a = 1" /> で <InlineMath math="\sqrt{\pi}\,e^{-\xi^2/4}" />、<InlineMath math="a = 4" /> で <InlineMath math="\frac{\sqrt{\pi}}{2}e^{-\xi^2/16}" /> である（Proposition 3.5-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="f(x) = e^{-x^2}" /> とすると <InlineMath math="f, xf \in L^1" /> なので、Proposition 3.1-2 (2) より <InlineMath math="(\hat{f})' = \mathcal{F}[-ixf] = -i\mathcal{F}[xf]" />、すなわち <InlineMath math="\mathcal{F}[xf] = i(\hat{f})'" /> である。よって</p>
                        <BlockMath math="\begin{aligned} \mathcal{F}[xe^{-x^2}](\xi) &= i\sqrt{\pi}\left(-\frac{\xi}{2}\right)e^{-\xi^2/4} \\ &= -\frac{i\sqrt{\pi}}{2}\,\xi e^{-\xi^2/4} \end{aligned}" />
                        <p>である。奇関数の変換が純虚数値の奇関数になっていることも確認できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="b = \mathbf{1}_{[-1,1]}" /> とし、<InlineMath math="h = b * b" /> とする。<InlineMath math="\hat{b}(\xi) = 2\sin\xi/\xi" /> である。</p>
                    <p>(1) <InlineMath math="h(x) = \max(2 - |x|, 0)" /> を示せ。</p>
                    <p>(2) <InlineMath math="\hat{h}" /> を求め、<InlineMath math="\hat{h}(0) = \int h" /> を確かめよ。</p>
                    <p>(3) 次の積分の値を求めよ。</p>
                    <BlockMath math="\int_{-\infty}^{\infty}\frac{\sin^4\xi}{\xi^4}\,d\xi" />
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="h(x) = \int b(y)b(x - y)\,dy" /> は、<InlineMath math="[-1, 1]" /> と <InlineMath math="[x - 1, x + 1]" /> の共通部分の長さである。<InlineMath math="|x| \le 2" /> のとき共通部分は長さ <InlineMath math="2 - |x|" /> の区間であり、<InlineMath math="|x| > 2" /> では空である。</p>
                        <p className="mt-4">(2) 畳み込み定理（Theorem 3.3-1）より</p>
                        <BlockMath math="\hat{h}(\xi) = \hat{b}(\xi)^2 = \frac{4\sin^2\xi}{\xi^2}" />
                        <p>である。<InlineMath math="\xi \to 0" /> で <InlineMath math="\hat{h}(\xi) \to 4" /> であり、<InlineMath math="\int h = 4" />（底辺 4、高さ 2 の三角形の面積）と一致する。</p>
                        <p className="mt-4">(3) <InlineMath math="h \in L^1 \cap L^2" /> なので Theorem 3.4-1 が使える。</p>
                        <BlockMath math="\int h^2\,dx = 2\int_0^2(2 - x)^2\,dx = \frac{16}{3}" />
                        <p>であり、</p>
                        <BlockMath math="16\int\frac{\sin^4\xi}{\xi^4}\,d\xi = \int|\hat{h}|^2\,d\xi = 2\pi\cdot\frac{16}{3}" />
                        <p>となる。よって求める値は <InlineMath math="2\pi/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="f \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})" /> ならば <InlineMath math="\int|\hat{f}|^2 = 2\pi\int|f|^2" /> が成り立つこと（Theorem 3.4-1）と <InlineMath math="\mathcal{F}[e^{-|x|}] = 2/(1 + \xi^2)" /> を用いて、次の積分の値を求めよ。</p>
                    <BlockMath math="\int_{-\infty}^{\infty}\frac{d\xi}{(1 + \xi^2)^2}" />
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = e^{-|x|}" /> は <InlineMath math="L^1 \cap L^2" /> に属し、<InlineMath math="\int|f|^2 = \int e^{-2|x|}dx = 2\cdot\frac{1}{2} = 1" /> である。したがって</p>
                        <BlockMath math="4\int\frac{d\xi}{(1 + \xi^2)^2} = \int|\hat{f}|^2\,d\xi = 2\pi" />
                        <p>であり、求める値は <InlineMath math="\pi/2" /> である。</p>
                        <p className="mt-4">検算：<InlineMath math="\xi = \tan\theta" /> と置換すると <InlineMath math="\displaystyle \int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta = \pi/2" /> となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>反転公式を用いて、すべての <InlineMath math="x \in \mathbb{R}" /> で次が成り立つことを示せ。</p>
                    <BlockMath math="\int_{-\infty}^{\infty}\frac{\cos(x\xi)}{1 + \xi^2}\,d\xi = \pi e^{-|x|}" />
                    <p>ただし <InlineMath math="\mathcal{F}[e^{-|x|}] = 2/(1 + \xi^2)" /> は既知としてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = e^{-|x|}" /> は連続かつ可積分であり、<InlineMath math="\hat{f}(\xi) = 2/(1 + \xi^2)" /> も可積分である。反転公式（Theorem 3.2-1）は <InlineMath math="f" /> が連続なのですべての点で成り立ち、</p>
                        <BlockMath math="e^{-|x|} = \frac{1}{2\pi}\int\frac{2}{1 + \xi^2}e^{ix\xi}\,d\xi" />
                        <p>となる。<InlineMath math="e^{ix\xi} = \cos(x\xi) + i\sin(x\xi)" /> と分けると、<InlineMath math="\sin(x\xi)/(1 + \xi^2)" /> は <InlineMath math="\xi" /> の奇関数で可積分なので、その積分は 0 である。よって</p>
                        <BlockMath math="\int\frac{\cos(x\xi)}{1 + \xi^2}\,d\xi = \pi e^{-|x|}" />
                        <p>である。<InlineMath math="x = 0" /> では <InlineMath math="\int d\xi/(1 + \xi^2) = \pi" /> となり、よく知られた値に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>畳み込み定理と <InlineMath math="\mathcal{F}[e^{-ax^2}](\xi) = \sqrt{\pi/a}\,e^{-\xi^2/(4a)}" />（<InlineMath math="a > 0" />）を用いて、<InlineMath math="h = e^{-x^2} * e^{-x^2}" /> を求めよ。また、得られた結果を直接計算で確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = e^{-x^2}" /> とすると <InlineMath math="\hat{f}(\xi) = \sqrt{\pi}e^{-\xi^2/4}" /> なので、Theorem 3.3-1 より</p>
                        <BlockMath math="\hat{h}(\xi) = \pi e^{-\xi^2/2}" />
                        <p>である。<InlineMath math="a = 1/2" /> の場合 <InlineMath math="\mathcal{F}[e^{-x^2/2}] = \sqrt{2\pi}\,e^{-\xi^2/2}" /> なので、<InlineMath math="g(x) = \frac{\pi}{\sqrt{2\pi}}e^{-x^2/2} = \sqrt{\pi/2}\,e^{-x^2/2}" /> は <InlineMath math="\hat{g} = \hat{h}" /> を満たす。一意性（Corollary 3.2-1）からほとんど至るところ <InlineMath math="h = g" /> であり、<InlineMath math="h" />、<InlineMath math="g" /> はともに連続なので（被積分関数が有界な可積分関数で押さえられるため）、すべての点で</p>
                        <BlockMath math="h(x) = \sqrt{\frac{\pi}{2}}\,e^{-x^2/2}" />
                        <p>である。</p>
                        <p className="mt-4">直接計算：<InlineMath math="y^2 + (x - y)^2 = 2(y - x/2)^2 + x^2/2" /> なので</p>
                        <BlockMath math="h(x) = e^{-x^2/2}\int e^{-2(y - x/2)^2}\,dy = \sqrt{\frac{\pi}{2}}\,e^{-x^2/2}" />
                        <p>となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>畳み込み <InlineMath math="(f * g)(x) = \int f(x - y)g(y)\,dy" /> について、次を証明せよ。</p>
                    <p>(1) すべての <InlineMath math="f \in L^1(\mathbb{R})" /> に対して <InlineMath math="e * f = f" />（ほとんど至るところ）となる <InlineMath math="e \in L^1(\mathbb{R})" /> は存在しない。</p>
                    <p>(2) <InlineMath math="f \in L^1(\mathbb{R})" /> がほとんど至るところ <InlineMath math="f * f = f" /> を満たすならば、ほとんど至るところ <InlineMath math="f = 0" /> である。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（(1) の証明）</b>：そのような <InlineMath math="e" /> が存在したとする。<InlineMath math="f(x) = e^{-|x|}" /> とすると、<InlineMath math="\hat{f}(\xi) = 2/(1 + \xi^2)" /> はどこでも 0 でない。畳み込み定理（Theorem 3.3-1）より <InlineMath math="\hat{e}(\xi)\hat{f}(\xi) = \hat{f}(\xi)" /> なので、すべての <InlineMath math="\xi" /> で <InlineMath math="\hat{e}(\xi) = 1" /> である。これは <InlineMath math="|\xi| \to \infty" /> で <InlineMath math="\hat{e}(\xi) \to 0" /> となること（リーマン＝ルベーグの補題、Theorem 3.1-1 (3)）に反する。</p>
                        <p className="mt-4"><b>Step 2（(2) で変換の値が 0 か 1 であること）</b>：<InlineMath math="f * f \in L^1" /> であり（Proposition 3.3-1）、ほとんど至るところ等しい関数の変換は等しいので、畳み込み定理から <InlineMath math="\hat{f}(\xi)^2 = \hat{f}(\xi)" /> がすべての <InlineMath math="\xi" /> で成り立つ。よって各 <InlineMath math="\xi" /> で <InlineMath math="\hat{f}(\xi) \in \{0, 1\}" /> である。</p>
                        <p className="mt-4"><b>Step 3（連結性）</b>：<InlineMath math="A = \{\xi : \hat{f}(\xi) = 1\}" /> とおく。<InlineMath math="\hat{f}" /> は連続（Theorem 3.1-1 (2)）なので、<InlineMath math="A = \hat{f}^{-1}(\{1\})" /> は閉集合である。また Step 2 より <InlineMath math="A = \{\xi : |\hat{f}(\xi)| > 1/2\}" /> でもあるので開集合である。<InlineMath math="\mathbb{R}" /> は連結なので <InlineMath math="A = \emptyset" /> または <InlineMath math="A = \mathbb{R}" /> である。</p>
                        <p className="mt-4"><b>Step 4（結論）</b>：<InlineMath math="A = \mathbb{R}" /> とすると <InlineMath math="\hat{f} \equiv 1" /> となり、Step 1 と同じくリーマン＝ルベーグの補題に反する。よって <InlineMath math="A = \emptyset" />、すなわち <InlineMath math="\hat{f} \equiv 0" /> であり、一意性（Corollary 3.2-1）からほとんど至るところ <InlineMath math="f = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="f" /> を <InlineMath math="C^2" /> 級関数とし、<InlineMath math="f, f', f'' \in L^1(\mathbb{R})" /> とする。次を証明せよ。</p>
                    <p>(1) すべての <InlineMath math="\xi" /> で <InlineMath math="|\xi|^2|\hat{f}(\xi)| \le \|f''\|_1" /> である。</p>
                    <p>(2) <InlineMath math="\hat{f} \in L^1(\mathbb{R})" /> であり、すべての <InlineMath math="x" /> で <InlineMath math="f(x) = \frac{1}{2\pi}\int\hat{f}(\xi)e^{ix\xi}\,d\xi" /> が成り立つ。さらに次が成り立つ。</p>
                    <BlockMath math="\sup_{x}|f(x)| \le \frac{1}{\pi}\big(\|f\|_1 + \|f''\|_1\big)" />
                    <ExerciseSolution>
                        <p><b>Step 1（微分の規則を2回使う）</b>：<InlineMath math="f" /> は <InlineMath math="C^1" /> 級で <InlineMath math="f, f' \in L^1" /> なので、Proposition 3.1-2 (1) より <InlineMath math="\widehat{f'}(\xi) = i\xi\hat{f}(\xi)" /> である。<InlineMath math="f'" /> も <InlineMath math="C^1" /> 級で <InlineMath math="f', f'' \in L^1" /> なので、同様に <InlineMath math="\widehat{f''}(\xi) = i\xi\widehat{f'}(\xi) = -\xi^2\hat{f}(\xi)" /> である。Theorem 3.1-1 (1) を <InlineMath math="f''" /> に使うと <InlineMath math="\xi^2|\hat{f}(\xi)| = |\widehat{f''}(\xi)| \le \|f''\|_1" /> となり、(1) が示された。</p>
                        <p className="mt-4"><b>Step 2（可積分性）</b>：<InlineMath math="\hat{f}" /> は連続なので可測である。<InlineMath math="|\xi| \le 1" /> では <InlineMath math="|\hat{f}| \le \|f\|_1" />、<InlineMath math="|\xi| > 1" /> では (1) より <InlineMath math="|\hat{f}(\xi)| \le \|f''\|_1/\xi^2" /> なので</p>
                        <BlockMath math="\begin{aligned} \int|\hat{f}|\,d\xi &\le 2\|f\|_1 + \|f''\|_1\int_{|\xi|>1}\frac{d\xi}{\xi^2} \\ &= 2\|f\|_1 + 2\|f''\|_1 < \infty \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 3（反転と評価）</b>：<InlineMath math="f, \hat{f} \in L^1" /> で <InlineMath math="f" /> は連続なので、反転公式（Theorem 3.2-1）がすべての <InlineMath math="x" /> で成り立つ。したがって</p>
                        <BlockMath math="|f(x)| \le \frac{1}{2\pi}\int|\hat{f}|\,d\xi \le \frac{1}{\pi}\big(\|f\|_1 + \|f''\|_1\big)" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="f \in L^1(\mathbb{R})" /> が <InlineMath math="\displaystyle \int_{-\infty}^{\infty}|\xi|\,|\hat{f}(\xi)|\,d\xi < \infty" /> を満たすとする。<InlineMath math="f" /> はある <InlineMath math="C^1" /> 級関数 <InlineMath math="g" /> とほとんど至るところ等しく、</p>
                    <BlockMath math="g'(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty}i\xi\hat{f}(\xi)e^{ix\xi}\,d\xi" />
                    <p>となることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（変換の可積分性）</b>：<InlineMath math="|\xi| \le 1" /> では <InlineMath math="|\hat{f}| \le \|f\|_1" />（Theorem 3.1-1 (1)）、<InlineMath math="|\xi| > 1" /> では <InlineMath math="|\hat{f}(\xi)| \le |\xi||\hat{f}(\xi)|" /> なので</p>
                        <BlockMath math="\int|\hat{f}|\,d\xi \le 2\|f\|_1 + \int|\xi||\hat{f}(\xi)|\,d\xi < \infty" />
                        <p>である。よって反転公式（Theorem 3.2-1）より、<InlineMath math="g(x) = \frac{1}{2\pi}\int\hat{f}(\xi)e^{ix\xi}\,d\xi" /> とおくと、ほとんど至るところ <InlineMath math="f = g" /> である。</p>
                        <p className="mt-4"><b>Step 2（差分商の極限）</b>：<InlineMath math="x" /> を固定し、<InlineMath math="h_n \to 0" />（<InlineMath math="h_n \neq 0" />）を任意の数列とする。</p>
                        <BlockMath math="\begin{aligned} &\frac{g(x + h_n) - g(x)}{h_n} \\ &\quad= \frac{1}{2\pi}\int\hat{f}(\xi)e^{ix\xi}\,\frac{e^{ih_n\xi} - 1}{h_n}\,d\xi \end{aligned}" />
                        <p>である。<InlineMath math="\displaystyle |e^{it} - 1| = |\int_0^t ie^{is}ds| \le |t|" /> より、被積分関数の絶対値は <InlineMath math="|\xi||\hat{f}(\xi)|" /> 以下であり、これは可積分である。また各 <InlineMath math="\xi" /> で被積分関数は <InlineMath math="i\xi\hat{f}(\xi)e^{ix\xi}" /> に収束する。優収束定理より、差分商は <InlineMath math="\frac{1}{2\pi}\int i\xi\hat{f}(\xi)e^{ix\xi}\,d\xi" /> に収束する。数列は任意なので、<InlineMath math="g" /> は微分可能で、導関数は主張の式で与えられる。</p>
                        <p className="mt-4"><b>Step 3（導関数の連続性）</b>：<InlineMath math="x_n \to x" /> とすると、<InlineMath math="i\xi\hat{f}(\xi)e^{ix_n\xi} \to i\xi\hat{f}(\xi)e^{ix\xi}" /> であり、絶対値は可積分関数 <InlineMath math="|\xi||\hat{f}(\xi)|" /> で押さえられる。優収束定理より <InlineMath math="g'(x_n) \to g'(x)" /> である。よって <InlineMath math="g" /> は <InlineMath math="C^1" /> 級である。</p>
                        <p className="mt-4">（注）<InlineMath math="f(x) = e^{-|x|}" /> では <InlineMath math="|\xi||\hat{f}(\xi)| = 2|\xi|/(1 + \xi^2)" /> は可積分でなく、実際 <InlineMath math="f" /> は原点で微分可能でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
