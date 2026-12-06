import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_7_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>可積分な確率変数 <InlineMath math="X" /> の、部分 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{G}" /> に関する条件付き期待値 <InlineMath math="E[X \mid \mathcal{G}]" /> の定義を述べよ。また、公正なサイコロの目を <InlineMath math="X" />、<InlineMath math="A = \{X \le 2\}" />、<InlineMath math="\mathcal{G} = \{\emptyset, A, A^c, \Omega\}" /> として、<InlineMath math="E[X \mid \mathcal{G}]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>確率変数 <InlineMath math="Z" /> が (1) <InlineMath math="\mathcal{G}" />-可測かつ可積分で、(2) すべての <InlineMath math="G \in \mathcal{G}" /> について <InlineMath math="E[X 1_G] = E[Z 1_G]" /> を満たすとき、<InlineMath math="Z" /> を <InlineMath math="E[X \mid \mathcal{G}]" /> と書く。このような <InlineMath math="Z" /> はほとんど確実に一意である（Definition 5.2-1、Theorem 5.2-1）。</p>
                        <p><InlineMath math="\mathcal{G}" /> は分割 <InlineMath math="\{A, A^c\}" /> から生成されるので、Example 5.2-2 (3) より</p>
                        <BlockMath math="E[X \mid \mathcal{G}] = \begin{cases} (1 + 2)/2 = 3/2 & (X \le 2) \\ (3 + 4 + 5 + 6)/4 = 9/2 & (X \ge 3) \end{cases}" />
                        <p>である。確認として、<InlineMath math="(3/2)(1/3) + (9/2)(2/3) = 7/2 = E[X]" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="X, Y" /> は <InlineMath math="\{0, 1\}" /> に値をとり、<InlineMath math="P(X = 0, Y = 0) = 0.1" />、<InlineMath math="P(X = 0, Y = 1) = 0.3" />、<InlineMath math="P(X = 1, Y = 0) = 0.2" />、<InlineMath math="P(X = 1, Y = 1) = 0.4" /> とする。<InlineMath math="E[X \mid Y]" /> を求め、<InlineMath math="E\big[E[X \mid Y]\big] = E[X]" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(Y = 0) = 0.3" />、<InlineMath math="P(Y = 1) = 0.7" /> なので、Definition 5.1-2 より</p>
                        <BlockMath math="\begin{aligned} E[X \mid Y = 0] &= \frac{0.2}{0.3} = \frac{2}{3}, \\ E[X \mid Y = 1] &= \frac{0.4}{0.7} = \frac{4}{7} \end{aligned}" />
                        <p>である。よって <InlineMath math="E[X \mid Y]" /> は <InlineMath math="Y = 0" /> のとき <InlineMath math="2/3" />、<InlineMath math="Y = 1" /> のとき <InlineMath math="4/7" /> をとる。その期待値は <InlineMath math="(2/3)(0.3) + (4/7)(0.7) = 0.2 + 0.4 = 0.6" /> であり、<InlineMath math="E[X] = P(X = 1) = 0.6" /> と一致する（Theorem 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="X" /> は有界、<InlineMath math="Y" /> は可積分で <InlineMath math="E[Y] = 2" /> とし、<InlineMath math="X" /> と <InlineMath math="Y" /> は独立とする。<InlineMath math="E[X^2 Y + 3X \mid X]" /> を求めよ。使った性質も述べよ。</p>
                    <ExerciseSolution>
                        <p>線形性（Theorem 5.3-1 (1)）より <InlineMath math="E[X^2 Y \mid X] + 3E[X \mid X]" /> である。<InlineMath math="X^2" /> は有界な <InlineMath math="\sigma(X)" />-可測確率変数なので、取り出し性（Theorem 5.3-3）より <InlineMath math="E[X^2 Y \mid X] = X^2 E[Y \mid X]" /> である。<InlineMath math="Y" /> は <InlineMath math="\sigma(X)" /> と独立なので <InlineMath math="E[Y \mid X] = E[Y] = 2" />（Theorem 5.3-1 (6)）、また <InlineMath math="E[X \mid X] = X" />（Theorem 5.3-1 (5)）である。よって</p>
                        <BlockMath math="E[X^2 Y + 3X \mid X] = 2X^2 + 3X" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="(X, Y)" /> が結合密度 <InlineMath math="f(x, y) = e^{-y}" />（<InlineMath math="0 < x < y" />、それ以外で 0）をもつとする。<InlineMath math="E[X \mid Y]" /> と <InlineMath math="E[Y \mid X]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>周辺密度は <InlineMath math="\displaystyle f_Y(y) = \int_0^y e^{-y}\,dx = ye^{-y}" />（<InlineMath math="y > 0" />）、<InlineMath math="\displaystyle f_X(x) = \int_x^\infty e^{-y}\,dy = e^{-x}" />（<InlineMath math="x > 0" />）である。</p>
                        <p><InlineMath math="Y = y" /> のもとでの <InlineMath math="X" /> の条件付き密度は <InlineMath math="e^{-y}/(ye^{-y}) = 1/y" />（<InlineMath math="0 < x < y" />）で、<InlineMath math="U(0, y)" /> の密度である。よって <InlineMath math="E[X \mid Y] = Y/2" /> である。</p>
                        <p><InlineMath math="X = x" /> のもとでの <InlineMath math="Y" /> の条件付き密度は <InlineMath math="e^{-y}/e^{-x} = e^{-(y - x)}" />（<InlineMath math="y > x" />）で、<InlineMath math="Y - x" /> が <InlineMath math="\mathrm{Exp}(1)" /> に従うことを表す。よって <InlineMath math="E[Y \mid X] = X + 1" /> である（Definition 5.1-3、Example 5.2-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="X \in L^2" /> とし、<InlineMath math="\mathrm{Var}(X \mid Y) = E[X^2 \mid Y] - (E[X \mid Y])^2" /> とおく。分散の分解公式</p>
                    <BlockMath math="\mathrm{Var}(X) = E[\mathrm{Var}(X \mid Y)] + \mathrm{Var}(E[X \mid Y])" />
                    <p>を示せ。さらに、<InlineMath math="Y \sim U(0, 1)" /> で、<InlineMath math="Y = y" /> のもとで <InlineMath math="X" /> が <InlineMath math="U(0, y)" /> に従う（結合密度 <InlineMath math="1/y" />、<InlineMath math="0 < x < y < 1" />）とき、<InlineMath math="\mathrm{Var}(X)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 5.3-4 より <InlineMath math="E[X \mid Y] \in L^2" /> である。Theorem 5.3-1 (4) を <InlineMath math="X^2" /> に適用すると</p>
                        <BlockMath math="\begin{aligned} E[\mathrm{Var}(X \mid Y)] &= E[X^2] - E\big[(E[X \mid Y])^2\big], \\ \mathrm{Var}(E[X \mid Y]) &= E\big[(E[X \mid Y])^2\big] - (E[X])^2 \end{aligned}" />
                        <p>である（2 行目では <InlineMath math="E[E[X \mid Y]] = E[X]" /> を使った）。両者を足すと <InlineMath math="E[X^2] - (E[X])^2 = \mathrm{Var}(X)" /> となる。</p>
                        <p className="mt-4">例では、一様分布の平均と分散から <InlineMath math="E[X \mid Y] = Y/2" />、<InlineMath math="\mathrm{Var}(X \mid Y) = Y^2/12" /> である（Proposition 5.4-3）。<InlineMath math="E[Y^2] = 1/3" />、<InlineMath math="\mathrm{Var}(Y) = 1/12" /> なので</p>
                        <BlockMath math="\mathrm{Var}(X) = \frac{1}{12} \cdot \frac{1}{3} + \frac{1}{4} \cdot \frac{1}{12} = \frac{1}{36} + \frac{1}{48} = \frac{7}{144}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="X_1, \ldots, X_n" /> を可積分な i.i.d. 列とし、<InlineMath math="S_n = X_1 + \cdots + X_n" /> とする。<InlineMath math="E[X_1 \mid S_n] = S_n / n" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="i \ne 1" /> について、<InlineMath math="X_1" /> と <InlineMath math="X_i" /> を入れ替えた確率ベクトルは、もとの <InlineMath math="(X_1, \ldots, X_n)" /> と同じ結合分布をもつ（独立で同分布なので、結合分布は周辺分布の積で、成分の入れ替えで変わらない）。<InlineMath math="S_n" /> は入れ替えで変わらないので、すべてのボレル集合 <InlineMath math="B" /> について</p>
                        <BlockMath math="E[X_1 1_{\{S_n \in B\}}] = E[X_i 1_{\{S_n \in B\}}]" />
                        <p>である。よって <InlineMath math="E[X_1 \mid S_n]" /> は <InlineMath math="E[X_i \mid S_n]" /> の版でもある。線形性と Theorem 5.3-1 (5) より</p>
                        <BlockMath math="n\,E[X_1 \mid S_n] = \sum_{i=1}^n E[X_i \mid S_n] = E[S_n \mid S_n] = S_n" />
                        <p>となり、主張が従う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="(X, Y)" /> がパラメータ <InlineMath math="(\mu_1, \mu_2, \sigma_1, \sigma_2, \rho) = (0, 0, 1, 1, 1/2)" /> の 2 次元正規分布に従うとする。<InlineMath math="X = 1" /> が与えられたときの <InlineMath math="Y" /> の条件付き分布を求め、<InlineMath math="P(Y > 1 \mid X = 1)" /> の近似値を求めよ。ただし標準正規分布の分布関数 <InlineMath math="\Phi" /> について <InlineMath math="\Phi(0.577) \approx 0.718" /> としてよい。</p>
                    <ExerciseSolution>
                        <p>Example 5.4-3 より、条件付き分布は <InlineMath math="\mathcal{N}(m, \tau^2)" /> で</p>
                        <BlockMath math="m = \rho x = \frac{1}{2}, \qquad \tau^2 = 1 - \rho^2 = \frac{3}{4}" />
                        <p>である。よって</p>
                        <BlockMath math="\begin{aligned} P(Y > 1 \mid X = 1) &= 1 - \Phi\Big(\frac{1 - 1/2}{\sqrt{3}/2}\Big) \\ &= 1 - \Phi(0.577) \approx 0.282 \end{aligned}" />
                        <p>である。条件を付けない場合の <InlineMath math="P(Y > 1) = 1 - \Phi(1) \approx 0.159" /> より大きい。正の相関があるので、<InlineMath math="X" /> が大きいと分かれば <InlineMath math="Y" /> も大きくなりやすい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="X, Y \in L^2" /> が <InlineMath math="E[X \mid Y] = Y" /> かつ <InlineMath math="E[Y \mid X] = X" /> を満たすなら、<InlineMath math="X = Y" /> がほとんど確実に成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 5.3-4 より、<InlineMath math="X - E[X \mid Y] = X - Y" /> は <InlineMath math="L^2(\sigma(Y))" /> のすべての元と直交する。<InlineMath math="Y \in L^2(\sigma(Y))" /> なので <InlineMath math="E[(X - Y)Y] = 0" /> である。同様に、<InlineMath math="Y - X" /> は <InlineMath math="X \in L^2(\sigma(X))" /> と直交するので <InlineMath math="E[(Y - X)X] = 0" /> である。2 式を足すと</p>
                        <BlockMath math="0 = E[(X - Y)Y] - E[(X - Y)X] = -E[(X - Y)^2]" />
                        <p>となる。よって <InlineMath math="E[(X - Y)^2] = 0" /> であり、Theorem 3.2-1 (4) より <InlineMath math="X = Y" /> がほとんど確実に成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="X \in L^2" /> と部分 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{G}" /> について、ほとんど確実に</p>
                    <BlockMath math="\big(E[X \mid \mathcal{G}]\big)^2 \le E[X^2 \mid \mathcal{G}]" />
                    <p>が成り立つことを示せ（条件付きイェンセンの不等式の特別な場合）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z = E[X \mid \mathcal{G}]" />、<InlineMath math="W = E[X^2 \mid \mathcal{G}]" /> とおく。各有理数 <InlineMath math="q" /> について <InlineMath math="(X - q)^2 = X^2 - 2qX + q^2 \ge 0" /> なので、線形性・単調性と定数の条件付き期待値（Theorem 5.3-1 (1)(2)(5)）より</p>
                        <BlockMath math="W - 2qZ + q^2 \ge 0" />
                        <p>が、ある零集合 <InlineMath math="N_q" /> の外で成り立つ。<InlineMath math="\displaystyle N = \bigcup_{q \in \mathbb{Q}} N_q" /> は可算個の零集合の和なので零集合である。</p>
                        <p><InlineMath math="\omega \notin N" /> を固定すると、<InlineMath math="q \mapsto W(\omega) - 2qZ(\omega) + q^2" /> は連続関数で、すべての有理数 <InlineMath math="q" /> で非負なので、すべての実数 <InlineMath math="q" /> で非負である。<InlineMath math="q = Z(\omega)" /> とおくと</p>
                        <BlockMath math="W(\omega) - Z(\omega)^2 \ge 0" />
                        <p>となる。よって <InlineMath math="Z^2 \le W" /> がほとんど確実に成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="X" /> を可積分、<InlineMath math="\mathcal{G}, \mathcal{H}" /> を部分 <InlineMath math="\sigma" />-加法族とし、<InlineMath math="\mathcal{H}" /> は <InlineMath math="\sigma(X)" /> と <InlineMath math="\mathcal{G}" /> を合わせて生成される <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{K}" /> と独立であるとする（すなわち <InlineMath math="A \in \mathcal{K}" />、<InlineMath math="H \in \mathcal{H}" /> について <InlineMath math="P(A \cap H) = P(A)P(H)" />）。<InlineMath math="\mathcal{G}" /> と <InlineMath math="\mathcal{H}" /> を合わせて生成される <InlineMath math="\sigma" />-加法族を <InlineMath math="\mathcal{G} \vee \mathcal{H}" /> とするとき</p>
                    <BlockMath math="E[X \mid \mathcal{G} \vee \mathcal{H}] = E[X \mid \mathcal{G}]" />
                    <p>を示せ。ただし、ディンキンの <InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z = E[X \mid \mathcal{G}]" /> は <InlineMath math="\mathcal{G}" />-可測なので <InlineMath math="\mathcal{G} \vee \mathcal{H}" />-可測で、可積分である。示すべきことは、すべての <InlineMath math="A \in \mathcal{G} \vee \mathcal{H}" /> について <InlineMath math="E[X 1_A] = E[Z 1_A]" /> が成り立つことである。</p>
                        <p>(i) <InlineMath math="A = G \cap H" />（<InlineMath math="G \in \mathcal{G}" />、<InlineMath math="H \in \mathcal{H}" />）の場合。<InlineMath math="X 1_G" /> は <InlineMath math="\mathcal{K}" />-可測、<InlineMath math="1_H" /> は <InlineMath math="\mathcal{H}" />-可測なので独立であり、Theorem 4.3-1 より <InlineMath math="E[X 1_G 1_H] = E[X 1_G]P(H)" /> である。同様に <InlineMath math="Z 1_G" /> は <InlineMath math="\mathcal{G} \subset \mathcal{K}" />-可測なので <InlineMath math="E[Z 1_G 1_H] = E[Z 1_G]P(H)" /> である。条件付き期待値の定義より <InlineMath math="E[X 1_G] = E[Z 1_G]" /> なので、<InlineMath math="E[X 1_A] = E[Z 1_A]" /> となる。</p>
                        <p>(ii) <InlineMath math="\mathcal{L} = \{A \in \mathcal{G} \vee \mathcal{H} : E[X 1_A] = E[Z 1_A]\}" /> は <InlineMath math="\lambda" />-系である。実際、<InlineMath math="\Omega \in \mathcal{L}" /> は (i) で <InlineMath math="G = H = \Omega" /> とした場合であり、<InlineMath math="A \in \mathcal{L}" /> なら <InlineMath math="E[X 1_{A^c}] = E[X] - E[X 1_A] = E[Z] - E[Z 1_A] = E[Z 1_{A^c}]" /> である。互いに素な <InlineMath math="A_k \in \mathcal{L}" /> の和 <InlineMath math="A" /> については、<InlineMath math="|X 1_{A_1 \cup \cdots \cup A_k}| \le |X|" /> なので優収束定理より <InlineMath math="\displaystyle E[X 1_A] = \sum_k E[X 1_{A_k}]" /> であり、<InlineMath math="Z" /> についても同様である。</p>
                        <p>(iii) <InlineMath math="\{G \cap H : G \in \mathcal{G}, H \in \mathcal{H}\}" /> は共通部分で閉じ、<InlineMath math="\mathcal{G}" /> と <InlineMath math="\mathcal{H}" /> を含むので <InlineMath math="\mathcal{G} \vee \mathcal{H}" /> を生成する。(i) よりこの族は <InlineMath math="\mathcal{L}" /> に含まれるので、<InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理より <InlineMath math="\mathcal{L} = \mathcal{G} \vee \mathcal{H}" /> である。一意性（Theorem 5.2-1）より主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
