import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_17_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>状態 <InlineMath math="0, 1, 2" /> で、<InlineMath math="p(0,1) = 1" />、<InlineMath math="p(1,0) = 1/3" />、<InlineMath math="p(1,2) = 2/3" />、<InlineMath math="p(2,1) = 1" /> とする。定常分布と、各状態の平均再帰時間を求めよ。</p>
                    <ExerciseSolution>
                        <p>詳細つり合いの式 <InlineMath math="\pi(0) = \pi(1)/3" />、<InlineMath math="\pi(2) = 2 \pi(1)/3" /> を解いて正規化すると、<InlineMath math="\pi = (1/6, 1/2, 1/3)" /> である。平均再帰時間は定常分布の逆数だから（Theorem 3.1-3）、順に <InlineMath math="6, 2, 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="\mu = (1/2, 1/3, 1/6)" /> と一様分布 <InlineMath math="\nu = (1/3, 1/3, 1/3)" /> の全変動距離を求めよ。また、<InlineMath math="|\mu(A) - \nu(A)|" /> が最大になる事象 <InlineMath math="A" /> を1つ挙げよ。</p>
                    <ExerciseSolution>
                        <p>成分の差の絶対値は <InlineMath math="1/6, 0, 1/6" /> だから、距離はその和の半分で <InlineMath math="1/6" /> である（Proposition 3.4-1）。<InlineMath math="A" /> としては、第1の点だけからなる事象をとればよい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>次の確率行列の定常分布を求め、可逆かどうかを判定せよ。状態は <InlineMath math="0, 1, 2" /> である。</p>
                    <BlockMath math="P = \begin{pmatrix} 0 & 2/3 & 1/3 \\ 1/3 & 0 & 2/3 \\ 2/3 & 1/3 & 0 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p>各列の和が <InlineMath math="1" /> だから、定常分布は一様分布である。<InlineMath math="\pi(0) p(0,1) = 2/9" />、<InlineMath math="\pi(1) p(1,0) = 1/9" /> で等しくないので、可逆でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>次の行列 <InlineMath math="A" /> が原始的であることを示し、スペクトル半径 <InlineMath math="r" /> と、成分が正の固有ベクトルを求めよ。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p><InlineMath math="A^2" /> は成分が <InlineMath math="2, 1, 1, 1" /> の行列で、すべて正だから原始的である。固有方程式は <InlineMath math="\lambda^2 - \lambda - 1 = 0" /> で、<InlineMath math="r = (1 + \sqrt{5})/2" /> である。<InlineMath math="Av = rv" /> を解くと <InlineMath math="v = (r, 1)" /> で、成分は正である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p>状態 <InlineMath math="0, 1" /> で <InlineMath math="p(0,0) = p(0,1) = 0.5" />、<InlineMath math="p(1,0) = 0.2" />、<InlineMath math="p(1,1) = 0.8" /> とする。状態 <InlineMath math="0" /> にいる回ごとに費用が <InlineMath math="7" /> かかり、状態 <InlineMath math="1" /> では費用がかからない。1回あたりの平均費用の長時間の極限と、状態 <InlineMath math="1" /> にいる時間の割合の極限を求めよ。</p>
                    <ExerciseSolution>
                        <p>定常分布は <InlineMath math="\pi = (2/7, 5/7)" /> である。連鎖は有限で既約だから、エルゴード定理（Theorem 3.3-1）より、平均費用は確率1で</p>
                        <BlockMath math="7 \cdot \frac27 + 0 \cdot \frac57 = 2" />
                        <p className="mt-2">に収束する。状態 <InlineMath math="1" /> にいる時間の割合は、確率1で <InlineMath math="5/7" /> に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p>状態 <InlineMath math="0, 1" /> で <InlineMath math="p(0,0) = p(0,1) = 0.5" />、<InlineMath math="p(1,0) = 0.2" />、<InlineMath math="p(1,1) = 0.8" /> とする。<InlineMath math="m = 1" /> のデーブリン条件の定数を求めて距離の上界を与え、<InlineMath math="d(p^{(n)}(0, \cdot), \pi)" /> の正確な値と比べよ。</p>
                    <ExerciseSolution>
                        <p>各列の最小値は <InlineMath math="0.2" /> と <InlineMath math="0.5" /> だから、<InlineMath math="\delta = 0.7" /> とできる。よって距離は <InlineMath math="0.3^n" /> 以下である（Proposition 3.4-2）。一方、<InlineMath math="p^{(n)}(0,0) = 2/7 + (5/7) \, 0.3^n" /> だから、距離は正確に</p>
                        <BlockMath math="d(p^{(n)}(0, \cdot), \pi) = \frac57 \, 0.3^n" />
                        <p className="mt-2">である。上界と同じ速さで減り、定数だけが異なる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p>状態 <InlineMath math="0, 1, 2" /> で、<InlineMath math="p(0,1) = 1" />、<InlineMath math="p(1,0) = 1/3" />、<InlineMath math="p(1,2) = 2/3" />、<InlineMath math="p(2,1) = 1" /> とする。定常分布 <InlineMath math="\pi = (1/6, 1/2, 1/3)" /> に関する正規直交な固有関数と固有値を求め、<InlineMath math="p^{(n)}(0,0)" />（<InlineMath math="n \geq 1" />）を表せ。</p>
                    <ExerciseSolution>
                        <p>定数関数 <InlineMath math="f_1 = (1,1,1)" /> は固有値 <InlineMath math="1" /> をもつ。<InlineMath math="f_2 = (2, 0, -1)" /> は <InlineMath math="P f_2 = 0" /> を満たし、<InlineMath math="f_3 = (1, -1, 1)" /> は <InlineMath math="P f_3 = -f_3" /> を満たす。<InlineMath math="\pi" /> に関する内積で、3つは互いに直交し、長さはすべて <InlineMath math="1" /> である。固有値は <InlineMath math="1, 0, -1" /> である。</p>
                        <p className="mt-2">スペクトル分解（Theorem 3.5-2）より、<InlineMath math="n \geq 1" /> で</p>
                        <BlockMath math="p^{(n)}(0,0) = \frac16 \bigl( 1 + (-1)^n \bigr)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>有限状態の既約な確率行列 <InlineMath math="P" /> について、次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="Ph = h" /> を満たす実数値関数 <InlineMath math="h" /> は定数に限る。</p>
                    <p className="mt-2">(2) (1) を用いて、定常分布は高々1つである。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="h" /> が最大値 <InlineMath math="M" /> をとる点を <InlineMath math="x" /> とする。<InlineMath math="\displaystyle M = h(x) = \sum_y p(x,y) h(y) \leq M" /> だから、<InlineMath math="p(x,y) > 0" /> となるすべての <InlineMath math="y" /> で <InlineMath math="h(y) = M" /> である。これを繰り返すと、<InlineMath math="x" /> から到達できるすべての状態で <InlineMath math="h = M" /> となる。既約性より <InlineMath math="h" /> は定数である。</p>
                        <p className="mt-2">(2) (1) より <InlineMath math="P - I" /> の核は1次元だから、状態数を <InlineMath math="N" /> とすると <InlineMath math="P - I" /> の階数は <InlineMath math="N - 1" /> である。転置をとっても階数は変わらないので、<InlineMath math="\mu (P - I) = 0" /> を満たす行ベクトル <InlineMath math="\mu" /> の全体も1次元である。成分の和が <InlineMath math="1" /> のものは高々1つだから、定常分布は高々1つである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="P" /> を確率行列、<InlineMath math="\mu, \nu" /> を確率分布とする。<InlineMath math="d(\mu P, \nu P) \leq d(\mu, \nu)" /> を証明せよ。また、定常分布 <InlineMath math="\pi" /> があるとき、<InlineMath math="d(p^{(n)}(x, \cdot), \pi)" /> が <InlineMath math="n" /> について単調に減少（非増加）することを示せ。</p>
                    <ExerciseSolution>
                        <p>全変動距離の公式（Proposition 3.4-1）より、左辺の2倍は</p>
                        <BlockMath math="\sum_y \Bigl| \sum_x (\mu(x) - \nu(x)) \, p(x,y) \Bigr|" />
                        <p className="mt-2">である。三角不等式で絶対値を内側に入れ、非負の項の和の順序を交換する。<InlineMath math="\displaystyle \sum_y p(x,y) = 1" /> だから、これは <InlineMath math="\displaystyle \sum_x |\mu(x) - \nu(x)|" /> 以下である。よって <InlineMath math="d(\mu P, \nu P) \leq d(\mu, \nu)" /> である。</p>
                        <p className="mt-2">次に、<InlineMath math="p^{(n+1)}(x, \cdot) = p^{(n)}(x, \cdot) P" /> であり、<InlineMath math="\pi = \pi P" /> である。上の不等式より</p>
                        <BlockMath math="d(p^{(n+1)}(x, \cdot), \pi) \leq d(p^{(n)}(x, \cdot), \pi)" />
                        <p className="mt-2">となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p>既約で正再帰的な連鎖の定常分布を <InlineMath math="\pi" /> とする。任意の状態 <InlineMath math="x, y" /> に対して、確率1で次が成り立つことを証明せよ。</p>
                    <BlockMath math="\lim_{n \to \infty} \frac{\#\lbrace k < n \mid X_k = x, X_{k+1} = y \rbrace}{n} = \pi(x) p(x,y)" />
                    <ExerciseSolution>
                        <p><InlineMath math="p(x,y) = 0" /> ならば両辺とも確率1で <InlineMath math="0" /> だから、<InlineMath math="p(x,y) > 0" /> とする。<InlineMath math="Z_k = (X_k, X_{k+1})" /> は、状態空間 <InlineMath math="E = \lbrace (a,b) \mid p(a,b) > 0 \rbrace" /> 上で、<InlineMath math="(a,b)" /> から <InlineMath math="(b,c)" /> へ確率 <InlineMath math="p(b,c)" /> で移るマルコフ連鎖である。これは経路の確率の積の公式（Theorem 1.1-1）から分かる。</p>
                        <p className="mt-2"><InlineMath math="(a,b) \in E" /> から <InlineMath math="(c,d) \in E" /> へは、<InlineMath math="b" /> から <InlineMath math="c" /> へ進んでから <InlineMath math="c" /> から <InlineMath math="d" /> へ移ればよいので、この連鎖は既約である。また <InlineMath math="\tilde{\pi}(a,b) = \pi(a) p(a,b)" /> は確率分布で</p>
                        <BlockMath math="\sum_a \tilde{\pi}(a,b) \, p(b,c) = \pi(b) \, p(b,c)" />
                        <p className="mt-2">を満たすから、定常分布である。よって連鎖は正再帰的である（Theorem 3.1-3）。エルゴード定理（Theorem 3.3-1）を、点 <InlineMath math="(x,y)" /> の指示関数に適用すれば主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
