import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_13_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>代数閉体 <InlineMath math="k" /> 上の曲線 <InlineMath math="y^2 = x^3 + 1" /> の射影閉包の方程式を求め、無限遠直線上の点を決定せよ。</p>
                    <ExerciseSolution>
                        <p>斉次化して <InlineMath math="Y^2 Z = X^3 + Z^3" /> である。<InlineMath math="Z = 0" /> とすると <InlineMath math="X^3 = 0" /> なので <InlineMath math="X = 0" /> となり、無限遠の点は <InlineMath math="(0 : 1 : 0)" /> の 1 点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p>代数閉体上の <InlineMath math="\mathbb{P}^2" /> で、<InlineMath math="V(X_0, X_1)" /> と <InlineMath math="V(X_0, X_1, X_2)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X_0 = X_1 = 0" /> の点は <InlineMath math="(0 : 0 : 1)" /> の 1 点である。<InlineMath math="X_0 = X_1 = X_2 = 0" /> は射影空間の点にならないので、<InlineMath math="V(X_0, X_1, X_2) = \emptyset" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>射影円錐曲線 <InlineMath math="V(X Y - Z^2) \subset \mathbb{P}^2" /> を、アフィン開集合 <InlineMath math="\{ Z \neq 0 \}" /> と <InlineMath math="\{ X \neq 0 \}" /> の座標で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z \neq 0" /> では <InlineMath math="x = X/Z" />、<InlineMath math="y = Y/Z" /> により双曲線 <InlineMath math="x y = 1" /> である。<InlineMath math="X \neq 0" /> では <InlineMath math="u = Y/X" />、<InlineMath math="v = Z/X" /> により放物線 <InlineMath math="u = v^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>代数閉体上で、射 <InlineMath math="\mathbb{P}^1 \to V(X_1^2 - X_0 X_2)" />、<InlineMath math="(s : t) \mapsto (s^2 : s t : t^2)" /> が同型であることを、逆射を与えて示せ。</p>
                    <ExerciseSolution>
                        <p>像は <InlineMath math="X_1^2 = X_0 X_2" /> を満たす。逆射を、<InlineMath math="X_0 \neq 0" /> の部分で <InlineMath math="(X_0 : X_1)" />、<InlineMath math="X_2 \neq 0" /> の部分で <InlineMath math="(X_1 : X_2)" /> とする。共通部分では <InlineMath math="X_1^2 = X_0 X_2" /> より 2 つは一致する。曲線の点は <InlineMath math="X_0 = X_2 = 0" /> なら <InlineMath math="X_1 = 0" /> となるので、2 つの部分で覆われる。合成は、<InlineMath math="(s : t) \mapsto (s^2 : s t) = (s : t)" /> などで恒等写像になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p>代数閉体上の射影平面の相異なる 2 直線は、ちょうど 1 点で交わることを示せ。</p>
                    <ExerciseSolution>
                        <p>直線は <InlineMath math="\displaystyle \sum a_i X_i = 0" /> と <InlineMath math="\displaystyle \sum b_i X_i = 0" /> で、相異なるので係数ベクトル <InlineMath math="a" />、<InlineMath math="b" /> は一次独立である。連立 1 次方程式の解の空間は <InlineMath math="3 - 2 = 1" /> 次元なので、<InlineMath math="\mathbb{P}^2" /> の点としてはただ 1 つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p>ねじれ 3 次曲線 <InlineMath math="\{ (t, t^2, t^3) \}" /> の射影閉包 <InlineMath math="\bar{C} \subset \mathbb{P}^3" /> を考える。座標を <InlineMath math="(W : X : Y : Z)" /> とする。生成元の斉次化だけで作った <InlineMath math="V(Y W - X^2, \, Z W^2 - X^3)" /> が <InlineMath math="\bar{C}" /> より大きいことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W = 0" /> とすると 2 式は <InlineMath math="X = 0" /> となるので、直線 <InlineMath math="\{ W = X = 0 \}" /> 全体が <InlineMath math="V(Y W - X^2, Z W^2 - X^3)" /> に含まれる。一方、<InlineMath math="y^2 - x z" /> は曲線上で <InlineMath math="0" /> なので、<InlineMath math="Y^2 - X Z" /> は <InlineMath math="\bar{C}" /> 上で <InlineMath math="0" /> である。<InlineMath math="\bar{C}" /> の点で <InlineMath math="W = X = 0" /> なら <InlineMath math="Y = 0" /> となり、<InlineMath math="(0 : 0 : 0 : 1)" /> だけである。よって <InlineMath math="\bar{C}" /> はこの直線を含まず、真に小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p>有理写像 <InlineMath math="\sigma : \mathbb{P}^2 \dashrightarrow \mathbb{P}^2" />、<InlineMath math="(x : y : z) \mapsto (y z : z x : x y)" /> が双有理写像であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x y z \neq 0" /> の開集合では <InlineMath math="\sigma (x : y : z) = (x^{-1} : y^{-1} : z^{-1})" /> で、像も同じ開集合に入る。2 回適用すると <InlineMath math="(x : y : z)" /> に戻るので、<InlineMath math="\sigma \circ \sigma" /> は有理写像として恒等写像である。よって <InlineMath math="\sigma" /> は自分自身を逆にもつ双有理写像である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>代数閉体 <InlineMath math="k" /> 上の射影直線 <InlineMath math="\mathbb{P}^1" /> 全体で定義された正則関数は、定数に限ることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{P}^1" /> は <InlineMath math="U_0 = \{ x_0 \neq 0 \}" />（座標 <InlineMath math="t = x_1/x_0" />）と <InlineMath math="U_1 = \{ x_1 \neq 0 \}" />（座標 <InlineMath math="s = x_0/x_1" />）で覆われる。正則関数 <InlineMath math="f" /> は、アフィン直線の正則関数なので、<InlineMath math="U_0" /> で多項式 <InlineMath math="p(t)" />、<InlineMath math="U_1" /> で多項式 <InlineMath math="q(s)" /> である。共通部分で <InlineMath math="s = 1/t" /> より <InlineMath math="p(t) = q(1/t)" /> である。左辺は <InlineMath math="t" /> の多項式、右辺は <InlineMath math="1/t" /> の多項式で、ローラン多項式として等しいので、両方とも定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p>代数閉体 <InlineMath math="k" /> 上で、尖点曲線 <InlineMath math="C = V(y^2 - x^3)" /> はアフィン直線と双有理同値であるが、同型でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi : \mathbb{A}^1 \to C" />、<InlineMath math="t \mapsto (t^2, t^3)" /> と、<InlineMath math="x \neq 0" /> で定まる <InlineMath math="\psi (x, y) = y/x" /> を考える。<InlineMath math="C" /> の <InlineMath math="x \neq 0" /> の開集合と <InlineMath math="t \neq 0" /> の間で互いに逆なので、双有理同値である。</p>
                        <p className="mt-2">同型なら <InlineMath math="k[C] \cong k[t]" /> である。<InlineMath math="k[t]" /> は整閉整域だが、<InlineMath math="k[C]" /> では <InlineMath math="\theta = y/x" /> が <InlineMath math="\theta^2 = x" /> を満たして整である。<InlineMath math="\theta \in k[C]" /> と仮定すると、<InlineMath math="\varphi^*" /> により <InlineMath math="t \in k[t^2, t^3]" /> となるので不合理である。よって <InlineMath math="k[C]" /> は整閉でなく、同型でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p>代数閉体 <InlineMath math="k" /> 上で、<InlineMath math="\mathbb{P}^1 \times \mathbb{P}^1" /> は <InlineMath math="\mathbb{P}^2" /> と同型でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{P}^1 \times \mathbb{P}^1" /> には、交わらない 2 つの曲線 <InlineMath math="L_1 = \{ p \} \times \mathbb{P}^1" />、<InlineMath math="L_2 = \{ q \} \times \mathbb{P}^1" />（<InlineMath math="p \neq q" />）がある。同型があれば、像 <InlineMath math="C_1" />、<InlineMath math="C_2" /> は <InlineMath math="\mathbb{P}^2" /> の交わらない <InlineMath math="1" /> 次元の既約閉集合である。<InlineMath math="C_i" /> の斉次素イデアルは <InlineMath math="k[X, Y, Z]" /> の高さ <InlineMath math="1" /> の素イデアルなので、一意分解性より <InlineMath math="(F_i)" /> である。</p>
                        <p className="mt-2">高度定理（4-12 可換環論 の Theorem 8.2-2）により、<InlineMath math="(F_1, F_2)" /> を含む極小素イデアル <InlineMath math="\mathfrak{p}" /> の高さは <InlineMath math="2" /> 以下で、高さ <InlineMath math="3" /> の <InlineMath math="(X, Y, Z)" /> ではない。よって <InlineMath math="\mathfrak{p}" /> の零点は <InlineMath math="\mathbb{A}^3" /> の原点以外の点を含み、<InlineMath math="C_1 \cap C_2 \neq \emptyset" /> である。これは矛盾である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
