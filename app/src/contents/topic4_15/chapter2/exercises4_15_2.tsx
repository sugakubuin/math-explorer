import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_15_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>4次対称群の置換表現 <InlineMath math="\mathbb{C}^4" /> の指標を、共役類の代表 <InlineMath math="e, (1\,2), (1\,2)(3\,4), (1\,2\,3), (1\,2\,3\,4)" /> の順に求め、自明指標を引いた指標 <InlineMath math="\chi" /> を書け。</p>
                    <ExerciseSolution>
                        <p>指標の値は不動点の個数だから <InlineMath math="(4, 2, 0, 1, 0)" /> である。自明指標を引くと</p>
                        <BlockMath math="\chi = (3, 1, -1, 0, -1)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p>指標 <InlineMath math="\chi = (3, 1, -1, 0, -1)" />（共役類の大きさは順に <InlineMath math="1, 6, 3, 8, 6" />）が既約であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>内積を計算すると</p>
                        <BlockMath math="\begin{aligned} \langle \chi, \chi \rangle &= \frac{9 + 6 + 3 + 0 + 6}{24} \\ &= 1 \end{aligned}" />
                        <p className="mt-2">であるから既約である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p>4次対称群の既約表現の次数が <InlineMath math="1, 1, 2, 3, 3" /> であることと、群の位数との関係を2つ確かめよ。</p>
                    <ExerciseSolution>
                        <p>次数の2乗の和は <InlineMath math="1 + 1 + 4 + 9 + 9 = 24" /> で位数に一致する。また、どの次数も <InlineMath math="24" /> を割り切る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>3次対称群の置換表現を <InlineMath math="P" /> とする。<InlineMath math="P \otimes P" /> の既約分解を指標で求めよ。</p>
                    <ExerciseSolution>
                        <p>共役類 <InlineMath math="e" />、互換、3次巡回置換で <InlineMath math="\chi_{P \otimes P} = (9, 1, 0)" /> である。内積を計算すると、自明指標の重複度は <InlineMath math="(9 + 3)/6 = 2" />、符号指標は <InlineMath math="(9 - 3)/6 = 1" />、2次の指標は <InlineMath math="18/6 = 3" /> である。次元は <InlineMath math="2 + 1 + 6 = 9" /> で一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p>4次対称群の指標 <InlineMath math="\chi = (3, 1, -1, 0, -1)" /> をもつ表現 <InlineMath math="V" /> について、<InlineMath math="\Lambda^2 V" /> の指標を求め、符号指標と <InlineMath math="\chi" /> の積に一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>公式は</p>
                        <BlockMath math="\chi_{\Lambda^2 V}(g) = \frac{\chi(g)^2 - \chi(g^2)}{2}" />
                        <p className="mt-2">である。<InlineMath math="g^2" /> は順に <InlineMath math="e, e, e" />、3次巡回置換、<InlineMath math="(1\,3)(2\,4)" /> なので、値は</p>
                        <BlockMath math="(3, -1, -1, 0, 1)" />
                        <p className="mt-2">となる。符号指標は <InlineMath math="(1, -1, 1, 1, -1)" /> だから、積は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p>四元数群 <InlineMath math="Q_8" /> の指標表を作れ。共役類は <InlineMath math="\{1\}, \{-1\}, \{\pm i\}, \{\pm j\}, \{\pm k\}" /> である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Q_8" /> を <InlineMath math="\{ \pm 1 \}" /> で割った群は位数2の群2つの直積で、1次の指標が4つ得られる。値は順に</p>
                        <BlockMath math="\begin{aligned} &(1,1,1,1,1), \\ &(1,1,1,-1,-1), \\ &(1,1,-1,1,-1), \\ &(1,1,-1,-1,1) \end{aligned}" />
                        <p className="mt-2">である。次数の2乗の和が <InlineMath math="8" /> だから、残りは次数2が1つで、第二直交関係から</p>
                        <BlockMath math="(2, -2, 0, 0, 0)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="\zeta = e^{2\pi i / 5}" /> とする。<InlineMath math="\alpha = \zeta + \zeta^4" /> が代数的整数であることを、満たすモニック多項式を示して確かめよ。また <InlineMath math="1/2" /> が代数的整数でないことを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\zeta^4 = \zeta^{-1}" /> と <InlineMath math="1 + \zeta + \zeta^2 + \zeta^3 + \zeta^4 = 0" /> から</p>
                        <BlockMath math="\alpha^2 + \alpha - 1 = 0" />
                        <p className="mt-2">となるので、<InlineMath math="\alpha" /> は代数的整数である。有理数である代数的整数は整数に限るので、<InlineMath math="1/2" /> は代数的整数でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>有限群の元 <InlineMath math="g" /> が <InlineMath math="g^{-1}" /> と共役であるための必要十分条件は、すべての既約指標 <InlineMath math="\chi" /> で <InlineMath math="\chi(g)" /> が実数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>指標は類関数で <InlineMath math="\chi(g^{-1}) = \overline{\chi(g)}" /> である。<InlineMath math="g" /> と <InlineMath math="g^{-1}" /> が共役ならば <InlineMath math="\chi(g) = \overline{\chi(g)}" /> となり、実数である。</p>
                        <p className="mt-2">逆に、すべての既約指標で <InlineMath math="\chi(g)" /> が実数ならば <InlineMath math="\chi(g) = \chi(g^{-1})" /> である。既約指標は類関数の基底だから（Theorem 2.2-2）、すべての類関数 <InlineMath math="f" /> で <InlineMath math="f(g) = f(g^{-1})" /> となる。<InlineMath math="g" /> の共役類の特性関数を <InlineMath math="f" /> にとると、<InlineMath math="g^{-1}" /> も同じ共役類に属する。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="V" /> を有限群 <InlineMath math="G" /> の忠実な表現とする。どの既約表現も、ある <InlineMath math="n \geq 0" /> に対するテンソル冪 <InlineMath math="V^{\otimes n}" /> の直和因子として現れることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V" /> の指標を <InlineMath math="\chi" />、次元を <InlineMath math="d" /> とし、既約指標 <InlineMath math="\psi" /> がどの <InlineMath math="V^{\otimes n}" /> にも現れないとする。すると、すべての <InlineMath math="n" /> で</p>
                        <BlockMath math="\sum_{g \in G} \chi(g)^n \, \overline{\psi(g)} = 0" />
                        <p className="mt-2">である。<InlineMath math="\chi" /> の相異なる値を <InlineMath math="a_1, \ldots, a_r" /> とし、<InlineMath math="c_j" /> を <InlineMath math="\chi(g) = a_j" /> となる <InlineMath math="g" /> にわたる <InlineMath math="\overline{\psi(g)}" /> の和とすると <InlineMath math="\displaystyle \sum_j a_j^n c_j = 0" /> である。ヴァンデルモンドの行列式は <InlineMath math="0" /> でないので、すべての <InlineMath math="c_j = 0" /> である。忠実性と Proposition 2.1-1 (3) から <InlineMath math="\chi(g) = d" /> となるのは <InlineMath math="g = e" /> だけなので、<InlineMath math="\psi(e) = 0" /> となり矛盾する。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="p" /> を素数とする。位数 <InlineMath math="p^2" /> の群は可換であることを、指標の理論を使って証明せよ。</p>
                    <ExerciseSolution>
                        <p>既約表現の次数 <InlineMath math="d_i" /> は位数を割るので（Theorem 2.4-1）、<InlineMath math="1, p, p^2" /> のいずれかである。<InlineMath math="d_i^2" /> の和は <InlineMath math="p^2" /> で、自明表現が <InlineMath math="1" /> を与えるから、<InlineMath math="d_i \geq p" /> のものはない。よってすべて1次で、既約表現は <InlineMath math="p^2" /> 個ある。既約表現の個数は共役類の個数に等しいから、すべての共役類は1元である。よって群は可換である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
