import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_3_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>可測空間 <InlineMath math="(X, \mathcal{A})" /> について、次に答えよ。</p>
                    <p>(1) 符号付き測度の定義を述べよ。</p>
                    <p>(2) 符号付き測度 <InlineMath math="\nu" /> の正集合と負集合の定義を述べ、ハーン分解定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>(1) 関数 <InlineMath math="\nu : \mathcal{A} \to [-\infty, \infty]" /> で、値 <InlineMath math="\infty" /> と <InlineMath math="-\infty" /> の少なくとも一方をとらず、<InlineMath math="\nu(\emptyset) = 0" /> であり、互いに素な <InlineMath math="E_n" /> について <InlineMath math="\nu(\bigcup E_n) = \sum \nu(E_n)" /> をみたすものである（Definition 7.1-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="P \in \mathcal{A}" /> のすべての可測部分集合 <InlineMath math="E" /> で <InlineMath math="\nu(E) \ge 0" /> となるとき <InlineMath math="P" /> を正集合、<InlineMath math="\nu(E) \le 0" /> となるとき負集合という（Definition 7.1-2）。ハーン分解定理（Theorem 7.1-1）：互いに素な正集合 <InlineMath math="P" /> と負集合 <InlineMath math="N" /> で <InlineMath math="X = P \cup N" /> となるものが存在し、この分解は <InlineMath math="\nu" />-零集合の差を除いて一意である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>測度 <InlineMath math="\mu, \nu" /> について、<InlineMath math="\nu \ll \mu" /> と <InlineMath math="\nu \perp \mu" /> の定義を述べ、ラドン＝ニコディムの定理とルベーグ分解定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nu \ll \mu" />：<InlineMath math="\mu(E) = 0" /> ならば <InlineMath math="\nu(E) = 0" /> となること（Definition 7.3-1）。<InlineMath math="\nu \perp \mu" />：互いに素な <InlineMath math="A, B" /> で <InlineMath math="X = A \cup B" />、<InlineMath math="\mu(B) = 0" />、<InlineMath math="\nu(A) = 0" /> となるものがあること（Definition 7.2-1）。</p>
                        <p className="mt-4">ラドン＝ニコディムの定理（Theorem 7.3-1）：<InlineMath math="\mu, \nu" /> が <InlineMath math="\sigma" />-有限で <InlineMath math="\nu \ll \mu" /> ならば、非負値可測関数 <InlineMath math="f" /> で <InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" /> となるものが <InlineMath math="\mu" />-a.e. で一意に存在する。</p>
                        <p className="mt-4">ルベーグ分解定理（Theorem 7.4-1）：<InlineMath math="\mu, \nu" /> が <InlineMath math="\sigma" />-有限ならば、<InlineMath math="\nu = \nu_{ac} + \nu_s" />、<InlineMath math="\nu_{ac} \ll \mu" />、<InlineMath math="\nu_s \perp \mu" /> となる測度の組がただ一つ存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="\mathbb{R}" /> 上の符号付き測度 <InlineMath math="\nu = \delta_0 - 3\delta_1 + 2\delta_2" /> について、ハーン分解を1つ求め、ジョルダン分解 <InlineMath math="\nu^\pm" />、全変動測度 <InlineMath math="|\nu|" />、全変動 <InlineMath math="\|\nu\|" /> を求めよ。また <InlineMath math="\nu(\mathbb{R})" /> と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E" /> が <InlineMath math="1" /> を含まなければ <InlineMath math="\nu(E) = \delta_0(E) + 2\delta_2(E) \ge 0" />、<InlineMath math="E \subset \{1\}" /> ならば <InlineMath math="\nu(E) \le 0" /> なので、<InlineMath math="P = \mathbb{R} \setminus \{1\}" />、<InlineMath math="N = \{1\}" /> はハーン分解である。よって</p>
                        <BlockMath math="\nu^+ = \delta_0 + 2\delta_2, \quad \nu^- = 3\delta_1, \quad |\nu| = \delta_0 + 3\delta_1 + 2\delta_2" />
                        <p>であり（Theorem 7.2-1、Definition 7.2-2）、<InlineMath math="\|\nu\| = 1 + 3 + 2 = 6" /> である。一方 <InlineMath math="\nu(\mathbb{R}) = 1 - 3 + 2 = 0" /> であり、<InlineMath math="|\nu(\mathbb{R})| = 0 < 6 = \|\nu\|" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="[-2, 2]" /> 上で <InlineMath math="\displaystyle \nu(E) = \int_E (x^2 - 1) \, dx" /> とする。<InlineMath math="\nu" /> のハーン分解を求め、<InlineMath math="\nu^+([-2, 2])" />、<InlineMath math="\nu^-([-2, 2])" />、<InlineMath math="\nu([-2, 2])" />、<InlineMath math="\|\nu\|" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p>被積分関数 <InlineMath math="x^2 - 1" /> は <InlineMath math="|x| \ge 1" /> で非負、<InlineMath math="|x| < 1" /> で負なので、<InlineMath math="P = [-2, -1] \cup [1, 2]" />、<InlineMath math="N = (-1, 1)" /> はハーン分解である（Example 7.1-4）。</p>
                        <BlockMath math="\begin{aligned} \nu^+([-2, 2]) &= 2\int_1^2 (x^2 - 1) \, dx = 2 \cdot \frac{4}{3} = \frac{8}{3}, \\ \nu^-([-2, 2]) &= \int_{-1}^1 (1 - x^2) \, dx = \frac{4}{3} \end{aligned}" />
                        <p>である。よって <InlineMath math="\nu([-2, 2]) = 8/3 - 4/3 = 4/3" /> であり、直接計算 <InlineMath math="\displaystyle \int_{-2}^2 (x^2 - 1) \, dx = 16/3 - 4 = 4/3" /> と一致する。全変動は <InlineMath math="\|\nu\| = 8/3 + 4/3 = 4" /> で、<InlineMath math="\displaystyle \int_{-2}^2 |x^2 - 1| \, dx" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="[0, \infty)" /> 上の確率測度 <InlineMath math="\displaystyle \mu(E) = \int_E e^{-x} \, dx" />、<InlineMath math="\displaystyle \nu(E) = \int_E 2e^{-2x} \, dx" /> を考える。<InlineMath math="d\nu/d\mu" /> と <InlineMath math="d\mu/d\nu" /> を求めよ。また <InlineMath math="d\nu/d\mu" /> を用いて <InlineMath math="\nu([0, 1])" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p>密度は正なので、<InlineMath math="\mu, \nu, \lambda" /> は互いに絶対連続である（零集合が一致する）。連鎖律（Proposition 7.3-2）より <InlineMath math="2e^{-2x} = \frac{d\nu}{d\mu} \cdot e^{-x}" /> なので</p>
                        <BlockMath math="\frac{d\nu}{d\mu} = 2e^{-x}, \quad \frac{d\mu}{d\nu} = \frac{e^{-x}}{2e^{-2x}} = \frac{e^x}{2}" />
                        <p>である（どちらも a.e. で一意）。積は <InlineMath math="1" /> である。また</p>
                        <BlockMath math="\nu([0, 1]) = \int_0^1 2e^{-x} \, d\mu = \int_0^1 2e^{-x} e^{-x} \, dx = 1 - e^{-2}" />
                        <p>であり、<InlineMath math="\displaystyle \int_0^1 2e^{-2x} \, dx = 1 - e^{-2}" /> と一致する（Corollary 3.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="U" /> を <InlineMath math="[0, 1]" /> 上の一様分布に従う確率変数とし、<InlineMath math="Z = \max\{U, 1/2\}" /> の分布 <InlineMath math="\nu" /> を考える。すなわち <InlineMath math="([0, 1], \lambda)" /> 上の写像 <InlineMath math="T(u) = \max\{u, 1/2\}" /> による像測度 <InlineMath math="\nu = T_*\lambda" /> である。<InlineMath math="\nu" /> のルベーグ測度に関するルベーグ分解を求め、<InlineMath math="\nu" /> の原子を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T^{-1}(\{1/2\}) = [0, 1/2]" /> なので <InlineMath math="\nu(\{1/2\}) = 1/2" /> である。<InlineMath math="E \subset (1/2, 1]" /> ならば <InlineMath math="T^{-1}(E) = E" /> なので <InlineMath math="\nu(E) = \lambda(E)" /> である。<InlineMath math="T" /> の値は <InlineMath math="[1/2, 1]" /> に入るので、ボレル集合 <InlineMath math="E" /> について</p>
                        <BlockMath math="\nu(E) = \frac{1}{2}\delta_{1/2}(E) + \lambda(E \cap (1/2, 1])" />
                        <p>である。第1項は <InlineMath math="\lambda" />-零集合 <InlineMath math="\{1/2\}" /> に集中するので <InlineMath math="\lambda" /> と相互特異であり、第2項は密度 <InlineMath math="\mathbf{1}_{(1/2, 1]}" /> をもつので <InlineMath math="\lambda" /> に関して絶対連続である。ルベーグ分解の一意性（Theorem 7.4-1）より</p>
                        <BlockMath math="\nu_s = \frac{1}{2}\delta_{1/2}, \quad \nu_{ac} = \lambda(\,\cdot\, \cap (1/2, 1])" />
                        <p>である。原子は <InlineMath math="1/2" /> のみで、重みは <InlineMath math="1/2" /> である（Definition 7.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="L^3([0, 1])" /> 上の線形汎関数 <InlineMath math="\displaystyle \Phi(f) = \int_0^1 x f(x) \, dx" /> のノルム <InlineMath math="\|\Phi\|" /> を求め、ノルムを達成する <InlineMath math="f" /> を1つ挙げよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p = 3" /> の共役指数は <InlineMath math="q = 3/2" /> であり、<InlineMath math="\Phi = \Phi_g" />、<InlineMath math="g(x) = x" /> である。Proposition 7.5-1 より</p>
                        <BlockMath math="\|\Phi\| = \|g\|_{3/2} = \Bigl(\int_0^1 x^{3/2} \, dx\Bigr)^{2/3} = \Bigl(\frac{2}{5}\Bigr)^{2/3}" />
                        <p>である。証明と同じく <InlineMath math="f = |g|^{q-1}\operatorname{sgn} g = x^{1/2}" /> とすると</p>
                        <BlockMath math="\|f\|_3 = \Bigl(\int_0^1 x^{3/2} \, dx\Bigr)^{1/3} = \Bigl(\frac{2}{5}\Bigr)^{1/3}, \quad \Phi(f) = \frac{2}{5}" />
                        <p>なので、<InlineMath math="\Phi(f)/\|f\|_3 = (2/5)^{2/3} = \|\Phi\|" /> となり、ノルムが達成される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="\nu" /> を符号付き測度、<InlineMath math="\nu = \nu^+ - \nu^-" /> をそのジョルダン分解とする。すべての <InlineMath math="E \in \mathcal{A}" /> について、次を証明せよ。</p>
                    <BlockMath math="\begin{aligned} \nu^+(E) &= \sup\{\nu(F) \mid F \subset E, \ F \in \mathcal{A}\}, \\ \nu^-(E) &= -\inf\{\nu(F) \mid F \subset E, \ F \in \mathcal{A}\} \end{aligned}" />
                    <ExerciseSolution>
                        <p><b>Step 1（上からの評価）</b>：ハーン分解 <InlineMath math="(P, N)" /> をとると、Theorem 7.2-1 の一意性より <InlineMath math="\nu^+(F) = \nu(F \cap P)" />、<InlineMath math="\nu^-(F) = -\nu(F \cap N)" /> である。<InlineMath math="\nu" /> は <InlineMath math="\pm\infty" /> の一方しかとらないので、<InlineMath math="\nu^+" /> と <InlineMath math="\nu^-" /> の少なくとも一方は有限値であり、<InlineMath math="\nu(F) = \nu^+(F) - \nu^-(F)" /> に <InlineMath math="\infty - \infty" /> は現れない。<InlineMath math="F \subset E" /> ならば、<InlineMath math="\nu^-(F) \ge 0" /> と測度の単調性より</p>
                        <BlockMath math="\nu(F) \le \nu^+(F) \le \nu^+(E)" />
                        <p>である（<InlineMath math="\nu^-(F) = \infty" /> のときは <InlineMath math="\nu(F) = -\infty" /> で明らか）。</p>
                        <p className="mt-4"><b>Step 2（上限の達成）</b>：<InlineMath math="F = E \cap P \subset E" /> とすると <InlineMath math="\nu(F) = \nu(E \cap P) = \nu^+(E)" /> である。よって上限は達成され、第1式が成り立つ。</p>
                        <p className="mt-4"><b>Step 3（下限）</b>：同様に <InlineMath math="F \subset E" /> ならば <InlineMath math="\nu(F) \ge -\nu^-(F) \ge -\nu^-(E)" /> であり、<InlineMath math="F = E \cap N" /> で <InlineMath math="\nu(F) = -\nu^-(E)" /> となる。よって第2式が成り立つ。この表示はハーン分解の選び方によらず、<InlineMath math="\nu^\pm" /> が <InlineMath math="\nu" /> だけから定まることも示している。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="\mu, \nu" /> を <InlineMath math="\sigma" />-有限な測度とし、<InlineMath math="\nu \ll \mu" /> かつ <InlineMath math="\mu \ll \nu" /> とする。<InlineMath math="f = d\nu/d\mu" />、<InlineMath math="g = d\mu/d\nu" /> とおくとき、<InlineMath math="f > 0" /> <InlineMath math="\mu" />-a.e. であり、<InlineMath math="g = 1/f" /> <InlineMath math="\mu" />-a.e. であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（<InlineMath math="f > 0" />）</b>：<InlineMath math="Z = \{f = 0\}" /> とおくと</p>
                        <BlockMath math="\nu(Z) = \int_Z f \, d\mu = 0" />
                        <p>である。<InlineMath math="\mu \ll \nu" /> より <InlineMath math="\mu(Z) = 0" /> であり、<InlineMath math="f > 0" /> <InlineMath math="\mu" />-a.e. である。</p>
                        <p className="mt-4"><b>Step 2（連鎖律）</b>：<InlineMath math="\mu \ll \nu \ll \mu" /> なので、連鎖律（Proposition 7.3-2）を <InlineMath math="(\mu, \nu, \mu)" /> の順に適用すると</p>
                        <BlockMath math="\frac{d\mu}{d\mu} = \frac{d\mu}{d\nu} \cdot \frac{d\nu}{d\mu} = g f \quad \mu\text{-a.e.}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 3（<InlineMath math="d\mu/d\mu = 1" />）</b>：<InlineMath math="\displaystyle \mu(E) = \int_E 1 \, d\mu" /> なので、ラドン＝ニコディム微分の一意性（Theorem 7.3-1）より <InlineMath math="d\mu/d\mu = 1" /> <InlineMath math="\mu" />-a.e. である。よって <InlineMath math="gf = 1" /> <InlineMath math="\mu" />-a.e. であり、Step 1 より <InlineMath math="f > 0" /> の点で割って <InlineMath math="g = 1/f" /> <InlineMath math="\mu" />-a.e. を得る。<InlineMath math="\nu \ll \mu" /> なので、これは <InlineMath math="\nu" />-a.e. でも成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="\mu" /> を <InlineMath math="\mathbb{R}" /> のボレル集合上の有限測度で <InlineMath math="\mu \ll \lambda" /> をみたすものとし、<InlineMath math="F(x) = \mu((-\infty, x])" /> とする。次を証明せよ。</p>
                    <p>(1) <InlineMath math="F" /> は連続である。</p>
                    <p>(2) <InlineMath math="F" /> は a.e. で微分可能であり、すべてのボレル集合 <InlineMath math="E" /> について <InlineMath math="\displaystyle \mu(E) = \int_E F' \, d\lambda" /> が成り立つ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（密度）</b>：<InlineMath math="\lambda" /> は <InlineMath math="\sigma" />-有限、<InlineMath math="\mu" /> は有限なので、ラドン＝ニコディムの定理（Theorem 7.3-1）より <InlineMath math="\displaystyle \mu(E) = \int_E f \, d\lambda" /> となる <InlineMath math="f \ge 0" /> がある。<InlineMath math="\displaystyle \int_{\mathbb{R}} f = \mu(\mathbb{R}) < \infty" /> なので <InlineMath math="f \in L^1(\mathbb{R})" /> であり、<InlineMath math="\displaystyle F(x) = \int_{(-\infty, x]} f \, d\lambda" /> である。</p>
                        <p className="mt-4"><b>Step 2（連続性）</b>：<InlineMath math="x < y" /> について <InlineMath math="\displaystyle F(y) - F(x) = \int_{(x, y]} f \, d\lambda" /> である。積分の絶対連続性（Proposition 6.2-2）より、<InlineMath math="y - x" /> が小さければこれはいくらでも小さいので、<InlineMath math="F" /> は（一様）連続である。</p>
                        <p className="mt-4"><b>Step 3（微分）</b>：自然数 <InlineMath math="n" /> について、<InlineMath math="[-n, n]" /> 上で</p>
                        <BlockMath math="F(x) = F(-n) + \int_{-n}^x f \, d\lambda" />
                        <p>なので、微分積分学の第1基本定理（Theorem 6.4-1）より、<InlineMath math="[-n, n]" /> 上 a.e. で <InlineMath math="F' = f" /> である。例外集合の <InlineMath math="n" /> についての和も零集合なので、<InlineMath math="F" /> は <InlineMath math="\mathbb{R}" /> 上 a.e. で微分可能で <InlineMath math="F' = f" /> a.e. である。</p>
                        <p className="mt-4"><b>Step 4（表示）</b>：<InlineMath math="F' = f" /> a.e. なので、ボレル集合 <InlineMath math="E" /> について <InlineMath math="\displaystyle \mu(E) = \int_E f \, d\lambda = \int_E F' \, d\lambda" /> である。すなわち、分布関数の導関数がラドン＝ニコディム微分 <InlineMath math="d\mu/d\lambda" /> を与える。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
