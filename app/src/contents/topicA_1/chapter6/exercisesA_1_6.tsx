import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>連結な平面グラフの頂点、辺、面の個数 <InlineMath math="V, E, F" /> の間の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>次の式が成り立つ（Theorem 6.2-1）。</p>
                        <BlockMath math="V - E + F = 2" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p>クラトフスキーの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>グラフが平面的であることは、<InlineMath math="K_5" /> の細分も <InlineMath math="K_{3,3}" /> の細分も部分グラフに含まないことと同値である（Theorem 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p>グラフのマイナーの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>部分グラフをとり、辺の縮約を何回か行って得られるグラフである（Definition 6.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>連結な平面グラフが頂点 <InlineMath math="10" /> 個、辺 <InlineMath math="18" /> 本のとき、面の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = 2 - V + E = 2 - 10 + 18 = 10" /> である（Theorem 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p>すべての面が三角形である連結な単純平面グラフの頂点が <InlineMath math="12" /> 個のとき、辺と面の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="3F = 2E" /> と <InlineMath math="V - E + F = 2" /> から <InlineMath math="E = 3V - 6 = 30" />、<InlineMath math="F = 20" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p>頂点 <InlineMath math="7" /> 個、辺 <InlineMath math="16" /> 本の単純グラフは平面的でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>連結でない場合も含め、単純平面グラフの辺は <InlineMath math="3V - 6 = 15" /> 本以下である。連結でなければ、平面性を保ったまま辺を加えて連結にできるからである。<InlineMath math="16 \gt 15" /> なので平面的でない（Theorem 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="K_{2,n}" /> は平面的であることを、描き方を述べて示せ。</p>
                    <ExerciseSolution>
                        <p>2頂点の側を平面の上と下に1点ずつ置き、<InlineMath math="n" /> 個の側の頂点を横一列に並べる。各頂点を上と下の点に線分で結ぶと、線分は端点以外で交わらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>長さが <InlineMath math="g" /> 未満の閉路を持たない（<InlineMath math="g \geq 3" />）連結な平面グラフが閉路を持つならば、<InlineMath math="E \leq g (V - 2)/(g - 2)" /> であることを示せ。また、ペテルセングラフが平面的でないことを導け。</p>
                    <ExerciseSolution>
                        <p>閉路があるので面は2つ以上あり、各面の境界は閉路を含むので、面の次数は <InlineMath math="g" /> 以上である。面の次数の和は <InlineMath math="2E" /> なので <InlineMath math="gF \leq 2E" /> である。<InlineMath math="F = 2 - V + E" /> を代入すると <InlineMath math="g(2 - V + E) \leq 2E" /> となり、整理して求める式を得る。</p>
                        <p className="mt-2">ペテルセングラフは <InlineMath math="V = 10" />、<InlineMath math="E = 15" /> で <InlineMath math="g = 5" /> である。上の式の右辺は <InlineMath math="40/3" /> で、<InlineMath math="15" /> より小さいので平面的でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p>頂点が <InlineMath math="11" /> 個以上の単純グラフ <InlineMath math="G" /> について、<InlineMath math="G" /> と補グラフ <InlineMath math="\overline{G}" /> の少なくとも一方は平面的でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>両方とも平面的と仮定する。頂点を <InlineMath math="n" /> 個とすると、それぞれの辺は <InlineMath math="3n - 6" /> 本以下である（Theorem 6.3-1）。辺の和は <InlineMath math="n(n-1)/2" /> なので、次が成り立つ。</p>
                        <BlockMath math="\frac{n(n-1)}{2} \leq 6n - 12" />
                        <p className="mt-2">整理すると <InlineMath math="n^2 - 13n + 24 \leq 0" /> である。<InlineMath math="n = 11" /> で左辺は <InlineMath math="2 \gt 0" /> で、左辺は <InlineMath math="n \geq 7" /> で増加するので、<InlineMath math="n \geq 11" /> では成り立たない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p>最小次数が <InlineMath math="5" /> の単純平面グラフには、次数 <InlineMath math="5" /> の頂点が <InlineMath math="12" /> 個以上あることを示せ。</p>
                    <ExerciseSolution>
                        <p>連結成分ごとに考えればよい。<InlineMath math="E \leq 3V - 6" /> より、次が成り立つ（Theorem 6.3-1）。</p>
                        <BlockMath math="\sum_{v} (6 - \deg(v)) = 6V - 2E \geq 12" />
                        <p className="mt-2">次数はすべて <InlineMath math="5" /> 以上なので、左辺で正の寄与をするのは次数 <InlineMath math="5" /> の頂点だけで、その寄与は <InlineMath math="1" /> である。よって次数 <InlineMath math="5" /> の頂点は <InlineMath math="12" /> 個以上ある。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
