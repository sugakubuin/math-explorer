import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_4_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="|q| < 1" />、<InlineMath math="|z| < 1" /> のときの <InlineMath math="q" /> 二項定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>次が成り立つ（Theorem 6.1-1）。</p>
                        <BlockMath math="\sum_{n=0}^\infty\frac{(a;q)_n}{(q;q)_n}\,z^n = \frac{(az;q)_\infty}{(z;q)_\infty}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>第1と第2のパンルヴェ方程式を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P_{\mathrm{I}}" /> は <InlineMath math="y'' = 6y^2 + x" />、<InlineMath math="P_{\mathrm{II}}" /> は <InlineMath math="y'' = 2y^3 + xy + \alpha" />（<InlineMath math="\alpha" /> は定数）である（Definition 6.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>回転群 <InlineMath math="SO(3)" /> と平面の運動群の行列要素に現れる特殊関数を、それぞれ答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="SO(3)" /> の <InlineMath math="\mathcal{H}_n" /> ではルジャンドル多項式 <InlineMath math="P_n" />、平面の運動群ではベッセル関数 <InlineMath math="J_n" /> が現れる（Example 6.3-2、Proposition 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="|z| < 1" /> のとき、<InlineMath math="{}_1\phi_0(q^2;-;q,z)" /> を有理式で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q" /> 二項定理より、値は <InlineMath math="(q^2z;q)_\infty/(z;q)_\infty" /> である。共通の因子を約すと</p>
                        <BlockMath math="{}_1\phi_0(q^2;-;q,z) = \frac{1}{(1-z)(1-qz)}" />
                        <p>となる（Theorem 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="0 < q < 1" /> のとき、<InlineMath math="\Gamma_q(x) = (1-q)^{1-x}(q;q)_\infty/(q^x;q)_\infty" /> を使って <InlineMath math="\Gamma_q(3)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Gamma_q(1) = 1" /> と <InlineMath math="\Gamma_q(x+1) = [x]_q\Gamma_q(x)" /> より、<InlineMath math="\Gamma_q(3) = [2]_q[1]_q = 1+q" /> である。<InlineMath math="q \to 1" /> で <InlineMath math="2! = 2" /> になる（Example 6.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="y = 1/x" /> が第2パンルヴェ方程式 <InlineMath math="y'' = 2y^3 + xy + \alpha" /> の解となる定数 <InlineMath math="\alpha" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y'' = 2/x^3" />、<InlineMath math="2y^3 + xy = 2/x^3 + 1" /> である。したがって <InlineMath math="\alpha = -1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>重み <InlineMath math="e^{-x}e^{xt}" />（<InlineMath math="x > 0" />、<InlineMath math="t < 1" />）のモニックな直交多項式の係数は <InlineMath math="\alpha_n = (2n+1)/(1-t)" />、<InlineMath math="\beta_n = n^2/(1-t)^2" /> である。これらが戸田格子の方程式を満たすことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha_n' = (2n+1)/(1-t)^2" /> で、<InlineMath math="\beta_{n+1} - \beta_n = (2n+1)/(1-t)^2" /> と一致する。また <InlineMath math="\beta_n' = 2n^2/(1-t)^3" /> で、<InlineMath math="\beta_n(\alpha_n - \alpha_{n-1}) = 2n^2/(1-t)^3" /> と一致する（Theorem 6.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="|q| < 1" />、<InlineMath math="|b| < 1" />、<InlineMath math="|c/(ab)| < 1" /> で、<InlineMath math="c" /> は <InlineMath math="q^{-m}" />（<InlineMath math="m \ge 0" />）の形でないとする。ハイネの変換公式と <InlineMath math="q" /> 二項定理を使って、次の <InlineMath math="q" /> ガウスの和公式を証明せよ。ここで <InlineMath math="z = c/(ab)" /> とし、<InlineMath math="c/b" /> は <InlineMath math="q^{-m}" /> の形でないとする。</p>
                    <BlockMath math="{}_2\phi_1(a,b;c;q,z) = \frac{(c/a;q)_\infty\,(c/b;q)_\infty}{(c;q)_\infty\,(z;q)_\infty}" />
                    <ExerciseSolution>
                        <p>ハイネの変換公式（Theorem 6.1-2）で <InlineMath math="z = c/(ab)" /> とすると <InlineMath math="az = c/b" /> である。右辺の級数は <InlineMath math="{}_2\phi_1(c/b, z; c/b; q, b)" /> となり、同じ因子が約されて <InlineMath math="{}_1\phi_0(z;-;q,b)" /> になる。<InlineMath math="q" /> 二項定理より、その値は</p>
                        <BlockMath math="\frac{(zb;q)_\infty}{(b;q)_\infty} = \frac{(c/a;q)_\infty}{(b;q)_\infty}" />
                        <p>である。変換公式の係数 <InlineMath math="(b;q)_\infty(c/b;q)_\infty/\bigl((c;q)_\infty(z;q)_\infty\bigr)" /> を掛けると、<InlineMath math="(b;q)_\infty" /> が約されて結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>第1パンルヴェ方程式 <InlineMath math="y'' = 6y^2 + x" /> は有理関数の解をもたないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>有理関数の解 <InlineMath math="y" /> があるとする。<InlineMath math="y = 0" /> は解でないので、<InlineMath math="x \to \infty" /> で <InlineMath math="y \sim Cx^m" />（<InlineMath math="C \ne 0" />、<InlineMath math="m" /> は整数）と書ける。このとき <InlineMath math="y'' = O(x^{m-2})" /> である。<InlineMath math="m \ge 1" /> ならば <InlineMath math="6y^2" /> の大きさは <InlineMath math="x^{2m}" /> で、<InlineMath math="x" /> と <InlineMath math="y''" /> より大きいので、方程式は成り立たない。<InlineMath math="m \le 0" /> ならば <InlineMath math="6y^2 = O(1)" />、<InlineMath math="y'' = O(x^{-2})" /> なので、右辺の <InlineMath math="x" /> と釣り合う項がない。いずれも矛盾である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>台がコンパクトな無限集合である測度 <InlineMath math="\mu" /> をとり、重み <InlineMath math="e^{xt}d\mu(x)" /> のモニックな直交多項式 <InlineMath math="p_n" /> のノルムの2乗を <InlineMath math="h_n(t)" /> とする。<InlineMath math="n \ge 1" /> で次の式が成り立つことを証明せよ。</p>
                    <BlockMath math="(\log h_n)'' = \frac{h_{n+1}}{h_n} - \frac{h_n}{h_{n-1}}" />
                    <ExerciseSolution>
                        <p><InlineMath math="h_n = \int p_n^2e^{xt}d\mu > 0" /> を <InlineMath math="t" /> で微分する。<InlineMath math="p_n" /> はモニックなので <InlineMath math="\partial_tp_n" /> は <InlineMath math="n" /> 次未満で、<InlineMath math="p_n" /> と直交する。したがって <InlineMath math="h_n' = \int xp_n^2e^{xt}d\mu = \alpha_nh_n" />、すなわち <InlineMath math="(\log h_n)' = \alpha_n" /> である。次に戸田格子の方程式 <InlineMath math="\alpha_n' = \beta_{n+1} - \beta_n" /> を使う（Theorem 6.3-2）。<InlineMath math="\beta_n = h_n/h_{n-1}" /> を代入すれば結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
