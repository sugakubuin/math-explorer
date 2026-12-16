import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>バナッハ空間の定義を述べよ。また、完備でないノルム空間の例を1つ挙げよ。</p>
                    <ExerciseSolution>
                        <p>すべてのコーシー列が収束するノルム空間をバナッハ空間という（Definition 2.1-1）。例えば、有限個の項を除いて <InlineMath math="0" /> の数列全体 <InlineMath math="c_{00}" /> に一様ノルムを与えた空間は完備でない（Example 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>ノルム空間が完備であることを、級数の言葉で言い換えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \sum_k \|x_k\| < \infty" /> を満たす級数 <InlineMath math="\displaystyle \sum_k x_k" /> がすべて収束することと同値である（Theorem 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>シャウダー基底の定義を述べ、ハメル基底との違いを説明せよ。</p>
                    <ExerciseSolution>
                        <p>点列 <InlineMath math="(e_n)" /> で、任意の <InlineMath math="x" /> が <InlineMath math="\displaystyle x = \sum_{n=1}^\infty \alpha_n e_n" />（ノルム収束）とただ1通りに表されるものである（Definition 2.4-1）。ハメル基底は有限1次結合だけを許すのに対し、シャウダー基底は無限級数の極限を許す。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="C^1[0,1]" /> にノルム <InlineMath math="\|f\|_\infty" /> を与えた空間は完備でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_n(t) = \sqrt{(t - 1/2)^2 + 1/n}" /> は <InlineMath math="C^1[0,1]" /> に属する。<InlineMath math="f(t) = |t - 1/2|" /> に対して <InlineMath math="0 \le f_n - f \le 1/\sqrt{n}" /> なので <InlineMath math="f_n \to f" /> は一様収束であり、<InlineMath math="(f_n)" /> はコーシー列である。しかし <InlineMath math="f" /> は <InlineMath math="t = 1/2" /> で微分できないので <InlineMath math="C^1[0,1]" /> に属さない。極限は一意なので、<InlineMath math="(f_n)" /> は <InlineMath math="C^1[0,1]" /> の中で収束しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="T : C[0,1] \to C[0,1]" /> を <InlineMath math="\displaystyle (Tu)(t) = t + \frac12 \int_0^1 u(s)\,ds" /> で定める。<InlineMath math="T" /> が縮小写像であることを示し、不動点を求めよ。</p>
                    <ExerciseSolution>
                        <p>一様ノルムで</p>
                        <BlockMath math="\|Tu - Tv\|_\infty \le \frac12 \|u - v\|_\infty" />
                        <p>なので縮小写像である。不動点は <InlineMath math="u(t) = t + c" /> の形で、<InlineMath math="\displaystyle c = \frac12\int_0^1 (s + c)\,ds = \frac14 + \frac{c}{2}" /> より <InlineMath math="c = 1/2" /> である。よって <InlineMath math="u(t) = t + 1/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="M = \{ x \in \ell^\infty \mid x_1 = x_2 = 0 \}" /> とする。商空間 <InlineMath math="\ell^\infty / M" /> の商ノルムを求め、<InlineMath math="\mathbb{K}^2" /> のどのノルムと同じになるかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m \in M" /> は第3成分以降を自由に選べるので、<InlineMath math="x - m" /> の第3成分以降はすべて <InlineMath math="0" /> にできる。第1、第2成分は変えられないので</p>
                        <BlockMath math="\|x + M\| = \max(|x_1|, |x_2|)" />
                        <p>となる。したがって <InlineMath math="\ell^\infty/M" /> は <InlineMath math="(\mathbb{K}^2, \|\cdot\|_\infty)" /> と等長同型である（Definition 2.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="x_0 = 1" />、<InlineMath math="x_{n+1} = \cos x_n" /> で定まる点列が、方程式 <InlineMath math="x = \cos x" /> のただ1つの解に収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = [0,1]" /> は閉区間で、<InlineMath math="\cos" /> は <InlineMath math="F" /> を <InlineMath math="[\cos 1, 1] \subset F" /> に写す。平均値の定理より、<InlineMath math="F" /> 上で <InlineMath math="|\cos x - \cos y| \le (\sin 1)|x - y|" /> であり、<InlineMath math="\sin 1 < 1" /> なので縮小写像である。Theorem 2.5-1 より不動点がただ1つあり、点列はそれに収束する。<InlineMath math="\mathbb{R}" /> 全体の解は <InlineMath math="|x| = |\cos x| \le 1" /> かつ <InlineMath math="x = \cos x \ge \cos 1 > 0" /> を満たすので <InlineMath math="F" /> に属し、解はこれだけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="X" /> をノルム空間、<InlineMath math="M" /> を閉部分空間とする。<InlineMath math="M" /> と <InlineMath math="X/M" /> がともに完備ならば、<InlineMath math="X" /> は完備であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x_n)" /> を <InlineMath math="X" /> のコーシー列とする。<InlineMath math="\|x_m + M - (x_n + M)\| \le \|x_m - x_n\|" /> なので <InlineMath math="(x_n + M)" /> は <InlineMath math="X/M" /> のコーシー列であり、ある <InlineMath math="x + M" /> に収束する。商ノルムの定義から、<InlineMath math="m_n \in M" /> を <InlineMath math="\|x_n - x - m_n\| \le \|x_n - x + M\| + 1/n" /> となるようにとれる。右辺は <InlineMath math="0" /> に収束するので <InlineMath math="x_n - x - m_n \to 0" /> である。このとき <InlineMath math="m_n = (x_n - x) - (x_n - x - m_n)" /> はコーシー列となり、<InlineMath math="M" /> の完備性から <InlineMath math="m_n \to m \in M" /> となる。よって <InlineMath math="x_n \to x + m" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="K : [0,1]^2 \to \mathbb{R}" /> を連続、<InlineMath math="g \in C[0,1]" /> とする。ヴォルテラ型積分方程式 <InlineMath math="\displaystyle u(t) = g(t) + \int_0^t K(t,s)u(s)\,ds" /> は <InlineMath math="C[0,1]" /> にただ1つの解をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle (Tu)(t) = g(t) + \int_0^t K(t,s)u(s)\,ds" /> とおき、<InlineMath math="M = \max |K|" /> とする。帰納法で</p>
                        <BlockMath math="\begin{aligned} &|(T^n u)(t) - (T^n v)(t)| \\ &\quad \le \frac{M^n t^n}{n!}\|u - v\|_\infty \end{aligned}" />
                        <p>を示す。<InlineMath math="n = 0" /> は明らかに成り立つ。<InlineMath math="n" /> で成り立てば、<InlineMath math="n+1" /> の左辺は <InlineMath math="\displaystyle \int_0^t M \cdot M^n s^n/n!\,ds\,\|u-v\|_\infty" /> 以下であり、これは右辺の <InlineMath math="n+1" /> の式に等しい。<InlineMath math="M^n/n! \to 0" /> なので、大きい <InlineMath math="n" /> で <InlineMath math="T^n" /> は縮小写像である。Corollary 2.5-1 より不動点がただ1つ存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>無限次元バナッハ空間 <InlineMath math="X" /> の閉部分空間の増加列 <InlineMath math="M_1 \subset M_2 \subset \cdots" /> が <InlineMath math="\displaystyle X = \bigcup_n M_n" /> を満たすならば、ある <InlineMath math="n" /> で <InlineMath math="M_n = X" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> は完備距離空間なので、ベールのカテゴリー定理（2-5 位相空間論 の Theorem 10.6-1）より、内点をもたない閉集合の可算和にはならない。<InlineMath math="\displaystyle X = \bigcup_n M_n" /> で各 <InlineMath math="M_n" /> は閉なので、ある <InlineMath math="M_n" /> は内点をもつ。内点をもつ部分空間は全体に一致する（Proposition 1.3-3 (2)）。したがって <InlineMath math="M_n = X" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
