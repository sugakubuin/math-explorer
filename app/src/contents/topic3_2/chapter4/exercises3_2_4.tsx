import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_2_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="C" /> を単位円周 <InlineMath math="\gamma(t) = e^{it}" />（<InlineMath math="0 \le t \le 2\pi" />）とするとき、<InlineMath math="\displaystyle \oint_C z\,dz" /> と <InlineMath math="\displaystyle \oint_C \overline{z}\,dz" /> を定義に従って計算せよ。（Definition 4.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma'(t) = ie^{it}" /> である。Definition 4.1-2 より</p>
                        <BlockMath math="\begin{aligned} \oint_C z\,dz &= \int_0^{2\pi} e^{it} \cdot ie^{it}\,dt \\ &= i\int_0^{2\pi} e^{2it}\,dt = i\left[\frac{e^{2it}}{2i}\right]_0^{2\pi} = 0 \end{aligned}" />
                        <p className="mt-2">である。一方 <InlineMath math="\overline{\gamma(t)} = e^{-it}" /> なので</p>
                        <BlockMath math="\oint_C \overline{z}\,dz = \int_0^{2\pi} e^{-it} \cdot ie^{it}\,dt = \int_0^{2\pi} i\,dt = 2\pi i" />
                        <p className="mt-2">である。<InlineMath math="z" /> は原始関数 <InlineMath math="z^2/2" /> をもつので閉曲線上の積分は <InlineMath math="0" /> になるが（Theorem 4.2-1）、<InlineMath math="\overline{z}" /> はそうならない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="\gamma" /> を <InlineMath math="0" /> から <InlineMath math="1 + i" /> へ向かう任意の曲線とするとき、<InlineMath math="\displaystyle \int_\gamma z^2\,dz" /> を求めよ。（Theorem 4.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F(z) = z^3/3" /> は整関数で <InlineMath math="F'(z) = z^2" /> なので、<InlineMath math="z^2" /> の <InlineMath math="\mathbb{C}" /> 上の原始関数である（Definition 4.2-1）。Theorem 4.2-1 より、積分は曲線によらず</p>
                        <BlockMath math="\int_\gamma z^2\,dz = F(1 + i) - F(0) = \frac{(1 + i)^3}{3}" />
                        <p className="mt-2">である。<InlineMath math="(1 + i)^2 = 2i" /> なので <InlineMath math="(1 + i)^3 = 2i(1 + i) = -2 + 2i" /> であり、値は <InlineMath math="(-2 + 2i)/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>閉曲線 <InlineMath math="\gamma" /> と <InlineMath math="a \notin \gamma^*" /> に対する回転数 <InlineMath math="n(\gamma, a)" /> の定義を述べよ。また <InlineMath math="\gamma(t) = 2e^{2it}" />（<InlineMath math="0 \le t \le 2\pi" />）について、<InlineMath math="n(\gamma, 0)" /> と <InlineMath math="n(\gamma, 3)" /> を求めよ。（Definition 4.4-2）</p>
                    <ExerciseSolution>
                        <p>回転数は</p>
                        <BlockMath math="n(\gamma, a) = \frac{1}{2\pi i}\oint_\gamma \frac{dz}{z - a}" />
                        <p className="mt-2">で定義される（Definition 4.4-2）。</p>
                        <p className="mt-2"><InlineMath math="\gamma'(t) = 4ie^{2it}" /> なので</p>
                        <BlockMath math="\begin{aligned} n(\gamma, 0) &= \frac{1}{2\pi i}\int_0^{2\pi} \frac{4ie^{2it}}{2e^{2it}}\,dt \\ &= \frac{1}{2\pi i}\int_0^{2\pi} 2i\,dt = 2 \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="\gamma" /> は円周 <InlineMath math="|z| = 2" /> を2周する。</p>
                        <p className="mt-2"><InlineMath math="1/(z - 3)" /> は開円板 <InlineMath math="D(0, 3)" /> 上で正則で、<InlineMath math="\gamma^* \subset D(0, 3)" /> である。<InlineMath math="D(0, 3)" /> は凸なので星形領域であり、Theorem 4.3-1 より <InlineMath math="\displaystyle \oint_\gamma dz/(z - 3) = 0" />、すなわち <InlineMath math="n(\gamma, 3) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="R > 1" /> とし、<InlineMath math="C_R" /> を正の向きの円周 <InlineMath math="|z| = R" /> とする。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \left|\oint_{C_R} \frac{dz}{z^2 + 1}\right| \le \frac{2\pi R}{R^2 - 1}" /> を示せ。（Proposition 4.1-2）</p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \oint_{C_R} \frac{dz}{z^2 + 1} = 0" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|z| = R" /> なら、Proposition 1.2-1 (5) より <InlineMath math="|z^2 + 1| \ge |z|^2 - 1 = R^2 - 1 > 0" /> なので、<InlineMath math="|1/(z^2 + 1)| \le 1/(R^2 - 1)" /> である。<InlineMath math="C_R" /> の長さは <InlineMath math="2\pi R" /> なので、ML 不等式（Proposition 4.1-2）より主張を得る。</p>
                        <p className="mt-4">(2) 部分分数分解</p>
                        <BlockMath math="\frac{1}{z^2 + 1} = \frac{1}{2i}\left(\frac{1}{z - i} - \frac{1}{z + i}\right)" />
                        <p className="mt-2">を用いる。<InlineMath math="|\pm i| = 1 < R" /> なので、Proposition 4.4-2 (1) より <InlineMath math="n(C_R, i) = n(C_R, -i) = 1" /> である。よって</p>
                        <BlockMath math="\begin{aligned} \oint_{C_R} \frac{dz}{z^2 + 1} &= \frac{1}{2i}\bigl(2\pi i\, n(C_R, i) - 2\pi i\, n(C_R, -i)\bigr) \\ &= 0 \end{aligned}" />
                        <p className="mt-2">である。(1) の評価は <InlineMath math="R \to \infty" /> で <InlineMath math="0" /> に近づき、この結果と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="f(z) = |z|^2" /> について、<InlineMath math="-1" /> から <InlineMath math="1" /> への2つの曲線、線分 <InlineMath math="\gamma_1(t) = t" />（<InlineMath math="-1 \le t \le 1" />）と上半円 <InlineMath math="\gamma_2(t) = e^{i(\pi - t)}" />（<InlineMath math="0 \le t \le \pi" />）に沿った積分を計算せよ。また、<InlineMath math="f" /> は <InlineMath math="\mathbb{C}" /> のどの領域 <InlineMath math="U \supset \gamma_1^* \cup \gamma_2^*" /> 上でも原始関数をもたないことを示せ。（Theorem 4.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma_1" /> 上では <InlineMath math="f(\gamma_1(t)) = t^2" />、<InlineMath math="\gamma_1'(t) = 1" /> なので</p>
                        <BlockMath math="\int_{\gamma_1} f\,dz = \int_{-1}^{1} t^2\,dt = \frac{2}{3}" />
                        <p className="mt-2">である。<InlineMath math="\gamma_2" /> 上では <InlineMath math="|\gamma_2(t)| = 1" /> なので <InlineMath math="f = 1" /> であり、定数 <InlineMath math="1" /> は原始関数 <InlineMath math="z" /> をもつので、Theorem 4.2-1 より</p>
                        <BlockMath math="\int_{\gamma_2} f\,dz = \int_{\gamma_2} 1\,dz = 1 - (-1) = 2" />
                        <p className="mt-2">である（<InlineMath math="\gamma_2" /> は <InlineMath math="-1" /> から <InlineMath math="1" /> へ向かう）。</p>
                        <p className="mt-2"><InlineMath math="f" /> が領域 <InlineMath math="U" /> 上で原始関数をもてば、Theorem 4.2-2 より <InlineMath math="U" /> 内の曲線に沿った積分は始点と終点だけで決まる。始点と終点が同じ <InlineMath math="\gamma_1" />、<InlineMath math="\gamma_2" /> で値が <InlineMath math="2/3 \neq 2" /> なので、<InlineMath math="f" /> は <InlineMath math="U" /> 上で原始関数をもたない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="C" /> を正の向きの単位円周とするとき、次の積分を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \oint_C \frac{e^z}{z - 2}\,dz" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \oint_C \frac{dz}{z^2}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \oint_C \overline{z}^{\,2}\,dz" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="e^z/(z - 2)" /> は開円板 <InlineMath math="D(0, 2)" /> 上で正則で、<InlineMath math="C \subset D(0, 2)" /> である。<InlineMath math="D(0, 2)" /> は凸なので、Theorem 4.3-1 より積分は <InlineMath math="0" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="1/z^2" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で原始関数 <InlineMath math="-1/z" /> をもつので、Theorem 4.2-1 より閉曲線上の積分は <InlineMath math="0" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="C" /> 上では <InlineMath math="|z| = 1" /> より <InlineMath math="\overline{z} = 1/z" /> なので、<InlineMath math="\overline{z}^{\,2} = 1/z^2" /> であり、(2) より積分は <InlineMath math="0" /> である。なお <InlineMath math="C" /> 上で <InlineMath math="\overline{z} = 1/z" /> なので <InlineMath math="\displaystyle \oint_C \overline{z}\,dz = \oint_C dz/z = 2\pi i" /> であり、こちらは <InlineMath math="0" /> でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="Q" /> を正方形 <InlineMath math="\{|\mathrm{Re}\, z| \le 1,\ |\mathrm{Im}\, z| \le 1\}" /> の周を、<InlineMath math="1 - i \to 1 + i \to -1 + i \to -1 - i \to 1 - i" /> の順に一周する閉曲線とする。<InlineMath math="\displaystyle \oint_Q dz/z = 2\pi i" /> を示し、<InlineMath math="n(Q, 0)" /> を求めよ。（Theorem 3.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Q" /> の4辺を順に <InlineMath math="\sigma_1, \sigma_2, \sigma_3, \sigma_4" /> とする。<InlineMath math="\sigma_1" /> は <InlineMath math="1 - i" /> から <InlineMath math="1 + i" /> への線分である。<InlineMath math="\sigma_{k+1}" /> は <InlineMath math="\sigma_k" /> を原点のまわりに <InlineMath math="\pi/2" /> 回転したもので、<InlineMath math="\sigma_{k+1}(t) = i\sigma_k(t)" /> とパラメータ表示できる。このとき</p>
                        <BlockMath math="\int_{\sigma_{k+1}} \frac{dz}{z} = \int \frac{i\sigma_k'(t)}{i\sigma_k(t)}\,dt = \int_{\sigma_k} \frac{dz}{z}" />
                        <p className="mt-2">なので、4辺の積分はすべて等しい（Proposition 4.1-1 (4)）。</p>
                        <p className="mt-2"><InlineMath math="\sigma_1" /> は右半平面 <InlineMath math="\{\mathrm{Re}\, z > 0\} \subset \mathbb{C} \setminus (-\infty, 0]" /> に含まれ、そこで <InlineMath math="\mathrm{Log}\, z" /> は <InlineMath math="1/z" /> の原始関数である（Theorem 3.3-1）。Theorem 4.2-1 より</p>
                        <BlockMath math="\begin{aligned} \int_{\sigma_1} \frac{dz}{z} &= \mathrm{Log}(1 + i) - \mathrm{Log}(1 - i) \\ &= \left(\tfrac{1}{2}\log 2 + \tfrac{\pi}{4}i\right) - \left(\tfrac{1}{2}\log 2 - \tfrac{\pi}{4}i\right) \\ &= \frac{\pi}{2}i \end{aligned}" />
                        <p className="mt-2">である。よって <InlineMath math="\displaystyle \oint_Q dz/z = 4 \cdot (\pi/2)i = 2\pi i" /> であり、<InlineMath math="n(Q, 0) = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上の正則関数とし、<InlineMath math="r > 0" /> に対して <InlineMath math="C_r" /> を正の向きの円周 <InlineMath math="|z| = r" /> とする。<InlineMath math="\displaystyle I(r) = \oint_{C_r} f(z)\,dz" /> は <InlineMath math="r" /> によらないことを示せ。（Theorem 4.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < r_1 < r_2" /> とし、<InlineMath math="C_{r_k}" /> を <InlineMath math="\gamma_k(t) = r_k e^{2\pi it}" />（<InlineMath math="0 \le t \le 1" />）とパラメータ表示する（Proposition 4.1-1 (1) よりパラメータの取り替えで積分は変わらない）。</p>
                        <BlockMath math="H(t, s) = \bigl((1 - s)r_1 + sr_2\bigr)e^{2\pi it} \qquad (t, s \in [0, 1])" />
                        <p className="mt-2">とおく。<InlineMath math="H" /> は連続で、<InlineMath math="|H(t, s)| = (1 - s)r_1 + sr_2 \ge r_1 > 0" /> なので値は <InlineMath math="\mathbb{C} \setminus \{0\}" /> に属する。<InlineMath math="H(t, 0) = \gamma_1(t)" />、<InlineMath math="H(t, 1) = \gamma_2(t)" />、<InlineMath math="H(0, s) = H(1, s)" /> なので、<InlineMath math="H" /> は <InlineMath math="\gamma_1" /> と <InlineMath math="\gamma_2" /> の <InlineMath math="\mathbb{C} \setminus \{0\}" /> 内での閉曲線としてのホモトピーである（Definition 4.3-2）。</p>
                        <p className="mt-2"><InlineMath math="f" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で正則なので、経路変形原理（Theorem 4.4-1）より <InlineMath math="\displaystyle \oint_{\gamma_1} f\,dz = \oint_{\gamma_2} f\,dz" />、すなわち <InlineMath math="I(r_1) = I(r_2)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="\Omega = \mathbb{C} \setminus (-\infty, 0]" /> とし、<InlineMath math="z \in \Omega" /> に対して <InlineMath math="\displaystyle F(z) = \int_{[1, z]} \frac{d\zeta}{\zeta}" /> とおく。<InlineMath math="\Omega" /> が <InlineMath math="1" /> に関して星形であることを示し、<InlineMath math="F = \mathrm{Log}" /> が <InlineMath math="\Omega" /> 上で成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z \in \Omega" /> とし、線分 <InlineMath math="[1, z]" /> 上の点 <InlineMath math="\zeta_t = (1 - t) + tz" />（<InlineMath math="0 \le t \le 1" />）を考える。<InlineMath math="\mathrm{Im}\, z \neq 0" /> なら、<InlineMath math="t > 0" /> で <InlineMath math="\mathrm{Im}\,\zeta_t = t\,\mathrm{Im}\, z \neq 0" /> なので <InlineMath math="\zeta_t \in \Omega" /> であり、<InlineMath math="\zeta_0 = 1 \in \Omega" /> である。<InlineMath math="\mathrm{Im}\, z = 0" /> なら <InlineMath math="z > 0" /> であり、<InlineMath math="\zeta_t = (1 - t) + tz > 0" /> なので <InlineMath math="\zeta_t \in \Omega" /> である。よって <InlineMath math="[1, z] \subset \Omega" /> であり、<InlineMath math="\Omega" /> は <InlineMath math="1" /> に関して星形である（Definition 4.3-1）。</p>
                        <p className="mt-2"><InlineMath math="1/\zeta" /> は <InlineMath math="\Omega" /> 上で正則なので、Theorem 4.3-1 より <InlineMath math="F" /> は <InlineMath math="1/z" /> の <InlineMath math="\Omega" /> 上の原始関数であり、<InlineMath math="F'(z) = 1/z" /> である。一方 Theorem 3.3-1 より <InlineMath math="(\mathrm{Log}\, z)' = 1/z" /> である。<InlineMath math="G = F - \mathrm{Log}" /> は領域 <InlineMath math="\Omega" /> 上で <InlineMath math="G' = 0" /> を満たすので、Proposition 2.4-1 (1) より定数である。<InlineMath math="F(1) = 0" />（長さ <InlineMath math="0" /> の線分上の積分）、<InlineMath math="\mathrm{Log}\, 1 = 0" /> なので <InlineMath math="G = 0" />、すなわち <InlineMath math="F = \mathrm{Log}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="\gamma" /> を閉曲線とする。ある <InlineMath math="M > 0" /> があって、<InlineMath math="|a| > M" /> を満たすすべての <InlineMath math="a" /> について <InlineMath math="n(\gamma, a) = 0" /> となることを示せ。（Proposition 4.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma : [\alpha, \beta] \to \mathbb{C}" /> は連続なので、<InlineMath math="t \mapsto |\gamma(t)|" /> は有界閉区間上の連続関数であり最大値をもつ（Theorem 1.4-1 (3)）。それを <InlineMath math="M_0" /> とすると <InlineMath math="\gamma^* \subset \overline{D}(0, M_0)" /> である。<InlineMath math="L = L(\gamma)" /> を <InlineMath math="\gamma" /> の長さとし、<InlineMath math="M = M_0 + L/(2\pi) + 1" /> とおく。</p>
                        <p className="mt-2"><InlineMath math="|a| > M" /> とする。<InlineMath math="z \in \gamma^*" /> なら <InlineMath math="|z - a| \ge |a| - |z| \ge |a| - M_0 > 0" /> なので <InlineMath math="a \notin \gamma^*" /> であり、<InlineMath math="|1/(z - a)| \le 1/(|a| - M_0)" /> である。ML 不等式（Proposition 4.1-2）より</p>
                        <BlockMath math="\begin{aligned} |n(\gamma, a)| &= \frac{1}{2\pi}\left|\oint_\gamma \frac{dz}{z - a}\right| \\ &\le \frac{L}{2\pi(|a| - M_0)} \\ &< \frac{L}{2\pi(L/(2\pi) + 1)} < 1 \end{aligned}" />
                        <p className="mt-2">である。Proposition 4.4-1 より <InlineMath math="n(\gamma, a)" /> は整数なので、<InlineMath math="n(\gamma, a) = 0" /> である（§4.4 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
