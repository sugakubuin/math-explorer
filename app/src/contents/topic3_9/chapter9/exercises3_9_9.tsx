import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p><InlineMath math="\mathbb{Z}" /> のイデアルの増大列で <InlineMath math="(360)" /> から始まり、各段で真に増大するもののうち、最も長いものの長さ（<InlineMath math="(360)" /> から <InlineMath math="(1)" /> までに現れるイデアルの個数）を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(n) \subsetneq (m)" />（<InlineMath math="n, m > 0" />）は <InlineMath math="m" /> が <InlineMath math="n" /> の真の約数であることと同値である。<InlineMath math="360 = 2^3 \cdot 3^2 \cdot 5" /> なので、真に増大する列の各段で素因数が少なくとも 1 個（重複を込めて）減る。素因数は重複を込めて <InlineMath math="3 + 2 + 1 = 6" /> 個なので、段数はたかだか 6 で、1 個ずつ減らせば 6 段にできる。たとえば</p>
                        <BlockMath math="\begin{aligned} &(360) \subsetneq (180) \subsetneq (90) \subsetneq (45) \\ &\subsetneq (15) \subsetneq (5) \subsetneq (1) \end{aligned}" />
                        <p>であり、現れるイデアルは 7 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>次の環がネーター環かどうか判定せよ。理由も述べよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\mathbb{Q}[x, y, z]/(x^2 - yz)" />　(2) <InlineMath math="\mathbb{Z}[1/6]" />　(3) <InlineMath math="\mathbb{Q}[x_1, x_2, \ldots]" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\mathbb{Q}[x, y, z]" /> は基底定理の系よりネーター環であり、その剰余環なのでネーター環である（Corollary 9.3-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="\mathbb{Z}[1/6]" /> は <InlineMath math="\mathbb{Z}" /> の積閉集合 <InlineMath math="\{1, 6, 6^2, \ldots\}" /> による局所化であり、<InlineMath math="\mathbb{Z}" /> はネーター環なので、ネーター環である（Proposition 9.2-2）。</p>
                        <p className="mt-4">(3) イデアル <InlineMath math="(x_1, x_2, \ldots)" /> が有限生成でないので、ネーター環でない（Example 9.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p><InlineMath math="\mathbb{Z}[x]" /> のイデアル <InlineMath math="I = (3, x^2)" /> について、<InlineMath math="d = 0, 1, 2" /> での最高次係数のイデアル <InlineMath math="L_d = \{0\} \cup \{f \text{ の最高次係数} \mid f \in I,\ \deg f = d\}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = 3g + x^2 h" /> の定数項と <InlineMath math="x" /> の係数は <InlineMath math="3g" /> のものなので <InlineMath math="3" /> の倍数である。逆にそうした <InlineMath math="f = a_0 + a_1 x + x^2 h" />（<InlineMath math="3 \mid a_0, a_1" />）は <InlineMath math="I" /> に属する。よって次数 <InlineMath math="0" /> と <InlineMath math="1" /> の元の最高次係数は <InlineMath math="3" /> の倍数で、<InlineMath math="3, 3x \in I" /> なので <InlineMath math="L_0 = L_1 = (3)" /> である。<InlineMath math="x^2 \in I" /> なので <InlineMath math="L_2 = \mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I" /> の根基を <InlineMath math="\sqrt{I} = \{a \in R \mid \text{ある } m \geq 1 \text{ で } a^m \in I\}" /> とする。<InlineMath math="R" /> がネーター環ならば、ある <InlineMath math="N \geq 1" /> について <InlineMath math="(\sqrt{I})^N \subset I" /> となることを示せ。ただし <InlineMath math="\sqrt{I}" /> がイデアルであることは用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R" /> はネーター環なので <InlineMath math="\sqrt{I} = (a_1, \ldots, a_k)" /> と書け、各 <InlineMath math="i" /> について <InlineMath math="a_i^{m_i} \in I" /> となる <InlineMath math="m_i \geq 1" /> がある。<InlineMath math="\displaystyle N = \sum_i (m_i - 1) + 1" /> とおく。<InlineMath math="(\sqrt{I})^N" /> は <InlineMath math="\sqrt{I}" /> の元 <InlineMath math="N" /> 個の積で生成され、そのような積は単項式 <InlineMath math="a_1^{e_1} \cdots a_k^{e_k}" />（<InlineMath math="\displaystyle \sum_i e_i = N" />）の <InlineMath math="R" /> 係数の和である。<InlineMath math="e_i \leq m_i - 1" /> がすべての <InlineMath math="i" /> で成り立つと <InlineMath math="\displaystyle \sum_i e_i \leq N - 1" /> となるので、ある <InlineMath math="i" /> で <InlineMath math="e_i \geq m_i" /> であり、その単項式は <InlineMath math="a_i^{m_i} \in I" /> の倍元として <InlineMath math="I" /> に属する。よって <InlineMath math="(\sqrt{I})^N \subset I" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p><InlineMath math="R = \mathbb{Z} \times \mathbb{Q}[x]" /> がネーター環であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e = (1, 0)" /> とおく。<InlineMath math="R" /> のイデアル <InlineMath math="I" /> について、<InlineMath math="I_1 = \{a \mid (a, 0) \in I\}" />、<InlineMath math="I_2 = \{f \mid (0, f) \in I\}" /> はそれぞれ <InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Q}[x]" /> のイデアルである。<InlineMath math="(a, f) \in I" /> なら <InlineMath math="e(a, f) = (a, 0) \in I" />、<InlineMath math="(1 - e)(a, f) = (0, f) \in I" /> なので <InlineMath math="I = I_1 \times I_2" /> である。<InlineMath math="\mathbb{Z}" /> と <InlineMath math="\mathbb{Q}[x]" /> は PID なので <InlineMath math="I_1 = (a)" />、<InlineMath math="I_2 = (f)" /> と書け、<InlineMath math="(b, g) \in I" /> は <InlineMath math="(b, g) = (b/a, 0)(a, 0) + (0, g/f)(0, f)" />（<InlineMath math="a = 0" /> や <InlineMath math="f = 0" /> のときはその項を省く）なので、<InlineMath math="I = ((a, 0), (0, f))" /> は有限生成である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>ネーター環 <InlineMath math="R" /> の <InlineMath math="(1)" /> でない任意のイデアル <InlineMath math="I" /> は、ある極大イデアルに含まれることを、ツォルンの補題を使わずに示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Sigma" /> を <InlineMath math="I" /> を含む <InlineMath math="(1)" /> でないイデアル全体とする。<InlineMath math="I \in \Sigma" /> なので空でなく、Theorem 9.2-1 の極大条件より極大元 <InlineMath math="M" /> をもつ。<InlineMath math="M \subsetneq J \subsetneq R" /> となるイデアル <InlineMath math="J" /> があれば <InlineMath math="J \in \Sigma" /> となり極大性に反するので、<InlineMath math="M" /> は極大イデアルであり、<InlineMath math="I \subset M" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p>ネーター環 <InlineMath math="R" /> の元 <InlineMath math="a" /> について、イデアル <InlineMath math="\mathrm{Ann}(a^n) = \{r \in R \mid ra^n = 0\}" />（<InlineMath math="n \geq 1" />）を考える。ある <InlineMath math="n" /> について <InlineMath math="(a^n) \cap \mathrm{Ann}(a^n) = 0" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="ra^n = 0" /> なら <InlineMath math="ra^{n+1} = 0" /> なので、<InlineMath math="\mathrm{Ann}(a) \subset \mathrm{Ann}(a^2) \subset \cdots" /> はイデアルの増大列であり、昇鎖条件（Theorem 9.2-1）よりある <InlineMath math="n" /> から先で一定になる。特に <InlineMath math="\mathrm{Ann}(a^n) = \mathrm{Ann}(a^{2n})" /> である。</p>
                        <p className="mt-4"><InlineMath math="b \in (a^n) \cap \mathrm{Ann}(a^n)" /> とすると、<InlineMath math="b = ca^n" /> と書け、<InlineMath math="0 = ba^n = ca^{2n}" /> なので <InlineMath math="c \in \mathrm{Ann}(a^{2n}) = \mathrm{Ann}(a^n)" /> である。よって <InlineMath math="b = ca^n = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p>ネーター整域 <InlineMath math="D" /> の <InlineMath math="0" /> でも単元でもない任意の元は、有限個の既約元の積に分解できることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>既約元の積に分解できない、<InlineMath math="0" /> でも単元でもない元全体を <InlineMath math="X" /> とし、<InlineMath math="X \neq \emptyset" /> と仮定する。<InlineMath math="\Sigma = \{(a) \mid a \in X\}" /> は空でないので、Theorem 9.2-1 の極大条件より極大元 <InlineMath math="(a)" />（<InlineMath math="a \in X" />）をもつ。<InlineMath math="a" /> は既約元ではない（既約元は 1 個の既約元の積である）ので、<InlineMath math="a = bc" />（<InlineMath math="b, c" /> はともに単元でない）と書ける。<InlineMath math="a \neq 0" /> なので <InlineMath math="b, c \neq 0" /> である。</p>
                        <p className="mt-4"><InlineMath math="(a) \subset (b)" /> であり、<InlineMath math="(a) = (b)" /> なら <InlineMath math="b = ad" /> と書け、<InlineMath math="a = adc" /> から整域の消去律で <InlineMath math="dc = 1" /> となり <InlineMath math="c" /> が単元になって矛盾する。よって <InlineMath math="(a) \subsetneq (b)" /> で、同様に <InlineMath math="(a) \subsetneq (c)" /> である。<InlineMath math="(a)" /> の極大性より <InlineMath math="(b), (c) \notin \Sigma" />、すなわち <InlineMath math="b, c \notin X" /> である。<InlineMath math="b, c" /> は <InlineMath math="0" /> でも単元でもないので、どちらも既約元の積に分解でき、<InlineMath math="a = bc" /> も分解できる。これは <InlineMath math="a \in X" /> に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p>ネーター環 <InlineMath math="R" /> の全射環準同型 <InlineMath math="\varphi : R \to R" /> は同型であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K_n = \ker \varphi^n" />（<InlineMath math="n \geq 1" />）とおくと、<InlineMath math="\varphi^n(a) = 0" /> なら <InlineMath math="\varphi^{n+1}(a) = \varphi(0) = 0" /> なので <InlineMath math="K_1 \subset K_2 \subset \cdots" /> はイデアルの増大列である。<InlineMath math="R" /> はネーター環なので Theorem 9.2-1 より昇鎖条件を満たし、ある <InlineMath math="n" /> について <InlineMath math="K_n = K_{n+1}" /> となる。</p>
                        <p className="mt-4"><InlineMath math="a \in \ker \varphi" /> とする。全射の合成 <InlineMath math="\varphi^n" /> は全射なので、<InlineMath math="a = \varphi^n(b)" /> となる <InlineMath math="b \in R" /> がある。<InlineMath math="\varphi^{n+1}(b) = \varphi(a) = 0" /> なので <InlineMath math="b \in K_{n+1} = K_n" />、すなわち <InlineMath math="a = \varphi^n(b) = 0" /> である。よって <InlineMath math="\ker\varphi = 0" /> で <InlineMath math="\varphi" /> は単射であり、全射と合わせて同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p>可換環 <InlineMath math="R" /> について、<InlineMath math="R[x]" /> がネーター環ならば <InlineMath math="R" /> もネーター環であることを証明せよ。さらに、<InlineMath math="R" /> がネーター環ならば形式冪級数環 <InlineMath math="R[[x]]" /> の剰余環 <InlineMath math="R[[x]]/(x)" /> がネーター環であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>前半：代入準同型 <InlineMath math="R[x] \to R" />、<InlineMath math="f \mapsto f(0)" /> は、定数 <InlineMath math="a" /> を <InlineMath math="a" /> に写すので全射である。<InlineMath math="R[x]" /> はネーター環なので、Proposition 9.2-1 より <InlineMath math="R" /> はネーター環である。</p>
                        <p className="mt-4">後半：<InlineMath math="\psi : R[[x]] \to R" /> を、冪級数 <InlineMath math="\displaystyle \sum_{i \geq 0} a_i x^i" /> に定数項 <InlineMath math="a_0" /> を対応させる写像とする。積の定数項は定数項の積なので <InlineMath math="\psi" /> は環準同型で、定数を見れば全射である。<InlineMath math="\psi(f) = 0" /> なら <InlineMath math="\displaystyle f = x \sum_{i \geq 1} a_i x^{i-1} \in (x)" /> であり、逆に <InlineMath math="(x)" /> の元の定数項は <InlineMath math="0" /> なので、<InlineMath math="\ker\psi = (x)" /> である。第一同型定理より <InlineMath math="R[[x]]/(x) \cong R" /> であり、<InlineMath math="R" /> はネーター環なので、<InlineMath math="R[[x]]/(x)" /> もネーター環である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
