import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_8_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>局所中心多様体の定義を述べ、一般には一意でないことを、例とともに述べよ。</p>
                    <ExerciseSolution>
                        <p>中心部分空間に接する、局所不変なグラフ <InlineMath math="v = h(u)" />（<InlineMath math="h(0) = 0,\ Dh(0) = 0" />）である（Definition 4.1-1）。一意でない例として、<InlineMath math="\dot x = x^2,\ \dot y = -y" /> では、<InlineMath math="x<0" /> で <InlineMath math="y = Ce^{1/x}" />、<InlineMath math="x\ge0" /> で <InlineMath math="y = 0" /> が、任意の <InlineMath math="C" /> で中心多様体になる（Example 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>縮約原理の主張を述べ、安定性の判定への使い方を述べよ。</p>
                    <ExerciseSolution>
                        <p>原点の近くで、系は、縮約方程式 <InlineMath math="\dot u = Bu+g(u,h(u))" /> と、双曲型の線形系の直積と位相同値である（Theorem 4.2-1）。したがって、<InlineMath math="E^u = \{0\}" /> のとき、縮約方程式の原点が（漸近）安定ならばもとの系の原点も（漸近）安定で、縮約方程式の原点が不安定ならばもとの系の原点も不安定である（Corollary 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>共鳴項の定義を述べよ。また、<InlineMath math="(\lambda_1,\lambda_2) = (2,1)" /> のとき、<InlineMath math="x_2^2e_1" /> が共鳴項かどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p>単項式 <InlineMath math="x^me_j" /> が共鳴項であるとは <InlineMath math="\langle m,\lambda\rangle = \lambda_j" /> となることである（Definition 4.3-1）。<InlineMath math="x_2^2e_1" /> では <InlineMath math="m = (0,2)" />、<InlineMath math="\langle m,\lambda\rangle = 2\cdot1 = 2" /> で、<InlineMath math="\lambda_1 = 2" /> に等しいので共鳴項である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>系 <InlineMath math="\dot x = -x^3+xy,\ \dot y = -y+2x^2" /> の中心多様体 <InlineMath math="y = h(x)" /> を <InlineMath math="x^4" /> の項まで求め、縮約方程式から原点の安定性を判定せよ。</p>
                    <ExerciseSolution>
                        <p>不変性方程式は <InlineMath math="h'(x)(-x^3+xh) = -h+2x^2" /> である。<InlineMath math="h = a_2x^2+a_3x^3+a_4x^4+\cdots" /> とおく。左辺は <InlineMath math="h' = 2a_2x+\cdots" /> と <InlineMath math="-x^3+xh = (a_2-1)x^3+\cdots" /> の積で、<InlineMath math="x^4" /> から始まる。右辺は <InlineMath math="(2-a_2)x^2-a_3x^3-a_4x^4" /> である。</p>
                        <p><InlineMath math="x^2" /> の係数から <InlineMath math="a_2 = 2" />、<InlineMath math="x^3" /> の係数から <InlineMath math="a_3 = 0" />、<InlineMath math="x^4" /> の係数から <InlineMath math="2a_2(a_2-1) = -a_4" />、すなわち <InlineMath math="a_4 = -4" /> を得る。よって <InlineMath math="h = 2x^2-4x^4+\cdots" /> である。縮約方程式は次のとおりである。</p>
                        <BlockMath math="\dot x = -x^3+xh(x) = x^3-4x^5+\cdots" />
                        <p>最低次の項が <InlineMath math="+x^3" /> なので、原点は不安定である（Corollary 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>系 <InlineMath math="\dot x = -x^3+y^2,\ \dot y = -y+x^2" /> の原点が漸近安定であることを、縮約方程式を用いて示せ。</p>
                    <ExerciseSolution>
                        <p>線形化の固有値は <InlineMath math="0,-1" /> である。中心多様体を <InlineMath math="y = h(x) = a_2x^2+\cdots" /> とおくと、不変性方程式 <InlineMath math="h'(x)(-x^3+h^2) = -h+x^2" /> の <InlineMath math="x^2" /> の係数から <InlineMath math="a_2 = 1" /> を得る。縮約方程式は <InlineMath math="\dot x = -x^3+h(x)^2 = -x^3+x^4+\cdots" /> である。<InlineMath math="x" /> が十分小さいとき、<InlineMath math="-x^3" /> が <InlineMath math="x^4" /> より支配的なので、<InlineMath math="x\dot x<0" /> で、原点は縮約方程式で漸近安定である。Corollary 4.2-1 により、もとの系の原点も漸近安定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="(\lambda_1,\lambda_2) = (1,-1)" /> のとき、次数が <InlineMath math="3" /> 以下の共鳴項をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle m,\lambda\rangle = m_1-m_2" /> である。<InlineMath math="e_1" /> の項は <InlineMath math="m_1-m_2 = 1" />、<InlineMath math="e_2" /> の項は <InlineMath math="m_1-m_2 = -1" /> を満たす。次数 <InlineMath math="2" /> では <InlineMath math="m_1+m_2 = 2" /> と <InlineMath math="m_1-m_2 = \pm1" /> を同時に満たす整数解はない（偶奇が合わない）。次数 <InlineMath math="3" /> では、<InlineMath math="m = (2,1)" /> で <InlineMath math="m_1-m_2 = 1" />、<InlineMath math="m = (1,2)" /> で <InlineMath math="-1" /> となる。したがって共鳴項は <InlineMath math="x_1^2x_2e_1" /> と <InlineMath math="x_1x_2^2e_2" /> の2つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>標準形 <InlineMath math="\dot z = iz+(-1+3i)z|z|^2" /> を極座標で表し、原点の安定性を判定せよ。</p>
                    <ExerciseSolution>
                        <p>Example 4.3-3 により、<InlineMath math="c_1 = -1+3i" /> から <InlineMath math="\alpha = -1,\ \beta = 3,\ \omega = 1" /> で、<InlineMath math="\dot r = -r^3,\ \dot\theta = 1+3r^2" /> である。<InlineMath math="\dot r<0" /> なので <InlineMath math="r" /> は <InlineMath math="0" /> に収束し、原点は漸近安定である。解は、角速度 <InlineMath math="1+3r^2" /> で回りながら渦を巻く。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="\dot z = i\omega z+az^2+bz\bar z+c\bar z^2" />（<InlineMath math="\omega>0" />）の2次の項が、変数変換 <InlineMath math="z = w+\alpha w^2+\beta w\bar w+\gamma\bar w^2" /> で消せることを示し、<InlineMath math="\alpha,\beta,\gamma" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>固有値は <InlineMath math="\lambda_1 = i\omega" />（<InlineMath math="w" /> の方向）、<InlineMath math="\lambda_2 = -i\omega" />（<InlineMath math="\bar w" /> の方向）である。<InlineMath math="e_1" /> 方向の単項式 <InlineMath math="w^2,\ w\bar w,\ \bar w^2" /> に対する <InlineMath math="\langle m,\lambda\rangle-\lambda_1" /> は、それぞれ <InlineMath math="i\omega,\ -i\omega,\ -3i\omega" /> で、すべて <InlineMath math="0" /> でないので非共鳴項である。Theorem 4.3-1 の証明の公式 <InlineMath math="c = a/(\langle m,\lambda\rangle-\lambda_j)" /> より、</p>
                        <BlockMath math="\alpha = \frac{a}{i\omega},\qquad \beta = \frac{b}{-i\omega},\qquad \gamma = \frac{c}{-3i\omega}" />
                        <p>と選べば、2次の項はすべて消える。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>系 <InlineMath math="\dot u = Bu+g(u,v),\ \dot v = Cv+k(u,v)" /> で、すべての <InlineMath math="u" /> について <InlineMath math="k(u,0) = 0" /> が成り立つとする。このとき <InlineMath math="h\equiv0" /> は局所中心多様体を与えることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h\equiv0" /> は <InlineMath math="h(0) = 0,\ Dh(0) = 0" /> を満たす。グラフ <InlineMath math="\{v = 0\}" /> が局所不変であることを示す。点 <InlineMath math="(u_0,0)" /> から出発して、<InlineMath math="u(t)" /> を方程式 <InlineMath math="\dot u = Bu+g(u,0)" />、<InlineMath math="u(0) = u_0" /> の解とする。すると <InlineMath math="(u(t),0)" /> は、<InlineMath math="\dot v = 0 = C\cdot0+k(u(t),0)" /> となるので、もとの系の解である。解の一意性により、<InlineMath math="(u_0,0)" /> から出発した解は、<InlineMath math="\{v = 0\}" /> にとどまる。よって <InlineMath math="\{v = 0\}" /> は局所不変で、Proposition 4.1-1 の方程式も <InlineMath math="0 = 0+k(u,0)" /> として成り立つ。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="A = \mathrm{diag}(1,\sqrt2)" /> のとき、すべての共鳴項が存在しないことを示せ。さらに、このとき、任意の <InlineMath math="N" /> について標準形は線形（<InlineMath math="R = 0" />）であることを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e_1" /> の項について、<InlineMath math="m_1+\sqrt2m_2 = 1" /> とする。<InlineMath math="\sqrt2" /> は無理数なので <InlineMath math="m_2 = 0" /> となり、<InlineMath math="m_1 = 1" /> だが、これは <InlineMath math="|m|\ge2" /> に反する。<InlineMath math="e_2" /> の項について、<InlineMath math="m_1+\sqrt2m_2 = \sqrt2" /> とすると、<InlineMath math="m_1 = 0,\ m_2 = 1" /> となり、同様に <InlineMath math="|m|\ge2" /> に反する。よって共鳴項は存在しない。</p>
                        <p>Theorem 4.3-1 より、次数 <InlineMath math="2" /> から <InlineMath math="N" /> までに残る項は共鳴項のみだが、それが存在しないので <InlineMath math="R = 0" /> で、系は <InlineMath math="\dot y = Ay+O(|y|^{N+1})" /> の形になる。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
