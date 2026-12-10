import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_5_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>集合値写像 <InlineMath math="T : \mathbb{R}^n \rightrightarrows \mathbb{R}^n" /> が単調であること、極大単調であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>単調とは、<InlineMath math="u \in Tx" />、<InlineMath math="v \in Ty" /> ならば <InlineMath math="\langle u - v, x - y\rangle \ge 0" /> となることである。極大単調とは、単調で、グラフがより大きい単調作用素のグラフに真に含まれないことである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="\mathbb{R}" /> 上の <InlineMath math="T = \partial|\cdot|" /> のレゾルベント <InlineMath math="(I + T)^{-1}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in p + \partial|p|" /> を解くと、<InlineMath math="x > 1" /> で <InlineMath math="p = x - 1" />、<InlineMath math="x < -1" /> で <InlineMath math="p = x + 1" />、<InlineMath math="|x| \le 1" /> で <InlineMath math="p = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>行列 <InlineMath math="M" /> を、第1行 <InlineMath math="(1, -2)" />、第2行 <InlineMath math="(2, 0)" /> とする。<InlineMath math="x \mapsto Mx" /> が単調かどうか調べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle Md, d\rangle = d_1^2 \ge 0" /> なので単調である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>前の問題の <InlineMath math="M" /> について、<InlineMath math="(I + M)^{-1}(3, 0)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2p_1 - 2p_2 = 3" />、<InlineMath math="2p_1 + p_2 = 0" /> を解くと、<InlineMath math="p = (1/2, -1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="\mathbb{R}" /> 上の関数で、<InlineMath math="x < 0" /> で <InlineMath math="0" />、<InlineMath math="x \ge 0" /> で <InlineMath math="1" /> となる <InlineMath math="F" /> は単調だが極大でないことを示し、極大単調な拡張を与えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> は非減少なので単調である。点 <InlineMath math="(0, 1/2)" /> はグラフのすべての点と単調性の不等式を満たすが、グラフにない。拡張は、<InlineMath math="x < 0" /> で <InlineMath math="\{0\}" />、<InlineMath math="0" /> で <InlineMath math="[0,1]" />、<InlineMath math="x > 0" /> で <InlineMath math="\{1\}" /> とする作用素である。これは <InlineMath math="\max\{x,0\}" /> の劣微分なので、極大単調である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="C = [0, \infty)" />、<InlineMath math="F(x) = x - a" /> とする。<InlineMath math="0 \in F(x) + N_C(x)" /> の解を <InlineMath math="a" /> に応じて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x > 0" /> では <InlineMath math="N_C = \{0\}" /> なので <InlineMath math="x = a" />（<InlineMath math="a > 0" />）である。<InlineMath math="x = 0" /> では <InlineMath math="0 \in -a + (-\infty, 0]" />、すなわち <InlineMath math="a \le 0" /> である。解は <InlineMath math="x = \max\{a, 0\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="T = I" />（<InlineMath math="\mathbb{R}^n" />）のフィッツパトリック関数</p>
                    <BlockMath math="F(x,u) = \sup_{y}(\langle x, y\rangle + \langle y, u\rangle - \|y\|^2)" />
                    <p>を計算し、<InlineMath math="F(x,u) \ge \langle x,u\rangle" /> と等号条件を確かめよ。</p>
                    <ExerciseSolution>
                        <p>上限は <InlineMath math="y = (x+u)/2" /> で達成され、<InlineMath math="F = \|x+u\|^2/4" /> である。<InlineMath math="F - \langle x,u\rangle = \|x-u\|^2/4 \ge 0" /> で、等号は <InlineMath math="u = x" />、すなわち <InlineMath math="(x,u)" /> がグラフ上にあるときである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="T" /> を単調作用素とし、<InlineMath math="\mathrm{ran}(I + T) = \mathbb{R}^n" /> とする。<InlineMath math="T" /> が極大単調であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x,u)" /> が、すべての <InlineMath math="v \in Ty" /> で <InlineMath math="\langle u - v, x - y\rangle \ge 0" /> を満たすとする。仮定より <InlineMath math="x + u \in y + Ty" /> となる <InlineMath math="y" /> があり、<InlineMath math="v = x + u - y \in Ty" /> である。このとき <InlineMath math="u - v = y - x" /> なので</p>
                        <BlockMath math="0 \le \langle u - v, x - y\rangle = -\|x - y\|^2" />
                        <p>となる。よって <InlineMath math="y = x" />、<InlineMath math="v = u" />、すなわち <InlineMath math="u \in Tx" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="T" /> を極大単調とする。<InlineMath math="\mathrm{zer}\,T = \{x \mid 0 \in Tx\}" /> が閉凸集合であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>極大性より、<InlineMath math="0 \in Tx" /> は、すべての <InlineMath math="v \in Ty" /> で <InlineMath math="\langle 0 - v, x - y\rangle \ge 0" />、すなわち <InlineMath math="\langle v, y - x\rangle \ge 0" /> となることと同値である（必要性は単調性、十分性は極大性）。各 <InlineMath math="(y,v)" /> に対し、この条件を満たす <InlineMath math="x" /> の集合は閉半空間か全空間か空集合で、いずれも閉凸である。共通部分も閉凸である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="F : \mathbb{R}^n \to \mathbb{R}^n" /> が連続で <InlineMath math="\mu" />-強単調ならば、<InlineMath math="F(x) = w" /> はすべての <InlineMath math="w" /> に対してただ1つの解をもつことを証明せよ。連続な単調写像が極大単調であることと、ミンティの定理は用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F - w" /> も連続で強単調なので、<InlineMath math="w = 0" /> としてよい。<InlineMath math="F" /> は極大単調なので、<InlineMath math="\varepsilon > 0" /> に対し、ミンティの定理を <InlineMath math="F/\varepsilon" /> に使うと <InlineMath math="\varepsilon x_\varepsilon + F(x_\varepsilon) = 0" /> となる <InlineMath math="x_\varepsilon" /> がある。強単調性より</p>
                        <BlockMath math="\langle -\varepsilon x_\varepsilon - F(0), x_\varepsilon\rangle \ge \mu\|x_\varepsilon\|^2" />
                        <p>なので <InlineMath math="\|x_\varepsilon\| \le \|F(0)\|/\mu" /> である。部分列で <InlineMath math="x_\varepsilon \to \bar{x}" />（<InlineMath math="\varepsilon \to 0" />）とすると、連続性より <InlineMath math="F(\bar{x}) = 0" /> である。解が2つあれば、強単調性の不等式の左辺が <InlineMath math="0" /> になるので一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
