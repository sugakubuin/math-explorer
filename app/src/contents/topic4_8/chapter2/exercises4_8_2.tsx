import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_8_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>ロジスティック写像 <InlineMath math="f_r(x) = rx(1-x)" /> の固定点と、それぞれが吸引的となる <InlineMath math="r" /> の範囲を述べよ。</p>
                    <ExerciseSolution>
                        <p>固定点は <InlineMath math="p_0 = 0" /> と <InlineMath math="p_r = 1-1/r" /> である。<InlineMath math="p_0" /> は <InlineMath math="0<r<1" /> で吸引的、<InlineMath math="p_r" /> は <InlineMath math="1<r<3" /> で吸引的である（Proposition 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>区間上の連続写像が最小周期 <InlineMath math="12" /> の周期点をもつとき、最小周期 <InlineMath math="8" />、<InlineMath math="10" />、<InlineMath math="20" /> の周期点が存在するかどうかを、それぞれ答えよ。</p>
                    <ExerciseSolution>
                        <p>シャルコフスキー順序で <InlineMath math="12 = 2^2\cdot3" /> は、<InlineMath math="2^2\cdot5 = 20" /> と <InlineMath math="2^3 = 8" /> より上位なので、周期 <InlineMath math="8" /> と <InlineMath math="20" /> の周期点は存在する。一方 <InlineMath math="10 = 2\cdot5" /> は <InlineMath math="2^2\cdot3" /> より上位なので、周期 <InlineMath math="10" /> の周期点が存在するとは限らない（Theorem 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>円周の向きを保つ同相写像の回転数の定義を述べ、それが有理数であることの特徴づけを述べよ。</p>
                    <ExerciseSolution>
                        <p>リフト <InlineMath math="F" /> に対し <InlineMath math="\displaystyle \rho(F) = \lim_{n\to\infty}\frac{F^n(x)-x}{n}" /> で、この極限は存在して <InlineMath math="x" /> によらない（Theorem 2.3-1）。<InlineMath math="\rho" /> が有理数であることは、周期点をもつことと同値である（Theorem 2.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="r = 3.5" /> のロジスティック写像 <InlineMath math="f_r" /> の周期2の軌道を求め、それが吸引的かどうか判定せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 2.1-2 より <InlineMath math="x_\pm = (4.5\pm\sqrt{4.5\cdot0.5})/7 = (4.5\pm1.5)/7" /> で、軌道は <InlineMath math="\{3/7,\ 6/7\}" /> である。実際 <InlineMath math="f(3/7) = 3.5\cdot\frac37\cdot\frac47 = \frac67" />、<InlineMath math="f(6/7) = 3.5\cdot\frac67\cdot\frac17 = \frac37" /> である。軌道の微分係数は <InlineMath math="-r^2+2r+4 = -12.25+7+4 = -1.25" /> で、<InlineMath math="|-1.25|>1" /> なので吸引的ではない（反発的）である。これは <InlineMath math="r = 3.5>1+\sqrt6\approx3.449" /> と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>テント写像 <InlineMath math="T" /> の <InlineMath math="T^3" /> の固定点をすべて求め、最小周期 <InlineMath math="3" /> の軌道を列挙せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T^3" /> は傾き <InlineMath math="\pm8" /> の8個の枝をもち、各枝が対角線とちょうど1回交わるので、固定点は8個である。<InlineMath math="T" /> の固定点は <InlineMath math="0,\ 2/3" /> である。次の8点が、<InlineMath math="T^3" /> の固定点である。</p>
                        <BlockMath math="0,\ \tfrac29,\ \tfrac27,\ \tfrac49,\ \tfrac47,\ \tfrac23,\ \tfrac67,\ \tfrac89" />
                        <p>実際 <InlineMath math="T(2/7) = 4/7,\ T(4/7) = 6/7,\ T(6/7) = 2/7" /> と <InlineMath math="T(2/9) = 4/9,\ T(4/9) = 8/9,\ T(8/9) = 2/9" /> である。最小周期3の軌道は <InlineMath math="\{2/7,4/7,6/7\}" /> と <InlineMath math="\{2/9,4/9,8/9\}" /> の2つである（Example 2.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>円周の写像のリフト <InlineMath math="F_\alpha(x) = x + \alpha + \dfrac{1}{4\pi}\sin(2\pi x)" />（Example 2.3-3）で、<InlineMath math="\alpha = 1/(4\pi)" /> のとき固定点を求め、回転数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_\alpha(x) = x" /> は <InlineMath math="\sin(2\pi x) = -4\pi\alpha = -1" /> と同値で、<InlineMath math="x = 3/4" /> が解である。固定点をもつので、Theorem 2.3-2 より <InlineMath math="\rho(F_\alpha) = 0" /> である。このとき <InlineMath math="F_\alpha'(3/4) = 1+\frac12\cos(3\pi/2) = 1" /> で、固定点は接触型である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>全シフト <InlineMath math="(\Sigma_2,\sigma)" /> について、最小周期 <InlineMath math="2" /> の周期点と最小周期 <InlineMath math="3" /> の周期点の個数を、それぞれ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma^n" /> の固定点は <InlineMath math="2^n" /> 個である（Proposition 2.4-1）。最小周期 <InlineMath math="2" /> の点は、<InlineMath math="\sigma^2" /> の固定点4個から <InlineMath math="\sigma" /> の固定点2個を除いた <InlineMath math="2" /> 個で、<InlineMath math="(0,1,0,1,\ldots)" /> と <InlineMath math="(1,0,1,0,\ldots)" /> である。最小周期 <InlineMath math="3" /> の点は <InlineMath math="8-2 = 6" /> 個で、2つの軌道からなる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>円周の向きを保つ同相写像のリフト <InlineMath math="F" /> と正整数 <InlineMath math="m" /> について、<InlineMath math="\rho(F^m) = m\rho(F)" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F^m" /> も向きを保つ同相写像のリフトである。Theorem 2.3-1 より、<InlineMath math="\rho(F^m)" /> は存在し、<InlineMath math="x" /> によらない。数列 <InlineMath math="((F^m)^n(x)-x)/n" /> は、数列 <InlineMath math="(F^{k}(x)-x)/k" /> の部分列 <InlineMath math="k = mn" /> を <InlineMath math="m" /> 倍したものに等しい。</p>
                        <BlockMath math="\frac{F^{mn}(x)-x}{n} = m\cdot\frac{F^{mn}(x)-x}{mn}" />
                        <p><InlineMath math="n\to\infty" /> で右辺は <InlineMath math="m\rho(F)" /> に収束する。左辺は <InlineMath math="\rho(F^m)" /> に収束するので、<InlineMath math="\rho(F^m) = m\rho(F)" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>テント写像 <InlineMath math="T" /> が、任意の正整数 <InlineMath math="n" /> に対して、最小周期 <InlineMath math="n" /> の周期点をもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T^n" /> は <InlineMath math="[0,1]" /> を <InlineMath math="2^n" /> 個の区間に分け、各区間上で傾き <InlineMath math="\pm2^n" /> の線形で、像が <InlineMath math="[0,1]" /> 全体となる。傾きの大きさが <InlineMath math="1" /> を超えるので、各区間で <InlineMath math="T^n(x)-x" /> は狭義単調で両端で異符号（または端点で零）となり、零点がちょうど1つある。したがって <InlineMath math="T^n" /> の固定点は <InlineMath math="2^n" /> 個である。</p>
                        <p>最小周期が <InlineMath math="n" /> の約数 <InlineMath math="d<n" /> である点の個数は、<InlineMath math="\displaystyle \sum_{d\le n/2}2^d\le2^{\lfloor n/2\rfloor+1}-2" /> 以下である。<InlineMath math="n\ge2" /> のとき <InlineMath math="2^n>2^{\lfloor n/2\rfloor+1}-2" /> なので、最小周期がちょうど <InlineMath math="n" /> の点が存在する。<InlineMath math="n = 1" /> では <InlineMath math="0" /> が固定点である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>全シフト <InlineMath math="(\Sigma_2,\sigma)" /> が、初期値への鋭敏な依存性をもつことを証明せよ。すなわち、ある <InlineMath math="\delta>0" /> があって、任意の <InlineMath math="x\in\Sigma_2" /> と任意の <InlineMath math="\varepsilon>0" /> に対し、<InlineMath math="d(x,y)<\varepsilon" /> を満たす <InlineMath math="y" /> と <InlineMath math="n\ge0" /> で、<InlineMath math="d(\sigma^n x,\sigma^n y)\ge\delta" /> となるものが存在する。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\delta = 1" /> とする。<InlineMath math="\varepsilon>0" /> に対し、<InlineMath math="2^{-k}<\varepsilon" /> となる <InlineMath math="k" /> をとる。<InlineMath math="y" /> を、<InlineMath math="x" /> の第 <InlineMath math="k" /> 成分だけを反転した列とする。<InlineMath math="x" /> と <InlineMath math="y" /> は、先頭の <InlineMath math="k" /> 成分で一致し、第 <InlineMath math="k" /> 成分で異なるので、<InlineMath math="d(x,y) = 2^{-k}<\varepsilon" /> である。一方 <InlineMath math="\sigma^kx" /> と <InlineMath math="\sigma^ky" /> は第0成分で異なるので、<InlineMath math="d(\sigma^kx,\sigma^ky) = 2^0 = 1 = \delta" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
