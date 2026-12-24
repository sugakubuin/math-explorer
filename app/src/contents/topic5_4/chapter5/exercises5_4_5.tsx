import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_4_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>計量 <InlineMath math="\tilde g = u^{4/(n-2)}g" /> のスカラー曲率は、<InlineMath math="\tilde s = u^{-(n+2)/(n-2)}(-a_n\Delta u + su)" />（<InlineMath math="a_n = \dfrac{4(n-1)}{n-2}" />）で与えられる。単位球面 <InlineMath math="S^3" /> の計量 <InlineMath math="g_0" />（<InlineMath math="s = 6" />）に対して、定数 <InlineMath math="u = \sqrt2" /> を使い、半径 <InlineMath math="2" /> の球面の計量 <InlineMath math="\tilde g = 4g_0" /> のスカラー曲率を求めよ。（Corollary 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 3" /> で、<InlineMath math="\dfrac{4}{n-2} = 4" /> なので、<InlineMath math="\tilde g = u^4g_0 = 4g_0" /> で、<InlineMath math="u = \sqrt2" /> である。<InlineMath math="u" /> は定数なので <InlineMath math="\Delta u = 0" /> で、次を得る。</p>
                        <BlockMath math="\tilde s = u^{-5}\cdot su = su^{-4} = \frac64 = \frac32" />
                        <p>これは、半径 <InlineMath math="2" /> の 3 次元球面のスカラー曲率 <InlineMath math="\dfrac{6}{2^2} = \dfrac32" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>共形ラプラシアン <InlineMath math="L_g = -a_n\Delta + s" /> の最小固有値 <InlineMath math="\mu_1" /> を、単位球面 <InlineMath math="S^4" /> と、平坦なトーラス <InlineMath math="T^3" /> について求め、それぞれの符号から、ヤマベ定数 <InlineMath math="Y(M, [g])" /> の符号を答えよ。ただし、<InlineMath math="S^4" /> のスカラー曲率は <InlineMath math="12" /> で、ラプラシアンの最小固有値は <InlineMath math="0" />（定数関数）である。（Proposition 5.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^4" />（<InlineMath math="n = 4" />）では、<InlineMath math="a_4 = \dfrac{4\cdot3}{2} = 6" /> で、<InlineMath math="L_g = -6\Delta + 12" /> である。定数関数に対して <InlineMath math="L_g1 = 12" /> で、他の固有関数では、<InlineMath math="-\Delta" /> の固有値が正なので、固有値は <InlineMath math="12" /> より大きい。したがって、<InlineMath math="\mu_1 = 12>0" /> で、ヤマベ定数は正である。</p>
                        <p><InlineMath math="T^3" />（<InlineMath math="n = 3" />）では、<InlineMath math="a_3 = 8" />、<InlineMath math="s = 0" /> で、<InlineMath math="L_g = -8\Delta" /> である。定数関数に対して <InlineMath math="L_g1 = 0" /> で、<InlineMath math="-\Delta\ge0" /> なので、<InlineMath math="\mu_1 = 0" /> である。したがって、ヤマベ定数は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>定スカラー曲率をもつ閉じた多様体では、<InlineMath math="Q_g(1) = s\cdot\mathrm{Vol}(M, g)^{2/n}" /> である。単位球面 <InlineMath math="S^4" />（<InlineMath math="s = 12" />、体積 <InlineMath math="\dfrac{8\pi^2}{3}" />）について、<InlineMath math="Q_g(1)" /> を数値で求めよ。また、<InlineMath math="S^3" />（<InlineMath math="s = 6" />、体積 <InlineMath math="2\pi^2" />）の値 <InlineMath math="43.82" /> と比べて、次元とともにどう変わるか答えよ。（Proposition 5.2-1、Theorem 5.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = 1" /> を代入すると、<InlineMath math="\displaystyle Q_g(1) = \frac{s\,\mathrm{Vol}}{\mathrm{Vol}^{(n-2)/n}} = s\,\mathrm{Vol}^{2/n}" /> である。<InlineMath math="n = 4" /> では、<InlineMath math="\mathrm{Vol} = \dfrac{8\pi^2}{3} = 26.32" /> で、<InlineMath math="\mathrm{Vol}^{1/2} = 5.130" /> なので、<InlineMath math="Q_g(1) = 12\times5.130 = 61.56" /> である。</p>
                        <p><InlineMath math="S^3" /> の値は <InlineMath math="43.82" /> だったので、次元が上がると、<InlineMath math="Y(S^n)" /> は大きくなる（<InlineMath math="S^3" />、<InlineMath math="S^4" /> で、順に <InlineMath math="43.82" />、<InlineMath math="61.56" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{R}^3" /> 上で <InlineMath math="u(x) = (1 + |x|^2)^{-1/2}" /> とし、<InlineMath math="g = u^4\delta" /> とする。<InlineMath math="\Delta u = -3(1 + |x|^2)^{-5/2}" /> を使って、<InlineMath math="g" /> のスカラー曲率が定数 <InlineMath math="24" /> であることを示せ。また、この <InlineMath math="g" /> が、半径 <InlineMath math="\dfrac12" /> の球面の計量であることを説明せよ。（Corollary 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 3" /> では、<InlineMath math="a_3 = 8" /> で、<InlineMath math="\delta" /> のスカラー曲率は <InlineMath math="0" /> なので、<InlineMath math="\tilde s = u^{-5}(-8\Delta u)" /> である。<InlineMath math="-8\Delta u = 24(1 + |x|^2)^{-5/2} = 24u^5" /> なので、<InlineMath math="\tilde s = 24" /> である。</p>
                        <p>半径 <InlineMath math="r" /> の 3 次元球面のスカラー曲率は <InlineMath math="6/r^2" /> で、<InlineMath math="6/r^2 = 24" /> から <InlineMath math="r = \dfrac12" /> である。実際、<InlineMath math="g = (1 + |x|^2)^{-2}\delta = \dfrac14\cdot\dfrac{4}{(1 + |x|^2)^2}\delta" /> で、<InlineMath math="\dfrac{4}{(1 + |x|^2)^2}\delta" /> は、単位球面 <InlineMath math="S^3" /> の、ステレオ射影による計量なので、<InlineMath math="g" /> はその <InlineMath math="\dfrac14" /> 倍で、半径 <InlineMath math="\dfrac12" /> の球面の計量である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\mathbb{R}^4" /> 上で <InlineMath math="u(x) = (1 + |x|^2)^{-1}" /> とし、<InlineMath math="g = u^2\delta" /> とする。<InlineMath math="\Delta u = -8(1 + |x|^2)^{-3}" /> を使って、<InlineMath math="g" /> のスカラー曲率を求めよ。また、その値が、どのような球面に対応するか答えよ。（Corollary 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 4" /> では、<InlineMath math="\dfrac{4}{n-2} = 2" /> で、<InlineMath math="a_4 = 6" />、<InlineMath math="\dfrac{n+2}{n-2} = 3" /> なので、<InlineMath math="\tilde s = u^{-3}(-6\Delta u) = u^{-3}\cdot48(1 + |x|^2)^{-3} = 48" /> である。</p>
                        <p>半径 <InlineMath math="r" /> の 4 次元球面のスカラー曲率は <InlineMath math="\dfrac{12}{r^2}" /> で、<InlineMath math="\dfrac{12}{r^2} = 48" /> から <InlineMath math="r = \dfrac12" /> である。実際、<InlineMath math="g = (1 + |x|^2)^{-2}\delta" /> は、単位球面の計量 <InlineMath math="\dfrac{4}{(1 + |x|^2)^2}\delta" /> の <InlineMath math="\dfrac14" /> 倍で、半径 <InlineMath math="\dfrac12" /> の球面である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>積多様体 <InlineMath math="S^2(1)\times S^1(L)" />（<InlineMath math="S^2" /> は単位球面、<InlineMath math="S^1" /> は長さ <InlineMath math="L" /> の円周）のスカラー曲率は <InlineMath math="2" /> で、体積は <InlineMath math="4\pi L" /> である。<InlineMath math="Q_g(1) = 2(4\pi L)^{2/3}" /> が、<InlineMath math="Y(S^3) = 43.82" /> より小さくなるような <InlineMath math="L" /> の範囲を求めよ。このとき、<InlineMath math="Y(M, [g])" /> について何がいえるか答えよ。（Example 5.3-5）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2(4\pi L)^{2/3}<43.82" /> は、<InlineMath math="(4\pi L)^{2/3}<21.91" />、すなわち <InlineMath math="4\pi L<21.91^{3/2} = 102.6" /> と同値で、<InlineMath math="L<\dfrac{102.6}{4\pi} = 8.16" /> である。</p>
                        <p><InlineMath math="L<8.16" /> のとき、<InlineMath math="Y(M, [g])\le Q_g(1)<Y(S^3)" /> なので、ヤマベ定数は球面の値より真に小さく、これは、オーバンの不等式 <InlineMath math="Y(M, [g])\le Y(S^3)" /> の、等号が成り立たない場合である。このとき、ヤマベ問題の解が存在する（Theorem 5.2-2 の条件 <InlineMath math="Y<Y(S^n)" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>質量 <InlineMath math="m = 2" /> のシュワルツシルト計量 <InlineMath math="g = u^4\delta" />（<InlineMath math="\mathbb{R}^3\setminus\{0\}" /> 上、<InlineMath math="u = 1 + \dfrac{m}{2|x|}" />）で、極小な球面（地平面）の半径 <InlineMath math="|x|" /> と、その面積を求め、面積が <InlineMath math="16\pi m^2" /> に一致することを確かめよ。（Example 5.4-2）</p>
                    <ExerciseSolution>
                        <p>球面 <InlineMath math="\{|x| = r\}" /> の面積は、<InlineMath math="A(r) = 4\pi u^4r^2" /> で、<InlineMath math="u^2r = \dfrac{(r + m/2)^2}{r}" /> の導関数は、<InlineMath math="\dfrac{(r + m/2)(r - m/2)}{r^2}" /> である。地平面は <InlineMath math="r = \dfrac m2 = 1" /> で、<InlineMath math="u = 1 + \dfrac{2}{2} = 2" /> である。</p>
                        <p>面積は、<InlineMath math="A = 4\pi\cdot2^4\cdot1^2 = 64\pi = 201.06" /> で、<InlineMath math="16\pi m^2 = 16\pi\cdot4 = 64\pi" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>計量 <InlineMath math="\tilde g = u^{4/(n-2)}g" /> のとき、共形ラプラシアンが <InlineMath math="L_{\tilde g}v = u^{-(n+2)/(n-2)}L_g(uv)" /> を満たすことを認めて、ヤマベ汎関数 <InlineMath math="Q_g(w) = \dfrac{\int(a_n|\nabla w|^2 + sw^2)\mathrm{vol}_g}{\bigl(\int|w|^p\mathrm{vol}_g\bigr)^{2/p}}" />（<InlineMath math="p = \dfrac{2n}{n-2}" />）が、<InlineMath math="Q_{\tilde g}(v) = Q_g(uv)" /> を満たすことを証明せよ。（Proposition 5.3-1）</p>
                    <ExerciseSolution>
                        <p>部分積分により、<InlineMath math="\displaystyle\int(a_n|\nabla w|^2 + sw^2)\mathrm{vol}_g = \int wL_gw\,\mathrm{vol}_g" /> である。<InlineMath math="\mathrm{vol}_{\tilde g} = u^p\mathrm{vol}_g" /> で、<InlineMath math="p - \dfrac{n+2}{n-2} = 1" /> に注意すると、分子について次を得る。</p>
                        <BlockMath math="\begin{aligned}\int vL_{\tilde g}v\,\mathrm{vol}_{\tilde g} &= \int vu^{-\frac{n+2}{n-2}}L_g(uv)\,u^p\mathrm{vol}_g\\ &= \int(uv)L_g(uv)\,\mathrm{vol}_g\end{aligned}" />
                        <p>分母について、<InlineMath math="\displaystyle\int|v|^p\mathrm{vol}_{\tilde g} = \int|uv|^p\mathrm{vol}_g" /> である。したがって、<InlineMath math="Q_{\tilde g}(v) = Q_g(uv)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>シュワルツシルト計量 <InlineMath math="g = u^4\delta" />（<InlineMath math="u = 1 + \dfrac{m}{2r}" />、<InlineMath math="m>0" />）で、中心が原点の球面 <InlineMath math="\{|x| = r\}" /> の面積 <InlineMath math="A(r)" /> が、<InlineMath math="r = \dfrac m2" /> で最小となることを証明し、最小値が <InlineMath math="16\pi m^2" /> であることを示せ。（Example 5.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A(r) = 4\pi u^4r^2 = 4\pi(u^2r)^2" /> で、<InlineMath math="u^2r = \dfrac{(r + m/2)^2}{r} = r + m + \dfrac{m^2}{4r}" /> である。</p>
                        <p>算術幾何平均の不等式により、<InlineMath math="r + \dfrac{m^2}{4r}\ge2\sqrt{\dfrac{m^2}{4}} = m" /> で、等号は <InlineMath math="r = \dfrac{m^2}{4r}" />、すなわち <InlineMath math="r = \dfrac m2" /> のときに限る。したがって、<InlineMath math="u^2r\ge2m" /> で、<InlineMath math="A(r)\ge4\pi(2m)^2 = 16\pi m^2" /> である。</p>
                        <p>等号は <InlineMath math="r = \dfrac m2" /> のときに限るので、<InlineMath math="A(r)" /> は、<InlineMath math="r = \dfrac m2" /> で最小値 <InlineMath math="16\pi m^2" /> をとる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="n\ge3" /> で、<InlineMath math="\mathbb{R}^n" /> 上の滑らかな関数 <InlineMath math="u>0" /> が、<InlineMath math="\Delta u\le0" /> を満たし、<InlineMath math="|x|\to\infty" /> で <InlineMath math="u\to1" /> とする。このとき、<InlineMath math="u\ge1" /> で、<InlineMath math="u\not\equiv1" /> ならば、<InlineMath math="u>1" /> であることを示せ。さらに、<InlineMath math="u = 1 + A|x|^{2-n} + O(|x|^{1-n})" />、<InlineMath math="\partial_ru = -(n-2)A|x|^{1-n} + O(|x|^{-n})" /> の形の展開をもつなら、<InlineMath math="u\not\equiv1" /> のとき <InlineMath math="A>0" /> であることを示せ。（Theorem 5.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon>0" /> に対し、<InlineMath math="R" /> を十分大きくとると、<InlineMath math="|x| = R" /> 上で <InlineMath math="u>1 - \varepsilon" /> である。<InlineMath math="u" /> は優調和なので、最小値原理により、球 <InlineMath math="\{|x|\le R\}" /> で、<InlineMath math="\displaystyle u\ge\min_{|x| = R}u>1 - \varepsilon" /> である。<InlineMath math="R\to\infty" />、<InlineMath math="\varepsilon\to0" /> とすると、<InlineMath math="u\ge1" /> である。</p>
                        <p>ある点 <InlineMath math="x_0" /> で <InlineMath math="u(x_0) = 1" /> とすると、<InlineMath math="u" /> は優調和関数が内点で最小値をとるので、強い最小値原理により、<InlineMath math="\mathbb{R}^n" /> 全体で <InlineMath math="u\equiv1" /> である。したがって、<InlineMath math="u\not\equiv1" /> ならば、<InlineMath math="u>1" /> である。</p>
                        <p><InlineMath math="A" /> については、球 <InlineMath math="B_r" /> での発散定理から、<InlineMath math="\displaystyle\int_{B_r}\Delta u = \int_{S_r}\partial_ru\to-(n-2)\omega_{n-1}A" /> (<InlineMath math="r\to\infty" />) である。したがって、<InlineMath math="\displaystyle A = \dfrac{1}{(n-2)\omega_{n-1}}\displaystyle\int_{\mathbb{R}^n}(-\Delta u)\ge0" /> である。<InlineMath math="\Delta u\equiv0" /> なら、<InlineMath math="u" /> は有界な調和関数で、リウヴィルの定理により定数、すなわち <InlineMath math="u\equiv1" /> である。したがって、<InlineMath math="u\not\equiv1" /> なら <InlineMath math="-\Delta u\ge0" /> で、<InlineMath math="-\Delta u\not\equiv0" /> なので、積分は正で、<InlineMath math="A>0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
