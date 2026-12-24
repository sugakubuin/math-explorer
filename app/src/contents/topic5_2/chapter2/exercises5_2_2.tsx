import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_2_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>区間 <InlineMath math="(0, 1)" /> 上の境界値問題 <InlineMath math="-u'' + u = f" />、<InlineMath math="u(0) = u(1) = 0" /> について、<InlineMath math="f = (\pi^2 + 1)\sin\pi x" /> とする。<InlineMath math="u = \sin\pi x" /> が、<InlineMath math="H_0^1(0, 1)" /> における弱解であることを確かめよ。（Definition 2.1-1）</p>
                    <ExerciseSolution>
                        <p>弱解の条件は、すべての <InlineMath math="v \in H_0^1(0, 1)" /> について、次が成り立つことである。</p>
                        <BlockMath math="\int_0^1(u'v' + uv)\, dx = \int_0^1fv\, dx" />
                        <p><InlineMath math="u = \sin\pi x \in H_0^1" /> で、<InlineMath math="u' = \pi\cos\pi x" /> は <InlineMath math="C^1" /> 級である。<InlineMath math="v \in H_0^1" /> なので、<InlineMath math="v(0) = v(1) = 0" /> を使って部分積分すると、<InlineMath math="\displaystyle \int_0^1u'v'\, dx = -\int_0^1u''v\, dx = \pi^2\int_0^1\sin\pi x\,v\, dx" /> を得る。したがって、次が成り立つ。</p>
                        <BlockMath math="\int_0^1(u'v' + uv)\, dx = (\pi^2 + 1)\int_0^1\sin\pi x\,v\, dx = \int_0^1fv\, dx" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="f(x) = x" /> として、<InlineMath math="-u'' = f" />、<InlineMath math="u(0) = u(1) = 0" /> の解 <InlineMath math="u" /> を求めよ。さらに、エネルギー <InlineMath math="\displaystyle J[v] = \dfrac{1}{2}\displaystyle \int_0^1v'^2\, dx - \int_0^1fv\, dx" /> の <InlineMath math="H_0^1(0, 1)" /> における最小値を求めよ。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p>2 回積分して境界条件を課すと、<InlineMath math="u = \dfrac{x - x^3}{6}" /> である。</p>
                        <p><InlineMath math="u' = \dfrac{1 - 3x^2}{6}" /> なので、<InlineMath math="\displaystyle \int_0^1u'^2\, dx = \dfrac{1}{36}\int_0^1(1 - 6x^2 + 9x^4)\, dx = \dfrac{1}{36}\Bigl(1 - 2 + \dfrac{9}{5}\Bigr) = \dfrac{1}{45}" /> である。また、<InlineMath math="\displaystyle \int_0^1fu\, dx = \dfrac{1}{6}\int_0^1(x^2 - x^4)\, dx = \dfrac{1}{6}\cdot\dfrac{2}{15} = \dfrac{1}{45}" /> である。</p>
                        <p>したがって、最小値は、<InlineMath math="J[u] = \dfrac{1}{90} - \dfrac{1}{45} = -\dfrac{1}{90}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>単位円板 <InlineMath math="\bar{B} = \{x^2 + y^2 \le 1\}" /> 上で、調和関数 <InlineMath math="u = x^2 - y^2" /> の最大値を求め、最大値をとる点が、境界の上にあることを確かめよ。（Theorem 2.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\bar{B}" /> 上で、<InlineMath math="u = x^2 - y^2 \le x^2 + y^2 \le 1" /> である。等号は、<InlineMath math="y = 0" /> かつ <InlineMath math="x^2 = 1" />、すなわち <InlineMath math="(x, y) = (\pm1, 0)" /> のときに成り立つ。</p>
                        <p>したがって、最大値は <InlineMath math="1" /> で、これを与える点 <InlineMath math="(\pm1, 0)" /> は境界 <InlineMath math="\{x^2 + y^2 = 1\}" /> の上にある。<InlineMath math="B" /> の内部では、<InlineMath math="u \le x^2 + y^2 < 1" /> なので、最大値はとらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="f \in L^2(0, 1)" /> とし、<InlineMath math="u \in H_0^1(0, 1)" /> が、<InlineMath math="-u'' + u = f" /> の弱解であるとする。次の不等式を証明せよ。</p>
                    <BlockMath math="\|u\|_{H^1} \le \|f\|_{L^2}" />
                    <p>ただし、<InlineMath math="\displaystyle \|u\|_{H^1}^2 = \displaystyle \int_0^1(u^2 + u'^2)\, dx" /> とする。（Theorem 2.2-1）</p>
                    <ExerciseSolution>
                        <p>弱解の条件で、<InlineMath math="v = u" /> とおくと、次を得る。</p>
                        <BlockMath math="\begin{aligned}\|u\|_{H^1}^2 &= \int_0^1(u'^2 + u^2)\, dx = \int_0^1fu\, dx \\ &\le \|f\|_{L^2}\|u\|_{L^2} \le \|f\|_{L^2}\|u\|_{H^1}\end{aligned}" />
                        <p><InlineMath math="\|u\|_{H^1} = 0" /> なら自明である。そうでなければ、両辺を <InlineMath math="\|u\|_{H^1}" /> で割って、<InlineMath math="\|u\|_{H^1} \le \|f\|_{L^2}" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>長方形 <InlineMath math="\Omega = (0, 2) \times (0, 1)" /> 上のディリクレ固有値問題 <InlineMath math="-\Delta w = \lambda w" /> について、<InlineMath math="w_{km} = \sin\dfrac{k\pi x}{2}\sin m\pi y" /> が固有関数であることを確かめ、小さいほうから 3 つの固有値 <InlineMath math="\lambda_1 \le \lambda_2 \le \lambda_3" /> を求めよ。（Example 2.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="-\Delta w_{km} = \pi^2\Bigl(\dfrac{k^2}{4} + m^2\Bigr)w_{km}" /> で、<InlineMath math="w_{km}" /> は境界で <InlineMath math="0" /> なので、固有値 <InlineMath math="\lambda_{km} = \pi^2\Bigl(\dfrac{k^2}{4} + m^2\Bigr)" /> の固有関数である。これらは、<InlineMath math="L^2(\Omega)" /> の完全系をなすので、固有値は、これですべてである。</p>
                        <p><InlineMath math="(k, m)" /> に対する <InlineMath math="\lambda_{km}/\pi^2" /> は、<InlineMath math="(1, 1)" /> で <InlineMath math="\dfrac{5}{4}" />、<InlineMath math="(2, 1)" /> で <InlineMath math="2" />、<InlineMath math="(3, 1)" /> で <InlineMath math="\dfrac{13}{4}" />、<InlineMath math="(1, 2)" /> で <InlineMath math="\dfrac{17}{4}" />、<InlineMath math="(4, 1)" /> と <InlineMath math="(2, 2)" /> で <InlineMath math="5" /> である。よって、次のようになる。</p>
                        <BlockMath math="\lambda_1 = \frac{5\pi^2}{4}, \qquad \lambda_2 = 2\pi^2, \qquad \lambda_3 = \frac{13\pi^2}{4}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>正方形 <InlineMath math="\Omega = (0, 1)^2" /> で、<InlineMath math="v(x, y) = x(1 - x)y(1 - y)" /> を試験関数として、第 1 固有値 <InlineMath math="\lambda_1" /> の上からの評価を求めよ。真の値 <InlineMath math="2\pi^2" /> と比べよ。（Theorem 2.5-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a(x) = x(1 - x)" /> とおくと、<InlineMath math="v = a(x)a(y)" /> で、<InlineMath math="v \in H_0^1(\Omega)" /> である。<InlineMath math="\displaystyle \int_0^1a^2\, dx = \dfrac{1}{30}" />、<InlineMath math="\displaystyle \int_0^1a'^2\, dx = \int_0^1(1 - 2x)^2\, dx = \dfrac{1}{3}" /> である。</p>
                        <p>したがって、<InlineMath math="\displaystyle \int_\Omega|\nabla v|^2 = 2\cdot\dfrac{1}{3}\cdot\dfrac{1}{30} = \dfrac{1}{45}" />、<InlineMath math="\displaystyle \int_\Omega v^2 = \dfrac{1}{900}" /> で、次を得る。</p>
                        <BlockMath math="\lambda_1 \le \frac{1/45}{1/900} = 20" />
                        <p>真の値は <InlineMath math="2\pi^2 \approx 19.74" /> なので、誤差は約 <InlineMath math="1.3\%" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>半径 <InlineMath math="R" /> の球 <InlineMath math="B_R \subset \mathbb{R}^n" /> で、<InlineMath math="u \in C^2(B_R) \cap C(\bar{B}_R)" /> が、<InlineMath math="-\Delta u = 1" />（<InlineMath math="B_R" /> 内）、<InlineMath math="u = 0" />（<InlineMath math="\partial B_R" /> 上）をみたすとする。<InlineMath math="u" /> を求め、<InlineMath math="\max u" /> を計算せよ。（Corollary 2.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="w(x) = \dfrac{R^2 - |x|^2}{2n}" /> とおくと、<InlineMath math="-\Delta w = \dfrac{2n}{2n} = 1" /> で、<InlineMath math="\partial B_R" /> 上で <InlineMath math="w = 0" /> である。<InlineMath math="w - u" /> は調和で、境界で <InlineMath math="0" /> なので、Corollary 2.4-1 の一意性により、<InlineMath math="u = w" /> である。</p>
                        <p><InlineMath math="w" /> は <InlineMath math="|x| = 0" /> で最大となるので、<InlineMath math="\max u = \dfrac{R^2}{2n}" /> である。たとえば、<InlineMath math="n = 2" />、<InlineMath math="R = 2" /> では、<InlineMath math="\max u = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="a_{ij} = a_{ji}" />、<InlineMath math="b_i = 0" />、<InlineMath math="c \ge 0" /> とし、<InlineMath math="B[v, v] \ge \theta\|v\|_{H^1}^2" />（<InlineMath math="v \in H_0^1" />）をみたす <InlineMath math="\theta > 0" /> があるとする。<InlineMath math="u \in H_0^1(\Omega)" /> が、<InlineMath math="Lu = f" /> の弱解ならば、<InlineMath math="u" /> は <InlineMath math="J[v] = \dfrac{1}{2}B[v, v] - (f, v)" /> の <InlineMath math="H_0^1(\Omega)" /> における唯一の最小元であることを証明せよ。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v \in H_0^1" /> を任意にとる。<InlineMath math="B" /> は対称な双線形形式なので、次が成り立つ。</p>
                        <BlockMath math="J[u + v] = J[u] + \bigl(B[u, v] - (f, v)\bigr) + \frac{1}{2}B[v, v]" />
                        <p><InlineMath math="u" /> は弱解なので、<InlineMath math="B[u, v] = (f, v)" /> で、第 2 項は <InlineMath math="0" /> である。したがって、<InlineMath math="J[u + v] = J[u] + \dfrac{1}{2}B[v, v] \ge J[u] + \dfrac{\theta}{2}\|v\|_{H^1}^2" /> を得る。</p>
                        <p><InlineMath math="v \ne 0" /> ならば <InlineMath math="J[u + v] > J[u]" /> なので、<InlineMath math="u" /> は唯一の最小元である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="\Omega_1 \subset \Omega_2" /> を有界な開集合とし、<InlineMath math="\lambda_1(\Omega_i)" /> を、<InlineMath math="-\Delta" /> のディリクレ第 1 固有値とする。<InlineMath math="\lambda_1(\Omega_1) \ge \lambda_1(\Omega_2)" /> を証明せよ。（Theorem 2.5-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v \in H_0^1(\Omega_1)" /> を、<InlineMath math="\Omega_2 \setminus \Omega_1" /> で <InlineMath math="0" /> とおいて延長すると、<InlineMath math="v \in H_0^1(\Omega_2)" /> で、<InlineMath math="\nabla v" /> も同様に延長され、積分の値は変わらない。実際、<InlineMath math="v" /> を <InlineMath math="C_c^\infty(\Omega_1)" /> の関数で近似すれば、これは <InlineMath math="C_c^\infty(\Omega_2)" /> の関数でもあり、<InlineMath math="H^1" /> ノルムの収束も変わらない。</p>
                        <p>したがって、<InlineMath math="H_0^1(\Omega_1) \subset H_0^1(\Omega_2)" /> とみなせ、<InlineMath math="v \ne 0" /> ならば、レイリー商は、両方の領域で同じ値である。Theorem 2.5-2 により、次を得る。</p>
                        <BlockMath math="\begin{aligned}\lambda_1(\Omega_2) &= \min_{v \in H_0^1(\Omega_2)\setminus\{0\}}\frac{\|\nabla v\|^2}{\|v\|^2} \\ &\le \min_{v \in H_0^1(\Omega_1)\setminus\{0\}}\frac{\|\nabla v\|^2}{\|v\|^2} = \lambda_1(\Omega_1)\end{aligned}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="f \in L^2(0, 1)" /> とし、<InlineMath math="u \in H_0^1(0, 1)" /> が、<InlineMath math="-u'' = f" /> の弱解であるとする。<InlineMath math="u \in H^2(0, 1)" /> で、<InlineMath math="u'' = -f" /> であることを証明せよ。（Theorem 2.3-1）</p>
                    <ExerciseSolution>
                        <p>弱解の条件は、すべての <InlineMath math="v \in C_c^\infty(0, 1)" /> について、<InlineMath math="\displaystyle \int_0^1u'v'\, dx = \int_0^1fv\, dx" /> である。<InlineMath math="\displaystyle F(x) = \displaystyle \int_0^xf\, dt" /> とおくと、<InlineMath math="F" /> は絶対連続で <InlineMath math="F' = f" /> なので、<InlineMath math="v(0) = v(1) = 0" /> から、<InlineMath math="\displaystyle \int_0^1fv\, dx = -\int_0^1Fv'\, dx" /> である。</p>
                        <p>したがって、<InlineMath math="w = u' + F \in L^2" /> は、すべての <InlineMath math="v \in C_c^\infty(0, 1)" /> について、次をみたす。</p>
                        <BlockMath math="\int_0^1wv'\, dx = 0" />
                        <p>これは、<InlineMath math="w" /> の弱微分が <InlineMath math="0" /> であることを意味する。問題 1.8 により、<InlineMath math="w" /> はほとんどいたるところ定数 <InlineMath math="c" /> である。よって、<InlineMath math="u' = c - F" /> で、<InlineMath math="F \in H^1(0, 1)" /> なので、<InlineMath math="u' \in H^1(0, 1)" /> で、<InlineMath math="(u')' = -F' = -f" /> である。すなわち、<InlineMath math="u \in H^2(0, 1)" /> で、<InlineMath math="u'' = -f" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
