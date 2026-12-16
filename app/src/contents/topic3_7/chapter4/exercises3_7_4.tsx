import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_7_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>2 つの事象 <InlineMath math="A, B" /> が独立であることの定義を述べよ。また、<InlineMath math="A, B" /> が独立で <InlineMath math="P(A) = 0.3" />、<InlineMath math="P(B) = 0.4" /> のとき、<InlineMath math="P(A \cup B)" /> と <InlineMath math="P(A^c \cap B^c)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(A \cap B) = P(A)P(B)" /> が成り立つとき、<InlineMath math="A" /> と <InlineMath math="B" /> は独立であるという（Definition 4.1-1）。</p>
                        <p>独立性より <InlineMath math="P(A \cap B) = 0.12" /> なので</p>
                        <BlockMath math="P(A \cup B) = 0.3 + 0.4 - 0.12 = 0.58" />
                        <p>である。また Proposition 4.1-1 より <InlineMath math="A^c" /> と <InlineMath math="B^c" /> も独立なので、<InlineMath math="P(A^c \cap B^c) = 0.7 \times 0.6 = 0.42" /> である。これは <InlineMath math="1 - P(A \cup B)" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>公正なコインを独立に 2 回投げる。<InlineMath math="A" /> を「1 回目が表」、<InlineMath math="B" /> を「2 回目が表」、<InlineMath math="C" /> を「2 回の結果が一致する」という事象とする。<InlineMath math="A, B, C" /> は対ごとに独立だが、相互独立でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>標本空間は <InlineMath math="\{HH, HT, TH, TT\}" /> で、各結果の確率は <InlineMath math="1/4" /> である。<InlineMath math="A = \{HH, HT\}" />、<InlineMath math="B = \{HH, TH\}" />、<InlineMath math="C = \{HH, TT\}" /> で、いずれも確率 <InlineMath math="1/2" /> である。どの 2 つの共通部分も <InlineMath math="\{HH\}" /> なので、確率は <InlineMath math="1/4 = (1/2)^2" /> であり、対ごとに独立である。</p>
                        <p>一方 <InlineMath math="A \cap B \cap C = \{HH\}" /> なので</p>
                        <BlockMath math="P(A \cap B \cap C) = \frac{1}{4} \ne \frac{1}{8} = P(A)P(B)P(C)" />
                        <p>であり、相互独立でない（Definition 4.1-2）。1 回目と 2 回目がともに表なら、<InlineMath math="C" /> は必ず起こる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>確率変数 <InlineMath math="X, Y" /> は独立で、<InlineMath math="\mathrm{Var}(X) = 2" />、<InlineMath math="\mathrm{Var}(Y) = 3" /> とする。<InlineMath math="\mathrm{Var}(2X - 3Y + 1)" /> と <InlineMath math="\mathrm{Cov}(X + Y, X - Y)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 4.2-2 より <InlineMath math="2X" /> と <InlineMath math="-3Y" /> も独立なので、ビエネメの等式（Theorem 4.3-2）と定数の加算で分散が変わらないことより</p>
                        <BlockMath math="\mathrm{Var}(2X - 3Y + 1) = 4 \cdot 2 + 9 \cdot 3 = 35" />
                        <p>である。また共分散の双線形性と <InlineMath math="\mathrm{Cov}(X, Y) = 0" />（Proposition 4.4-1）より</p>
                        <BlockMath math="\mathrm{Cov}(X + Y, X - Y) = \mathrm{Var}(X) - \mathrm{Var}(Y) = -1" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="(X, Y)" /> が結合密度 <InlineMath math="f(x, y) = 6xy^2" />（<InlineMath math="0 \le x, y \le 1" />、それ以外で 0）をもつとする。<InlineMath math="X" /> と <InlineMath math="Y" /> が独立であることを示し、<InlineMath math="P(X < Y)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>周辺密度は、<InlineMath math="0 \le x, y \le 1" /> で</p>
                        <BlockMath math="f_X(x) = \int_0^1 6xy^2\,dy = 2x, \qquad f_Y(y) = 3y^2" />
                        <p>であり、<InlineMath math="f(x, y) = f_X(x)f_Y(y)" /> がすべての点で成り立つ。Corollary 4.2-2 (2) より独立である。</p>
                        <p>次にトネリの定理で <InlineMath math="x" /> から積分すると</p>
                        <BlockMath math="P(X < Y) = \int_0^1 3y^2 \int_0^y 2x\,dx\,dy = \int_0^1 3y^4\,dy = \frac{3}{5}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="X \sim \mathrm{Exp}(\lambda)" /> と <InlineMath math="Y \sim \mathrm{Exp}(\mu)" /> が独立とする。<InlineMath math="\min(X, Y) \sim \mathrm{Exp}(\lambda + \mu)" /> であることを示し、<InlineMath math="P(X < Y)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t \ge 0" /> について、独立性より</p>
                        <BlockMath math="P(\min(X, Y) > t) = P(X > t)P(Y > t) = e^{-(\lambda + \mu)t}" />
                        <p>である。<InlineMath math="t < 0" /> では確率は 1 である。分布関数 <InlineMath math="1 - e^{-(\lambda+\mu)t}" />（<InlineMath math="t \ge 0" />）は <InlineMath math="\mathrm{Exp}(\lambda + \mu)" /> のものなので、主張が従う（Theorem 2.2-2）。</p>
                        <p>次に、結合密度 <InlineMath math="\lambda e^{-\lambda x}\mu e^{-\mu y}" />（Corollary 4.2-2 (2)）を <InlineMath math="y" /> から積分すると</p>
                        <BlockMath math="P(X < Y) = \int_0^\infty \lambda e^{-\lambda x} e^{-\mu x}\,dx = \frac{\lambda}{\lambda + \mu}" />
                        <p>である。2 つの部品の寿命なら、故障率の大きい方が先に壊れやすい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="U_1, \ldots, U_n" /> を <InlineMath math="U(0, 1)" /> の i.i.d. 列とし、<InlineMath math="M_n = \max(U_1, \ldots, U_n)" /> とする。<InlineMath math="M_n" /> の分布関数と密度を求め、<InlineMath math="E[M_n]" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \le x \le 1" /> について <InlineMath math="\displaystyle \{M_n \le x\} = \bigcap_i \{U_i \le x\}" /> なので、独立性より</p>
                        <BlockMath math="P(M_n \le x) = \prod_{i=1}^n P(U_i \le x) = x^n" />
                        <p>である（<InlineMath math="x < 0" /> では 0、<InlineMath math="x > 1" /> では 1）。微分して密度は <InlineMath math="nx^{n-1}" />（<InlineMath math="0 < x < 1" />）となり</p>
                        <BlockMath math="E[M_n] = \int_0^1 x \cdot nx^{n-1}\,dx = \frac{n}{n + 1}" />
                        <p>である。<InlineMath math="n" /> が大きいと、最大値は 1 に近づく。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="X \sim \mathrm{Bin}(n, p)" /> と <InlineMath math="Y \sim \mathrm{Bin}(m, p)" /> が独立とする。確率質量関数の畳み込みを計算して、<InlineMath math="X + Y \sim \mathrm{Bin}(n + m, p)" /> であることを示せ。ただし、ヴァンデルモンドの恒等式 <InlineMath math="\displaystyle \sum_{j} \binom{n}{j}\binom{m}{k-j} = \binom{n+m}{k}" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = 1 - p" /> とする。<InlineMath math="0 \le k \le n + m" /> について、Proposition 4.3-1 より</p>
                        <BlockMath math="\begin{aligned} P(X + Y = k) &= \sum_{j} \binom{n}{j}p^j q^{n-j} \binom{m}{k-j}p^{k-j}q^{m-k+j} \\ &= p^k q^{n+m-k}\sum_j \binom{n}{j}\binom{m}{k-j} \\ &= \binom{n+m}{k}p^k q^{n+m-k} \end{aligned}" />
                        <p>となる。ここで和は <InlineMath math="0 \le j \le n" />、<InlineMath math="0 \le k - j \le m" /> の範囲をとる（範囲外では二項係数を 0 とみなす）。よって <InlineMath math="X + Y \sim \mathrm{Bin}(n + m, p)" /> である。成功確率 <InlineMath math="p" /> の試行を <InlineMath math="n" /> 回と <InlineMath math="m" /> 回、独立に行えば、合わせて <InlineMath math="n + m" /> 回の試行になるという直感と合う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="X, Y" /> が独立で、ともにパラメータ <InlineMath math="\lambda" /> の指数分布に従うとする。<InlineMath math="X/(X+Y)" /> の分布を求めよ。</p>
                    <ExerciseSolution>
                        <p>指数分布は <InlineMath math="\mathrm{Ga}(1, \lambda)" /> である。Theorem 4.5-1 より <InlineMath math="X/(X+Y) \sim \mathrm{Be}(1, 1)" /> である。これは区間 <InlineMath math="(0, 1)" /> の一様分布である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={9}>
                    <p>確率変数 <InlineMath math="X" /> が自分自身と独立であるとする。すなわち、すべてのボレル集合 <InlineMath math="A, B" /> について <InlineMath math="P(X \in A, X \in B) = P(X \in A)P(X \in B)" /> とする。このとき、ある定数 <InlineMath math="c" /> について <InlineMath math="P(X = c) = 1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>分布関数を <InlineMath math="F" /> とする。<InlineMath math="A = B = (-\infty, x]" /> とおくと <InlineMath math="F(x) = F(x)^2" /> なので、各 <InlineMath math="x" /> で <InlineMath math="F(x) \in \{0, 1\}" /> である。</p>
                        <p><InlineMath math="F" /> は単調非減少で、<InlineMath math="x \to -\infty" /> で 0、<InlineMath math="x \to \infty" /> で 1 に収束する（Theorem 2.2-1）。よって集合 <InlineMath math="S = \{x : F(x) = 1\}" /> は空でなく、下に有界である（十分小さい <InlineMath math="x" /> では <InlineMath math="F(x) < 1" />、したがって <InlineMath math="F(x) = 0" />）。<InlineMath math="c = \inf S" /> とおく。</p>
                        <p>単調性より、<InlineMath math="x > c" /> なら <InlineMath math="F(x) = 1" />、<InlineMath math="x < c" /> なら <InlineMath math="F(x) = 0" /> である。右連続性より <InlineMath math="\displaystyle F(c) = \lim_{x \downarrow c}F(x) = 1" /> である。確率の連続性より</p>
                        <BlockMath math="P(X < c) = \lim_{n \to \infty} F(c - 1/n) = 0" />
                        <p>なので、<InlineMath math="P(X = c) = F(c) - P(X < c) = 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>事象 <InlineMath math="A_1, \ldots, A_n" /> が相互独立なら</p>
                    <BlockMath math="P\Big(\bigcup_{i=1}^n A_i\Big) \ge 1 - \exp\Big(-\sum_{i=1}^n P(A_i)\Big)" />
                    <p>が成り立つことを示せ。さらに、相互独立な事象列 <InlineMath math="A_1, A_2, \ldots" /> が <InlineMath math="\displaystyle \sum_{i=1}^\infty P(A_i) = \infty" /> を満たすなら、<InlineMath math="\displaystyle P(\bigcup_{i=1}^\infty A_i) = 1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Proposition 4.1-2 より <InlineMath math="A_1^c, \ldots, A_n^c" /> も相互独立なので</p>
                        <BlockMath math="P\Big(\bigcap_{i=1}^n A_i^c\Big) = \prod_{i=1}^n (1 - P(A_i))" />
                        <p>である。実数 <InlineMath math="x" /> について <InlineMath math="1 - x \le e^{-x}" /> が成り立つ（<InlineMath math="g(x) = e^{-x} - 1 + x" /> は <InlineMath math="g(0) = 0" />、<InlineMath math="g'(x) = 1 - e^{-x}" /> が <InlineMath math="x = 0" /> で符号を負から正に変えるので <InlineMath math="g \ge 0" />）。各因子は非負なので</p>
                        <BlockMath math="\begin{aligned} \prod_{i=1}^n (1 - P(A_i)) &\le \prod_{i=1}^n e^{-P(A_i)} \\ &= \exp\Big(-\sum_{i=1}^n P(A_i)\Big) \end{aligned}" />
                        <p>となる。補集合をとれば第 1 の主張が得られる。</p>
                        <p className="mt-4">第 2 の主張：<InlineMath math="\displaystyle \bigcup_{i=1}^\infty A_i \supset \bigcup_{i=1}^n A_i" /> なので、すべての <InlineMath math="n" /> について</p>
                        <BlockMath math="P\Big(\bigcup_{i=1}^\infty A_i\Big) \ge 1 - \exp\Big(-\sum_{i=1}^n P(A_i)\Big)" />
                        <p>である。<InlineMath math="n \to \infty" /> で右辺は 1 に収束するので、左辺は 1 である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={11}>
                    <p><InlineMath math="X, Y" /> を独立な <InlineMath math="\mathcal{N}(0, 1)" /> とする。<InlineMath math="U = X + Y" /> と <InlineMath math="V = X - Y" /> が独立で、ともに <InlineMath math="\mathcal{N}(0, 2)" /> に従うことを示せ。ただし、2 次元の変数変換公式（3-3 測度論 の Theorem 5.5-2）を用いてよい。</p>
                    <ExerciseSolution>
                        <p>Corollary 4.2-2 (2) より <InlineMath math="(X, Y)" /> は結合密度 <InlineMath math="\frac{1}{2\pi}e^{-(x^2 + y^2)/2}" /> をもつ。線形写像 <InlineMath math="(x, y) \mapsto (u, v) = (x + y, x - y)" /> は全単射で、逆写像は <InlineMath math="x = (u + v)/2" />、<InlineMath math="y = (u - v)/2" /> である。逆写像のヤコビ行列式の絶対値は <InlineMath math="1/2" /> である。また</p>
                        <BlockMath math="x^2 + y^2 = \frac{(u + v)^2 + (u - v)^2}{4} = \frac{u^2 + v^2}{2}" />
                        <p>である。変数変換公式より、<InlineMath math="(U, V)" /> の結合密度は</p>
                        <BlockMath math="\begin{aligned} g(u, v) &= \frac{1}{2} \cdot \frac{1}{2\pi}e^{-(u^2 + v^2)/4} \\ &= \frac{e^{-u^2/4}}{\sqrt{4\pi}} \cdot \frac{e^{-v^2/4}}{\sqrt{4\pi}} \end{aligned}" />
                        <p>となる。右辺の各因子は <InlineMath math="\mathcal{N}(0, 2)" /> の密度である。結合密度が周辺密度の積に分解するので、積分すればそれぞれが <InlineMath math="U" /> と <InlineMath math="V" /> の周辺密度であり、Corollary 4.2-2 (2) より <InlineMath math="U" /> と <InlineMath math="V" /> は独立で、ともに <InlineMath math="\mathcal{N}(0, 2)" /> に従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={12}>
                    <p><InlineMath math="X \sim \mathrm{Be}(a, b)" /> ならば <InlineMath math="1 - X \sim \mathrm{Be}(b, a)" /> であることを示し、これを用いて一様分布の順序統計量について <InlineMath math="X_{(k)}" /> と <InlineMath math="1 - X_{(n-k+1)}" /> が同じ分布をもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y = 1 - X" /> の密度は <InlineMath math="g_Y(y) = g_X(1-y)" /> なので、次のようになる。</p>
                        <BlockMath math="g_Y(y) = \frac{y^{b-1} (1-y)^{a-1}}{B(a, b)}" />
                        <p><InlineMath math="B(a, b) = B(b, a)" />（積分の置換 <InlineMath math="t \to 1-t" />）なので、<InlineMath math="Y \sim \mathrm{Be}(b, a)" /> である。</p>
                        <p>Theorem 4.5-2 より <InlineMath math="X_{(n-k+1)} \sim \mathrm{Be}(n-k+1, k)" /> である。上の結果から <InlineMath math="1 - X_{(n-k+1)} \sim \mathrm{Be}(k, n-k+1)" /> となり、<InlineMath math="X_{(k)}" /> の分布と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
