import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_18_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>平均 <InlineMath math="1" /> のポアソン分布のレート関数を、<InlineMath math="x > 0" /> について求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Lambda(\lambda) = e^{\lambda} - 1" /> である。<InlineMath math="\lambda x - \Lambda(\lambda)" /> は <InlineMath math="e^{\lambda} = x" /> で最大になるので、<InlineMath math="I(x) = x \log x - x + 1" /> である（Definition 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p>大偏差原理の定義と、良いレート関数の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>下半連続な <InlineMath math="I" /> について、すべての閉集合 <InlineMath math="F" /> で上極限が <InlineMath math="\displaystyle -\inf_F I" /> 以下、すべての開集合 <InlineMath math="G" /> で下極限が <InlineMath math="\displaystyle -\inf_G I" /> 以上となることである。ここで上極限と下極限は、確率の対数を <InlineMath math="n" /> で割ったものについてとる。すべての <InlineMath math="\{ I \leq a \}" /> がコンパクトなとき、良いレート関数という（Definition 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p>3点集合で <InlineMath math="\mu" /> を一様分布、<InlineMath math="\nu = (1/2, 1/2, 0)" /> とするとき、<InlineMath math="H(\nu \mid \mu)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>定義より <InlineMath math="H = 2 \times \frac12 \log \frac{1/2}{1/3} = \log \frac32" /> である（Definition 5.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="X_i = \pm 1" /> を等確率でとる。レート関数の <InlineMath math="x = 1" /> での値を求め、<InlineMath math="P(S_n/n \geq 1)" /> の正確な値と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="-1 < x < 1" /> でのレート関数は <InlineMath math="\frac{1+x}{2} \log(1+x) + \frac{1-x}{2} \log(1-x)" /> である。<InlineMath math="x = 1" /> では、<InlineMath math="I(1) = -\log P(X_1 = 1) = \log 2" /> となる。一方 <InlineMath math="P(S_n/n \geq 1) = 2^{-n}" /> だから、<InlineMath math="\frac1n \log P = -\log 2" /> で一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="Z_n" /> が <InlineMath math="N(0, 1/n)" /> に従うとき、<InlineMath math="|Z_n|" /> の大偏差原理のレート関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z_n" /> は、標準正規変数の標本平均と同じ分布をもち、レート関数は <InlineMath math="x^2/2" /> である。<InlineMath math="f(x) = |x|" /> は連続だから、縮約原理より（Theorem 5.2-1）、<InlineMath math="y \geq 0" /> で <InlineMath math="J(y) = y^2/2" />、<InlineMath math="y < 0" /> で <InlineMath math="J(y) = \infty" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="U" /> を <InlineMath math="[0,1]" /> の一様変数とする。次の極限を求めよ。</p>
                    <BlockMath math="\lim_{n \to \infty} \frac1n \log E \big[ e^{n (3U - 2U^2)} \big]" />
                    <ExerciseSolution>
                        <p>ヴァラダンの補題より、極限は <InlineMath math="[0,1]" /> 上の <InlineMath math="3x - 2x^2" /> の最大値である（Theorem 5.3-1）。最大点は <InlineMath math="x = 3/4" /> で、値は <InlineMath math="9/8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="N_n" /> が平均 <InlineMath math="cn" />（<InlineMath math="c > 0" />）のポアソン分布に従う。<InlineMath math="Z_n = N_n/n" /> の大偏差原理とレート関数を、ゲルトナー＝エリスの定理で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\frac1n \log E e^{n \lambda Z_n} = c (e^{\lambda} - 1)" /> で、すべての点で微分可能である。よって大偏差原理が成り立つ（Theorem 5.4-2）。レート関数は <InlineMath math="x > 0" /> で <InlineMath math="x \log(x/c) - x + c" />、<InlineMath math="x = 0" /> で <InlineMath math="c" />、<InlineMath math="x < 0" /> で <InlineMath math="\infty" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>独立同分布な <InlineMath math="X_i" /> がすべての <InlineMath math="\lambda" /> で有限なモーメント母関数をもち、<InlineMath math="m < x" /> かつ <InlineMath math="P(X_1 > x) > 0" /> とする。次を示せ。</p>
                    <BlockMath math="\lim_{n \to \infty} \frac1n \log P\Big( \frac{S_n}{n} \geq x \Big) = -I(x)" />
                    <ExerciseSolution>
                        <p>上からは、クラメールの定理の上界と <InlineMath math="[x, \infty)" /> 上の <InlineMath math="I" /> の単調性より、上極限は <InlineMath math="-I(x)" /> 以下である（Theorem 5.1-1）。</p>
                        <p className="mt-2">下からは、開集合 <InlineMath math="(x, \infty)" /> に下界を使うと、下極限は <InlineMath math="\displaystyle -\inf_{y > x} I(y)" /> 以上である（Theorem 5.1-2）。<InlineMath math="x < y < z" /> で <InlineMath math="P(X_1 > z) > 0" /> となる <InlineMath math="z > x" /> があり、<InlineMath math="[m, z)" /> 上で <InlineMath math="I" /> は有限である。実際、<InlineMath math="\lambda \geq 0" /> で <InlineMath math="\lambda y - \Lambda(\lambda) \leq -\log P(X_1 > y)" /> である。有限な凸関数は開区間で連続だから、<InlineMath math="\displaystyle \inf_{y > x} I(y) = I(x)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p>有限集合 <InlineMath math="\Sigma" /> 上の確率分布 <InlineMath math="\mu" />（すべての点で正）と関数 <InlineMath math="f" /> について、次を示せ。右辺の最大値は <InlineMath math="\Sigma" /> 上の確率分布 <InlineMath math="\nu" /> についてとる。</p>
                    <BlockMath math="\log \sum_i \mu(i) e^{f(i)} = \max_{\nu} \Big( \sum_i \nu(i) f(i) - H(\nu \mid \mu) \Big)" />
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle Z = \sum \mu(i) e^{f(i)}" /> とし、<InlineMath math="\mu_f(i) = \mu(i) e^{f(i)} / Z" /> とする。直接の計算で、任意の <InlineMath math="\nu" /> について</p>
                        <BlockMath math="\sum_i \nu(i) f(i) - H(\nu \mid \mu) = \log Z - H(\nu \mid \mu_f)" />
                        <p className="mt-2">となる。相対エントロピーは非負で、<InlineMath math="\nu = \mu_f" /> のときに限り <InlineMath math="0" /> である（Proposition 5.5-1）。よって最大値は <InlineMath math="\log Z" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p>有限個の値をとる <InlineMath math="f(X_j)" /> の標本平均について、相対エントロピーによるレート関数 <InlineMath math="J" /> と、クラメール変換 <InlineMath math="I" /> が一致することを示せ。</p>
                    <BlockMath math="J(x) = \inf \Big\{ H(\nu \mid \mu) : \sum_i \nu(i) f(i) = x \Big\}" />
                    <ExerciseSolution>
                        <p><InlineMath math="f(X_j)" /> は有界なので、すべての <InlineMath math="\lambda" /> でモーメント母関数は有限である。クラメールの定理より、標本平均はレート関数 <InlineMath math="I" /> の大偏差原理を満たす（Theorem 5.1-1、Theorem 5.1-2）。一方、サノフの定理と縮約原理より、同じ列はレート関数 <InlineMath math="J" /> の大偏差原理を満たす（Corollary 5.5-1）。</p>
                        <p className="mt-2">大偏差原理のレート関数は一通りに定まるので、<InlineMath math="I = J" /> である（Proposition 5.2-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
