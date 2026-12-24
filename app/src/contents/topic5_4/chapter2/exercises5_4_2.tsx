import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_4_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>平坦なトーラス <InlineMath math="T^2 = \mathbb{R}^2/(2\pi\mathbb{Z})^2" /> のラプラシアンの固有値は、整数の組 <InlineMath math="(m, n)" /> により <InlineMath math="m^2 + n^2" /> と表される。固有値が <InlineMath math="5" /> 以下のものを、重複度とともにすべて挙げ、個数 <InlineMath math="N(5)" /> を求めよ。また、ワイルの法則による近似値 <InlineMath math="\dfrac{\mathrm{Area}}{4\pi}\lambda" />（<InlineMath math="\lambda = 5" />）と比較せよ。（Proposition 2.2-1、Theorem 2.3-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m^2 + n^2 = \lambda" /> となる整数の組の個数が、重複度である。<InlineMath math="\lambda = 0" /> は <InlineMath math="(0, 0)" /> の 1 個、<InlineMath math="\lambda = 1" /> は <InlineMath math="(\pm1, 0)" />、<InlineMath math="(0, \pm1)" /> の 4 個、<InlineMath math="\lambda = 2" /> は <InlineMath math="(\pm1, \pm1)" /> の 4 個、<InlineMath math="\lambda = 4" /> は <InlineMath math="(\pm2, 0)" />、<InlineMath math="(0, \pm2)" /> の 4 個、<InlineMath math="\lambda = 5" /> は <InlineMath math="(\pm2, \pm1)" />、<InlineMath math="(\pm1, \pm2)" /> の 8 個である。<InlineMath math="\lambda = 3" /> は、平方数の和として表せないので、固有値でない。</p>
                        <p>したがって、<InlineMath math="N(5) = 1 + 4 + 4 + 4 + 8 = 21" /> である。面積は <InlineMath math="4\pi^2" /> なので、ワイルの法則による近似値は <InlineMath math="\dfrac{4\pi^2}{4\pi}\cdot5 = 5\pi = 15.71" /> で、実際の値 <InlineMath math="21" /> の方が、やや大きい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>単位球面 <InlineMath math="S^2" /> 上で、関数 <InlineMath math="u = z" />（高さ関数）のレイリー商 <InlineMath math="R(u) = \dfrac{\int|\nabla u|^2}{\int u^2}" /> を求めよ。また、<InlineMath math="u = z + 1" /> のレイリー商を求め、これが <InlineMath math="R(z)" /> より小さい理由を説明せよ。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^2" /> 上で、<InlineMath math="|\nabla z|^2 = 1 - z^2" /> で、面積要素について、<InlineMath math="\displaystyle\int z^2\,dA = \frac{4\pi}{3}" /> である（アルキメデスの定理により、<InlineMath math="z" /> は区間 <InlineMath math="[-1, 1]" /> で一様分布で、面積は <InlineMath math="4\pi" />）。したがって、<InlineMath math="\displaystyle\int|\nabla z|^2 = 4\pi - \frac{4\pi}{3} = \frac{8\pi}{3}" /> で、次を得る。</p>
                        <BlockMath math="R(z) = \frac{8\pi/3}{4\pi/3} = 2" />
                        <p><InlineMath math="u = z + 1" /> では、<InlineMath math="\nabla u = \nabla z" /> で、<InlineMath math="\displaystyle\int u^2 = \int z^2 + 2\int z + 4\pi = \frac{4\pi}{3} + 0 + 4\pi = \frac{16\pi}{3}" /> である。したがって、<InlineMath math="R(z + 1) = \dfrac{8\pi/3}{16\pi/3} = \dfrac12" /> である。</p>
                        <p><InlineMath math="R(z + 1) < R(z) = \lambda_1 = 2" /> となるのは、<InlineMath math="z + 1" /> が、定数関数と直交しない（<InlineMath math="\int(z + 1) = 4\pi \ne 0" />）ため、<InlineMath math="\lambda_1" /> を与えるミニマックス原理の条件（定数と直交する関数だけを考える）を満たさないからである。定数を混ぜると、定数の成分は勾配に寄与せず、商が下がる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>平坦なトーラス <InlineMath math="T = \mathbb{R}^2/(2\pi\mathbb{Z}\times4\pi\mathbb{Z})" />（<InlineMath math="x" /> 方向の周期が <InlineMath math="2\pi" />、<InlineMath math="y" /> 方向の周期が <InlineMath math="4\pi" />）の、最小の正の固有値 <InlineMath math="\lambda_1" /> と、その重複度、および固有関数を求めよ。（Proposition 2.2-1）</p>
                    <ExerciseSolution>
                        <p>固有関数は、整数の組 <InlineMath math="(m, n)" /> により、<InlineMath math="e^{i(mx + ny/2)}" /> と書け、固有値は <InlineMath math="m^2 + \dfrac{n^2}{4}" /> である。<InlineMath math="(m, n) \ne (0, 0)" /> のうち、最小は <InlineMath math="(0, \pm1)" /> の <InlineMath math="\dfrac14" /> で、次は <InlineMath math="(\pm1, 0)" /> と <InlineMath math="(0, \pm2)" /> の <InlineMath math="1" /> である。</p>
                        <p>したがって、<InlineMath math="\lambda_1 = \dfrac14" /> で、重複度は <InlineMath math="2" /> である。固有関数は、<InlineMath math="\cos\dfrac y2" /> と <InlineMath math="\sin\dfrac y2" />（の 1 次結合）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>単位球面 <InlineMath math="S^2" /> の固有値は、<InlineMath math="l(l+1)" />（<InlineMath math="l = 0, 1, 2, \dots" />）で、重複度は <InlineMath math="2l + 1" /> である。固有値を、重複度を込めて小さい順に並べたとき、50 番目の固有値を求めよ。また、ワイルの法則から予想される値と比較せよ。（Proposition 2.2-2、Corollary 2.3-2）</p>
                    <ExerciseSolution>
                        <p>固有値 <InlineMath math="l(l+1)" /> 以下の個数は <InlineMath math="\displaystyle N = \displaystyle\sum_{j=0}^l(2j + 1) = (l+1)^2" /> である。<InlineMath math="l = 6" /> で <InlineMath math="N = 49" />（固有値 <InlineMath math="42" />）、<InlineMath math="l = 7" /> で <InlineMath math="N = 64" />（固有値 <InlineMath math="56" />）なので、50 番目から 64 番目の固有値は <InlineMath math="56" /> で、50 番目の固有値は <InlineMath math="56" /> である。</p>
                        <p>ワイルの法則は、<InlineMath math="N(\lambda) \sim \dfrac{\mathrm{Area}}{4\pi}\lambda = \lambda" /> で、<InlineMath math="k" /> 番目の固有値は <InlineMath math="\lambda_k \approx k" /> と予想される。<InlineMath math="k = 50" /> では、<InlineMath math="50" /> と予想され、実際の値 <InlineMath math="56" /> は近い。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>円周 <InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> の熱トレース <InlineMath math="\displaystyle Z(t) = \displaystyle\sum_{k\in\mathbb{Z}}e^{-tk^2}" /> を、<InlineMath math="t = 0.5" /> で、<InlineMath math="|k|\le5" /> の項から数値的に求め（小数第 5 位まで）、ワイルの法則の主要項 <InlineMath math="\sqrt{\pi/t}" /> と比較せよ。（Theorem 2.3-2、Example 2.3-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e^{-0.5k^2}" /> は、<InlineMath math="k = 1, 2, 3, 4, 5" /> で、順に <InlineMath math="0.606531" />、<InlineMath math="0.135335" />、<InlineMath math="0.011109" />、<InlineMath math="0.000335" />、<InlineMath math="0.000004" /> である。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned}Z(0.5) &\approx 1 + 2(0.606531 + 0.135335 + 0.011109\\ &\qquad + 0.000335 + 0.000004)\\ &= 2.50663\end{aligned}" />
                        <p>一方、<InlineMath math="\sqrt{\pi/0.5} = \sqrt{2\pi} = 2.50663" /> で、小数第 5 位まで一致する。これは、ポアソンの和公式 <InlineMath math="\displaystyle Z(t) = \sqrt{\pi/t}\displaystyle\sum_{m\in\mathbb{Z}}e^{-\pi^2m^2/t}" />（認めてよい）で、<InlineMath math="m\ne0" /> の項が、<InlineMath math="t = 0.5" /> で <InlineMath math="e^{-19.7}\approx3\times10^{-9}" /> と極めて小さいためである。円周では、熱トレースの展開の高次の項がすべて <InlineMath math="0" /> になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>2 つの単位球面を、長さ <InlineMath math="1" /> で半径 <InlineMath math="\varepsilon = 0.1" /> の円筒でつないだ、ダンベル型の曲面を考える（Example 2.4-2 と同じ設定）。球面の部分では <InlineMath math="u = \pm1" /> で、円筒の部分では <InlineMath math="u" /> が <InlineMath math="+1" /> から <InlineMath math="-1" /> まで、軸方向に線形に変化する試験関数 <InlineMath math="u" /> について、レイリー商を近似的に計算し、<InlineMath math="\lambda_1" /> の上からの評価を求めよ。ただし、球面の部分の面積は、それぞれ <InlineMath math="4\pi" /> とみなしてよい。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u" /> の平均は、対称性から <InlineMath math="0" /> で、定数に直交する。円筒の部分では <InlineMath math="|u'| = 2" /> で、円筒の側面積は <InlineMath math="2\pi\varepsilon\cdot1 = 0.6283" /> なので、次を得る。</p>
                        <BlockMath math="\int|\nabla u|^2 = 4\cdot2\pi\varepsilon = 8\pi\varepsilon = 2.513" />
                        <p><InlineMath math="\displaystyle\int u^2" /> は、球面の部分で <InlineMath math="2\cdot4\pi = 25.13" />、円筒の部分で <InlineMath math="\displaystyle2\pi\varepsilon\int_0^1(1 - 2s)^2ds = \frac{2\pi\varepsilon}{3} = 0.209" /> なので、合計 <InlineMath math="25.34" /> である。レイリー商は <InlineMath math="R(u) = \dfrac{2.513}{25.34} = 0.0992" /> で、<InlineMath math="\lambda_1\le0.0992" /> である。これは、<InlineMath math="\varepsilon = 0.1" /> とほぼ等しく、首が細いほど <InlineMath math="\lambda_1" /> が小さくなることを示す。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>半径 <InlineMath math="r" /> の <InlineMath math="n" /> 次元球面 <InlineMath math="S^n(r)" /> について、リッチ曲率が <InlineMath math="\mathrm{Ric}\ge(n-1)k\,g" />（<InlineMath math="k = 1/r^2" />）を満たすことと、最小の正の固有値が <InlineMath math="\lambda_1 = n/r^2" /> であることを使って、リヒネロヴィッツの不等式 <InlineMath math="\lambda_1\ge nk" /> が、等号で成り立つことを確かめよ。<InlineMath math="n = 3" />、<InlineMath math="r = 2" /> では、各値はいくらか。（Theorem 2.4-2、Example 2.4-3）</p>
                    <ExerciseSolution>
                        <p>単位球面の最初の非自明な固有値は <InlineMath math="l(l + n - 1)" />（<InlineMath math="l = 1" />）の <InlineMath math="n" /> で、半径 <InlineMath math="r" /> では、計量が <InlineMath math="r^2" /> 倍になり、固有値が <InlineMath math="r^{-2}" /> 倍になるので、<InlineMath math="\lambda_1 = n/r^2 = nk" /> である。リッチ曲率は、<InlineMath math="\mathrm{Ric} = \dfrac{n-1}{r^2}g = (n-1)k\,g" /> なので、リヒネロヴィッツの不等式の右辺は <InlineMath math="nk" /> で、等号が成り立つ。</p>
                        <p><InlineMath math="n = 3" />、<InlineMath math="r = 2" /> では、<InlineMath math="k = \dfrac14" />、<InlineMath math="\mathrm{Ric} = \dfrac12g" />、<InlineMath math="\lambda_1 = \dfrac34" /> で、評価の右辺も <InlineMath math="nk = \dfrac34" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="2\pi" /> 周期の滑らかな関数 <InlineMath math="u" /> について、不等式 <InlineMath math="\displaystyle\int_0^{2\pi}(u - \bar u)^2dx\le\int_0^{2\pi}(u')^2dx" />（<InlineMath math="\bar u" /> は平均）を、フーリエ級数を使って証明し、等号が成り立つのは <InlineMath math="u = \bar u + a\cos x + b\sin x" /> のときに限ることを示せ。（Theorem 2.1-3、Example 2.1-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle u = \displaystyle\sum_{k\in\mathbb{Z}}c_ke^{ikx}" /> とすると、<InlineMath math="c_0 = \bar u" /> で、パーセバルの等式から、次を得る。</p>
                        <BlockMath math="\begin{aligned}\int_0^{2\pi}(u - \bar u)^2 &= 2\pi\sum_{k\ne0}|c_k|^2\\ \int_0^{2\pi}(u')^2 &= 2\pi\sum_{k\ne0}k^2|c_k|^2\end{aligned}" />
                        <p><InlineMath math="k\ne0" /> では <InlineMath math="k^2\ge1" /> なので、<InlineMath math="\displaystyle\sum_{k\ne0}k^2|c_k|^2\ge\sum_{k\ne0}|c_k|^2" /> で、不等式を得る。</p>
                        <p>等号は、すべての <InlineMath math="k\ne0" /> で <InlineMath math="(k^2 - 1)|c_k|^2 = 0" /> のとき、すなわち、<InlineMath math="|k|\ge2" /> で <InlineMath math="c_k = 0" /> のときに限る。このとき、<InlineMath math="u = c_0 + c_1e^{ix} + c_{-1}e^{-ix}" /> で、<InlineMath math="u" /> が実数値なので <InlineMath math="c_{-1} = \overline{c_1}" /> で、<InlineMath math="u = \bar u + a\cos x + b\sin x" /> の形である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>閉じたリーマン多様体 <InlineMath math="M" />、<InlineMath math="N" /> について、<InlineMath math="(f_i)" />、<InlineMath math="(g_j)" /> を、それぞれのラプラシアン <InlineMath math="-\Delta" /> の固有関数の <InlineMath math="L^2" /> 正規直交基底（固有値 <InlineMath math="\lambda_i" />、<InlineMath math="\mu_j" />）とする。積多様体 <InlineMath math="M\times N" /> の関数 <InlineMath math="F_{ij}(x, y) = f_i(x)g_j(y)" /> が、固有値 <InlineMath math="\lambda_i + \mu_j" /> の固有関数であることを示せ。さらに、<InlineMath math="(F_{ij})" /> が <InlineMath math="L^2(M\times N)" /> の正規直交基底であることを認めて、熱トレースについて <InlineMath math="Z_{M\times N}(t) = Z_M(t)Z_N(t)" /> を示せ。これから、<InlineMath math="T^2 = S^1\times S^1" /> の熱トレースを、円周の熱トレースで書け。（Definition 2.3-1、Example 2.3-4）</p>
                    <ExerciseSolution>
                        <p>積計量では、<InlineMath math="\Delta_{M\times N} = \Delta_M + \Delta_N" /> である。したがって、次を得る。</p>
                        <BlockMath math="-\Delta_{M\times N}F_{ij} = (-\Delta_Mf_i)g_j + f_i(-\Delta_Ng_j) = (\lambda_i + \mu_j)F_{ij}" />
                        <p><InlineMath math="(F_{ij})" /> が基底であることから、<InlineMath math="M\times N" /> の固有値の全体は <InlineMath math="\lambda_i + \mu_j" />（重複度を込めて）で、熱トレースは次のようになる。</p>
                        <BlockMath math="\begin{aligned}Z_{M\times N}(t) &= \sum_{i,j}e^{-t(\lambda_i + \mu_j)}\\ &= \Bigl(\sum_ie^{-t\lambda_i}\Bigr)\Bigl(\sum_je^{-t\mu_j}\Bigr)\\ &= Z_M(t)Z_N(t)\end{aligned}" />
                        <p><InlineMath math="T^2 = S^1\times S^1" /> では、<InlineMath math="\displaystyle Z_{T^2}(t) = Z_{S^1}(t)^2 = \Bigl(\displaystyle\sum_{k\in\mathbb{Z}}e^{-tk^2}\Bigr)^2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>閉じた <InlineMath math="n" /> 次元リーマン多様体 <InlineMath math="(M, g)" /> が、<InlineMath math="\mathrm{Ric}\ge(n-1)k\,g" />（<InlineMath math="k>0" />）を満たすとする。固有関数 <InlineMath math="f" />（<InlineMath math="-\Delta f = \lambda f" />、<InlineMath math="\lambda > 0" />）について、ボホナーの公式 <InlineMath math="\tfrac12\Delta|\nabla f|^2 = |\nabla^2f|^2 + \langle\nabla f, \nabla\Delta f\rangle + \mathrm{Ric}(\nabla f, \nabla f)" /> と、不等式 <InlineMath math="|\nabla^2f|^2\ge\dfrac{(\Delta f)^2}{n}" /> を認めて、<InlineMath math="\lambda\ge nk" /> を証明せよ。（Theorem 2.4-2）</p>
                    <ExerciseSolution>
                        <p>ボホナーの公式を <InlineMath math="M" /> 上で積分する。左辺は、発散の積分なので <InlineMath math="0" /> である。<InlineMath math="\nabla\Delta f = -\lambda\nabla f" /> に注意して、次を得る。</p>
                        <BlockMath math="0 = \int|\nabla^2f|^2 - \lambda\int|\nabla f|^2 + \int\mathrm{Ric}(\nabla f, \nabla f)" />
                        <p>不等式 <InlineMath math="|\nabla^2f|^2\ge\dfrac{(\Delta f)^2}{n} = \dfrac{\lambda^2f^2}{n}" /> と、部分積分による <InlineMath math="\displaystyle\int f^2 = \dfrac1\lambda\int|\nabla f|^2" /> から、<InlineMath math="\displaystyle\int|\nabla^2f|^2\ge\dfrac{\lambda}{n}\int|\nabla f|^2" /> である。また、<InlineMath math="\mathrm{Ric}(\nabla f, \nabla f)\ge(n-1)k|\nabla f|^2" /> なので、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned}0 &\ge\Bigl(\frac\lambda n - \lambda + (n-1)k\Bigr)\int|\nabla f|^2\\ &= (n-1)\Bigl(k - \frac\lambda n\Bigr)\int|\nabla f|^2\end{aligned}" />
                        <p><InlineMath math="f" /> は定数でないので <InlineMath math="\displaystyle\int|\nabla f|^2 > 0" /> で、<InlineMath math="k - \dfrac\lambda n\le0" />、すなわち <InlineMath math="\lambda\ge nk" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
