import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>次の部分集合が、指定された環のイデアルかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\mathbb{Z}[x]" /> の部分集合 <InlineMath math="\{f \in \mathbb{Z}[x] \mid f(0) \text{ は偶数}\}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\mathbb{Q}" /> の部分集合 <InlineMath math="\mathbb{Z}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\mathbb{R}[x]" /> の部分集合 <InlineMath math="\{f \mid \deg f \leq 1\} \cup \{0\}" /></p>
                    <ExerciseSolution>
                        <p>(1) イデアルである。<InlineMath math="0" /> を含み、<InlineMath math="f(0), g(0)" /> が偶数なら <InlineMath math="(f - g)(0)" /> も偶数であり、任意の <InlineMath math="h" /> について <InlineMath math="(hf)(0) = h(0)f(0)" /> も偶数である（Proposition 2.1-1）。これは <InlineMath math="(2, x)" /> に等しい（Example 2.2-2）。</p>
                        <p className="mt-4">(2) イデアルでない。<InlineMath math="1 \in \mathbb{Z}" /> は <InlineMath math="\mathbb{Q}" /> の単元なので、イデアルなら <InlineMath math="\mathbb{Q}" /> 全体になるはずである（Proposition 2.1-2）。具体的には <InlineMath math="\tfrac{1}{2} \cdot 1 \notin \mathbb{Z}" /> である。</p>
                        <p className="mt-4">(3) イデアルでない。加法部分群ではあるが、<InlineMath math="x \cdot x = x^2" /> は次数 2 なので、環の元との積で閉じない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="\mathbb{Z}" /> のイデアル <InlineMath math="I = (6)" />、<InlineMath math="J = (15)" /> について、<InlineMath math="I + J" />、<InlineMath math="IJ" />、<InlineMath math="I \cap J" /> を求め、<InlineMath math="IJ \subset I \cap J" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gcd(6, 15) = 3" />、<InlineMath math="\mathrm{lcm}(6, 15) = 30" /> なので、<InlineMath math="I + J = (3)" />、<InlineMath math="IJ = (90)" />、<InlineMath math="I \cap J = (30)" /> である（Example 2.2-3）。実際 <InlineMath math="3 = 6 \cdot 3 + 15 \cdot (-1) \in I + J" /> である。<InlineMath math="90" /> は <InlineMath math="30" /> の倍数なので <InlineMath math="(90) \subset (30)" /> であり、<InlineMath math="30 \notin (90)" /> なので真の包含である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>次の環の標数を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/6\mathbb{Z}" /></p>
                    <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}/3\mathbb{Z})[x]" /></p>
                    <p className="mt-2">(3) <InlineMath math="\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="n \cdot (1, 1) = (\bar{n}, \bar{n}) = 0" /> となるのは <InlineMath math="4 \mid n" /> かつ <InlineMath math="6 \mid n" /> のときなので、最小の <InlineMath math="n" /> は <InlineMath math="\mathrm{lcm}(4, 6) = 12" /> であり、標数は <InlineMath math="12" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="n \cdot 1" /> は定数多項式 <InlineMath math="\bar{n}" /> なので、標数は <InlineMath math="3" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="n \cdot (1, 1) = (n, \bar{n})" /> の第 1 成分は <InlineMath math="n \neq 0" /> なら <InlineMath math="0" /> でないので、標数は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>第一同型定理を用いて <InlineMath math="\mathbb{Z}[x]/(x^2 + 1) \cong \mathbb{Z}[i]" /> を示せ。ただし、モニック多項式による割り算（<InlineMath math="f = q(x^2 + 1) + a + bx" />、<InlineMath math="a, b \in \mathbb{Z}" />）ができることは使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi : \mathbb{Z}[x] \to \mathbb{Z}[i]" />、<InlineMath math="f \mapsto f(i)" /> は環準同型であり、<InlineMath math="\varphi(a + bx) = a + bi" /> より全射である。<InlineMath math="x^2 + 1 \in \ker\varphi" /> なので <InlineMath math="(x^2 + 1) \subset \ker\varphi" /> である。逆に <InlineMath math="f \in \ker\varphi" /> を <InlineMath math="f = q(x^2 + 1) + a + bx" /> と割ると、<InlineMath math="0 = f(i) = a + bi" /> より <InlineMath math="a = b = 0" /> なので <InlineMath math="f \in (x^2 + 1)" /> である。よって <InlineMath math="\ker\varphi = (x^2 + 1)" /> であり、Theorem 2.4-1 より <InlineMath math="\mathbb{Z}[x]/(x^2 + 1) \cong \mathbb{Z}[i]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="\mathbb{Z}[i]/(1 + i) \cong \mathbb{Z}/2\mathbb{Z}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I = (1 + i)" /> とし、<InlineMath math="\psi : \mathbb{Z} \to \mathbb{Z}[i]/I" />、<InlineMath math="n \mapsto n + I" /> を考える。<InlineMath math="i - (-1) = 1 + i \in I" /> より <InlineMath math="i \equiv -1 \pmod I" /> なので、<InlineMath math="a + bi \equiv a - b \pmod I" /> となり、<InlineMath math="\psi" /> は全射である。</p>
                        <p className="mt-4">核は <InlineMath math="\mathbb{Z} \cap I" /> である。<InlineMath math="2 = (1 + i)(1 - i) \in I" /> なので <InlineMath math="2\mathbb{Z} \subset \mathbb{Z} \cap I" /> である。逆に整数 <InlineMath math="n" /> が <InlineMath math="n = (1 + i)(a + bi)" /> と書けたとすると、絶対値の 2 乗をとって <InlineMath math="n^2 = 2(a^2 + b^2)" /> となるので <InlineMath math="n^2" /> は偶数、よって <InlineMath math="n" /> は偶数である。したがって <InlineMath math="\ker\psi = 2\mathbb{Z}" /> であり、第一同型定理より <InlineMath math="\mathbb{Z}[i]/(1 + i) \cong \mathbb{Z}/2\mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>中国剰余定理の証明の方法で、連立合同式 <InlineMath math="x \equiv 1 \pmod 4" />、<InlineMath math="x \equiv 2 \pmod 5" />、<InlineMath math="x \equiv 3 \pmod 7" /> を解け。</p>
                    <ExerciseSolution>
                        <p>法の積は <InlineMath math="140" /> である。第 <InlineMath math="i" /> の法で <InlineMath math="1" />、他の法で <InlineMath math="0" /> となる元 <InlineMath math="e_i" /> を求める。</p>
                        <p className="mt-4"><InlineMath math="e_1" /> は <InlineMath math="35" /> の倍数で <InlineMath math="4" /> を法として <InlineMath math="1" />：<InlineMath math="35 \equiv 3" />、<InlineMath math="3 \cdot 3 = 9 \equiv 1" /> より <InlineMath math="e_1 = 105" />。<InlineMath math="e_2" /> は <InlineMath math="28" /> の倍数で <InlineMath math="5" /> を法として <InlineMath math="1" />：<InlineMath math="28 \equiv 3" />、<InlineMath math="3 \cdot 2 = 6 \equiv 1" /> より <InlineMath math="e_2 = 56" />。<InlineMath math="e_3" /> は <InlineMath math="20" /> の倍数で <InlineMath math="7" /> を法として <InlineMath math="1" />：<InlineMath math="20 \equiv 6" />、<InlineMath math="6 \cdot 6 = 36 \equiv 1" /> より <InlineMath math="e_3 = 120" />。</p>
                        <BlockMath math="\begin{aligned} x &= 1 \cdot 105 + 2 \cdot 56 + 3 \cdot 120 \\ &= 577 \equiv 17 \pmod{140} \end{aligned}" />
                        <p>確かめると <InlineMath math="17 = 4 \cdot 4 + 1 = 3 \cdot 5 + 2 = 2 \cdot 7 + 3" /> である。解は <InlineMath math="x \equiv 17 \pmod{140}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>(1) 体 <InlineMath math="F" /> から零環でない環 <InlineMath math="S" /> への環準同型は単射であることを示せ。</p>
                    <p className="mt-2">(2) 環準同型 <InlineMath math="\mathbb{Z}/6\mathbb{Z} \to \mathbb{Z}" /> は存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f : F \to S" /> の核は <InlineMath math="F" /> のイデアルなので、<InlineMath math="(0)" /> または <InlineMath math="F" /> である（Example 2.1-3）。<InlineMath math="\ker f = F" /> なら <InlineMath math="1 = f(1) = 0" /> となり、<InlineMath math="S" /> は零環になって仮定に反する。よって <InlineMath math="\ker f = (0)" /> で、<InlineMath math="f" /> は単射である（Proposition 2.4-1）。</p>
                        <p className="mt-4">(2) 環準同型 <InlineMath math="f" /> があったとすると <InlineMath math="f(\bar{1}) = 1" /> なので</p>
                        <BlockMath math="0 = f(\bar{0}) = f(6 \cdot \bar{1}) = 6 \cdot f(\bar{1}) = 6" />
                        <p>となり矛盾する。一般に、環準同型 <InlineMath math="R \to S" /> があれば <InlineMath math="S" /> の標数は <InlineMath math="R" /> の標数を割る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I, J" /> が <InlineMath math="I + J = R" /> を満たすとき、すべての正の整数 <InlineMath math="m, n" /> について <InlineMath math="I^m + J^n = R" /> であることを証明せよ。ここで <InlineMath math="I^m" /> は <InlineMath math="I" /> の <InlineMath math="m" /> 個の積である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a + b = 1" />（<InlineMath math="a \in I" />、<InlineMath math="b \in J" />）とし、<InlineMath math="k = m + n - 1" /> とおく。二項定理より</p>
                        <BlockMath math="1 = (a + b)^k = \sum_{i=0}^{k} \binom{k}{i} a^i b^{k-i}" />
                        <p>である。<InlineMath math="i \geq m" /> の項は <InlineMath math="a^i = a^m a^{i-m}" /> を含み <InlineMath math="I^m" /> に属する。<InlineMath math="i \leq m - 1" /> の項は <InlineMath math="k - i \geq n" /> なので <InlineMath math="b^{k-i}" /> を含み <InlineMath math="J^n" /> に属する。よって <InlineMath math="1 \in I^m + J^n" /> であり、Proposition 2.1-2 より <InlineMath math="I^m + J^n = R" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>可換環 <InlineMath math="R" /> の冪零元全体を <InlineMath math="N" /> とする。<InlineMath math="N" /> は <InlineMath math="R" /> のイデアルであり、剰余環 <InlineMath math="R/N" /> は <InlineMath math="0" /> でない冪零元をもたないことを証明せよ。ただし、冪零元の和と、冪零元と任意の元の積が冪零であること（問題 1.9）は使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \in N" /> であり、問題 1.9 より <InlineMath math="N" /> は差と <InlineMath math="R" /> の元との積で閉じるので、Proposition 2.1-1 より <InlineMath math="N" /> はイデアルである。</p>
                        <p className="mt-4"><InlineMath math="\bar{x} \in R/N" /> が冪零、すなわち <InlineMath math="\bar{x}^n = \bar{0}" /> とする。これは <InlineMath math="x^n \in N" /> を意味するので、ある <InlineMath math="m" /> について <InlineMath math="(x^n)^m = x^{nm} = 0" /> である。よって <InlineMath math="x" /> は冪零で <InlineMath math="x \in N" />、すなわち <InlineMath math="\bar{x} = \bar{0}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>可換環 <InlineMath math="R" /> の元 <InlineMath math="e" /> が <InlineMath math="e^2 = e" /> を満たすとする（冪等元という）。</p>
                    <BlockMath math="R \cong R/(e) \times R/(1 - e)" />
                    <p>であることを証明せよ。また <InlineMath math="R = \mathbb{Z}/6\mathbb{Z}" />、<InlineMath math="e = \bar{3}" /> のとき、この同型がどうなるかを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e + (1 - e) = 1" /> なので <InlineMath math="(e) + (1 - e) = R" /> である。Proposition 2.6-1 と積の計算より</p>
                        <BlockMath math="\begin{aligned} (e) \cap (1 - e) &= (e)(1 - e) = (e - e^2) \\ &= (0) \end{aligned}" />
                        <p>である（主イデアルの積 <InlineMath math="(a)(b)" /> は <InlineMath math="(ab)" /> に等しい）。中国剰余定理（Theorem 2.6-2）より</p>
                        <BlockMath math="R \cong R/(0) \cong R/(e) \times R/(1 - e)" />
                        <p>である。</p>
                        <p className="mt-4"><InlineMath math="R = \mathbb{Z}/6\mathbb{Z}" />、<InlineMath math="e = \bar{3}" /> では <InlineMath math="\bar{3}^2 = \bar{9} = \bar{3}" /> である。<InlineMath math="(\bar{3}) = \{\bar{0}, \bar{3}\}" />、<InlineMath math="(1 - e) = (\overline{-2}) = (\bar{2}) = \{\bar{0}, \bar{2}, \bar{4}\}" /> なので、<InlineMath math="R/(\bar{3}) \cong \mathbb{Z}/3\mathbb{Z}" />、<InlineMath math="R/(\bar{2}) \cong \mathbb{Z}/2\mathbb{Z}" /> であり、同型は <InlineMath math="\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" />（Example 2.4-2 と同じ分解）になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
