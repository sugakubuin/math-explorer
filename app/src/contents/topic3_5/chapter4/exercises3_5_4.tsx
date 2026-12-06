import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_5_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>次の偏微分方程式の階数を答え、線形・準線形・完全非線形のどれにあたるかを判定せよ。</p>
                    <p className="mt-4">(1) <InlineMath math="u_t + uu_x = u_{xx}" /></p>
                    <p className="mt-4">(2) <InlineMath math="u_{xx}u_{yy} - u_{xy}^2 = 0" /></p>
                    <p className="mt-4">(3) <InlineMath math="xu_x + yu_y = u" /></p>
                    <ExerciseSolution>
                        <p>(1) 2 階である。最高階の項 <InlineMath math="u_{xx}" /> について線形で、非線形項 <InlineMath math="uu_x" /> は 1 階なので準線形である（主部は定数係数で線形）。</p>
                        <p>(2) 2 階である。2 階の偏導関数の積を含むので完全非線形である（モンジュ＝アンペール方程式）。</p>
                        <p>(3) 1 階である。<InlineMath math="u" /> と偏導関数について線形で、右辺に既知関数がないので線形斉次である（Definition 4.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>次の方程式の型（楕円型・放物型・双曲型）を判定せよ。</p>
                    <p className="mt-4">(1) <InlineMath math="u_{xx} + 2u_{xy} + 5u_{yy} = 0" /></p>
                    <p className="mt-4">(2) <InlineMath math="u_{xx} - 2u_{xy} - 3u_{yy} = 0" /></p>
                    <p className="mt-4">(3) <InlineMath math="x^2u_{xx} - y^2u_{yy} = 0" /></p>
                    <ExerciseSolution>
                        <p>判別式 <InlineMath math="B^2 - AC" /> を使う（Definition 4.4-1）。</p>
                        <p>(1) <InlineMath math="B = 1" />、<InlineMath math="AC = 5" /> で <InlineMath math="1 - 5 = -4 < 0" /> なので楕円型である。</p>
                        <p>(2) <InlineMath math="B = -1" />、<InlineMath math="AC = -3" /> で <InlineMath math="1 + 3 = 4 > 0" /> なので双曲型である。</p>
                        <p>(3) <InlineMath math="B = 0" />、<InlineMath math="AC = -x^2y^2" /> で <InlineMath math="B^2 - AC = x^2y^2" /> なので、座標軸上では放物型、それ以外では双曲型である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>初期値 <InlineMath math="u(x, 0) = e^{-x^2}" /> に対する次の方程式の解を求めよ。</p>
                    <p className="mt-4">(1) <InlineMath math="u_t + 2u_x = 0" /></p>
                    <p className="mt-4">(2) <InlineMath math="u_t + 2u_x = -u" /></p>
                    <ExerciseSolution>
                        <p>特性曲線は <InlineMath math="x - 2t = x_0" /> である（Example 4.2-1）。</p>
                        <p>(1) 特性曲線に沿って <InlineMath math="u" /> は一定なので <InlineMath math="u = e^{-(x - 2t)^2}" /> である。</p>
                        <p>(2) 特性曲線に沿って <InlineMath math="U' = -U" /> なので（Theorem 4.2-1）、<InlineMath math="u = e^{-t}e^{-(x - 2t)^2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="u_t + tu_x = 0" />、<InlineMath math="u(x, 0) = \phi(x)" /> の解を特性曲線の方法で求め、方程式を満たすことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>特性曲線は <InlineMath math="dx/dt = t" /> から <InlineMath math="x = x_0 + t^2/2" /> である。その上で <InlineMath math="u" /> は一定なので</p>
                        <BlockMath math="u(x, t) = \phi\Big(x - \frac{t^2}{2}\Big)" />
                        <p>である。検算：<InlineMath math="u_t = -t\phi'" />、<InlineMath math="u_x = \phi'" /> なので <InlineMath math="u_t + tu_x = 0" /> である。波形は形を保ったまま、加速しながら右へ進む。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>非斉次方程式 <InlineMath math="u_t + u_x = x" />、<InlineMath math="u(x, 0) = 0" /> の解を、特性曲線に沿った ODE を解いて求めよ。</p>
                    <ExerciseSolution>
                        <p>特性曲線は <InlineMath math="X(t) = x_0 + t" /> で、その上で <InlineMath math="U' = X(t) = x_0 + t" />、<InlineMath math="U(0) = 0" />（Theorem 4.2-1）なので <InlineMath math="U = x_0t + t^2/2" /> である。<InlineMath math="x_0 = x - t" /> を代入すると</p>
                        <BlockMath math="u(x, t) = (x - t)t + \frac{t^2}{2} = xt - \frac{t^2}{2}" />
                        <p>である。検算：<InlineMath math="u_t = x - t" />、<InlineMath math="u_x = t" /> で <InlineMath math="u_t + u_x = x" />、<InlineMath math="u(x, 0) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>バーガーズ方程式 <InlineMath math="u_t + uu_x = 0" /> の初期値を、<InlineMath math="x < 0" /> で 1、<InlineMath math="0 \le x \le 1" /> で <InlineMath math="1 - x" />、<InlineMath math="x > 1" /> で 0 とする。<InlineMath math="0 \le t < 1" /> での解を求め、<InlineMath math="t = 1" /> で衝撃波が生じた後の不連続線の位置を求めよ。</p>
                    <ExerciseSolution>
                        <p>特性曲線は <InlineMath math="x = x_0 + \phi(x_0)t" /> である。<InlineMath math="x_0 < 0" /> からは <InlineMath math="x = x_0 + t" />、<InlineMath math="x_0 > 1" /> からは <InlineMath math="x = x_0" />、<InlineMath math="0 \le x_0 \le 1" /> からは <InlineMath math="x = x_0 + (1 - x_0)t" /> である。最後の式から <InlineMath math="x_0 = (x - t)/(1 - t)" /> なので、<InlineMath math="0 \le t < 1" /> で</p>
                        <BlockMath math="u = \begin{cases} 1 & (x < t) \\ \dfrac{1 - x}{1 - t} & (t \le x \le 1) \\ 0 & (x > 1) \end{cases}" />
                        <p>である。中央では <InlineMath math="u_t + uu_x = \frac{1 - x}{(1 - t)^2} - \frac{1 - x}{(1 - t)^2} = 0" /> である。<InlineMath math="t \to 1" /> で <InlineMath math="[0, 1]" /> から出た特性曲線がすべて <InlineMath math="x = 1" /> に集まり、<InlineMath math="u_L = 1" />、<InlineMath math="u_R = 0" /> の不連続が生じる。ランキン＝ユゴニオ条件（Theorem 4.3-1）から速さは <InlineMath math="1/2" /> なので、<InlineMath math="t \ge 1" /> での不連続線は <InlineMath math="x = 1 + (t - 1)/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="u_{xx} - 2u_{xy} - 3u_{yy} = 0" /> の主部を 1 階の微分作用素の積に因数分解して一般解を求めよ。また <InlineMath math="u(x, 0) = x^2" />、<InlineMath math="u_y(x, 0) = 0" /> を満たす解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\partial_x - 3\partial_y)(\partial_x + \partial_y) = \partial_x^2 - 2\partial_x\partial_y - 3\partial_y^2" /> である。<InlineMath math="\partial_x + \partial_y" /> は <InlineMath math="x - y" /> の関数を、<InlineMath math="\partial_x - 3\partial_y" /> は <InlineMath math="3x + y" /> の関数を消すので、Example 4.4-2 と同様に一般解は</p>
                        <BlockMath math="u = F(x - y) + G(3x + y)" />
                        <p>である。条件から <InlineMath math="F(x) + G(3x) = x^2" />、<InlineMath math="-F'(x) + G'(3x) = 0" /> である。前者を微分した <InlineMath math="F'(x) + 3G'(3x) = 2x" /> と合わせると <InlineMath math="F'(x) = x/2" />、<InlineMath math="G'(s) = s/6" /> を得る。定数を調整して</p>
                        <BlockMath math="u = \frac{(x - y)^2}{4} + \frac{(3x + y)^2}{12} = x^2 + \frac{y^2}{3}" />
                        <p>である。検算：<InlineMath math="u_{xx} - 2u_{xy} - 3u_{yy} = 2 - 0 - 2 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="\phi" /> を <InlineMath math="C^2" /> 級で、<InlineMath math="\phi'" /> がある点 <InlineMath math="x_0" /> で負の値 <InlineMath math="m = \phi'(x_0)" /> をとるとする。バーガーズ方程式 <InlineMath math="u_t + uu_x = 0" />、<InlineMath math="u(x, 0) = \phi(x)" /> の <InlineMath math="C^2" /> 解が <InlineMath math="\mathbb{R} \times [0, T)" /> で存在するならば、<InlineMath math="T \le -1/m" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（特性曲線）</b> <InlineMath math="u" /> は <InlineMath math="C^1" /> 級なので、<InlineMath math="X' = u(X, t)" />、<InlineMath math="X(0) = x_0" /> の解 <InlineMath math="X(t)" /> が存在する（<InlineMath math="u" /> が局所リプシッツなので一意）。その上で <InlineMath math="\frac{d}{dt}u(X, t) = u_t + uu_x = 0" /> なので、<InlineMath math="u(X(t), t) = \phi(x_0)" /> であり、<InlineMath math="X(t) = x_0 + \phi(x_0)t" /> は <InlineMath math="[0, T)" /> 全体で定義される。</p>
                        <p><b>Step 2（勾配の方程式）</b> 方程式を <InlineMath math="x" /> で微分すると <InlineMath math="u_{xt} + uu_{xx} + u_x^2 = 0" /> である。<InlineMath math="w(t) = u_x(X(t), t)" /> とおくと</p>
                        <BlockMath math="w' = u_{xt} + u_{xx}X' = u_{xt} + uu_{xx} = -w^2" />
                        <p>であり、<InlineMath math="w(0) = m < 0" /> である。</p>
                        <p><b>Step 3（爆発）</b> <InlineMath math="w" /> は <InlineMath math="[0, T)" /> で連続である。<InlineMath math="w' = -w^2 \le 0" /> なので <InlineMath math="w \le m < 0" /> で、<InlineMath math="w" /> は 0 にならない。<InlineMath math="(1/w)' = -w'/w^2 = 1" /> から <InlineMath math="1/w(t) = 1/m + t" /> である。左辺は負なので、<InlineMath math="[0, T)" /> のすべての <InlineMath math="t" /> で <InlineMath math="1/m + t < 0" />、すなわち <InlineMath math="t < -1/m" /> である。よって <InlineMath math="T \le -1/m" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>2 変数の 2 階線形 PDE <InlineMath math="Au_{xx} + 2Bu_{xy} + Cu_{yy} + (\text{1 階以下の項}) = 0" />（係数は <InlineMath math="x, y" /> の連続関数）に、<InlineMath math="C^2" /> 級の座標変換 <InlineMath math="\xi = \xi(x, y)" />、<InlineMath math="\eta = \eta(x, y)" />（ヤコビ行列 <InlineMath math="J" /> は各点で正則）を行う。<InlineMath math="u(x, y) = v(\xi, \eta)" /> とおくと、新しい方程式の主部の係数行列は <InlineMath math="JQJ^T" />（<InlineMath math="Q = \begin{pmatrix}A&B\\B&C\end{pmatrix}" />）であることを示し、方程式の型が変換で変わらないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（1 階導関数）</b> 連鎖律から <InlineMath math="u_x = v_\xi\xi_x + v_\eta\eta_x" />、<InlineMath math="u_y = v_\xi\xi_y + v_\eta\eta_y" /> である。</p>
                        <p><b>Step 2（2 階導関数）</b> もう一度微分すると、たとえば</p>
                        <BlockMath math="\begin{aligned} u_{xx} &= v_{\xi\xi}\xi_x^2 + 2v_{\xi\eta}\xi_x\eta_x + v_{\eta\eta}\eta_x^2 \\ &\quad + v_\xi\xi_{xx} + v_\eta\eta_{xx} \end{aligned}" />
                        <p>であり、<InlineMath math="u_{xy}" />、<InlineMath math="u_{yy}" /> も同様である。2 行目の項は 1 階の導関数を含むだけなので、主部には寄与しない。<InlineMath math="v" /> の 2 階導関数の項だけを集めると、<InlineMath math="\nabla^2u = J^T(\nabla^2v)J + (\text{1 階の項})" />、<InlineMath math="J = \begin{pmatrix}\xi_x&\xi_y\\\eta_x&\eta_y\end{pmatrix}" /> である。</p>
                        <p><b>Step 3（係数行列）</b> 主部は <InlineMath math="\mathrm{tr}(Q\nabla^2u)" /> なので、新しい主部は <InlineMath math="\mathrm{tr}(QJ^T\nabla^2vJ) = \mathrm{tr}(JQJ^T\nabla^2v)" /> となり、係数行列は <InlineMath math="JQJ^T" /> である。</p>
                        <p><b>Step 4（型の不変性）</b> <InlineMath math="\det(JQJ^T) = (\det J)^2\det Q" /> で <InlineMath math="(\det J)^2 > 0" /> なので、<InlineMath math="\det Q" /> の符号、すなわち <InlineMath math="B^2 - AC = -\det Q" /> の符号は各点で保たれる。よって型は変わらない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="c > 0" />、<InlineMath math="L > 0" /> とし、<InlineMath math="u" /> を <InlineMath math="[0, L] \times [0, T]" /> で <InlineMath math="C^1" /> 級の関数で、<InlineMath math="u_t + cu_x = 0" />、<InlineMath math="u(0, t) = 0" />、<InlineMath math="u(x, 0) = 0" /> を満たすものとする。<InlineMath math="\displaystyle E(t) = \int_0^Lu(x, t)^2\,dx" /> を考えて、<InlineMath math="u \equiv 0" /> であることを証明せよ。また、この証明で右端 <InlineMath math="x = L" /> の境界条件が不要である理由を述べよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（E の微分）</b> <InlineMath math="u" /> は <InlineMath math="C^1" /> 級なので積分記号下で微分でき、方程式を使うと</p>
                        <BlockMath math="\begin{aligned} E'(t) &= 2\int_0^Luu_t\,dx = -2c\int_0^Luu_x\,dx \\ &= -c\Big[u^2\Big]_{x=0}^{x=L} = -c\,u(L, t)^2 + c\,u(0, t)^2 \end{aligned}" />
                        <p>である。</p>
                        <p><b>Step 2（評価）</b> 境界条件 <InlineMath math="u(0, t) = 0" /> から <InlineMath math="E'(t) = -cu(L, t)^2 \le 0" /> である。よって <InlineMath math="0 \le E(t) \le E(0) = 0" /> であり、<InlineMath math="E \equiv 0" /> である。<InlineMath math="u^2" /> は連続で 0 以上なので、<InlineMath math="u \equiv 0" /> である。</p>
                        <p><b>Step 3（右端の条件）</b> <InlineMath math="c > 0" /> なので、<InlineMath math="x = L" /> からの寄与 <InlineMath math="-cu(L, t)^2" /> は常に 0 以下であり、<InlineMath math="E" /> を減らす方向にしか働かない。これは特性曲線が <InlineMath math="x = L" /> から領域の外へ出ていくことに対応し、流出側の境界には条件が不要である（§4.2 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
