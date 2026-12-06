import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_10_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>有限体の位数についての基本的な性質を述べよ。また、位数 <InlineMath math="6" /> の体が存在しないことを確認せよ。</p>
                    <ExerciseSolution>
                        <p>有限体 <InlineMath math="F" /> の標数は素数 <InlineMath math="p" /> であり、<InlineMath math="n = [F : \mathbb{F}_p]" /> とすると <InlineMath math="|F| = p^n" /> である（Proposition 4.1-1 (2)）。すなわち、有限体の位数は素数冪である。</p>
                        <p className="mt-4"><InlineMath math="6 = 2 \cdot 3" /> は素数冪でないので、位数 <InlineMath math="6" /> の体は存在しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>有限体 <InlineMath math="\mathbb{F}_q" /> の乗法群 <InlineMath math="\mathbb{F}_q^\times" /> はどのような群か述べよ。また <InlineMath math="\mathbb{F}_7^\times" /> の生成元を 1 つ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{F}_q^\times" /> は位数 <InlineMath math="q - 1" /> の巡回群である（Proposition 4.1-2 (1)）。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{F}_7" /> で <InlineMath math="3" /> の冪を計算すると</p>
                        <BlockMath math="3^1 = 3, \ 3^2 = 2, \ 3^3 = 6, \ 3^6 = 1" />
                        <p>である。<InlineMath math="3" /> の位数は <InlineMath math="6" /> の約数で、<InlineMath math="1, 2, 3" /> ではないので <InlineMath math="6" /> である。よって <InlineMath math="3" /> は <InlineMath math="\mathbb{F}_7^\times" /> の生成元である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="\mathbb{F}_{2^{12}}" /> の部分体の位数をすべて答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{F}_{p^n}" /> の部分体は、<InlineMath math="n" /> の各約数 <InlineMath math="d" /> について位数 <InlineMath math="p^d" /> のものがちょうど 1 つずつある（Theorem 4.3-1）。<InlineMath math="12" /> の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> なので、部分体の位数は</p>
                        <BlockMath math="2, \ 4, \ 8, \ 16, \ 64, \ 4096" />
                        <p>の 6 通りである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="x^3 + x + 1" /> は <InlineMath math="\mathbb{F}_2" /> 上既約であることを示せ。その根 <InlineMath math="\alpha" /> について、<InlineMath math="\mathbb{F}_2(\alpha)" /> は位数 <InlineMath math="8" /> の体であり、<InlineMath math="\alpha" /> は乗法群 <InlineMath math="\mathbb{F}_2(\alpha)^\times" /> の生成元であることを示し、<InlineMath math="\alpha^{-1}" /> を <InlineMath math="1, \alpha, \alpha^2" /> の一次結合で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = x^3 + x + 1" /> とすると <InlineMath math="f(0) = f(1) = 1" /> なので、<InlineMath math="f" /> は <InlineMath math="\mathbb{F}_2" /> に根をもたず、3 次なので既約である。Theorem 1.3-2 より <InlineMath math="1, \alpha, \alpha^2" /> は <InlineMath math="\mathbb{F}_2(\alpha)" /> の基底なので、<InlineMath math="|\mathbb{F}_2(\alpha)| = 2^3 = 8" /> である。</p>
                        <p className="mt-4">乗法群の位数は <InlineMath math="7" /> なので、<InlineMath math="\alpha" /> の位数は <InlineMath math="7" /> の約数である。<InlineMath math="\alpha \neq 1" /> より位数は <InlineMath math="7" /> であり、<InlineMath math="\alpha" /> は生成元である。</p>
                        <p className="mt-4"><InlineMath math="\alpha^3 = \alpha + 1" />（標数 <InlineMath math="2" /> では <InlineMath math="-1 = 1" />）より</p>
                        <BlockMath math="\alpha(\alpha^2 + 1) = \alpha^3 + \alpha = 2\alpha + 1 = 1" />
                        <p>なので、<InlineMath math="\alpha^{-1} = \alpha^2 + 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="\mathbb{F}_2" /> 上の 4 次のモニック既約多項式の個数を求めよ。また <InlineMath math="x^4 + x + 1" /> がその 1 つであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{F}_2" /> 上の <InlineMath math="d" /> 次モニック既約多項式の個数を <InlineMath math="N_d" /> とすると、Corollary 4.3-1 より</p>
                        <BlockMath math="\begin{aligned} N_1 &= 2, \\ N_1 + 2N_2 &= 4, \\ N_1 + 2N_2 + 4N_4 &= 16 \end{aligned}" />
                        <p>である。よって <InlineMath math="N_2 = 1" />（<InlineMath math="x^2 + x + 1" />）、<InlineMath math="N_4 = 3" /> である。</p>
                        <p className="mt-4"><InlineMath math="g = x^4 + x + 1" /> は <InlineMath math="g(0) = g(1) = 1" /> より 1 次の因子をもたない。可約なら 2 つの 2 次既約多項式の積であり、2 次既約多項式は <InlineMath math="x^2 + x + 1" /> だけなので</p>
                        <BlockMath math="g = (x^2 + x + 1)^2 = x^4 + x^2 + 1" />
                        <p>となるが、これは <InlineMath math="g" /> と異なる。よって <InlineMath math="g" /> は既約である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="K = \mathbb{F}_{81}" /> とする。<InlineMath math="\mathbb{F}_3(\alpha) = K" /> となる <InlineMath math="\alpha \in K" /> の個数を求め、それを用いて <InlineMath math="\mathbb{F}_3" /> 上の 4 次のモニック既約多項式の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="81 = 3^4" /> なので、Theorem 4.3-1 より <InlineMath math="K" /> の部分体は位数 <InlineMath math="3, 9, 81" /> のものが 1 つずつで、<InlineMath math="\mathbb{F}_3 \subset \mathbb{F}_9 \subset K" /> である。<InlineMath math="\mathbb{F}_3(\alpha)" /> は <InlineMath math="\alpha" /> を含む最小の部分体なので、<InlineMath math="\mathbb{F}_3(\alpha) \neq K" /> となるのは <InlineMath math="\alpha \in \mathbb{F}_9" /> のときに限る。よって求める個数は <InlineMath math="81 - 9 = 72" /> である。</p>
                        <p className="mt-4">このような <InlineMath math="\alpha" /> の最小多項式は 4 次のモニック既約多項式である。逆に、4 次のモニック既約多項式 <InlineMath math="g" /> は <InlineMath math="x^{81} - x" /> を割り切り（Proposition 4.3-1）、<InlineMath math="\displaystyle x^{81} - x = \prod_{a \in K}(x - a)" />（Proposition 4.1-2 (3)）なので、<InlineMath math="K" /> に相異なる 4 つの根をもつ。その根 <InlineMath math="\alpha" /> は <InlineMath math="[\mathbb{F}_3(\alpha) : \mathbb{F}_3] = 4" /> を満たす。異なる既約多項式は共通の根をもたない（Theorem 1.3-1 (3)）ので、72 個の元は 4 個ずつ最小多項式ごとに分かれ、4 次のモニック既約多項式は <InlineMath math="72/4 = 18" /> 個である。</p>
                        <p className="mt-4">検算：Corollary 4.3-1 より <InlineMath math="N_1 = 3" />、<InlineMath math="N_1 + 2N_2 = 9" /> から <InlineMath math="N_2 = 3" />、<InlineMath math="N_1 + 2N_2 + 4N_4 = 81" /> から <InlineMath math="N_4 = 18" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="K = \mathbb{F}_{2^6}" /> の <InlineMath math="\mathbb{F}_2" /> 上の自己同型をすべて求めよ。また、<InlineMath math="K" /> の部分体 <InlineMath math="\mathbb{F}_4" /> と <InlineMath math="\mathbb{F}_8" /> を、自己同型で固定される元の集合として表せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 4.3-2 より、<InlineMath math="K" /> の <InlineMath math="\mathbb{F}_2" /> 上の自己同型全体は、<InlineMath math="\varphi(a) = a^2" /> で生成される位数 <InlineMath math="6" /> の巡回群である。すなわち</p>
                        <BlockMath math="\varphi^k(a) = a^{2^k} \quad (k = 0, 1, \ldots, 5)" />
                        <p>の 6 個である。</p>
                        <p className="mt-4">Theorem 4.3-1 (2) より、位数 <InlineMath math="2^d" /> の部分体は <InlineMath math="\{a \in K \mid a^{2^d} = a\}" /> である。よって</p>
                        <BlockMath math="\begin{aligned} \mathbb{F}_4 &= \{a \in K \mid \varphi^2(a) = a\}, \\ \mathbb{F}_8 &= \{a \in K \mid \varphi^3(a) = a\} \end{aligned}" />
                        <p>であり、それぞれ部分群 <InlineMath math="\langle \varphi^2 \rangle" />（位数 3）と <InlineMath math="\langle \varphi^3 \rangle" />（位数 2）で固定される元の集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>有限体 <InlineMath math="\mathbb{F}_q" /> の 0 でない元すべての積は <InlineMath math="-1" /> に等しいことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 4.1-2 (3) より <InlineMath math="\displaystyle x^q - x = \prod_{a \in \mathbb{F}_q}(x - a)" /> である。両辺を <InlineMath math="x" />（<InlineMath math="a = 0" /> の因子）で割ると</p>
                        <BlockMath math="x^{q-1} - 1 = \prod_{a \in \mathbb{F}_q^\times}(x - a)" />
                        <p>を得る。両辺の定数項を比べると</p>
                        <BlockMath math="-1 = (-1)^{q-1}\prod_{a \in \mathbb{F}_q^\times} a" />
                        <p>である。<InlineMath math="q" /> が奇数なら <InlineMath math="(-1)^{q-1} = 1" /> である。<InlineMath math="q" /> が偶数なら標数は <InlineMath math="2" /> で <InlineMath math="-1 = 1" /> なので、やはり <InlineMath math="(-1)^{q-1} = 1" /> である。よって <InlineMath math="\displaystyle \prod_{a \in \mathbb{F}_q^\times} a = -1" /> である。<InlineMath math="q = p" /> の場合はウィルソンの定理 <InlineMath math="(p - 1)! \equiv -1 \pmod p" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="q" /> を奇数の素数冪とする。<InlineMath math="a \in \mathbb{F}_q^\times" /> がある元の 2 乗であるための必要十分条件は <InlineMath math="a^{(q-1)/2} = 1" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 4.1-2 (1) より <InlineMath math="\mathbb{F}_q^\times" /> は位数 <InlineMath math="q - 1" /> の巡回群なので、生成元 <InlineMath math="g" /> をとり <InlineMath math="a = g^k" />（<InlineMath math="0 \leq k < q - 1" />）と書く。<InlineMath math="q - 1" /> は偶数である。</p>
                        <p className="mt-4"><InlineMath math="a" /> が 2 乗であることと <InlineMath math="k" /> が偶数であることは同値である。実際、<InlineMath math="k = 2j" /> なら <InlineMath math="a = (g^j)^2" /> である。逆に <InlineMath math="a = b^2" />、<InlineMath math="b = g^j" /> なら <InlineMath math="g^k = g^{2j}" /> より <InlineMath math="k \equiv 2j \pmod{q - 1}" /> で、<InlineMath math="q - 1" /> は偶数なので <InlineMath math="k" /> は偶数である。</p>
                        <p className="mt-4">一方、<InlineMath math="g" /> の位数は <InlineMath math="q - 1" /> なので</p>
                        <BlockMath math="\begin{aligned} a^{(q-1)/2} = 1 &\iff (q - 1) \mid \tfrac{k(q-1)}{2} \\ &\iff k \text{ は偶数} \end{aligned}" />
                        <p>である。以上より主張が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>有限体 <InlineMath math="\mathbb{F}_q" /> のすべての元は、2 つの元の 2 乗の和として書けることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q" /> が偶数のとき、フロベニウス写像 <InlineMath math="a \mapsto a^2" /> は <InlineMath math="\mathbb{F}_q" /> の自己同型である（Proposition 4.1-3）。よってすべての元 <InlineMath math="c" /> は <InlineMath math="c = a^2 = a^2 + 0^2" /> と書ける。</p>
                        <p className="mt-4"><InlineMath math="q" /> が奇数のとき、準同型 <InlineMath math="\mathbb{F}_q^\times \to \mathbb{F}_q^\times" />、<InlineMath math="b \mapsto b^2" /> の核は <InlineMath math="x^2 = 1" /> の解 <InlineMath math="\{\pm 1\}" /> であり、<InlineMath math="1 \neq -1" /> なので位数 <InlineMath math="2" /> である。よって 0 でない 2 乗の元は <InlineMath math="(q - 1)/2" /> 個あり、<InlineMath math="0" /> を合わせた 2 乗の元全体 <InlineMath math="S" /> は</p>
                        <BlockMath math="|S| = \frac{q - 1}{2} + 1 = \frac{q + 1}{2}" />
                        <p>個の元からなる。<InlineMath math="c \in \mathbb{F}_q" /> を任意にとり、<InlineMath math="c - S = \{c - s \mid s \in S\}" /> とすると <InlineMath math="|c - S| = |S|" /> である。<InlineMath math="|S| + |c - S| = q + 1 > q" /> なので、<InlineMath math="S" /> と <InlineMath math="c - S" /> は共通の元をもつ。すなわち <InlineMath math="a^2 = c - b^2" /> となる <InlineMath math="a, b" /> があり、<InlineMath math="c = a^2 + b^2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
