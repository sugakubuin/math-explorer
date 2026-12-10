import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_4_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>ガンマ関数 <InlineMath math="\Gamma(s)" /> の <InlineMath math="\mathrm{Re}\,s > 0" /> での定義と、満たす関数等式を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \Gamma(s) = \displaystyle\int_0^\infty t^{s-1}e^{-t}dt" /> で、<InlineMath math="\Gamma(s+1) = s\Gamma(s)" /> が成り立つ（Definition 1.1-1、Theorem 1.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>解析接続したガンマ関数の極の位置と留数を答えよ。</p>
                    <ExerciseSolution>
                        <p>極は <InlineMath math="s = -n" />（<InlineMath math="n = 0, 1, 2, \ldots" />）の1位の極で、留数は <InlineMath math="(-1)^n/n!" /> である（Theorem 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>ベータ関数 <InlineMath math="B(p,q)" /> をガンマ関数で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B(p,q) = \Gamma(p)\Gamma(q)/\Gamma(p+q)" /> である（Theorem 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="\displaystyle\int_0^\infty x^4e^{-x^2}dx" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t = x^2" /> と置換すると <InlineMath math="dx = dt/(2\sqrt t)" /> で</p>
                        <BlockMath math="\int_0^\infty x^4e^{-x^2}dx = \frac12\int_0^\infty t^{3/2}e^{-t}dt" />
                        <p>である。右辺は <InlineMath math="\Gamma(5/2)/2 = 3\sqrt{\pi}/8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\displaystyle\int_0^{\pi/2}\sin^4\theta\cos^2\theta\,d\theta" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.3-1 で <InlineMath math="p = 5/2" />、<InlineMath math="q = 3/2" /> とすると、積分は <InlineMath math="B(5/2, 3/2)/2" /> である。</p>
                        <BlockMath math="B\left(\tfrac52, \tfrac32\right) = \frac{\Gamma(5/2)\,\Gamma(3/2)}{\Gamma(4)} = \frac{\pi}{16}" />
                        <p>よって値は <InlineMath math="\pi/32" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\Gamma(1/6)\,\Gamma(5/6)" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p>相反公式で <InlineMath math="s = 1/6" /> とすると <InlineMath math="\pi/\sin(\pi/6) = 2\pi" /> である（Theorem 1.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\displaystyle\int_0^\infty\frac{dx}{1 + x^4}" /> をベータ関数を使って求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = x^4" /> と置換すると、積分は <InlineMath math="\displaystyle \frac14\int_0^\infty u^{-3/4}/(1+u)\,du" /> である。これは <InlineMath math="B(1/4, 3/4)/4" /> に等しい（Proposition 1.3-1）。相反公式より</p>
                        <BlockMath math="\frac14\cdot\frac{\pi}{\sin(\pi/4)} = \frac{\pi}{2\sqrt2}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>実数 <InlineMath math="x > 0" /> に対して <InlineMath math="\log\Gamma(x)" /> が凸関数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < \lambda < 1" />、<InlineMath math="x, y > 0" /> とする。被積分関数を</p>
                        <BlockMath math="t^{\lambda x + (1-\lambda)y - 1}e^{-t} = (t^{x-1}e^{-t})^{\lambda}(t^{y-1}e^{-t})^{1-\lambda}" />
                        <p>と分解する。指数 <InlineMath math="1/\lambda" /> と <InlineMath math="1/(1-\lambda)" /> にヘルダーの不等式を適用すると</p>
                        <BlockMath math="\Gamma(\lambda x + (1-\lambda)y) \le \Gamma(x)^{\lambda}\,\Gamma(y)^{1-\lambda}" />
                        <p>を得る。両辺の対数をとれば凸性の不等式である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="\mathrm{Re}\,s > 0" /> ならば、<InlineMath math="\displaystyle \Gamma(s) = \displaystyle\lim_{n\to\infty}\int_0^n t^{s-1}(1 - t/n)^n\,dt" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \le t \le n" /> では <InlineMath math="1 - t/n \le e^{-t/n}" /> より <InlineMath math="(1 - t/n)^n \le e^{-t}" /> である。また各 <InlineMath math="t" /> で <InlineMath math="(1 - t/n)^n \to e^{-t}" /> である。区間 <InlineMath math="[0, n]" /> の外を <InlineMath math="0" /> とした関数列は、可積分関数 <InlineMath math="t^{\mathrm{Re}\,s - 1}e^{-t}" /> で抑えられる。優収束定理より</p>
                        <BlockMath math="\lim_{n\to\infty}\int_0^nt^{s-1}\left(1 - \frac tn\right)^ndt = \int_0^\infty t^{s-1}e^{-t}\,dt" />
                        <p>となる。右辺は <InlineMath math="\Gamma(s)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="s \notin \mathbb{Z}" /> に対して <InlineMath math="\psi(1-s) - \psi(s) = \pi\cot\pi s" /> が成り立つことを証明せよ。ただし <InlineMath math="\psi = \Gamma'/\Gamma" /> とする。</p>
                    <ExerciseSolution>
                        <p>相反公式 <InlineMath math="\Gamma(s)\Gamma(1-s) = \pi/\sin\pi s" /> の両辺は <InlineMath math="\mathbb{C} \setminus \mathbb{Z}" /> で零点をもたない正則関数である。対数微分をとると、左辺は <InlineMath math="\psi(s) - \psi(1-s)" /> となる。右辺の対数微分は <InlineMath math="-\pi\cos\pi s/\sin\pi s" /> である。したがって</p>
                        <BlockMath math="\psi(1-s) - \psi(s) = \pi\cot\pi s" />
                        <p>が成り立つ（Theorem 1.4-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
