import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_6_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>位相多様体であるための3つの条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>ハウスドルフ空間であること、第二可算公理を満たすこと、各点が <InlineMath math="\mathbb{R}^n" /> の開集合と同相な開近傍をもつことである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>2つのチャート <InlineMath math="(U,\varphi)" />、<InlineMath math="(V,\psi)" /> が <InlineMath math="C^\infty" /> 級に整合的であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="U \cap V" /> が空であるか、または座標変換 <InlineMath math="\psi\circ\varphi^{-1}" /> と <InlineMath math="\varphi\circ\psi^{-1}" /> が、それぞれの定義域で <InlineMath math="C^\infty" /> 級であることである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>滑らかな多様体の開被覆 <InlineMath math="\{O_\alpha\}" /> に従属する滑らかな1の分割の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>滑らかな関数 <InlineMath math="\psi_\alpha : M \to [0,1]" /> の族で、<InlineMath math="\mathrm{supp}\,\psi_\alpha \subset O_\alpha" />、台の族が局所有限、かつ <InlineMath math="\displaystyle \sum\psi_\alpha = 1" /> を満たすものである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="S^1" /> の北極と南極からの立体射影を <InlineMath math="u = x/(1-y)" />、<InlineMath math="v = x/(1+y)" /> とする。点 <InlineMath math="(3/5, 4/5)" /> の座標 <InlineMath math="u, v" /> を求め、<InlineMath math="uv = 1" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = (3/5)/(1/5) = 3" />、<InlineMath math="v = (3/5)/(9/5) = 1/3" /> である。よって <InlineMath math="uv = 1" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\mathbb{R}" /> の2つのチャート <InlineMath math="\varphi(x) = x" />、<InlineMath math="\psi(x) = x^3 + x" /> は <InlineMath math="C^\infty" /> 級に整合的かどうか調べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\psi" /> は <InlineMath math="\psi' = 3x^2 + 1 > 0" /> で、<InlineMath math="\mathbb{R}" /> から <InlineMath math="\mathbb{R}" /> への全単射である。<InlineMath math="\psi\circ\varphi^{-1} = \psi" /> は滑らかで、導関数が <InlineMath math="0" /> にならないので逆関数 <InlineMath math="\psi^{-1}" /> も滑らかである。よって整合的である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\mathbb{R}P^2" /> のチャート <InlineMath math="U_0 = \{x_0 \ne 0\}" /> の座標を <InlineMath math="(a,b) = (x_1/x_0, x_2/x_0)" />、<InlineMath math="U_1 = \{x_1 \ne 0\}" /> の座標を <InlineMath math="(c,d) = (x_0/x_1, x_2/x_1)" /> とする。座標変換 <InlineMath math="(a,b) \mapsto (c,d)" /> を求め、定義域を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c = x_0/x_1 = 1/a" />、<InlineMath math="d = x_2/x_1 = b/a" /> である。定義域は <InlineMath math="a \ne 0" /> の部分で、そこで滑らかである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\mathbb{R}^2" /> の開集合 <InlineMath math="GL(1,\mathbb{R}) \times \mathbb{R}" />、すなわち <InlineMath math="\{(a,b) \mid a \ne 0\}" /> に、積 <InlineMath math="(a,b)(c,d) = (ac, ad + b)" /> を定める。これがリー群であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>これは写像 <InlineMath math="x \mapsto ax + b" /> の合成に対応し、結合法則を満たす。単位元は <InlineMath math="(1,0)" />、<InlineMath math="(a,b)" /> の逆元は <InlineMath math="(1/a, -b/a)" /> である。積の成分は多項式、逆元の成分は <InlineMath math="a \ne 0" /> で定義された有理式なので滑らかである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>連結な位相多様体は弧状連結であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p \in M" /> を固定し、<InlineMath math="p" /> と道で結べる点の全体を <InlineMath math="A" /> とする。<InlineMath math="p \in A" /> なので空でない。任意の点 <InlineMath math="q" /> は、開球と同相な近傍 <InlineMath math="B" /> をもち、<InlineMath math="B" /> の点はすべて <InlineMath math="q" /> と道で結べる。<InlineMath math="q \in A" /> ならば道をつないで <InlineMath math="B \subset A" />、<InlineMath math="q \notin A" /> ならば <InlineMath math="B \cap A = \emptyset" /> である。よって <InlineMath math="A" /> は開かつ閉である。<InlineMath math="M" /> は連結なので <InlineMath math="A = M" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>任意の <InlineMath math="C^\infty" /> 級アトラス <InlineMath math="\mathcal{A}" /> に対し、<InlineMath math="\mathcal{A}" /> を含む極大 <InlineMath math="C^\infty" /> 級アトラスがただ1つ存在することを証明せよ。（Theorem 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{A}" /> のすべてのチャートと整合的なチャートの全体を <InlineMath math="\mathcal{M}" /> とする。<InlineMath math="\mathcal{M}" /> の2枚 <InlineMath math="(V,\psi)" />、<InlineMath math="(W,\chi)" /> と <InlineMath math="p \in V\cap W" /> に対し、<InlineMath math="p" /> を含む <InlineMath math="(U,\varphi) \in \mathcal{A}" /> をとれば、<InlineMath math="p" /> の近くで</p>
                        <BlockMath math="\psi\circ\chi^{-1} = (\psi\circ\varphi^{-1})\circ(\varphi\circ\chi^{-1})" />
                        <p>は滑らかである。よって <InlineMath math="\mathcal{M}" /> は <InlineMath math="C^\infty" /> 級アトラスで <InlineMath math="\mathcal{A}" /> を含む。<InlineMath math="\mathcal{A}" /> を含む <InlineMath math="C^\infty" /> 級アトラスの元は <InlineMath math="\mathcal{A}" /> と整合的なので <InlineMath math="\mathcal{M}" /> に属する。したがって <InlineMath math="\mathcal{M}" /> は極大で、<InlineMath math="\mathcal{A}" /> を含む極大アトラスは <InlineMath math="\mathcal{M}" /> に限る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>滑らかな多様体 <InlineMath math="M" /> の閉集合 <InlineMath math="A" />、<InlineMath math="B" /> が交わらないとする。滑らかな <InlineMath math="f : M \to [0,1]" /> で、<InlineMath math="A" /> 上で <InlineMath math="0" />、<InlineMath math="B" /> 上で <InlineMath math="1" /> となるものが存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M\setminus A" /> と <InlineMath math="M\setminus B" /> は、<InlineMath math="A\cap B = \emptyset" /> より <InlineMath math="M" /> の開被覆である。これに従属する滑らかな1の分割を <InlineMath math="\psi_1" />、<InlineMath math="\psi_2" /> とする（Theorem 1.5-1）。<InlineMath math="\mathrm{supp}\,\psi_1 \subset M\setminus A" /> なので、<InlineMath math="A" /> 上で <InlineMath math="\psi_1 = 0" /> である。<InlineMath math="\mathrm{supp}\,\psi_2 \subset M\setminus B" /> なので、<InlineMath math="B" /> 上で <InlineMath math="\psi_2 = 0" />、すなわち <InlineMath math="\psi_1 = 1" /> である。よって <InlineMath math="f = \psi_1" /> が条件を満たす。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
