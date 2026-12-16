import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_2_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>二項係数 <InlineMath math="\binom{n}{k}" /> の定義を述べよ。また、<InlineMath math="0 \le k \le n" /> のとき、<InlineMath math="\binom{n}{k}" /> を下降階乗 <InlineMath math="(n)_k" /> と階乗で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\binom{n}{k}" /> は、<InlineMath math="n" /> 元集合の <InlineMath math="k" /> 元部分集合の個数である（Definition 1.1-2）。<InlineMath math="0 \le k \le n" /> のとき、次が成り立つ（Proposition 1.1-3）。</p>
                        <BlockMath math="\binom{n}{k} = \frac{(n)_k}{k!} = \frac{n!}{k!\,(n-k)!}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>第2種スターリング数 <InlineMath math="S(n, k)" /> の定義を述べよ。また、<InlineMath math="S(4, 2)" /> を、該当する分割をすべて書き出して求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S(n, k)" /> は、<InlineMath math="[n] = \{1, \ldots, n\}" /> の分割（空でない部分集合の集まりで、互いに交わらず和集合が <InlineMath math="[n]" /> になるもの）のうち、ブロックがちょうど <InlineMath math="k" /> 個のものの個数である（Definition 1.4-3）。</p>
                        <p className="mt-4"><InlineMath math="[4]" /> を2つのブロックに分ける方法は、ブロックの大きさが <InlineMath math="1, 3" /> のものと <InlineMath math="2, 2" /> のものに分かれる。前者は1元のブロックの選び方で4通りある。</p>
                        <BlockMath math="\begin{aligned} &\{1\}\{2,3,4\}, \quad \{2\}\{1,3,4\}, \\ &\{3\}\{1,2,4\}, \quad \{4\}\{1,2,3\} \end{aligned}" />
                        <p>後者は、<InlineMath math="1" /> と同じブロックに入る元の選び方で3通りある。</p>
                        <BlockMath math="\{1,2\}\{3,4\}, \quad \{1,3\}\{2,4\}, \quad \{1,4\}\{2,3\}" />
                        <p>よって <InlineMath math="S(4, 2) = 4 + 3 = 7" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>正の整数 <InlineMath math="n" /> の分割の定義を述べよ。また、分割数 <InlineMath math="p(4)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>正の整数の列 <InlineMath math="\lambda = (\lambda_1, \ldots, \lambda_\ell)" /> で、<InlineMath math="\lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_\ell" /> かつ <InlineMath math="\lambda_1 + \cdots + \lambda_\ell = n" /> をみたすものを、<InlineMath math="n" /> の分割という（Definition 1.5-1）。</p>
                        <p className="mt-4"><InlineMath math="4" /> の分割は次の5個なので、<InlineMath math="p(4) = 5" /> である。</p>
                        <BlockMath math="(4),\ (3,1),\ (2,2),\ (2,1,1),\ (1,1,1,1)" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>方程式 <InlineMath math="x_1 + x_2 + x_3 = 10" /> について、次の個数を求めよ。</p>
                    <p>(1) 非負整数解 <InlineMath math="(x_1, x_2, x_3)" /> の個数</p>
                    <p>(2) 正の整数解 <InlineMath math="(x_1, x_2, x_3)" /> の個数</p>
                    <ExerciseSolution>
                        <p>(1) 3種類のものから重複を許して合わせて10個選ぶ方法の個数なので、次のとおりである（Proposition 1.1-4）。</p>
                        <BlockMath math="\binom{10 + 3 - 1}{3 - 1} = \binom{12}{2} = 66" />
                        <p className="mt-4">(2) <InlineMath math="y_i = x_i - 1" /> とおくと、正の整数解 <InlineMath math="(x_1, x_2, x_3)" /> は、<InlineMath math="y_1 + y_2 + y_3 = 7" /> の非負整数解 <InlineMath math="(y_1, y_2, y_3)" /> と1対1に対応する。よって個数は次のとおりである。</p>
                        <BlockMath math="\binom{7 + 3 - 1}{3 - 1} = \binom{9}{2} = 36" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="[5]" /> から <InlineMath math="[3]" /> への全射の個数を、交代和の公式で求めよ。さらに、<InlineMath math="S(5, 3) = 25" /> を用いて、結果が <InlineMath math="3!\,S(5,3)" /> と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|X| = n" />、<InlineMath math="|Y| = k" /> のとき、<InlineMath math="X" /> から <InlineMath math="Y" /> への全射の個数は <InlineMath math="\displaystyle \sum_{j=0}^{k}(-1)^j\binom{k}{j}(k-j)^n" /> である（Theorem 1.1-2）。<InlineMath math="n = 5" />、<InlineMath math="k = 3" /> とすると、次を得る。</p>
                        <BlockMath math="\begin{aligned} &3^5 - 3 \cdot 2^5 + 3 \cdot 1^5 - 0^5 \\ &= 243 - 96 + 3 = 150 \end{aligned}" />
                        <p>一方、全射の個数は <InlineMath math="k!\,S(n,k)" /> でもあり（Theorem 1.4-4 (1)）、<InlineMath math="3!\,S(5,3) = 6 \cdot 25 = 150" /> となって一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="(x + y + z)^6" /> を展開したときの、<InlineMath math="x^2 y^3 z" /> の係数を求めよ。</p>
                    <ExerciseSolution>
                        <p>多項定理（Theorem 1.3-1）より、係数は多項係数 <InlineMath math="\binom{6}{2, 3, 1}" /> である。</p>
                        <BlockMath math="\binom{6}{2, 3, 1} = \frac{6!}{2!\,3!\,1!} = \frac{720}{12} = 60" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>符号なし第1種スターリング数は、<InlineMath math="c(n+1, k) = n\,c(n,k) + c(n, k-1)" /> をみたす（Theorem 1.4-1）。<InlineMath math="c(3,1) = 2" />、<InlineMath math="c(3,2) = 3" />、<InlineMath math="c(3,3) = 1" /> から <InlineMath math="c(4, k)" />（<InlineMath math="k = 1, 2, 3, 4" />）を求め、<InlineMath math="x(x+1)(x+2)(x+3)" /> の展開の係数と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c(3, 0) = 0" />、<InlineMath math="c(3, 4) = 0" /> に注意して、漸化式に <InlineMath math="n = 3" /> を代入する。</p>
                        <BlockMath math="\begin{aligned} c(4,1) &= 3 \cdot 2 + 0 = 6, \\ c(4,2) &= 3 \cdot 3 + 2 = 11, \\ c(4,3) &= 3 \cdot 1 + 3 = 6, \\ c(4,4) &= 3 \cdot 0 + 1 = 1 \end{aligned}" />
                        <p>一方、<InlineMath math="x(x+1)(x+2) = x^3 + 3x^2 + 2x" /> に <InlineMath math="x + 3" /> を掛けると、次のようになる。</p>
                        <BlockMath math="\begin{aligned} &(x^3 + 3x^2 + 2x)(x + 3) \\ &= x^4 + 6x^3 + 11x^2 + 6x \end{aligned}" />
                        <p>係数 <InlineMath math="1, 6, 11, 6" /> は <InlineMath math="c(4,4), c(4,3), c(4,2), c(4,1)" /> と一致する（Theorem 1.4-2）。なお、和 <InlineMath math="6 + 11 + 6 + 1 = 24" /> は <InlineMath math="4!" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="n \ge 1" /> のとき、次の等式を二重計数によって示せ。</p>
                    <BlockMath math="\sum_{k=0}^{n} k\binom{n}{k} = n\,2^{n-1}" />
                    <ExerciseSolution>
                        <p><InlineMath math="S \subset [n]" /> と <InlineMath math="x \in S" /> の組 <InlineMath math="(S, x)" /> の個数を、2通りに数える。</p>
                        <p className="mt-4">まず <InlineMath math="S" /> の大きさ <InlineMath math="k" /> で分類する。<InlineMath math="k" /> 元部分集合 <InlineMath math="S" /> は <InlineMath math="\binom{n}{k}" /> 個あり、それぞれに <InlineMath math="x" /> の選び方が <InlineMath math="k" /> 通りあるので、和の法則と積の法則（Proposition 1.1-1、Proposition 1.1-2）より、組の個数は左辺に等しい。</p>
                        <p className="mt-4">次に <InlineMath math="x" /> を先に選ぶ。<InlineMath math="x" /> は <InlineMath math="n" /> 通りある。<InlineMath math="x" /> を含む <InlineMath math="S" /> は、<InlineMath math="S \setminus \{x\}" /> が <InlineMath math="[n] \setminus \{x\}" /> の任意の部分集合であることで決まるので、<InlineMath math="2^{n-1}" /> 通りある。よって組の個数は <InlineMath math="n\,2^{n-1}" /> である。</p>
                        <p className="mt-4">2つの数え方は同じ集合の個数なので、等式が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="[n]" /> の分割でブロックがちょうど2個のものの個数 <InlineMath math="S(n, 2)" /> について、<InlineMath math="n \ge 1" /> のとき次が成り立つことを示せ。</p>
                    <BlockMath math="S(n, 2) = 2^{n-1} - 1" />
                    <ExerciseSolution>
                        <p><InlineMath math="\{B_1, B_2\}" /> を、ブロックが2個の <InlineMath math="[n]" /> の分割とする。<InlineMath math="n" /> を含まないほうのブロックを <InlineMath math="B" /> とすると、<InlineMath math="B" /> は <InlineMath math="[n-1]" /> の空でない部分集合である。また、もう一方のブロックは <InlineMath math="[n] \setminus B" /> なので、分割は <InlineMath math="B" /> だけで決まる。</p>
                        <p className="mt-4">逆に、<InlineMath math="[n-1]" /> の空でない部分集合 <InlineMath math="B" /> を任意にとると、<InlineMath math="[n] \setminus B" /> は <InlineMath math="n" /> を含むので空でなく、<InlineMath math="\{B, [n] \setminus B\}" /> はブロックが2個の分割で、<InlineMath math="n" /> を含まないブロックは <InlineMath math="B" /> である。</p>
                        <p className="mt-4">よって、ブロックが2個の分割と、<InlineMath math="[n-1]" /> の空でない部分集合は1対1に対応する。後者の個数は <InlineMath math="2^{n-1} - 1" /> なので、主張が成り立つ。<InlineMath math="n = 1" /> では両辺とも <InlineMath math="0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="n" /> の分割のうち、部分の個数がちょうど <InlineMath math="k" /> のものの個数と、最大の部分がちょうど <InlineMath math="k" /> のものの個数は等しいことを示せ。</p>
                    <ExerciseSolution>
                        <p>分割 <InlineMath math="\lambda = (\lambda_1, \ldots, \lambda_\ell)" /> の共役 <InlineMath math="\lambda'" /> を考える。<InlineMath math="\lambda'_j" /> は <InlineMath math="\lambda_i \ge j" /> となる <InlineMath math="i" /> の個数である（Definition 1.5-2）。</p>
                        <p className="mt-4">(a) <InlineMath math="\lambda'" /> も <InlineMath math="n" /> の分割である。ヤング図形を折り返しても箱の総数は変わらないからである。</p>
                        <p className="mt-4">(b) <InlineMath math="\lambda'" /> の最大の部分は <InlineMath math="\lambda'_1" /> で、これは <InlineMath math="\lambda_i \ge 1" /> となる <InlineMath math="i" /> の個数、すなわち <InlineMath math="\lambda" /> の部分の個数 <InlineMath math="\ell" /> に等しい。</p>
                        <p className="mt-4">(c) 対角線での折り返しを2回行うと元に戻るので、<InlineMath math="\lambda'' = \lambda" /> である。</p>
                        <p className="mt-4">(c) より、写像 <InlineMath math="\lambda \mapsto \lambda'" /> は <InlineMath math="n" /> の分割全体の上の全単射で、自分自身が逆写像である。(b) より、部分の個数がちょうど <InlineMath math="k" /> の <InlineMath math="\lambda" /> は、最大の部分がちょうど <InlineMath math="k" /> の <InlineMath math="\lambda'" /> に写る。</p>
                        <p className="mt-4">逆に、<InlineMath math="\mu" /> を最大の部分がちょうど <InlineMath math="k" /> の分割とし、<InlineMath math="\lambda = \mu'" /> とおく。(c) より <InlineMath math="\lambda' = \mu" /> である。(b) を <InlineMath math="\lambda" /> に使うと、<InlineMath math="\lambda" /> の部分の個数は <InlineMath math="\lambda' = \mu" /> の最大の部分 <InlineMath math="k" /> に等しい。よって <InlineMath math="\mu" /> は、部分の個数がちょうど <InlineMath math="k" /> の分割 <InlineMath math="\lambda" /> の像である。</p>
                        <p className="mt-4">以上より、<InlineMath math="\lambda \mapsto \lambda'" /> は2つの集合の間の全単射を与えるので、個数は等しい（Proposition 1.5-1 と同じ議論）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
