import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_5_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>区間 <InlineMath math="(0, \pi)" /> 上の減衰つき確率波動方程式 <InlineMath math="\partial_t^2u + \gamma\,\partial_tu = \partial_x^2u + \dot W" />（ディリクレ条件、<InlineMath math="W" /> は固有値 <InlineMath math="q_k = k^{-2}" /> の <InlineMath math="Q" />-ウィーナー過程）の定常状態では、<InlineMath math="E\|\partial_tu\|^2 = \dfrac{\mathrm{Tr}\,Q}{2\gamma}" /> が成り立つ。<InlineMath math="\gamma = 0.5" /> と <InlineMath math="\gamma = 1" /> の値を求めよ。（Example 6.1-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \mathrm{Tr}\,Q = \displaystyle\sum_kk^{-2} = \dfrac{\pi^2}{6}" /> である。<InlineMath math="\gamma = 0.5" /> では、<InlineMath math="\dfrac{\pi^2/6}{1} \approx 1.645" />、<InlineMath math="\gamma = 1" /> では、<InlineMath math="\dfrac{\pi^2/6}{2} = \dfrac{\pi^2}{12} \approx 0.8225" /> である。減衰 <InlineMath math="\gamma" /> が大きいほど、定常状態の運動エネルギーは小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>区間 <InlineMath math="(0, \pi)" /> のディリクレ・ラプラシアンを <InlineMath math="L = -\partial_x^2" /> とし、ガウス自由場を <InlineMath math="N(0, L^{-1})" /> で定める。<InlineMath math="\mathrm{Tr}\,L^{-1}" /> の値と、中点 <InlineMath math="x = \pi/2" /> での分散 <InlineMath math="\displaystyle\sum_k\dfrac2\pi\cdot\dfrac{\sin^2(k\pi/2)}{k^2}" /> の値を求めよ。ただし、<InlineMath math="\displaystyle\sum_{k\ \text{奇数}}\dfrac1{k^2} = \dfrac{\pi^2}{8}" /> を用いてよい。（Definition 6.2-2、Example 6.2-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L" /> の固有値は <InlineMath math="k^2" /> なので、<InlineMath math="\displaystyle \mathrm{Tr}\,L^{-1} = \displaystyle\sum_k\dfrac1{k^2} = \dfrac{\pi^2}{6} \approx 1.645" /> である。</p>
                        <p>中点では、奇数の <InlineMath math="k" /> だけが <InlineMath math="\sin^2 = 1" /> を与えるので、分散は <InlineMath math="\dfrac2\pi\cdot\dfrac{\pi^2}{8} = \dfrac\pi4 \approx 0.7854" /> である。これは、ブラウン橋の中点の分散と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>マルコフ半群 <InlineMath math="(P_t)" /> に対する不変測度 <InlineMath math="\mu" /> の定義を述べよ。1 次元のオルンシュタイン＝ウーレンベック過程 <InlineMath math="dX = -3X\,dt + \sqrt2\,dB" /> について、<InlineMath math="N(0, v)" /> が不変測度となる <InlineMath math="v" /> を求めよ。（Definition 6.3-1、Example 6.3-1）</p>
                    <ExerciseSolution>
                        <p>すべての有界な可測関数 <InlineMath math="\varphi" /> とすべての <InlineMath math="t \ge 0" /> について、<InlineMath math="\displaystyle\int P_t\varphi\,d\mu = \int\varphi\,d\mu" /> が成り立つとき、<InlineMath math="\mu" /> を不変測度という。つまり、初期分布を <InlineMath math="\mu" /> にとると、すべての時刻の分布が <InlineMath math="\mu" /> のままである。</p>
                        <p>初期分布 <InlineMath math="N(0, v)" /> から出発すると、時刻 <InlineMath math="t" /> の分散は <InlineMath math="e^{-6t}v + 2\cdot\dfrac{1 - e^{-6t}}{6}" /> である。これが <InlineMath math="v" /> に等しいことから、<InlineMath math="v(1 - e^{-6t}) = \dfrac{1 - e^{-6t}}{3}" /> で、<InlineMath math="v = \dfrac13" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>トーラス <InlineMath math="\mathbb{T}^d" /> 上のガウス自由場 <InlineMath math="\mu = N\bigl(0, (1 - \Delta)^{-1}\bigr)" /> について、ソボレフ空間 <InlineMath math="H^\sigma" /> のノルムの 2 乗の期待値は、<InlineMath math="\displaystyle\sum_{k \in \mathbb{Z}^d}\dfrac{(1 + |k|^2)^\sigma}{1 + |k|^2}" /> に比例する。この和が有限となる <InlineMath math="\sigma" /> の条件を、<InlineMath math="d = 1, 2, 3" /> について求めよ。必要なら、<InlineMath math="\displaystyle\sum_{k \in \mathbb{Z}^d}(1 + |k|^2)^{-s} < \infty" /> と <InlineMath math="s > \dfrac d2" /> が同値であることを用いてよい。（Theorem 6.2-1、Example 6.2-2）</p>
                    <ExerciseSolution>
                        <p>和は <InlineMath math="\displaystyle\sum_{k \in \mathbb{Z}^d}(1 + |k|^2)^{\sigma - 1}" /> で、<InlineMath math="s = 1 - \sigma" /> とおくと、<InlineMath math="s > \dfrac d2" /> すなわち <InlineMath math="\sigma < 1 - \dfrac d2" /> と同値である。</p>
                        <p><InlineMath math="d = 1" /> では <InlineMath math="\sigma < \dfrac12" />、<InlineMath math="d = 2" /> では <InlineMath math="\sigma < 0" />、<InlineMath math="d = 3" /> では <InlineMath math="\sigma < -\dfrac12" /> である。したがって、ガウス自由場は、<InlineMath math="d = 1" /> では連続関数に近い正則性をもつが、<InlineMath math="d = 2" /> では関数ではなく分布（負の正則性）、<InlineMath math="d = 3" /> ではさらに粗くなる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>熱方程式 <InlineMath math="dX = \partial_x^2X\,dt + dW" />（<InlineMath math="q_k = 1" />）の定常分布 <InlineMath math="\mu = N\bigl(0, \mathrm{diag}\bigl(\tfrac{1}{2k^2}\bigr)\bigr)" /> について、<InlineMath math="\displaystyle\int\|x\|_{L^2}^2\,\mu(dx) = \dfrac{\pi^2}{12}" /> である。チェビシェフの不等式により、<InlineMath math="\mu\bigl(\|x\| > R\bigr) \le \dfrac{\pi^2/12}{R^2}" /> である。<InlineMath math="R = 3" /> と <InlineMath math="R = 10" /> の上界の値と、上界が <InlineMath math="0.01" /> 以下となる最小の <InlineMath math="R" /> を求めよ。（Lemma 6.3-1、Example 6.3-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\dfrac{\pi^2}{12} \approx 0.8225" /> である。<InlineMath math="R = 3" /> では <InlineMath math="\dfrac{0.8225}{9} \approx 0.0914" />、<InlineMath math="R = 10" /> では <InlineMath math="\dfrac{0.8225}{100} = 0.0082" /> である。</p>
                        <p><InlineMath math="\dfrac{0.8225}{R^2} \le 0.01" /> は、<InlineMath math="R^2 \ge 82.25" />、すなわち <InlineMath math="R \ge \sqrt{82.25} \approx 9.07" /> と同値である。したがって、最小の <InlineMath math="R" /> は約 <InlineMath math="9.07" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>1 次元のオルンシュタイン＝ウーレンベック過程 <InlineMath math="dX = -X\,dt + dB" /> の遷移確率 <InlineMath math="P_t(x, \cdot) = N(e^{-t}x, V_t)" />、<InlineMath math="V_t = \dfrac{1 - e^{-2t}}{2}" /> について、全変動距離の評価 <InlineMath math="\|P_t(x, \cdot) - P_t(x', \cdot)\|_{TV} \le \dfrac{1}{\sqrt{2\pi}}\cdot\dfrac{e^{-t}}{\sqrt{V_t}}|x - x'|" /> の係数 <InlineMath math="\dfrac{1}{\sqrt{2\pi}}\cdot\dfrac{e^{-t}}{\sqrt{V_t}}" /> を、<InlineMath math="t = 0.5" /> と <InlineMath math="t = 2" /> で計算せよ。（Proposition 6.4-1、Example 6.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t = 0.5" /> では、<InlineMath math="e^{-0.5} \approx 0.6065" />、<InlineMath math="V_{0.5} = \dfrac{1 - e^{-1}}{2} \approx 0.3161" /> で、<InlineMath math="\sqrt{V_{0.5}} \approx 0.5622" /> である。比は <InlineMath math="\dfrac{0.6065}{0.5622} \approx 1.0789" /> で、<InlineMath math="\dfrac{1}{\sqrt{2\pi}}" /> をかけると、約 <InlineMath math="0.4304" /> である。</p>
                        <p><InlineMath math="t = 2" /> では、<InlineMath math="e^{-2} \approx 0.1353" />、<InlineMath math="V_2 = \dfrac{1 - e^{-4}}{2} \approx 0.4908" /> で、<InlineMath math="\sqrt{V_2} \approx 0.7006" /> である。比は <InlineMath math="\dfrac{0.1353}{0.7006} \approx 0.1932" /> で、係数は約 <InlineMath math="0.0771" /> である。</p>
                        <p>時間が経つほど、初期値の違いの影響が小さくなる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>熱方程式 <InlineMath math="dX = \partial_x^2X\,dt + \sqrt2\,dW" /> の不変測度 <InlineMath math="\mu" /> のもとで、関数 <InlineMath math="\varphi(x) = \langle x, e_1 \rangle" />（第 1 座標）と、半群 <InlineMath math="P_t\varphi(x) = E_x\varphi(X(t))" /> について、<InlineMath math="P_t\varphi = e^{-t}\varphi" /> を示せ。このとき、<InlineMath math="\mathrm{Var}_\mu(P_t\varphi)" /> と <InlineMath math="\mathrm{Var}_\mu(\varphi)" /> の比が <InlineMath math="e^{-2t}" /> であることを示し、<InlineMath math="t = 2" /> の値を求めよ。（Theorem 6.5-1、Example 6.5-3）</p>
                    <ExerciseSolution>
                        <p>第 1 座標 <InlineMath math="x_1 = \langle X, e_1 \rangle" /> は、<InlineMath math="dx_1 = -x_1\,dt + \sqrt2\,d\beta_1" /> を満たし、解は <InlineMath math="\displaystyle x_1(t) = e^{-t}x_1(0) + \sqrt2\displaystyle\int_0^te^{-(t-s)}\,d\beta_1(s)" /> である。確率積分の期待値は <InlineMath math="0" /> なので、<InlineMath math="P_t\varphi(x) = E_x[x_1(t)] = e^{-t}x_1 = e^{-t}\varphi(x)" /> である。</p>
                        <p>したがって、<InlineMath math="\mathrm{Var}_\mu(P_t\varphi) = e^{-2t}\mathrm{Var}_\mu(\varphi)" /> で、比は <InlineMath math="e^{-2t}" /> である。<InlineMath math="t = 2" /> では、<InlineMath math="e^{-4} \approx 0.0183" /> である。これは、ギャップ <InlineMath math="\lambda_1 = 1" /> による減衰率 <InlineMath math="e^{-2\lambda_1t}" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>標準正規分布 <InlineMath math="\gamma = N(0, 1)" /> と、エルミート多項式 <InlineMath math="\mathrm{He}_n" />（<InlineMath math="\mathrm{He}_0 = 1" />、<InlineMath math="\mathrm{He}_n' = n\mathrm{He}_{n-1}" />）について、<InlineMath math="\left(\dfrac{\mathrm{He}_n}{\sqrt{n!}}\right)_{n \ge 0}" /> が <InlineMath math="L^2(\gamma)" /> の完全正規直交系であることを用いて、滑らかで微分が <InlineMath math="L^2(\gamma)" /> に属する <InlineMath math="\varphi" /> について、次を証明せよ。</p>
                    <BlockMath math="\mathrm{Var}_\gamma(\varphi) \le \int\varphi'^2\,d\gamma" />
                    <p>（Theorem 6.5-2、Example 6.5-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \varphi = \displaystyle\sum_{n \ge 0}a_n\dfrac{\mathrm{He}_n}{\sqrt{n!}}" />（<InlineMath math="a_n = \displaystyle\int\varphi\dfrac{\mathrm{He}_n}{\sqrt{n!}}\,d\gamma" />）と展開する。<InlineMath math="a_0 = \displaystyle\int\varphi\,d\gamma" /> は平均で、パーセヴァルの等式により、分散は <InlineMath math="\displaystyle \mathrm{Var}_\gamma(\varphi) = \displaystyle\sum_{n \ge 1}a_n^2" /> である。</p>
                        <p>導関数は、<InlineMath math="\displaystyle \varphi' = \displaystyle\sum_{n \ge 1}a_n\dfrac{n\,\mathrm{He}_{n-1}}{\sqrt{n!}} = \sum_{n \ge 1}a_n\sqrt n\,\dfrac{\mathrm{He}_{n-1}}{\sqrt{(n-1)!}}" /> である。<InlineMath math="\left(\dfrac{\mathrm{He}_{n-1}}{\sqrt{(n-1)!}}\right)" /> が正規直交なので、次を得る。</p>
                        <BlockMath math="\int\varphi'^2\,d\gamma = \sum_{n \ge 1}na_n^2 \ge \sum_{n \ge 1}a_n^2 = \mathrm{Var}_\gamma(\varphi)" />
                        <p>等号は、<InlineMath math="a_n = 0" />（<InlineMath math="n \ge 2" />）、すなわち <InlineMath math="\varphi" /> が 1 次式のときに成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>ヒルベルト空間 <InlineMath math="H" /> 上の線形作用素 <InlineMath math="A" /> が、強連続な半群 <InlineMath math="S(t)" /> を生成し、<InlineMath math="Q \in L_1^+(H)" /> で、<InlineMath math="\displaystyle Q_t = \displaystyle\int_0^tS(r)QS(r)^*\,dr" /> がすべての <InlineMath math="t" /> で定まり、<InlineMath math="\displaystyle Q_\infty = \displaystyle\int_0^\infty S(r)QS(r)^*\,dr" /> が収束するとする。オルンシュタイン＝ウーレンベック過程 <InlineMath math="dX = AX\,dt + dW" /> について、<InlineMath math="N(0, Q_\infty)" /> が不変測度であることを証明せよ。ただし、<InlineMath math="P_t" /> の遷移確率が <InlineMath math="N\bigl(S(t)x, Q_t\bigr)" /> であることを用いてよい。（Theorem 6.3-1、Example 6.3-1）</p>
                    <ExerciseSolution>
                        <p>特性関数を考える。<InlineMath math="h \in H" /> と <InlineMath math="\psi_h(x) = e^{i\langle h, x \rangle}" /> について、<InlineMath math="P_t" /> の遷移確率が <InlineMath math="N\bigl(S(t)x, Q_t\bigr)" /> なので、次を得る。</p>
                        <BlockMath math="P_t\psi_h(x) = \exp\Bigl(i\langle S(t)^*h, x \rangle - \frac12\langle Q_th, h \rangle\Bigr)" />
                        <p>これを <InlineMath math="\mu = N(0, Q_\infty)" /> で積分する。<InlineMath math="\displaystyle\int e^{i\langle S(t)^*h, x \rangle}\,\mu(dx) = \exp\bigl(-\tfrac12\langle Q_\infty S(t)^*h, S(t)^*h \rangle\bigr)" /> なので、次を得る。</p>
                        <BlockMath math="\begin{aligned} &\int P_t\psi_h\,d\mu \\ &= \exp\Bigl(-\frac12\bigl\langle\bigl(S(t)Q_\infty S(t)^* + Q_t\bigr)h, h\bigr\rangle\Bigr) \end{aligned}" />
                        <p>変数変換により、<InlineMath math="\displaystyle S(t)Q_\infty S(t)^* = \displaystyle\int_0^\infty S(t + r)QS(t + r)^*\,dr = \int_t^\infty S(r)QS(r)^*\,dr" /> である。したがって、<InlineMath math="S(t)Q_\infty S(t)^* + Q_t = Q_\infty" /> となり、<InlineMath math="\displaystyle\int P_t\psi_h\,d\mu = \exp\bigl(-\tfrac12\langle Q_\infty h, h \rangle\bigr) = \displaystyle\int\psi_h\,d\mu" /> を得る。</p>
                        <p>すべての <InlineMath math="h" /> について <InlineMath math="\psi_h" /> の積分が一致するので、特性関数の一意性により、<InlineMath math="\mu P_t = \mu" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>区間 <InlineMath math="(0, \pi)" /> のディリクレ・ラプラシアン <InlineMath math="A = \partial_x^2" /> と、<InlineMath math="q_k = 1" /> の円柱ウィーナー過程による熱方程式 <InlineMath math="dX = AX\,dt + dW" />、<InlineMath math="X(0) = 0" /> の解について、<InlineMath math="0 < \sigma < \dfrac12" /> のとき <InlineMath math="\displaystyle\sup_{t \ge 0}E\|(-A)^{\sigma/2}X(t)\|^2 < \infty" /> を示し、<InlineMath math="\{x : \|(-A)^{\sigma/2}x\| \le R\}" /> が <InlineMath math="L^2(0, \pi)" /> でコンパクトであることを用いて、<InlineMath math="X(t)" />（<InlineMath math="t \ge 0" />）の分布の族が <InlineMath math="L^2(0, \pi)" /> でタイトであることを証明せよ。ただし、有限次元の部分空間への射影による、コンパクト性の判定（全有界性）を用いてよい。（Lemma 6.3-1、Theorem 6.3-2）</p>
                    <ExerciseSolution>
                        <p>第 <InlineMath math="k" /> モードの分散は <InlineMath math="\dfrac{1 - e^{-2k^2t}}{2k^2} \le \dfrac{1}{2k^2}" /> なので、次を得る。</p>
                        <BlockMath math="\begin{aligned} E\|(-A)^{\sigma/2}X(t)\|^2 &= \sum_kk^{2\sigma}\cdot\frac{1 - e^{-2k^2t}}{2k^2} \\ &\le \frac12\sum_kk^{2\sigma - 2} =: K_\sigma \end{aligned}" />
                        <p><InlineMath math="2\sigma - 2 < -1" />、すなわち <InlineMath math="\sigma < \dfrac12" /> なので、<InlineMath math="K_\sigma < \infty" /> で、<InlineMath math="t" /> によらない。</p>
                        <p><InlineMath math="B_R = \{x : \|(-A)^{\sigma/2}x\| \le R\}" /> がコンパクトであることを示す。<InlineMath math="x \in B_R" /> のとき、<InlineMath math="\displaystyle\sum_kk^{2\sigma}x_k^2 \le R^2" /> なので、第 <InlineMath math="n" /> 項以降の尾は <InlineMath math="\displaystyle\sum_{k > n}x_k^2 \le n^{-2\sigma}R^2" /> である。これは <InlineMath math="x \in B_R" /> によらず <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束する。したがって、<InlineMath math="B_R" /> は、有限次元への射影（有界）と、一様に小さい尾により、全有界で、閉集合でもあるので、コンパクトである。</p>
                        <p>チェビシェフの不等式により、<InlineMath math="P(X(t) \notin B_R) \le \dfrac{K_\sigma}{R^2}" /> である。任意の <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="R = \sqrt{K_\sigma/\varepsilon}" /> とすれば、すべての <InlineMath math="t" /> で <InlineMath math="P(X(t) \in B_R) \ge 1 - \varepsilon" /> である。<InlineMath math="B_R" /> はコンパクトなので、分布の族はタイトである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
