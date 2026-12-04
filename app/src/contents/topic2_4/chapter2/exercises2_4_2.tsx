import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_4_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="f: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = x^2" /> とする。次を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f([-1, 2])" /></p>
                    <p className="mt-2">(2) <InlineMath math="f^{-1}([1, 4])" /></p>
                    <p className="mt-2">(3) <InlineMath math="f^{-1}([-2, -1])" /></p>
                    <ExerciseSolution>
                        <p>Definition 2.1-2 に従う。</p>
                        <p className="mt-4">(1) <InlineMath math="x \in [-1, 2]" /> のとき <InlineMath math="x^2" /> は <InlineMath math="0" /> から <InlineMath math="4" /> までのすべての値をとるので、<InlineMath math="f([-1, 2]) = [0, 4]" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="1 \leq x^2 \leq 4" /> を解いて、<InlineMath math="f^{-1}([1, 4]) = [-2, -1] \cup [1, 2]" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="x^2" /> は負にならないので、<InlineMath math="f^{-1}([-2, -1]) = \emptyset" /> である（Example 2.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>全射、単射、全単射の定義を述べよ。また、次の写像がそれぞれどれに当たるかを答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = x^2" /></p>
                    <p className="mt-2">(2) <InlineMath math="g: \mathbb{R} \to [0, \infty)" />、<InlineMath math="g(x) = x^2" /></p>
                    <p className="mt-2">(3) <InlineMath math="h: [0, \infty) \to [0, \infty)" />、<InlineMath math="h(x) = x^2" /></p>
                    <p className="mt-2">(4) <InlineMath math="k: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="k(x) = e^x" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="f: A \to B" /> について、任意の <InlineMath math="b \in B" /> に <InlineMath math="f(a) = b" /> となる <InlineMath math="a" /> があるとき全射、<InlineMath math="f(a) = f(a')" /> ならば <InlineMath math="a = a'" /> のとき単射、両方をみたすとき全単射という（Definition 2.2-1）。</p>
                        <p className="mt-4">(1) どちらでもない。<InlineMath math="f(1) = f(-1)" /> であり、<InlineMath math="-1" /> に写る元はない。</p>
                        <p className="mt-4">(2) 全射だが単射でない。</p>
                        <p className="mt-4">(3) 全単射である。</p>
                        <p className="mt-4">(4) 単射だが全射でない。値は正の数だけである（Example 2.2-1、§2.2 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>逆写像の定義と、逆写像が存在するための必要十分条件を述べよ。また、<InlineMath math="f: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = 2x + 3" /> の逆写像を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g \circ f = \mathrm{id}_A" /> かつ <InlineMath math="f \circ g = \mathrm{id}_B" /> をみたす <InlineMath math="g: B \to A" /> を <InlineMath math="f" /> の逆写像といい、<InlineMath math="f^{-1}" /> と書く（Definition 2.3-2）。逆写像が存在するための必要十分条件は、<InlineMath math="f" /> が全単射であることである（Theorem 2.3-1）。</p>
                        <p className="mt-2"><InlineMath math="y = 2x + 3" /> を解いて <InlineMath math="x = \frac{y - 3}{2}" /> なので、<InlineMath math="f^{-1}(y) = \frac{y - 3}{2}" /> である。<InlineMath math="f^{-1}(f(x)) = x" />、<InlineMath math="f(f^{-1}(y)) = y" /> が成り立つ（Example 2.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="f, g: \mathbb{R} \to \mathbb{R}" /> を <InlineMath math="f(x) = x + 1" />、<InlineMath math="g(x) = x^2" /> とする。<InlineMath math="g \circ f" /> と <InlineMath math="f \circ g" /> を求め、両者が写像として等しくないことを示せ。</p>
                    <ExerciseSolution>
                        <p>Definition 2.3-1 より</p>
                        <BlockMath math="\begin{aligned} (g \circ f)(x) &= (x + 1)^2, \\ (f \circ g)(x) &= x^2 + 1 \end{aligned}" />
                        <p className="mt-2">である。定義域と終域はともに <InlineMath math="\mathbb{R}" /> だが、<InlineMath math="x = 1" /> で値が <InlineMath math="4" /> と <InlineMath math="2" /> になり異なるので、Definition 2.1-4 より等しくない。合成は一般に可換でない（Example 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="f, g: \mathbb{Z} \to \mathbb{Z}" /> を <InlineMath math="f(n) = 2n" />、<InlineMath math="g(n) = \left\lfloor \frac{n}{2} \right\rfloor" />（<InlineMath math="\frac{n}{2}" /> 以下の最大の整数）とする。<InlineMath math="f" /> は単射だが全射でなく、<InlineMath math="g" /> は全射だが単射でないことを示せ。このことは、有限集合の場合の性質とどう異なるかを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" />：<InlineMath math="2n = 2m" /> ならば <InlineMath math="n = m" /> なので単射である。<InlineMath math="1" /> は偶数でないので <InlineMath math="f(n) = 1" /> となる <InlineMath math="n" /> はなく、全射でない。</p>
                        <p className="mt-2"><InlineMath math="g" />：任意の <InlineMath math="m \in \mathbb{Z}" /> について <InlineMath math="g(2m) = m" /> なので全射である。<InlineMath math="g(0) = g(1) = 0" /> なので単射でない。</p>
                        <p className="mt-2">元の個数が等しい有限集合の間の写像では、単射、全射、全単射は同値である（Proposition 2.2-1）。<InlineMath math="\mathbb{Z}" /> から <InlineMath math="\mathbb{Z}" /> への写像では、この同値性が成り立たない（Example 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="f: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = x^2" /> とする。次を確かめよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A = [-1, 0]" />、<InlineMath math="B = [0, 1]" /> について <InlineMath math="f(A \cap B) \neq f(A) \cap f(B)" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="A = [0, 1]" /> について <InlineMath math="f^{-1}(f(A)) \neq A" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="A \cap B = \{0\}" /> なので <InlineMath math="f(A \cap B) = \{0\}" /> である。一方 <InlineMath math="f(A) = f(B) = [0, 1]" /> なので <InlineMath math="f(A) \cap f(B) = [0, 1]" /> である。一般には包含 <InlineMath math="f(A \cap B) \subset f(A) \cap f(B)" /> しか成り立たない（Proposition 2.4-1、Example 2.4-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="f(A) = [0, 1]" /> であり、<InlineMath math="f^{-1}([0, 1]) = [-1, 1]" /> である。これは <InlineMath math="A" /> を真に含む。一般には <InlineMath math="A \subset f^{-1}(f(A))" /> しか成り立たない（Proposition 2.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="A = \{1, 2, 3\}" />、<InlineMath math="B = \{a, b\}" /> とする。次の個数を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A" /> から <InlineMath math="B" /> への写像、そのうちの単射、全射</p>
                    <p className="mt-2">(2) <InlineMath math="B" /> から <InlineMath math="A" /> への写像、そのうちの単射、全射</p>
                    <ExerciseSolution>
                        <p>(1) 各元の行き先を独立に選ぶので、写像は <InlineMath math="2^3 = 8" /> 個である。<InlineMath math="A" /> の 3 元を 2 元に異なる値で写すことはできないので、単射は <InlineMath math="0" /> 個である。全射でないのは値がすべて <InlineMath math="a" /> またはすべて <InlineMath math="b" /> の <InlineMath math="2" /> 個なので、全射は <InlineMath math="8 - 2 = 6" /> 個である。</p>
                        <p className="mt-4">(2) 写像は <InlineMath math="3^2 = 9" /> 個である。単射は <InlineMath math="a, b" /> の行き先が異なるもので <InlineMath math="3 \cdot 2 = 6" /> 個である。像は高々 2 元なので、全射は <InlineMath math="0" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>写像 <InlineMath math="f: A \to B" />、<InlineMath math="g: B \to C" /> について、次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="g \circ f" /> が単射ならば、<InlineMath math="f" /> は単射である。</p>
                    <p className="mt-2">(2) <InlineMath math="g \circ f" /> が全射ならば、<InlineMath math="g" /> は全射である。</p>
                    <p className="mt-2">また、<InlineMath math="g \circ f" /> が単射でも <InlineMath math="g" /> が単射とは限らない例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f(a) = f(a')" /> とすると <InlineMath math="g(f(a)) = g(f(a'))" /> であり、<InlineMath math="g \circ f" /> の単射性より <InlineMath math="a = a'" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="c \in C" /> を任意にとる。<InlineMath math="g \circ f" /> が全射なので <InlineMath math="g(f(a)) = c" /> となる <InlineMath math="a" /> があり、<InlineMath math="b = f(a)" /> とすれば <InlineMath math="g(b) = c" /> である。</p>
                        <p className="mt-2">例：<InlineMath math="A = \{1\}" />、<InlineMath math="B = \{1, 2\}" />、<InlineMath math="C = \{1\}" /> とし、<InlineMath math="f(1) = 1" />、<InlineMath math="g(1) = g(2) = 1" /> とする。<InlineMath math="g \circ f" /> は 1 元集合の間の写像なので単射だが、<InlineMath math="g" /> は単射でない（Example 2.3-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>写像 <InlineMath math="f: X \to Y" /> について、次の 2 条件が同値であることを示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="f" /> は単射である。</p>
                    <p className="mt-2">(2) 任意の <InlineMath math="A, B \subset X" /> について <InlineMath math="f(A \cap B) = f(A) \cap f(B)" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) ならば (2)：包含 <InlineMath math="f(A \cap B) \subset f(A) \cap f(B)" /> は常に成り立つ（Proposition 2.4-1）。<InlineMath math="y \in f(A) \cap f(B)" /> とすると、<InlineMath math="y = f(a) = f(b)" /> となる <InlineMath math="a \in A" />、<InlineMath math="b \in B" /> がある。単射性より <InlineMath math="a = b" /> なので <InlineMath math="a \in A \cap B" /> であり、<InlineMath math="y \in f(A \cap B)" /> である。</p>
                        <p className="mt-4">(2) ならば (1)：<InlineMath math="f(a) = f(b)" /> かつ <InlineMath math="a \neq b" /> と仮定する。<InlineMath math="A = \{a\}" />、<InlineMath math="B = \{b\}" /> とすると <InlineMath math="A \cap B = \emptyset" /> なので <InlineMath math="f(A \cap B) = \emptyset" /> である。一方 <InlineMath math="f(A) \cap f(B) = \{f(a)\}" /> は空でない。これは (2) に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="A" /> を空でない集合とし、<InlineMath math="f: A \to B" /> を写像とする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="g \circ f = \mathrm{id}_A" /> となる <InlineMath math="g: B \to A" /> が存在することと、<InlineMath math="f" /> が単射であることは同値である。</p>
                    <p className="mt-2">(2) <InlineMath math="f \circ h = \mathrm{id}_B" /> となる <InlineMath math="h: B \to A" /> が存在するならば、<InlineMath math="f" /> は全射である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="g \circ f = \mathrm{id}_A" /> とすると、<InlineMath math="\mathrm{id}_A" /> は単射なので、問題 2.8 の (1) より <InlineMath math="f" /> は単射である。</p>
                        <p className="mt-2">逆に <InlineMath math="f" /> を単射とし、<InlineMath math="a_0 \in A" /> を一つ固定する。<InlineMath math="b \in f(A)" /> ならば <InlineMath math="f(a) = b" /> となる <InlineMath math="a" /> はただ一つなので <InlineMath math="g(b) = a" /> とし、<InlineMath math="b \notin f(A)" /> ならば <InlineMath math="g(b) = a_0" /> とする。これは写像であり（Definition 2.1-1）、<InlineMath math="g(f(a)) = a" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="f \circ h = \mathrm{id}_B" /> とすると、<InlineMath math="\mathrm{id}_B" /> は全射なので、問題 2.8 の (2) より <InlineMath math="f" /> は全射である。</p>
                        <p className="mt-2">逆に <InlineMath math="f" /> が全射ならば、各 <InlineMath math="b" /> について <InlineMath math="f^{-1}(\{b\})" /> は空でなく、そこから元を一つずつ選んで <InlineMath math="h(b)" /> とすれば <InlineMath math="f \circ h = \mathrm{id}_B" /> となる。ただし、無限個の選択を一度に行うには選択公理が必要である（§1.5 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
