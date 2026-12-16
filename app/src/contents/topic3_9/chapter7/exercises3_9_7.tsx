import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p><InlineMath math="\mathbb{Z}[i]" /> で <InlineMath math="4 + 7i" /> を既約元の積に分解せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N(4 + 7i) = 16 + 49 = 65 = 5 \cdot 13" /> なので、ノルム 5 とノルム 13 の既約元の積になると予想される。ノルム 5 の元 <InlineMath math="2 + i" /> で割ると</p>
                        <BlockMath math="\frac{4 + 7i}{2 + i} = \frac{(4 + 7i)(2 - i)}{5} = \frac{15 + 10i}{5} = 3 + 2i" />
                        <p>である。よって <InlineMath math="4 + 7i = (2 + i)(3 + 2i)" /> であり、<InlineMath math="N(2 + i) = 5" />、<InlineMath math="N(3 + 2i) = 13" /> は素数なので、両因子は既約元である（ノルムが素数の元を 2 つの非単元の積に書くと、ノルムが 2 つの 1 より大きい整数の積になってしまう）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>次の多項式が <InlineMath math="\mathbb{Q}[x]" /> と <InlineMath math="\mathbb{Z}[x]" /> のそれぞれで既約元かどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="2x + 4" />　(2) <InlineMath math="x^2 + 1" />　(3) <InlineMath math="x^2 - 4" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\mathbb{Q}[x]" /> では <InlineMath math="2" /> は単元であり、1 次式は 2 つの次数正の多項式の積にならないので既約元である。<InlineMath math="\mathbb{Z}[x]" /> では <InlineMath math="2x + 4 = 2(x + 2)" /> で、<InlineMath math="2" /> も <InlineMath math="x + 2" /> も単元でない（<InlineMath math="\mathbb{Z}[x]^\times = \{\pm 1\}" />）ので既約元でない。</p>
                        <p className="mt-4">(2) <InlineMath math="x^2 + 1 = fg" /> で <InlineMath math="f, g" /> がともに単元でないとする。<InlineMath math="\mathbb{Q}[x]" /> では両方 1 次式となり有理数の根をもつが、<InlineMath math="x^2 + 1" /> は実数の根さえもたないので矛盾する。<InlineMath math="\mathbb{Z}[x]" /> では、一方が定数 <InlineMath math="c" /> なら <InlineMath math="c" /> は係数 <InlineMath math="1" /> を割るので <InlineMath math="\pm 1" /> で単元となり、そうでなければ両方 1 次式で同じ矛盾が生じる。よってどちらでも既約元である。</p>
                        <p className="mt-4">(3) <InlineMath math="x^2 - 4 = (x - 2)(x + 2)" /> はどちらの環でも単元でない 2 つの元の積なので、既約元でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>素因数分解を用いて <InlineMath math="\gcd(360, 84)" /> と <InlineMath math="\mathrm{lcm}(360, 84)" /> を求め、等式 <InlineMath math="\gcd(360, 84)\, \mathrm{lcm}(360, 84) = 360 \cdot 84" /> を確かめよ（Proposition 7.4-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="360 = 2^3 \cdot 3^2 \cdot 5" />、<InlineMath math="84 = 2^2 \cdot 3 \cdot 7" /> である。指数の最小値と最大値をとると</p>
                        <BlockMath math="\begin{aligned} \gcd &= 2^2 \cdot 3 = 12 \\ \mathrm{lcm} &= 2^3 \cdot 3^2 \cdot 5 \cdot 7 = 2520 \end{aligned}" />
                        <p>である。<InlineMath math="12 \cdot 2520 = 30240 = 360 \cdot 84" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> で、<InlineMath math="3" /> は既約元であるが素元でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>ノルム <InlineMath math="N(a + b\sqrt{-5}) = a^2 + 5b^2" /> は乗法的で、単元は <InlineMath math="\pm 1" /> である。<InlineMath math="3 = \alpha\beta" /> なら <InlineMath math="9 = N(\alpha)N(\beta)" /> である。<InlineMath math="a^2 + 5b^2 = 3" /> は解をもたないので、<InlineMath math="N(\alpha) = 1" /> または <InlineMath math="N(\beta) = 1" /> となり、<InlineMath math="3" /> は既約元である。</p>
                        <p className="mt-4">一方 <InlineMath math="(2 + \sqrt{-5})(2 - \sqrt{-5}) = 4 + 5 = 9" /> は <InlineMath math="3" /> で割り切れるが、<InlineMath math="(2 \pm \sqrt{-5})/3 \notin \mathbb{Z}[\sqrt{-5}]" /> なので <InlineMath math="3 \nmid 2 \pm \sqrt{-5}" /> である。よって <InlineMath math="3" /> は素元でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>UFD <InlineMath math="D" /> の <InlineMath math="0" /> でない元 <InlineMath math="a, b, c" /> について、<InlineMath math="a, b" /> が互いに素で <InlineMath math="ab = c^2" /> ならば、<InlineMath math="a = ud^2" />（<InlineMath math="u" /> は単元、<InlineMath math="d \in D" />）と書けることを示せ。</p>
                    <ExerciseSolution>
                        <p>§7.4 の記号で、各既約元の代表 <InlineMath math="p" /> について <InlineMath math="e_p(a) + e_p(b) = 2e_p(c)" /> である。<InlineMath math="a, b" /> は互いに素なので <InlineMath math="\min(e_p(a), e_p(b)) = 0" /> である。<InlineMath math="e_p(a) > 0" /> なら <InlineMath math="e_p(b) = 0" /> で <InlineMath math="e_p(a) = 2e_p(c)" /> は偶数であり、<InlineMath math="e_p(a) = 0" /> も偶数である。よって <InlineMath math="\displaystyle d = \prod_p p^{e_p(a)/2}" /> とおけば、<InlineMath math="a" /> と <InlineMath math="d^2" /> の指数はすべて等しく、分解の一意性より <InlineMath math="a = ud^2" />（<InlineMath math="u" /> は単元）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="x^4 + 4" /> を <InlineMath math="\mathbb{Q}[x]" /> で既約元の積に分解せよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="\begin{aligned} x^4 + 4 &= (x^2 + 2)^2 - 4x^2 \\ &= (x^2 + 2x + 2)(x^2 - 2x + 2) \end{aligned}" />
                        <p>である。<InlineMath math="x^2 \pm 2x + 2 = (x \pm 1)^2 + 1 > 0" /> は実数の根をもたない 2 次式なので、1 次式の積に分解できず、<InlineMath math="\mathbb{Q}[x]" /> の既約元である。よってこれが既約分解である（<InlineMath math="\mathbb{Q}[x]" /> は UFD なので、分解は定数倍と順序を除いて一意である）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>UFD <InlineMath math="D" /> の <InlineMath math="0" /> でない元 <InlineMath math="a, b, c" /> について、<InlineMath math="\gcd(a, b) \sim 1" /> かつ <InlineMath math="\gcd(a, c) \sim 1" /> ならば <InlineMath math="\gcd(a, bc) \sim 1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>既約元 <InlineMath math="p" /> が <InlineMath math="a" /> と <InlineMath math="bc" /> の公約数であるとすると、<InlineMath math="p" /> は素元なので（Theorem 7.2-1）<InlineMath math="p \mid b" /> または <InlineMath math="p \mid c" /> となり、<InlineMath math="\gcd(a, b) \sim 1" /> または <InlineMath math="\gcd(a, c) \sim 1" /> に反する。よって <InlineMath math="a" /> と <InlineMath math="bc" /> は共通の既約因子をもたず、Theorem 7.4-1 より <InlineMath math="\gcd(a, bc) = \prod p^0 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>UFD <InlineMath math="D" /> の <InlineMath math="(0)" /> でない素イデアル <InlineMath math="P" /> は、素元を含むことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P \neq (0)" /> なので <InlineMath math="0" /> でない <InlineMath math="a \in P" /> がとれる。<InlineMath math="P \neq D" /> なので <InlineMath math="a" /> は単元でない（Proposition 2.1-2）。UFD なので <InlineMath math="a = p_1 p_2 \cdots p_r" />（<InlineMath math="p_i" /> は既約元）と分解される。<InlineMath math="P" /> は素イデアルなので、素イデアルの定義を繰り返し使うと、ある <InlineMath math="i" /> で <InlineMath math="p_i \in P" /> である。Theorem 7.2-1 より UFD の既約元は素元なので、<InlineMath math="p_i" /> は <InlineMath math="P" /> に含まれる素元である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="\mathbb{Z}[\sqrt{-3}] = \{a + b\sqrt{-3} \mid a, b \in \mathbb{Z}\}" /> は UFD でないことを、<InlineMath math="4" /> の 2 通りの分解を用いて証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N(a + b\sqrt{-3}) = a^2 + 3b^2 = |a + b\sqrt{-3}|^2" /> は乗法的である。<InlineMath math="N(\alpha) = 1" /> となるのは <InlineMath math="\alpha = \pm 1" /> だけなので、単元は <InlineMath math="\pm 1" /> である。</p>
                        <BlockMath math="4 = 2 \cdot 2 = (1 + \sqrt{-3})(1 - \sqrt{-3})" />
                        <p>である。4 つの因子のノルムはすべて <InlineMath math="4" /> である。ノルム 4 の元 <InlineMath math="\gamma" /> が <InlineMath math="\gamma = \alpha\beta" />（非単元の積）と書けたとすると <InlineMath math="N(\alpha) = N(\beta) = 2" /> となるが、<InlineMath math="a^2 + 3b^2 = 2" /> は整数解をもたない。よって 4 つの因子はすべて既約元である。</p>
                        <p className="mt-4"><InlineMath math="2" /> と <InlineMath math="1 \pm \sqrt{-3}" /> は、単元が <InlineMath math="\pm 1" /> だけなので同伴でない。したがって <InlineMath math="4" /> は同伴と並べ替えで一致しない 2 通りの既約分解をもち、<InlineMath math="\mathbb{Z}[\sqrt{-3}]" /> は UFD でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>整域 <InlineMath math="D" /> で、主イデアルの増大列 <InlineMath math="(a_1) \subset (a_2) \subset \cdots" /> が常にある番号から先で一定になるとする。さらに <InlineMath math="D" /> の既約元はすべて素元であるとする。このとき <InlineMath math="D" /> は UFD であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 7.2-1 より、既約元への分解の存在を示せばよい。Proposition 7.3-1 の証明は、PID の性質のうち Lemma 7.3-1 の結論（主イデアルの増大列の停止）しか使っていない。実際、<InlineMath math="0" /> でも単元でもなく既約元の積に分解されない元 <InlineMath math="a_1" /> があれば、<InlineMath math="a_1 = bc" />（<InlineMath math="b, c" /> は単元でない）で <InlineMath math="b, c" /> の一方、たとえば <InlineMath math="b" /> も分解されない。<InlineMath math="c" /> が単元でないので <InlineMath math="(a_1) \subsetneq (b)" /> であり（等号なら <InlineMath math="c" /> が単元になる）、<InlineMath math="a_2 = b" /> として繰り返すと主イデアルの真の増大列が得られ、仮定に反する。</p>
                        <p className="mt-4">よって <InlineMath math="0" /> でも単元でもない元は既約元の積に分解され、既約元はすべて素元なので、Theorem 7.2-1 より <InlineMath math="D" /> は UFD である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
