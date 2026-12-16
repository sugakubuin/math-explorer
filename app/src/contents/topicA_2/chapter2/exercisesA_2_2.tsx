import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_2_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>形式的冪級数 <InlineMath math="\displaystyle A = \sum_{n \ge 0} a_n x^n" /> が逆元（<InlineMath math="AB = 1" /> となる <InlineMath math="B" />）をもつための必要十分条件を述べよ。また、<InlineMath math="1 - x" /> の逆元を求めよ。</p>
                    <ExerciseSolution>
                        <p>必要十分条件は、定数項が <InlineMath math="0" /> でないこと、すなわち <InlineMath math="a_0 \ne 0" /> である（Proposition 2.1-1）。</p>
                        <p className="mt-4"><InlineMath math="\displaystyle G = \sum_{n \ge 0} x^n" /> とおくと、<InlineMath math="(1 - x)G" /> の <InlineMath math="x^0" /> の係数は <InlineMath math="1" />、<InlineMath math="n \ge 1" /> での <InlineMath math="x^n" /> の係数は <InlineMath math="1 - 1 = 0" /> である。よって <InlineMath math="(1 - x)G = 1" /> で、逆元は次のとおりである。</p>
                        <BlockMath math="\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \cdots" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>カタラン数 <InlineMath math="C_n" /> を定める漸化式を述べ、<InlineMath math="C_0" /> から <InlineMath math="C_4" /> までを求めよ。</p>
                    <ExerciseSolution>
                        <p>カタラン数は次の漸化式で定まる（Definition 2.2-2）。</p>
                        <BlockMath math="C_0 = 1, \qquad C_{n+1} = \sum_{k=0}^{n}C_k C_{n-k}" />
                        <p>これを順に使うと、次のようになる。</p>
                        <BlockMath math="\begin{aligned} C_1 &= C_0C_0 = 1, \\ C_2 &= C_0C_1 + C_1C_0 = 2, \\ C_3 &= 2 + 1 + 2 = 5, \\ C_4 &= 5 + 2 + 2 + 5 = 14 \end{aligned}" />
                        <p>ここで <InlineMath math="C_3 = C_0C_2 + C_1C_1 + C_2C_0" />、<InlineMath math="C_4 = C_0C_3 + C_1C_2 + C_2C_1 + C_3C_0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>数列 <InlineMath math="(a_n)_{n \ge 0}" /> の指数型母関数の定義を述べよ。また、すべての項が <InlineMath math="1" /> の数列の指数型母関数を答えよ。</p>
                    <ExerciseSolution>
                        <p>次の形式的冪級数を、数列 <InlineMath math="(a_n)" /> の指数型母関数という（Definition 2.4-1）。</p>
                        <BlockMath math="\hat{A}(x) = \sum_{n \ge 0}a_n\frac{x^n}{n!}" />
                        <p><InlineMath math="a_n = 1" /> のときは <InlineMath math="\displaystyle \sum_{n \ge 0}\frac{x^n}{n!} = e^x" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>数列 <InlineMath math="(a_n)" /> を <InlineMath math="a_0 = 1" />、<InlineMath math="a_{n+1} = 2a_n + 1" />（<InlineMath math="n \ge 0" />）で定める。母関数を求め、それを使って一般項を求めよ。</p>
                    <ExerciseSolution>
                        <p>母関数を <InlineMath math="A" /> とし、ずらした数列 <InlineMath math="(a_{n+1})" /> の母関数を <InlineMath math="A_1" /> とする。漸化式から、級数として次が成り立つ。</p>
                        <BlockMath math="A_1 = 2A + \frac{1}{1 - x}" />
                        <p>両辺に <InlineMath math="x" /> を掛け、<InlineMath math="xA_1 = A - a_0 = A - 1" />（Proposition 2.1-4 (1)）を使うと、次を得る。</p>
                        <BlockMath math="\begin{aligned} A - 1 &= 2xA + \frac{x}{1 - x}, \\ (1 - 2x)A &= 1 + \frac{x}{1 - x} = \frac{1}{1 - x} \end{aligned}" />
                        <p><InlineMath math="1 - 2x" /> は定数項が <InlineMath math="1" /> なので逆元をもち（Proposition 2.1-1）、次のようになる。</p>
                        <BlockMath math="A = \frac{1}{(1 - x)(1 - 2x)} = \frac{2}{1 - 2x} - \frac{1}{1 - x}" />
                        <p>最後の等号は、<InlineMath math="2(1 - x) - (1 - 2x) = 1" /> から確かめられる。<InlineMath math="\displaystyle \frac{1}{1 - ax} = \sum_n a^n x^n" />（Proposition 2.1-5 で <InlineMath math="m = 1" />）より、係数を比べて次を得る。</p>
                        <BlockMath math="a_n = 2 \cdot 2^n - 1 = 2^{n+1} - 1" />
                        <p>実際、<InlineMath math="a_0 = 1" />、<InlineMath math="a_1 = 3" />、<InlineMath math="a_2 = 7" /> で、漸化式と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>数列 <InlineMath math="(a_n)" /> が <InlineMath math="a_0 = 2" />、<InlineMath math="a_1 = 1" />、<InlineMath math="a_{n+2} = a_{n+1} + 2a_n" />（<InlineMath math="n \ge 0" />）をみたすとき、一般項を求めよ。ただし、<InlineMath math="a_{n+2} = p\,a_{n+1} + q\,a_n" /> で <InlineMath math="t^2 - pt - q = 0" /> が相異なる実数解 <InlineMath math="\alpha, \beta" /> をもつとき、次が成り立つことを用いてよい。（Theorem 2.2-2）</p>
                    <BlockMath math="a_n = \frac{a_1 - \beta a_0}{\alpha - \beta}\alpha^n + \frac{\alpha a_0 - a_1}{\alpha - \beta}\beta^n" />
                    <ExerciseSolution>
                        <p><InlineMath math="p = 1" />、<InlineMath math="q = 2" /> で、<InlineMath math="t^2 - t - 2 = (t - 2)(t + 1)" /> なので、<InlineMath math="\alpha = 2" />、<InlineMath math="\beta = -1" /> とする。<InlineMath math="\alpha - \beta = 3" /> である。係数は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} \frac{a_1 - \beta a_0}{\alpha - \beta} &= \frac{1 + 2}{3} = 1, \\ \frac{\alpha a_0 - a_1}{\alpha - \beta} &= \frac{4 - 1}{3} = 1 \end{aligned}" />
                        <p>よって <InlineMath math="a_n = 2^n + (-1)^n" /> である。確認として、<InlineMath math="a_2 = a_1 + 2a_0 = 5" /> と <InlineMath math="2^2 + 1 = 5" /> は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>(1) <InlineMath math="(0,0)" /> から <InlineMath math="(4,4)" /> までのディック経路（右へ1、上へ1の歩みだけでたどり、通る点がすべて <InlineMath math="y \le x" /> をみたす道）の個数を、単調格子路の個数から悪い道の個数を引く公式で求めよ。</p>
                    <p>(2) 凸六角形の三角形分割の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) ディック経路の個数は <InlineMath math="\binom{2n}{n} - \binom{2n}{n+1}" /> である（Theorem 2.3-2）。<InlineMath math="n = 4" /> とすると、次のようになる。</p>
                        <BlockMath math="\binom{8}{4} - \binom{8}{5} = 70 - 56 = 14" />
                        <p className="mt-4">(2) 凸 <InlineMath math="(n+2)" /> 角形の三角形分割の個数は <InlineMath math="C_n" /> である（Proposition 2.3-2）。六角形は <InlineMath math="n = 4" /> の場合なので、個数は <InlineMath math="C_4 = 14" /> である（問題 2.2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>ベル数 <InlineMath math="B_n" />（<InlineMath math="[n]" /> の分割の総数）は、<InlineMath math="B_0 = 1" /> と次の漸化式をみたす。これを使って <InlineMath math="B_1" /> から <InlineMath math="B_5" /> までを求めよ。（Theorem 2.5-1）</p>
                    <BlockMath math="B_{n+1} = \sum_{k=0}^{n}\binom{n}{k}B_k" />
                    <ExerciseSolution>
                        <p>漸化式に <InlineMath math="n = 0, 1, 2, 3, 4" /> を順に代入する。</p>
                        <BlockMath math="\begin{aligned} B_1 &= B_0 = 1, \\ B_2 &= B_0 + B_1 = 2, \\ B_3 &= 1 + 2 \cdot 1 + 2 = 5, \\ B_4 &= 1 + 3 \cdot 1 + 3 \cdot 2 + 5 = 15, \\ B_5 &= 1 + 4 + 6 \cdot 2 + 4 \cdot 5 + 15 \\ &= 52 \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="[n]" /> の下上型の交互順列（<InlineMath math="w_1 > w_2 < w_3 > \cdots" /> と大小が交互に入れ替わる順列）の個数 <InlineMath math="E_n" /> は、<InlineMath math="E_0 = E_1 = 1" /> と、<InlineMath math="n \ge 1" /> で次の漸化式をみたす。これを使って <InlineMath math="E_2" /> から <InlineMath math="E_5" /> までを求めよ。（Proposition 2.6-2）</p>
                    <BlockMath math="2E_{n+1} = \sum_{k=0}^{n}\binom{n}{k}E_k E_{n-k}" />
                    <ExerciseSolution>
                        <p><InlineMath math="n = 1, 2, 3, 4" /> を順に代入する。</p>
                        <BlockMath math="\begin{aligned} 2E_2 &= 1 + 1 = 2, \\ 2E_3 &= 1 + 2 + 1 = 4, \\ 2E_4 &= 2 + 3 + 3 + 2 = 10, \\ 2E_5 &= 5 + 8 + 6 + 8 + 5 = 32 \end{aligned}" />
                        <p>たとえば <InlineMath math="n = 4" /> の右辺は、<InlineMath math="E_0E_4 + 4E_1E_3 + 6E_2E_2 + 4E_3E_1 + E_4E_0" /> である。よって <InlineMath math="E_2 = 1" />、<InlineMath math="E_3 = 2" />、<InlineMath math="E_4 = 5" />、<InlineMath math="E_5 = 16" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={9}>
                    <p>フィボナッチ数 <InlineMath math="F_n" />（<InlineMath math="F_0 = 0" />、<InlineMath math="F_1 = 1" />、<InlineMath math="F_{n+2} = F_{n+1} + F_n" />）について、すべての <InlineMath math="n \ge 0" /> で次が成り立つことを、母関数を用いて示せ。ただし、母関数が <InlineMath math="\displaystyle \sum_n F_n x^n = \frac{x}{1 - x - x^2}" /> であることは用いてよい。</p>
                    <BlockMath math="F_0 + F_1 + \cdots + F_n = F_{n+2} - 1" />
                    <ExerciseSolution>
                        <p><InlineMath math="F = \dfrac{x}{1 - x - x^2}" />（Theorem 2.2-1）とし、<InlineMath math="s_n = F_0 + \cdots + F_n" /> とおく。部分和の母関数は <InlineMath math="F/(1 - x)" /> である（Proposition 2.1-4 (2)）。よって、<InlineMath math="\displaystyle S = \sum_n s_n x^n" /> について次が成り立つ。</p>
                        <BlockMath math="x^2 S = \frac{x^3}{(1 - x)(1 - x - x^2)}" />
                        <p className="mt-4">次に、<InlineMath math="\displaystyle H = \sum_n (F_{n+2} - 1)x^n" /> とおく。<InlineMath math="x^2 H" /> は、<InlineMath math="n \ge 2" /> での <InlineMath math="x^n" /> の係数が <InlineMath math="F_n - 1" /> で、<InlineMath math="x^0, x^1" /> の係数が <InlineMath math="0" /> の級数である。<InlineMath math="\displaystyle \sum_{n \ge 2}F_n x^n = F - F_0 - F_1x = F - x" /> と <InlineMath math="\displaystyle \sum_{n \ge 2}x^n = \frac{x^2}{1 - x}" /> より、次を得る。</p>
                        <BlockMath math="x^2 H = \frac{x}{1 - x - x^2} - x - \frac{x^2}{1 - x}" />
                        <p className="mt-4">右辺を、共通の分母 <InlineMath math="D = (1 - x)(1 - x - x^2) = 1 - 2x + x^3" /> でまとめる。分子は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} &x(1 - x) - xD - x^2(1 - x - x^2) \\ &= (x - x^2) - (x - 2x^2 + x^4) \\ &\quad - (x^2 - x^3 - x^4) \\ &= x^3 \end{aligned}" />
                        <p>よって <InlineMath math="x^2 H = x^3/D = x^2 S" /> である。<InlineMath math="x^2(H - S) = 0" /> で <InlineMath math="x^2 \ne 0" /> なので、零因子がないこと（Proposition 2.1-2）から <InlineMath math="H = S" /> である。係数を比べると、すべての <InlineMath math="n" /> で <InlineMath math="s_n = F_{n+2} - 1" /> が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="n \ge 1" /> とする。文字 <InlineMath math="a, b" /> からなる長さ <InlineMath math="n" /> の語で、<InlineMath math="a" /> も <InlineMath math="b" /> も偶数個（<InlineMath math="0" /> 個を含む）含むものの個数は、<InlineMath math="n" /> が偶数なら <InlineMath math="2^{n-1}" />、奇数なら <InlineMath math="0" /> であることを、指数型母関数を用いて示せ。</p>
                    <ExerciseSolution>
                        <p>有限集合 <InlineMath math="S" /> に対して、<InlineMath math="|S|" /> が偶数なら1個の構造、奇数なら構造なし、とするラベル付き構造の族を <InlineMath math="\mathcal{E}" /> とする（Definition 2.4-2）。その指数型母関数は <InlineMath math="\displaystyle \hat{E} = \sum_{m \ge 0}\frac{x^{2m}}{(2m)!}" /> である。<InlineMath math="e^x + e^{-x}" /> の <InlineMath math="x^n/n!" /> の係数は <InlineMath math="1 + (-1)^n" /> なので、次が成り立つ。</p>
                        <BlockMath math="\hat{E} = \frac{e^x + e^{-x}}{2}" />
                        <p className="mt-4">長さ <InlineMath math="n" /> の語は、<InlineMath math="a" /> の位置の集合 <InlineMath math="T \subset [n]" /> で決まり、<InlineMath math="b" /> の位置は <InlineMath math="[n] \setminus T" /> である。条件をみたす語は、<InlineMath math="T" /> と <InlineMath math="[n] \setminus T" /> がともに偶数個の元をもつもの、すなわち積 <InlineMath math="\mathcal{E} \cdot \mathcal{E}" /> の <InlineMath math="[n]" /> 上の構造と1対1に対応する。よって、個数を <InlineMath math="c_n" /> とすると、積の公式（Theorem 2.4-1）と指数法則（Proposition 2.4-1）より次を得る。</p>
                        <BlockMath math="\begin{aligned} \sum_{n \ge 0}c_n\frac{x^n}{n!} &= \Bigl(\frac{e^x + e^{-x}}{2}\Bigr)^2 \\ &= \frac{e^{2x} + 2 + e^{-2x}}{4} \end{aligned}" />
                        <p>ここで <InlineMath math="e^x e^{-x} = e^{0x} = 1" /> を使った。<InlineMath math="n \ge 1" /> では定数 <InlineMath math="2" /> は <InlineMath math="x^n/n!" /> の係数に寄与しないので、次が成り立つ。</p>
                        <BlockMath math="c_n = \frac{2^n + (-2)^n}{4}" />
                        <p><InlineMath math="n" /> が偶数なら <InlineMath math="c_n = 2 \cdot 2^n/4 = 2^{n-1}" />、奇数なら <InlineMath math="c_n = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={11}>
                    <p>すべての <InlineMath math="n \ge 0" /> で次の等式が成り立つことを、一般二項係数を使った形式的冪級数 <InlineMath math="(1 + x)^{-1/2}" /> を用いて示せ。ただし、実数 <InlineMath math="\alpha, \beta" /> に対して <InlineMath math="(1 + x)^\alpha(1 + x)^\beta = (1 + x)^{\alpha + \beta}" /> が成り立つことは用いてよい。（Lemma 2.2-1）</p>
                    <BlockMath math="\sum_{k=0}^{n}\binom{2k}{k}\binom{2n - 2k}{n - k} = 4^n" />
                    <ExerciseSolution>
                        <p>まず、すべての <InlineMath math="m \ge 0" /> で <InlineMath math="\binom{-1/2}{m}(-4)^m = \binom{2m}{m}" /> を示す。<InlineMath math="m = 0" /> では両辺とも <InlineMath math="1" /> である。<InlineMath math="m \ge 1" /> では、一般二項係数の定義（Definition 2.2-3）より次のようになる。</p>
                        <BlockMath math="\begin{aligned} \binom{-1/2}{m} &= \frac{1}{m!}\prod_{j=1}^{m}\Bigl(-\frac{2j - 1}{2}\Bigr) \\ &= \frac{(-1)^m\,1 \cdot 3 \cdots (2m - 1)}{2^m\,m!} \end{aligned}" />
                        <p><InlineMath math="(2m)! = (2 \cdot 4 \cdots 2m)(1 \cdot 3 \cdots (2m-1))" /> と <InlineMath math="2 \cdot 4 \cdots 2m = 2^m m!" /> より、<InlineMath math="1 \cdot 3 \cdots (2m - 1) = (2m)!/(2^m m!)" /> である。よって次を得る。</p>
                        <BlockMath math="\begin{aligned} \binom{-1/2}{m}(-4)^m &= \frac{4^m (2m)!}{2^m m! \cdot 2^m m!} \\ &= \binom{2m}{m} \end{aligned}" />
                        <p className="mt-4">次に、<InlineMath math="(1 + x)^{-1/2}(1 + x)^{-1/2} = (1 + x)^{-1}" /> である（Lemma 2.2-1）。<InlineMath math="\binom{-1}{n} = (-1)(-2)\cdots(-n)/n! = (-1)^n" /> なので、両辺の <InlineMath math="x^n" /> の係数を比べると次を得る。</p>
                        <BlockMath math="\sum_{k=0}^{n}\binom{-1/2}{k}\binom{-1/2}{n - k} = (-1)^n" />
                        <p>両辺に <InlineMath math="(-4)^n = (-4)^k(-4)^{n-k}" /> を掛け、前半の結果を使うと、左辺は <InlineMath math="\displaystyle \sum_{k=0}^{n}\binom{2k}{k}\binom{2n-2k}{n-k}" />、右辺は <InlineMath math="(-1)^n(-4)^n = 4^n" /> になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
