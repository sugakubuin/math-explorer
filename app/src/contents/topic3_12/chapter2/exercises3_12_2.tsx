import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_12_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="\mathbb{R}^n" /> の合同変換の定義を述べよ。また、<InlineMath math="f(x, y) = (-y + 3,\ x - 1)" /> が合同変換であることを示し、<InlineMath math="f" /> の固定点を求めて、<InlineMath math="f" /> がどのような変換かを答えよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="x, y \in \mathbb{R}^n" /> に対し <InlineMath math="|f(x) - f(y)| = |x - y|" /> を満たす写像 <InlineMath math="f" /> を合同変換という（Definition 2.1-1）。</p>
                        <p className="mt-4"><InlineMath math="f(x) = Ax + b" />、<InlineMath math="A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />、<InlineMath math="b = (3, -1)" /> と書ける。<InlineMath math="A^{\mathsf{T}}A = I" /> で <InlineMath math="A" /> は直交行列であるから、<InlineMath math="f" /> は合同変換である（Theorem 2.1-1）。</p>
                        <p className="mt-4">固定点は <InlineMath math="x = -y + 3" />、<InlineMath math="y = x - 1" /> を解いて、<InlineMath math="x = -(x - 1) + 3" /> より <InlineMath math="x = 2" />、<InlineMath math="y = 1" /> である。<InlineMath math="\det A = 1" /> で、<InlineMath math="A = R_{90°}" /> であるから、<InlineMath math="f" /> は点 <InlineMath math="(2, 1)" /> を中心とする <InlineMath math="90°" /> の回転である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>平面の映進の定義を述べよ。また、<InlineMath math="f(x, y) = (x + 3,\ -y + 2)" /> が映進であることを示し、その軸と、軸に平行な平行移動のベクトルを求めよ。</p>
                    <ExerciseSolution>
                        <p>映進とは、鏡映と、その軸に平行な平行移動の合成で、固定点をもたない合同変換である（Definition 2.1-2）。</p>
                        <p className="mt-4"><InlineMath math="f(x) = Ax + b" />、<InlineMath math="A = \mathrm{diag}(1, -1)" />、<InlineMath math="b = (3, 2)" /> であり、<InlineMath math="A" /> は直交行列で <InlineMath math="\det A = -1" /> である。固定点があれば <InlineMath math="x = x + 3" /> となり、解をもたないので、固定点はない。</p>
                        <p className="mt-4">直線 <InlineMath math="y = 1" /> に関する鏡映は <InlineMath math="(x, y) \mapsto (x, 2 - y)" /> であり、</p>
                        <BlockMath math="f(x, y) = \bigl(x + 3,\ 2 - y\bigr)" />
                        <p>は、この鏡映のあとに平行移動 <InlineMath math="(3, 0)" /> を行ったものである。平行移動の方向 <InlineMath math="(3, 0)" /> は軸 <InlineMath math="y = 1" /> に平行である。よって <InlineMath math="f" /> は、軸 <InlineMath math="y = 1" />、平行移動 <InlineMath math="(3, 0)" /> の映進である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>図形の対称性群の定義を述べよ。また、4 点 <InlineMath math="(\pm 2, 0)" />、<InlineMath math="(0, \pm 1)" /> を頂点とするひし形の対称性群の元をすべて挙げ、位数を求めよ。</p>
                    <ExerciseSolution>
                        <p>図形 <InlineMath math="F" /> に対し、<InlineMath math="g(F) = F" /> を満たす合同変換 <InlineMath math="g" /> の全体を、<InlineMath math="F" /> の対称性群 <InlineMath math="\mathrm{Sym}(F)" /> という（Definition 2.2-2）。</p>
                        <p className="mt-4">対称性は頂点集合を保つ。頂点間の距離は、<InlineMath math="(2, 0)" /> と <InlineMath math="(-2, 0)" /> が <InlineMath math="4" />、<InlineMath math="(0, 1)" /> と <InlineMath math="(0, -1)" /> が <InlineMath math="2" />、隣り合う頂点が <InlineMath math="\sqrt{5}" /> である。距離 <InlineMath math="4" /> をもつ組は 1 つだけであるから、対称性は <InlineMath math="\{(\pm 2, 0)\}" /> と <InlineMath math="\{(0, \pm 1)\}" /> をそれぞれ保つ。したがって、対称性は 4 通りの頂点の置換に限られ、次の 4 つがそれぞれ実現する。</p>
                        <BlockMath math="\begin{aligned} &\mathrm{id}, \qquad (x, y) \mapsto (-x, -y), \\ &(x, y) \mapsto (x, -y), \qquad (x, y) \mapsto (-x, y) \end{aligned}" />
                        <p>順に、恒等変換、原点まわりの <InlineMath math="180°" /> 回転、<InlineMath math="x" /> 軸に関する鏡映、<InlineMath math="y" /> 軸に関する鏡映である。位数は <InlineMath math="4" /> で、<InlineMath math="90°" /> 回転は含まれない（正方形でないため）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>平面の 3 点 <InlineMath math="A = (1, 2)" />、<InlineMath math="B = (3, -1)" />、<InlineMath math="C = (-2, 4)" /> と、アフィン変換 <InlineMath math="f(x, y) = (2x + y + 1,\ x + y - 1)" /> を考える。アフィン結合 <InlineMath math="P = \frac{1}{2}A + \frac{1}{3}B + \frac{1}{6}C" /> を求め、<InlineMath math="f(P)" /> が <InlineMath math="\frac{1}{2}f(A) + \frac{1}{3}f(B) + \frac{1}{6}f(C)" /> に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>係数の和は <InlineMath math="1/2 + 1/3 + 1/6 = 1" /> である。原点を基点にとると</p>
                        <BlockMath math="P = \Bigl(\frac{1}{2} + 1 - \frac{1}{3},\ 1 - \frac{1}{3} + \frac{2}{3}\Bigr) = \Bigl(\frac{7}{6}, \frac{4}{3}\Bigr)" />
                        <p>である。したがって</p>
                        <BlockMath math="f(P) = \Bigl(\frac{7}{3} + \frac{4}{3} + 1,\ \frac{7}{6} + \frac{4}{3} - 1\Bigr) = \Bigl(\frac{14}{3}, \frac{3}{2}\Bigr)" />
                        <p>である。一方、<InlineMath math="f(A) = (5, 2)" />、<InlineMath math="f(B) = (6, 1)" />、<InlineMath math="f(C) = (1, 1)" /> であるから</p>
                        <BlockMath math="\frac{1}{2}f(A) + \frac{1}{3}f(B) + \frac{1}{6}f(C) = \Bigl(\frac{5}{2} + 2 + \frac{1}{6},\ 1 + \frac{1}{3} + \frac{1}{6}\Bigr)" />
                        <p>で、これは <InlineMath math="(14/3, 3/2)" /> に等しい。よって、アフィン変換はアフィン結合を保つ（Theorem 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>3 点 <InlineMath math="(0, 0), (1, 0), (0, 1)" /> を、それぞれ <InlineMath math="(2, 1), (3, 3), (1, 2)" /> に移すアフィン変換 <InlineMath math="f" /> を求めよ。また、<InlineMath math="f" /> による三角形 <InlineMath math="(0, 0), (1, 0), (0, 1)" /> の像の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = Ax + b" /> とおくと、<InlineMath math="f(0, 0) = b = (2, 1)" /> である。<InlineMath math="A" /> の第 1 列は <InlineMath math="f(1, 0) - f(0, 0) = (1, 2)" />、第 2 列は <InlineMath math="f(0, 1) - f(0, 0) = (-1, 1)" /> であるから</p>
                        <BlockMath math="A = \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}, \qquad f(x, y) = (x - y + 2,\ 2x + y + 1)" />
                        <p>である（Theorem 2.4-2）。<InlineMath math="\det A = 1 + 2 = 3" /> であるから、Proposition 2.4-1 により面積は <InlineMath math="3" /> 倍になり、像の面積は <InlineMath math="\frac{1}{2} \cdot 3 = \frac{3}{2}" /> である。</p>
                        <p className="mt-4">直接計算すると、像の三角形 <InlineMath math="(2, 1), (3, 3), (1, 2)" /> の辺ベクトルは <InlineMath math="(1, 2)" /> と <InlineMath math="(-1, 1)" /> で、面積は <InlineMath math="\frac{1}{2}|1 \cdot 1 - 2 \cdot (-1)| = \frac{3}{2}" /> となり一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>三角形 <InlineMath math="A = (0, 0)" />、<InlineMath math="B = (6, 0)" />、<InlineMath math="C = (0, 6)" /> で、辺 <InlineMath math="BC" /> 上に <InlineMath math="BD : DC = 1 : 2" /> となる点 <InlineMath math="D" />、辺 <InlineMath math="CA" /> 上に <InlineMath math="CE : EA = 3 : 1" /> となる点 <InlineMath math="E" />、辺 <InlineMath math="AB" /> 上に <InlineMath math="AF : FB = 2 : 3" /> となる点 <InlineMath math="F" /> をとる。3 直線 <InlineMath math="AD, BE, CF" /> が 1 点で交わることを、(1) チェバの定理の積の値、(2) 実際の交点の計算、の 2 通りで確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="D, E, F" /> はすべて辺の内部にあるので、符号付き比は正である。</p>
                        <BlockMath math="\frac{BD}{DC} \cdot \frac{CE}{EA} \cdot \frac{AF}{FB} = \frac{1}{2} \cdot 3 \cdot \frac{2}{3} = 1" />
                        <p>であるから、Theorem 2.5-3 により、3 直線は 1 点で交わるか、3 本とも平行であり、内部の点に対する直線であるから、1 点で交わる。</p>
                        <p className="mt-4">(2) 座標は <InlineMath math="D = \frac{2B + C}{3} = (4, 2)" />、<InlineMath math="E = (0, \tfrac{3}{2})" />、<InlineMath math="F = (\tfrac{12}{5}, 0)" /> である。直線 <InlineMath math="AD : y = x/2" />、直線 <InlineMath math="BE : y = \dfrac{3}{2} - \dfrac{x}{4}" /> の交点は、<InlineMath math="\dfrac{x}{2} = \dfrac{3}{2} - \dfrac{x}{4}" /> より <InlineMath math="x = 2" />、<InlineMath math="y = 1" /> で、<InlineMath math="(2, 1)" /> である。直線 <InlineMath math="CF" /> は <InlineMath math="\dfrac{5x}{12} + \dfrac{y}{6} = 1" /> で、<InlineMath math="(2, 1)" /> を代入すると <InlineMath math="\dfrac{5}{6} + \dfrac{1}{6} = 1" /> となり、<InlineMath math="CF" /> も <InlineMath math="(2, 1)" /> を通る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>直線 <InlineMath math="\ell_1 : y = 0" /> に関する鏡映を <InlineMath math="S_1" />、直線 <InlineMath math="\ell_2 : y = x - 1" /> に関する鏡映を <InlineMath math="S_2" /> とする。<InlineMath math="S_2" /> を式で表し、合成 <InlineMath math="S_2 \circ S_1" /> がどのような変換か（型、中心、角）を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S_1(x, y) = (x, -y)" /> である。<InlineMath math="\ell_2" /> を <InlineMath math="y" /> 方向に <InlineMath math="1" /> だけ平行移動した直線 <InlineMath math="y = x" /> に関する鏡映は <InlineMath math="(x, y) \mapsto (y, x)" /> であるから、これに平行移動を合わせて</p>
                        <BlockMath math="S_2(x, y) = (y + 1,\ x - 1)" />
                        <p>である。実際、<InlineMath math="\ell_2" /> 上の点 <InlineMath math="(t, t - 1)" /> は <InlineMath math="S_2(t, t - 1) = (t, t - 1)" /> で固定される。</p>
                        <p className="mt-4">合成は</p>
                        <BlockMath math="S_2(S_1(x, y)) = S_2(x, -y) = (-y + 1,\ x - 1)" />
                        <p>で、線形部分は <InlineMath math="\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = R_{90°}" />、<InlineMath math="\det = 1" /> である。固定点は <InlineMath math="x = -y + 1" />、<InlineMath math="y = x - 1" /> より <InlineMath math="x = 1, y = 0" />、すなわち 2 つの軸の交点 <InlineMath math="(1, 0)" /> である。よって <InlineMath math="S_2 \circ S_1" /> は、点 <InlineMath math="(1, 0)" /> を中心とする <InlineMath math="90°" /> の回転である。これは、2 つの軸のなす角 <InlineMath math="45°" /> の 2 倍である（Example 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>平面の合同変換 <InlineMath math="f" /> について、次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f" /> が相異なる 2 点 <InlineMath math="P, Q" /> を固定するならば、直線 <InlineMath math="PQ" /> 上のすべての点を固定する。</p>
                    <p>(2) <InlineMath math="f" /> が同一直線上にない 3 点を固定するならば、<InlineMath math="f" /> は恒等変換である。</p>
                    <ExerciseSolution>
                        <p>Theorem 2.1-1 により、<InlineMath math="f(x) = Ax + b" />（<InlineMath math="A" /> は直交行列）と書ける。</p>
                        <p className="mt-4">(1) <InlineMath math="v = Q - P \neq 0" /> とおく。<InlineMath math="f(P) = P" />、<InlineMath math="f(Q) = Q" /> より、</p>
                        <BlockMath math="Av = (AQ + b) - (AP + b) = Q - P = v" />
                        <p>である。直線 <InlineMath math="PQ" /> 上の点 <InlineMath math="X = P + tv" /> に対し、</p>
                        <BlockMath math="f(X) = AP + tAv + b = f(P) + tv = P + tv = X" />
                        <p>となり、<InlineMath math="X" /> は固定される。</p>
                        <p className="mt-4">(2) 固定される 3 点を <InlineMath math="P, Q, R" /> とし、<InlineMath math="v_1 = Q - P" />、<InlineMath math="v_2 = R - P" /> とおくと、3 点が共線でないので <InlineMath math="v_1, v_2" /> は一次独立である。(1) と同様に <InlineMath math="Av_1 = v_1" />、<InlineMath math="Av_2 = v_2" /> が成り立つ。<InlineMath math="v_1, v_2" /> は <InlineMath math="\mathbb{R}^2" /> の基底であるから <InlineMath math="A = I" /> である。さらに <InlineMath math="f(P) = P + b = P" /> より <InlineMath math="b = 0" /> で、<InlineMath math="f(x) = x" /> となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>原点を通り <InlineMath math="x" /> 軸の正の向きと角 <InlineMath math="\varphi" /> をなす直線 <InlineMath math="\ell_\varphi" /> に関する鏡映を <InlineMath math="S_\varphi" /> とする。<InlineMath math="S_\psi \circ S_\varphi" /> が、原点を中心とする角 <InlineMath math="2(\psi - \varphi)" /> の回転であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = (\cos\varphi, \sin\varphi)" /> は <InlineMath math="\ell_\varphi" /> の単位方向ベクトルである。<InlineMath math="x" /> の <InlineMath math="\ell_\varphi" /> 上への正射影は <InlineMath math="(u \cdot x)u" /> で、鏡映は <InlineMath math="x" /> からこの射影までの変位を 2 倍にして、<InlineMath math="S_\varphi(x) = 2(u \cdot x)u - x" /> である。この線形写像の行列は <InlineMath math="2uu^{\mathsf{T}} - I" /> で、</p>
                        <BlockMath math="S_\varphi = \begin{pmatrix} \cos 2\varphi & \sin 2\varphi \\ \sin 2\varphi & -\cos 2\varphi \end{pmatrix}" />
                        <p>である（<InlineMath math="2\cos^2\varphi - 1 = \cos 2\varphi" />、<InlineMath math="2\sin\varphi\cos\varphi = \sin 2\varphi" /> を用いた）。したがって、加法定理により</p>
                        <BlockMath math="\begin{aligned} S_\psi S_\varphi &= \begin{pmatrix} c_\psi c_\varphi + s_\psi s_\varphi & c_\psi s_\varphi - s_\psi c_\varphi \\ s_\psi c_\varphi - c_\psi s_\varphi & s_\psi s_\varphi + c_\psi c_\varphi \end{pmatrix} \\ &= \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} \end{aligned}" />
                        <p>である。ただし <InlineMath math="c_\varphi = \cos 2\varphi" />、<InlineMath math="s_\varphi = \sin 2\varphi" /> などとし、<InlineMath math="\theta = 2\psi - 2\varphi" /> とおいた。これは、角 <InlineMath math="2(\psi - \varphi)" /> の回転行列 <InlineMath math="R_\theta" /> である。<InlineMath math="S_\varphi, S_\psi" /> はどちらも原点を固定するので、合成も原点を固定し、原点を中心とする回転である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>三角形 <InlineMath math="ABC" /> の内部の点 <InlineMath math="P" /> の重心座標を <InlineMath math="(\alpha, \beta, \gamma)" />（すべて正）とする。直線 <InlineMath math="AP, BP, CP" /> が直線 <InlineMath math="BC, CA, AB" /> と交わる点をそれぞれ <InlineMath math="D, E, F" /> とするとき、</p>
                    <BlockMath math="\frac{\overline{BD}}{\overline{DC}} = \frac{\gamma}{\beta}, \quad \frac{\overline{CE}}{\overline{EA}} = \frac{\alpha}{\gamma}, \quad \frac{\overline{AF}}{\overline{FB}} = \frac{\beta}{\alpha}" />
                    <p>が成り立つことを示し、これからチェバの定理の積が <InlineMath math="1" /> であることを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P = \alpha A + \beta B + \gamma C" />（<InlineMath math="\alpha + \beta + \gamma = 1" />）である。直線 <InlineMath math="AP" /> 上の点 <InlineMath math="A + t(P - A)" /> の重心座標は <InlineMath math="(1 - t + t\alpha,\ t\beta,\ t\gamma)" /> である。直線 <InlineMath math="BC" /> 上にあるのは第 1 成分が <InlineMath math="0" /> のときで、<InlineMath math="1 - t(1 - \alpha) = 0" />、<InlineMath math="1 - \alpha = \beta + \gamma" /> より <InlineMath math="t = 1/(\beta + \gamma)" /> である。よって</p>
                        <BlockMath math="D = \frac{\beta B + \gamma C}{\beta + \gamma}" />
                        <p>である。このとき</p>
                        <BlockMath math="\begin{aligned} \overrightarrow{BD} &= \frac{\gamma}{\beta + \gamma}\,(C - B), \\ \overrightarrow{DC} &= \frac{\beta}{\beta + \gamma}\,(C - B) \end{aligned}" />
                        <p>であるから、<InlineMath math="\overrightarrow{BD} = \dfrac{\gamma}{\beta}\overrightarrow{DC}" />、すなわち <InlineMath math="\overline{BD}/\overline{DC} = \gamma/\beta" /> である（Definition 2.5-2）。</p>
                        <p className="mt-4">同様に、<InlineMath math="E = \dfrac{\gamma C + \alpha A}{\gamma + \alpha}" />、<InlineMath math="F = \dfrac{\alpha A + \beta B}{\alpha + \beta}" /> で、<InlineMath math="\overrightarrow{CE} = \dfrac{\alpha}{\alpha + \gamma}(A - C)" />、<InlineMath math="\overrightarrow{EA} = \dfrac{\gamma}{\alpha + \gamma}(A - C)" /> から <InlineMath math="\overline{CE}/\overline{EA} = \alpha/\gamma" />、また <InlineMath math="\overrightarrow{AF} = \dfrac{\beta}{\alpha + \beta}(B - A)" />、<InlineMath math="\overrightarrow{FB} = \dfrac{\alpha}{\alpha + \beta}(B - A)" /> から <InlineMath math="\overline{AF}/\overline{FB} = \beta/\alpha" /> を得る。</p>
                        <p className="mt-4">したがって</p>
                        <BlockMath math="\frac{\gamma}{\beta} \cdot \frac{\alpha}{\gamma} \cdot \frac{\beta}{\alpha} = 1" />
                        <p>であり、チェバの定理（Theorem 2.5-3）の積が <InlineMath math="1" /> であることが確かめられた。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
