import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_4_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p>数列 <InlineMath math="x" /> の <InlineMath math="z" /> 変換を <InlineMath math="\displaystyle X(z) = \sum_{n\in\mathbb{Z}}x_nz^{-n}" /> とし、<InlineMath math="u_n" /> を単位ステップ（<InlineMath math="n \ge 0" /> で 1、<InlineMath math="n < 0" /> で 0）とする。次の列の <InlineMath math="z" /> 変換と収束域を求めよ。</p>
                    <p className="mt-4">(1) <InlineMath math="x_n = 3^nu_n" /></p>
                    <p className="mt-4">(2) <InlineMath math="x_n = u_n - u_{n-4}" /></p>
                    <p className="mt-4">(3) <InlineMath math="x_n = 2^nu_{-n}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|z| > 3" /> で等比級数 <InlineMath math="\displaystyle \sum_{n\ge 0}(3/z)^n" /> が収束し、<InlineMath math="X(z) = \frac{z}{z - 3}" /> である。収束域は <InlineMath math="|z| > 3" /> である（Example 7.1-4）。</p>
                        <p className="mt-4">(2) <InlineMath math="x_n" /> は <InlineMath math="n = 0, 1, 2, 3" /> で 1、それ以外で 0 なので</p>
                        <BlockMath math="X(z) = 1 + z^{-1} + z^{-2} + z^{-3}" />
                        <p>であり、収束域は <InlineMath math="z \neq 0" /> 全体である。<InlineMath math="z \neq 1" /> では <InlineMath math="X(z) = \frac{1 - z^{-4}}{1 - z^{-1}}" /> とも書ける。</p>
                        <p className="mt-4">(3) <InlineMath math="x_n" /> は <InlineMath math="n \le 0" /> で <InlineMath math="2^n" /> である。<InlineMath math="m = -n" /> とおくと</p>
                        <BlockMath math="X(z) = \sum_{m=0}^{\infty}\Big(\frac{z}{2}\Big)^m = \frac{2}{2 - z}" />
                        <p>であり、収束域は <InlineMath math="|z| < 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="u_n" /> を単位ステップとし、<InlineMath math="\mathcal{Z}[u](z) = \frac{z}{z - 1}" />（<InlineMath math="|z| > 1" />）を用いてよい。次の列の <InlineMath math="z" /> 変換を、シフト、スケーリング、<InlineMath math="n" /> 倍の公式を使って求めよ。</p>
                    <p className="mt-4">(1) <InlineMath math="x_n = u_{n-3}" /></p>
                    <p className="mt-4">(2) <InlineMath math="x_n = (-1)^nu_n" /></p>
                    <p className="mt-4">(3) <InlineMath math="x_n = n2^nu_n" /></p>
                    <ExerciseSolution>
                        <p>(1) シフト則より <InlineMath math="z^{-3}\cdot\frac{z}{z - 1} = \frac{1}{z^2(z - 1)}" />（<InlineMath math="|z| > 1" />）である（Proposition 7.2-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="a^nx_n" /> の変換は <InlineMath math="X(z/a)" /> なので、<InlineMath math="a = -1" /> として <InlineMath math="\frac{-z}{-z - 1} = \frac{z}{z + 1}" />（<InlineMath math="|z| > 1" />）である。</p>
                        <p className="mt-4">(3) <InlineMath math="2^nu_n" /> の変換は <InlineMath math="\frac{z}{z - 2}" /> であり、<InlineMath math="nx_n" /> の変換は <InlineMath math="-zX'(z)" /> なので</p>
                        <BlockMath math="-z\frac{d}{dz}\frac{z}{z - 2} = \frac{2z}{(z - 2)^2} \quad (|z| > 2)" />
                        <p>である（Example 7.2-1 と同じ形）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>収束域を <InlineMath math="|z| > 1" /> とする <InlineMath math="X(z) = \frac{z}{(z - 1)(z - 0.5)}" /> の逆 <InlineMath math="z" /> 変換を、<InlineMath math="X(z)/z" /> の部分分数分解によって求めよ。また、<InlineMath math="x_0" /> と <InlineMath math="x_1" /> を <InlineMath math="X" /> の <InlineMath math="z^{-1}" /> についての展開から直接求め、結果と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\frac{X(z)}{z} = \frac{1}{(z - 1)(z - 0.5)} = \frac{2}{z - 1} - \frac{2}{z - 0.5}" /> なので</p>
                        <BlockMath math="X(z) = \frac{2z}{z - 1} - \frac{2z}{z - 0.5}" />
                        <p>である。<InlineMath math="|z| > 1" /> は両方の項の収束域に含まれるので、Proposition 7.3-1 より</p>
                        <BlockMath math="x_n = (2 - 2\cdot 0.5^n)u_n" />
                        <p>である。一方 <InlineMath math="X(z) = \frac{z^{-1}}{1 - 1.5z^{-1} + 0.5z^{-2}} = z^{-1} + 1.5z^{-2} + \cdots" /> なので <InlineMath math="x_0 = 0" />、<InlineMath math="x_1 = 1" /> であり、公式の値 <InlineMath math="2 - 2 = 0" />、<InlineMath math="2 - 1 = 1" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="X(z) = \frac{z}{(z - 1)(z - 0.5)}" /> の逆 <InlineMath math="z" /> 変換を、次の収束域についてそれぞれ求めよ。</p>
                    <p className="mt-4">(1) <InlineMath math="0.5 < |z| < 1" /></p>
                    <p className="mt-4">(2) <InlineMath math="0 < |z| < 0.5" /></p>
                    <p className="mt-4">ただし、<InlineMath math="z/(z - a)" /> の逆変換は、収束域 <InlineMath math="|z| > |a|" /> では <InlineMath math="a^nu_n" />、<InlineMath math="|z| < |a|" /> では <InlineMath math="-a^nu_{-n-1}" /> であることを用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X(z) = \frac{2z}{z - 1} - \frac{2z}{z - 0.5}" /> である（問題 7.3）。</p>
                        <p className="mt-4">(1) 第1項は <InlineMath math="|z| < 1" /> の側なので <InlineMath math="-2u_{-n-1}" />、第2項は <InlineMath math="|z| > 0.5" /> の側なので <InlineMath math="-2\cdot 0.5^nu_n" /> になる。よって</p>
                        <BlockMath math="x_n = \begin{cases} -2\cdot 0.5^n & (n \ge 0) \\ -2 & (n \le -1) \end{cases}" />
                        <p>である。</p>
                        <p className="mt-4">(2) 両方の項が内側の展開になり、<InlineMath math="x_n = (-2 + 2\cdot 0.5^n)u_{-n-1}" />、すなわち <InlineMath math="n \le -1" /> で <InlineMath math="x_n = 2^{1-n} - 2" />、<InlineMath math="n \ge 0" /> で 0 である。</p>
                        <p className="mt-4">検算として、<InlineMath math="z" /> の小さいところで <InlineMath math="X(z) = \frac{2z}{1 - 3z + 2z^2} = 2z + 6z^2 + \cdots" /> であり、<InlineMath math="x_{-1} = 2" />、<InlineMath math="x_{-2} = 6" /> は公式の値 <InlineMath math="2^2 - 2" />、<InlineMath math="2^3 - 2" /> と一致する（Example 7.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="a \neq 0" /> とし、収束域を <InlineMath math="|z| > |a|" /> とする <InlineMath math="X(z) = \frac{z}{(z - a)^2}" /> の逆 <InlineMath math="z" /> 変換を、積分公式</p>
                    <BlockMath math="x_n = \frac{1}{2\pi i}\oint_{|z|=r}X(z)z^{n-1}\,dz \quad (r > |a|)" />
                    <p>と留数定理によって求めよ。</p>
                    <ExerciseSolution>
                        <p>被積分関数は <InlineMath math="\frac{z^n}{(z - a)^2}" /> である（Theorem 7.3-1）。</p>
                        <p className="mt-4"><InlineMath math="n \ge 0" /> のとき、円の内部の極は2位の極 <InlineMath math="a" /> だけであり、留数は <InlineMath math="\frac{d}{dz}z^n\big|_{z=a} = na^{n-1}" /> である。よって <InlineMath math="x_n = na^{n-1}" />（<InlineMath math="x_0 = 0" />）である。</p>
                        <p className="mt-4"><InlineMath math="n \le -1" /> のとき、被積分関数は <InlineMath math="|z| \ge r" /> で正則で、<InlineMath math="|z|^{n-2} \le |z|^{-3}" /> 程度で減衰する。<InlineMath math="R > r" /> の円との間には極がないので、積分は半径 <InlineMath math="R" /> の円での積分に等しく、<InlineMath math="R \to \infty" /> で <InlineMath math="2\pi R\cdot O(R^{-3}) \to 0" /> となる。よって <InlineMath math="x_n = 0" /> である。</p>
                        <p className="mt-4">以上より <InlineMath math="x_n = na^{n-1}u_n" /> である。これは <InlineMath math="\mathcal{Z}[na^nu_n] = \frac{az}{(z - a)^2}" />（Example 7.2-1）を <InlineMath math="a" /> で割ったものと一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>差分方程式</p>
                    <BlockMath math="y_n - \frac{5}{6}y_{n-1} + \frac{1}{6}y_{n-2} = x_n" />
                    <p>について、初期休止（<InlineMath math="n < 0" /> で <InlineMath math="y_n = 0" />）のもとで、単位ステップ入力 <InlineMath math="x = u" /> に対する出力 <InlineMath math="y_n" /> を <InlineMath math="z" /> 変換で求めよ。また、<InlineMath math="y_0" />、<InlineMath math="y_1" /> を漸化式から直接求めて検算し、<InlineMath math="n \to \infty" /> での極限を求めよ。</p>
                    <ExerciseSolution>
                        <p>伝達関数は <InlineMath math="H(z) = \frac{1}{1 - \frac{5}{6}z^{-1} + \frac{1}{6}z^{-2}} = \frac{z^2}{(z - \frac{1}{2})(z - \frac{1}{3})}" /> であり（Theorem 7.4-1）、<InlineMath math="Y = H\cdot\frac{z}{z - 1}" /> である。<InlineMath math="Y/z = \frac{z^2}{(z - \frac{1}{2})(z - \frac{1}{3})(z - 1)}" /> の各極での留数は</p>
                        <BlockMath math="\begin{aligned} z = 1 &: \frac{1}{\frac{1}{2}\cdot\frac{2}{3}} = 3 \\ z = \tfrac{1}{2} &: \frac{1/4}{\frac{1}{6}\cdot(-\frac{1}{2})} = -3 \\ z = \tfrac{1}{3} &: \frac{1/9}{(-\frac{1}{6})(-\frac{2}{3})} = 1 \end{aligned}" />
                        <p>なので、Proposition 7.3-1 より</p>
                        <BlockMath math="y_n = 3 - 3\Big(\frac{1}{2}\Big)^n + \Big(\frac{1}{3}\Big)^n \quad (n \ge 0)" />
                        <p>である。公式から <InlineMath math="y_0 = 1" />、<InlineMath math="y_1 = 3 - \frac{3}{2} + \frac{1}{3} = \frac{11}{6}" /> である。漸化式からは <InlineMath math="y_0 = x_0 = 1" />、<InlineMath math="y_1 = x_1 + \frac{5}{6}y_0 = \frac{11}{6}" /> であり、一致する。極限は <InlineMath math="3" /> であり、これは <InlineMath math="H(1) = 3" />（直流ゲイン）に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>初期休止の差分方程式で記述される次の2つのシステムについて、伝達関数の極を求めて BIBO 安定かどうかを判定せよ。安定なものについては、インパルス応答 <InlineMath math="h_n" /> を求めよ。</p>
                    <p className="mt-4">(1) <InlineMath math="y_n - y_{n-1} + 0.5y_{n-2} = x_n" /></p>
                    <p className="mt-4">(2) <InlineMath math="y_n - 2.5y_{n-1} + y_{n-2} = x_n" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="H(z) = \frac{z^2}{z^2 - z + 0.5}" /> の極は <InlineMath math="p = \frac{1 + i}{2}" /> と <InlineMath math="\bar{p}" /> であり、<InlineMath math="|p| = 1/\sqrt{2} < 1" /> なので BIBO 安定である（Theorem 7.4-2）。<InlineMath math="\frac{H}{z} = \frac{1}{p - \bar{p}}\Big(\frac{p}{z - p} - \frac{\bar{p}}{z - \bar{p}}\Big)" /> より</p>
                        <BlockMath math="h_n = \frac{p^{n+1} - \bar{p}^{n+1}}{p - \bar{p}} = \frac{\mathrm{Im}\,p^{n+1}}{\mathrm{Im}\,p}" />
                        <p>である。<InlineMath math="p = 2^{-1/2}e^{i\pi/4}" />、<InlineMath math="\mathrm{Im}\,p = 1/2" /> から</p>
                        <BlockMath math="h_n = 2^{(1-n)/2}\sin\frac{(n + 1)\pi}{4} \quad (n \ge 0)" />
                        <p>である。<InlineMath math="h_0 = 1" />、<InlineMath math="h_1 = 1" />、<InlineMath math="h_2 = 0.5" /> は漸化式 <InlineMath math="h_n = h_{n-1} - 0.5h_{n-2}" /> の値と一致する。</p>
                        <p className="mt-4">(2) <InlineMath math="z^2 - 2.5z + 1 = (z - 2)(z - 0.5)" /> なので、極 <InlineMath math="z = 2" /> が単位円の外にあり、BIBO 安定でない（約分は起こらない）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="0 < |a| < 1" /> とし、<InlineMath math="x_n = a^{|n|}" />（<InlineMath math="n \in \mathbb{Z}" />）とする。級数 <InlineMath math="\displaystyle \sum_n|x_n||z|^{-n}" /> が収束する <InlineMath math="z \neq 0" /> の全体がちょうど円環 <InlineMath math="|a| < |z| < 1/|a|" /> であることを示し、そこで</p>
                    <BlockMath math="X(z) = \frac{(1 - a^2)z}{(z - a)(1 - az)}" />
                    <p>となることを証明せよ。さらに <InlineMath math="\displaystyle \sum_nx_n = \frac{1 + a}{1 - a}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（<InlineMath math="n \ge 0" /> の部分）</b>：<InlineMath math="\displaystyle \sum_{n\ge 0}|a|^n|z|^{-n}" /> は公比 <InlineMath math="|a|/|z|" /> の等比級数なので、<InlineMath math="|z| > |a|" /> で収束し、<InlineMath math="|z| \le |a|" /> では項が 1 以上で 0 に収束しないので発散する。収束するとき <InlineMath math="\displaystyle \sum_{n\ge 0}a^nz^{-n} = \frac{z}{z - a}" /> である。</p>
                        <p className="mt-4"><b>Step 2（<InlineMath math="n \le -1" /> の部分）</b>：<InlineMath math="m = -n" /> とおくと <InlineMath math="\displaystyle \sum_{m\ge 1}|a|^m|z|^m" /> であり、<InlineMath math="|z| < 1/|a|" /> で収束し、<InlineMath math="|z| \ge 1/|a|" /> で発散する。収束するとき <InlineMath math="\displaystyle \sum_{m\ge 1}(az)^m = \frac{az}{1 - az}" /> である。</p>
                        <p className="mt-4"><b>Step 3（収束域と和）</b>：両側の級数がともに収束することが全体の収束と同値なので、収束域はちょうど <InlineMath math="|a| < |z| < 1/|a|" /> である。<InlineMath math="|a| < 1" /> よりこれは空でなく、単位円を含む。そこで</p>
                        <BlockMath math="\begin{aligned} X(z) &= \frac{z}{z - a} + \frac{az}{1 - az} \\ &= \frac{z(1 - az) + az(z - a)}{(z - a)(1 - az)} \\ &= \frac{(1 - a^2)z}{(z - a)(1 - az)} \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 4（総和）</b>：<InlineMath math="z = 1" /> は収束域に属するので、<InlineMath math="\displaystyle \sum_nx_n = X(1) = \frac{1 - a^2}{(1 - a)^2} = \frac{1 + a}{1 - a}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>因果的な数列 <InlineMath math="x" />（<InlineMath math="n < 0" /> で <InlineMath math="x_n = 0" />）が <InlineMath math="n \to \infty" /> で <InlineMath math="L" /> に収束するとする。このとき <InlineMath math="\displaystyle X(z) = \sum_{n\ge 0}x_nz^{-n}" /> は <InlineMath math="|z| > 1" /> で絶対収束し、実数 <InlineMath math="z" /> を 1 より大きい側から 1 に近づけると</p>
                    <BlockMath math="\lim_{z\to 1+0}(z - 1)X(z) = L" />
                    <p>となることを証明せよ（離散時間の最終値定理）。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（絶対収束）</b>：収束列は有界なので <InlineMath math="|x_n| \le K" /> となる <InlineMath math="K" /> がある。<InlineMath math="|z| > 1" /> では <InlineMath math="\sum|x_n||z|^{-n} \le K\sum|z|^{-n} < \infty" /> である。</p>
                        <p className="mt-4"><b>Step 2（書き換え）</b>：<InlineMath math="z > 1" /> を実数とし、<InlineMath math="w = 1/z \in (0, 1)" /> とおく。<InlineMath math="\displaystyle (1 - w)\sum_{n\ge 0}w^n = 1" /> と <InlineMath math="z - 1 = z(1 - w)" /> より</p>
                        <BlockMath math="\begin{aligned} (z - 1)X(z) - zL &= z(1 - w)\sum_{n\ge 0}x_nw^n - zL \\ &= z(1 - w)\sum_{n\ge 0}(x_n - L)w^n \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 3（評価）</b>：<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="n \ge N" /> で <InlineMath math="|x_n - L| < \varepsilon" /> となる <InlineMath math="N" /> をとる。<InlineMath math="n \ge N" /> の部分は <InlineMath math="\displaystyle (1 - w)\sum_{n\ge N}\varepsilon w^n \le \varepsilon" /> で抑えられるので</p>
                        <BlockMath math="\begin{aligned} &|(z - 1)X(z) - zL| \\ &\le z(1 - w)\sum_{n<N}|x_n - L| + z\varepsilon \end{aligned}" />
                        <p>である。<InlineMath math="z \to 1+0" /> のとき <InlineMath math="w \to 1" /> なので右辺第1項は 0 に収束し、<InlineMath math="\limsup|(z - 1)X(z) - zL| \le \varepsilon" /> を得る。<InlineMath math="\varepsilon" /> は任意で <InlineMath math="zL \to L" /> なので、主張が従う。</p>
                        <p className="mt-4">例えば Example 7.4-1 の <InlineMath math="Y(z) = \frac{z^2}{(z - 0.5)(z - 1)}" /> では <InlineMath math="(z - 1)Y(z) \to 2" /> であり、<InlineMath math="y_n = 2 - 0.5^n \to 2" /> と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>因果的な数列 <InlineMath math="h" /> が <InlineMath math="\displaystyle \sum_{n\ge 0}|h_n| < \infty" /> を満たすとし、<InlineMath math="\displaystyle H(e^{i\theta}) = \sum_{n\ge 0}h_ne^{-in\theta}" /> とおく。時刻 0 に始まる正弦波入力 <InlineMath math="x_n = e^{in\theta}u_n" /> に対する出力 <InlineMath math="\displaystyle y_n = \sum_{k=0}^{n}h_kx_{n-k}" /> について</p>
                    <BlockMath math="\lim_{n\to\infty}\big|y_n - H(e^{i\theta})e^{in\theta}\big| = 0" />
                    <p>を証明せよ。また <InlineMath math="h_n = 0.5^nu_n" /> のとき、<InlineMath math="\theta = 0" /> と <InlineMath math="\theta = \pi" /> での振幅比 <InlineMath math="|H(e^{i\theta})|" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（過渡項の表示）</b>：<InlineMath math="0 \le k \le n" /> で <InlineMath math="x_{n-k} = e^{i(n-k)\theta}" /> なので</p>
                        <BlockMath math="y_n = e^{in\theta}\sum_{k=0}^{n}h_ke^{-ik\theta}" />
                        <p>であり、<InlineMath math="\displaystyle y_n - H(e^{i\theta})e^{in\theta} = -e^{in\theta}\sum_{k>n}h_ke^{-ik\theta}" /> である。</p>
                        <p className="mt-4"><b>Step 2（評価）</b>：<InlineMath math="|e^{in\theta}| = 1" /> なので</p>
                        <BlockMath math="\big|y_n - H(e^{i\theta})e^{in\theta}\big| \le \sum_{k>n}|h_k|" />
                        <p>である。右辺は収束級数の残りの和なので、<InlineMath math="n \to \infty" /> で 0 に収束する。</p>
                        <p className="mt-4"><b>Step 3（例）</b>：<InlineMath math="H(e^{i\theta}) = \frac{1}{1 - 0.5e^{-i\theta}}" /> なので、<InlineMath math="\theta = 0" /> では <InlineMath math="|H| = 2" />、<InlineMath math="\theta = \pi" /> では <InlineMath math="|H| = \frac{1}{1.5} = \frac{2}{3}" /> である。この系は低い周波数を通し、高い周波数を弱める低域通過フィルタである（§7.4 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
