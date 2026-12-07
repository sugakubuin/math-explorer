import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter11() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="11" number={1}>
                    <p>セミノルム族が分離的であることの定義を述べ、その位相がもつ分離性を答えよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="p" /> で <InlineMath math="p(x) = 0" /> ならば <InlineMath math="x = 0" /> となることである。このとき位相はハウスドルフになる（Proposition 11.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={2}>
                    <p>フレシェ空間の定義を述べ、バナッハ空間でない例を1つ挙げよ。</p>
                    <ExerciseSolution>
                        <p>可算個のセミノルムで位相が定まる完備な局所凸空間である。<InlineMath math="C^\infty[0,1]" />、<InlineMath math="C(\mathbb{R})" />、急減少関数の空間 <InlineMath math="\mathcal{S}" /> などはノルム化できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={3}>
                    <p>局所凸空間の位相がノルムで定まるための条件を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0" /> の有界な近傍が存在することである（Theorem 11.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="11" number={4}>
                    <p><InlineMath math="C^\infty[0,1]" /> にセミノルム <InlineMath math="\displaystyle p_k(f) = \max_{j\le k}\sup|f^{(j)}|" /> を与える。<InlineMath math="f_n(t) = \sin(nt)/n^2" /> はこの空間で <InlineMath math="0" /> に収束するか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p_0(f_n) \le 1/n^2" />、<InlineMath math="p_1(f_n) \le 1/n" /> はともに <InlineMath math="0" /> に収束するが、<InlineMath math="f_n'' = -\sin(nt)" /> は一様に <InlineMath math="0" /> に収束しない。よって <InlineMath math="p_2(f_n) \not\to 0" /> であり、収束しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={5}>
                    <p><InlineMath math="C(\mathbb{R})" /> の広義一様収束の位相で、汎関数 <InlineMath math="\displaystyle u(f) = \int_{-2}^3 f(t)\,dt" /> が連続であることを、セミノルムの不等式で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle p_3(f) = \max_{[-3,3]}|f|" /> を使うと <InlineMath math="|u(f)| \le 5\,p_3(f)" /> である。Theorem 11.1-1 より連続である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={6}>
                    <p><InlineMath math="\mathcal{S}(\mathbb{R})" /> に <InlineMath math="f(x) = e^{-x^2}" /> が属することを確かめ、<InlineMath math="\sup|x f(x)|" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^{(k)}" /> は多項式と <InlineMath math="e^{-x^2}" /> の積なので、<InlineMath math="x^mf^{(k)}" /> は有界で、<InlineMath math="f \in \mathcal{S}" /> である。<InlineMath math="xe^{-x^2}" /> の微分 <InlineMath math="(1-2x^2)e^{-x^2}" /> が <InlineMath math="0" /> になる <InlineMath math="x = 1/\sqrt{2}" /> で最大となり、値は <InlineMath math="e^{-1/2}/\sqrt{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={7}>
                    <p><InlineMath math="\ell^2" /> の正規直交列 <InlineMath math="(e_n)" /> に対し、<InlineMath math="0" /> が集合 <InlineMath math="\{e_n\}" /> の凸包のノルム閉包に属することを、弱収束を使って確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e_n \rightharpoonup 0" /> なので <InlineMath math="0" /> は凸包の弱閉包に属する。Corollary 11.3-2 より凸集合の弱閉包とノルム閉包は一致する。実際、<InlineMath math="(e_1 + \cdots + e_n)/n" /> のノルムは <InlineMath math="1/\sqrt{n} \to 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="11" number={8}>
                    <p>局所凸空間 <InlineMath math="X" /> の位相が分離的なセミノルムの列 <InlineMath math="(p_k)" /> で定まり、単調（<InlineMath math="p_k \le p_{k+1}" />）とする。線形汎関数 <InlineMath math="f" /> が連続であることは、ある <InlineMath math="k" /> と <InlineMath math="C" /> で <InlineMath math="|f(x)| \le Cp_k(x)" /> となることと同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>不等式があれば Theorem 11.1-1 より連続である。逆に連続ならば、<InlineMath math="\displaystyle |f(x)| \le C\max_{i\le n}p_{k_i}(x)" /> となる <InlineMath math="C" /> と <InlineMath math="k_1,\ldots,k_n" /> がある。<InlineMath math="k = \max k_i" /> とすると、単調性より <InlineMath math="p_{k_i} \le p_k" /> なので <InlineMath math="|f(x)| \le Cp_k(x)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={9}>
                    <p>無限次元ノルム空間 <InlineMath math="X" /> の弱位相はノルム化できないことを示せ。</p>
                    <ExerciseSolution>
                        <p>弱位相がノルム化できると仮定する。<InlineMath math="0" /> の有界な弱近傍があり、それは <InlineMath math="V = \{x \mid |f_i(x)| < \varepsilon \ (i \le n)\}" /> の形の集合を含むとしてよい。<InlineMath math="X" /> は無限次元なので、<InlineMath math="\displaystyle \bigcap_i\mathrm{Ker}\,f_i" /> は <InlineMath math="0" /> でない元 <InlineMath math="z" /> をもつ。すべての <InlineMath math="t" /> で <InlineMath math="tz \in V" /> である。ハーン＝バナッハの定理より <InlineMath math="f(z) \ne 0" /> となる <InlineMath math="f \in X^\ast" /> があり、セミノルム <InlineMath math="|f|" /> は <InlineMath math="V" /> 上で有界でない。これは <InlineMath math="V" /> の有界性に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={10}>
                    <p><InlineMath math="X" /> をフレシェ空間、<InlineMath math="f_n" /> を <InlineMath math="X" /> 上の連続線形汎関数の列とし、各 <InlineMath math="x" /> で <InlineMath math="\displaystyle f(x) = \lim f_n(x)" /> が存在するとする。<InlineMath math="f" /> も連続な線形汎関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> の線形性は極限の線形性から従う。各 <InlineMath math="x" /> で <InlineMath math="(f_n(x))" /> は収束するので有界である。一様有界性原理（Theorem 11.2-3）より、<InlineMath math="C" /> と <InlineMath math="k_1,\ldots,k_m" /> があって <InlineMath math="\displaystyle |f_n(x)| \le C\max_ip_{k_i}(x)" /> がすべての <InlineMath math="n" /> で成り立つ。<InlineMath math="n \to \infty" /> とすると <InlineMath math="\displaystyle |f(x)| \le C\max_ip_{k_i}(x)" /> となり、Theorem 11.1-1 より <InlineMath math="f" /> は連続である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
