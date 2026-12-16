import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_13_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="\mathbb{R}^2 \setminus \{0\}" />、<InlineMath math="\mathbb{R}^3 \setminus \{0\}" /> の基本群を、それぞれ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{R}^n \setminus \{0\} \simeq S^{n-1}" /> である（Lemma 5.1-1）。したがって <InlineMath math="\pi_1(\mathbb{R}^2 \setminus \{0\}) \cong \pi_1(S^1) \cong \mathbb{Z}" /> で、<InlineMath math="\pi_1(\mathbb{R}^3 \setminus \{0\}) \cong \pi_1(S^2) = 1" /> である（Theorem 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>3 次元トーラス <InlineMath math="T^3 = S^1 \times S^1 \times S^1" /> と <InlineMath math="S^2 \times S^1" /> の基本群を求めよ。</p>
                    <ExerciseSolution>
                        <p>Corollary 5.2-1 により <InlineMath math="\pi_1(T^3) \cong \mathbb{Z}^3" /> である。Theorem 5.2-1 と Theorem 5.1-1 により、<InlineMath math="\pi_1(S^2 \times S^1) \cong \pi_1(S^2) \times \pi_1(S^1) = 1 \times \mathbb{Z} \cong \mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>群 <InlineMath math="G = \langle a, b \mid a^2 b^{-3} \rangle" /> のアーベル化を求めよ。</p>
                    <ExerciseSolution>
                        <p>関係式に含まれる <InlineMath math="a, b" /> の指数の和は <InlineMath math="(2, -3)" /> である。Proposition 5.3-1 により、<InlineMath math="G^{\mathrm{ab}} \cong \mathbb{Z}^2/\langle (2, -3) \rangle" /> である。<InlineMath math="(m, n) \mapsto 3m + 2n" /> は、全射準同型で、核は <InlineMath math="\{(2k, -3k)\}" />（<InlineMath math="3m + 2n = 0" /> のとき <InlineMath math="m = 2k" />、<InlineMath math="n = -3k" />）であるから、<InlineMath math="G^{\mathrm{ab}} \cong \mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{R}P^2" /> は、<InlineMath math="S^2" /> ともトーラス <InlineMath math="T^2" /> ともホモトピー同値でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>ホモトピー同値な空間の基本群は同型である（Corollary 2.3-1）。<InlineMath math="\pi_1(\mathbb{R}P^2) \cong \mathbb{Z}/2\mathbb{Z}" />（Theorem 5.2-2）、<InlineMath math="\pi_1(S^2) = 1" />、<InlineMath math="\pi_1(T^2) \cong \mathbb{Z}^2" /> は、互いに同型でない（位数が 2、1、無限である）。したがって、どの 2 つもホモトピー同値でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>種数 2 の向き付け可能な閉曲面 <InlineMath math="\Sigma_2" /> と、向き付け不可能な閉曲面 <InlineMath math="N_3" /> の基本群の表示と、アーベル化を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 5.3-1 により、</p>
                        <BlockMath math="\begin{aligned} \pi_1(\Sigma_2) &\cong \langle a_1, b_1, a_2, b_2 \mid [a_1, b_1][a_2, b_2] \rangle, \\ \pi_1(N_3) &\cong \langle a_1, a_2, a_3 \mid a_1^2 a_2^2 a_3^2 \rangle \end{aligned}" />
                        <p>である。<InlineMath math="\Sigma_2" /> の関係式は、各生成元の指数の和が <InlineMath math="0" /> であるから、アーベル化は <InlineMath math="\mathbb{Z}^4" /> である。<InlineMath math="N_3" /> の関係式の指数の和は <InlineMath math="(2, 2, 2)" /> で、<InlineMath math="\mathbb{Z}^3/\langle (2, 2, 2) \rangle \cong \mathbb{Z}^2 \oplus \mathbb{Z}/2\mathbb{Z}" /> である（Theorem 5.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="\mathbb{R}P^3" /> と <InlineMath math="S^3" /> は、ホモトピー同値でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi_1(S^3) = 1" />（Theorem 5.1-1）に対し、<InlineMath math="\pi_1(\mathbb{R}P^3) \cong \mathbb{Z}/2\mathbb{Z}" />（Theorem 5.2-2）で、互いに同型でない。ホモトピー同値な空間の基本群は同型であるから（Corollary 2.3-1）、<InlineMath math="\mathbb{R}P^3" /> と <InlineMath math="S^3" /> はホモトピー同値でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="S_3" /> の元 <InlineMath math="\alpha = (1\ 2)" />、<InlineMath math="\beta = (1\ 2\ 3)" /> について、<InlineMath math="\alpha^2 = \beta^3" /> を確かめ、<InlineMath math="\alpha\beta \ne \beta\alpha" /> を示せ。これから、三つ葉結び目群 <InlineMath math="\langle a, b \mid a^2 = b^3 \rangle" /> が非可換であることを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha^2 = e" />、<InlineMath math="\beta^3 = e" /> であるから <InlineMath math="\alpha^2 = \beta^3" /> である。合成を右から左に行うと、<InlineMath math="\alpha\beta(1) = \alpha(2) = 1" />、<InlineMath math="\beta\alpha(1) = \beta(2) = 3" /> で、<InlineMath math="\alpha\beta \ne \beta\alpha" /> である。</p>
                        <p className="mt-4"><InlineMath math="a \mapsto \alpha" />、<InlineMath math="b \mapsto \beta" /> は、関係式を保つから準同型 <InlineMath math="\theta : G \to S_3" /> を定める。<InlineMath math="G" /> が可換ならば <InlineMath math="ab = ba" /> で、<InlineMath math="\alpha\beta = \theta(ab) = \theta(ba) = \beta\alpha" /> となって矛盾する。したがって <InlineMath math="G" /> は非可換である（Proposition 5.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="h \ne h'" /> のとき、向き付け不可能な閉曲面 <InlineMath math="N_h" /> と <InlineMath math="N_{h'}" /> がホモトピー同値でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 5.3-1 により、<InlineMath math="\pi_1(N_h) \cong \langle a_1, \ldots, a_h \mid a_1^2 \cdots a_h^2 \rangle" /> である。Proposition 5.3-1 により、アーベル化は <InlineMath math="\mathbb{Z}^h/\langle (2, \ldots, 2) \rangle" /> である。<InlineMath math="\mathbb{Z}^h" /> の基底 <InlineMath math="e_1, \ldots, e_{h-1}, f = e_1 + \cdots + e_h" /> をとると、<InlineMath math="(2, \ldots, 2) = 2f" /> であるから、商は <InlineMath math="\mathbb{Z}^{h-1} \oplus \mathbb{Z}/2\mathbb{Z}" /> である。</p>
                        <p className="mt-4">位数有限の元全体は部分群 <InlineMath math="T \cong \mathbb{Z}/2\mathbb{Z}" /> をなし、<InlineMath math="N_h" /> のアーベル化 <InlineMath math="A_h" /> について <InlineMath math="A_h/T \cong \mathbb{Z}^{h-1}" /> である。ホモトピー同値ならば基本群が同型で（Corollary 2.3-1）、アーベル化も同型であるから、<InlineMath math="A_h/T" /> の階数が等しい。したがって <InlineMath math="h - 1 = h' - 1" />、すなわち <InlineMath math="h = h'" /> である。対偶により、<InlineMath math="h \ne h'" /> のとき <InlineMath math="N_h" /> と <InlineMath math="N_{h'}" /> はホモトピー同値でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="\mathbb{R}P^2 \times \mathbb{R}P^2" /> の基本群を求め、この空間が <InlineMath math="\mathbb{R}P^4" /> とホモトピー同値でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 5.2-1 と Theorem 5.2-2 により、</p>
                        <BlockMath math="\pi_1(\mathbb{R}P^2 \times \mathbb{R}P^2) \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" />
                        <p>で、位数 4 の群で、すべての元の 2 乗が単位元である。一方、<InlineMath math="\pi_1(\mathbb{R}P^4) \cong \mathbb{Z}/2\mathbb{Z}" /> は位数 2 である（Theorem 5.2-2）。位数が異なるから、基本群は同型でなく、2 つの空間はホモトピー同値でない（Corollary 2.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>群 <InlineMath math="G = \langle a, b \mid a^2 = b^3 \rangle" /> と、その元 <InlineMath math="z = a^2" /> が生成する部分群 <InlineMath math="\langle z \rangle" /> について、<InlineMath math="\langle z \rangle" /> は <InlineMath math="G" /> の正規部分群で、<InlineMath math="G/\langle z \rangle \cong \mathbb{Z}/2\mathbb{Z} * \mathbb{Z}/3\mathbb{Z}" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z = a^2" /> は <InlineMath math="a" /> と可換、<InlineMath math="z = b^3" /> は <InlineMath math="b" /> と可換であるから、<InlineMath math="z" /> は <InlineMath math="G" /> の中心に属する。したがって、<InlineMath math="\langle z \rangle" /> は正規部分群で、<InlineMath math="\langle\!\langle z \rangle\!\rangle = \langle z \rangle" /> である。</p>
                        <p className="mt-4">商群 <InlineMath math="G/\langle z \rangle" /> は、<InlineMath math="G" /> の表示に関係式 <InlineMath math="a^2 = 1" /> を加えて得られる群で、<InlineMath math="\langle a, b \mid a^2 = b^3,\ a^2 = 1 \rangle" /> である。この関係式の組は、<InlineMath math="a^2 = 1" /> と <InlineMath math="b^3 = a^2 = 1" /> の組と同値であるから、</p>
                        <BlockMath math="G/\langle z \rangle \cong \langle a, b \mid a^2, b^3 \rangle \cong \mathbb{Z}/2\mathbb{Z} * \mathbb{Z}/3\mathbb{Z}" />
                        <p>である（右辺は <InlineMath math="\langle a \mid a^2 \rangle" /> と <InlineMath math="\langle b \mid b^3 \rangle" /> の自由積の表示、Definition 4.1-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
