import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_14_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="G = \{1, g, g^2\}" /> を位数 <InlineMath math="3" /> の巡回群とする。<InlineMath math="x = 2 g - g^2 \in K[G]" /> について <InlineMath math="\Delta x" />、<InlineMath math="\varepsilon x" />、<InlineMath math="S x" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta" />、<InlineMath math="\varepsilon" />、<InlineMath math="S" /> は線形で、<InlineMath math="g^{-1} = g^2" /> だから</p>
                        <BlockMath math="\begin{aligned} \Delta x &= 2 g \otimes g - g^2 \otimes g^2, \\ \varepsilon x &= 2 - 1 = 1, \\ S x &= 2 g^2 - g \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p>多項式環 <InlineMath math="K[x]" />（<InlineMath math="x" /> は原始元）で、<InlineMath math="\Delta x^3" /> と <InlineMath math="S x^3" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>二項展開により</p>
                        <BlockMath math="\begin{aligned} \Delta x^3 &= x^3 \otimes 1 + 3 x^2 \otimes x \\ &\quad + 3 x \otimes x^2 + 1 \otimes x^3 \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="S x^3 = (-x)^3 = -x^3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p>スウィードラーのホップ代数 <InlineMath math="H_4" />（<InlineMath math="g^2 = 1" />、<InlineMath math="x^2 = 0" />、<InlineMath math="xg = -gx" />、<InlineMath math="S g = g" />、<InlineMath math="S x = -gx" />）で、<InlineMath math="S(gx)" /> と <InlineMath math="S^2 x" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S" /> は反準同型だから</p>
                        <BlockMath math="S(gx) = S(x) S(g) = -gxg = x" />
                        <p className="mt-2">である。最後の等号は <InlineMath math="xg = -gx" /> と <InlineMath math="g^2 = 1" /> による。したがって <InlineMath math="S^2 x = S(-gx) = -x" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>基底 <InlineMath math="c_0, c_1, c_2, \ldots" /> をもち <InlineMath math="\displaystyle \Delta c_n = \sum_{i=0}^{n} c_i \otimes c_{n-i}" />、<InlineMath math="\varepsilon c_n = \delta_{n0}" /> である余代数の双対代数で、<InlineMath math="f(c_n) = a_n" />、<InlineMath math="g(c_n) = b_n" /> のとき <InlineMath math="(fg)(c_n)" /> を求めよ。この代数は何に似ているか。</p>
                    <ExerciseSolution>
                        <p>定義から</p>
                        <BlockMath math="(fg)(c_n) = \sum_{i=0}^{n} a_i b_{n-i}" />
                        <p className="mt-2">である。これは形式的べき級数 <InlineMath math="\displaystyle \sum a_n t^n" /> と <InlineMath math="\displaystyle \sum b_n t^n" /> の積の係数の公式と同じなので、双対代数は形式的べき級数の代数と同じ構造をもつ。単位元は <InlineMath math="\varepsilon" /> で、定数 <InlineMath math="1" /> に対応する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="U(\mathfrak{sl}_2)" /> で <InlineMath math="\Delta(ef)" /> と <InlineMath math="S(ef)" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e, f" /> は原始元で、<InlineMath math="\Delta" /> は代数準同型だから</p>
                        <BlockMath math="\begin{aligned} \Delta (ef) &= ef \otimes 1 + e \otimes f \\ &\quad + f \otimes e + 1 \otimes ef \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="S" /> は反準同型だから <InlineMath math="S(ef) = (-f)(-e) = fe" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="K[x]" /> の元 <InlineMath math="x^2" /> について、アンチポードの条件 <InlineMath math="\displaystyle \sum S(y_{(1)}) y_{(2)} = \varepsilon(y) 1" /> が <InlineMath math="y = x^2" /> で成り立つことを直接確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta x^2 = x^2 \otimes 1 + 2 x \otimes x + 1 \otimes x^2" /> だから</p>
                        <BlockMath math="\begin{aligned} &S(x^2) \cdot 1 + 2 S(x) x + S(1) x^2 \\ &= x^2 - 2 x^2 + x^2 = 0 \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="\varepsilon(x^2) = 0" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p>群環 <InlineMath math="K[G]" /> の元 <InlineMath math="x = g - 1" /> について、<InlineMath math="\Delta x = x \otimes g + 1 \otimes x" /> を確かめ、<InlineMath math="\varepsilon x" /> と <InlineMath math="S x" /> を求めよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="\begin{aligned} \Delta x &= g \otimes g - 1 \otimes 1 \\ &= (g - 1) \otimes g + 1 \otimes (g - 1) \end{aligned}" />
                        <p>である。<InlineMath math="\varepsilon x = 1 - 1 = 0" />、<InlineMath math="S x = g^{-1} - 1" /> である。このような元を、斜原始元という。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="H" /> をホップ代数とする。群的元 <InlineMath math="g" /> は可逆で <InlineMath math="g^{-1} = S g" /> であること、および群的元の全体が積について群をなすことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta g = g \otimes g" /> と <InlineMath math="\varepsilon g = 1" /> にアンチポードの条件を適用すると</p>
                        <BlockMath math="S(g) \, g = 1 = g \, S(g)" />
                        <p className="mt-2">となるので、<InlineMath math="g" /> は可逆で <InlineMath math="g^{-1} = S g" /> である。</p>
                        <p className="mt-2"><InlineMath math="g, h" /> が群的元ならば、<InlineMath math="\Delta" /> と <InlineMath math="\varepsilon" /> は代数準同型だから <InlineMath math="\Delta(gh) = gh \otimes gh" />、<InlineMath math="\varepsilon(gh) = 1" /> である。<InlineMath math="1" /> も群的元である。また <InlineMath math="\Delta(g^{-1}) = (\Delta g)^{-1} = g^{-1} \otimes g^{-1}" />、<InlineMath math="\varepsilon(g^{-1}) = 1" /> である。したがって群的元の全体は、<InlineMath math="H" /> の可逆元の群の部分群である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p>ホップ代数 <InlineMath math="H" /> のアンチポード <InlineMath math="S" /> について、<InlineMath math="\varepsilon \circ S = \varepsilon" /> と</p>
                    <BlockMath math="\Delta (S x) = \sum S x_{(2)} \otimes S x_{(1)}" />
                    <p className="mt-2">を証明せよ。</p>
                    <ExerciseSolution>
                        <p>前半：<InlineMath math="\displaystyle \sum S(x_{(1)}) x_{(2)} = \varepsilon(x) 1" /> に <InlineMath math="\varepsilon" /> を適用すると <InlineMath math="\displaystyle \sum \varepsilon(S x_{(1)}) \varepsilon(x_{(2)}) = \varepsilon(x)" /> である。左辺は <InlineMath math="\displaystyle \sum x_{(1)} \varepsilon(x_{(2)}) = x" /> により <InlineMath math="\varepsilon(S x)" /> に等しい。</p>
                        <p className="mt-2">後半：代数 <InlineMath math="\mathrm{Hom}(H, H \otimes H)" /> の畳み込み積で、<InlineMath math="F = \Delta" />、<InlineMath math="G = \Delta \circ S" />、<InlineMath math="\displaystyle R(x) = \sum S x_{(2)} \otimes S x_{(1)}" /> とおく。<InlineMath math="\Delta" /> は代数準同型なので</p>
                        <BlockMath math="(G * F)(x) = \Delta \Big( \sum S(x_{(1)}) x_{(2)} \Big) = \varepsilon(x) \, 1 \otimes 1" />
                        <p className="mt-2">である。また、余結合法則により添字を4つに分けて</p>
                        <BlockMath math="\begin{aligned} (F * R)(x) &= \sum x_{(1)} S x_{(4)} \otimes x_{(2)} S x_{(3)} \\ &= \sum x_{(1)} S x_{(2)} \otimes 1 \\ &= \varepsilon(x) \, 1 \otimes 1 \end{aligned}" />
                        <p className="mt-2">となる。よって <InlineMath math="G = G * (F * R) = (G * F) * R = R" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="K" /> の標数が <InlineMath math="0" /> で <InlineMath math="H" /> が有限次元の双代数ならば、<InlineMath math="H" /> の原始元は <InlineMath math="0" /> だけであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \neq 0" /> が原始元であるとする。<InlineMath math="H" /> は有限次元なので、<InlineMath math="1, x, \ldots, x^{n-1}" /> が一次独立で <InlineMath math="\displaystyle x^n = \sum_{k < n} a_k x^k" /> となる <InlineMath math="n \geq 1" /> がある。</p>
                        <p className="mt-2"><InlineMath math="n = 1" /> のとき <InlineMath math="x = a_0" /> はスカラーで、<InlineMath math="\Delta x = x \otimes 1 + 1 \otimes x" /> は <InlineMath math="a_0 (1 \otimes 1) = 2 a_0 (1 \otimes 1)" /> となり <InlineMath math="a_0 = 0" /> である。これは <InlineMath math="x \neq 0" /> に反する。</p>
                        <p className="mt-2"><InlineMath math="n \geq 2" /> のとき、<InlineMath math="x" /> は原始元なので</p>
                        <BlockMath math="\Delta x^n = \sum_{j=0}^{n} \binom{n}{j} x^j \otimes x^{n-j}" />
                        <p className="mt-2">である。<InlineMath math="x^i \otimes x^j" />（<InlineMath math="i, j < n" />）は一次独立である。上の式の <InlineMath math="j = 0, n" /> の項は <InlineMath math="x^n" /> を低次の項で書き直しても <InlineMath math="x \otimes x^{n-1}" /> を含まないので、<InlineMath math="x \otimes x^{n-1}" /> の係数は <InlineMath math="n" /> である。一方、<InlineMath math="\displaystyle \Delta x^n = \sum_{k<n} a_k \Delta x^k" /> には、指数の和が <InlineMath math="k < n" /> の項しか現れないので、<InlineMath math="x \otimes x^{n-1}" /> の係数は <InlineMath math="0" /> である。よって <InlineMath math="n = 0" /> となり、標数 <InlineMath math="0" /> に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
