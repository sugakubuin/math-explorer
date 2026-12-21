import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_19_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>強度 <InlineMath math="\lambda" /> のポアソン過程の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N_0 = 0" /> の計数過程で、独立な増分をもち、<InlineMath math="s < t" /> の増分が平均 <InlineMath math="\lambda(t-s)" /> のポアソン分布に従うものである（4-17 マルコフ連鎖論 の Definition 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p>拡散過程 <InlineMath math="dX = b(X) \, dt + \sigma(X) \, dB" /> の生成作用素を述べよ。</p>
                    <ExerciseSolution>
                        <p>コンパクトな台をもつ <InlineMath math="C^2" /> 級関数 <InlineMath math="f" /> について <InlineMath math="L f = b f' + \sigma^2 f'' / 2" /> である（Theorem 5.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p>フォッカー・プランク方程式を述べよ。</p>
                    <ExerciseSolution>
                        <p>拡散過程の密度 <InlineMath math="p(t,y)" /> が従う次の方程式である（Theorem 5.2-1）。</p>
                        <BlockMath math="\partial_t p = -\partial_y (b p) + \frac{1}{2} \partial_{yy} (\sigma^2 p)" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>強度 <InlineMath math="1" /> のポアソン過程について、<InlineMath math="P(N_1 = 1, N_3 = 3)" /> と、<InlineMath math="N_3 = 3" /> のもとでの <InlineMath math="N_1 = 1" /> の条件付き確率を求めよ。</p>
                    <ExerciseSolution>
                        <p>独立増分より</p>
                        <BlockMath math="P(N_1 = 1, N_3 - N_1 = 2) = e^{-1} \cdot 2 e^{-2} = 2 e^{-3}" />
                        <p className="mt-2">である。<InlineMath math="P(N_3 = 3) = 9 e^{-3} / 2" /> だから、条件付き確率は <InlineMath math="4/9" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="dX = -X^3 \, dt + dB" /> の定常密度を、定数倍を除いて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="b = -y^3" />、<InlineMath math="\sigma = 1" /> だから</p>
                        <BlockMath math="p(y) \propto \exp\Big( \int_0^y -2 z^3 \, dz \Big) = e^{-y^4 / 2}" />
                        <p className="mt-2">となる。これは積分できる（Proposition 5.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p>定数 <InlineMath math="r" /> について、<InlineMath math="\partial_t u + \frac{1}{2} \partial_{xx} u - r u = 0" />、<InlineMath math="u(T,x) = x^2" /> の解を求めよ。</p>
                    <ExerciseSolution>
                        <p>期待値の表示 <InlineMath math="u = e^{-r(T-t)} E (x + B_{T-t})^2" /> から</p>
                        <BlockMath math="u(t,x) = e^{-r (T-t)} (x^2 + T - t)" />
                        <p className="mt-2">を予想する。<InlineMath math="\partial_t u = r u - e^{-r(T-t)}" />、<InlineMath math="\partial_{xx} u / 2 = e^{-r(T-t)}" /> なので、方程式と終端条件を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p>強度 <InlineMath math="2" /> で、跳びが <InlineMath math="\pm 1" /> を確率 <InlineMath math="1/2" /> ずつでとる複合ポアソン過程 <InlineMath math="Y" /> について、<InlineMath math="Y_3" /> の分散と特性関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E J^2 = 1" /> だから、分散は <InlineMath math="\lambda t E J^2 = 6" /> である。<InlineMath math="E e^{i \xi J} = \cos \xi" /> より、特性関数は <InlineMath math="\exp(6 (\cos \xi - 1))" /> である（Theorem 5.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>強度 <InlineMath math="\lambda" /> のポアソン過程で、<InlineMath math="0 < s < t" /> とする。<InlineMath math="N_t = n" /> のもとでの <InlineMath math="N_s" /> の条件付き分布が、二項分布 <InlineMath math="B(n, s/t)" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \leq k \leq n" /> とする。独立増分より</p>
                        <BlockMath math="\begin{aligned} &P(N_s = k, N_t = n) \\ &= e^{-\lambda s} \frac{(\lambda s)^k}{k!} e^{-\lambda (t-s)} \frac{(\lambda (t-s))^{n-k}}{(n-k)!} \end{aligned}" />
                        <p className="mt-2">である。これを <InlineMath math="P(N_t = n) = e^{-\lambda t} (\lambda t)^n / n!" /> で割ると</p>
                        <BlockMath math="\binom{n}{k} \Big( \frac{s}{t} \Big)^k \Big( 1 - \frac{s}{t} \Big)^{n-k}" />
                        <p className="mt-2">となる。強度 <InlineMath math="\lambda" /> は現れない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="f" /> がフェラー半群の生成作用素 <InlineMath math="L" /> の定義域に属し、点 <InlineMath math="x_0" /> で非負の最大値をとるとする。<InlineMath math="(L f)(x_0) \leq 0" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P_t(x_0, \cdot)" /> は確率測度で、すべての <InlineMath math="y" /> で <InlineMath math="f(y) \leq f(x_0)" /> である。したがって</p>
                        <BlockMath math="(P_t f)(x_0) = \int f(y) \, P_t(x_0, dy) \leq f(x_0)" />
                        <p className="mt-2">となる。<InlineMath math="t > 0" /> について <InlineMath math="(P_t f(x_0) - f(x_0))/t \leq 0" /> で、定義域の元ではこの差商は <InlineMath math="(L f)(x_0)" /> に収束する。よって <InlineMath math="(L f)(x_0) \leq 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p>強度 <InlineMath math="\lambda" /> のポアソン過程の各出来事に、独立に確率 <InlineMath math="p" /> で印をつける。時刻 <InlineMath math="t" /> までの印のある個数 <InlineMath math="N^1_t" /> と印のない個数 <InlineMath math="N^2_t" /> は独立で、平均 <InlineMath math="\lambda p t" /> と <InlineMath math="\lambda (1-p) t" /> のポアソン分布に従うことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = 1 - p" /> とする。印は過程と独立だから、<InlineMath math="N_t" /> で条件づけると</p>
                        <BlockMath math="\begin{aligned} E[e^{i(\xi N^1_t + \eta N^2_t)}] &= E[(p e^{i \xi} + q e^{i \eta})^{N_t}] \\ &= \exp(\lambda t (p e^{i \xi} + q e^{i \eta} - 1)) \end{aligned}" />
                        <p className="mt-2">となる。指数は <InlineMath math="\lambda p t (e^{i \xi} - 1)" /> と <InlineMath math="\lambda q t (e^{i \eta} - 1)" /> の和である。したがって特性関数は2つのポアソン分布の特性関数の積で、多次元の一意性定理より主張が従う（Lemma 1.2-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
