import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_16_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p><InlineMath math="\alpha = \sqrt{3}" /> と、<InlineMath math="|\alpha - p/q| \leq 1" /> を満たす有理数 <InlineMath math="p/q" /> に対して、<InlineMath math="|\alpha - p/q| > 1/(5 q^2)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|p^2 - 3 q^2| \geq 1" /> である。<InlineMath math="|\sqrt{3} + p/q| \leq 2 \sqrt{3} + 1 < 5" /> だから</p>
                        <BlockMath math="\left| \sqrt{3} - \frac{p}{q} \right| = \frac{|3q^2 - p^2|}{q^2 |\sqrt{3} + p/q|} > \frac{1}{5 q^2}" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="f(u) = u^2" /> について、<InlineMath math="\displaystyle I(t) = \int_0^t e^{t-u} f(u) \, du" /> を求めよ（Lemma 7.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = f + f' + f'' = u^2 + 2u + 2" /> である。公式より</p>
                        <BlockMath math="I(t) = 2 e^t - t^2 - 2t - 2" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="\sqrt{2} + \sqrt{5}" />、<InlineMath math="e^2" />、<InlineMath math="\log 3" /> のそれぞれが、代数的数か超越数かを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{2} + \sqrt{5}" /> は代数的数の和で、代数的数である。<InlineMath math="e^2" /> は、<InlineMath math="0" /> でない代数的数 <InlineMath math="2" /> の指数だから超越数である。<InlineMath math="\log 3" /> が代数的なら、<InlineMath math="0" /> でないので <InlineMath math="e^{\log 3} = 3" /> が超越数になり矛盾する。よって超越数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\displaystyle \sum_{k=1}^{\infty} 2^{-k!}" /> がリウヴィル数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 項までの部分和は <InlineMath math="p/q" />（<InlineMath math="q = 2^{n!}" />）と書ける。残りは正で <InlineMath math="2 \cdot 2^{-(n+1)!}" /> 以下である。<InlineMath math="n \geq 2" /> なら <InlineMath math="2^{n!} > 2" /> だから、これは <InlineMath math="2^{-n \cdot n!} = q^{-n}" /> より小さい。<InlineMath math="n = 1" /> の条件は <InlineMath math="n = 2" /> の分数で満たされる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="\pi^2 + \pi + 1" /> が超越数であることを示せ。</p>
                    <ExerciseSolution>
                        <p>これが代数的数 <InlineMath math="\beta" /> なら、<InlineMath math="\pi" /> は方程式 <InlineMath math="x^2 + x + 1 - \beta = 0" /> の根である。代数的数を係数とする方程式の根は代数的数だから、<InlineMath math="\pi" /> が代数的になる。これは <InlineMath math="\pi" /> の超越性に反する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="x^4 - 2 y^4 = 7" /> の整数解が有限個であることと、<InlineMath math="x^2 - 2 y^2 = 1" /> の整数解が無限にあることを説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t^4 - 2" /> はアイゼンシュタインの判定法より既約で、次数は <InlineMath math="4" /> だから、トゥエの定理により前者の解は有限個である。後者は <InlineMath math="(3, 2)" /> が解で、<InlineMath math="(x, y)" /> が解なら <InlineMath math="(3x + 4y, 2x + 3y)" /> も解である。<InlineMath math="x, y > 0" /> なら値は増え続けるので、解は無限にある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="\cos 1" /> が超越数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\beta = \cos 1" /> が代数的とする。オイラーの公式より</p>
                        <BlockMath math="e^{i} + e^{-i} - 2 \beta \, e^{0} = 0" />
                        <p className="mt-2">である。指数 <InlineMath math="i, -i, 0" /> は相異なる代数的数で、係数の <InlineMath math="1, 1" /> は <InlineMath math="0" /> でない。<InlineMath math="\beta \neq 0" /> の場合は、リンデマン・ワイエルシュトラスの定理に反する。<InlineMath math="\beta = 0" /> の場合も、2項の関係 <InlineMath math="e^{i} + e^{-i} = 0" /> が定理に反する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="\alpha \neq 0" /> が代数的数で <InlineMath math="\tan \alpha" /> が定義されるとき、<InlineMath math="\tan \alpha" /> は超越数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t = \tan \alpha" /> が代数的とする。<InlineMath math="t = \pm i" /> は正接の値にならないので</p>
                        <BlockMath math="e^{2 i \alpha} = \frac{1 + i t}{1 - i t}" />
                        <p className="mt-2">が成り立ち、右辺は代数的数である。一方 <InlineMath math="2 i \alpha" /> は <InlineMath math="0" /> でない代数的数だから、左辺は超越数である。これは矛盾する。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={9}>
                    <p>代数的数 <InlineMath math="\alpha \neq 0, 1" /> に対して、<InlineMath math="e^{\beta} = \alpha" /> を満たすどの複素数 <InlineMath math="\beta" /> も超越数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\beta" /> が代数的とする。<InlineMath math="\alpha \neq 1" /> だから <InlineMath math="\beta \neq 0" /> である。このとき、代数的数の指数の超越性より <InlineMath math="e^{\beta}" /> は超越数である。しかし <InlineMath math="e^{\beta} = \alpha" /> は代数的数だから矛盾する。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={10}>
                    <p>ロスの定理を使って、<InlineMath math="\displaystyle \alpha = \sum_{k=0}^{\infty} 2^{-3^k}" /> が超越数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>2進展開で <InlineMath math="1" /> の間隔が限りなく広がるので、展開は周期的でなく、<InlineMath math="\alpha" /> は無理数である。<InlineMath math="n" /> 項までの部分和を <InlineMath math="p/q" />（<InlineMath math="q = 2^{3^n}" />）とする。分子は奇数だから既約である。残りは</p>
                        <BlockMath math="0 < \alpha - \frac{p}{q} \leq 2 \cdot 2^{-3^{n+1}} = \frac{2}{q^3}" />
                        <p className="mt-2">を満たす。<InlineMath math="n \geq 1" /> では <InlineMath math="q > 4" /> だから、右辺は <InlineMath math="q^{-5/2}" /> より小さい。このような分数が無限にある。<InlineMath math="\alpha" /> が代数的無理数なら、ロスの定理に反する。よって超越数である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
