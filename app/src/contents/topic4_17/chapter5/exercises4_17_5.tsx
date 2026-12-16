import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_17_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="\lbrace 1, 2, 3 \rbrace" /> 上の重み <InlineMath math="w = (3, 1, 4)" /> に比例する分布から、一様分布を提案分布とする棄却法で標本をとる。定数を <InlineMath math="M = 12" /> とするとき、採用確率と、採用までの平均試行回数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nu(x) = 1/3" /> だから <InlineMath math="M \nu(x) = 4" /> で、条件 <InlineMath math="w(x) \leq 4" /> は満たされる。<InlineMath math="Z = 8" /> より、採用確率は <InlineMath math="Z/M = 2/3" /> である（Proposition 5.1-1）。試行回数は幾何分布に従うので、平均は <InlineMath math="3/2" /> 回である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="\pi = (1/2, 1/3, 1/6)" /> を目標とし、提案は他の2点を確率 <InlineMath math="1/2" /> ずつとするメトロポリス法の遷移確率行列を求めよ。</p>
                    <ExerciseSolution>
                        <p>提案は対称だから、受理確率は <InlineMath math="\min(1, \pi(y)/\pi(x))" /> である。確率が下がる移動は、<InlineMath math="1 \to 2" /> が <InlineMath math="2/3" />、<InlineMath math="1 \to 3" /> が <InlineMath math="1/3" />、<InlineMath math="2 \to 3" /> が <InlineMath math="1/2" /> で受理される。よって</p>
                        <BlockMath math="P = \begin{pmatrix} 1/2 & 1/3 & 1/6 \\ 1/2 & 1/4 & 1/4 \\ 1/2 & 1/2 & 0 \end{pmatrix}" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p>逆温度 <InlineMath math="\beta = 1/4" /> のイジング模型で、点 <InlineMath math="v" /> の隣が2点あるとする。隣の値が「2点とも <InlineMath math="+1" />」「1点ずつ」「2点とも <InlineMath math="-1" />」の各場合に、<InlineMath math="v" /> が <InlineMath math="+1" /> になる条件付き確率を求めよ。</p>
                    <ExerciseSolution>
                        <p>隣のスピンの和 <InlineMath math="s" /> はそれぞれ <InlineMath math="2, 0, -2" /> である。確率は <InlineMath math="1/(1 + e^{-2 \beta s})" /> だから（Proposition 5.3-1）、順に <InlineMath math="1/(1+e^{-1}) \approx 0.73" />、<InlineMath math="1/2" />、<InlineMath math="1/(1+e) \approx 0.27" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\lbrace 0,1 \rbrace" /> の値をとる2変数の分布が <InlineMath math="\pi(0,0) = 0.5" />、<InlineMath math="\pi(0,1) = 0.2" />、<InlineMath math="\pi(1,0) = 0.1" />、<InlineMath math="\pi(1,1) = 0.2" /> である。ギブスサンプラーの <InlineMath math="(0,0)" /> からの遷移確率を求め、<InlineMath math="(0,0)" /> と <InlineMath math="(1,0)" /> の間の詳細つり合いを確かめよ。</p>
                    <ExerciseSolution>
                        <p>各座標は確率 <InlineMath math="1/2" /> で選ばれる。第2座標が <InlineMath math="0" /> のとき、第1座標が <InlineMath math="1" /> になる条件付き確率は <InlineMath math="0.1/0.6 = 1/6" /> である。第1座標が <InlineMath math="0" /> のとき、第2座標が <InlineMath math="1" /> になる確率は <InlineMath math="0.2/0.7 = 2/7" /> である。よって <InlineMath math="(1,0)" /> へ <InlineMath math="1/12" />、<InlineMath math="(0,1)" /> へ <InlineMath math="1/7" /> の確率で移り、残りの <InlineMath math="65/84" /> で留まる。</p>
                        <p className="mt-2"><InlineMath math="(1,0)" /> から <InlineMath math="(0,0)" /> へは <InlineMath math="(1/2)(5/6) = 5/12" /> である。<InlineMath math="0.5 \cdot (1/12) = 1/24" /> と <InlineMath math="0.1 \cdot (5/12) = 1/24" /> は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p>状態 <InlineMath math="0, 1" /> で <InlineMath math="p(0,0) = p(0,1) = 0.5" />、<InlineMath math="p(1,0) = 0.2" />、<InlineMath math="p(1,1) = 0.8" /> の連鎖について、<InlineMath math="\displaystyle d(n) = \max_x d(p^{(n)}(x, \cdot), \pi)" /> を求め、<InlineMath math="t_{\mathrm{mix}}(0.01)" /> を定めよ。</p>
                    <ExerciseSolution>
                        <p>定常分布は <InlineMath math="\pi = (2/7, 5/7)" />、第2の固有値は <InlineMath math="0.3" /> である。状態 <InlineMath math="x" /> からの距離は <InlineMath math="(1 - \pi(x)) \, 0.3^n" /> だから、最大は <InlineMath math="x = 0" /> で</p>
                        <BlockMath math="d(n) = \frac57 \, 0.3^n" />
                        <p className="mt-2">である。<InlineMath math="d(3) \approx 0.019" />、<InlineMath math="d(4) \approx 0.0058" /> より、<InlineMath math="t_{\mathrm{mix}}(0.01) = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p>カードが <InlineMath math="4" /> 枚のランダム・トゥ・トップで、混合の上界を使い、<InlineMath math="d(n) \leq 0.1" /> が保証される最小の <InlineMath math="n" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>上界は <InlineMath math="d(n) \leq 4 \cdot (3/4)^n" /> である（Theorem 5.4-2）。<InlineMath math="4 \cdot (3/4)^n \leq 0.1" /> は <InlineMath math="(3/4)^n \leq 1/40" /> と同値で、<InlineMath math="n \geq \log 40 / \log (4/3) \approx 12.8" /> となる。よってこの上界から保証される最小の回数は <InlineMath math="13" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p>3状態の各点から、他の2点へ確率 <InlineMath math="1/2" /> ずつ移る連鎖 <InlineMath math="P" /> の絶対スペクトルギャップを求めよ。また、<InlineMath math="(I+P)/2" /> に置き換えると値はどうなるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P" /> の固有値は <InlineMath math="1" /> と、重複度2の <InlineMath math="-1/2" /> である。よって <InlineMath math="\lambda_* = 1/2" /> で、絶対スペクトルギャップは <InlineMath math="1/2" /> である。<InlineMath math="(I+P)/2" /> の固有値は <InlineMath math="1" /> と <InlineMath math="1/4" /> だから、絶対スペクトルギャップは <InlineMath math="3/4" /> になる。この例では、留まる確率を加えたほうが速く混ざる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="\pi > 0" /> を分布、<InlineMath math="q" /> を提案の確率行列とし、<InlineMath math="q(x,y) > 0" /> と <InlineMath math="q(y,x) > 0" /> は同値とする。<InlineMath math="x \neq y" />、<InlineMath math="q(x,y) > 0" /> のとき受理確率を次で定める。</p>
                    <BlockMath math="\alpha(x,y) = \frac{\pi(y) q(y,x)}{\pi(x) q(x,y) + \pi(y) q(y,x)}" />
                    <p className="mt-2">この方法で作る連鎖が <InlineMath math="\pi" /> に関して詳細つり合いを満たすことを示し、<InlineMath math="\alpha(x,y)" /> がメトロポリス・ヘイスティングス法の受理確率以下であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = \pi(x) q(x,y)" />、<InlineMath math="b = \pi(y) q(y,x)" /> とおく。<InlineMath math="x \neq y" /> の遷移確率は <InlineMath math="p(x,y) = q(x,y) \alpha(x,y)" /> だから、<InlineMath math="\pi(x) p(x,y) = ab/(a+b)" /> である。右辺は <InlineMath math="a" /> と <InlineMath math="b" /> の入れ替えで変わらないので、<InlineMath math="\pi(y) p(y,x)" /> に等しい。<InlineMath math="q(x,y) = 0" /> の場合は両辺とも <InlineMath math="0" /> である。</p>
                        <p className="mt-2">受理確率の比較では、<InlineMath math="b/(a+b) \leq b/a" /> であり、また <InlineMath math="b/(a+b) \leq 1" /> である。よって</p>
                        <BlockMath math="\frac{b}{a+b} \leq \min \Bigl( 1, \frac{b}{a} \Bigr)" />
                        <p className="mt-2">となる。右辺はメトロポリス・ヘイスティングス法の受理確率である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="\pi > 0" /> を <InlineMath math="V^{\Lambda}" /> 上の分布とし、点 <InlineMath math="v \in \Lambda" /> の値を条件付き分布で取り直す操作の遷移行列を <InlineMath math="P_v" /> とする。ギブスサンプラー <InlineMath math="\displaystyle P = \frac{1}{|\Lambda|} \sum_v P_v" /> の固有値がすべて非負であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>内積を <InlineMath math="\displaystyle \langle f, g \rangle_{\pi} = \sum_{\sigma} \pi(\sigma) f(\sigma) g(\sigma)" /> とする。<InlineMath math="(P_v f)(\sigma)" /> は、<InlineMath math="v" /> 以外の値を <InlineMath math="\sigma" /> と同じにするという条件のもとでの <InlineMath math="f" /> の <InlineMath math="\pi" /> に関する平均である。</p>
                        <p className="mt-2">よって <InlineMath math="P_v f" /> は <InlineMath math="v" /> の値によらず、<InlineMath math="P_v (P_v f) = P_v f" /> である。また、<InlineMath math="v" /> 以外の値が同じ状態の組ごとに和をとると</p>
                        <BlockMath math="\langle f, P_v g \rangle_{\pi} = \langle P_v f, P_v g \rangle_{\pi}" />
                        <p className="mt-2">が分かる。右辺は <InlineMath math="f, g" /> について対称だから、<InlineMath math="P_v" /> はこの内積に関して対称である。さらに <InlineMath math="\langle f, P_v f \rangle_{\pi} = \langle P_v f, P_v f \rangle_{\pi} \geq 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="Pf = \lambda f" />、<InlineMath math="f \neq 0" /> とする。<InlineMath math="P" /> は可逆だから固有値は実数で、固有関数は実数値にとれる。このとき</p>
                        <BlockMath math="\lambda \, \langle f, f \rangle_{\pi} = \frac{1}{|\Lambda|} \sum_v \langle f, P_v f \rangle_{\pi} \geq 0" />
                        <p className="mt-2">となり、<InlineMath math="\lambda \geq 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="P" /> を有限状態の既約で <InlineMath math="\pi" /> に関して可逆な確率行列とする。次の等式を証明し、<InlineMath math="1 - \lambda_2" /> が、<InlineMath math="\displaystyle \pi(f) = 0" />、<InlineMath math="f \neq 0" /> を満たす <InlineMath math="f" /> についての比 <InlineMath math="\mathcal{E}(f) / \langle f, f \rangle_{\pi}" /> の最小値であることを示せ。</p>
                    <BlockMath math="\begin{aligned} \mathcal{E}(f) &= \langle f, (I - P) f \rangle_{\pi} \\ &= \frac12 \sum_{x,y} \pi(x) p(x,y) (f(x) - f(y))^2 \end{aligned}" />
                    <ExerciseSolution>
                        <p>右辺の2乗を展開する。<InlineMath math="\displaystyle \sum_y p(x,y) = 1" /> と <InlineMath math="\displaystyle \sum_x \pi(x) p(x,y) = \pi(y)" /> より、<InlineMath math="f(x)^2" /> の項と <InlineMath math="f(y)^2" /> の項はそれぞれ <InlineMath math="\langle f, f \rangle_{\pi}" /> の半分になる。交差項は <InlineMath math="-\langle f, Pf \rangle_{\pi}" /> となるので、等式が成り立つ。</p>
                        <p className="mt-2">正規直交な固有関数 <InlineMath math="f_j" /> をとる（Theorem 3.5-2）。<InlineMath math="\pi(f) = 0" /> は、定数関数 <InlineMath math="f_1" /> との直交性だから、<InlineMath math="\displaystyle f = \sum_{j \geq 2} c_j f_j" /> と書ける。このとき</p>
                        <BlockMath math="\mathcal{E}(f) = \sum_{j \geq 2} (1 - \lambda_j) c_j^2" />
                        <p className="mt-2">であり、<InlineMath math="\displaystyle \langle f, f \rangle_{\pi} = \sum_{j \geq 2} c_j^2" /> である。<InlineMath math="1 - \lambda_j \geq 1 - \lambda_2" /> だから、比は <InlineMath math="1 - \lambda_2" /> 以上で、<InlineMath math="f = f_2" /> のとき等号が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
