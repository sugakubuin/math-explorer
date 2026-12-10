import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_6_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>ベクトル束の局所自明化の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>開集合 <InlineMath math="U" /> 上の微分同相写像 <InlineMath math="\Phi : \pi^{-1}(U) \to U\times\mathbb{R}^k" /> で、各ファイバー <InlineMath math="E_p" /> を <InlineMath math="\{p\}\times\mathbb{R}^k" /> に線形同型に移すものである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>ベクトル場 <InlineMath math="X" /> の積分曲線の定義と、<InlineMath math="X" /> が完備であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma'(t) = X_{\gamma(t)}" /> を満たす曲線が積分曲線である。すべての積分曲線が全時刻 <InlineMath math="t \in \mathbb{R}" /> で定義されるとき、<InlineMath math="X" /> は完備という。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>ベクトル場のリー括弧積 <InlineMath math="[X,Y]" /> の定義と、接分布が包合的であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="[X,Y]f = X(Yf) - Y(Xf)" /> である。分布 <InlineMath math="D" /> の任意の2つの切断の括弧積が再び <InlineMath math="D" /> の切断であるとき、包合的という。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\mathbb{R}^2" /> のベクトル場 <InlineMath math="X = x\,\partial_x - y\,\partial_y" /> のフローを求め、完備かどうか調べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x' = x" />、<InlineMath math="y' = -y" /> の解は <InlineMath math="\theta_t(x,y) = (e^tx, e^{-t}y)" /> である。すべての <InlineMath math="t" /> で定義されるので完備である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="\mathbb{R}" /> のベクトル場 <InlineMath math="X = (1 + x^2)\,\partial_x" /> が完備でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x(0) = 0" /> の解は <InlineMath math="x = \tan t" /> で、<InlineMath math="t \to \pi/2" /> で発散する。定義区間が <InlineMath math="(-\pi/2, \pi/2)" /> なので完備でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="X = y\,\partial_z - z\,\partial_y" />、<InlineMath math="Y = z\,\partial_x - x\,\partial_z" /> とする。<InlineMath math="[X,Y]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>成分の公式を使う。<InlineMath math="[X,Y]x = X(z) - Y(0) = y" />、<InlineMath math="[X,Y]y = X(0) - Y(-z) = Y(z) = -x" />、<InlineMath math="[X,Y]z = X(-x) - Y(y) = 0" /> である。よって <InlineMath math="[X,Y] = y\,\partial_x - x\,\partial_y" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\mathbb{R}^3" /> で <InlineMath math="X = \partial_x + y\,\partial_z" />、<InlineMath math="Y = \partial_y + x\,\partial_z" /> が張る分布は包合的か。包合的ならば積分曲面を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="[X,Y] = X(x)\,\partial_z - Y(y)\,\partial_z = \partial_z - \partial_z = 0" /> なので包合的である。<InlineMath math="f = z - xy" /> は <InlineMath math="Xf = y - y = 0" />、<InlineMath math="Yf = x - x = 0" /> を満たすので、積分曲面は <InlineMath math="z = xy + c" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>コンパクトな多様体上の滑らかなベクトル場は完備であることを証明せよ。局所的な解の存在と、解の初期値への依存は用いてよい。</p>
                    <ExerciseSolution>
                        <p>各点 <InlineMath math="q" /> には、近傍 <InlineMath math="W_q" /> と <InlineMath math="\varepsilon_q > 0" /> があり、<InlineMath math="W_q" /> の点から出発する積分曲線は <InlineMath math="|t| < \varepsilon_q" /> で存在する。コンパクト性より有限個の <InlineMath math="W_q" /> で覆えるので、<InlineMath math="\varepsilon = \min\varepsilon_q > 0" /> をとれば、すべての点の積分曲線は <InlineMath math="|t| < \varepsilon" /> で存在する。最大定義区間の上端 <InlineMath math="b" /> が有限と仮定し、<InlineMath math="t_0 \in (b - \varepsilon/2, b)" /> をとる。<InlineMath math="\gamma(t_0)" /> から出発する解を時刻 <InlineMath math="t_0" /> ずらしてつなぐと、一意性により <InlineMath math="\gamma" /> が <InlineMath math="t_0 + \varepsilon/2 > b" /> まで延びる。これは矛盾である。下端も同様である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>円周上の階数 <InlineMath math="1" /> のベクトル束で、<InlineMath math="\mathbb{R}^2" /> の <InlineMath math="(\theta,v)" /> と <InlineMath math="(\theta+2\pi, -v)" /> を同一視して得られるもの（メビウス束）は、自明束と同型でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>切断は、<InlineMath math="f(\theta+2\pi) = -f(\theta)" /> を満たす滑らかな関数 <InlineMath math="f" /> で表される。自明束と同型ならば、どこでも <InlineMath math="0" /> でない切断がある（Proposition 4.1-2）。しかし <InlineMath math="f(2\pi) = -f(0)" /> なので、<InlineMath math="f(0) \ne 0" /> ならば <InlineMath math="[0,2\pi]" /> の両端で符号が異なり、中間値の定理より <InlineMath math="f" /> は零点をもつ。よってそのような切断はなく、自明でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>滑らかなベクトル場 <InlineMath math="X, Y, Z" /> についてヤコビ恒等式</p>
                    <BlockMath math="\begin{aligned} &[X,[Y,Z]] + [Y,[Z,X]] \\ &\quad + [Z,[X,Y]] = 0 \end{aligned}" />
                    <p>を示せ。また <InlineMath math="[fX, Y] = f[X,Y] - (Yf)X" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>括弧積は作用素の交換子なので、<InlineMath math="[X,[Y,Z]] = XYZ - XZY - YZX + ZYX" /> である。文字を巡回させた2式を足すと、<InlineMath math="XYZ" /> などの6種類の語がそれぞれ正と負で1回ずつ現れて打ち消し合う。後半は、関数 <InlineMath math="g" /> に対し</p>
                        <BlockMath math="\begin{aligned} [fX,Y]g &= fX(Yg) - Y(f\,Xg) \\ &= f[X,Y]g - (Yf)(Xg) \end{aligned}" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
