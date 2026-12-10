import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_7_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>微分作用素の主シンボルと、楕円型の定義を述べよ。また、ホッジ・ラプラシアン <InlineMath math="\Delta" /> の主シンボルを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m" /> 階の作用素 <InlineMath math="\displaystyle Ps = \sum_{|\alpha|\le m}a_\alpha\partial^\alpha s" /> の主シンボルは、<InlineMath math="\displaystyle \sigma_m(P)(x,\xi) = \sum_{|\alpha|=m}a_\alpha(x)(i\xi)^\alpha" /> で、<InlineMath math="\xi \ne 0" /> で常に同型のとき楕円型である（Definition 9.1-2）。<InlineMath math="\sigma_2(\Delta)(\xi) = |\xi|^2\,\mathrm{id}" /> である（Proposition 9.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>楕円型作用素の解析的指数の定義と、マッキーン＝シンガーの公式を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{ind}(P) = \dim\ker P - \dim\ker P^*" /> である（Definition 9.2-1）。任意の <InlineMath math="t > 0" /> に対し、<InlineMath math="\mathrm{ind}(P) = \mathrm{Tr}(e^{-tP^*P}) - \mathrm{Tr}(e^{-tPP^*})" /> である（Theorem 9.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>閉リーマン面上の複素直線束 <InlineMath math="L" /> に対する、リーマン＝ロッホの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>種数 <InlineMath math="g" /> の閉リーマン面で、<InlineMath math="\dim H^0(\Sigma,L) - h^{0,1}(L) = \deg L + 1 - g" /> である（Theorem 9.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="\mathbb{R}^2" /> 上の2つの作用素 <InlineMath math="P = \partial_x + i\partial_y" /> と、波動作用素 <InlineMath math="W = \partial_x^2 - \partial_y^2" /> の主シンボルを求め、楕円型かどうか判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma_1(P)(\xi) = i(\xi_1 + i\xi_2)" /> で、<InlineMath math="\xi \ne 0" /> のとき <InlineMath math="\xi_1 + i\xi_2 \ne 0" /> なので、楕円型である。<InlineMath math="\sigma_2(W)(\xi) = -(\xi_1^2 - \xi_2^2)" /> は、<InlineMath math="\xi = (1,1) \ne 0" /> で <InlineMath math="0" /> になるので、楕円型でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p>種数 <InlineMath math="2" /> の向き付けられた閉曲面と、<InlineMath math="S^1\times S^2" /> の、ド・ラーム作用素 <InlineMath math="D = d + d^* : \Omega^{\mathrm{ev}} \to \Omega^{\mathrm{odd}}" /> の指数を求めよ。ただし、<InlineMath math="S^1\times S^2" /> のベッティ数は <InlineMath math="b_0 = b_1 = b_2 = b_3 = 1" /> である。</p>
                    <ExerciseSolution>
                        <p>Theorem 9.2-1 により、<InlineMath math="\mathrm{ind}(D) = \chi" /> である。種数 <InlineMath math="2" /> の曲面では、<InlineMath math="b_0 = b_2 = 1" />、<InlineMath math="b_1 = 4" /> なので <InlineMath math="\chi = 1 - 4 + 1 = -2" /> である。<InlineMath math="S^1\times S^2" /> では、<InlineMath math="\chi = 1 - 1 + 1 - 1 = 0" /> である（奇数次元、Corollary 9.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p><InlineMath math="S^2" /> 上の直線束 <InlineMath math="L_k" /> のドルボー作用素の指数を、<InlineMath math="k = -2" /> と <InlineMath math="k = 3" /> について求め、<InlineMath math="k = -2" /> では、<InlineMath math="h^{0,1}(L_{-2})" /> に関して何がわかるか答えよ。</p>
                    <ExerciseSolution>
                        <p>Example 9.2-3 により、<InlineMath math="\mathrm{ind}(\bar\partial_{L_k}) = k + 1" /> である。<InlineMath math="k = 3" /> で <InlineMath math="4" />、<InlineMath math="k = -2" /> で <InlineMath math="-1" /> である。<InlineMath math="k = -2" /> では、<InlineMath math="\dim H^0 - h^{0,1} = -1" /> なので、<InlineMath math="h^{0,1}(L_{-2}) = \dim H^0 + 1 \ge 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p>閉4次元多様体 <InlineMath math="M = \mathbb{C}P^2\#\mathbb{C}P^2" /> の <InlineMath math="H^2" /> 上の交叉形式が、単位行列 <InlineMath math="\mathrm{diag}(1,1)" /> であるとして、<InlineMath math="\tau(M)" /> と <InlineMath math="\displaystyle \int_Mp_1" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>単位行列の固有値は <InlineMath math="1,1" /> なので、<InlineMath math="b^+ = 2" />、<InlineMath math="b^- = 0" /> で、<InlineMath math="\tau = 2" /> である。Theorem 9.4-1 により、次を得る。</p>
                        <BlockMath math="\int_Mp_1 = 3\tau(M) = 6" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p>断面曲率が定数 <InlineMath math="\kappa" /> の、向き付けられた閉4次元リーマン多様体 <InlineMath math="M" /> の符号数が <InlineMath math="0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>定曲率では、正規直交標構で <InlineMath math="F^i{}_j = \kappa\,e^i\wedge e^j" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="\mathrm{tr}(F^2) = \sum_{i,j}F^i{}_j\wedge F^j{}_i = \kappa^2\sum_{i,j}e^i\wedge e^j\wedge e^j\wedge e^i" />
                        <p><InlineMath math="e^j\wedge e^j = 0" /> なので、各項は <InlineMath math="0" /> で、<InlineMath math="\mathrm{tr}(F^2) = 0" /> である。Example 8.3-3 により <InlineMath math="p_1(\nabla) = -\frac{1}{8\pi^2}\mathrm{tr}(F^2) = 0" /> で、Theorem 9.4-1 により <InlineMath math="\displaystyle \tau(M) = \frac13\int_Mp_1 = 0" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p>種数 <InlineMath math="g" /> の閉リーマン面上の複素直線束 <InlineMath math="L" /> が、<InlineMath math="\deg L \ge g" /> を満たすならば、<InlineMath math="\bar\partial_L" /> の核は <InlineMath math="0" /> でない、つまり <InlineMath math="L" /> は零でない正則切断をもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 9.4-2 により、<InlineMath math="\dim H^0(\Sigma,L) = \deg L + 1 - g + h^{0,1}(L)" /> である。<InlineMath math="h^{0,1}(L) \ge 0" /> と、<InlineMath math="\deg L \ge g" /> から、次を得る。</p>
                        <BlockMath math="\dim H^0(\Sigma,L) \ge \deg L + 1 - g \ge 1" />
                        <p>よって <InlineMath math="\ker\bar\partial_L = H^0(\Sigma,L)" /> は <InlineMath math="0" /> でなく、零でない正則切断が存在する。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p><InlineMath math="\mathbb{R}^n" /> の標準内積に関して、<InlineMath math="\xi \in \mathbb{R}^n" /> に対し、<InlineMath math="\xi\wedge" /> と、<InlineMath math="\xi" /> に対応するベクトルとの縮約 <InlineMath math="\iota_\xi" /> が、微分形式の空間 <InlineMath math="\Lambda^*\mathbb{R}^n" /> 上で、次を満たすことを証明せよ。</p>
                    <BlockMath math="\xi\wedge\iota_\xi + \iota_\xi\,\xi\wedge = |\xi|^2" />
                    <ExerciseSolution>
                        <p>両辺は <InlineMath math="\xi" /> について、回転で共変なので、回転して <InlineMath math="\xi = a\,e^1" />（<InlineMath math="a = |\xi|" />）としてよい。<InlineMath math="\Lambda^*" /> の基底 <InlineMath math="e^I = e^{i_1}\wedge\cdots\wedge e^{i_k}" /> に対して調べる。</p>
                        <p><InlineMath math="1 \in I" /> のとき、<InlineMath math="\xi\wedge e^I = 0" /> で、<InlineMath math="\iota_\xi e^I = a\,e^{I\setminus\{1\}}" />（符号は、<InlineMath math="1" /> が先頭なので <InlineMath math="+" />）、<InlineMath math="\xi\wedge\iota_\xi e^I = a^2e^I" /> である。したがって、左辺は <InlineMath math="a^2e^I" /> である。</p>
                        <p><InlineMath math="1 \notin I" /> のとき、<InlineMath math="\iota_\xi e^I = 0" /> で、<InlineMath math="\iota_\xi(\xi\wedge e^I) = \iota_\xi(a\,e^1\wedge e^I) = a^2e^I" /> である。いずれの場合も左辺は <InlineMath math="|\xi|^2e^I" /> に等しい。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
