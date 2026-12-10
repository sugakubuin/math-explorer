import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_2_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>関数要素 <InlineMath math="(f_2, D_2)" /> が <InlineMath math="(f_1, D_1)" /> の直接接続であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D_1 \cap D_2" /> が空でない領域で、その上で <InlineMath math="f_1 = f_2" /> が成り立つことである（Definition 1.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>同じ曲線に沿った2つの解析接続が始点の近傍で一致するとき、終点の近傍で何がいえるか述べよ。</p>
                    <ExerciseSolution>
                        <p>終点の近傍でも一致する（Theorem 1.3-1）。端点が同じでも曲線が異なれば、一致するとは限らない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p><InlineMath math="z^{1/3}" /> の原点のまわりの分枝の個数と、原点を1周したときの変化を述べよ。</p>
                    <ExerciseSolution>
                        <p>分枝は3個である。原点を1周すると <InlineMath math="e^{2\pi i/3}" /> 倍になり、3周で元に戻る（Example 1.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>整関数 <InlineMath math="f" /> が、すべての自然数 <InlineMath math="n" /> で <InlineMath math="f(1/n) = 1/n^2" /> を満たすとする。<InlineMath math="f" /> を決定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h(z) = f(z) - z^2" /> は整関数で、<InlineMath math="1/n" /> で <InlineMath math="0" /> である。零点は <InlineMath math="0" /> に集積し、<InlineMath math="0 \in \mathbb{C}" /> だから、Theorem 1.1-1 より <InlineMath math="h = 0" /> である。よって <InlineMath math="f(z) = z^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\displaystyle f(z) = \sum_{n=0}^\infty (-1)^n (z-1)^n" />（<InlineMath math="|z-1| < 1" />）の解析接続を、<InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|z - 1| < 1" /> で等比級数の和は</p>
                        <BlockMath math="f(z) = \frac{1}{1 + (z-1)} = \frac1z" />
                        <p>である。<InlineMath math="1/z" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> で正則で、収束円板上で <InlineMath math="f" /> に一致するから、<InlineMath math="(1/z, \mathbb{C} \setminus \{0\})" /> が直接接続である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\sqrt{z}" /> の分枝で <InlineMath math="\sqrt{1} = 1" /> となるものを、上半平面を通る半円に沿って <InlineMath math="-1" /> まで接続した値と、下半平面を通る場合の値を求めよ。</p>
                    <ExerciseSolution>
                        <p>上半平面の道 <InlineMath math="z = e^{i\theta}" />（<InlineMath math="0 \le \theta \le \pi" />）に沿うと値は <InlineMath math="e^{i\theta/2}" /> なので、終点で <InlineMath math="i" /> である。下半平面の道 <InlineMath math="z = e^{-i\theta}" /> では <InlineMath math="e^{-i\theta/2}" /> なので <InlineMath math="-i" /> である。端点が同じでも結果は異なる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\mathrm{Log}\,(1+z)" /> の原点でのべき級数を <InlineMath math="\mathrm{Log}" /> の接続として考える。<InlineMath math="z = -1" /> に沿って実軸上を近づくとき、中心 <InlineMath math="-t" />（<InlineMath math="0 \le t < 1" />）での収束半径を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\log(1+z)" /> の導関数は <InlineMath math="1/(1+z)" /> で、特異点は <InlineMath math="-1" /> のみである。中心 <InlineMath math="-t" /> での収束半径は <InlineMath math="-1" /> までの距離 <InlineMath math="1 - t" /> である。<InlineMath math="t \to 1" /> で <InlineMath math="0" /> に近づく（Example 1.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="D" /> を領域、<InlineMath math="f, g \in \mathcal{O}(D)" /> とする。<InlineMath math="D" /> 全体で <InlineMath math="|f|^2 + |g|^2" /> が定数ならば、<InlineMath math="f, g" /> はともに定数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>ラプラス作用素を作用させる。正則関数 <InlineMath math="f" /> について <InlineMath math="|f|^2 = f\overline{f}" /> で、コーシー＝リーマンの方程式から <InlineMath math="\Delta |f|^2 = 4|f'|^2" /> が成り立つ。仮定より左辺の和は <InlineMath math="0" /> なので</p>
                        <BlockMath math="4(|f'|^2 + |g'|^2) = 0" />
                        <p>である。よって <InlineMath math="D" /> 上 <InlineMath math="f' = g' = 0" /> で、<InlineMath math="D" /> は連結だから <InlineMath math="f, g" /> は定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="\displaystyle f(z) = \sum_{n=0}^\infty z^{2^n}" /> は単位円周を自然境界にもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(z) = z + f(z^2)" /> が成り立つので、<InlineMath math="m" /> 回繰り返して</p>
                        <BlockMath math="f(z) = \sum_{n=0}^{m-1} z^{2^n} + f(z^{2^m})" />
                        <p>を得る。<InlineMath math="\zeta^{2^m} = 1" /> とし <InlineMath math="0 < r < 1" /> とすると、<InlineMath math="f(r\zeta)" /> は絶対値 <InlineMath math="m" /> 以下の有限和と <InlineMath math="f(r^{2^m})" /> の和である。<InlineMath math="x \to 1" /> の実数で <InlineMath math="f(x) \to \infty" /> だから、<InlineMath math="|f(r\zeta)| \to \infty" /> である。<InlineMath math="1" /> の <InlineMath math="2^m" /> 乗根全体は円周で稠密なので、円周のどの点の近傍にもこのような <InlineMath math="\zeta" /> があり、そこでは有界でない。よってどの点を越えても正則に接続できない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="(f_t, D_t)" /> が曲線 <InlineMath math="\gamma" /> に沿った解析接続で、<InlineMath math="f_0" /> が <InlineMath math="\gamma(0)" /> の近傍で微分方程式 <InlineMath math="w'' + p(z)w' + q(z)w = 0" /> を満たすとする。<InlineMath math="p, q" /> が整関数ならば、すべての <InlineMath math="f_t" /> が同じ方程式を満たすことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_t = f_t'' + pf_t' + qf_t" /> とおく。<InlineMath math="f_s = f_t" /> が重なりで成り立てば <InlineMath math="g_s = g_t" /> も成り立つので、<InlineMath math="(g_t, D_t)" /> は <InlineMath math="\gamma" /> に沿った解析接続である。定数 <InlineMath math="0" /> の族も接続で、仮定より始点の近傍で <InlineMath math="g_0 = 0" /> である。Theorem 1.3-1 の一意性を各 <InlineMath math="t" /> までの部分曲線に適用すると、すべての <InlineMath math="t" /> で <InlineMath math="g_t = 0" /> となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
