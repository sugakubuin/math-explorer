import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_13_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>連続写像 <InlineMath math="f, g : X \to Y" /> がホモトピックであることの定義を述べよ。また、<InlineMath math="f, g : \mathbb{R} \to \mathbb{R}^2" />、<InlineMath math="f(x) = (x, x^2)" />、<InlineMath math="g(x) = (x, 0)" /> がホモトピックであることを示せ。</p>
                    <ExerciseSolution>
                        <p>連続写像 <InlineMath math="H : X \times [0, 1] \to Y" /> で <InlineMath math="H(x, 0) = f(x)" />、<InlineMath math="H(x, 1) = g(x)" /> を満たすものが存在するとき、<InlineMath math="f" /> と <InlineMath math="g" /> はホモトピックであるという（Definition 1.1-1）。</p>
                        <p className="mt-4"><InlineMath math="H(x, t) = (x,\ (1 - t)x^2)" /> とおくと、<InlineMath math="H" /> は連続で、</p>
                        <BlockMath math="H(x, 0) = (x, x^2) = f(x), \qquad H(x, 1) = (x, 0) = g(x)" />
                        <p>を満たす。したがって <InlineMath math="f \simeq g" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>円周 <InlineMath math="S^1 \subset \mathbb{C}" /> の回転 <InlineMath math="R(z) = e^{i\pi/2} z = iz" /> が、恒等写像 <InlineMath math="\mathrm{id}_{S^1}" /> とホモトピックであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H(z, t) = e^{i\pi t/2} z" /> とおく。<InlineMath math="|H(z, t)| = |z| = 1" /> であるから <InlineMath math="H" /> は <InlineMath math="S^1 \times [0, 1] \to S^1" /> の連続写像である。<InlineMath math="H(z, 0) = z" />、<InlineMath math="H(z, 1) = iz = R(z)" /> であるから、<InlineMath math="R \simeq \mathrm{id}_{S^1}" /> である（Example 1.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>可縮空間の定義を述べよ。また、<InlineMath math="\mathbb{R}^2" /> の部分集合 <InlineMath math="X = (\mathbb{R} \times \{0\}) \cup (\{0\} \times \mathbb{R})" />（座標軸の和）が可縮であることを示せ。</p>
                    <ExerciseSolution>
                        <p>恒等写像 <InlineMath math="\mathrm{id}_X" /> が定値写像とホモトピックであるとき、<InlineMath math="X" /> は可縮であるという（Definition 1.2-1、Proposition 1.2-1）。</p>
                        <p className="mt-4"><InlineMath math="H(p, t) = (1 - t)p" /> とおく。<InlineMath math="p" /> が座標軸上にあれば <InlineMath math="(1 - t)p" /> も同じ軸上にあるから、<InlineMath math="H : X \times [0, 1] \to X" /> は連続写像である。<InlineMath math="H(p, 0) = p" />、<InlineMath math="H(p, 1) = (0, 0)" /> であるから、<InlineMath math="\mathrm{id}_X" /> は原点への定値写像とホモトピックで、<InlineMath math="X" /> は可縮である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>円柱 <InlineMath math="C = S^1 \times [0, 1]" /> が <InlineMath math="S^1" /> とホモトピー同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="i : S^1 \to C" />、<InlineMath math="i(z) = (z, 0)" /> と <InlineMath math="r : C \to S^1" />、<InlineMath math="r(z, s) = z" /> を考える。<InlineMath math="r \circ i = \mathrm{id}_{S^1}" /> である。</p>
                        <p className="mt-4"><InlineMath math="H((z, s), t) = (z,\ (1 - t)s)" /> は連続で、<InlineMath math="H(\cdot, 0) = \mathrm{id}_C" />、<InlineMath math="H((z, s), 1) = (z, 0) = (i \circ r)(z, s)" /> である。したがって <InlineMath math="i \circ r \simeq \mathrm{id}_C" /> で、<InlineMath math="i, r" /> はホモトピー同値を与える（Definition 1.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>連続写像 <InlineMath math="f_0 \simeq f_1 : X \to Y" /> と <InlineMath math="g_0 \simeq g_1 : Y \to Z" /> に対し、<InlineMath math="g_0 \circ f_0 \simeq g_1 \circ f_1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F : X \times [0, 1] \to Y" /> を <InlineMath math="f_0" /> から <InlineMath math="f_1" /> へのホモトピー、<InlineMath math="G : Y \times [0, 1] \to Z" /> を <InlineMath math="g_0" /> から <InlineMath math="g_1" /> へのホモトピーとする。<InlineMath math="K(x, t) = G(F(x, t), t)" /> は連続で、</p>
                        <BlockMath math="K(x, 0) = g_0(f_0(x)), \qquad K(x, 1) = g_1(f_1(x))" />
                        <p>を満たす。したがって <InlineMath math="g_0 \circ f_0 \simeq g_1 \circ f_1" /> である（Proposition 1.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="X" /> が可縮ならば、任意の空間 <InlineMath math="Y" /> に対し、連続写像 <InlineMath math="f, g : Y \to X" /> は、常にホモトピックであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> の恒等写像から点 <InlineMath math="c \in X" /> への定値写像 <InlineMath math="\kappa_c" /> へのホモトピーを <InlineMath math="H" /> とする（Proposition 1.2-1）。<InlineMath math="f = \mathrm{id}_X \circ f" /> は、<InlineMath math="K(y, t) = H(f(y), t)" /> により、定値写像 <InlineMath math="y \mapsto c" /> とホモトピックである。同様に <InlineMath math="g" /> も定値写像 <InlineMath math="y \mapsto c" /> とホモトピックである。ホモトピー関係は同値関係であるから（Proposition 1.1-1）、<InlineMath math="f \simeq g" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>単位円板 <InlineMath math="D^2" /> から、境界の円周 <InlineMath math="S^1" /> を除いた原点中心の穴あき円板 <InlineMath math="A = D^2 \setminus \{0\}" /> を考える。<InlineMath math="S^1" /> が <InlineMath math="A" /> の変形レトラクトであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H(z, t) = (1 - t)z + t\,z/|z|" /> とおく。<InlineMath math="H(z, t) = (1 - t + t/|z|)\,z" /> で、括弧内は正であるから <InlineMath math="H(z, t) \ne 0" />、また <InlineMath math="|H(z, t)| = (1 - t)|z| + t \leqq 1" /> であるから、<InlineMath math="H : A \times [0, 1] \to A" /> は連続写像である。</p>
                        <p className="mt-4"><InlineMath math="H(z, 0) = z" />、<InlineMath math="H(z, 1) = z/|z| \in S^1" />、<InlineMath math="z \in S^1" /> のとき <InlineMath math="H(z, t) = z" /> であるから、<InlineMath math="H" /> は <InlineMath math="A" /> から <InlineMath math="S^1" /> への変形レトラクションである（Definition 1.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="X" /> が可縮ならば、<InlineMath math="X" /> は弧状連結であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H : X \times [0, 1] \to X" /> を、<InlineMath math="H(x, 0) = x" />、<InlineMath math="H(x, 1) = c" /> を満たす連続写像とする（<InlineMath math="c \in X" />）。<InlineMath math="x \in X" /> に対し、<InlineMath math="t \mapsto H(x, t)" /> は <InlineMath math="x" /> から <InlineMath math="c" /> への連続な道である。したがって任意の 2 点 <InlineMath math="x, y" /> は、この道と、<InlineMath math="y" /> から <InlineMath math="c" /> への道の逆をたどることで結べる。よって <InlineMath math="X" /> は弧状連結である（Proposition 1.2-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>ホモトピー同値 <InlineMath math="f : X \to Y" /> と、<InlineMath math="Y" /> が弧状連結であるとする。<InlineMath math="X" /> が弧状連結であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g : Y \to X" /> を、<InlineMath math="g \circ f \simeq \mathrm{id}_X" />、<InlineMath math="f \circ g \simeq \mathrm{id}_Y" /> を満たす連続写像とし、<InlineMath math="K : X \times [0, 1] \to X" /> を <InlineMath math="g \circ f" /> から <InlineMath math="\mathrm{id}_X" /> へのホモトピーとする。<InlineMath math="x, x' \in X" /> とする。<InlineMath math="Y" /> は弧状連結であるから、<InlineMath math="f(x)" /> から <InlineMath math="f(x')" /> への道 <InlineMath math="\sigma" /> がある。</p>
                        <p className="mt-4">道 <InlineMath math="\alpha(t) = K(x, t)" /> は <InlineMath math="g(f(x))" /> から <InlineMath math="x" /> への道、<InlineMath math="\alpha'(t) = K(x', t)" /> は <InlineMath math="g(f(x'))" /> から <InlineMath math="x'" /> への道である。<InlineMath math="g \circ \sigma" /> は <InlineMath math="g(f(x))" /> から <InlineMath math="g(f(x'))" /> への道であるから、<InlineMath math="\bar{\alpha} * (g \circ \sigma) * \alpha'" /> は <InlineMath math="x" /> から <InlineMath math="x'" /> への道である。よって <InlineMath math="X" /> は弧状連結である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="A \subset X" /> が <InlineMath math="X" /> のレトラクトで、<InlineMath math="X" /> がハウスドルフ空間であるとき、<InlineMath math="A" /> は <InlineMath math="X" /> の閉集合であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r : X \to A" /> をレトラクション（<InlineMath math="r|_A = \mathrm{id}_A" />）とし、<InlineMath math="i : A \to X" /> を包含写像とする。<InlineMath math="i \circ r : X \to X" /> と <InlineMath math="\mathrm{id}_X" /> は、ともに <InlineMath math="X" /> から <InlineMath math="X" /> への連続写像である。</p>
                        <p className="mt-4"><InlineMath math="A = \{x \in X : (i \circ r)(x) = x\}" /> である。実際、<InlineMath math="x \in A" /> ならば <InlineMath math="r(x) = x" />、逆に <InlineMath math="r(x) = x" /> ならば <InlineMath math="x = r(x) \in A" /> である。<InlineMath math="X" /> がハウスドルフであるとき、2 つの連続写像が一致する点の集合は、閉集合であるから（対角集合 <InlineMath math="\Delta \subset X \times X" /> が閉で、<InlineMath math="x \mapsto ((i \circ r)(x), x)" /> による <InlineMath math="\Delta" /> の逆像である）、<InlineMath math="A" /> は閉集合である（Proposition 1.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
