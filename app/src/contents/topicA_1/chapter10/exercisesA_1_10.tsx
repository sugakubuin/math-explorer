import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter10() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="10" number={1}>
                    <p>グラフのラプラシアン行列の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>次数を対角に並べた行列を <InlineMath math="D" />、隣接行列を <InlineMath math="A" /> とするとき <InlineMath math="L = D - A" /> である（Definition 10.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="10" number={2}>
                    <p><InlineMath math="L" /> の固有値 <InlineMath math="0" /> の重複度は、グラフの何に等しいか述べよ。</p>
                    <ExerciseSolution>
                        <p>連結成分の個数に等しい（Theorem 10.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="10" number={3}>
                    <p>二部グラフであることを、隣接行列のスペクトルの条件で述べよ。</p>
                    <ExerciseSolution>
                        <p>スペクトルが <InlineMath math="0" /> に関して対称であることである（Theorem 10.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="10" number={4}>
                    <p><InlineMath math="K_{1,3}" /> の隣接行列の固有値を求めよ。</p>
                    <ExerciseSolution>
                        <p>中心を <InlineMath math="1" /> とする。<InlineMath math="A x = \lambda x" /> は、中心で <InlineMath math="x_2 + x_3 + x_4 = \lambda x_1" />、葉で <InlineMath math="x_1 = \lambda x_i" /> である。<InlineMath math="\lambda \neq 0" /> なら <InlineMath math="x_i = x_1/\lambda" /> を代入して <InlineMath math="\lambda^2 = 3" /> となる。<InlineMath math="\lambda = 0" /> では <InlineMath math="x_1 = 0" /> かつ葉の和が <InlineMath math="0" /> で2次元ある。固有値は <InlineMath math="\sqrt{3}, 0, 0, -\sqrt{3}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="10" number={5}>
                    <p><InlineMath math="C_4" /> の全域木の個数を、ラプラシアンの固有値 <InlineMath math="0, 2, 2, 4" /> から求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\tau = \dfrac{1}{4} \cdot 2 \cdot 2 \cdot 4 = 4" /> である（Corollary 10.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="10" number={6}>
                    <p>ペテルセングラフの辺と三角形について、固有値の2乗の和と3乗の和を計算して確かめよ。</p>
                    <ExerciseSolution>
                        <p>固有値は <InlineMath math="3" /> が1個、<InlineMath math="1" /> が5個、<InlineMath math="-2" /> が4個である。2乗の和は <InlineMath math="9 + 5 + 16 = 30 = 2 \cdot 15" /> で、辺の本数の2倍に一致する。3乗の和は <InlineMath math="27 + 5 - 32 = 0" /> で、三角形がないことと一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="10" number={7}>
                    <p><InlineMath math="C_5" /> の固有値の最小値を <InlineMath math="-1.618" /> として、ホフマンの不等式から独立数を評価せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 5" />、<InlineMath math="k = 2" /> なので <InlineMath math="\alpha \leq 5 \cdot 1.618 / 3.618 \approx 2.24" /> である（Theorem 10.3-2）。独立数は整数なので <InlineMath math="2" /> 以下で、実際 <InlineMath math="\alpha = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="10" number={8}>
                    <p>グラフの隣接行列の最大固有値 <InlineMath math="\lambda_1" /> は、平均次数以上で最大次数以下であることを示せ。</p>
                    <ExerciseSolution>
                        <p>レイリー商の最大値が <InlineMath math="\lambda_1" /> なので、全成分 <InlineMath math="1" /> のベクトル <InlineMath math="\mathbf{1}" /> を代入すると次を得る（2-1 線形代数学II の Theorem 11.5-1）。</p>
                        <BlockMath math="\lambda_1 \geq \frac{\mathbf{1}^T A \mathbf{1}}{\mathbf{1}^T \mathbf{1}} = \frac{2m}{n}" />
                        <p className="mt-2">次に <InlineMath math="A x = \lambda_1 x" /> とし、<InlineMath math="|x_v|" /> が最大の頂点 <InlineMath math="v" /> をとる。</p>
                        <BlockMath math="|\lambda_1| |x_v| \leq \sum_{u \sim v} |x_u| \leq \deg(v) |x_v|" />
                        <p className="mt-2"><InlineMath math="x \neq 0" /> より <InlineMath math="|x_v| \gt 0" /> なので、<InlineMath math="\lambda_1 \leq \deg(v) \leq \Delta" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="10" number={9}>
                    <p><InlineMath math="k" /> 正則グラフ <InlineMath math="G" /> の隣接行列の固有値を <InlineMath math="k, \theta_2, \dots, \theta_n" />（<InlineMath math="k" /> は <InlineMath math="\mathbf{1}" /> に対応）とする。補グラフの固有値は <InlineMath math="n - 1 - k" /> と <InlineMath math="-1 - \theta_i" />（<InlineMath math="i = 2, \dots, n" />）であることを示せ。</p>
                    <ExerciseSolution>
                        <p>補グラフの隣接行列は <InlineMath math="J - I - A" /> である（<InlineMath math="J" /> は全成分 <InlineMath math="1" /> の行列）。<InlineMath math="A" /> は対称で <InlineMath math="A \mathbf{1} = k \mathbf{1}" /> なので、<InlineMath math="\mathbf{1}" /> を含む直交する固有ベクトルの基底 <InlineMath math="\mathbf{1}, x_2, \dots, x_n" /> がとれる（2-1 線形代数学II の Theorem 11.3-1）。<InlineMath math="J \mathbf{1} = n \mathbf{1}" /> より <InlineMath math="(J - I - A) \mathbf{1} = (n - 1 - k) \mathbf{1}" /> である。<InlineMath math="x_i" /> は <InlineMath math="\mathbf{1}" /> に直交するので <InlineMath math="J x_i = 0" /> で、<InlineMath math="(J - I - A) x_i = (-1 - \theta_i) x_i" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="10" number={10}>
                    <p>直径が <InlineMath math="D" /> の連結グラフの隣接行列は、異なる固有値を <InlineMath math="D + 1" /> 個以上持つことを示せ。</p>
                    <ExerciseSolution>
                        <p>異なる固有値を <InlineMath math="\theta_1, \dots, \theta_r" /> とする。<InlineMath math="A" /> は直交対角化できるので、<InlineMath math="(A - \theta_1 I) \cdots (A - \theta_r I) = 0" /> である。よって <InlineMath math="A^r" /> は <InlineMath math="I, A, \dots, A^{r-1}" /> の一次結合になる。<InlineMath math="r \leq D" /> と仮定し、距離がちょうど <InlineMath math="r" /> の2頂点 <InlineMath math="u, v" /> をとる（直径の最短路上にある）。<InlineMath math="A^r" /> の <InlineMath math="(u,v)" /> 成分は長さ <InlineMath math="r" /> の歩道があるので正である。一方、<InlineMath math="j \lt r" /> では長さ <InlineMath math="j" /> の歩道がないので <InlineMath math="A^j" /> の <InlineMath math="(u,v)" /> 成分は <InlineMath math="0" /> である（Theorem 1.1-1）。これは矛盾するので <InlineMath math="r \geq D + 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
