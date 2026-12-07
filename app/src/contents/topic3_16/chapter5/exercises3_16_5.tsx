import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_16_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>図式 <InlineMath math="D \colon \mathcal{J} \to \mathcal{C}" /> の上の錐と、極限の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>錐は、頂点 <InlineMath math="N" /> と射の族 <InlineMath math="\lambda_j \colon N \to D_j" /> で、<InlineMath math="\mathcal{J}" /> の各射 <InlineMath math="\alpha \colon j \to k" /> に対し <InlineMath math="D(\alpha) \lambda_j = \lambda_k" /> を満たすものである（Definition 5.1-2）。極限は錐 <InlineMath math="(L, \pi)" /> で、任意の錐 <InlineMath math="(N, \lambda)" /> に対し <InlineMath math="\pi_j u = \lambda_j" /> となる <InlineMath math="u \colon N \to L" /> がただ1つ存在するものである（Definition 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>順序集合を圏とみるとき、終対象、始対象、2元 <InlineMath math="a, b" /> の直積と余積はそれぞれ何か。</p>
                    <ExerciseSolution>
                        <p>終対象は最大元、始対象は最小元である。直積は下限 <InlineMath math="a \wedge b" />、余積は上限 <InlineMath math="a \vee b" /> である（Example 5.2-1、Example 5.3-2）。いずれも存在しない場合がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="\mathbf{Set}" /> で、<InlineMath math="f, g \colon \mathbb{R} \to \mathbb{R}" /> を <InlineMath math="f(x) = x^2" />、<InlineMath math="g(x) = x + 2" /> とする。<InlineMath math="f, g" /> の等化子を求めよ。</p>
                    <ExerciseSolution>
                        <p>等化子は <InlineMath math="\{x \mid x^2 = x + 2\}" /> とその包含写像である。<InlineMath math="x^2 - x - 2 = (x - 2)(x + 1)" /> なので、<InlineMath math="\{-1, 2\}" /> となる（Example 5.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbf{Set}" /> で、<InlineMath math="f \colon \{1, 2, 3\} \to \{0, 1\}" /> を奇数なら <InlineMath math="1" />、偶数なら <InlineMath math="0" /> とする写像、<InlineMath math="g \colon \{4, 5\} \to \{0, 1\}" /> を同じ規則の写像とする。引き戻しを求め、元の個数を答えよ。</p>
                    <ExerciseSolution>
                        <p>引き戻しは <InlineMath math="\{(a, b) \mid f(a) = g(b)\}" /> である。<InlineMath math="f" /> の値は <InlineMath math="1, 0, 1" />、<InlineMath math="g" /> の値は <InlineMath math="4" /> で <InlineMath math="0" />、<InlineMath math="5" /> で <InlineMath math="1" /> である。よって次の3元である。</p>
                        <BlockMath math="\{(2, 4), (1, 5), (3, 5)\}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\mathbf{Ab}" /> で、<InlineMath math="f \colon \mathbb{Z} \to \mathbb{Z}" /> を6倍写像、<InlineMath math="g" /> を零写像とする。<InlineMath math="f, g" /> の等化子と余等化子を求めよ。</p>
                    <ExerciseSolution>
                        <p>等化子は <InlineMath math="\ker(f - g) = \ker f = 0" /> である。余等化子は <InlineMath math="\mathbb{Z} / \mathrm{Im}(f - g) = \mathbb{Z}/6" /> と自然な射影である（Example 5.3-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>終対象 <InlineMath math="1" /> をもつ圏で、任意の対象 <InlineMath math="A" /> について、<InlineMath math="A" /> と射影 <InlineMath math="\mathrm{id}_A" /> および唯一の射 <InlineMath math="A \to 1" /> は、直積 <InlineMath math="A \times 1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="!_X" /> を <InlineMath math="X" /> から <InlineMath math="1" /> へのただ一つの射とする。対象 <InlineMath math="N" /> と射 <InlineMath math="a \colon N \to A" />、<InlineMath math="b \colon N \to 1" /> が与えられたとする。<InlineMath math="\mathrm{id}_A u = a" /> を満たす <InlineMath math="u" /> は <InlineMath math="u = a" /> だけである。このとき <InlineMath math="!_A a" /> と <InlineMath math="b" /> はともに <InlineMath math="N \to 1" /> の射なので一致する。よって普遍性が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="\mathbf{Top}" /> の忘却関手が、直積と等化子を保存することを、表現可能性を用いて説明せよ。また、等化子の位相はどのように定まるか答えよ。</p>
                    <ExerciseSolution>
                        <p>忘却関手は1点空間で表現されるので、Theorem 5.4-1 によりすべての極限を保存する（Example 5.4-3）。よって直積と等化子の台集合は <InlineMath math="\mathbf{Set}" /> のものと一致する。<InlineMath math="f, g \colon X \to Y" /> の等化子の位相は、部分集合 <InlineMath math="\{x \mid f(x) = g(x)\}" /> の部分空間位相である。<InlineMath math="f u = g u" /> を満たす連続写像 <InlineMath math="u" /> は、この部分空間への連続写像になるからである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>可換な四角形が2つ横に並んだ図式 <InlineMath math="A \to B \to C" />（上段）、<InlineMath math="A' \to B' \to C'" />（下段）を考える。右の四角形が引き戻しであるとき、左の四角形が引き戻しであることと、外側の長方形が引き戻しであることは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>上段の射を <InlineMath math="f \colon A \to B" />、<InlineMath math="g \colon B \to C" />、下段を <InlineMath math="f' \colon A' \to B'" />、<InlineMath math="g' \colon B' \to C'" />、縦を <InlineMath math="a, b, c" /> とする。右の引き戻しにより、<InlineMath math="g' x = c z" /> を満たす組 <InlineMath math="(x \colon N \to B', z \colon N \to C)" /> は、<InlineMath math="b y = x" />、<InlineMath math="g y = z" /> となる <InlineMath math="y \colon N \to B" /> とただ一通りに対応する。</p>
                        <p>左が引き戻しとする。<InlineMath math="g' f' w = c z" /> を満たす <InlineMath math="(w, z)" /> に対し、右により <InlineMath math="b y = f' w" />、<InlineMath math="g y = z" /> となる <InlineMath math="y" /> があり、左により <InlineMath math="a u = w" />、<InlineMath math="f u = y" /> となる <InlineMath math="u" /> がある。このとき <InlineMath math="g f u = z" /> である。一意性は、<InlineMath math="g f u = z" />、<InlineMath math="a u = w" /> から <InlineMath math="b f u = f' w" /> となり、右の一意性で <InlineMath math="f u = y" />、左の一意性で <InlineMath math="u" /> が定まることから従う。</p>
                        <p>外側が引き戻しとする。<InlineMath math="f' w = b y" /> を満たす <InlineMath math="(w, y)" /> に対し、<InlineMath math="g' f' w = c g y" /> なので、<InlineMath math="a u = w" />、<InlineMath math="g f u = g y" /> となる <InlineMath math="u" /> がある。<InlineMath math="f u" /> と <InlineMath math="y" /> は、<InlineMath math="b" /> を合成すると <InlineMath math="f' w" />、<InlineMath math="g" /> を合成すると <InlineMath math="g y" /> で一致するので、右の一意性により <InlineMath math="f u = y" /> である。一意性は外側の一意性から従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>射 <InlineMath math="m \colon A \to B" /> がモノ射であるための必要十分条件は、<InlineMath math="A" /> と2つの恒等射が <InlineMath math="A \xrightarrow{m} B \xleftarrow{m} A" /> の引き戻しになることである。これを示せ。</p>
                    <ExerciseSolution>
                        <p>この四角形は <InlineMath math="m\, \mathrm{id} = m\, \mathrm{id}" /> により可換である。引き戻しであることは、<InlineMath math="m x = m y" /> を満たす任意の <InlineMath math="x, y \colon N \to A" /> に対し、<InlineMath math="\mathrm{id}\, u = x" />、<InlineMath math="\mathrm{id}\, u = y" /> となる <InlineMath math="u" /> がただ1つ存在することである。そのような <InlineMath math="u" /> があるのは <InlineMath math="x = y" /> のときで、あれば一意である。よってこの条件は「<InlineMath math="m x = m y" /> ならば <InlineMath math="x = y" />」と同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>圏 <InlineMath math="\mathcal{C}" /> で、関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> が引き戻しを保存するならば、<InlineMath math="F" /> はモノ射を保存することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m" /> をモノ射とする。前問により、<InlineMath math="A" /> と2つの恒等射は <InlineMath math="m, m" /> の引き戻しである。<InlineMath math="F" /> は引き戻しを保存するので、<InlineMath math="FA" /> と <InlineMath math="\mathrm{id}_{FA}" /> の組は <InlineMath math="F m, F m" /> の引き戻しである。前問を逆向きに使うと、<InlineMath math="F m" /> はモノ射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
