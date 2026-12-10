import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_2_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>関数族が正規族であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>領域 <InlineMath math="D" /> 上の正則関数の族 <InlineMath math="\mathcal{F}" /> の任意の列が、<InlineMath math="D" /> で広義一様収束する部分列をもつことである（Definition 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>リーマンの写像定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{C}" /> でない単連結領域 <InlineMath math="D" /> と <InlineMath math="a \in D" /> に対し、双正則写像 <InlineMath math="f : D \to \mathbb{D}" /> で <InlineMath math="f(a) = 0" />、<InlineMath math="f'(a) > 0" /> となるものがただ1つ存在する（Theorem 4.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="0, 1, \infty" /> をそれぞれ <InlineMath math="1, i, -1" /> に写すメビウス変換の個数と、理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>ちょうど1つである。相異なる3点の像を指定するとメビウス変換は一意に定まる（Theorem 4.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="0, 1, \infty" /> をそれぞれ <InlineMath math="-1, -i, 1" /> に写すメビウス変換を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T(z) = (az+b)/(cz+d)" /> とする。<InlineMath math="T(\infty) = a/c = 1" />、<InlineMath math="T(0) = b/d = -1" /> より <InlineMath math="T(z) = (z - k)/(z + k)" />（<InlineMath math="k" /> は定数）の形である。<InlineMath math="T(1) = (1-k)/(1+k) = -i" /> より <InlineMath math="k = (1+i)/(1-i) = i" /> である。よって</p>
                        <BlockMath math="T(z) = \frac{z - i}{z + i}" />
                        <p>で、ケーリー変換である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>帯 <InlineMath math="\{0 < \mathrm{Re}\,z < 1\}" /> から単位円板への双正則写像を1つ構成せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="w_1 = \pi i z" /> は帯を <InlineMath math="\{0 < \mathrm{Im}\,w_1 < \pi\}" /> に写す。<InlineMath math="w_2 = e^{w_1}" /> は上半平面に写し、<InlineMath math="(w_2 - i)/(w_2 + i)" /> は円板に写す。合成して</p>
                        <BlockMath math="f(z) = \frac{e^{\pi iz} - i}{e^{\pi iz} + i}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="\mathbb{D}" /> 上の正則関数で <InlineMath math="\displaystyle f(z) = \sum a_n z^n" />、<InlineMath math="|a_n| \le n" /> を満たすものの全体は正規族であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|z| \le r < 1" /> で</p>
                        <BlockMath math="|f(z)| \le \sum_{n=0}^\infty n r^n = \frac{r}{(1-r)^2}" />
                        <p>である（<InlineMath math="a_0 = 0" /> となる）。よって局所一様有界で、Theorem 4.3-3 より正規族である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>実軸の <InlineMath math="x < -1" /> で <InlineMath math="0" />、<InlineMath math="-1 < x < 1" /> で <InlineMath math="1" />、<InlineMath math="x > 1" /> で <InlineMath math="0" /> をとる上半平面の有界な調和関数を求め、<InlineMath math="z = i" /> での値を計算せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 4.6-2 より</p>
                        <BlockMath math="u(z) = \frac{\arg(z-1) - \arg(z+1)}{\pi}" />
                        <p>である。<InlineMath math="z = i" /> では <InlineMath math="\arg(i-1) = 3\pi/4" />、<InlineMath math="\arg(i+1) = \pi/4" /> なので <InlineMath math="u(i) = 1/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="f_n" /> が領域 <InlineMath math="D" /> で局所一様有界な正則関数の列で、<InlineMath math="D" /> 内に集積点をもつ集合 <InlineMath math="E" /> の各点で収束するならば、<InlineMath math="D" /> で広義一様収束することを証明せよ。</p>
                    <ExerciseSolution>
                        <p>収束しないと仮定すると、あるコンパクト集合 <InlineMath math="K" />、<InlineMath math="\varepsilon > 0" />、2つの部分列で、<InlineMath math="K" /> 上の差の最大値が <InlineMath math="\varepsilon" /> 以上となるものがある。モンテルの定理（Theorem 4.3-3）より、両方からさらに部分列をとると、それぞれ正則関数 <InlineMath math="g, h" /> に広義一様収束し、<InlineMath math="\displaystyle \max_K|g - h| \ge \varepsilon" /> である。しかし <InlineMath math="E" /> 上では元の列が収束するので <InlineMath math="g = h" /> が <InlineMath math="E" /> で成り立つ。一致の定理より <InlineMath math="g = h" /> となり矛盾する。したがって広義一様コーシー列であり、収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="D" /> を有界領域、<InlineMath math="a \in D" />、<InlineMath math="f : D \to D" /> を正則で <InlineMath math="f(a) = a" /> とする。<InlineMath math="|f'(a)| \le 1" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 回の合成 <InlineMath math="f_n = f \circ \cdots \circ f" /> は <InlineMath math="D" /> に値をとるので、<InlineMath math="D" /> の有界性から一様有界である。<InlineMath math="f(a) = a" /> と合成の微分則より <InlineMath math="f_n'(a) = f'(a)^n" /> である。<InlineMath math="a" /> を中心とする閉円板 <InlineMath math="\overline{D(a,r)} \subset D" /> と <InlineMath math="|f_n| \le M" /> に対し、コーシーの評価より</p>
                        <BlockMath math="|f'(a)|^n = |f_n'(a)| \le \frac{M}{r}" />
                        <p>がすべての <InlineMath math="n" /> で成り立つ。<InlineMath math="|f'(a)| > 1" /> なら左辺は発散するので、<InlineMath math="|f'(a)| \le 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>同心円環 <InlineMath math="\{r < |z| < 1\}" /> と穴あき円板 <InlineMath math="\{0 < |z| < 1\}" />（<InlineMath math="0 < r < 1" />）は双正則でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>双正則写像 <InlineMath math="f : \{0 < |z| < 1\} \to \{r < |z| < 1\}" /> があるとする。<InlineMath math="f" /> は有界なので原点は除去可能で、<InlineMath math="f" /> は <InlineMath math="\mathbb{D}" /> の正則関数に延びる。<InlineMath math="f(0) = b" /> は像の閉包にある。<InlineMath math="b" /> が円環の内部の点なら、<InlineMath math="b = f(c)" />（<InlineMath math="c \ne 0" />）で、<InlineMath math="0" /> の近傍と <InlineMath math="c" /> の近傍の像はともに <InlineMath math="b" /> の近傍を含むから、<InlineMath math="f" /> の単射性に反する。<InlineMath math="b" /> が境界の点なら、開写像定理より <InlineMath math="f(\mathbb{D})" /> は <InlineMath math="b" /> の近傍を含み、円環の外の点を含むことになる。その点は <InlineMath math="0" /> 以外の点の像でもなく、<InlineMath math="b" /> でもないので矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
