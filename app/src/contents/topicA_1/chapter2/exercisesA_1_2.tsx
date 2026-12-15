import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>歩道、小道、道の違いを述べよ。</p>
                    <ExerciseSolution>
                        <p>歩道は辺をたどる列で重複に制限がない。小道は辺の重複がない歩道、道は頂点の重複がない歩道である（Definition 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p>橋の定義を述べ、橋であることを閉路を使って言い換えよ。</p>
                    <ExerciseSolution>
                        <p>除くと連結成分の個数が増える辺を橋という（Definition 2.2-3）。辺が橋であることは、その辺がどの閉路にも含まれないことと同値である（Proposition 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p>二部グラフであるための、閉路に関する必要十分条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>長さが奇数の閉路を含まないことである（Theorem 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>頂点 <InlineMath math="1, \dots, 6" />、辺 <InlineMath math="12, 23, 31, 34, 45, 56, 64" /> のグラフについて、橋と切断点をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>三角形 <InlineMath math="123" /> と三角形 <InlineMath math="456" /> が辺 <InlineMath math="34" /> で結ばれた形である。閉路に含まれない辺は <InlineMath math="34" /> だけなので、橋は <InlineMath math="34" /> のみである。頂点 <InlineMath math="3" /> を除くと <InlineMath math="\{1,2\}" /> と <InlineMath math="\{4,5,6\}" /> に分かれ、<InlineMath math="4" /> を除いても同様なので、切断点は <InlineMath math="3" /> と <InlineMath math="4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p>前問のグラフの直径を求めよ。</p>
                    <ExerciseSolution>
                        <p>最も遠いのは、橋の両側で橋の端でない頂点の組である。たとえば <InlineMath math="1" /> から <InlineMath math="5" /> へは <InlineMath math="1\,3\,4\,5" /> で長さ <InlineMath math="3" /> であり、これより短い道はない。どの2頂点も距離は <InlineMath math="3" /> 以下なので、直径は <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="3 \times 3" /> の格子状の9頂点のグラフ（上下左右に隣り合う点を結ぶ）は二部グラフか。理由とともに答えよ。</p>
                    <ExerciseSolution>
                        <p>二部グラフである。頂点を座標 <InlineMath math="(i, j)" /> で表し、<InlineMath math="i + j" /> の偶奇で2組に分けると、辺で結ばれる2点は <InlineMath math="i + j" /> が <InlineMath math="1" /> だけ違うので、必ず異なる組に属する（Definition 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p>長さ <InlineMath math="2" /> の閉じた歩道を持つが閉路を持たないグラフの例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>辺1本だけのグラフ <InlineMath math="P_2" /> で、<InlineMath math="u v u" /> は長さ <InlineMath math="2" /> の閉じた歩道である。<InlineMath math="P_2" /> は閉路を持たない。偶数長の閉じた歩道があっても閉路があるとは限らない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>単純グラフの最小次数が <InlineMath math="k \geq 2" /> ならば、長さが <InlineMath math="k + 1" /> 以上の閉路があることを示せ。</p>
                    <ExerciseSolution>
                        <p>長さが最大の道 <InlineMath math="v_0 v_1 \cdots v_l" /> をとる。<InlineMath math="v_0" /> の隣の頂点はすべてこの道の上にある。そうでなければ道を延ばせるからである。<InlineMath math="v_0" /> の隣は <InlineMath math="k" /> 個以上あるので、添字が最大の隣 <InlineMath math="v_i" /> について <InlineMath math="i \geq k" /> である。このとき <InlineMath math="v_0 v_1 \cdots v_i v_0" /> は長さ <InlineMath math="i + 1 \geq k + 1" /> の閉路である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p>連結グラフの、長さが最大の2本の道は、少なくとも1つの頂点を共有することを示せ。</p>
                    <ExerciseSolution>
                        <p>長さ <InlineMath math="l" /> の最長の道 <InlineMath math="P, Q" /> が頂点を共有しないと仮定する。連結なので、<InlineMath math="P" /> の頂点から <InlineMath math="Q" /> の頂点への道があり、その中で最短のもの <InlineMath math="R" /> をとると、<InlineMath math="R" /> の内部の頂点は <InlineMath math="P" /> にも <InlineMath math="Q" /> にも属さない。<InlineMath math="R" /> の端を <InlineMath math="p \in P" />、<InlineMath math="q \in Q" /> とし、長さを <InlineMath math="r \geq 1" /> とする。<InlineMath math="p" /> は <InlineMath math="P" /> を2つの部分に分け、長い方は長さ <InlineMath math="l/2" /> 以上である。<InlineMath math="Q" /> も同様である。長い方、<InlineMath math="R" />、長い方をつなぐと道になり、長さは <InlineMath math="l/2 + r + l/2 \gt l" /> となって最大性に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="n" /> 頂点の単純グラフで最小次数が <InlineMath math="(n-1)/2" /> 以上ならば、直径は <InlineMath math="2" /> 以下であることを示せ。</p>
                    <ExerciseSolution>
                        <p>隣接しない異なる2頂点 <InlineMath math="u, v" /> をとる。<InlineMath math="u" /> と <InlineMath math="v" /> の隣の頂点は、残りの <InlineMath math="n - 2" /> 個の頂点に含まれる。次数の和は次をみたす。</p>
                        <BlockMath math="\deg(u) + \deg(v) \geq n - 1 \gt n - 2" />
                        <p className="mt-2">よって鳩の巣原理より共通の隣 <InlineMath math="w" /> があり、<InlineMath math="u w v" /> は長さ <InlineMath math="2" /> の道である。したがってどの2頂点の距離も <InlineMath math="2" /> 以下で、特に連結である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
