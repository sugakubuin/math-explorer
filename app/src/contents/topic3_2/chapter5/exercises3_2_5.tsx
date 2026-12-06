import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_2_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="C" /> を正の向きの円周 <InlineMath math="|z| = 2" /> とするとき、次の積分を求めよ。（Theorem 5.1-1、Theorem 5.1-2）</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \oint_C \frac{e^z}{z - 1}\,dz" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \oint_C \frac{\cos z}{(z - 1)^3}\,dz" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f(z) = e^z" /> は整関数で、<InlineMath math="|1| < 2" /> である。コーシーの積分公式（Theorem 5.1-1）より</p>
                        <BlockMath math="\oint_C \frac{e^z}{z - 1}\,dz = 2\pi i\, f(1) = 2\pi ei" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) <InlineMath math="f(z) = \cos z" /> は整関数であり、<InlineMath math="f''(z) = -\cos z" /> である。グルサの公式（Theorem 5.1-2）で <InlineMath math="n = 2" /> とすると</p>
                        <BlockMath math="\oint_C \frac{\cos z}{(z - 1)^3}\,dz = \frac{2\pi i}{2!}f''(1) = -\pi i\cos 1" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>(1) <InlineMath math="f(z) = 1/(z - 2)" /> の <InlineMath math="0" /> におけるテイラー展開を求め、その収束半径を答えよ。（Theorem 5.4-1）</p>
                    <p className="mt-2">(2) <InlineMath math="0" /> は <InlineMath math="g(z) = z - \sin z" /> の何位の零点か。（Definition 5.4-1）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|z| < 2" /> では <InlineMath math="|z/2| < 1" /> なので、等比級数より</p>
                        <BlockMath math="\frac{1}{z - 2} = -\frac{1}{2} \cdot \frac{1}{1 - z/2} = -\sum_{n=0}^{\infty} \frac{z^n}{2^{n+1}}" />
                        <p className="mt-2">である。Theorem 5.4-1 の係数 <InlineMath math="f^{(n)}(0)/n!" /> は、冪級数の係数の一意性（Theorem 2.3-1）によりこれと一致する。係数の比は <InlineMath math="|a_n/a_{n+1}| = 2" /> なので、収束半径は <InlineMath math="2" /> である（Proposition 2.3-2 (3)）。これは <InlineMath math="0" /> から特異点 <InlineMath math="2" /> までの距離に等しい。</p>
                        <p className="mt-4">(2) <InlineMath math="g(0) = 0" />、<InlineMath math="g'(z) = 1 - \cos z" />、<InlineMath math="g''(z) = \sin z" />、<InlineMath math="g'''(z) = \cos z" /> であり、<InlineMath math="g'(0) = g''(0) = 0" />、<InlineMath math="g'''(0) = 1 \neq 0" /> である。よって <InlineMath math="0" /> は <InlineMath math="g" /> の3位の零点である。実際 <InlineMath math="g(z) = z^3/6 - z^5/120 + \cdots" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="|z^2 + 2z|" /> の閉円板 <InlineMath math="|z| \le 1" /> 上での最大値を求めよ。（Corollary 5.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(z) = z^2 + 2z" /> は整関数なので、Corollary 5.3-1 より <InlineMath math="|f|" /> の <InlineMath math="\overline{D}(0, 1)" /> 上の最大値は円周 <InlineMath math="|z| = 1" /> 上でとられる。<InlineMath math="|z| = 1" /> なら</p>
                        <BlockMath math="|f(z)| = |z||z + 2| = |z + 2| \le |z| + 2 = 3" />
                        <p className="mt-2">であり、<InlineMath math="z = 1" /> で <InlineMath math="|f(1)| = 3" /> となる。よって最大値は <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="C" /> を正の向きの円周 <InlineMath math="|z| = 3" /> とするとき、<InlineMath math="\displaystyle \oint_C \frac{e^z}{z(z - 1)}\,dz" /> を求めよ。（Theorem 5.1-1）</p>
                    <ExerciseSolution>
                        <p>部分分数分解 <InlineMath math="\frac{1}{z(z - 1)} = \frac{1}{z - 1} - \frac{1}{z}" /> より</p>
                        <BlockMath math="\oint_C \frac{e^z}{z(z - 1)}\,dz = \oint_C \frac{e^z}{z - 1}\,dz - \oint_C \frac{e^z}{z}\,dz" />
                        <p className="mt-2">である。<InlineMath math="e^z" /> は整関数で、<InlineMath math="0" /> と <InlineMath math="1" /> はともに <InlineMath math="|z| < 3" /> を満たすので、コーシーの積分公式（Theorem 5.1-1）より右辺は <InlineMath math="2\pi ie^1 - 2\pi ie^0 = 2\pi i(e - 1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>整関数 <InlineMath math="f" /> が、すべての <InlineMath math="z" /> について <InlineMath math="|f(z)| \le 1 + |z|^{3/2}" /> を満たすとする。<InlineMath math="f" /> は1次以下の多項式であることを示せ。（Corollary 5.1-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 5.4-1（<InlineMath math="R = \infty" />）より、<InlineMath math="\displaystyle f(z) = \sum_{n=0}^{\infty} a_n z^n" />、<InlineMath math="a_n = f^{(n)}(0)/n!" /> がすべての <InlineMath math="z" /> で成り立つ。<InlineMath math="r > 0" /> とすると、円周 <InlineMath math="|z| = r" /> 上で <InlineMath math="|f| \le 1 + r^{3/2}" /> なので、コーシーの評価式（Corollary 5.1-1）より</p>
                        <BlockMath math="|a_n| = \frac{|f^{(n)}(0)|}{n!} \le \frac{1 + r^{3/2}}{r^n}" />
                        <p className="mt-2">である。<InlineMath math="n \ge 2" /> なら右辺は <InlineMath math="r^{-n} + r^{3/2 - n}" /> であり、<InlineMath math="r \to \infty" /> で <InlineMath math="0" /> に近づく。よって <InlineMath math="n \ge 2" /> で <InlineMath math="a_n = 0" /> であり、<InlineMath math="f(z) = a_0 + a_1 z" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>平均値の性質を用いて、次の等式を示せ。（Proposition 5.3-1）</p>
                    <BlockMath math="\int_0^{2\pi} e^{\cos\theta}\cos(\sin\theta)\,d\theta = 2\pi" />
                    <ExerciseSolution>
                        <p><InlineMath math="f(z) = e^z" /> は整関数なので、Proposition 5.3-1 を <InlineMath math="c = 0" />、<InlineMath math="r = 1" /> に適用すると</p>
                        <BlockMath math="1 = e^0 = \frac{1}{2\pi}\int_0^{2\pi} e^{e^{i\theta}}\,d\theta" />
                        <p className="mt-2">である。Definition 3.1-1 より、<InlineMath math="e^{i\theta} = \cos\theta + i\sin\theta" /> に対し</p>
                        <BlockMath math="e^{e^{i\theta}} = e^{\cos\theta}\bigl(\cos(\sin\theta) + i\sin(\sin\theta)\bigr)" />
                        <p className="mt-2">である。両辺の実部を比べると、<InlineMath math="\displaystyle \frac{1}{2\pi}\int_0^{2\pi} e^{\cos\theta}\cos(\sin\theta)\,d\theta = 1" /> となり、主張を得る。また虚部から <InlineMath math="\displaystyle \int_0^{2\pi} e^{\cos\theta}\sin(\sin\theta)\,d\theta = 0" /> もわかる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>単位円板 <InlineMath math="\mathbb{D} = D(0, 1)" /> 上の正則関数 <InlineMath math="f" /> で、次の条件を満たすものは存在するか。存在すれば求め、存在しなければその理由を述べよ。（Theorem 5.4-2）</p>
                    <p className="mt-2">(1) すべての整数 <InlineMath math="n \ge 2" /> について <InlineMath math="f(1/n) = (-1)^n/n" /></p>
                    <p className="mt-2">(2) すべての整数 <InlineMath math="n \ge 2" /> について <InlineMath math="f(1/n) = 1/(n + 1)" /></p>
                    <ExerciseSolution>
                        <p>(1) 存在しない。存在したとすると、<InlineMath math="n = 2k" /> について <InlineMath math="f(1/(2k)) = 1/(2k)" /> なので、<InlineMath math="f" /> と <InlineMath math="g(z) = z" /> は <InlineMath math="0" /> に集積する集合 <InlineMath math="\{1/(2k)\}" /> の上で一致する。<InlineMath math="\mathbb{D}" /> は領域なので、一致の定理（Theorem 5.4-2）より <InlineMath math="\mathbb{D}" /> 上で <InlineMath math="f(z) = z" /> である。ところが <InlineMath math="n = 3" /> で <InlineMath math="f(1/3) = 1/3" /> となり、条件 <InlineMath math="f(1/3) = -1/3" /> に反する。</p>
                        <p className="mt-4">(2) 存在し、<InlineMath math="f(z) = z/(1 + z)" /> に限る。<InlineMath math="z = 1/n" /> とすると <InlineMath math="1/(n + 1) = (1/n)/(1 + 1/n) = z/(1 + z)" /> なので、<InlineMath math="f(z) = z/(1 + z)" /> は条件を満たし、<InlineMath math="-1 \notin \mathbb{D}" /> なので <InlineMath math="\mathbb{D}" /> 上で正則である。条件を満たす他の <InlineMath math="f" /> があれば、<InlineMath math="\{1/n\}" /> は <InlineMath math="0" /> に集積するので、一致の定理よりこれと一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>整関数 <InlineMath math="f" /> の実部が上に有界ならば、<InlineMath math="f" /> は定数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Re}\, f(z) \le M" />（すべての <InlineMath math="z" />）とする。<InlineMath math="g(z) = e^{f(z)}" /> は整関数の合成なので整関数であり（Proposition 2.3-1 (3)）、Theorem 3.1-1 (3) より</p>
                        <BlockMath math="|g(z)| = e^{\mathrm{Re}\, f(z)} \le e^M" />
                        <p className="mt-2">である。リウヴィルの定理（Theorem 5.2-2）より <InlineMath math="g" /> は定数であり、<InlineMath math="0 = g'(z) = f'(z)e^{f(z)}" /> である。<InlineMath math="e^{f(z)} \neq 0" /> なので <InlineMath math="f' = 0" /> が <InlineMath math="\mathbb{C}" /> 上で成り立ち、Proposition 2.4-1 (1) より <InlineMath math="f" /> は定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>整関数 <InlineMath math="f" /> がすべての <InlineMath math="z" /> について <InlineMath math="f(z + 1) = f(z)" /> かつ <InlineMath math="f(z + i) = f(z)" /> を満たすならば、<InlineMath math="f" /> は定数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Q = \{x + iy \mid 0 \le x \le 1,\ 0 \le y \le 1\}" /> は有界な閉集合なのでコンパクトであり、<InlineMath math="|f|" /> は <InlineMath math="Q" /> 上の連続な実数値関数なので、最大値 <InlineMath math="M" /> をとる（Theorem 1.4-1 (3)）。</p>
                        <p className="mt-2">仮定から、すべての整数 <InlineMath math="m" />、<InlineMath math="n" /> について <InlineMath math="f(z + m + ni) = f(z)" /> である。実際、<InlineMath math="f(w + 1) = f(w)" /> で <InlineMath math="w = z - 1" /> とおけば <InlineMath math="f(z - 1) = f(z)" /> も成り立ち、これを繰り返せば任意の整数 <InlineMath math="m" /> について <InlineMath math="f(z + m) = f(z)" /> となる。<InlineMath math="i" /> についても同様である。</p>
                        <p className="mt-2">任意の <InlineMath math="z = x + iy" /> に対し、<InlineMath math="m = \lfloor x \rfloor" />、<InlineMath math="n = \lfloor y \rfloor" />（それぞれを超えない最大の整数）とおくと、<InlineMath math="z - m - ni \in Q" /> なので <InlineMath math="|f(z)| = |f(z - m - ni)| \le M" /> である。よって <InlineMath math="f" /> は有界な整関数であり、リウヴィルの定理（Theorem 5.2-2）より定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mathbb{D}" /> 上の正則関数とし、すべての <InlineMath math="z \in \mathbb{D}" /> で <InlineMath math="|f(z)| < 1" />、かつ <InlineMath math="f(0) = f'(0) = 0" /> とする。このとき <InlineMath math="\mathbb{D}" /> 上で <InlineMath math="|f(z)| \le |z|^2" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が恒等的に <InlineMath math="0" /> なら不等式は成り立つので、そうでないとする。<InlineMath math="\mathbb{D}" /> は領域なので、一致の定理（Theorem 5.4-2）より <InlineMath math="f" /> は <InlineMath math="0" /> のどんな近傍でも恒等的に <InlineMath math="0" /> ではなく、Proposition 5.4-1 (2) より <InlineMath math="0" /> はある有限の位数 <InlineMath math="m" /> の零点である。<InlineMath math="f(0) = f'(0) = 0" /> より <InlineMath math="m \ge 2" /> である。Proposition 5.4-1 (1) より <InlineMath math="f(z) = z^m h(z)" />（<InlineMath math="h" /> は <InlineMath math="\mathbb{D}" /> 上で正則）と書けるので、<InlineMath math="g(z) = z^{m-1}h(z)" /> は <InlineMath math="\mathbb{D}" /> 上で正則で、<InlineMath math="g(0) = 0" />、<InlineMath math="z \neq 0" /> で <InlineMath math="g(z) = f(z)/z" /> である。</p>
                        <p className="mt-2">シュワルツの補題（Theorem 5.3-2）より <InlineMath math="|f(z)| \le |z|" /> なので、<InlineMath math="z \neq 0" /> で <InlineMath math="|g(z)| \le 1" /> であり、<InlineMath math="g(0) = 0" /> と合わせて <InlineMath math="\mathbb{D}" /> 上で <InlineMath math="|g| \le 1" /> である。もしある <InlineMath math="z_0 \in \mathbb{D}" /> で <InlineMath math="|g(z_0)| = 1" /> なら、<InlineMath math="|g|" /> は <InlineMath math="\mathbb{D}" /> 上の最大値を内部の点でとるので、最大値原理（Theorem 5.3-1）より <InlineMath math="g" /> は定数であり、<InlineMath math="g(0) = 0" /> と矛盾する。よって <InlineMath math="\mathbb{D}" /> 上で <InlineMath math="|g| < 1" /> である。</p>
                        <p className="mt-2"><InlineMath math="g" /> にシュワルツの補題を適用すると <InlineMath math="|g(z)| \le |z|" /> であり、<InlineMath math="z \neq 0" /> で <InlineMath math="|f(z)| = |z||g(z)| \le |z|^2" /> である。<InlineMath math="z = 0" /> では両辺とも <InlineMath math="0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
