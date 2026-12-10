import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_2_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>単位円板のポアンカレ計量と、上半平面の双曲計量の式を述べよ。</p>
                    <ExerciseSolution>
                        <p>円板では <InlineMath math="ds = 2|dz|/(1-|z|^2)" />、上半平面では <InlineMath math="ds = |dz|/\mathrm{Im}\,z" /> である（Definition 6.2-1、Proposition 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>シュワルツ＝ピックの補題の微分形の不等式と、その等号条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>正則な <InlineMath math="f : \mathbb{D} \to \mathbb{D}" /> に対し</p>
                        <BlockMath math="\frac{|f'(z)|}{1 - |f(z)|^2} \le \frac{1}{1-|z|^2}" />
                        <p>が成り立ち、ある1点で等号ならば <InlineMath math="f" /> は円板の自己同型である（Theorem 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>一様化定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>単連結なリーマン面は、リーマン球面、複素平面、単位円板のいずれか1つに双正則である（Theorem 6.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>正則な <InlineMath math="f : \mathbb{D} \to \mathbb{D}" /> が <InlineMath math="f(0) = 1/2" /> を満たすとき、<InlineMath math="|f'(0)|" /> の最大値と、それを実現する関数を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 6.3-1 より <InlineMath math="|f'(0)| \le 1 - |f(0)|^2 = 3/4" /> である。自己同型</p>
                        <BlockMath math="f(z) = \frac{z + 1/2}{1 + z/2}" />
                        <p>は <InlineMath math="f(0) = 1/2" />、<InlineMath math="f'(0) = 3/4" /> で等号を実現する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>双曲距離で <InlineMath math="0" /> から <InlineMath math="d = \log 3" /> の位置にある実軸上の正の点を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\log((1+r)/(1-r)) = \log 3" /> より <InlineMath math="(1+r)/(1-r) = 3" /> で、<InlineMath math="r = 1/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>内角がすべて <InlineMath math="\pi/4" /> の双曲三角形の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 6.4-3 より <InlineMath math="\pi - 3\pi/4 = \pi/4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>整関数 <InlineMath math="f" /> が <InlineMath math="\mathrm{Re}\,f(z) \le 1 + |z|^{1/2}" /> を満たすならば定数であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 6.1-3 で <InlineMath math="R = 2r" /> とすると、<InlineMath math="|z| \le r" /> で</p>
                        <BlockMath math="\begin{aligned} &|f(z) - f(0)| \\ &\quad \le 2\,(1 + (2r)^{1/2} - \mathrm{Re}\,f(0)) \end{aligned}" />
                        <p>である。右辺は <InlineMath math="O(r^{1/2})" /> なので、コーシーの評価より <InlineMath math="|f'(0)|" /> などすべての <InlineMath math="n \ge 1" /> 次の係数は <InlineMath math="r \to \infty" /> で <InlineMath math="0" /> になる。よって <InlineMath math="f" /> は定数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>正則な <InlineMath math="f : \mathbb{D} \to \mathbb{D}" /> が <InlineMath math="f(a) = 0" />、<InlineMath math="f(-a) = 0" />（<InlineMath math="0 < a < 1" />）を満たすとき、<InlineMath math="|f(0)| \le a^2" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi_c(z) = (z - c)/(1 - cz)" />（<InlineMath math="c" /> は実数）とし、<InlineMath math="B = \varphi_a\varphi_{-a}" /> とする。<InlineMath math="g = f/B" /> は <InlineMath math="\pm a" /> の特異点が除去できて正則である。<InlineMath math="|z| \to 1" /> で <InlineMath math="|B| \to 1" /> なので、最大値原理より <InlineMath math="|g| \le 1" />、すなわち <InlineMath math="|f| \le |B|" /> である。<InlineMath math="B(0) = (-a)(a) = -a^2" /> だから <InlineMath math="|f(0)| \le a^2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>双曲距離 <InlineMath math="d" /> が三角不等式を満たし、<InlineMath math="\mathbb{D}" /> 上の距離関数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>非負性と対称性は定義から明らかである（曲線を逆向きにたどっても長さは同じ）。<InlineMath math="z" /> から <InlineMath math="w" />、<InlineMath math="w" /> から <InlineMath math="v" /> への曲線を連結すると <InlineMath math="z" /> から <InlineMath math="v" /> への曲線になり、長さは和である。下限をとれば</p>
                        <BlockMath math="d(z,v) \le d(z,w) + d(w,v)" />
                        <p>を得る。<InlineMath math="z \ne w" /> のとき、Theorem 6.4-1 より <InlineMath math="\delta = |\varphi_w(z)| > 0" /> だから <InlineMath math="d(z,w) > 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="\mathbb{C} \setminus \{0\}" /> から種数 <InlineMath math="2" /> のコンパクトリーマン面 <InlineMath math="X" /> への正則写像は定数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f : \mathbb{C} \setminus \{0\} \to X" /> を正則とする。<InlineMath math="f \circ \exp : \mathbb{C} \to X" /> は単連結な <InlineMath math="\mathbb{C}" /> からの写像なので、<InlineMath math="X" /> の普遍被覆に持ち上がる。種数 <InlineMath math="2" /> の面の普遍被覆は <InlineMath math="\mathbb{D}" /> である（Theorem 6.5-2、Example 6.5-2）。持ち上げは正則で有界な整関数だから、リウヴィルの定理より定数である。<InlineMath math="\exp" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> への全射なので <InlineMath math="f" /> も定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
