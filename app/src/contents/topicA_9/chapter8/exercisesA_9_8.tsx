import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="8" number={1}>
                    <p>ニュートン法の反復式を述べ、ニュートン方向を求めるときに、逆行列を作らずに行う計算を述べよ。また、変数を可逆な行列 <InlineMath math="A" /> で変換しても、ニュートン法の点列が変わらないという性質の名前を述べよ。（Definition 8.1-1、Proposition 8.1-4）</p>
                    <ExerciseSolution>
                        <p>勾配を <InlineMath math="g(x) = \nabla f(x)" />、ヘッセ行列を <InlineMath math="H(x) = \nabla^2 f(x)" /> とする。ニュートン法の反復式は、次のとおりである。</p>
                        <BlockMath math="x_{k+1} = x_k + d_k, \qquad d_k = -H(x_k)^{-1} g(x_k)" />
                        <p className="mt-2">実際には、逆行列を作らずに、連立 1 次方程式 <InlineMath math="H(x_k) d_k = -g(x_k)" /> を解いて、<InlineMath math="d_k" /> を求める。</p>
                        <p className="mt-2">変数の可逆な 1 次変換 <InlineMath math="x = A y" /> で、ニュートン法の点列が対応して変わらない性質を、アフィン不変性という。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>超線形収束と二次収束の定義を述べ、ニュートン法の局所二次収束の主張（仮定と結論）を述べよ。（Definition 8.2-1、Theorem 8.2-1）</p>
                    <ExerciseSolution>
                        <p>誤差を表す非負の数列 <InlineMath math="e_k" /> が 0 に収束するとする。<InlineMath math="e_{k+1} / e_k \to 0" /> のとき超線形収束、ある定数 <InlineMath math="C" /> について <InlineMath math="e_{k+1} \le C e_k^2" /> のとき二次収束という。</p>
                        <p className="mt-2">局所二次収束の主張は、次のとおりである。<InlineMath math="f" /> は 2 回連続微分可能で、<InlineMath math="g(x^{*}) = 0" />、<InlineMath math="H(x^{*}) \succeq m I" />（<InlineMath math="m > 0" />）、ヘッセ行列は定数 <InlineMath math="M" /> でリプシッツ連続とする。<InlineMath math="\|x_0 - x^{*}\| \le m / (2M)" /> ならば、点列は定義され、次が成り立つ。</p>
                        <BlockMath math="\|x_{k+1} - x^{*}\| \le \frac{M}{m} \|x_k - x^{*}\|^2" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>割線方程式を述べ、BFGS 公式で逆行列の近似 <InlineMath math="H" /> を更新する式を述べよ。ただし、<InlineMath math="s = x_{k+1} - x_k" />、<InlineMath math="y = g(x_{k+1}) - g(x_k)" /> である。（Definition 8.4-1、Definition 8.4-2）</p>
                    <ExerciseSolution>
                        <p>ヘッセ行列の近似 <InlineMath math="B_{k+1}" /> が満たすべき割線方程式は、次のとおりである。</p>
                        <BlockMath math="B_{k+1} s = y" />
                        <p className="mt-2">逆行列の近似 <InlineMath math="H = B^{-1}" /> では、<InlineMath math="H_{k+1} y = s" /> と書ける。</p>
                        <p className="mt-2"><InlineMath math="s^{\top} y > 0" /> のとき、<InlineMath math="\rho = 1 / (y^{\top} s)" /> として、BFGS 公式は、次のとおりである。</p>
                        <BlockMath math="H^{+} = (I - \rho s y^{\top}) H (I - \rho y s^{\top}) + \rho s s^{\top}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="8" number={4}>
                    <p>関数 <InlineMath math="f(x) = x - \ln x" />（<InlineMath math="x > 0" />）にニュートン法を適用する。次の問いに答えよ。（Proposition 8.2-1）</p>
                    <p className="mt-2">(1) 反復式 <InlineMath math="x_{k+1}" /> を <InlineMath math="x_k" /> で表せ。</p>
                    <p className="mt-2">(2) 最小点 <InlineMath math="x^{*} = 1" /> からの誤差 <InlineMath math="e_k = x_k - 1" /> が、<InlineMath math="e_{k+1} = -e_k^2" /> を満たすことを示し、<InlineMath math="x_0 = 1/2" /> から <InlineMath math="x_1, x_2, x_3" /> を求めよ。</p>
                    <p className="mt-2">(3) 誤差の比 <InlineMath math="e_{k+1} / e_k^2" /> の極限は、<InlineMath math="f'''(x^{*}) / (2 f''(x^{*}))" /> で与えられる。この値を求め、(2) の結果と比べよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f'(x) = 1 - 1/x" />、<InlineMath math="f''(x) = 1/x^2" /> なので、次のようになる。</p>
                        <BlockMath math="x_{k+1} = x_k - \frac{f'(x_k)}{f''(x_k)} = x_k - \Bigl( 1 - \frac{1}{x_k} \Bigr) x_k^2 = 2 x_k - x_k^2" />
                        <p className="mt-2">(2) <InlineMath math="x_{k+1} - 1 = -(x_k - 1)^2" /> と変形できるので、<InlineMath math="e_{k+1} = -e_k^2" /> である。<InlineMath math="x_0 = 1/2" /> から、<InlineMath math="e_0 = -1/2" /> で、次のようになる。</p>
                        <BlockMath math="\begin{aligned} e_1 &= -\tfrac{1}{4}, & x_1 &= \tfrac{3}{4} \\ e_2 &= -\tfrac{1}{16}, & x_2 &= \tfrac{15}{16} \\ e_3 &= -\tfrac{1}{256}, & x_3 &= \tfrac{255}{256} \end{aligned}" />
                        <p className="mt-2">誤差が 2 乗で小さくなり、有効数字の桁数が、反復ごとにほぼ 2 倍になる。</p>
                        <p className="mt-2">(3) <InlineMath math="f'''(x) = -2/x^3" /> なので、<InlineMath math="f'''(1) = -2" />、<InlineMath math="f''(1) = 1" /> で、極限は <InlineMath math="f'''(1) / (2 f''(1)) = -1" /> である。(2) では、すべての <InlineMath math="k" /> で <InlineMath math="e_{k+1} / e_k^2 = -1" /> で、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>関数 <InlineMath math="f(x_1, x_2) = \tfrac{1}{4} x_1^4 + \tfrac{1}{2} x_2^2" /> に、初期点 <InlineMath math="(1, 1)" /> からニュートン法を適用し、<InlineMath math="x_1, x_2" /> を求めよ。また、最小点 <InlineMath math="x^{*} = (0, 0)" /> への収束が二次収束にならない理由を、最小点でのヘッセ行列が正定値であるという、局所二次収束の定理の仮定に照らして説明せよ。（Theorem 8.2-1）</p>
                    <ExerciseSolution>
                        <p>勾配とヘッセ行列は、<InlineMath math="g(x) = (x_1^3, \ x_2)" />、<InlineMath math="H(x) = \operatorname{diag}(3 x_1^2, \ 1)" /> である。ニュートン方向は、次のとおりである。</p>
                        <BlockMath math="d = -H^{-1} g = \Bigl( -\frac{x_1}{3}, \ -x_2 \Bigr)" />
                        <p className="mt-2">したがって、<InlineMath math="x_{k+1} = (\tfrac{2}{3} x_{k,1}, \ 0)" /> である。<InlineMath math="x_0 = (1, 1)" /> から、<InlineMath math="x_1 = (2/3, 0)" />、<InlineMath math="x_2 = (4/9, 0)" /> を得る。</p>
                        <p className="mt-2">第 1 成分は、毎回 <InlineMath math="2/3" /> 倍になる線形収束で、二次収束にならない。理由は、最小点でのヘッセ行列 <InlineMath math="H(0, 0) = \operatorname{diag}(0, 1)" /> が特異で、<InlineMath math="H(x^{*}) \succeq m I" />（<InlineMath math="m > 0" />）が成り立たないからである。Theorem 8.2-1 の仮定が崩れている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>関数 <InlineMath math="f(x) = \sqrt{1 + x^2}" /> について、次の問いに答えよ。（Definition 8.3-1）</p>
                    <p className="mt-2">(1) ニュートン法の反復式が <InlineMath math="x_{k+1} = -x_k^3" /> であることを示し、<InlineMath math="x_0 = 2" /> からの点列が発散することを述べよ。</p>
                    <p className="mt-2">(2) <InlineMath math="c = 1/4" />、<InlineMath math="\beta = 1/2" /> の減衰ニュートン法を <InlineMath math="x_0 = 2" /> から適用したとき、最初の反復で採用されるステップ幅 <InlineMath math="t_0" /> と <InlineMath math="x_1" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f'(x) = x / \sqrt{1 + x^2}" />、<InlineMath math="f''(x) = (1 + x^2)^{-3/2}" /> なので、次のようになる。</p>
                        <BlockMath math="x_{k+1} = x_k - \frac{f'(x_k)}{f''(x_k)} = x_k - x_k (1 + x_k^2) = -x_k^3" />
                        <p className="mt-2"><InlineMath math="x_0 = 2" /> から、<InlineMath math="x_1 = -8" />、<InlineMath math="x_2 = 512" /> と、絶対値が急速に大きくなり、発散する。</p>
                        <p className="mt-2">(2) <InlineMath math="x_0 = 2" /> で、<InlineMath math="f(2) = \sqrt{5}" />、<InlineMath math="g = 2/\sqrt{5}" />、ニュートン方向は <InlineMath math="d = -2 (1 + 4) = -10" /> で、<InlineMath math="g d = -20/\sqrt{5} \approx -8.944" /> である。条件は、次のとおりである。</p>
                        <BlockMath math="f(2 + t d) \le f(2) + \frac{1}{4} t \, g d \approx 2.236 - 2.236 \, t" />
                        <p className="mt-2"><InlineMath math="t = 1" /> では、<InlineMath math="f(-8) = \sqrt{65} \approx 8.06" /> で、右辺 <InlineMath math="0" /> より大きく、満たさない。<InlineMath math="t = 1/2" /> では、<InlineMath math="f(-3) = \sqrt{10} \approx 3.16" /> で、右辺 <InlineMath math="1.118" /> より大きく、満たさない。<InlineMath math="t = 1/4" /> では、<InlineMath math="f(-1/2) = \sqrt{5}/2 \approx 1.118" /> で、右辺 <InlineMath math="1.677" /> 以下なので、満たす。</p>
                        <p className="mt-2">したがって、<InlineMath math="t_0 = 1/4" />、<InlineMath math="x_1 = 2 + \tfrac{1}{4} \cdot (-10) = -1/2" /> である。<InlineMath math="|x_1| < 1" /> なので、以後は、ニュートン法がそのまま収束する（<InlineMath math="x_{k+1} = -x_k^3" /> で、<InlineMath math="|x_k|" /> は 0 に近づく）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="H = I" />（2 次の単位行列）、<InlineMath math="s = (1, 2)^{\top}" />、<InlineMath math="y = (2, 1)^{\top}" /> のとき、BFGS 公式による更新 <InlineMath math="H^{+}" /> を求め、割線方程式 <InlineMath math="H^{+} y = s" /> が成り立つことと、<InlineMath math="H^{+}" /> が正定値であることを確かめよ。（Definition 8.4-2、Proposition 8.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y^{\top} s = 2 \cdot 1 + 1 \cdot 2 = 4 > 0" /> である。よって <InlineMath math="\rho = 1/4" /> で、<InlineMath math="s^{\top} y > 0" /> を満たす。</p>
                        <p className="mt-2"><InlineMath math="\rho s y^{\top} = \begin{pmatrix} 1/2 & 1/4 \\ 1 & 1/2 \end{pmatrix}" /> なので、次のようになる。</p>
                        <BlockMath math="P = I - \rho s y^{\top} = \begin{pmatrix} 1/2 & -1/4 \\ -1 & 1/2 \end{pmatrix}" />
                        <p className="mt-2"><InlineMath math="I - \rho y s^{\top} = P^{\top}" /> なので、<InlineMath math="H^{+} = P P^{\top} + \rho s s^{\top}" /> である。</p>
                        <BlockMath math="P P^{\top} = \begin{pmatrix} 5/16 & -5/8 \\ -5/8 & 5/4 \end{pmatrix}, \quad \rho s s^{\top} = \begin{pmatrix} 1/4 & 1/2 \\ 1/2 & 1 \end{pmatrix}" />
                        <p>したがって、次を得る。</p>
                        <BlockMath math="H^{+} = \begin{pmatrix} 9/16 & -1/8 \\ -1/8 & 9/4 \end{pmatrix}" />
                        <p className="mt-2">割線方程式は、次のように確かめられる。</p>
                        <BlockMath math="H^{+} y = \begin{pmatrix} 9/8 - 1/8 \\ -1/4 + 9/4 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix} = s" />
                        <p className="mt-2"><InlineMath math="H^{+}" /> は対称で、(1, 1) 成分 <InlineMath math="9/16 > 0" />、行列式 <InlineMath math="\tfrac{9}{16} \cdot \tfrac{9}{4} - \tfrac{1}{64} = \tfrac{80}{64} > 0" /> なので、正定値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="8" number={8}>
                    <p>2 回連続微分可能な <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> と、可逆な行列 <InlineMath math="A" /> について、<InlineMath math="\tilde{f}(y) = f(A y)" /> とおく。<InlineMath math="f" /> のニュートン法の点列 <InlineMath math="x_k" /> と、<InlineMath math="\tilde{f}" /> の、初期点 <InlineMath math="y_0 = A^{-1} x_0" /> からのニュートン法の点列 <InlineMath math="y_k" /> について、すべての <InlineMath math="k" /> で <InlineMath math="x_k = A y_k" /> であることを証明せよ。（Proposition 8.1-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\tilde{f}" /> の勾配とヘッセ行列を、連鎖律で求める。</p>
                        <BlockMath math="\tilde{g}(y) = A^{\top} g(A y), \qquad \tilde{H}(y) = A^{\top} H(A y) A" />
                        <p className="mt-2"><InlineMath math="x_k = A y_k" /> と仮定して、<InlineMath math="k + 1" /> のときを調べる。<InlineMath math="A" /> と <InlineMath math="H(x_k)" /> が可逆なので、<InlineMath math="\tilde{H}(y_k)" /> も可逆で、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} y_{k+1} &= y_k - \tilde{H}(y_k)^{-1} \tilde{g}(y_k) \\ &= y_k - A^{-1} H(x_k)^{-1} (A^{\top})^{-1} A^{\top} g(x_k) \\ &= y_k - A^{-1} H(x_k)^{-1} g(x_k) \end{aligned}" />
                        <p className="mt-2">両辺に <InlineMath math="A" /> をかけると、次を得る。</p>
                        <BlockMath math="\begin{aligned} A y_{k+1} &= A y_k - H(x_k)^{-1} g(x_k) \\ &= x_k - H(x_k)^{-1} g(x_k) = x_{k+1} \end{aligned}" />
                        <p className="mt-2"><InlineMath math="k = 0" /> では <InlineMath math="x_0 = A y_0" /> なので、帰納法により、すべての <InlineMath math="k" /> で <InlineMath math="x_k = A y_k" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="f" /> は 2 回連続微分可能で、<InlineMath math="g(x^{*}) = 0" />、<InlineMath math="H(x^{*}) \succeq m I" />（<InlineMath math="m > 0" />）で、ヘッセ行列は定数 <InlineMath math="M" /> でリプシッツ連続とする。<InlineMath math="\|x - x^{*}\| \le m / (2M)" /> を満たす点 <InlineMath math="x" /> に、ニュートン法の 1 反復を行って得られる点を <InlineMath math="x^{+}" /> とするとき、次を証明せよ。ただし、ノルムは、ベクトルではユークリッドノルム、行列では作用素ノルムとする。（Theorem 8.2-1）</p>
                    <BlockMath math="\|x^{+} - x^{*}\| \le \frac{M}{m} \|x - x^{*}\|^2" />
                    <ExerciseSolution>
                        <p><InlineMath math="e = x - x^{*}" /> とおく。まず、<InlineMath math="H(x)^{-1}" /> を評価する。リプシッツ連続性から、<InlineMath math="\|H(x) - H(x^{*})\| \le M \|e\| \le m/2" /> なので、対称行列の固有値の評価から、<InlineMath math="H(x) \succeq H(x^{*}) - \tfrac{m}{2} I \succeq \tfrac{m}{2} I" /> である。したがって、<InlineMath math="H(x)" /> は可逆で、<InlineMath math="\|H(x)^{-1}\| \le 2/m" /> である。</p>
                        <p className="mt-2">次に、<InlineMath math="g(x^{*}) = 0" /> を用いて、1 反復後の誤差を書き換える。</p>
                        <BlockMath math="\begin{aligned} x^{+} - x^{*} &= e - H(x)^{-1} g(x) \\ &= H(x)^{-1} \bigl( H(x) e - g(x) + g(x^{*}) \bigr) \end{aligned}" />
                        <p className="mt-2">微分積分学の基本定理から、<InlineMath math="\displaystyle g(x) - g(x^{*}) = \int_0^1 H(x^{*} + t e) \, e \, dt" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="H(x) e - \bigl( g(x) - g(x^{*}) \bigr) = \int_0^1 \bigl( H(x) - H(x^{*} + t e) \bigr) e \, dt" />
                        <p className="mt-2">リプシッツ連続性から、被積分関数のノルムは、<InlineMath math="\|H(x) - H(x^{*} + t e)\| \, \|e\| \le M (1 - t) \|e\|^2" /> 以下である。<InlineMath math="\displaystyle \int_0^1 (1 - t) \, dt = 1/2" /> なので、積分のノルムは <InlineMath math="\tfrac{M}{2} \|e\|^2" /> 以下である。</p>
                        <p className="mt-2">以上を合わせると、<InlineMath math="\|x^{+} - x^{*}\| \le \tfrac{2}{m} \cdot \tfrac{M}{2} \|e\|^2 = \tfrac{M}{m} \|e\|^2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="B" /> は対称な正定値行列、<InlineMath math="H = B^{-1}" />、<InlineMath math="s^{\top} y > 0" /> とし、<InlineMath math="\rho = 1/(y^{\top} s)" /> とする。BFGS 公式の 2 つの更新を、次のようにおく。このとき、<InlineMath math="B^{+} H^{+} = I" /> であることを証明せよ。（Theorem 8.4-1）</p>
                    <BlockMath math="\begin{aligned} B^{+} &= B - \frac{B s s^{\top} B}{s^{\top} B s} + \frac{y y^{\top}}{y^{\top} s} \\ H^{+} &= (I - \rho s y^{\top}) H (I - \rho y s^{\top}) + \rho s s^{\top} \end{aligned}" />
                    <ExerciseSolution>
                        <p><InlineMath math="H^{+} B^{+} = I" /> を示せば、正方行列なので、<InlineMath math="B^{+} H^{+} = I" /> も成り立つ。<InlineMath math="y^{\top} s > 0" /> なので、<InlineMath math="s" /> は部分空間 <InlineMath math="W = \{ z \mid y^{\top} z = 0 \}" /> に属さず、<InlineMath math="\mathbb{R}^n = \operatorname{span}\{s\} \oplus W" /> である。<InlineMath math="s" /> と <InlineMath math="W" /> の各ベクトルで、<InlineMath math="H^{+} B^{+}" /> が恒等写像であることを示す。</p>
                        <p className="mt-2"><b><InlineMath math="s" /> の上で.</b> 次が成り立つ。</p>
                        <BlockMath math="B^{+} s = B s - B s + \frac{y \, (y^{\top} s)}{y^{\top} s} = y" />
                        <p>また、<InlineMath math="\rho \, y^{\top} s = 1" /> なので、<InlineMath math="(I - \rho y s^{\top}) y = y - \rho y \, (s^{\top} y) = 0" /> で、次を得る。</p>
                        <BlockMath math="H^{+} y = (I - \rho s y^{\top}) H \cdot 0 + \rho s \, (s^{\top} y) = s" />
                        <p>したがって、<InlineMath math="H^{+} B^{+} s = H^{+} y = s" /> である。</p>
                        <p className="mt-2"><b><InlineMath math="z \in W" /> の上で.</b> <InlineMath math="y^{\top} z = 0" /> なので、<InlineMath math="B^{+} z = B z - B s \, \dfrac{s^{\top} B z}{s^{\top} B s}" /> である。<InlineMath math="z' = z - s \, \dfrac{s^{\top} B z}{s^{\top} B s}" /> とおくと、<InlineMath math="B^{+} z = B z'" /> で、<InlineMath math="s^{\top} B z' = 0" /> である。このとき、次のようになる。</p>
                        <BlockMath math="\begin{aligned} H^{+} B z' &= (I - \rho s y^{\top}) H (B z' - \rho y \, s^{\top} B z') + \rho s \, s^{\top} B z' \\ &= (I - \rho s y^{\top}) z' \\ &= z' - \rho s \, (y^{\top} z') \end{aligned}" />
                        <p className="mt-2">ここで <InlineMath math="y^{\top} z' = y^{\top} z - (y^{\top} s) \dfrac{s^{\top} B z}{s^{\top} B s} = -(y^{\top} s) \dfrac{s^{\top} B z}{s^{\top} B s}" /> なので、<InlineMath math="\rho \, y^{\top} z' = -\dfrac{s^{\top} B z}{s^{\top} B s}" /> である。</p>
                        <BlockMath math="H^{+} B^{+} z = z' + s \, \frac{s^{\top} B z}{s^{\top} B s} = z" />
                        <p className="mt-2">以上により、<InlineMath math="H^{+} B^{+}" /> は、<InlineMath math="\mathbb{R}^n" /> の基底の上で恒等写像なので、<InlineMath math="H^{+} B^{+} = I" /> である。したがって、<InlineMath math="B^{+} H^{+} = I" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
